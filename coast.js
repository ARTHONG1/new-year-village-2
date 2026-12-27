/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Tu=0,yc=1,Au=2;var Zi=1,Eu=2,Ns=3,Ii=0,Ht=1,cn=2,Ji=0,Us=1,Wr=2,Mc=3,Sc=4,Cu=5;var $i=100,Ru=101,Iu=102,Pu=103,Lu=104,Du=200,Nu=201,Uu=202,Fu=203,bc=204,wc=205,Ou=206,Bu=207,zu=208,ku=209,Gu=210,Vu=211,Hu=212,Wu=213,Xu=214,qo=0,Yo=1,Zo=2,Ms=3,Jo=4,$o=5,Ko=6,jo=7,Aa=0,qu=1,Yu=2,Zn=0,Tc=1,Ac=2,Ec=3,Xr=4,Cc=5,Rc=6,Ic=7,cc="attached",Zu="detached",Pc=300,li=301,Pi=302,qr=303,Yr=304,ln=1e3,Gn=1001,Qo=1002,Ct=1003,Ea=1004;var Lc=1005;var xt=1006,Ju=1007;var sn=1008,Dc=1008,Zt=1009,Nc=1010,Uc=1011,Fs=1012,Ca=1013,Fn=1014,Jt=1015,_n=1016,Ra=1017,Ia=1018,Ki=1020,Fc=35902,Oc=35899,Bc=1021,zc=1022,Tn=1023,Hn=1026,Jn=1027,ci=1028,Pa=1029,Li=1030,La=1031;var Da=1033,Zr=33776,Jr=33777,$r=33778,Kr=33779,Na=35840,Ua=35841,Fa=35842,Oa=35843,Ba=36196,za=37492,ka=37496,Ga=37488,Va=37489,jr=37490,Ha=37491,Wa=37808,Xa=37809,qa=37810,Ya=37811,Za=37812,Ja=37813,$a=37814,Ka=37815,ja=37816,Qa=37817,el=37818,tl=37819,nl=37820,il=37821,sl=36492,rl=36494,ol=36495,al=36283,ll=36284,Qr=36285,cl=36286;var ur=2300,ea=2301,Wo=2302,hc=2303,uc=2400,fc=2401,dc=2402;var $u=3200;var eo=0,Ku=1,hi="",kt="srgb",fr="srgb-linear",dr="linear",mt="srgb";var Xo=7680;var ju=519,Qu=512,ef=513,tf=514,kc=515,nf=516,sf=517,Gc=518,Vc=519,rf=35044;var Hc="300 es",Sn=2e3,Ss=2001;function Jd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var $d={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($d.Float16Array=Float16Array);function Kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function of(){let i=pr("canvas");return i.style.display="block",i}var Bh={},bs=null;function Wc(...i){let e="THREE."+i.shift();bs?bs("log",e,...i):console.log(e,...i)}function af(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=af(i);let e="THREE."+i.shift();if(bs)bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=af(i);let e="THREE."+i.shift();if(bs)bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vn(...i){let e=i.join(" ");e in Bh||(Bh[e]=!0,Ze(...i))}function lf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cf={[qo]:qo,[Zo]:Ko,[Jo]:Jo,[Ms]:$o,[Yo]:Yo,[Ko]:Zo,[jo]:jo,[$o]:Ms},Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zh=1234567,ar=Math.PI/180,ws=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Xc(i,e){return(i%e+e)%e}function jd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Qd(i,e,t){return i!==e?(t-i)/(e-i):0}function lr(i,e,t){return(1-t)*i+t*e}function ep(i,e,t,n){return lr(i,e,1-Math.exp(-t*n))}function tp(i,e=1){return e-Math.abs(Xc(i,e*2)-e)}function np(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ip(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rp(i,e){return i+Math.random()*(e-i)}function op(i){return i*(.5-Math.random())}function ap(i){i!==void 0&&(zh=i);let e=zh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lp(i){return i*ar}function cp(i){return i*ws}function hp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function up(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function to(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function uf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Mt={DEG2RAD:ar,RAD2DEG:ws,generateUUID:Di,clamp:at,euclideanModulo:Xc,mapLinear:jd,inverseLerp:Qd,lerp:lr,damp:ep,pingpong:tp,smoothstep:np,smootherstep:ip,randInt:sp,randFloat:rp,randFloatSpread:op,seededRandom:ap,degToRad:lp,radToDeg:cp,isPowerOfTwo:hp,ceilPowerOfTwo:up,floorPowerOfTwo:to,setQuaternionFromProperEuler:fp,normalize:uf,denormalize:hf},jc=class jc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jc.prototype.isVector2=!0;var ze=jc,Qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(f!==y||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*y;m<0&&(u=-u,d=-d,g=-g,y=-y,m=-m);let p=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);p=Math.sin(p*_)/M,a=Math.sin(a*_)/M,l=l*p+u*a,c=c*p+d*a,h=h*p+g*a,f=f*p+y*a}else{l=l*p+u*a,c=c*p+d*a,h=h*p+g*a,f=f*p+y*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-a*d,e[t+2]=c*g+h*d+a*u-l*f,e[t+3]=h*g-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qc=class Qc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fl.copy(this).projectOnVector(e),this.sub(Fl)}reflect(e){return this.sub(Fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qc.prototype.isVector3=!0;var k=Qc,Fl=new k,kh=new Qt,eh=class eh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],_=s[1],M=s[4],b=s[7],w=s[2],S=s[5],x=s[8];return r[0]=o*y+a*_+l*w,r[3]=o*m+a*M+l*S,r[6]=o*p+a*b+l*x,r[1]=c*y+h*_+f*w,r[4]=c*m+h*M+f*S,r[7]=c*p+h*b+f*x,r[2]=u*y+d*_+g*w,r[5]=u*m+d*M+g*S,r[8]=u*p+d*b+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};eh.prototype.isMatrix3=!0;var Qe=eh,Ol=new Qe,Gh=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let i={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fr]:{primaries:e,whitePoint:n,transfer:dr,toXYZ:Gh,fromXYZ:Vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Gh,fromXYZ:Vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var ht=dp();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,ta=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rs===void 0&&(rs=pr("canvas")),rs.width=e.width,rs.height=e.height;let s=rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pp=0,Ts=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bl(s[o].image)):r.push(Bl(s[o]))}else r=Bl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var mp=0,zl=new k,en=class i extends Wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=xt,o=sn,a=Tn,l=Zt,c=i.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Di(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ln:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ln:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Pc;en.DEFAULT_ANISOTROPY=1;var th=class th{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(d+1)/2,w=(p+1)/2,S=(h+u)/4,x=(f+y)/4,A=(g+m)/4;return M>b&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=A/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};th.prototype.isVector4=!0;var ft=th,na=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ts(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mr=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yi=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ta=class Ta{constructor(e,t,n,s,r,o,a,l,c,h,f,u,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,d,g,y,m)}set(e,t,n,s,r,o,a,l,c,h,f,u,d,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ta().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/os.setFromMatrixColumn(e,0).length(),r=1/os.setFromMatrixColumn(e,1).length(),o=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,g=a*h,y=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,y=c*f;t[0]=u+y*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,y=c*f;t[0]=u-y*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,g=a*h,y=a*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-u*f,t[8]=g*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-y*f}else if(e.order==="XZY"){let u=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=o*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gp,e,xp)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),gi.crossVectors(n,un),gi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),gi.crossVectors(n,un)),gi.normalize(),mo.crossVectors(un,gi),s[0]=gi.x,s[4]=mo.x,s[8]=un.x,s[1]=gi.y,s[5]=mo.y,s[9]=un.y,s[2]=gi.z,s[6]=mo.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],_=n[3],M=n[7],b=n[11],w=n[15],S=s[0],x=s[4],A=s[8],I=s[12],R=s[1],D=s[5],F=s[9],N=s[13],z=s[2],Z=s[6],ie=s[10],H=s[14],Q=s[3],K=s[7],J=s[11],ce=s[15];return r[0]=o*S+a*R+l*z+c*Q,r[4]=o*x+a*D+l*Z+c*K,r[8]=o*A+a*F+l*ie+c*J,r[12]=o*I+a*N+l*H+c*ce,r[1]=h*S+f*R+u*z+d*Q,r[5]=h*x+f*D+u*Z+d*K,r[9]=h*A+f*F+u*ie+d*J,r[13]=h*I+f*N+u*H+d*ce,r[2]=g*S+y*R+m*z+p*Q,r[6]=g*x+y*D+m*Z+p*K,r[10]=g*A+y*F+m*ie+p*J,r[14]=g*I+y*N+m*H+p*ce,r[3]=_*S+M*R+b*z+w*Q,r[7]=_*x+M*D+b*Z+w*K,r[11]=_*A+M*F+b*ie+w*J,r[15]=_*I+M*N+b*H+w*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15],_=l*d-c*u,M=a*d-c*f,b=a*u-l*f,w=o*d-c*h,S=o*u-l*h,x=o*f-a*h;return t*(y*_-m*M+p*b)-n*(g*_-m*w+p*S)+s*(g*M-y*w+p*x)-r*(g*b-y*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],_=t*a-n*o,M=t*l-s*o,b=t*c-r*o,w=n*l-s*a,S=n*c-r*a,x=s*c-r*l,A=h*y-f*g,I=h*m-u*g,R=h*p-d*g,D=f*m-u*y,F=f*p-d*y,N=u*p-d*m,z=_*N-M*F+b*D+w*R-S*I+x*A;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/z;return e[0]=(a*N-l*F+c*D)*Z,e[1]=(s*F-n*N-r*D)*Z,e[2]=(y*x-m*S+p*w)*Z,e[3]=(u*S-f*x-d*w)*Z,e[4]=(l*R-o*N-c*I)*Z,e[5]=(t*N-s*R+r*I)*Z,e[6]=(m*b-g*x-p*M)*Z,e[7]=(h*x-u*b+d*M)*Z,e[8]=(o*F-a*R+c*A)*Z,e[9]=(n*R-t*F-r*A)*Z,e[10]=(g*S-y*b+p*_)*Z,e[11]=(f*b-h*S-d*_)*Z,e[12]=(a*I-o*D-l*A)*Z,e[13]=(t*D-n*I+s*A)*Z,e[14]=(y*M-g*w-m*_)*Z,e[15]=(h*w-f*M+u*_)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,y=o*h,m=o*f,p=a*f,_=l*c,M=l*h,b=l*f,w=n.x,S=n.y,x=n.z;return s[0]=(1-(y+p))*w,s[1]=(d+b)*w,s[2]=(g-M)*w,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(u+p))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+M)*x,s[9]=(m-_)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=os.set(s[0],s[1],s[2]).length(),a=os.set(s[4],s[5],s[6]).length(),l=os.set(s[8],s[9],s[10]).length();r<0&&(o=-o),In.copy(this);let c=1/o,h=1/a,f=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=f,In.elements[9]*=f,In.elements[10]*=f,t.setFromRotationMatrix(In),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Sn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===Sn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ss)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Sn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===Sn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ss)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ta.prototype.isMatrix4=!0;var it=Ta,os=new k,In=new it,gp=new k(0,0,0),xp=new k(1,1,1),gi=new k,mo=new k,un=new k,Hh=new it,Wh=new Qt,bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_p=0,Xh=new k,as=new Qt,Qn=new it,go=new k,js=new k,vp=new k,yp=new Qt,qh=new k(1,0,0),Yh=new k(0,1,0),Zh=new k(0,0,1),Jh={type:"added"},Mp={type:"removed"},ls={type:"childadded",child:null},kl={type:"childremoved",child:null},Gl=!0,Vl=!0,Nt=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new bn,n=new Qt,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Qe}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Gl,this.matrixWorldAutoUpdate=Vl,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(qh,e)}rotateY(e){return this.rotateOnAxis(Yh,e)}rotateZ(e){return this.rotateOnAxis(Zh,e)}translateOnAxis(e,t){return Xh.copy(e).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qh,e)}translateY(e){return this.translateOnAxis(Yh,e)}translateZ(e){return this.translateOnAxis(Zh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?go.copy(e):go.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(js,go,this.up):Qn.lookAt(go,js,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Qn),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jh),ls.child=e,this.dispatchEvent(ls),ls.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mp),kl.child=e,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jh),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl=e}};Nt.DEFAULT_UP=new k(0,1,0);var dn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sp={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function Hl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Xc(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Hl(o,r,e+1/3),this.g=Hl(o,r,e),this.b=Hl(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=ff[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return ht.workingToColorSpace(Yt.copy(this),e),Math.round(at(Yt.r*255,0,255))*65536+Math.round(at(Yt.g*255,0,255))*256+Math.round(at(Yt.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=kt){ht.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(Vi),Pn.s===0&&(Pn.h=Vi.h),Vi.s===0&&(Vi.h=Pn.h);let n=lr(Pn.h,Vi.h,t),s=lr(Pn.s,Vi.s,t),r=lr(Pn.l,Vi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Xe;Xe.NAMES=ff;var xr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ri=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ln=new k,ei=new k,Wl=new k,ti=new k,cs=new k,hs=new k,$h=new k,Xl=new k,ql=new k,Yl=new k,Zl=new ft,Jl=new ft,$l=new ft,_r=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),ei.subVectors(n,t),Wl.subVectors(e,t);let o=Ln.dot(Ln),a=Ln.dot(ei),l=Ln.dot(Wl),c=ei.dot(ei),h=ei.dot(Wl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zl.setScalar(0),Jl.setScalar(0),$l.setScalar(0),Zl.fromBufferAttribute(e,t),Jl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zl,r.x),o.addScaledVector(Jl,r.y),o.addScaledVector($l,r.z),o}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),ei.subVectors(e,t),Ln.cross(ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Ln.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;cs.subVectors(s,n),hs.subVectors(r,n),Xl.subVectors(e,n);let l=cs.dot(Xl),c=hs.dot(Xl);if(l<=0&&c<=0)return t.copy(n);ql.subVectors(e,s);let h=cs.dot(ql),f=hs.dot(ql);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(cs,o);Yl.subVectors(e,r);let d=cs.dot(Yl),g=hs.dot(Yl);if(g>=0&&d<=g)return t.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(hs,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return $h.subVectors(r,s),a=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector($h,a);let p=1/(m+y+u);return o=y*p,a=u*p,t.copy(n).addScaledVector(cs,o).addScaledVector(hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qs),_o.subVectors(this.max,Qs),us.subVectors(e.a,Qs),fs.subVectors(e.b,Qs),ds.subVectors(e.c,Qs),!Kl(bp,us,fs,ds,_o)))return!1;xi.subVectors(fs,us),_i.subVectors(ds,fs),Hi.subVectors(us,ds);let t=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Hi.z,Hi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Hi.z,0,-Hi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Hi.y,Hi.x,0];return Kl(t,us,fs,ds,_o)?(vo.crossVectors(xi,_i),t=[vo.x,vo.y,vo.z],Kl(t,us,fs,ds,_o)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ni=[new k,new k,new k,new k,new k,new k,new k,new k],Dn=new k,xo=new Un,us=new k,fs=new k,ds=new k,xi=new k,_i=new k,Hi=new k,Qs=new k,_o=new k,vo=new k,Wi=new k,bp=[1,0,0,0,1,0,0,0,1];function Kl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Lt=new k,yo=new ze,wp=0,Dt=class extends Wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rf,this.updateRanges=[],this.gpuType=Jt,this.version=0,this._normalizationScale=e!==void 0?qc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):uf(e,this.array)}};var vr=class extends Dt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Xn=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Es=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tp=new Un,er=new k,jl=new k,wn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(jl)),this.expandByPoint(er.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ap=0,Mn=new it,Ql=new Nt,ps=new k,fn=new Un,tr=new Un,zn=new k,Mo=new k,So=new k,At=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jd(e)?Es:Xn)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mo.addVectors(this.boundingBox.min,fn.min),So.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Mo),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Mo.addVectors(fn.min,tr.min),So.addVectors(fn.max,tr.max),fn.expandByPoint(Mo),fn.expandByPoint(So)):(fn.expandByPoint(tr.min),fn.expandByPoint(tr.max))}fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)zn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)zn.fromBufferAttribute(a,c),l&&(ps.fromBufferAttribute(e,c),zn.add(ps)),s=Math.max(s,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new k,l[I]=new k;let h=new k,f=new k,u=new k,d=new ze,g=new ze,y=new ze,m=new k,p=new k;function _(I,R,D){c[I]=c[R]=c[D]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,D),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,D),f.sub(h),u.sub(h),g.sub(d),y.sub(d);let F=1/(g.x*y.y-y.x*g.y);isFinite(F)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(F),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(F),a[I].add(m),a[R].add(m),a[D].add(m),l[I].add(p),l[R].add(p),l[D].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,R=M.length;I<R;++I){let D=M[I],F=D.start,N=D.count;for(let z=F,Z=Math.min(e.count,F+N);z<Z;z+=3)_(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new k,w=new k,S=new k,x=new k;function A(I){S.fromBufferAttribute(s,I),x.copy(S);let R=a[I];b.copy(R),b.sub(S.multiplyScalar(S.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),w.crossVectors(x,R);let F=w.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,F)}for(let I=0,R=n.count;I<R;++I)c[I]&&A(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,f=new k;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zn.fromBufferAttribute(e,t),zn.normalize(),e.setXYZ(t,zn.x,zn.y,zn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Dt(u,h,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ec=new k,Ep=new k,Cp=new Qe,Nn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ec.subVectors(n,t).cross(Ep.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cp.getNormalMatrix(e),s=this.coplanarPoint(ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rp=0,oi=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Us,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=wc,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ii=new k,tc=new k,bo=new k,wo=new k,yr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tc.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),wo.copy(this.origin).sub(tc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(bo),a=wo.dot(this.direction),l=-wo.dot(bo),c=wo.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tc).addScaledVector(bo,u),d}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,g=t.x-o.x,y=t.y-o.y,m=t.z-o.z,p=n.x-o.x,_=n.y-o.y,M=n.z-o.z,b=Math.abs(l),w=Math.abs(c),S=Math.abs(h),x,A,I,R,D,F,N,z,Z,ie,H,Q;if(b>=w&&b>=S?(I=l,F=f,Z=g,Q=p,l>=0?(x=c,A=h,R=u,D=d,N=y,z=m,ie=_,H=M):(x=h,A=c,R=d,D=u,N=m,z=y,ie=M,H=_)):w>=S?(I=c,F=u,Z=y,Q=_,c>=0?(x=h,A=l,R=d,D=f,N=m,z=g,ie=M,H=p):(x=l,A=h,R=f,D=d,N=g,z=m,ie=p,H=M)):(I=h,F=d,Z=m,Q=M,h>=0?(x=l,A=c,R=f,D=u,N=g,z=y,ie=p,H=_):(x=c,A=l,R=u,D=f,N=y,z=g,ie=_,H=p)),I===0)return null;let K=x/I,J=A/I,ce=1/I,te=R-K*F,Se=D-J*F,X=N-K*Z,O=z-J*Z,me=ie-K*Q,Ie=H-J*Q,Me=me*O-Ie*X,ke=te*Ie-Se*me,je=X*Se-O*te;if(s){if(Me<0||ke<0||je<0)return null}else if((Me<0||ke<0||je<0)&&(Me>0||ke>0||je>0))return null;let Ue=Me+ke+je;if(Ue===0)return null;let Ke=ce*(Me*F+ke*Z+je*Q);return(Ue>0?Ke<0:Ke>0)?null:this.at(Ke/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qn=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kh=new it,Xi=new yr,To=new wn,jh=new k,Ao=new k,Eo=new k,Co=new k,Qh=new k,eu=new k,tu=new k,Ro=new ze,Io=new ze,Po=new ze,nc=new ft,Lo=new ft,nu=new k,Do=new k,gt=class extends Nt{constructor(e=new At,t=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Lo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(nc.fromBufferAttribute(o[c],t),a?Lo.addScaledVector(nc,f):Lo.addScaledVector(nc.sub(n),f))}n.add(Lo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(To.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(To,jh)===null||Xi.origin.distanceToSquared(jh)>(e.far-e.near)**2))&&(Kh.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,w=M;b<w;b+=3){let S=a.getX(b),x=a.getX(b+1),A=a.getX(b+2);s=No(this,p,e,n,c,h,f,S,x,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=a.getX(m),M=a.getX(m+1),b=a.getX(m+2);s=No(this,o,e,n,c,h,f,_,M,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,w=M;b<w;b+=3){let S=b,x=b+1,A=b+2;s=No(this,p,e,n,c,h,f,S,x,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=m,M=m+1,b=m+2;s=No(this,o,e,n,c,h,f,_,M,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ip(i,e,t,n,s,r,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ii,a),l===null)return null;Do.copy(a),Do.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Do);return c<t.near||c>t.far?null:{distance:c,point:Do.clone(),object:i}}function No(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ao),i.getVertexAttribute("position",l,Eo),i.getVertexAttribute("position",c,Co);let h=Ip(i,e,t,n,Ao,Eo,Co,nu);if(h){let f=new k;_r.getBarycoord(nu,Ao,Eo,Co,f),s&&(i.getVertexAttribute("uv",a,Ro),i.getVertexAttribute("uv",l,Io),i.getVertexAttribute("uv",c,Po),h.uv=new ze().addScaledVector(Ro,f.x).addScaledVector(Io,f.y).addScaledVector(Po,f.z)),r&&(i.getVertexAttribute("uv1",a,Ro),i.getVertexAttribute("uv1",l,Io),i.getVertexAttribute("uv1",c,Po),h.uv1=new ze().addScaledVector(Ro,f.x).addScaledVector(Io,f.y).addScaledVector(Po,f.z)),o&&(i.getVertexAttribute("normal",a,Qh),i.getVertexAttribute("normal",l,eu),i.getVertexAttribute("normal",c,tu),h.normal=new k().addScaledVector(Qh,f.x).addScaledVector(eu,f.y).addScaledVector(tu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new k,materialIndex:0};_r.getNormal(Ao,Eo,Co,u.normal),h.face=u,h.barycoord=f}return h}var nr=new ft,iu=new ft,su=new ft,ru=new ft,ir=new ft,Uo=new k,ic=new wn,ou=new it,sc=new yr,Mr=class extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cc,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Uo),this.boundingBox.expandByPoint(Uo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Uo),this.boundingSphere.expandByPoint(Uo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(s),e.ray.intersectsSphere(ic)!==!1&&(ou.copy(s).invert(),sc.copy(e.ray).applyMatrix4(ou),!(this.boundingBox!==null&&sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ir.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ir),n.x=ir.x,n.y=ir.y,n.z=ir.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;iu.fromBufferAttribute(s.attributes.skinIndex,e),su.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(nr.copy(t),t.set(0,0,0,0)):(nr.set(t.x,t.y,t.z,1),t.set(0,0,0)),nr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=su.getComponent(r);if(o!==0){let a=iu.getComponent(r);ru.copy(nr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(ru,o)}}return t.isVector4&&(t.w=nr.w),t.applyMatrix4(this.bindMatrixInverse)}},Cs=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vt=class extends en{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ct,h=Ct,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},au=new it,Pp=new it,Sr=class i{constructor(e=[],t=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Pp;au.multiplyMatrices(a,t[r]),au.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vt(t,e,e,Tn,Jt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ze("Skeleton: No bone found with UUID:",r),o=new Cs),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Rs=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ms=new it,lu=new it,Fo=[],cu=new Un,Lp=new it,sr=new gt,rr=new wn,pn=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),cu.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),rr.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),lu.multiplyMatrices(n,ms),sr.matrixWorld=lu,sr.raycast(e,Fo);for(let o=0,a=Fo.length;o<a;o++){let l=Fo[o];l.instanceId=r,l.object=this,t.push(l)}Fo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vt(new Float32Array(s*this.count),s,this.count,ci,Jt));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qi=new wn,Dp=new ze(.5,.5),Oo=new k,Mi=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],_=r[12],M=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,p-g,w-_).normalize(),s[1].setComponents(c+o,d+h,p+g,w+_).normalize(),s[2].setComponents(c+a,d+f,p+y,w+M).normalize(),s[3].setComponents(c-a,d-f,p-y,w-M).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,d-u,p-m,w-b).normalize();else if(s[4].setComponents(c-l,d-u,p-m,w-b).normalize(),t===Sn)s[5].setComponents(c+l,d+u,p+m,w+b).normalize();else if(t===Ss)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=Dp.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Oo.x=s.normal.x>0?e.max.x:e.min.x,Oo.y=s.normal.y>0?e.max.y:e.min.y,Oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hu=new it,ia=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mi),n[s].setFromProjectionMatrix(hu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Mi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var br=class extends en{constructor(e=[],t=li,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Si=class extends en{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ai=class extends en{constructor(e,t,n=Fn,s,r,o,a=Ct,l=Ct,c,h=Hn,f=1){if(h!==Hn&&h!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wr=class extends ai{constructor(e,t=Fn,n=li,s,r,o=Ct,a=Ct,l,c=Hn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tr=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yn=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function g(y,m,p,_,M,b,w,S,x,A,I){let R=b/x,D=w/A,F=b/2,N=w/2,z=S/2,Z=x+1,ie=A+1,H=0,Q=0,K=new k;for(let J=0;J<ie;J++){let ce=J*D-N;for(let te=0;te<Z;te++){let Se=te*R-F;K[y]=Se*_,K[m]=ce*M,K[p]=z,c.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[p]=S>0?1:-1,h.push(K.x,K.y,K.z),f.push(te/x),f.push(1-J/A),H+=1}}for(let J=0;J<A;J++)for(let ce=0;ce<x;ce++){let te=u+ce+Z*J,Se=u+ce+Z*(J+1),X=u+(ce+1)+Z*(J+1),O=u+(ce+1)+Z*J;l.push(te,Se,O),l.push(Se,X,O),Q+=6}a.addGroup(d,Q,I),d+=Q,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var bi=class i extends At{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,y=[],m=n/2,p=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(d,2));function _(){let b=new k,w=new k,S=0,x=(t-e)/n;for(let A=0;A<=r;A++){let I=[],R=A/r,D=R*(t-e)+e;for(let F=0;F<=s;F++){let N=F/s,z=N*l+a,Z=Math.sin(z),ie=Math.cos(z);w.x=D*Z,w.y=-R*n+m,w.z=D*ie,f.push(w.x,w.y,w.z),b.set(Z,x,ie).normalize(),u.push(b.x,b.y,b.z),d.push(N,1-R),I.push(g++)}y.push(I)}for(let A=0;A<s;A++)for(let I=0;I<r;I++){let R=y[I][A],D=y[I+1][A],F=y[I+1][A+1],N=y[I][A+1];(e>0||I!==0)&&(h.push(R,D,N),S+=3),(t>0||I!==r-1)&&(h.push(D,F,N),S+=3)}c.addGroup(p,S,0),p+=S}function M(b){let w=g,S=new ze,x=new k,A=0,I=b===!0?e:t,R=b===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),g++;let D=g;for(let F=0;F<=s;F++){let z=F/s*l+a,Z=Math.cos(z),ie=Math.sin(z);x.x=I*ie,x.y=m*R,x.z=I*Z,f.push(x.x,x.y,x.z),u.push(0,R,0),S.x=Z*.5+.5,S.y=ie*.5*R+.5,d.push(S.x,S.y),g++}for(let F=0;F<s;F++){let N=w+F,z=D+F;b===!0?h.push(z,z+1,N):h.push(z+1,z,N),A+=3}c.addGroup(p,A,b===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sa=class i extends At{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new k,b=new k,w=new k;for(let S=0;S<t.length;S+=3)d(t[S+0],M),d(t[S+1],b),d(t[S+2],w),l(M,b,w,_)}function l(_,M,b,w){let S=w+1,x=[];for(let A=0;A<=S;A++){x[A]=[];let I=_.clone().lerp(b,A/S),R=M.clone().lerp(b,A/S),D=S-A;for(let F=0;F<=D;F++)F===0&&A===S?x[A][F]=I:x[A][F]=I.clone().lerp(R,F/D)}for(let A=0;A<S;A++)for(let I=0;I<2*(S-A)-1;I++){let R=Math.floor(I/2);I%2===0?(u(x[A][R+1]),u(x[A+1][R]),u(x[A][R])):(u(x[A][R+1]),u(x[A+1][R+1]),u(x[A+1][R]))}}function c(_){let M=new k;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(_),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let _=new k;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let b=m(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;o.push(b,1-w)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let M=o[_+0],b=o[_+2],w=o[_+4],S=Math.max(M,b,w),x=Math.min(M,b,w);S>.9&&x<.1&&(M<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,M){let b=_*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function g(){let _=new k,M=new k,b=new k,w=new k,S=new ze,x=new ze,A=new ze;for(let I=0,R=0;I<r.length;I+=9,R+=6){_.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),S.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),A.set(o[R+4],o[R+5]),w.copy(_).add(M).add(b).divideScalar(3);let D=m(w);y(S,R+0,_,D),y(x,R+2,M,D),y(A,R+4,b,D)}}function y(_,M,b,w){w<0&&_.x===1&&(o[M]=_.x-1),b.x===0&&b.z===0&&(o[M]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ze:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,l=new it;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(at(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Is=class extends mn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ze){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ra=class extends Is{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var uu=new k,fu=new k,rc=new Yc,oc=new Yc,ac=new Yc,wi=class extends mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(fu.subVectors(s[0],s[1]).add(s[0]),c=fu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(uu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=uu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),rc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,y,m),oc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,y,m),ac.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(rc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),oc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ac.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(rc.calc(l),oc.calc(l),ac.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function du(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Np(i,e){let t=1-i;return t*t*e}function Up(i,e){return 2*(1-i)*i*e}function Fp(i,e){return i*i*e}function cr(i,e,t,n){return Np(i,e)+Up(i,t)+Fp(i,n)}function Op(i,e){let t=1-i;return t*t*t*e}function Bp(i,e){let t=1-i;return 3*t*t*i*e}function zp(i,e){return 3*(1-i)*i*i*e}function kp(i,e){return i*i*i*e}function hr(i,e,t,n,s){return Op(i,e)+Bp(i,t)+zp(i,n)+kp(i,s)}var Ar=class extends mn{constructor(e=new ze,t=new ze,n=new ze,s=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ze){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(hr(e,s.x,r.x,o.x,a.x),hr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends mn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(hr(e,s.x,r.x,o.x,a.x),hr(e,s.y,r.y,o.y,a.y),hr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Er=class extends mn{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends mn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends mn{constructor(e=new ze,t=new ze,n=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ze){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(cr(e,s.x,r.x,o.x),cr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends mn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(cr(e,s.x,r.x,o.x),cr(e,s.y,r.y,o.y),cr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rr=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(du(a,l.x,c.x,h.x,f.x),du(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ze().fromArray(s))}return this}},pu=Object.freeze({__proto__:null,ArcCurve:ra,CatmullRomCurve3:wi,CubicBezierCurve:Ar,CubicBezierCurve3:oa,EllipseCurve:Is,LineCurve:Er,LineCurve3:aa,QuadraticBezierCurve:Cr,QuadraticBezierCurve3:la,SplineCurve:Rr}),ca=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new pu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ir=class extends ca{constructor(e){super(),this.type="Path",this.currentPoint=new ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Er(this.currentPoint.clone(),new ze(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Cr(this.currentPoint.clone(),new ze(e,t),new ze(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ar(this.currentPoint.clone(),new ze(e,t),new ze(n,s),new ze(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Rr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Is(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ps=class extends Ir{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ir().fromJSON(s))}return this}};function Gp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=df(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=qp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let u=t;u<s;u+=t){let d=i[u],g=i[u+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Pr(r,o,t,a,l,c,0),o}function df(i,e,t,n,s){let r;if(s===im(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=mu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=mu(o/n|0,i[o],i[o+1],r);return r&&Ls(r,r.next)&&(Dr(r),r=r.next),r}function Yi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ls(t,t.next)||Et(t.prev,t,t.next)===0)){if(Dr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Kp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Hp(i,n,s,r):Vp(i)){e.push(l.i,i.i,c.i),Dr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Wp(Yi(i),e),Pr(i,e,t,n,s,r,2)):o===2&&Xp(i,e,t,n,s,r):Pr(Yi(i),e,t,n,s,r,1);break}}}function Vp(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&or(s,a,r,l,o,c,g.x,g.y)&&Et(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Et(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),g=Math.min(h,f,u),y=Math.max(a,l,c),m=Math.max(h,f,u),p=pc(d,g,e,t,n),_=pc(y,m,e,t,n),M=i.prevZ,b=i.nextZ;for(;M&&M.z>=p&&b&&b.z<=_;){if(M.x>=d&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&or(a,h,l,f,c,u,M.x,M.y)&&Et(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=d&&b.x<=y&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&or(a,h,l,f,c,u,b.x,b.y)&&Et(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&or(a,h,l,f,c,u,M.x,M.y)&&Et(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=_;){if(b.x>=d&&b.x<=y&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&or(a,h,l,f,c,u,b.x,b.y)&&Et(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Wp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ls(n,s)&&mf(n,t,t.next,s)&&Lr(n,s)&&Lr(s,n)&&(e.push(n.i,t.i,s.i),Dr(t),Dr(t.next),t=i=s),t=t.next}while(t!==i);return Yi(t)}function Xp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&em(o,a)){let l=gf(o,a);o=Yi(o,o.next),l=Yi(l,l.next),Pr(o,e,t,n,s,r,0),Pr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=df(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Qp(c))}s.sort(Yp);for(let r=0;r<s.length;r++)t=Zp(s[r],t);return t}function Yp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Zp(i,e){let t=Jp(i,e);if(!t)return e;let n=gf(t,i);return Yi(n,n.next),Yi(t,t.next)}function Jp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ls(i,t))return t;do{if(Ls(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&pf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Lr(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&$p(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function $p(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function Kp(i,e,t,n){let s=i;do s.z===0&&(s.z=pc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jp(s)}function jp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function pc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function or(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&pf(i,e,t,n,s,r,o,a)}function em(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!tm(i,e)&&(Lr(i,e)&&Lr(e,i)&&nm(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||Ls(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ls(i,e){return i.x===e.x&&i.y===e.y}function mf(i,e,t,n){let s=zo(Et(i,e,t)),r=zo(Et(i,e,n)),o=zo(Et(t,n,i)),a=zo(Et(t,n,e));return!!(s!==r&&o!==a||s===0&&Bo(i,t,e)||r===0&&Bo(i,n,e)||o===0&&Bo(t,i,n)||a===0&&Bo(t,e,n))}function Bo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function zo(i){return i>0?1:i<0?-1:0}function tm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&mf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Lr(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function nm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gf(i,e){let t=mc(i.i,i.x,i.y),n=mc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mu(i,e,t,n){let s=mc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function im(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gc=class{static triangulate(e,t,n=2){return Gp(e,t,n)}},ys=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];gu(e),xu(n,e);let o=e.length;t.forEach(gu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,xu(n,t[l]);let a=gc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function gu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ti=class i extends sa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var gn=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let _=p*u-o;for(let M=0;M<c;M++){let b=M*f-r;g.push(b,-_,0),y.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let M=_+c*p,b=_+c*(p+1),w=_+1+c*(p+1),S=_+1+c*p;d.push(M,b,S),d.push(b,w,S)}this.setIndex(d),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Nr=class i extends At{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new k,g=new ze;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}f+=u}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let _=p+m,M=_,b=_+n+1,w=_+n+2,S=_+1;a.push(M,b,S),a.push(b,w,S)}}this.setIndex(a),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ur=class i extends At{constructor(e=new Ps([new ze(0,.5),new ze(-.5,-.5),new ze(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(o,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,g=u.holes;ys.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];ys.isClockWise(_)===!0&&(g[m]=_.reverse())}let y=ys.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];d=d.concat(_)}for(let m=0,p=d.length;m<p;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=y.length;m<p;m++){let _=y[m],M=_[0]+f,b=_[1]+f,w=_[2]+f;n.push(M,b,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return sm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function sm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Fr=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new k,u=new k,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let _=[],M=p/n,b=o+M*a,w=e*Math.cos(b),S=Math.sqrt(e*e-w*w),x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let I=A/t,R=s+I*r;f.x=-S*Math.cos(R),f.y=w,f.z=S*Math.sin(R),g.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(I+x,1-M),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let M=h[p][_+1],b=h[p][_],w=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&d.push(M,b,S),(p!==n-1||l<Math.PI)&&d.push(b,w,S)}this.setIndex(d),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Or=class i extends At{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new k,d=new k,g=new k;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let p=0;p<=s;p++){let _=p/s*r;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,M=(s+1)*(y-1)+m,b=(s+1)*y+m;l.push(p,_,b),l.push(_,M,b)}this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(_u(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_u(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function $t(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let s in n)e[s]=n[s]}return e}function _u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var xf={clone:ji,merge:$t},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ha=class extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ft=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ds=class extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Aa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ua=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fa=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},da=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fc:r=e,a=2*t-n;break;case dc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fc:o=e,l=2*n-t;break;case dc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,_=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,M=(-1-d)*m+(1.5+d)*y+.5*g,b=d*m-d*y;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+_*o[c+w]+M*o[l+w]+b*o[f+w];return r}},pa=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},ma=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ga=class extends Ai{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),y=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*g;return r}let u=a*2,d=e-1;for(let g=0;g!==a;++g){let y=o[c+g],m=o[l+g],p=d*u+g*2,_=f[p],M=f[p+1],b=e*u+g*2,w=h[b],S=h[b+1],x=cm(n,t,_,w,s);r[g]=_f(x,y,M,S,m)}return r}};function _f(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function lm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function cm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=_f(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=lm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ko(e.settings)&&(n.settings={inTangents:gs(e.settings.inTangents,Array),outTangents:gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ga(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case ea:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break;case hc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ko(this.settings)&&(vu(this.settings.inTangents,e),vu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ko(this.settings)&&(yu(this.settings.inTangents,e),yu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Kd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let y=t[f+g];if(y!==t[u+g]||y!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function yu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=ea;var Ei=class extends xn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ur;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};xa.prototype.ValueTypeName="color";var _a=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="number";var va=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Qt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Br=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new va(this.times,this.values,this.getValueSize(),e)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends xn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=ur;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="vector";var Ma=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new Ma,Sa=class{constructor(e){this.manager=e!==void 0?e:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},kr=class extends zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lc=new it,Mu=new k,Su=new k,ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mu),Su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Su),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ss||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Go=new k,Vo=new Qt,kn=new k,Gr=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Go,Vo,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Go,Vo,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vi=new k,bu=new ze,wu=new ze,Gt=class extends Gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,bu,wu),t.subVectors(wu,bu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Vr=class extends Gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xc=class extends ba{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new xc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xs=-90,_s=1,Ri=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(xs,_s,e,t);s.layers=this.layers,this.add(s);let r=new Gt(xs,_s,e,t);r.layers=this.layers,this.add(r);let o=new Gt(xs,_s,e,t);o.layers=this.layers,this.add(o);let a=new Gt(xs,_s,e,t);a.layers=this.layers,this.add(a);let l=new Gt(xs,_s,e,t);l.layers=this.layers,this.add(l);let c=new Gt(xs,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wa=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Jc="\\[\\]\\.:\\/",hm=new RegExp("["+Jc+"]","g"),$c="[^"+Jc+"]",um="[^"+Jc.replace("\\.","")+"]",fm=/((?:WC+[\/:])*)/.source.replace("WC",$c),dm=/(WCOD+)?/.source.replace("WCOD",um),pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),gm=new RegExp("^"+fm+dm+pm+mm+"$"),xm=["material","materials","bones","map"],Ho=["__proto__","constructor","prototype"],_c=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hm,"")}static parseTrackName(e){let t=gm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ho.includes(n)||Ho.includes(t.objectIndex)||Ho.includes(s)||Ho.includes(r)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=_c;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cv=new Float32Array(1);var yt=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}};var nh=class nh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};nh.prototype.isMatrix2=!0;var vc=nh;function Kc(i,e,t,n){let s=_m(n);switch(t){case Bc:return i*e;case ci:return i*e/s.components*s.byteLength;case Pa:return i*e/s.components*s.byteLength;case Li:return i*e*2/s.components*s.byteLength;case La:return i*e*2/s.components*s.byteLength;case zc:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case Da:return i*e*4/s.components*s.byteLength;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $r:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:case Oa:return Math.max(i,16)*Math.max(e,8)/4;case Na:case Fa:return Math.max(i,8)*Math.max(e,8)/2;case Ba:case za:case Ga:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:case jr:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sl:case rl:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case al:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qr:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _m(i){switch(i){case Zt:case Nc:return{byteLength:1,components:1};case Fs:case Uc:case _n:return{byteLength:2,components:1};case Ra:case Ia:return{byteLength:2,components:4};case Fn:case Ca:case Jt:return{byteLength:4,components:1};case Fc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tm(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let g=1;g<u.length;g++){let y=u[d],m=u[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,u[d]=m)}u.length=d+1;for(let g=0,y=u.length;g<y;g++){let m=u[g];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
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
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jm=`#define PI 3.141592653589793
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
} // validated`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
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
}`,d0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,x0=`#ifdef USE_ANISOTROPY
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
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S0=`PhysicalMaterial material;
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
#endif`,b0=`uniform sampler2D dfgLUT;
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
}`,w0=`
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U0=`#if defined( USE_POINTS_UV )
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
#endif`,F0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,k0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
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
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z0=`#ifdef USE_NORMALMAP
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
#endif`,J0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform float backgroundBlurriness;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Gg=`#define LAMBERT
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
}`,Vg=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define PHONG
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
}`,Jg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,jg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Am,alphahash_pars_fragment:Em,alphamap_fragment:Cm,alphamap_pars_fragment:Rm,alphatest_fragment:Im,alphatest_pars_fragment:Pm,aomap_fragment:Lm,aomap_pars_fragment:Dm,batching_pars_vertex:Nm,batching_vertex:Um,begin_vertex:Fm,beginnormal_vertex:Om,bsdfs:Bm,iridescence_fragment:zm,bumpmap_pars_fragment:km,clipping_planes_fragment:Gm,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Wm,color_fragment:Xm,color_pars_fragment:qm,color_pars_vertex:Ym,color_vertex:Zm,common:Jm,defaultnormal_vertex:$m,displacementmap_pars_vertex:Km,displacementmap_vertex:jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:e0,colorspace_fragment:t0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:x0,envmap_vertex:a0,fog_vertex:l0,fog_pars_vertex:c0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:d0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:_0,lights_toon_pars_fragment:v0,lights_phong_fragment:y0,lights_phong_pars_fragment:M0,lights_physical_fragment:S0,lights_physical_pars_fragment:b0,lights_fragment_begin:w0,lights_fragment_maps:T0,lights_fragment_end:A0,lightprobes_pars_fragment:E0,logdepthbuf_fragment:C0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:P0,map_fragment:L0,map_pars_fragment:D0,map_particle_fragment:N0,map_particle_pars_fragment:U0,metalnessmap_fragment:F0,metalnessmap_pars_fragment:O0,morphinstance_vertex:B0,morphcolor_vertex:z0,morphnormal_vertex:k0,morphtarget_pars_vertex:G0,morphtarget_vertex:V0,normal_fragment_begin:H0,normal_fragment_maps:W0,normal_pars_fragment:X0,normal_pars_vertex:q0,normal_vertex:Y0,normalmap_pars_fragment:Z0,clearcoat_normal_fragment_begin:J0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:j0,opaque_fragment:Q0,packing:eg,premultiplied_alpha_fragment:tg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:fg,skinning_vertex:dg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:xg,tonemapping_pars_fragment:_g,transmission_fragment:vg,transmission_pars_fragment:yg,uv_pars_fragment:Mg,uv_pars_vertex:Sg,uv_vertex:bg,worldpos_vertex:wg,background_vert:Tg,background_frag:Ag,backgroundCube_vert:Eg,backgroundCube_frag:Cg,cube_vert:Rg,cube_frag:Ig,depth_vert:Pg,depth_frag:Lg,distance_vert:Dg,distance_frag:Ng,equirect_vert:Ug,equirect_frag:Fg,linedashed_vert:Og,linedashed_frag:Bg,meshbasic_vert:zg,meshbasic_frag:kg,meshlambert_vert:Gg,meshlambert_frag:Vg,meshmatcap_vert:Hg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:qg,meshphong_vert:Yg,meshphong_frag:Zg,meshphysical_vert:Jg,meshphysical_frag:$g,meshtoon_vert:Kg,meshtoon_frag:jg,points_vert:Qg,points_frag:ex,shadow_vert:tx,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},Qi=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Ji});r.uniforms.tEquirect.value=t;let o=new gt(s,r),a=t.minFilter;return t.minFilter===sn&&(t.minFilter=xt),new Ri(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},fl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ri(1,10,null),this._boxMesh=new gt(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===li||e.mapping===Pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dl(i,e,t){return new Qi(i,{minFilter:sn,generateMipmaps:e,type:_n,colorSpace:fr,depthBuffer:t})}function Bs(i,e,t){return new nn({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Ht,blending:Ji,depthTest:!1,depthWrite:!1})}function yf(i){return Bs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mf(i){return Bs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rx=256,Sf=256,ox=512,rh=class{constructor(e){this._cubeMapGenerator=new fl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(to(6/r),16),rx),a=Math.min(2*o,Sf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=dl(o,!1,!1),n.texture.minFilter=xt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ax());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===li||e.mapping===Pi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(to(s),Sf),ox);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ax(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Kn={basic:{uniforms:$t([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:$t([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:$t([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:$t([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:$t([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:$t([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:$t([Oe.points,Oe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:$t([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:$t([Oe.common,Oe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:$t([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:$t([Oe.sprite,Oe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:$t([Oe.common,Oe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:$t([Oe.lights,Oe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Kn.physical={uniforms:$t([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var hl={r:0,b:0,g:0},lx=new it,Vf=new Qe;Vf.set(-1,0,0,0,1,0,0,0,1);function cx(i,e,t,n,s,r){let o=new Xe(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,g=null;function y(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===li||x===Pi||x===qr||x===Yr)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=e.get(S)}return S}function m(w){let S=w.background,x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));let A=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==A){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new rh(i)),x.renderTarget=g.fromTexture(S,A,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function p(w){let S=!1,x=y(w);x===null?M(o,a):x&&x.isColor&&(M(x,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,S){let x=y(S);x&&x.isCubeTexture?(c===void 0&&(c=new gt(new Yn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ji(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vf),c.material.toneMapped=ht.getTransfer(x.colorSpace)!==mt,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new gt(new gn(2,2),new nn({name:"BackgroundMaterial",uniforms:ji(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ht.getTransfer(x.colorSpace)!==mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,S){w.getRGB(hl,Zc(i)),t.buffers.color.setClear(hl.r,hl.g,hl.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:p,addToRenderList:_,dispose:b}}function hx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,F,N,z,Z){let ie=!1,H=f(D,z,N,F);r!==H&&(r=H,c(r.object)),ie=d(D,z,N,Z),ie&&g(D,z,N,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,b(D,F,N,z),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,F,N,z){let Z=z.wireframe===!0,ie=n[F.id];ie===void 0&&(ie={},n[F.id]=ie);let H=D.isInstancedMesh===!0?D.id:0,Q=ie[H];Q===void 0&&(Q={},ie[H]=Q);let K=Q[N.id];K===void 0&&(K={},Q[N.id]=K);let J=K[Z];return J===void 0&&(J=u(l()),K[Z]=J),J}function u(D){let F=[],N=[],z=[];for(let Z=0;Z<t;Z++)F[Z]=0,N[Z]=0,z[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:z,object:D,attributes:{},index:null}}function d(D,F,N,z){let Z=r.attributes,ie=F.attributes,H=0,Q=N.getAttributes();for(let K in Q)if(Q[K].location>=0){let ce=Z[K],te=ie[K];if(te===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(te=D.instanceColor)),ce===void 0||ce.attribute!==te||te&&ce.data!==te.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function g(D,F,N,z){let Z={},ie=F.attributes,H=0,Q=N.getAttributes();for(let K in Q)if(Q[K].location>=0){let ce=ie[K];ce===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(ce=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(ce=D.instanceColor));let te={};te.attribute=ce,ce&&ce.data&&(te.data=ce.data),Z[K]=te,H++}r.attributes=Z,r.attributesNum=H,r.index=z}function y(){let D=r.newAttributes;for(let F=0,N=D.length;F<N;F++)D[F]=0}function m(D){p(D,0)}function p(D,F){let N=r.newAttributes,z=r.enabledAttributes,Z=r.attributeDivisors;N[D]=1,z[D]===0&&(i.enableVertexAttribArray(D),z[D]=1),Z[D]!==F&&(i.vertexAttribDivisor(D,F),Z[D]=F)}function _(){let D=r.newAttributes,F=r.enabledAttributes;for(let N=0,z=F.length;N<z;N++)F[N]!==D[N]&&(i.disableVertexAttribArray(N),F[N]=0)}function M(D,F,N,z,Z,ie,H){H===!0?i.vertexAttribIPointer(D,F,N,Z,ie):i.vertexAttribPointer(D,F,N,z,Z,ie)}function b(D,F,N,z){y();let Z=z.attributes,ie=N.getAttributes(),H=F.defaultAttributeValues;for(let Q in ie){let K=ie[Q];if(K.location>=0){let J=Z[Q];if(J===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let ce=J.normalized,te=J.itemSize,Se=e.get(J);if(Se===void 0)continue;let X=Se.buffer,O=Se.type,me=Se.bytesPerElement,Ie=O===i.INT||O===i.UNSIGNED_INT||J.gpuType===Ca;if(J.isInterleavedBufferAttribute){let Me=J.data,ke=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,je=J.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ue=0;Ue<K.locationSize;Ue++)p(K.location+Ue,Me.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ue=0;Ue<K.locationSize;Ue++)m(K.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ue=0;Ue<K.locationSize;Ue++)M(K.location+Ue,te/K.locationSize,O,ce,ke*me,(je+te/K.locationSize*Ue)*me,Ie)}else{if(J.isInstancedBufferAttribute){for(let Me=0;Me<K.locationSize;Me++)p(K.location+Me,J.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Me=0;Me<K.locationSize;Me++)m(K.location+Me);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Me=0;Me<K.locationSize;Me++)M(K.location+Me,te/K.locationSize,O,ce,te*me,te/K.locationSize*Me*me,Ie)}}else if(H!==void 0){let ce=H[Q];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(K.location,ce);break;case 3:i.vertexAttrib3fv(K.location,ce);break;case 4:i.vertexAttrib4fv(K.location,ce);break;default:i.vertexAttrib1fv(K.location,ce)}}}}_()}function w(){I();for(let D in n){let F=n[D];for(let N in F){let z=F[N];for(let Z in z){let ie=z[Z];for(let H in ie)h(ie[H].object),delete ie[H];delete z[Z]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let N in F){let z=F[N];for(let Z in z){let ie=z[Z];for(let H in ie)h(ie[H].object),delete ie[H];delete z[Z]}}delete n[D.id]}function x(D){for(let F in n){let N=n[F];for(let z in N){let Z=N[z];if(Z[D.id]===void 0)continue;let ie=Z[D.id];for(let H in ie)h(ie[H].object),delete ie[H];delete Z[D.id]}}}function A(D){for(let F in n){let N=n[F],z=D.isInstancedMesh===!0?D.id:0,Z=N[z];if(Z!==void 0){for(let ie in Z){let H=Z[ie];for(let Q in H)h(H[Q].object),delete H[Q];delete Z[ie]}delete N[z],Object.keys(N).length===0&&delete n[F]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function ux(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function fx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Tn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let A=x===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Zt&&x!==Jt&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,maxSamples:w,samples:S}}function dx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Nn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,M=_*4,b=p.clippingState||null;l.value=b,b=h(g,u,M,d);for(let w=0;w!==M;++w)b[w]=t[w];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,b=d;M!==y;++M,b+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var bf=256,px=3,mx=20,Hf=256,Wf=16,gx=3,xx=new k,_x=new Xe,pl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=xx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(_x));let m=new Ri(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bf,to(e))}_fromTexture(e,t){e.mapping===li||e.mapping===Pi?this._setSize(e.image.length===0?bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dl(e,!1,!1),n=Math.log2(e)-px;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vx(),this._integrationMaterial=yx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-gx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Hf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function vx(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hf}u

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
	`)}function yx(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wf}},`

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
	`)}function Mx(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mx}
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
	`)}function Sx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===qr||d===Yr)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Qi(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===qr||d===Yr,y=d===li||d===Pi;if(g||y){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new pl(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return g&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new pl(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===qr?u.mapping=li:d===Yr&&(u.mapping=Pi),u}function l(u){let d=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function bx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vn("WebGLRenderer: "+n+" extension not supported."),s}}}function wx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function f(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,M=m.count>=65535?Es:Xn,b=new M(Math.ceil(_/3)*6,1),w=b.array;if(y!==null){let x=y.array;p=y.version;for(let A=0,I=0;A<_;A+=3){let R=x[A+0],D=x[A+1],F=x[A+2];w[I++]=R,w[I++]=D,w[I++]=D,w[I++]=F,w[I++]=F,w[I++]=R}}else{p=m.version;for(let x=0,A=0;x<_;x+=3){let I=x+0,R=x+1,D=x+2;w[A++]=I,w[A++]=R,w[A++]=R,w[A++]=D,w[A++]=D,w[A++]=I}}b.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,b)}function u(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Tx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=u[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ax(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ex(i,e,t){let n=new WeakMap,s=new ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let b=a.attributes.position.count*M,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*w*4*f),x=new mr(S,b,w,f);x.type=Jt,x.needsUpdate=!0;let A=M*4;for(let R=0;R<f;R++){let D=m[R],F=p[R],N=_[R],z=b*w*4*R;for(let Z=0;Z<D.count;Z++){let ie=Z*A;d===!0&&(s.fromBufferAttribute(D,Z),S[z+ie+0]=s.x,S[z+ie+1]=s.y,S[z+ie+2]=s.z,S[z+ie+3]=0),g===!0&&(s.fromBufferAttribute(F,Z),S[z+ie+4]=s.x,S[z+ie+5]=s.y,S[z+ie+6]=s.z,S[z+ie+7]=0),y===!0&&(s.fromBufferAttribute(N,Z),S[z+ie+8]=s.x,S[z+ie+9]=s.y,S[z+ie+10]=s.z,S[z+ie+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new ze(b,w)},n.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Cx(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Rx={[Tc]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Xr]:"ACES_FILMIC_TONE_MAPPING",[Rc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function Ix(i,e,t,n,s,r){let o=new tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new At;h.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new et([0,2,0,0,2,0],2));let f=new ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new gt(h,f),d=new Vr(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,_=null,M=[],b=!1,w=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let A=0;A<M.length;A++){let I=M[A];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){M=S,b=M.length>0&&M[0].isRenderPass===!0;let x=o.width,A=o.height;M.length>0&&a===null&&(a=new tn(x,A,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new tn(x,A,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new ai(x,A),r===!0&&(c.format=Jn,c.type=Ki)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<M.length;R++){let D=M[R];D.setSize&&D.setSize(x,A),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Zn&&M.length===0)return!1;if(_=x,x!==null){let A=x.width,I=x.height;(o.width!==A||o.height!==I)&&this.setSize(A,I)}return b===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=Zn,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=p,m=!0;let x=performance.now(),A=(x-w)/1e3;w=x;let I=o,R=a;for(let D=0;D<M.length;D++){let F=M[D];F.enabled!==!1&&(F.render(S,R,I,A),F.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(g!==S.outputColorSpace||y!==S.toneMapping){g=S.outputColorSpace,y=S.toneMapping,f.defines={},ht.getTransfer(g)===mt&&(f.defines.SRGB_TRANSFER="");let D=Rx[y];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(_),S.render(u,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Xf=new en,qf=new ai(1,1),Yf=new wr(1),Zf=new mr,Jf=new yi,$f=new br,wf=[],Tf=[],Af=new Float32Array(16),Ef=new Float32Array(9),Cf=new Float32Array(4);function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wf[s];if(r===void 0&&(r=new Float32Array(s),wf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gl(i,e){let t=Tf[e];t===void 0&&(t=new Int32Array(e),Tf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Cf.set(n),i.uniformMatrix2fv(this.addr,!1,Cf),Bt(t,n)}}function Fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Ef.set(n),i.uniformMatrix3fv(this.addr,!1,Ef),Bt(t,n)}}function Ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),Bt(t,n)}}function Bx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Vx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function xl(i){return i.version===0&&(i.compareFunction=Vc,i.needsUpdate=!0),i}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xl(qf):r=Xf,t.setTexture2D(e||r,s)}function Yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jf,s)}function Zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xl(Yf):r=$f,t.setTextureCube(e||r,s)}function Jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zf,s)}function $x(i){switch(i){case 5126:return Px;case 35664:return Lx;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return zx;case 35668:case 35672:return kx;case 35669:case 35673:return Gx;case 5125:return Vx;case 36294:return Hx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}function Kx(i,e){i.uniform1fv(this.addr,e)}function jx(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function Qx(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function e1(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function t1(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function n1(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function i1(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function s1(i,e){i.uniform1iv(this.addr,e)}function r1(i,e){i.uniform2iv(this.addr,e)}function o1(i,e){i.uniform3iv(this.addr,e)}function a1(i,e){i.uniform4iv(this.addr,e)}function l1(i,e){i.uniform1uiv(this.addr,e)}function c1(i,e){i.uniform2uiv(this.addr,e)}function h1(i,e){i.uniform3uiv(this.addr,e)}function u1(i,e){i.uniform4uiv(this.addr,e)}function f1(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=xl(qf):o=Xf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function d1(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Jf,r[o])}function p1(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=xl(Yf):o=$f;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function m1(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zf,r[o])}function g1(i){switch(i){case 5126:return Kx;case 35664:return jx;case 35665:return Qx;case 35666:return e1;case 35674:return t1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return o1;case 35669:case 35673:return a1;case 5125:return l1;case 36294:return c1;case 36295:return h1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}var oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$x(t.type)}},ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g1(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ih=/(\w+)(\])?(\[|\.)?/g;function Rf(i,e){i.seq.push(e),i.map[e.id]=e}function x1(i,e,t){let n=i.name,s=n.length;for(ih.lastIndex=0;;){let r=ih.exec(n),o=ih.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rf(t,c===void 0?new oh(a,i,e):new ah(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new lh(a),Rf(t,f)),t=f}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);x1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function If(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _1=37297,v1=0;function y1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Pf=new Qe;function M1(i){ht._getMatrix(Pf,ht.workingColorSpace,i);let e=`mat3( ${Pf.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case dr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+y1(i.getShaderSource(e),a)}else return r}function S1(i,e){let t=M1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b1={[Tc]:"Linear",[Ac]:"Reinhard",[Ec]:"Cineon",[Xr]:"ACESFilmic",[Rc]:"AgX",[Ic]:"Neutral",[Cc]:"Custom"};function w1(i,e){let t=b1[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ul=new k;function T1(){ht.getLuminanceCoefficients(ul);let i=ul.x.toFixed(4),e=ul.y.toFixed(4),t=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function E1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function io(i){return i!==""}function Df(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(R1,I1)}function I1(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ch(t)}var P1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(i){return i.replace(P1,L1)}function L1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ff(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var D1={[Zi]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function N1(i){return D1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U1={[Pi]:"ENVMAP_MODE_REFRACTION"};function F1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":U1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O1={[Aa]:"ENVMAP_BLENDING_MULTIPLY",[qu]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function B1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":O1[i.combine]||"ENVMAP_BLENDING_NONE"}function z1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=N1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=F1(t),f=B1(t),u=A1(t),d=E1(r),g=s.createProgram(),y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(io).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(io).join(`
`),m.length>0&&(m+=`
`)):(y=[Ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),m=[Ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Zn?w1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,S1("linearToOutputTexel",t.outputColorSpace),T1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),o=ch(o),o=Df(o,t),o=Nf(o,t),a=ch(a),a=Df(a,t),a=Nf(a,t),o=Uf(o),a=Uf(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+y+o,M=p+m+a,b=If(s,s.VERTEX_SHADER,_),w=If(s,s.FRAGMENT_SHADER,M);s.attachShader(g,b),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(w)||"",z=D.trim(),Z=F.trim(),ie=N.trim(),H=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,w);else{let K=Lf(s,b,"vertex"),J=Lf(s,w,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+K+`
`+J)}else z!==""?Ze("WebGLProgram: Program Info Log:",z):(Z===""||ie==="")&&(Q=!1);Q&&(R.diagnostics={runnable:H,programLog:z,vertexShader:{log:Z,prefix:y},fragmentShader:{log:ie,prefix:m}})}s.deleteShader(b),s.deleteShader(w),x=new Os(s,g),A=C1(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let A;this.getAttributes=function(){return A===void 0&&S(this),A};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,_1)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}var k1=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uh(e),t.set(e,n)),n}},uh=class{constructor(e){this.id=k1++,this.code=e,this.usedTimes=0}};function G1(i){return i===Li||i===jr||i===Qr}function V1(i,e,t,n,s,r){let o=new gr,a=new hh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,A,I,R,D,F){let N=R.fog,z=D.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,ie=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||Z,ie),Q=u[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let J=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ce=J!==void 0?J.length:0,te=0;z.morphAttributes.position!==void 0&&(te=1),z.morphAttributes.normal!==void 0&&(te=2),z.morphAttributes.color!==void 0&&(te=3);let Se,X,O,me;if(Q){let Fe=Kn[Q];Se=Fe.vertexShader,X=Fe.fragmentShader}else{Se=x.vertexShader,X=x.fragmentShader;let Fe=a.getVertexShaderStage(x),rt=a.getFragmentShaderStage(x);a.update(x,Fe,rt),O=Fe.id,me=rt.id}let Ie=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),ke=D.isInstancedMesh===!0,je=D.isBatchedMesh===!0,Ue=!!x.map,Ke=!!x.matcap,nt=!!H,L=nt&&H.isPMREMTexture===!0,fe=!!x.aoMap,ge=!!x.lightMap,Ce=!!x.bumpMap&&x.wireframe===!1,Te=!!x.normalMap,De=!!x.displacementMap,V=!!x.emissiveMap,Y=!!x.metalnessMap,le=!!x.roughnessMap,xe=x.anisotropy>0,E=x.clearcoat>0,ee=x.diffuseRoughness>0,$=x.dispersion>0,j=x.retroreflectivity>0,G=x.iridescence>0,ye=x.sheen>0,de=x.transmission>0,he=xe&&!!x.anisotropyMap,T=E&&!!x.clearcoatMap,v=E&&!!x.clearcoatNormalMap,P=E&&!!x.clearcoatRoughnessMap,B=ee&&!!x.diffuseRoughnessMap,W=G&&!!x.iridescenceMap,oe=G&&!!x.iridescenceThicknessMap,_e=ye&&!!x.sheenColorMap,ne=ye&&!!x.sheenRoughnessMap,ae=!!x.specularMap,be=!!x.specularColorMap,Ne=!!x.specularIntensityMap,U=de&&!!x.transmissionMap,pe=de&&!!x.thicknessMap,ve=!!x.gradientMap,Ae=!!x.alphaMap,Re=x.alphaTest>0,Ee=!!x.alphaHash,qe=!!x.extensions,we=Zn;x.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(we=i.toneMapping);let tt=L?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,He={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Se,fragmentShader:X,defines:x.defines,customVertexShaderID:O,customFragmentShaderID:me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:je,batchingColor:je&&D._colorsTexture!==null,instancing:ke,instancingColor:ke&&D.instanceColor!==null,instancingMorph:ke&&D.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:Ke,envMap:nt,envMapMode:nt&&H.mapping,envMapPMREM:L,envMapMaxLod:L?tt.length-1:null,envMapSize:L?tt[0].width:null,aoMap:fe,lightMap:ge,bumpMap:Ce,normalMap:Te,displacementMap:De,emissiveMap:V,normalMapObjectSpace:Te&&x.normalMapType===Ku,normalMapTangentSpace:Te&&x.normalMapType===eo,packedNormalMap:Te&&x.normalMapType===eo&&G1(x.normalMap.format),metalnessMap:Y,roughnessMap:le,anisotropy:xe,anisotropyMap:he,clearcoat:E,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:P,diffuseRoughness:ee,diffuseRoughnessMap:B,dispersion:$,retroreflection:j,iridescence:G,iridescenceMap:W,iridescenceThicknessMap:oe,sheen:ye,sheenColorMap:_e,sheenRoughnessMap:ne,specularMap:ae,specularColorMap:be,specularIntensityMap:Ne,transmission:de,transmissionMap:U,thicknessMap:pe,gradientMap:ve,opaque:x.transparent===!1&&x.blending===Us&&x.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Re,alphaHash:Ee,combine:x.combine,mapUv:Ue&&d(x.map.channel),aoMapUv:fe&&d(x.aoMap.channel),lightMapUv:ge&&d(x.lightMap.channel),bumpMapUv:Ce&&d(x.bumpMap.channel),normalMapUv:Te&&d(x.normalMap.channel),displacementMapUv:De&&d(x.displacementMap.channel),emissiveMapUv:V&&d(x.emissiveMap.channel),metalnessMapUv:Y&&d(x.metalnessMap.channel),roughnessMapUv:le&&d(x.roughnessMap.channel),anisotropyMapUv:he&&d(x.anisotropyMap.channel),clearcoatMapUv:T&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:W&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(x.sheenRoughnessMap.channel),specularMapUv:ae&&d(x.specularMap.channel),specularColorMapUv:be&&d(x.specularColorMap.channel),specularIntensityMapUv:Ne&&d(x.specularIntensityMap.channel),transmissionMapUv:U&&d(x.transmissionMap.channel),thicknessMapUv:pe&&d(x.thicknessMap.channel),alphaMapUv:Ae&&d(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Te||xe),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(Ue||Ae),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&Te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:te,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===mt,decodeVideoTextureEmissive:V&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===cn,flipSided:x.side===Ht,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&x.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function y(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)A.push(I),A.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(A,x),p(A,x)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function p(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let A=u[x.type],I;if(A){let R=Kn[A];I=xf.clone(R.uniforms)}else I=x.uniforms;return I}function M(x,A){let I=h.get(A);return I!==void 0?++I.usedTimes:(I=new z1(i,A,x,s),c.push(I),h.set(A,I)),I}function b(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:S}}function H1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function W1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Of(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,y,m,p){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[e]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=g,_.materialVariant=o(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=m,_.group=p),e++,_}function l(u,d,g,y,m,p,_){_.reversedDepth===!0&&(m=-m);let M=a(u,d,g,y,m,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(u,d,g,y,m,p){let _=a(u,d,g,y,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,d){t.length>1&&t.sort(u||W1),n.length>1&&n.sort(d||Of),s.length>1&&s.sort(d||Of)}function f(){for(let u=e,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function X1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Bf,i.set(n,[o])):s>=r.length?(o=new Bf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function q1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Xe};break;case"SpotLight":t={position:new k,direction:new k,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Y1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z1=0;function J1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $1(i){let e=new q1,t=Y1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new it,o=new it;function a(c){let h=0,f=0,u=0,d=0,g=0,y=0,m=0,p=0,_=0,M=0,b=0,w=0,S=0,x=0,A=0,I=0;c.sort(J1);for(let D=0,F=c.length;D<F;D++){let N=c[D],z=N.color,Z=N.intensity,ie=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Li?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=z.r*Z,f+=z.g*Z,u+=z.b*Z;else if(N.isSunLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,J=t.get(N);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=H;let ce=K.getViewportCount();for(let te=0;te<ce;te++)n.sunShadowMatrix[y+te]=K.getMatrix(te),n.sunShadowCascade[y+te]=K._cascadeData[te];y+=ce,g++}n.sun[d]=Q,d++}else if(N.isDirectionalLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,J=t.get(N);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=N.shadow.matrix,w++}n.directional[m]=Q,m++}else if(N.isSpotLight){let Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(z).multiplyScalar(Z),Q.distance=ie,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,n.spot[_]=Q;let K=N.shadow;if(N.map&&(n.spotLightMap[A]=N.map,A++,K.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[_]=K.matrix,N.castShadow){let J=t.get(N);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=H,x++}_++}else if(N.isRectAreaLight){let Q=e.get(N);Q.color.copy(z).multiplyScalar(Z),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=Q,M++}else if(N.isPointLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let K=N.shadow,J=t.get(N);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,J.shadowCameraNear=K.camera.near,J.shadowCameraFar=K.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=N.shadow.matrix,S++}n.point[p]=Q,p++}else if(N.isHemisphereLight){let Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(Z),Q.groundColor.copy(N.groundColor).multiplyScalar(Z),n.hemi[b]=Q,b++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==M||R.hemiLength!==b||R.numSunShadows!==g||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=p,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-I,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=m,R.pointLength=p,R.spotLength=_,R.rectAreaLength=M,R.hemiLength=b,R.numSunShadows=g,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=A,n.version=Z1++)}function l(c,h){let f=0,u=0,d=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let b=c[_];if(b.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),f++}else if(b.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(b.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function zf(i){let e=new $1(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function K1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new zf(i),e.set(s,[a])):r>=o.length?(a=new zf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var j1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q1=`uniform sampler2D shadow_pass;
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
}`,e_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],t_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],kf=new it,no=new k,sh=new k;function n_(i,e,t){let n=new Mi,s=new ze,r=new ze,o=new ft,a=new ua,l=new fa,c={},h=t.maxTextureSize,f={[Ii]:Ht,[Ht]:Ii,[cn]:cn},u=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:j1,fragmentShader:Q1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new gt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zi;let p=this.type;this.render=function(S,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Eu&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zi);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ji),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=p!==this.type;N&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(Z=>Z.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,Z=S.length;z<Z;z++){let ie=S[z],H=ie.shadow;if(H===void 0){Ze("WebGLShadowMap:",ie,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=K,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ns){if(ie.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new tn(s.x,s.y,{format:Li,type:_n,minFilter:xt,magFilter:xt,generateMipmaps:!1}),H.map.texture.name=ie.name+".shadowMap",H.map.depthTexture=new ai(s.x,s.y,Jt),H.map.depthTexture.name=ie.name+".shadowMapDepth",H.map.depthTexture.format=Hn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ct,H.map.depthTexture.magFilter=Ct}else ie.isPointLight?(H.map=new Qi(s.x),H.map.depthTexture=new wr(s.x,Fn)):(H.map=new tn(s.x,s.y),H.map.depthTexture=new ai(s.x,s.y,Fn)),H.map.depthTexture.name=ie.name+".shadowMap",H.map.depthTexture.format=Hn,this.type===Zi?(H.map.depthTexture.compareFunction=K?Gc:kc,H.map.depthTexture.minFilter=xt,H.map.depthTexture.magFilter=xt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ct,H.map.depthTexture.magFilter=Ct);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let J=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();ie.isPointLight!==!0&&H.updateMatrices(ie,A);let ce=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:A.layers;for(let te=0;te<J;te++){let Se=H.getCamera(te);if(ie.isPointLight){let X=H.camera,O=H.matrix,me=ie.distance||X.far;me!==X.far&&(X.far=me,X.updateProjectionMatrix()),no.setFromMatrixPosition(ie.matrixWorld),X.position.copy(no),sh.copy(X.position),sh.add(e_[te]),X.up.copy(t_[te]),X.lookAt(sh),X.updateMatrixWorld(),O.makeTranslation(-no.x,-no.y,-no.z),kf.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),H._frustum.setFromProjectionMatrix(kf,X.coordinateSystem,X.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,te),i.clear();else{te===0&&(i.setRenderTarget(H.map),i.clear());let X=H.getViewport(te);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),F.viewport(o)}n=H.getFrustum(te),b(x,A,Se,ie,ce,this.type)}H.isPointLightShadow!==!0&&this.type===Ns&&_(H,A),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(I,R,D)};function _(S,x){let A=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new tn(s.x,s.y,{format:Li,type:_n}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,A,u,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,A,d,y,null)}function M(S,x,A,I){let R=null,D=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=A.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,N=x.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let Z=z[N];Z===void 0&&(Z=R.clone(),z[N]=Z,x.addEventListener("dispose",w)),R=Z}if(R.visible=x.visible,R.wireframe=x.wireframe,I===Ns?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,A.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=A}return R}function b(S,x,A,I,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Ns)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let z=e.update(S),Z=S.material;if(Array.isArray(Z)){let ie=z.groups;for(let H=0,Q=ie.length;H<Q;H++){let K=ie[H],J=Z[K.materialIndex];if(J&&J.visible){let ce=M(S,J,I,D);S.onBeforeShadow(i,S,x,A,z,ce,K),i.renderBufferDirect(A,null,z,ce,S,K),S.onAfterShadow(i,S,x,A,z,ce,K)}}}else if(Z.visible){let ie=M(S,Z,I,D);S.onBeforeShadow(i,S,x,A,z,ie,null),i.renderBufferDirect(A,null,z,ie,S,null),S.onAfterShadow(i,S,x,A,z,ie,null)}}let N=S.children;for(let z=0,Z=N.length;z<Z;z++)b(N[z],x,A,I,R,D)}function w(S){S.target.removeEventListener("dispose",w);for(let A in c){let I=c[A],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function i_(i,e){function t(){let U=!1,pe=new ft,ve=null,Ae=new ft(0,0,0,0);return{setMask:function(Re){ve!==Re&&!U&&(i.colorMask(Re,Re,Re,Re),ve=Re)},setLocked:function(Re){U=Re},setClear:function(Re,Ee,qe,we,tt){tt===!0&&(Re*=we,Ee*=we,qe*=we),pe.set(Re,Ee,qe,we),Ae.equals(pe)===!1&&(i.clearColor(Re,Ee,qe,we),Ae.copy(pe))},reset:function(){U=!1,ve=null,Ae.set(-1,0,0,0)}}}function n(){let U=!1,pe=!1,ve=null,Ae=null,Re=null;return{setReversed:function(Ee){if(pe!==Ee){let qe=e.get("EXT_clip_control");Ee?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),pe=Ee;let we=Re;Re=null,this.setClear(we)}},getReversed:function(){return pe},setTest:function(Ee){Ee?Me(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(Ee){ve!==Ee&&!U&&(i.depthMask(Ee),ve=Ee)},setFunc:function(Ee){if(pe&&(Ee=cf[Ee]),Ae!==Ee){switch(Ee){case qo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Ko:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=Ee}},setLocked:function(Ee){U=Ee},setClear:function(Ee){Re!==Ee&&(Re=Ee,pe&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){U=!1,ve=null,Ae=null,Re=null,pe=!1}}}function s(){let U=!1,pe=null,ve=null,Ae=null,Re=null,Ee=null,qe=null,we=null,tt=null;return{setTest:function(He){U||(He?Me(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(He){pe!==He&&!U&&(i.stencilMask(He),pe=He)},setFunc:function(He,Fe,rt){(ve!==He||Ae!==Fe||Re!==rt)&&(i.stencilFunc(He,Fe,rt),ve=He,Ae=Fe,Re=rt)},setOp:function(He,Fe,rt){(Ee!==He||qe!==Fe||we!==rt)&&(i.stencilOp(He,Fe,rt),Ee=He,qe=Fe,we=rt)},setLocked:function(He){U=He},setClear:function(He){tt!==He&&(i.clearStencil(He),tt=He)},reset:function(){U=!1,pe=null,ve=null,Ae=null,Re=null,Ee=null,qe=null,we=null,tt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],y=null,m=!1,p=null,_=null,M=null,b=null,w=null,S=null,x=null,A=new Xe(0,0,0),I=0,R=!1,D=null,F=null,N=null,z=null,Z=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=Q>=2);let J=null,ce={},te=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),X=new ft().fromArray(te),O=new ft().fromArray(Se);function me(U,pe,ve,Ae){let Re=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(U,Ee),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<ve;qe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(pe+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return Ee}let Ie={};Ie[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(i.DEPTH_TEST),o.setFunc(Ms),Te(!1),De(yc),Me(i.CULL_FACE),ge(Ji);function Me(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function ke(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function je(U,pe){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pe&&u[i.READ_FRAMEBUFFER]===pe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pe),u[i.DRAW_FRAMEBUFFER]=pe,u[i.READ_FRAMEBUFFER]=pe,!0):u[U]===pe?!1:(i.bindFramebuffer(U,pe),u[U]=pe,!0)}function Ue(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function Ke(U,pe){let ve=g,Ae=!1;if(U){ve=d.get(pe),ve===void 0&&(ve=[],d.set(pe,ve));let Re=U.textures;if(ve.length!==Re.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,qe=Re.length;Ee<qe;Ee++)ve[Ee]=i.COLOR_ATTACHMENT0+Ee;ve.length=Re.length,Ae=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(ve)}function nt(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let L={[$i]:i.FUNC_ADD,[Ru]:i.FUNC_SUBTRACT,[Iu]:i.FUNC_REVERSE_SUBTRACT};L[Pu]=i.MIN,L[Lu]=i.MAX;let fe={[Du]:i.ZERO,[Nu]:i.ONE,[Uu]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[zu]:i.DST_COLOR,[Ou]:i.DST_ALPHA,[Fu]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[Bu]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Hu]:i.ONE_MINUS_CONSTANT_COLOR,[Wu]:i.CONSTANT_ALPHA,[Xu]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(U,pe,ve,Ae,Re,Ee,qe,we,tt,He){if(U===Ji){m===!0&&(ke(i.BLEND),m=!1);return}if(m===!1&&(Me(i.BLEND),m=!0),U!==Cu){if(U!==p||He!==R){if((_!==$i||w!==$i)&&(i.blendEquation(i.FUNC_ADD),_=$i,w=$i),He)switch(U){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",U);break}else switch(U){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",U);break}M=null,b=null,S=null,x=null,A.set(0,0,0),I=0,p=U,R=He}return}Re=Re||pe,Ee=Ee||ve,qe=qe||Ae,(pe!==_||Re!==w)&&(i.blendEquationSeparate(L[pe],L[Re]),_=pe,w=Re),(ve!==M||Ae!==b||Ee!==S||qe!==x)&&(i.blendFuncSeparate(fe[ve],fe[Ae],fe[Ee],fe[qe]),M=ve,b=Ae,S=Ee,x=qe),(we.equals(A)===!1||tt!==I)&&(i.blendColor(we.r,we.g,we.b,tt),A.copy(we),I=tt),p=U,R=!1}function Ce(U,pe){U.side===cn?ke(i.CULL_FACE):Me(i.CULL_FACE);let ve=U.side===Ht;pe&&(ve=!ve),Te(ve),U.blending===Us&&U.transparent===!1?ge(Ji):ge(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ae=U.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Y(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(U){D!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),D=U)}function De(U){U!==Tu?(Me(i.CULL_FACE),U!==F&&(U===yc?i.cullFace(i.BACK):U===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),F=U}function V(U){U!==N&&(H&&i.lineWidth(U),N=U)}function Y(U,pe,ve){U?(Me(i.POLYGON_OFFSET_FILL),(z!==pe||Z!==ve)&&(z=pe,Z=ve,o.getReversed()&&(pe=-pe,ve=-ve),i.polygonOffset(pe,ve))):ke(i.POLYGON_OFFSET_FILL)}function le(U){U?Me(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function xe(U){U===void 0&&(U=i.TEXTURE0+ie-1),J!==U&&(i.activeTexture(U),J=U)}function E(U,pe,ve){ve===void 0&&(J===null?ve=i.TEXTURE0+ie-1:ve=J);let Ae=ce[ve];Ae===void 0&&(Ae={type:void 0,texture:void 0},ce[ve]=Ae),(Ae.type!==U||Ae.texture!==pe)&&(J!==ve&&(i.activeTexture(ve),J=ve),i.bindTexture(U,pe||Ie[U]),Ae.type=U,Ae.texture=pe)}function ee(){let U=ce[J];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{i.compressedTexImage2D(...arguments)}catch(U){Je("WebGLState:",U)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(U){Je("WebGLState:",U)}}function G(){try{i.texSubImage2D(...arguments)}catch(U){Je("WebGLState:",U)}}function ye(){try{i.texSubImage3D(...arguments)}catch(U){Je("WebGLState:",U)}}function de(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Je("WebGLState:",U)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Je("WebGLState:",U)}}function T(){try{i.texStorage2D(...arguments)}catch(U){Je("WebGLState:",U)}}function v(){try{i.texStorage3D(...arguments)}catch(U){Je("WebGLState:",U)}}function P(){try{i.texImage2D(...arguments)}catch(U){Je("WebGLState:",U)}}function B(){try{i.texImage3D(...arguments)}catch(U){Je("WebGLState:",U)}}function W(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function oe(U,pe){f[U]!==pe&&(i.pixelStorei(U,pe),f[U]=pe)}function _e(U){X.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),X.copy(U))}function ne(U){O.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),O.copy(U))}function ae(U,pe){let ve=c.get(pe);ve===void 0&&(ve=new WeakMap,c.set(pe,ve));let Ae=ve.get(U);Ae===void 0&&(Ae=i.getUniformBlockIndex(pe,U.name),i.uniformBlockBinding(pe,Ae,Ae),ve.set(U,Ae))}function be(U,pe,ve){let Re=c.get(pe).get(U);l[Re]!==ve&&(i.bindBufferBase(i.UNIFORM_BUFFER,Re,ve),l[Re]=ve)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},J=null,ce={},u={},l={},d=new WeakMap,g=[],y=null,m=!1,p=null,_=null,M=null,b=null,w=null,S=null,x=null,A=new Xe(0,0,0),I=0,R=!1,D=null,F=null,N=null,z=null,Z=null,X.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:ke,bindFramebuffer:je,getBoundFramebuffer:Ue,drawBuffers:Ke,useProgram:nt,setBlending:ge,setMaterial:Ce,setFlipSided:Te,setCullFace:De,setLineWidth:V,setPolygonOffset:Y,setScissorTest:le,activeTexture:xe,bindTexture:E,unbindTexture:ee,compressedTexImage2D:$,compressedTexImage3D:j,texImage2D:P,texImage3D:B,pixelStorei:oe,getParameter:W,updateUBOMapping:ae,uniformBlockBinding:be,texStorage2D:T,texStorage3D:v,texSubImage2D:G,texSubImage3D:ye,compressedTexSubImage2D:de,compressedTexSubImage3D:he,scissor:_e,viewport:ne,reset:Ne}}function s_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,y=new FinalizationRegistry(T=>g.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,v){return m?new OffscreenCanvas(T,v):pr("canvas")}function _(T,v,P){let B=1,W=he(T);if((W.width>P||W.height>P)&&(B=P/Math.max(W.width,W.height)),B<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let oe=Math.floor(B*W.width),_e=Math.floor(B*W.height);u===void 0&&(u=p(oe,_e));let ne=v?p(oe,_e):u;return ne.width=oe,ne.height=_e,ne.getContext("2d").drawImage(T,0,0,oe,_e),Ze("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+oe+"x"+_e+")."),ne}else return"data"in T&&Ze("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),T;return T}function M(T){return T.type===Jt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function b(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(T,v,P,B,W,oe=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let _e;B&&(_e=e.get("EXT_texture_norm16"),_e||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=v;if(v===i.RED&&(P===i.FLOAT&&(ne=i.R32F),P===i.HALF_FLOAT&&(ne=i.R16F),P===i.UNSIGNED_BYTE&&(ne=i.R8),P===i.UNSIGNED_SHORT&&_e&&(ne=_e.R16_EXT),P===i.SHORT&&_e&&(ne=_e.R16_SNORM_EXT)),v===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(ne=i.R8UI),P===i.UNSIGNED_SHORT&&(ne=i.R16UI),P===i.UNSIGNED_INT&&(ne=i.R32UI),P===i.BYTE&&(ne=i.R8I),P===i.SHORT&&(ne=i.R16I),P===i.INT&&(ne=i.R32I)),v===i.RG&&(P===i.FLOAT&&(ne=i.RG32F),P===i.HALF_FLOAT&&(ne=i.RG16F),P===i.UNSIGNED_BYTE&&(ne=i.RG8),P===i.UNSIGNED_SHORT&&_e&&(ne=_e.RG16_EXT),P===i.SHORT&&_e&&(ne=_e.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(ne=i.RG8UI),P===i.UNSIGNED_SHORT&&(ne=i.RG16UI),P===i.UNSIGNED_INT&&(ne=i.RG32UI),P===i.BYTE&&(ne=i.RG8I),P===i.SHORT&&(ne=i.RG16I),P===i.INT&&(ne=i.RG32I)),v===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),P===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),P===i.UNSIGNED_INT&&(ne=i.RGB32UI),P===i.BYTE&&(ne=i.RGB8I),P===i.SHORT&&(ne=i.RGB16I),P===i.INT&&(ne=i.RGB32I)),v===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),P===i.UNSIGNED_INT&&(ne=i.RGBA32UI),P===i.BYTE&&(ne=i.RGBA8I),P===i.SHORT&&(ne=i.RGBA16I),P===i.INT&&(ne=i.RGBA32I)),v===i.RGB&&(P===i.UNSIGNED_SHORT&&_e&&(ne=_e.RGB16_EXT),P===i.SHORT&&_e&&(ne=_e.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),v===i.RGBA){let ae=oe?dr:ht.getTransfer(W);P===i.FLOAT&&(ne=i.RGBA32F),P===i.HALF_FLOAT&&(ne=i.RGBA16F),P===i.UNSIGNED_BYTE&&(ne=ae===mt?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&_e&&(ne=_e.RGBA16_EXT),P===i.SHORT&&_e&&(ne=_e.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(T,v){let P;return T?v===null||v===Fn||v===Ki?P=i.DEPTH24_STENCIL8:v===Jt?P=i.DEPTH32F_STENCIL8:v===Fs&&(P=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Fn||v===Ki?P=i.DEPTH_COMPONENT24:v===Jt?P=i.DEPTH_COMPONENT32F:v===Fs&&(P=i.DEPTH_COMPONENT16),P}function A(T,v){return M(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ct&&T.minFilter!==xt?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function I(T){let v=new WeakRef(T);n.get(T).__ref=v,g.add(v),y.register(T,v,v)}function R(T){let v=n.get(T).__ref;v!==void 0&&(g.delete(v),y.unregister(v))}function D(T){N(T.target)}function F(T){z(T.target)}function N(T){T.removeEventListener("dispose",D),R(T),ie(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function z(T){T.removeEventListener("dispose",F),R(T),Q(T)}function Z(){for(let T of g){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?z(v):N(v))}g.clear(),f.clear()}function ie(T){let v=n.get(T);if(v.__webglInit===void 0)return;let P=T.source,B=d.get(P);if(B){let W=B[v.__cacheKey];W.usedTimes--,W.usedTimes===0&&H(T),Object.keys(B).length===0&&d.delete(P)}n.remove(T)}function H(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let P=T.source,B=d.get(P);delete B[v.__cacheKey],o.memory.textures--}function Q(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let P=T.depthTexture;if(P&&P.renderTarget===T&&N(P),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(v.__webglFramebuffer[W]))for(let oe=0;oe<v.__webglFramebuffer[W].length;oe++)i.deleteFramebuffer(v.__webglFramebuffer[W][oe]);else i.deleteFramebuffer(v.__webglFramebuffer[W]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[W])}else{if(Array.isArray(v.__webglFramebuffer))for(let W=0;W<v.__webglFramebuffer.length;W++)i.deleteFramebuffer(v.__webglFramebuffer[W]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let W=0;W<v.__webglColorRenderbuffer.length;W++)v.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[W]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let B=T.textures;for(let W=0,oe=B.length;W<oe;W++){let _e=n.get(B[W]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(B[W])}n.remove(T)}let K=0;function J(){K=0}function ce(){return K}function te(T){K=T}function Se(){let T=K;return T>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,T}function X(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function O(T,v){let P=n.get(T);if(T.isVideoTexture&&ye(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&P.__version!==T.version){let B=T.image;if(B===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(P,T,v);return}}else T.isExternalTexture&&(P.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+v)}function me(T,v){let P=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&P.__version!==T.version){ge(P,T,v);return}else T.isExternalTexture&&(P.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+v)}function Ie(T,v){let P=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&P.__version!==T.version){ge(P,T,v);return}t.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+v)}function Me(T,v){let P=n.get(T);if(T.version>0&&P.__version!==T.version){Ce(P,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+v)}let ke={[ln]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},je={[Ct]:i.NEAREST,[Ea]:i.NEAREST_MIPMAP_NEAREST,[Lc]:i.NEAREST_MIPMAP_LINEAR,[xt]:i.LINEAR,[Ju]:i.LINEAR_MIPMAP_NEAREST,[sn]:i.LINEAR_MIPMAP_LINEAR},Ue={[Qu]:i.NEVER,[Vc]:i.ALWAYS,[ef]:i.LESS,[kc]:i.LEQUAL,[tf]:i.EQUAL,[Gc]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function Ke(T,v){let P=v.magFilter,B=v.minFilter;if(v.type===Jt&&v.format!==Hn&&v.format!==Jn&&e.has("OES_texture_float_linear")===!1&&((P!==Ct||B!==Ct&&B!==Ea)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=Ct,B=B!==Ct&&B!==xt&&v.mipmaps.length>0?Ea:Ct),i.texParameteri(T,i.TEXTURE_WRAP_S,ke[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ke[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ke[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,je[P]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,je[B]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ue[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ct||v.minFilter!==Lc&&v.minFilter!==sn||v.type===Jt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function nt(T,v){let P=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",D),I(v));let B=v.source,W=d.get(B);W===void 0&&(W={},d.set(B,W));let oe=X(v);if(oe!==T.__cacheKey){W[oe]===void 0&&(W[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,P=!0),W[oe].usedTimes++;let _e=W[T.__cacheKey];_e!==void 0&&(W[T.__cacheKey].usedTimes--,_e.usedTimes===0&&H(v)),T.__cacheKey=oe,T.__webglTexture=W[oe].texture}return P}function L(T,v,P){return Math.floor(Math.floor(T/P)/v)}function fe(T,v,P,B){let oe=T.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,P,B,v.data);else{oe.sort((Ne,U)=>Ne.start-U.start);let _e=0;for(let Ne=1;Ne<oe.length;Ne++){let U=oe[_e],pe=oe[Ne],ve=U.start+U.count,Ae=L(pe.start,v.width,4),Re=L(U.start,v.width,4);pe.start<=ve+1&&Ae===Re&&L(pe.start+pe.count-1,v.width,4)===Ae?U.count=Math.max(U.count,pe.start+pe.count-U.start):(++_e,oe[_e]=pe)}oe.length=_e+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ne=0,U=oe.length;Ne<U;Ne++){let pe=oe[Ne],ve=Math.floor(pe.start/4),Ae=Math.ceil(pe.count/4),Re=ve%v.width,Ee=Math.floor(ve/v.width),qe=Ae,we=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,Re,Ee,qe,we,P,B,v.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function ge(T,v,P){let B=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(B=i.TEXTURE_3D);let W=nt(T,v),oe=v.source;t.bindTexture(B,T.__webglTexture,i.TEXTURE0+P);let _e=n.get(oe);if(oe.version!==_e.__version||W===!0){if(t.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let we=ht.getPrimaries(ht.workingColorSpace),tt=v.colorSpace===hi?null:ht.getPrimaries(v.colorSpace),He=v.colorSpace===hi||we===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ae=_(v.image,!1,s.maxTextureSize);ae=de(v,ae);let be=r.convert(v.format,v.colorSpace),Ne=r.convert(v.type),U=S(v.internalFormat,be,Ne,v.normalized,v.colorSpace,v.isVideoTexture);Ke(B,v);let pe,ve=v.mipmaps,Ae=v.isVideoTexture!==!0,Re=_e.__version===void 0||W===!0,Ee=oe.dataReady,qe=A(v,ae);if(v.isDepthTexture)U=x(v.format===Jn,v.type),Re&&(Ae?t.texStorage2D(i.TEXTURE_2D,1,U,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,U,ae.width,ae.height,0,be,Ne,null));else if(v.isDataTexture)if(ve.length>0){Ae&&Re&&t.texStorage2D(i.TEXTURE_2D,qe,U,ve[0].width,ve[0].height);for(let we=0,tt=ve.length;we<tt;we++)pe=ve[we],Ae?Ee&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,pe.width,pe.height,be,Ne,pe.data):t.texImage2D(i.TEXTURE_2D,we,U,pe.width,pe.height,0,be,Ne,pe.data);v.generateMipmaps=!1}else Ae?(Re&&t.texStorage2D(i.TEXTURE_2D,qe,U,ae.width,ae.height),Ee&&fe(v,ae,be,Ne)):t.texImage2D(i.TEXTURE_2D,0,U,ae.width,ae.height,0,be,Ne,ae.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ae&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,U,ve[0].width,ve[0].height,ae.depth);for(let we=0,tt=ve.length;we<tt;we++)if(pe=ve[we],v.format!==Tn)if(be!==null)if(Ae){if(Ee)if(v.layerUpdates.size>0){let He=Kc(pe.width,pe.height,v.format,v.type);for(let Fe of v.layerUpdates){let rt=pe.data.subarray(Fe*He/pe.data.BYTES_PER_ELEMENT,(Fe+1)*He/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,Fe,pe.width,pe.height,1,be,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,pe.width,pe.height,ae.depth,be,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,U,pe.width,pe.height,ae.depth,0,pe.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,pe.width,pe.height,ae.depth,be,Ne,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,U,pe.width,pe.height,ae.depth,0,be,Ne,pe.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Ae&&Re&&t.texStorage2D(i.TEXTURE_2D,qe,U,ve[0].width,ve[0].height);for(let we=0,tt=ve.length;we<tt;we++)pe=ve[we],v.format!==Tn?be!==null?Ae?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,pe.width,pe.height,be,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,we,U,pe.width,pe.height,0,pe.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Ee&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,pe.width,pe.height,be,Ne,pe.data):t.texImage2D(i.TEXTURE_2D,we,U,pe.width,pe.height,0,be,Ne,pe.data)}else if(v.isDataArrayTexture)if(Ae){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,U,ae.width,ae.height,ae.depth),Ee)if(v.layerUpdates.size>0){let we=Kc(ae.width,ae.height,v.format,v.type);for(let tt of v.layerUpdates){let He=ae.data.subarray(tt*we/ae.data.BYTES_PER_ELEMENT,(tt+1)*we/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ae.width,ae.height,1,be,Ne,He)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,be,Ne,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,ae.width,ae.height,ae.depth,0,be,Ne,ae.data);else if(v.isData3DTexture)Ae?(Re&&t.texStorage3D(i.TEXTURE_3D,qe,U,ae.width,ae.height,ae.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,be,Ne,ae.data)):t.texImage3D(i.TEXTURE_3D,0,U,ae.width,ae.height,ae.depth,0,be,Ne,ae.data);else if(v.isFramebufferTexture){if(Re)if(Ae)t.texStorage2D(i.TEXTURE_2D,qe,U,ae.width,ae.height);else{let we=ae.width,tt=ae.height;for(let He=0;He<qe;He++)t.texImage2D(i.TEXTURE_2D,He,U,we,tt,0,be,Ne,null),we>>=1,tt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let we=i.canvas;if(we.getAttribute("content")!=="drawable"&&we.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==we){we.appendChild(ae),f.add(v),we.onpaint=rt=>{let Pt=rt.changedElements;for(let Cn of f)Pt.includes(Cn.image)&&(Cn.needsUpdate=!0)},we.requestPaint();return}let tt;try{tt=we.getElementImageDefaultSize(ae)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;we.requestPaint();return}let He=Math.ceil(tt.width),Fe=Math.ceil(tt.height);if(He===0||Fe===0)return;(Re||T.__width!==He||T.__height!==Fe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Fe,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=He,T.__height=Fe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ae,{width:He,height:Fe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Ae&&Re){let we=he(ve[0]);t.texStorage2D(i.TEXTURE_2D,qe,U,we.width,we.height)}for(let we=0,tt=ve.length;we<tt;we++)pe=ve[we],Ae?Ee&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,be,Ne,pe):t.texImage2D(i.TEXTURE_2D,we,U,be,Ne,pe);v.generateMipmaps=!1}else if(Ae){if(Re){let we=he(ae);t.texStorage2D(i.TEXTURE_2D,qe,U,we.width,we.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ne,ae)}else t.texImage2D(i.TEXTURE_2D,0,U,be,Ne,ae);M(v)&&v.mipmapsAutoUpdate===!0&&b(B),_e.__version=oe.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Ce(T,v,P){if(v.image.length!==6)return;let B=nt(T,v),W=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+P);let oe=n.get(W);if(W.version!==oe.__version||B===!0){t.activeTexture(i.TEXTURE0+P);let _e=ht.getPrimaries(ht.workingColorSpace),ne=v.colorSpace===hi?null:ht.getPrimaries(v.colorSpace),ae=v.colorSpace===hi||_e===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let be=v.isCompressedTexture||v.image[0].isCompressedTexture,Ne=v.image[0]&&v.image[0].isDataTexture,U=[];for(let Fe=0;Fe<6;Fe++)!be&&!Ne?U[Fe]=_(v.image[Fe],!0,s.maxCubemapSize):U[Fe]=Ne?v.image[Fe].image:v.image[Fe],U[Fe]=de(v,U[Fe]);let pe=U[0],ve=r.convert(v.format,v.colorSpace),Ae=r.convert(v.type),Re=S(v.internalFormat,ve,Ae,v.normalized,v.colorSpace),Ee=v.isVideoTexture!==!0,qe=oe.__version===void 0||B===!0,we=W.dataReady,tt=A(v,pe);Ke(i.TEXTURE_CUBE_MAP,v);let He;if(v.isDepthTexture){if(Re=x(v.format===Jn,v.type),qe)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,pe.width,pe.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Re,pe.width,pe.height,0,ve,Ae,null)}else if(be){Ee&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Re,pe.width,pe.height);for(let Fe=0;Fe<6;Fe++){He=U[Fe].mipmaps;for(let rt=0;rt<He.length;rt++){let Pt=He[rt];v.format!==Tn?ve!==null?Ee?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,rt,0,0,Pt.width,Pt.height,ve,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,rt,Re,Pt.width,Pt.height,0,Pt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,rt,0,0,Pt.width,Pt.height,ve,Ae,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,rt,Re,Pt.width,Pt.height,0,ve,Ae,Pt.data)}}}else{if(He=v.mipmaps,Ee&&qe){He.length>0&&tt++;let Fe=he(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Re,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(Ne){Ee?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,U[Fe].width,U[Fe].height,ve,Ae,U[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Re,U[Fe].width,U[Fe].height,0,ve,Ae,U[Fe].data);for(let rt=0;rt<He.length;rt++){let Cn=He[rt].image[Fe].image;Ee?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,rt+1,0,0,Cn.width,Cn.height,ve,Ae,Cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,rt+1,Re,Cn.width,Cn.height,0,ve,Ae,Cn.data)}}else{Ee?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,ve,Ae,U[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Re,ve,Ae,U[Fe]);for(let rt=0;rt<He.length;rt++){let Pt=He[rt];Ee?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,rt+1,0,0,ve,Ae,Pt.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,rt+1,Re,ve,Ae,Pt.image[Fe])}}}M(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),oe.__version=W.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Te(T,v,P,B,W,oe){let _e=r.convert(P.format,P.colorSpace),ne=r.convert(P.type),ae=S(P.internalFormat,_e,ne,P.normalized,P.colorSpace),be=n.get(v),Ne=n.get(P);if(Ne.__renderTarget=v,!be.__hasExternalTextures){let U=Math.max(1,v.width>>oe),pe=Math.max(1,v.height>>oe);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?t.texImage3D(W,oe,ae,U,pe,v.depth,0,_e,ne,null):t.texImage2D(W,oe,ae,U,pe,0,_e,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),G(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,W,Ne.__webglTexture,0,j(v)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,W,Ne.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(T,v,P){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let B=v.depthTexture,W=B&&B.isDepthTexture?B.type:null,oe=x(v.stencilBuffer,W),_e=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;G(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j(v),oe,v.width,v.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,j(v),oe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,oe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,T)}else{let B=v.textures;for(let W=0;W<B.length;W++){let oe=B[W],_e=r.convert(oe.format,oe.colorSpace),ne=r.convert(oe.type),ae=S(oe.internalFormat,_e,ne,oe.normalized,oe.colorSpace);G(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j(v),ae,v.width,v.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,j(v),ae,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ae,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function V(T,v,P){let B=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(v.depthTexture);W.__renderTarget=v;let oe=B?v.depthTexture.image[0]:v.depthTexture.image;(!W.__webglTexture||oe.width!==v.width||oe.height!==v.height)&&(oe.width=v.width,oe.height=v.height,v.depthTexture.needsUpdate=!0),B?Me(v.depthTexture,0):O(v.depthTexture,0);let _e=W.__webglTexture,ne=j(v),ae=B?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,be=v.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Hn)G(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ae,_e,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,be,ae,_e,0);else if(v.depthTexture.format===Jn)G(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ae,_e,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,be,ae,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Y(T){let v=n.get(T),P=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let B=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),B){let W=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,B.removeEventListener("dispose",W)};B.addEventListener("dispose",W),v.__depthDisposeCallback=W}v.__boundDepthTexture=B}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(P)for(let B=0;B<6;B++)V(v.__webglFramebuffer[B],T,B);else T.texture.mipmaps.length>0?V(v.__webglFramebuffer[0],T,0):V(v.__webglFramebuffer,T,0);else if(P){v.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[B]),v.__webglDepthbuffer[B]===void 0)v.__webglDepthbuffer[B]=i.createRenderbuffer(),De(v.__webglDepthbuffer[B],T,!1);else{let W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,oe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),De(v.__webglDepthbuffer,T,!1);else{let W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(T,v,P){let B=n.get(T);v!==void 0&&Te(B.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&Y(T)}function xe(T){let v=T.texture,P=n.get(T),B=n.get(v);T.addEventListener("dispose",F),I(T);let W=T.textures,oe=T.isWebGLCubeRenderTarget===!0,_e=W.length>1;if(_e||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=v.version,o.memory.textures++),oe){P.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(v.mipmaps.length>0){P.__webglFramebuffer[ne]=[];for(let ae=0;ae<v.mipmaps.length;ae++)P.__webglFramebuffer[ne][ae]=i.createFramebuffer()}else P.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(v.mipmaps.length>0){P.__webglFramebuffer=[];for(let ne=0;ne<v.mipmaps.length;ne++)P.__webglFramebuffer[ne]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(_e)for(let ne=0,ae=W.length;ne<ae;ne++){let be=n.get(W[ne]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&G(T)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let ne=0;ne<W.length;ne++){let ae=W[ne];P.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[ne]);let be=r.convert(ae.format,ae.colorSpace),Ne=r.convert(ae.type),U=S(ae.internalFormat,be,Ne,ae.normalized,ae.colorSpace,T.isXRRenderTarget===!0),pe=j(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,U,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,P.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),De(P.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,v);for(let ne=0;ne<6;ne++)if(v.mipmaps.length>0)for(let ae=0;ae<v.mipmaps.length;ae++)Te(P.__webglFramebuffer[ne][ae],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ae);else Te(P.__webglFramebuffer[ne],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);M(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ne=0,ae=W.length;ne<ae;ne++){let be=W[ne],Ne=n.get(be),U=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(U=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Ne.__webglTexture),Ke(U,be),Te(P.__webglFramebuffer,T,be,i.COLOR_ATTACHMENT0+ne,U,0),M(be)&&b(U)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ne=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,B.__webglTexture),Ke(ne,v),v.mipmaps.length>0)for(let ae=0;ae<v.mipmaps.length;ae++)Te(P.__webglFramebuffer[ae],T,v,i.COLOR_ATTACHMENT0,ne,ae);else Te(P.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,ne,0);M(v)?b(ne):v.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Y(T)}function E(T){let v=T.textures;for(let P=0,B=v.length;P<B;P++){let W=v[P];if(M(W)&&W.mipmapsAutoUpdate===!0){let oe=w(T),_e=n.get(W).__webglTexture;t.bindTexture(oe,_e),b(oe),t.unbindTexture()}}}let ee=[];function $(T){if(T.samples>0){if(G(T)===!1){let v=T.textures,P=T.width,B=T.height,W=i.COLOR_BUFFER_BIT,oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(T),ne=v.length>1;if(ne)for(let be=0;be<v.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let be=0;be<v.length;be++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);let Ne=n.get(v[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,P,B,0,0,P,B,W,i.NEAREST),l===!0&&(ee.length=0,ee.push(i.COLOR_ATTACHMENT0+be),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ee.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let be=0;be<v.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);let Ne=n.get(v[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function j(T){return Math.min(s.maxSamples,T.samples)}function G(T){let v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ye(T){let v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function de(T,v){let P=T.colorSpace,B=T.format,W=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||P!==fr&&P!==hi&&(ht.getTransfer(P)===mt?(B!==Tn||W!==Zt)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",P)),v}function he(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=J,this.getTextureUnits=ce,this.setTextureUnits=te,this.setTexture2D=O,this.setTexture2DArray=me,this.setTexture3D=Ie,this.setTextureCube=Me,this.rebindTextures=le,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=G,this.dispose=Z}function r_(i,e){function t(n,s=hi){let r,o=ht.getTransfer(s);if(n===Zt)return i.UNSIGNED_BYTE;if(n===Ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return i.BYTE;if(n===Uc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===Ca)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===Jt)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===Bc)return i.ALPHA;if(n===zc)return i.RGB;if(n===Tn)return i.RGBA;if(n===Hn)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===ci)return i.RED;if(n===Pa)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===La)return i.RG_INTEGER;if(n===Da)return i.RGBA_INTEGER;if(n===Zr||n===Jr||n===$r||n===Kr)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Ua||n===Fa||n===Oa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===za||n===ka||n===Ga||n===Va||n===jr||n===Ha)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ba||n===za)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ka)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ga)return r.COMPRESSED_R11_EAC;if(n===Va)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===Ha)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ya)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Za)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ja)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$a)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===rl||n===ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sl)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===al||n===ll||n===Qr||n===cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nn({vertexShader:o_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends Wn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new fh,p={},_=t.getContextAttributes(),M=null,b=null,w=[],S=[],x=new ze,A=null,I=null,R=new Gt;R.viewport=new ft;let D=new Gt;D.viewport=new ft;let F=[R,D],N=new wa,z=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let O=w[X];return O===void 0&&(O=new As,w[X]=O),O.getTargetRaySpace()},this.getControllerGrip=function(X){let O=w[X];return O===void 0&&(O=new As,w[X]=O),O.getGripSpace()},this.getHand=function(X){let O=w[X];return O===void 0&&(O=new As,w[X]=O),O.getHandSpace()};function ie(X){let O=S.indexOf(X.inputSource);if(O===-1)return;let me=w[O];me!==void 0&&(me.update(X.inputSource,X.frame,c||o),me.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let X=0;X<w.length;X++){let O=S[X];O!==null&&(S[X]=null,w[X].disconnect(O))}z=null,Z=null,m.reset();for(let X in p)delete p[X];if(e.setRenderTarget(M),d=null,u=null,f=null,s=null,b=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),I!==null){let X=I.camera;X.fov=I.fov,X.zoom=I.zoom,X.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ie=null,Me=null;_.depth&&(Me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=_.stencil?Jn:Hn,Ie=_.stencil?Ki:Fn);let ke={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new tn(u.textureWidth,u.textureHeight,{format:Tn,type:Zt,depthTexture:new ai(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new tn(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(X){for(let O=0;O<X.removed.length;O++){let me=X.removed[O],Ie=S.indexOf(me);Ie>=0&&(S[Ie]=null,w[Ie].disconnect(me))}for(let O=0;O<X.added.length;O++){let me=X.added[O],Ie=S.indexOf(me);if(Ie===-1){for(let ke=0;ke<w.length;ke++)if(ke>=S.length){S.push(me),Ie=ke;break}else if(S[ke]===null){S[ke]=me,Ie=ke;break}if(Ie===-1)break}let Me=w[Ie];Me&&Me.connect(me)}}function K(X,O){O===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(O.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let O=X.near,me=X.far;m.texture!==null&&(m.depthNear>0&&(O=m.depthNear),m.depthFar>0&&(me=m.depthFar)),N.near=D.near=R.near=O,N.far=D.far=R.far=me,(z!==N.near||Z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,Z=N.far),N.layers.mask=X.layers.mask|6,R.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let Ie=X.parent,Me=N.cameras;K(N,Ie);for(let ke=0;ke<Me.length;ke++)K(Me[ke],Ie);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&X.isPerspectiveCamera&&(I={camera:X,fov:X.fov,zoom:X.zoom}),J(X,N,Ie)};function J(X,O,me){me===null?X.matrix.copy(O.matrixWorld):(X.matrix.copy(me.matrixWorld),X.matrix.invert(),X.matrix.multiply(O.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(O.projectionMatrix),X.projectionMatrixInverse.copy(O.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ws*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(X){return p[X]};let ce=null;function te(X,O){if(h=O.getViewerPose(c||o),g=O,h!==null){let me=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Ie=!1;me.length!==N.cameras.length&&(N.cameras.length=0,Ie=!0);for(let Ue=0;Ue<me.length;Ue++){let Ke=me[Ue],nt=null;if(d!==null)nt=d.getViewport(Ke);else{let fe=f.getViewSubImage(u,Ke);nt=fe.viewport,Ue===0&&(e.setRenderTargetTextures(b,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(b))}let L=F[Ue];L===void 0&&(L=new Gt,L.layers.enable(Ue),L.viewport=new ft,F[Ue]=L),L.matrix.fromArray(Ke.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(Ke.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(nt.x,nt.y,nt.width,nt.height),Ue===0&&(N.matrix.copy(L.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ie===!0&&N.cameras.push(L)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ue=f.getDepthInformation(me[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,s.renderState)}if(Me&&Me.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Ue=0;Ue<me.length;Ue++){let Ke=me[Ue].camera;if(Ke){let nt=p[Ke];nt||(nt=new Tr,p[Ke]=nt);let L=f.getCameraImage(Ke);nt.sourceTexture=L}}}}for(let me=0;me<w.length;me++){let Ie=S[me],Me=w[me];Ie!==null&&Me!==void 0&&Me.update(Ie,O,c||o)}ce&&ce(X,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}let Se=new Gf;Se.setAnimationLoop(te),this.setAnimationLoop=function(X){ce=X},this.dispose=function(){}}},l_=new it,Kf=new Qe;Kf.set(-1,0,0,0,1,0,0,0,1);function c_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ht&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ht&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),M=_.envMap,b=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Kf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h_(i,e,t,n){let s={},r={};function o(_,M){let b=M.program;n.uniformBlockBinding(_,b,s[_.id])}function a(_,M){let b=s[_.id];b===void 0&&(g(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(_,w);let S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let M=i.createBuffer(),b=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],b=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=b.length;S<x;S++){let A=b[S];if(Array.isArray(A))for(let I=0,R=A.length;I<R;I++)h(A[I],S,I,w);else h(A,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,b,w){if(u(_,M,b,w)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let A=0;for(let I=0;I<x.length;I++){let R=x[I],D=y(R,!0);f(R,_.__data,A),A+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function f(_,M,b){typeof _=="number"||typeof _=="boolean"?M[b]=_:_.isMatrix3?(M[b]=_.elements[0],M[b+1]=_.elements[1],M[b+2]=_.elements[2],M[b+3]=0,M[b+4]=_.elements[3],M[b+5]=_.elements[4],M[b+6]=_.elements[5],M[b+7]=0,M[b+8]=_.elements[6],M[b+9]=_.elements[7],M[b+10]=_.elements[8],M[b+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-b),b):_.toArray(M,b)}function u(_,M,b,w){let S=_.value,x=M+"_"+b;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let A=w[x],I=!1;for(let R=0;R<S.length;R++)d(S[R],A,R)===!0&&(I=!0);return I}return d(S,w,x)}function d(_,M,b){if(M[b]===void 0)return typeof _=="number"||typeof _=="boolean"?M[b]=_:ArrayBuffer.isView(_)?M[b]=_.slice():M[b]=_.clone(),!0;{let w=M[b];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function g(_){let M=_.uniforms,b=0,w=16;for(let x=0,A=M.length;x<A;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,D=I.length;R<D;R++){let F=I[R],N=Array.isArray(F.value)?F.value:[F.value],z=Array.isArray(M[x])||Array.isArray(F.value),Z=b;for(let H=0,Q=N.length;H<Q;H++){let K=N[H],J=y(K,z),ce=b%w,te=ce%J.boundary,Se=ce+te;b+=te,Se!==0&&w-Se<J.storage&&(b+=w-Se),H===0&&(Z=b),b+=J.storage}let ie=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new ie((b-Z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=Z}}let S=b%w;return S>0&&(b+=w-S),_.__size=b,_.__cache={},this}function y(_,M){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:p}}var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function f_(){return $n===null&&($n=new Vt(u_,16,16,Li,_n),$n.name="DFG_LUT",$n.minFilter=xt,$n.magFilter=xt,$n.wrapS=Gn,$n.wrapT=Gn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var ml=class{constructor(e={}){let{canvas:t=of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Zt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=d,m=new Set([Da,La,Pa]),p=new Set([Zt,Fn,Fs,Ki,Ra,Ia]),_=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],A=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,N=null,z=null,Z=null;this._outputColorSpace=kt;let ie=0,H=0,Q=null,K=-1,J=null,ce=new ft,te=new ft,Se=null,X=new Xe(0),O=0,me=t.width,Ie=t.height,Me=1,ke=null,je=null,Ue=new ft(0,0,me,Ie),Ke=new ft(0,0,me,Ie),nt=!1,L=new Mi,fe=new ia,ge=!1,Ce=!1,Te=new it,De=new k,V=new ft,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function xe(){return Q===null?Me:1}let E=n;function ee(C,q){return t.getContext(C,q)}let $,j,G,ye,de,he,T,v,P,B,W,oe,_e,ne,ae,be,Ne,U,pe,ve,Ae,Re,Ee;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),E===null){let q="webgl2";if(E=ee(q,C),E===null)throw ee(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(C){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Je("WebGLRenderer: "+C.message),C}function qe(){$=new bx(E),$.init(),Ae=new r_(E,$),j=new fx(E,$,e,Ae),G=new i_(E,$),j.reversedDepthBuffer&&u&&G.buffers.depth.setReversed(!0),N=E.createFramebuffer(),z=E.createFramebuffer(),Z=E.createFramebuffer(),ye=new Ax(E),de=new H1,he=new s_(E,$,G,de,j,Ae,ye),T=new Sx(R),v=new Tm(E),Re=new hx(E,v),P=new wx(E,v,ye,Re),B=new Cx(E,P,v,Re,ye),U=new Ex(E,j,he),ae=new dx(de),W=new V1(R,T,$,j,Re,ae),oe=new c_(R,de),_e=new X1,ne=new K1($),Ne=new cx(R,T,G,B,g,l),be=new n_(R,B,j),Ee=new h_(E,ye,j,G),pe=new ux(E,$,ye),ve=new Tx(E,$,ye),ye.programs=W.programs,R.capabilities=j,R.extensions=$,R.properties=de,R.renderLists=_e,R.shadowMap=be,R.state=G,R.info=ye}y!==Zt&&(I=new Ix(y,t.width,t.height,a,s,r));let we=new dh(R,E);this.xr=we,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let C=$.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=$.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(C){C===void 0||C===Me||(Me=C,this.setSize(me,Ie,!1))},this.getSize=function(C){return C.set(me,Ie)},this.setSize=function(C,q,ue=!0){if(we.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}me=C,Ie=q,t.width=Math.floor(C*Me),t.height=Math.floor(q*Me),ue===!0&&(t.style.width=C+"px",t.style.height=q+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(me*Me,Ie*Me).floor()},this.setDrawingBufferSize=function(C,q,ue){me=C,Ie=q,Me=ue,t.width=Math.floor(C*ue),t.height=Math.floor(q*ue),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,C,q)},this.setEffects=function(C){if(y===Zt){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let q=0;q<C.length;q++)if(C[q].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ce)},this.getViewport=function(C){return C.copy(Ue)},this.setViewport=function(C,q,ue,se){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,q,ue,se),G.viewport(ce.copy(Ue).multiplyScalar(xe()).round())},this.getScissor=function(C){return C.copy(Ke)},this.setScissor=function(C,q,ue,se){C.isVector4?Ke.set(C.x,C.y,C.z,C.w):Ke.set(C,q,ue,se),G.scissor(te.copy(Ke).multiplyScalar(xe()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(C){G.setScissorTest(nt=C)},this.setOpaqueSort=function(C){ke=C},this.setTransparentSort=function(C){je=C},this.getClearColor=function(C){return C.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,ue=!0){let se=0;if(C){let re=!1;if(Q!==null){let Pe=Q.texture.format;re=m.has(Pe)}if(re){let Pe=Q.texture.type,Ge=p.has(Pe),Le=Ne.getClearColor(),Be=Ne.getClearAlpha(),Ye=Le.r,$e=Le.g,ct=Le.b;Ge?(_[0]=Ye,_[1]=$e,_[2]=ct,_[3]=Be,E.clearBufferuiv(E.COLOR,0,_)):(M[0]=Ye,M[1]=$e,M[2]=ct,M[3]=Be,E.clearBufferiv(E.COLOR,0,M))}else se|=E.COLOR_BUFFER_BIT}q&&(se|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(se|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&E.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),F=C},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),I!==null&&I.dispose(),Ne.dispose(),_e.dispose(),ne.dispose(),he.dispose(),de.dispose(),T.dispose(),B.dispose(),P.dispose(),Re.dispose(),Ee.dispose(),W.dispose(),we.dispose(),we.removeEventListener("sessionstart",Ch),we.removeEventListener("sessionend",Rh),zi.stop()};function tt(C){C.preventDefault(),Wc("WebGLRenderer: Context Lost."),D=!0}function He(){Wc("WebGLRenderer: Context Restored."),D=!1;let C=ye.autoReset,q=be.enabled,ue=be.autoUpdate,se=be.needsUpdate,re=be.type;qe(),ye.autoReset=C,be.enabled=q,be.autoUpdate=ue,be.needsUpdate=se,be.type=re}function Fe(C){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function rt(C){let q=C.target;q.removeEventListener("dispose",rt),Pt(q)}function Pt(C){Cn(C),de.remove(C)}function Cn(C){let q=de.get(C).programs;q!==void 0&&(q.forEach(function(ue){W.releaseProgram(ue)}),(C.isShaderMaterial||C.isNodeMaterial)&&W.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,ue,se,re,Pe){q===null&&(q=Y);let Ge=re.isMesh&&re.matrixWorld.determinantAffine()<0,Le=qd(C,q,ue,se,re);G.setMaterial(se,Ge);let Be=ue.index,Ye=1;if(se.wireframe===!0){if(Be=P.getWireframeAttribute(ue),Be===void 0)return;Ye=2}let $e=ue.drawRange,ct=ue.attributes.position,We=$e.start*Ye,lt=($e.start+$e.count)*Ye;Pe!==null&&(We=Math.max(We,Pe.start*Ye),lt=Math.min(lt,(Pe.start+Pe.count)*Ye)),Be!==null?(We=Math.max(We,0),lt=Math.min(lt,Be.count)):ct!=null&&(We=Math.max(We,0),lt=Math.min(lt,ct.count));let Rt=lt-We;if(Rt<0||Rt===1/0)return;Re.setup(re,se,Le,ue,Be);let vt,_t=pe;if(Be!==null&&(vt=v.get(Be),_t=ve,_t.setIndex(vt)),re.isMesh)se.wireframe===!0?(G.setLineWidth(se.wireframeLinewidth*xe()),_t.setMode(E.LINES)):_t.setMode(E.TRIANGLES);else if(re.isLine){let Wt=se.linewidth;Wt===void 0&&(Wt=1),G.setLineWidth(Wt*xe()),re.isLineSegments?_t.setMode(E.LINES):re.isLineLoop?_t.setMode(E.LINE_LOOP):_t.setMode(E.LINE_STRIP)}else re.isPoints?_t.setMode(E.POINTS):re.isSprite&&_t.setMode(E.TRIANGLES);if(re.isBatchedMesh)if($.get("WEBGL_multi_draw"))_t.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Wt=re._multiDrawStarts,Ve=re._multiDrawCounts,jt=re._multiDrawCount,pt=Be?v.get(Be).bytesPerElement:1,ki=de.get(se).currentProgram.getUniforms();for(let Xt=0;Xt<jt;Xt++)ki.setValue(E,"_gl_DrawID",Xt),_t.render(Wt[Xt]/pt,Ve[Xt])}else if(re.isInstancedMesh)_t.renderInstances(We,Rt,re.count);else if(ue.isInstancedBufferGeometry){let Wt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Ve=Math.min(ue.instanceCount,Wt);_t.renderInstances(We,Rt,Ve)}else _t.render(We,Rt)};function Eh(C,q,ue,se){F!==null&&C.isNodeMaterial&&F.setObject(se,C),ge===!0&&ae.setState(C,ue,!1),C.transparent===!0&&C.side===cn&&C.forceSinglePass===!1?(C.side=Ht,C.needsUpdate=!0,Ks(C,q,se),C.side=Ii,C.needsUpdate=!0,Ks(C,q,se),C.side=cn):Ks(C,q,se)}this.compile=function(C,q,ue=null){ue===null&&(ue=C),F!==null&&F.renderStart(C,q,ue),S=ne.get(ue),S.init(q),A.push(S),ue.traverseVisible(function(re){re.isLight&&re.layers.test(q.layers)&&(S.pushLight(re),re.castShadow&&S.pushShadow(re))}),C!==ue&&C.traverseVisible(function(re){re.isLight&&re.layers.test(q.layers)&&(S.pushLight(re),re.castShadow&&S.pushShadow(re))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Ce=this.localClippingEnabled,ge=ae.init(this.clippingPlanes,Ce),ge===!0&&ae.setGlobalState(this.clippingPlanes,q),F!==null&&be.render(S.state.shadowsArray,ue,q);let se=new Set;return C.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Pe=re.material;if(Pe)if(Array.isArray(Pe))for(let Ge=0;Ge<Pe.length;Ge++){let Le=Pe[Ge];Eh(Le,ue,q,re),se.add(Le)}else Eh(Pe,ue,q,re),se.add(Pe)}),S=A.pop(),F!==null&&F.renderEnd(),se},this.compileAsync=function(C,q,ue=null){let se=this.compile(C,q,ue);return new Promise(re=>{function Pe(){if(se.forEach(function(Ge){let Be=de.get(Ge).currentProgram;(Be===void 0||Be.isReady())&&se.delete(Ge)}),se.size===0){re(C);return}setTimeout(Pe,10)}$.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Nl=null;function Wd(C){Nl&&Nl(C)}function Ch(){zi.stop()}function Rh(){zi.start()}let zi=new Gf;zi.setAnimationLoop(Wd),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(C){Nl=C,we.setAnimationLoop(C),C===null?zi.stop():zi.start()},we.addEventListener("sessionstart",Ch),we.addEventListener("sessionend",Rh),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(C,q);let ue=we.enabled===!0&&we.isPresenting===!0,se=I!==null&&(Q===null||ue)&&I.begin(R,Q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(q),q=we.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,q,Q),S=ne.get(C,A.length),S.init(q),S.state.textureUnits=he.getTextureUnits(),A.push(S),Te.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?fe.setFromArrayCamera(q):L.setFromProjectionMatrix(Te,Sn,q.reversedDepth),Ce=this.localClippingEnabled,ge=ae.init(this.clippingPlanes,Ce),w=_e.get(C,x.length),w.init(),x.push(w),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let Ge=R.xr.getDepthSensingMesh();Ge!==null&&Ul(Ge,q,-1/0,R.sortObjects)}Ul(C,q,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(ke,je),le=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,le&&Ne.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ae.beginShadows();let re=S.state.shadowsArray;if(be.render(re,C,q),ge===!0&&ae.endShadows(),(se&&I.hasRenderPass())===!1){let Ge=w.opaque,Le=w.transmissive;if(S.setupLights(),q.isArrayCamera){let Be=q.cameras;if(Le.length>0)for(let Ye=0,$e=Be.length;Ye<$e;Ye++){let ct=Be[Ye];Ph(Ge,Le,C,ct)}le&&Ne.render(C);for(let Ye=0,$e=Be.length;Ye<$e;Ye++){let ct=Be[Ye];Ih(w,C,ct,ct.viewport)}}else Le.length>0&&Ph(Ge,Le,C,q),le&&Ne.render(C),Ih(w,C,q)}Q!==null&&H===0&&(he.updateMultisampleRenderTarget(Q),he.updateRenderTargetMipmap(Q)),se&&I.end(R),C.isScene===!0&&C.onAfterRender(R,C,q),Re.resetDefaultState(),K=-1,J=null,A.pop(),A.length>0?(S=A[A.length-1],he.setTextureUnits(S.state.textureUnits),ge===!0&&ae.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,F!==null&&F.renderEnd()};function Ul(C,q,ue,se){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)ue=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Ge=q.isArrayCamera?fe:L;if(!C.frustumCulled||C.intersectsFrustum(Ge)){se&&V.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Te);let Le=B.update(C),Be=C.material;Be.visible&&w.push(C,Le,Be,ue,V.z,null,q)}}else if(C.isMesh||C.isLine||C.isPoints){let Ge=q.isArrayCamera?fe:L;if(!C.frustumCulled||C.intersectsFrustum(Ge)){let Le=B.update(C),Be=C.material;if(se&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),V.copy(C.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),V.copy(Le.boundingSphere.center)),V.applyMatrix4(C.matrixWorld).applyMatrix4(Te)),Array.isArray(Be)){let Ye=Le.groups;for(let $e=0,ct=Ye.length;$e<ct;$e++){let We=Ye[$e],lt=Be[We.materialIndex];lt&&lt.visible&&w.push(C,Le,lt,ue,V.z,We,q)}}else Be.visible&&w.push(C,Le,Be,ue,V.z,null,q)}}}let Pe=C.children;for(let Ge=0,Le=Pe.length;Ge<Le;Ge++)Ul(Pe[Ge],q,ue,se)}function Ih(C,q,ue,se){let{opaque:re,transmissive:Pe,transparent:Ge}=C;S.setupLightsView(ue),ge===!0&&ae.setGlobalState(R.clippingPlanes,ue),se&&G.viewport(ce.copy(se)),re.length>0&&fo(re,q,ue),Pe.length>0&&fo(Pe,q,ue),Ge.length>0&&fo(Ge,q,ue),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function Ph(C,q,ue,se){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[se.id]===void 0){let We=$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[se.id]=new tn(1,1,{generateMipmaps:!0,type:We?_n:Zt,minFilter:sn,samples:Math.max(4,j.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Pe=S.state.transmissionRenderTarget[se.id],Ge=se.viewport||ce;Pe.setSize(Ge.z*R.transmissionResolutionScale,Ge.w*R.transmissionResolutionScale);let Le=R.getRenderTarget(),Be=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(Pe),R.getClearColor(X),O=R.getClearAlpha(),O<1&&R.setClearColor(16777215,.5),R.clear(),le&&Ne.render(ue);let $e=R.toneMapping;R.toneMapping=Zn;let ct=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),S.setupLightsView(se),ge===!0&&ae.setGlobalState(R.clippingPlanes,se),fo(C,ue,se),he.updateMultisampleRenderTarget(Pe),he.updateRenderTargetMipmap(Pe),$.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let lt=0,Rt=q.length;lt<Rt;lt++){let vt=q[lt],{object:_t,geometry:Wt,material:Ve,group:jt}=vt;if(Ve.side===cn&&_t.layers.test(se.layers)){let pt=Ve.side;Ve.side=Ht,Ve.needsUpdate=!0,Lh(_t,ue,se,Wt,Ve,jt),Ve.side=pt,Ve.needsUpdate=!0,We=!0}}We===!0&&(he.updateMultisampleRenderTarget(Pe),he.updateRenderTargetMipmap(Pe))}R.setRenderTarget(Le,Be,Ye),R.setClearColor(X,O),ct!==void 0&&(se.viewport=ct),R.toneMapping=$e}function fo(C,q,ue){let se=q.isScene===!0?q.overrideMaterial:null;for(let re=0,Pe=C.length;re<Pe;re++){let Ge=C[re],{object:Le,geometry:Be,group:Ye}=Ge,$e=Ge.material;$e.allowOverride===!0&&se!==null&&($e=se),Le.layers.test(ue.layers)&&Lh(Le,q,ue,Be,$e,Ye)}}function Lh(C,q,ue,se,re,Pe){F!==null&&re.isNodeMaterial&&F.setObject(C,re),C.onBeforeRender(R,q,ue,se,re,Pe),C.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),re.onBeforeRender(R,q,ue,se,C,Pe),re.transparent===!0&&re.side===cn&&re.forceSinglePass===!1?(re.side=Ht,re.needsUpdate=!0,R.renderBufferDirect(ue,q,se,re,C,Pe),re.side=Ii,re.needsUpdate=!0,R.renderBufferDirect(ue,q,se,re,C,Pe),re.side=cn):R.renderBufferDirect(ue,q,se,re,C,Pe),C.onAfterRender(R,q,ue,se,re,Pe)}function Dh(C){let q=0;for(let ue of C)ue.texture!==null&&q++;return q}function Ks(C,q,ue){q.isScene!==!0&&(q=Y);let se=de.get(C),re=S.state.lights,Pe=S.state.shadowsArray,Ge=re.state.version,Le=W.getParameters(C,re.state,Pe,q,ue,S.state.lightProbeGridArray),Be=W.getProgramCacheKey(Le),Ye=se.programs;se.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?q.environment:null,se.fog=q.fog;let $e=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;se.envMap=T.get(C.envMap||se.environment,$e),se.envMapRotation=se.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,Ye===void 0&&(C.addEventListener("dispose",rt),Ye=new Map,se.programs=Ye,se.programVariants=new Map);let ct=Ye.get(Be);if(ct!==void 0){if(se.currentProgram===ct&&se.lightsStateVersion===Ge)return Uh(C,Le),ct}else Le.uniforms=W.getUniforms(C),F!==null&&C.isNodeMaterial&&F.build(C,ue,Le),C.onBeforeCompile(Le,R),ct=W.acquireProgram(Le,Be),Ye.set(Be,ct),se.uniforms=Le.uniforms;let We=se.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(We.clippingPlanes=ae.uniform),Uh(C,Le),se.needsLights=Zd(C),se.lightsStateVersion=Ge,se.needsLights&&(We.ambientLightColor.value=re.state.ambient,We.sunLights.value=re.state.sun,We.sunLightShadows.value=re.state.sunShadow,We.directionalLights.value=re.state.directional,We.directionalLightShadows.value=re.state.directionalShadow,We.spotLights.value=re.state.spot,We.spotLightShadows.value=re.state.spotShadow,We.rectAreaLights.value=re.state.rectArea,We.ltc_1.value=re.state.rectAreaLTC1,We.ltc_2.value=re.state.rectAreaLTC2,We.pointLights.value=re.state.point,We.pointLightShadows.value=re.state.pointShadow,We.hemisphereLights.value=re.state.hemi,We.sunShadowMatrix.value=re.state.sunShadowMatrix,We.sunShadowCascade.value=re.state.sunShadowCascade,We.directionalShadowMatrix.value=re.state.directionalShadowMatrix,We.spotLightMatrix.value=re.state.spotLightMatrix,We.spotLightMap.value=re.state.spotLightMap,We.pointShadowMatrix.value=re.state.pointShadowMatrix),se.numLightProbeGrids=Dh(S.state.lightProbeGridArray),se.currentProgram=ct,se.uniformsList=null,ct}function Xd(C,q,ue,se,re){let Pe=de.get(C),Ge=Pe.currentProgram.id+","+se+","+re,Le=Pe.programVariants.get(Ge);return Le===void 0?(Le=Ks(C,q,ue),Pe.programVariants.set(Ge,Le)):(Pe.currentProgram=Le,Pe.uniformsList=null,Pe.outputColorSpace=se,Pe.toneMapping=re),Le}function Nh(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=Os.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Uh(C,q){let ue=de.get(C);ue.outputColorSpace=q.outputColorSpace,ue.batching=q.batching,ue.batchingColor=q.batchingColor,ue.instancing=q.instancing,ue.instancingColor=q.instancingColor,ue.instancingMorph=q.instancingMorph,ue.skinning=q.skinning,ue.morphTargets=q.morphTargets,ue.morphNormals=q.morphNormals,ue.morphColors=q.morphColors,ue.morphTargetsCount=q.morphTargetsCount,ue.numClippingPlanes=q.numClippingPlanes,ue.numIntersection=q.numClipIntersection,ue.vertexAlphas=q.vertexAlphas,ue.vertexTangents=q.vertexTangents,ue.toneMapping=q.toneMapping}function qd(C,q,ue,se,re){q.isScene!==!0&&(q=Y),he.resetTextureUnits();let Pe=q.fog,Ge=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?q.environment:null,Le=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ht.workingColorSpace,Be=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,Ye=T.get(se.envMap||Ge,Be),$e=se.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,ct=!!ue.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),We=!!ue.morphAttributes.position,lt=!!ue.morphAttributes.normal,Rt=!!ue.morphAttributes.color,vt=Zn;se.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(vt=R.toneMapping);let _t=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Wt=_t!==void 0?_t.length:0,Ve=de.get(se),jt=S.state.lights;if(ge===!0&&(Ce===!0||C!==J)){let bt=C===J&&se.id===K;ae.setState(se,C,bt)}let pt=!1,ki=!1;se.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==jt.state.version||re.isBatchedMesh&&Ve.batching===!1||!re.isBatchedMesh&&Ve.batching===!0||re.isBatchedMesh&&Ve.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ve.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ve.instancing===!1||!re.isInstancedMesh&&Ve.instancing===!0||re.isSkinnedMesh&&Ve.skinning===!1||!re.isSkinnedMesh&&Ve.skinning===!0||re.isInstancedMesh&&Ve.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ve.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ve.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ve.instancingMorph===!1&&re.morphTexture!==null||Ve.envMap!==Ye||se.fog===!0&&Ve.fog!==Pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ae.numPlanes||Ve.numIntersection!==ae.numIntersection)||Ve.vertexAlphas!==$e||Ve.vertexTangents!==ct||Ve.morphTargets!==We||Ve.morphNormals!==lt||Ve.morphColors!==Rt||Ve.morphTargetsCount!==Wt||Ve.numLightProbeGrids!==Dh(S.state.lightProbeGridArray)?pt=!0:(Ve.outputColorSpace!==Le||Ve.toneMapping!==vt)&&(ki=!0):(pt=!0,Ve.__version=se.version);let Xt=Ve.currentProgram;(pt===!0||ki===!0)&&(Xt=ki===!0?Xd(se,q,re,Le,vt):Ks(se,q,re),F&&se.isNodeMaterial&&F.onUpdateProgram(se,Xt,Ve));let po=!1,mi=!1,Gi=!1,ut=Xt.getUniforms(),zt=Ve.uniforms;if(G.useProgram(Xt.program)&&(po=!0,mi=!0,Gi=!0),se.id!==K&&(K=se.id,mi=!0),po||J!==C){G.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ut.setValue(E,"projectionMatrix",C.projectionMatrix),ut.setValue(E,"viewMatrix",C.matrixWorldInverse);let Ut=ut.map.cameraPosition;Ut!==void 0&&Ut.setValue(E,De.setFromMatrixPosition(C.matrixWorld)),j.logarithmicDepthBuffer&&ut.setValue(E,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&ut.setValue(E,"isOrthographic",C.isOrthographicCamera===!0),J!==C&&(J=C,mi=!0,Gi=!0)}if(Ve.needsLights&&(jt.state.sunShadowMap.length>0&&ut.setValue(E,"sunShadowMap",jt.state.sunShadowMap,he),jt.state.directionalShadowMap.length>0&&ut.setValue(E,"directionalShadowMap",jt.state.directionalShadowMap,he),jt.state.spotShadowMap.length>0&&ut.setValue(E,"spotShadowMap",jt.state.spotShadowMap,he),jt.state.pointShadowMap.length>0&&ut.setValue(E,"pointShadowMap",jt.state.pointShadowMap,he)),re.isSkinnedMesh){ut.setOptional(E,re,"bindMatrix"),ut.setOptional(E,re,"bindMatrixInverse");let bt=re.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),ut.setValue(E,"boneTexture",bt.boneTexture,he))}re.isBatchedMesh&&(ut.setOptional(E,re,"batchingTexture"),ut.setValue(E,"batchingTexture",re._matricesTexture,he),ut.setOptional(E,re,"batchingIdTexture"),ut.setValue(E,"batchingIdTexture",re._indirectTexture,he),ut.setOptional(E,re,"batchingColorTexture"),re._colorsTexture!==null&&ut.setValue(E,"batchingColorTexture",re._colorsTexture,he));let Rn=ue.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&U.update(re,ue,Xt),(mi||Ve.receiveShadow!==re.receiveShadow)&&(Ve.receiveShadow=re.receiveShadow,ut.setValue(E,"receiveShadow",re.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&q.environment!==null&&(zt.envMapIntensity.value=q.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=f_()),mi){if(ut.setValue(E,"toneMappingExposure",R.toneMappingExposure),Ve.needsLights&&Yd(zt,Gi),Pe&&se.fog===!0&&oe.refreshFogUniforms(zt,Pe),oe.refreshMaterialUniforms(zt,se,Me,Ie,S.state.transmissionRenderTarget[C.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let bt=b,Ut=0;for(let Bn of S.state.lightProbeGridArray)Bn.texture!==null&&(bt.textures[Ut]=Bn.texture,bt.min[Ut]=Bn.boundingBox.min,bt.max[Ut]=Bn.boundingBox.max,bt.resolution[Ut]=Bn.resolution,bt.intensity[Ut]=Bn.intensity,Ut++);for(let Bn in bt)bt[Bn].length=Ut;zt.probesSH.value=bt.textures,zt.probesMin.value=bt.min,zt.probesMax.value=bt.max,zt.probesResolution.value=bt.resolution,zt.probesIntensity.value=bt.intensity}Os.upload(E,Nh(Ve),zt,he)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Os.upload(E,Nh(Ve),zt,he),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&ut.setValue(E,"center",re.center),ut.setValue(E,"modelViewMatrix",re.modelViewMatrix),ut.setValue(E,"normalMatrix",re.normalMatrix),ut.setValue(E,"modelMatrix",re.matrixWorld),se.uniformsGroups!==void 0){let bt=se.uniformsGroups;for(let Ut=0,Bn=bt.length;Ut<Bn;Ut++){let Oh=bt[Ut];Ee.update(Oh,Xt),Ee.bind(Oh,Xt)}}return Xt}function Yd(C,q){C.ambientLightColor.needsUpdate=q,C.sunLights.needsUpdate=q,C.sunLightShadows.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function Zd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(C,q,ue){let se=de.get(C);se.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),de.get(C.texture).__webglTexture=q,de.get(C.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ue,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){let ue=de.get(C);ue.__webglFramebuffer=q,ue.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,ue=0){Q=C,ie=q,H=ue;let se=null,re=!1,Pe=!1;if(C){let Le=de.get(C);if(Le.__useDefaultFramebuffer!==void 0){G.bindFramebuffer(E.FRAMEBUFFER,Le.__webglFramebuffer),ce.copy(C.viewport),te.copy(C.scissor),Se=C.scissorTest,G.viewport(ce),G.scissor(te),G.setScissorTest(Se),K=-1;return}else if(Le.__webglFramebuffer===void 0)he.setupRenderTarget(C);else if(Le.__hasExternalTextures)he.rebindTextures(C,de.get(C.texture).__webglTexture,de.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let $e=C.depthTexture;if(Le.__boundDepthTexture!==$e){if($e!==null&&de.has($e)&&(C.width!==$e.image.width||C.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(C)}}let Be=C.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Pe=!0);let Ye=de.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[q])?se=Ye[q][ue]:se=Ye[q],re=!0):C.samples>0&&he.useMultisampledRTT(C)===!1?se=de.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?se=Ye[ue]:se=Ye,ce.copy(C.viewport),te.copy(C.scissor),Se=C.scissorTest}else ce.copy(Ue).multiplyScalar(Me).round(),te.copy(Ke).multiplyScalar(Me).round(),Se=nt;if(ue!==0&&(se=N),G.bindFramebuffer(E.FRAMEBUFFER,se)&&G.drawBuffers(C,se),G.viewport(ce),G.scissor(te),G.setScissorTest(Se),re){let Le=de.get(C.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+q,Le.__webglTexture,ue)}else if(Pe){let Le=q;for(let Be=0;Be<C.textures.length;Be++){let Ye=de.get(C.textures[Be]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Be,Ye.__webglTexture,ue,Le)}}else if(C!==null&&ue!==0){let Le=de.get(C.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Le.__webglTexture,ue)}K=-1};function Fh(C){let q=de.get(C);return(q.__readFormat!==C.format||q.__readType!==C.type)&&(q.__readFormat=C.format,q.__readType=C.type,q.__formatReadable=j.textureFormatReadable(C.format),q.__typeReadable=j.textureTypeReadable(C.type)),q}this.readRenderTargetPixels=function(C,q,ue,se,re,Pe,Ge,Le=0){if(!(C&&C.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=de.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ge!==void 0&&(Be=Be[Ge]),Array.isArray(Be)&&(Be=Be[0]),Be){let Ye=G.getBoundFramebuffer(E.READ_FRAMEBUFFER);G.bindFramebuffer(E.READ_FRAMEBUFFER,Be);try{let $e=C.textures[Le],ct=$e.format,We=$e.type;C.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Le);let lt=Fh($e);if(lt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-se&&ue>=0&&ue<=C.height-re&&E.readPixels(q,ue,se,re,Ae.convert(ct),Ae.convert(We),Pe)}finally{G.bindFramebuffer(E.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(C,q,ue,se,re,Pe,Ge,Le=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=de.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ge!==void 0&&(Be=Be[Ge]),Array.isArray(Be)&&(Be=Be[0]),Be)if(q>=0&&q<=C.width-se&&ue>=0&&ue<=C.height-re){let Ye=G.getBoundFramebuffer(E.READ_FRAMEBUFFER);G.bindFramebuffer(E.READ_FRAMEBUFFER,Be);let $e=C.textures[Le],ct=$e.format,We=$e.type;C.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Le);let lt=Fh($e);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Rt),E.bufferData(E.PIXEL_PACK_BUFFER,Pe.byteLength,E.STREAM_READ),E.readPixels(q,ue,se,re,Ae.convert(ct),Ae.convert(We),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),G.bindFramebuffer(E.READ_FRAMEBUFFER,Ye);let vt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await lf(E,vt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Rt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Pe),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(Rt),E.deleteSync(vt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,ue=0){let se=Math.pow(2,-ue),re=Math.floor(C.image.width*se),Pe=Math.floor(C.image.height*se),Ge=q!==null?q.x:0,Le=q!==null?q.y:0;he.setTexture2D(C,0),G.activeTexture(E.TEXTURE0),E.copyTexSubImage2D(E.TEXTURE_2D,ue,0,0,Ge,Le,re,Pe),G.unbindTexture()},this.copyTextureToTexture=function(C,q,ue=null,se=null,re=0,Pe=0){let Ge,Le,Be,Ye,$e,ct,We,lt,Rt,vt=C.isCompressedTexture?C.mipmaps[Pe]:C.image;if(ue!==null)Ge=ue.max.x-ue.min.x,Le=ue.max.y-ue.min.y,Be=ue.isBox3?ue.max.z-ue.min.z:1,Ye=ue.min.x,$e=ue.min.y,ct=ue.isBox3?ue.min.z:0;else{let ut=Math.pow(2,-re);Ge=Math.floor(C.width*ut),Le=Math.floor(C.height*ut),C.isDataArrayTexture?Be=vt.depth:C.isData3DTexture?Be=Math.floor(vt.depth*ut):Be=1,Ye=0,$e=0,ct=0}se!==null?(We=se.x,lt=se.y,Rt=se.z):(We=0,lt=0,Rt=0);let _t=Ae.convert(q.format),Wt=Ae.convert(q.type),Ve;q.isData3DTexture?(he.setTexture3D(q,0),Ve=E.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(he.setTexture2DArray(q,0),Ve=E.TEXTURE_2D_ARRAY):(he.setTexture2D(q,0),Ve=E.TEXTURE_2D),G.activeTexture(E.TEXTURE0),G.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,q.flipY),G.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),G.pixelStorei(E.UNPACK_ALIGNMENT,q.unpackAlignment);let jt=G.getParameter(E.UNPACK_ROW_LENGTH),pt=G.getParameter(E.UNPACK_IMAGE_HEIGHT),ki=G.getParameter(E.UNPACK_SKIP_PIXELS),Xt=G.getParameter(E.UNPACK_SKIP_ROWS),po=G.getParameter(E.UNPACK_SKIP_IMAGES);G.pixelStorei(E.UNPACK_ROW_LENGTH,vt.width),G.pixelStorei(E.UNPACK_IMAGE_HEIGHT,vt.height),G.pixelStorei(E.UNPACK_SKIP_PIXELS,Ye),G.pixelStorei(E.UNPACK_SKIP_ROWS,$e),G.pixelStorei(E.UNPACK_SKIP_IMAGES,ct);let mi=C.isDataArrayTexture||C.isData3DTexture,Gi=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){let ut=de.get(C),zt=de.get(q),Rn=de.get(ut.__renderTarget),bt=de.get(zt.__renderTarget);G.bindFramebuffer(E.READ_FRAMEBUFFER,Rn.__webglFramebuffer),G.bindFramebuffer(E.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Ut=0;Ut<Be;Ut++)mi&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,de.get(C).__webglTexture,re,ct+Ut),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,de.get(q).__webglTexture,Pe,Rt+Ut)),E.blitFramebuffer(Ye,$e,Ye+Ge,$e+Le,We,lt,We+Ge,lt+Le,E.DEPTH_BUFFER_BIT,E.NEAREST);G.bindFramebuffer(E.READ_FRAMEBUFFER,null),G.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(re!==0||C.isRenderTargetTexture||de.has(C)){let ut=de.get(C),zt=de.get(q);G.bindFramebuffer(E.READ_FRAMEBUFFER,z),G.bindFramebuffer(E.DRAW_FRAMEBUFFER,Z);for(let Rn=0;Rn<Be;Rn++)mi?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ut.__webglTexture,re,ct+Rn):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ut.__webglTexture,re),Gi?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,zt.__webglTexture,Pe,Rt+Rn):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,zt.__webglTexture,Pe),re!==0?E.blitFramebuffer(Ye,$e,Ye+Ge,$e+Le,We,lt,We+Ge,lt+Le,E.COLOR_BUFFER_BIT,E.NEAREST):Gi?E.copyTexSubImage3D(Ve,Pe,We,lt,Rt+Rn,Ye,$e,Ge,Le):E.copyTexSubImage2D(Ve,Pe,We,lt,Ye,$e,Ge,Le);G.bindFramebuffer(E.READ_FRAMEBUFFER,null),G.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Gi?C.isDataTexture||C.isData3DTexture?E.texSubImage3D(Ve,Pe,We,lt,Rt,Ge,Le,Be,_t,Wt,vt.data):q.isCompressedArrayTexture?E.compressedTexSubImage3D(Ve,Pe,We,lt,Rt,vt.width,vt.height,Be,_t,vt.data):E.texSubImage3D(Ve,Pe,We,lt,Rt,Ge,Le,Be,_t,Wt,vt):C.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Pe,We,lt,Ge,Le,_t,Wt,vt.data):C.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Pe,We,lt,vt.width,vt.height,_t,vt.data):E.texSubImage2D(E.TEXTURE_2D,Pe,We,lt,Ge,Le,_t,Wt,vt);G.pixelStorei(E.UNPACK_ROW_LENGTH,jt),G.pixelStorei(E.UNPACK_IMAGE_HEIGHT,pt),G.pixelStorei(E.UNPACK_SKIP_PIXELS,ki),G.pixelStorei(E.UNPACK_SKIP_ROWS,Xt),G.pixelStorei(E.UNPACK_SKIP_IMAGES,po),Pe===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&E.generateMipmap(Ve),G.unbindTexture()},this.initRenderTarget=function(C){de.get(C).__webglFramebuffer===void 0&&he.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?he.setTextureCube(C,0):C.isData3DTexture?he.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?he.setTexture2DArray(C,0):he.setTexture2D(C,0),G.unbindTexture()},this.resetState=function(){ie=0,H=0,Q=null,G.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function _l(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new At;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=jf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let g=jf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function jf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Jt:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Dt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<t;g++){let y=h.getComponent(u,g);a.setComponent(u+f,g,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var d_=new Float64Array(1),lS=new Int32Array(d_.buffer);var Qf=[[-510,-300],[-255,-238],[-152,-210],[-45,-189],[9,-169],[73,-130],[97,-101],[108,-95],[140,-103],[109,-51],[92,-43],[90,-38],[89,31],[72,56],[68,65],[67,77],[68,96],[74,158],[76,177],[109,268],[190,390],[72,495],[-490,560]],p_=[[106,-77],[105,-69],[99,-59],[90,-51],[81,-44],[81,-24],[81,28],[78,34],[64,55],[62,73],[62,88],[69,151]],ks=[[68,180],[56,84],[57,66],[62,32],[61,25],[56,10],[56,-6],[62,-28],[61,-44],[78,-48],[90,-55],[99,-65],[102,-75],[100,-84],[95,-90],[-3,-162],[-64,-184]],so=[[104,-77,146,-77],[146,-77,170.5,-64.7]],ro=[[146,-77,4.35],[170.5,-64.7,6.5]],es={x:78.8,z:-20.16,yaw:.499,pitch:.018};function ed(i){let e=Math.min(31,1.79-(120.77-es.x)*Math.tan(i-.081));return{...es,z:e,yaw:i-.041}}function vl(i,e,[t,n,s,r]){let o=s-t,a=r-n,l=Math.max(0,Math.min(1,((i-t)*o+(e-n)*a)/(o*o+a*a)));return Math.hypot(i-t-o*l,e-n-a*l)}function m_(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[l,c]=t[r];a>e!=c>e&&i<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}var g_=[[-210,-100],[61,-100],[87,-93],[101,-85],[106,-78],...p_,[-210,151]];function td(){let i=[],e=[[0,0,5.55]],t=(l,c,h,f)=>i.push([l,c,h*.5+.32,f*.5+.32]),n=(l,c,h)=>e.push([l,c,h+.3]);function s(l,c){return!m_(l,c,g_)&&!so.some(h=>vl(l,c,h)<1.48)&&!ro.some(([h,f,u])=>Math.hypot(l-h,c-f)<u-.38)?!1:r(l,c)}function r(l,c){return!i.some(([h,f,u,d])=>Math.abs(l-h)<u&&Math.abs(c-f)<d)&&!e.some(([h,f,u])=>(l-h)**2+(c-f)**2<u*u)}function o(l,c,h,f){let u=Math.max(1,Math.ceil(Math.hypot(h,f)/.18));for(let d=1;d<=u;d++)if(!r(l+h*d/u,c+f*d/u))return(d-1)/u;return 1}function a(l,c,h){let f=Math.max(1,Math.ceil(Math.hypot(c,h)/.14));c/=f,h/=f;for(let u=0;u<f;u++)s(l.x+c,l.z+h)?(l.x+=c,l.z+=h):s(l.x+c,l.z)?l.x+=c:s(l.x,l.z+h)&&(l.z+=h)}return{block:t,round:n,valid:s,move:a,sight:o}}var{sin:Ni,cos:yl,abs:id,exp:x_,pow:__,min:Gs,max:oo}=Math,ph=(i,e)=>Math.sign(i)*__(id(i),e);function nd(i,e,t){let n=new Fr(1,e?t?17:23:10,e?t?11:14:7),s=n.attributes.position,r=[],o=new Xe,a=new k;for(let l=0;l<s.count;l++){a.fromBufferAttribute(s,l);let{x:c,y:h,z:f}=a;c=ph(c,.79),f=ph(f,.72),h=ph(h,.8);let u=c*.95+f*.37+h*.36,d=f*.93-c*.43,g=x_(-id(Ni(3.1*u+.38*Ni(d*4.6)+i))*11),y=.082*Ni(4.1*c+8*f+i)*yl(6*h+1.9*i)+.045*yl(13*h+c*5+i+7*f),m=.09*Ni(5*f-h*4+i)+.06*c-.066*f,p=1+y-.098*g,_=.62+.05*Ni(i*1.8);s.setXYZ(l,c*p+.072*h,Gs(h*.89,_+h*.14)+m+y-.065*g,f*p+.065*Ni(i+h*4)),o.setHex([8618366,7695720,6907749,8353132,8090475,8617592][i]),o.multiplyScalar(oo(.25,.79+.28*h+1.12*y-.32*g)).toArray(r,l*3)}return n.computeVertexNormals(),n.setAttribute("color",new et(r,3)),n}function v_(i,e){let t=Uint8Array.from({length:110592},()=>e()*256),n=new yi(t,48,48,48);n.format=ci,n.magFilter=xt,n.minFilter=sn,n.wrapS=n.wrapT=n.wrapR=ln,n.generateMipmaps=!0,n.needsUpdate=!0;let s=new Ft({vertexColors:!0,roughness:.79});return s.onBeforeCompile=r=>{r.uniforms.screeTime=i,r.uniforms.crystal={value:n},r.vertexShader=`varying vec3 littoral;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   littoral=(instanceMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`varying vec3 littoral;
   uniform highp sampler3D crystal;
   uniform float screeTime;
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
    float elevation=rP.y+2.7+.45*oxide+.136*crust+.083*grit;
    float cycle=screeTime*(6.2831853/2400.);
    float runup=.116*sin(cycle*604.+rP.x*.23+rP.z*.12)+.084*cos(cycle*802.-rP.z*.26);
    float wet=1.-smoothstep(.09,.79,elevation-runup);
    float weed=wet*smoothstep(.02,.43,oxide+.65*crust+grit*.49);
    float seams=.29*oxide+.35*crust+.47*grit+.55*salt;
    vec3 nWorld=transformDirectionByInverseViewMatrix(normalize(vNormal),viewMatrix);
    float pool=smoothstep(.82,.98,nWorld.y)*smoothstep(.07,.18,crust*.16-oxide)*smoothstep(-.01,.24,elevation);
    float barnacles=smoothstep(.25,.49,grit+salt*.32)*smoothstep(.01,.26,elevation)*(1.-smoothstep(.25,.95,elevation));
    diffuseColor.rgb*=max(.14,1.+seams-.8*vein-.56*wet);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.046,.06,.017)*(.88+seams),weed*.82);
    diffuseColor.rgb+=vec3(.188,.161,.117)*barnacles;
    diffuseColor.rgb*=1.-.62*pool;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
    roughnessFactor=mix(roughnessFactor+.105*grit-.52*wet,.081,pool);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    float relief=.21*crust+.115*grit+.066*salt-.31*vein+.095*barnacles;
    normal=normalize(normal-vec3(dFdx(relief),dFdy(relief),0.));
    normal=normalize(mix(normal,mat3(viewMatrix)*vec3(0.,1.,0.),pool));`)},s}function sd(i,e,t,{clock:n=new yt(0)}={}){let s=773541,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=v_(n,r),a=[],l=[],c=512,h=1024,f=new Uint8Array(c*h),u=(m,p,_,M,b)=>{let w=yl(b),S=Ni(b),x=(m-52)*4,A=(p+118)*4,I=Math.ceil((oo(_,M)+2.2)*4);for(let R=oo(0,Math.floor(A)-I);R<=Gs(h-1,A+I);R++)for(let D=oo(0,Math.floor(x)-I);D<=Gs(c-1,x+I);D++){let F=(D+.5-x)*.25,N=(R+.5-A)*.25,z=(Math.sqrt(((w*F-S*N)/_)**2+((S*F+w*N)/M)**2)-1)*Gs(_,M),Z=R*c+D;f[Z]=oo(f[Z],Gs(255,Math.round(191.25-85*z)))}};e.forEach((m,p)=>{let _=nd(p,!1,t),M=nd(p,!0,t),b=[[],[],[],[]];for(let[w,S]of m){let x=new k,A=new Qt,I=new k;w.decompose(x,A,I);let{x:R,z:D}=x;if(R>85&&R<100&&D>-38&&D<30){let z=Mt.smoothstep(R,85,89)*(1-Mt.smoothstep(R,95,100));I.y*=1-.64*z,x.y-=.2*z;let Z=new bn().setFromQuaternion(A,"YXZ");Z.x*=.45,Z.z*=.36,A.setFromEuler(Z),w.compose(x,A,I)}let F=Math.atan2(-w.elements[2],w.elements[0]);x.y+I.y*.9>-2.84&&u(R,D,I.x*.925,I.z*.925,F);let N=R>92&&D<-32&&D>-110?R>124?3:0:D>-45&&D<45&&R>74?1:2;if(b[N].push([w,S]),R>72&&D>-105&&D<53&&I.x>.94)for(let z=0;z<(t?2:4);z++){let Z=r()*Math.PI*2,ie=.06+r()*.28,H=R+yl(Z)*I.x,Q=D+Ni(Z)*I.z,K=new Nt;K.position.set(H,-2.77+r()*.17,Q),K.scale.set(ie*1.6,ie*.72,ie),K.rotation.set(r(),r()*3,r()*.33),K.updateMatrix(),l.push([K.matrix,new Xe().setScalar(.36+r()*.74)])}}b.forEach((w,S)=>{if(!w.length)return;let x=new pn(_,o,w.length);x.name="Littoral basalt",x.userData.reef=!0,w.forEach(([A,I],R)=>{x.setMatrixAt(R,A),x.setColorAt(R,I)}),x.computeBoundingSphere(),x.boundingSphere.radius+=3,x.receiveShadow=!0,x.castShadow=S!==2,i.add(x),S!==2&&a.push({mesh:x,coarse:_,fine:M,i:S})})});let d=new pn(new Ti(1,0),o,l.length);l.forEach(([m,p],_)=>{d.setMatrixAt(_,m),d.setColorAt(_,p)}),d.name="Tide pebbles",d.receiveShadow=!0,i.add(d);let g=new Vt(f,c,h,ci);return g.magFilter=g.minFilter=xt,g.needsUpdate=!0,Object.assign((m,p)=>{let{x:_,z:M}=m.position,b=Math.hypot(Math.max(0,97-_,_-159),Math.max(0,-103-M,M+32)),w=Math.hypot(Math.max(0,85-_),Math.max(0,Math.abs(M)-40)),S=Math.hypot(Math.max(0,124-_,_-151),Math.max(0,-70-M,M+29));for(let x of a){let I=(x.i===1?w:x.i===3?S:b)<(t?11:24)*p+(x.mesh.geometry===x.fine?5:0);x.mesh.geometry=I?x.fine:x.coarse}d.visible=Gs(w,b)<(t?35:58)*p},{field:g})}var y_=`
 float hashCell(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
 float stoneFleck(vec2 p){return texture2D(map,p).r;}
 float groove(float d,float r,float aa){return (1.-smoothstep(max(.0,r-aa),r+aa,d))*min(1.,r/aa);}
`,M_=`
 vec2 uvStone=vMapUv*vec2(10.,16.);
 uvStone.x-=.5*mod(floor(uvStone.y),2.);
 vec2 tile=floor(uvStone),st=fract(uvStone);
 vec2 filterW=max(fwidth(vMapUv)*6.,vec2(.0004));
 vec2 joint=min(st,1.-st)*vec2(.6,.375);
 float pebble=stoneFleck(vMapUv*2.47)-.395;
 float grain=stoneFleck(vMapUv*5.1+vec2(.35,.44))-.395;
 float crystal=stoneFleck(vMapUv*.337)-.395;
 float wear=hashCell(tile);
 float reliefNoise=pebble+.8*grain+.19*crystal;
 float chip=max(.002,.0039+.0019*(wear-.5)+.012*reliefNoise);
 float cement=max(groove(joint.x,chip,filterW.x),groove(joint.y,chip,filterW.y));
 float bevel=max(groove(joint.x,chip+.005,filterW.x),groove(joint.y,chip+.005,filterW.y));
 float pocket=max(groove(joint.x,.025,filterW.x),groove(joint.y,.025,filterW.y));
 float vein=sin(dot(vMapUv,vec2(39.,66.))+wear*18.+4.*sin(vMapUv.y*27.)+2.*crystal);
 float tonal=.88+.36*wear+.65*reliefNoise+.14*crystal+.033*vein;
 vec3 stoneTint=mix(vec3(.89,.94,1.02),vec3(1.09,1.02,.96),hashCell(tile+vec2(2.6,.9)));
 diffuseColor.rgb*=max(.23,tonal)*stoneTint*(1.-.135*pocket);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.068,.053,.046)*(.84+pebble),cement*.89);
 float reliefValue=.089*reliefNoise-.24*bevel-.12*cement;
 float gloss=.56+.24*wear+.22*pocket+.13*pebble;
`,S_=`
 vec2 wood=vMapUv*4.;
 float plank=floor(wood.y*8.);
 float edgeShift=hashCell(vec2(plank,2.4));
 vec2 board=vec2(wood.x*.5+edgeShift,wood.y*8.);
 float seed=hashCell(floor(board));
 vec2 st=fract(board),joint=min(st,1.-st)*vec2(2.,.125);
 vec2 fw=max(vec2(.00025),fwidth(wood));
 float seam=max(groove(joint.x,.0031,fw.x),groove(joint.y,.0027,fw.y));
 float bevel=max(groove(joint.x,.008,fw.x),groove(joint.y,.0068,fw.y));
 float knotX=(st.x-.13-seed*.74)*2.,knotY=(st.y-.19-.61*edgeShift)*.125;
 float knotD=length(vec2(knotX*.48,knotY));
 float curl=exp(-knotD*44.)*smoothstep(.11,.27,seed);
 float fibre=wood.y+sin(wood.x*2.1+seed*5.)*.008+sin(wood.x*5.8+seed*17.)*.0026+curl*.022*sign(knotY);
 float rings=sin(fibre*495.+sin(fibre*287.+edgeShift*25.)*1.4+seed*91.);
 float rays=sin(fibre*1020.+rings+.18*sin(wood.x*37.));
 float pores=stoneFleck(wood*vec2(.063,.83))-.24;
 float detail=1.-smoothstep(.002,.015,fw.y);
 float grain=detail*(.14*rings+.084*rays)+.44*pores;
 float rot=seed*23.;vec2 flange=joint-vec2(.035,.023);
 float aa=max(fw.x,fw.y);
 float cap=groove(length(flange),.0051,aa);
 float head=groove(length(flange),.0036,aa);
 float slot=groove(abs(dot(flange,vec2(sin(rot),cos(rot)))),.0007,aa)*head;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.31,.237,.17),.22+seed*.22);
 diffuseColor.rgb*=max(.29,.9+.28*seed+grain-.71*curl+.17*curl*rings);
 diffuseColor.rgb*=1.-.79*seam-.29*bevel;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.038),cap);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.425,.395,.352),head-slot);
 float reliefValue=.085*grain-.24*bevel-.1*seam-.14*curl-.19*cap+.12*head;
 float gloss=.58+.19*seed+.06*rings*detail-.44*head;
`;function rd(i,e){return i.customProgramCacheKey=()=>e?"coastal-pine":"flamed-granite",i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("void main() {",y_+`
void main() {`).replace("#include <color_fragment>",`#include <color_fragment>
`+(e?S_:M_)).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(gloss,.14,.98);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     vec3 bevelOffset=vec3(-dFdx(reliefValue),-dFdy(reliefValue),0.);
     normal=normalize(normal+bevelOffset-normal*dot(normal,bevelOffset));`)},i}function mh(i,e,t){return i.customProgramCacheKey=()=>`pine-${t}`,i.onBeforeCompile=n=>{n.uniforms.windTime=e,n.vertexShader=`uniform float windTime;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    vec3 root=instanceMatrix[3].xyz;
    float phase=dot(root.xz,vec2(.34,.17)),cycle=windTime*(6.2831853/2400.);
    float gust=sin(phase+615.*cycle)+.36*cos(phase*2.17+1335.*cycle-root.y*.84)+.21*sin(phase*3.2+1968.*cycle+position.z*2.8);
    float strength=smoothstep(.4,5.,root.y)*${t.toFixed(3)};
    vec3 flex=vec3(-1.,.26,-.44)*gust*strength*(1.+.23*position.y);
    transformed+=flex*mat3(instanceMatrix);`)},i}var ui=Math.PI,ts=2*ui,On=(i,e,t)=>new k(i,e,t),od=On(0,1,0);function Ml(i,e,t){let n=document.createElement("canvas"),s=t?512:1024;n.width=n.height=s;let r=n.getContext("2d"),o=i==="stone",a=i==="wood",l=i==="grass",c=i==="tar";r.fillStyle=o?"#544f4b":a?"#30201c":l?"#887948":"#55555a",r.fillRect(0,0,s,s);let h=o?10:1,f=o?16:a?32:1,u=s/h,d=s/f;if(o||a)for(let _=0;_<f;_++)for(let M=-1;M<h;M++){let b=(M+_%2*.5)*u,w=_*d,S=e()*22-11;if(r.fillStyle=o?`rgb(${177+S},${171+S},${164+S})`:`rgb(${148+S},${112+S},${88+S})`,r.fillRect(b,w,u+1,d+1),a)for(let x=0;x<35;x++)r.fillStyle=e()>.5?"#ffefbe16":"#240e0420",r.fillRect(b+e()*u,w+e()*d,u*e()*.6,.3+e())}if(l)for(let _=0;_<s*40;_++){r.strokeStyle=e()<.5?"#483c21aa":"#efe4aa77";let M=e()*s,b=e()*s;r.beginPath(),r.moveTo(M,b),r.lineTo(M+e()*6-3,b+e()*5),r.stroke()}let g=r.getImageData(0,0,s,s),y=g.data;for(let _=0;_<y.length;_+=4){let M=_/4%s/s*ts,b=(_/4/s|0)/s*ts,w=(e()+e()-1)*(c?65:l?51:37)+4*Math.cos(M*4+Math.sin(b*3))+2*Math.sin(b*13+M*17)+3*Math.sin(M*9+Math.cos(b*15));for(let S=0;S<3;S++)y[_+S]+=w}r.putImageData(g,0,0);let m=new Si(n);m.colorSpace=kt,m.wrapS=m.wrapT=ln,m.anisotropy=t?4:8;let p=new Ft({map:m,vertexColors:!0,roughness:.88,bumpMap:c&&!t?m:null,bumpScale:.01});return a||o?rd(p,a):p}function ad(i,e,t,n={}){let s=82171,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=[],a=(L,fe,ge,Ce,Te)=>o.push([L,fe,ge,Ce,Te]);a(0,.021,0,14.6,14.6),a(41,-.015,-63,12,12);let l=Ml("stone",r,t),c=Ml("grass",r,t),h=Ml("wood",r,t),f=Ml("tar",r,t);s=1487584939;let u=new Ft({vertexColors:!0,roughness:.41,metalness:.37}),d=new Ft({vertexColors:!0,roughness:.82}),g=new qn({vertexColors:!0}),y=new Map;function m(L,fe,ge,Ce,Te,De,V=0,Y=0){if(L.index&&(L=L.toNonIndexed()),Y){let ee=L.attributes.position,$=L.attributes.normal;for(let j=0;j<ee.count;j++){let G=Math.abs($.getY(j))<.6,ye=G&&Math.abs($.getX(j))>.7?ee.getZ(j):ee.getX(j);L.attributes.uv.setXY(j,(ye+Ce)/Y,((G?-ee.getY(j):ee.getZ(j))+De)/Y)}}typeof V=="number"?L.rotateY(V):L.applyQuaternion(V),L.translate(Ce,Te,De);let le=L.attributes.position,xe=new Xe(ge),E=new Float32Array(le.count*3);for(let ee=0;ee<le.count;ee++)xe.toArray(E,ee*3);L.setAttribute("color",new Dt(E,3)),y.has(fe)||y.set(fe,[]),y.get(fe).push(L)}let p=(L,fe,ge,Ce,Te,De,V,Y,le=0,xe=0)=>m(new Yn(De,V,Y),L,fe,ge,Ce,Te,le,xe),_=(L,fe,ge,Ce,Te,De,V,Y,le=16)=>m(new bi(De,V,Y,le),L,fe,ge,Ce,Te);function M(L,fe,ge,Ce,Te,De=7){let V=Ce.clone().sub(ge),Y=ge.clone().lerp(Ce,.5);m(new bi(Te,Te,V.length(),De),L,fe,Y.x,Y.y,Y.z,new Qt().setFromUnitVectors(od,V.normalize()))}function b(L,fe,ge,Ce,Te){let De=new Ur(new Ps(ge.map(([V,Y])=>new ze(V,-Y))));De.rotateX(-ui/2),m(De,L,fe,0,Ce,0,0,Te)}let w=Qf.map(L=>L[0]===140?[110,-92]:L[0]===109&&L[1]===-51?[107,-56]:L);b(c,12829613,w.flatMap(L=>L[0]===90?[[90,-38],[89,-38],[82.25,-38]]:L[0]===89?[[82.25,29],[89,29],[89,31]]:[L]),-.045,7),b(l,16777215,[[-211,-27],[0,-27],[82.28,-24],[82.28,29],[79,35],[63,53],[60,40],[-11,40],[-11,24],[-211,20]],-.012,6),b(l,15657705,[[2,-42],[80,-42],[95,-55],[106,-72],[109,-86],[96,-99],[0,-168],[-5,-114]],-.022,6),b(l,14800850,[[57,53],[65,51],[65,93],[73,159],[64,159],[53,91]],-.02,6);function S(L,fe){for(let ge=1;ge<L.length;ge++){let[Ce,Te]=L[ge-1],[De,V]=L[ge],Y=Math.hypot(De-Ce,V-Te),le=Math.atan2(Te-V,De-Ce);fe(Y,le,(E,ee=0)=>[Ce+(De-Ce)*E+Math.sin(le)*ee,Te+(V-Te)*E+Math.cos(le)*ee],ge)}}S(ks,(L,fe,ge,Ce)=>{let[Te,De]=ge(.5);p(f,16777215,Te,-.101+Ce*6e-4,De,L+1.5,.22,7.2,fe,5);for(let V of[-3.24,3.24,0]){let[Y,le]=ge(.5,V);p(d,V?13814200:14983996,Y,.034,le,L,.007,.105,fe)}});for(let L=-4;L<=4;L++)p(d,16117469,56,.046,L,6.2,.008,.46);for(let L of[-23,-21,18,20,-5,5])p(l,9867148,-80,-.003,L,252,.015,.37,0,5);for(let L=-203;L<49;L+=12)p(l,13286316,L,-.005,-1,1,.01,44,0,6);for(let L of[8,8.38,12.5,13.3,18]){let fe=new Nr(L,L+(L===13.3?.68:.18),128);fe.rotateX(-ui/2),m(fe,l,11571577,0,.011,0,0,6)}for(let[L,fe,ge,Ce]of[[5.32,.075,.18,9537670],[5.04,.19,.16,11839902],[4.83,.285,.1,4802641],[4.51,.34,.08,5399915],[2.1,.415,.2,4012857],[1.87,.598,.246,7561817]])_(d,Ce,0,fe,0,L,L+.018,ge,96);for(let L of[4.68,3.7,2.38])m(new Or(L,.047,8,100).rotateX(ui/2),u,13209929,0,.39,0);for(let L=0;L<48;L++)p(u,11766359,3.03*Math.cos(L*ts/48),.389,3.03*Math.sin(L*ts/48),1.08,.025,.056,-L*ts/48);let x=Array.from({length:6},()=>[]);function A(L,fe,ge,Ce){let Te=new Nt;Te.position.set(L,fe,ge),Te.rotation.set(r()*.38,r()*ui,r()*.32),Te.scale.set(Ce*(1+r()),Ce*(.34+r()*.62),Ce),Te.updateMatrix(),x[Math.floor(r()*6)].push([Te.matrix,new Xe().setScalar(.51+r()*.7)])}S([...w,w[0]],(L,fe,ge,Ce)=>{for(let Te=0;Te<Math.ceil(L/2);Te++){let[De,V]=ge(Te/Math.ceil(L/2));if((De<88||V<-38||V>29||De>90)&&p(f,8947594,De,-2.1,V,2.5,4,.6,fe,2),Math.abs(V)<205&&De>42)for(let Y=0;Y<3;Y++){let[le,xe]=ge((Te+r())/Math.ceil(L/2),-r()*7);A(le,-2.82,xe,.34+r()*1.8)}}});for(let L=0;L<106;L++)A(135+(r()+r()-1)*17,-2.6,-44+(r()+r()-1)*21,1+r()*3.35);for(let L=0;L<74;L++)A(116+(r()-.5)*22,-2.95,-83+(r()-.5)*33,.55+r()*2.45);for(let L=0;L<176;L++)r();let I=sd(i,x,t,n);for(let L=0;L<=12;L++)p(l,L>9?7761512:12761515,82.65+L*.53,-.14-L*.207,-4.5,1.1,.263,67.4,0,3.8);function R(L,fe=.02){S(L,(ge,Ce,Te)=>{let De=Math.ceil(ge/2.15);for(let V=0;V<=De;V++){let[Y,le]=Te(V/De);_(u,3883335,Y,fe+.52,le,.047,.073,1.04,8),_(d,6513251,Y,fe+.08,le,.1,.12,.16,8)}for(let V of[.24,.49,.73,1.03])M(u,V>1?10387555:9606037,On(Te(0)[0],fe+V,Te(0)[1]),On(Te(1)[0],fe+V,Te(1)[1]),V>1?.057:.019)})}R([[107,-74],[106,-69],[100,-58],[91,-50],[82,-43],[82,-20]]),R([[82,-5],[82,29],[79,35],[65,56],[63,73],[63,88],[70,151]]);for(let[L,fe,ge]of ro){m(new bi(ge,ge,.51,48),h,16777215,L,-.216,fe,0,4);let Ce=[];for(let Te=0;Te<=64;Te++){let De=Te*ts/64,V=L+(ge-.09)*Math.cos(De),Y=fe+(ge-.09)*Math.sin(De);if(Math.abs(De-ui)<(L<150?.51:0)||Math.abs(De-3.61)<(L>150?.35:0)||L<150&&Math.abs(De-.465)<.54){R(Ce.splice(0));continue}Ce.push([V,Y]),Te%7===0&&_(d,4931904,V,-2.31,Y,.18,.3,4.2)}R(Ce)}so.forEach(([L,fe,ge,Ce],Te)=>S([[L,fe],[ge,Ce]],(De,V,Y)=>{let le=Te?3.83:0,xe=Te?5.98:3.85,[E,ee]=Y(.5);p(h,16447990,E,-.21,ee,De,.484,3.9,V,4);for(let $ of[-1.85,1.85]){R([Y(le/De,$),Y(1-xe/De,$)]);for(let j=le+1;j<De-xe;j+=5){let[G,ye]=Y(j/De,$*.8);_(d,4932928,G,-2.47,ye,.17,.28,4.7)}}}));let D=[];function F(L,fe,ge=5.6){D.push([L,fe]),a(L,.026,fe,.86,.86),e.round(L,fe,.19),_(u,4210496,L,ge*.5,fe,.055,.108,ge),_(u,4735818,L,.32,fe,.14,.2,.64);for(let Ce of[-1,1])M(u,4735558,On(L,ge-.65,fe),On(L+Ce*.82,ge,fe),.044),_(g,16768941,L+.82*Ce,ge,fe,.18,.12,.22),_(u,4342342,L+.82*Ce,ge+.15,fe,.08,.26,.12)}for(let L=-198;L<=42;L+=24)F(L,-21.8),F(L,19.8);for(let L of[-36,-19,17,36,62,82,108])F(L<35?66:54,L);for(let L=-8;L<=8;L++)for(let fe of[49,64])if(Math.abs(L)>2){let ge=L*2.3;_(u,5460309,fe,.39,ge,.097,.1,.78,10),_(u,12296056,fe,.71,ge,.102,.102,.064,10),e.round(fe,ge,.11)}for(let L of[-19,19])for(let fe=-184;fe<39;fe+=24){e.block(fe,L,2.35,.65),a(fe,.019,L,3.85,1.52);for(let ge of[-.88,.88])p(u,3419952,fe+ge,.235,L,.11,.46,.55);for(let ge=-2;ge<=2;ge++)p(d,9330751,fe,.47,L+ge*.109,2.35,.072,.096);for(let ge=0;ge<3;ge++)p(d,8673084,fe,.605+ge*.14,L+Math.sign(L)*.28,2.35,.11,.063)}let N=Array.from({length:4},()=>({foliage:[],branches:[]})),z=(L,fe)=>N[L<-248?0:L>0?1:fe<0?2:3],Z=new Ft({vertexColors:!0,roughness:.95}),ie=n.clock??new yt(0);Z.onBeforeCompile=L=>{L.vertexShader=`varying vec3 woodPos;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 woodPos=position;`),L.fragmentShader=`varying vec3 woodPos;
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float u=dot(woodPos,vec3(118.,3.4,82.))+.73*sin(woodPos.y*18.);
    float scale=sin(u)+sin(dot(woodPos,vec3(49.,9.,102.))+.94*sin(u));
    diffuseColor.rgb*=(1.+.28*scale*(1.-smoothstep(.34,3.,fwidth(u))));`)};function H(L,fe,ge){let{foliage:Ce}=z(L,fe);a(L,L>0?-.014:-.037,fe,ge*.62,ge*.58),e.round(L,fe,.18);let Te=On(L+r()*1.3-.65,ge*.78,fe+r()-.5),De=On(L,-.15,fe),V=De.clone().lerp(Te,.46).add(On(-.22,.012,.16*Math.sin(L)));function Y(le,xe,E,ee){let $=xe.clone().sub(le),j=le.clone().lerp(xe,.5);m(new bi(ee,E,$.length()+.09,8),Z,7690313,j.x,j.y,j.z,new Qt().setFromUnitVectors(od,$.normalize()))}Y(De,V,ge*.035,ge*.021),Y(V,Te,ge*.023,ge*.008);for(let le=0;le<9;le++){let xe=le*2.38,E=ge*(.32-le*.032),ee=Te.clone().add(On(E*Math.sin(xe),(.05*le-.19)*ge,E*Math.cos(xe))),$=V.clone().lerp(Te,.084+le*.105),j=$.clone().lerp(ee,.62);if(j.y-=.135,M(Z,6703932,$,j,.049,5),M(Z,7492416,j,ee,.027,5),!t&&L>-170)for(let ye of[-1,1]){let de=ee.clone().add(On(.098+ye*ge*.103*Math.cos(xe),.132,-ye*ge*.112*Math.sin(xe)));M(Z,6376766,j,de,.018,4)}let G=new Nt;G.position.copy(ee),G.rotation.set(r()*.4,xe,r()*.36-.18),G.scale.set(ge*.23,ge*(.07+r()*.07),ge*.18),G.updateMatrix(),Ce.push([G.matrix,new Xe([3687208,4739637,3688241,4804913][le%4]).multiplyScalar(.61+r()*.58)])}}for(let L=0;L<155;L++){let fe=-219+r()*229,ge=(r()<.48?-1:1)*(30+r()*61);fe>-169&&fe<-109&&ge<0||fe>-95&&fe<-47&&ge<0||fe<-163&&ge>0&&ge<40||fe>-14||H(fe,ge,3+r()*6)}for(let L=0;L<26;L++)H(4+r()*42,-30-r()*10,3.4+r()*3.6);for(let L=0;L<40;L++)H(-274-r()*95,r()*368-180,8+r()*10);let Q=128,K=new Uint8Array(Q*Q*4);for(let L=0;L<Q*Q;L++){let fe=Math.hypot((L%Q+.5)/64-1,((L/Q|0)+.5)/64-1);K.set([24,16,21,Math.round(138*Math.min(1,Math.max(0,(1-fe)*1.68))**2)],L*4)}let J=new Vt(K,Q,Q);J.magFilter=xt,J.needsUpdate=!0;let ce=new pn(new gn(1,1).rotateX(-ui/2),new qn({map:J,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),o.length);o.forEach(([L,fe,ge,Ce,Te],De)=>ce.setMatrixAt(De,new it().makeScale(Ce,1,Te).setPosition(L,fe,ge))),i.add(ce);let te=new Vt(K.map((L,fe)=>fe%4===3?L:255),Q,Q);te.magFilter=xt,te.needsUpdate=!0;let Se=new qn({transparent:!0,depthWrite:!1,blending:Wr,map:te,color:16760693,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),X=new pn(ce.geometry,Se,D.length);D.forEach(([L,fe],ge)=>X.setMatrixAt(ge,new it().makeScale(14,1,11).setPosition(L,.017,fe))),i.add(X);let O=document.createElement("canvas");O.width=O.height=256;let me=O.getContext("2d");me.lineCap="round";function Ie(L,fe,ge,Ce,Te){let De=Ce*Math.cos(ge),V=Ce*Math.sin(ge);if(me.strokeStyle=Te>1?"#896c58":r()<.5?"#c5d194":"#9db781",me.lineWidth=Te*1.5+1,me.beginPath(),me.moveTo(L,fe),me.lineTo(L+De,fe+V),me.stroke(),Te)for(let Y=0;Y<6;Y++){let le=.23+Y*.134;Ie(L+De*le,fe+V*le,ge+(Y%2?1:-1)*(.28+r()*.86),Ce*(.34+r()*.26),Te-1)}}for(let L=0;L<18;L++)Ie(128,129,ts*L/18,58+r()*38,3);let Me=new Si(O);Me.colorSpace=kt;let ke=_l([new gn(3.15,3.02).rotateX(-ui*.33),new gn(3,3.15).rotateY(ui/2)]),je=mh(new Ds({map:Me,side:cn,alphaTest:.41,emissive:1316620}),ie,.052),Ue=mh(new Ds({emissive:1185036}),ie,.029),Ke=new Ti(.63,t?0:1),nt=Ke.attributes.position;for(let L=0;L<nt.count;L++){let fe=On().fromBufferAttribute(nt,L);fe.multiplyScalar(.94+.21*Math.cos(fe.x*41+fe.y*19+fe.z*32)),nt.setXYZ(L,fe.x,fe.y,fe.z)}Ke.computeVertexNormals();for(let L of y.get(Z)){let fe=L.attributes.position;z(fe.getX(0),fe.getZ(0)).branches.push(L)}y.delete(Z);for(let L of N){let{foliage:fe,branches:ge}=L,Ce=new gt(_l(ge),Z),Te=new pn(ke,je,fe.length),De=new pn(Ke,Ue,fe.length);fe.forEach(([V,Y],le)=>{Te.setMatrixAt(le,V),Te.setColorAt(le,Y.clone().multiplyScalar(1.92)),De.setMatrixAt(le,V),De.setColorAt(le,Y)}),Ce.castShadow=De.castShadow=!0,Te.receiveShadow=De.receiveShadow=Ce.receiveShadow=!0,i.add(Ce,De,Te),Te.computeBoundingBox(),L.sprays=Te}for(let L=0;L<55;L++){let fe=1.21+L*.07,ge=540+r()*164,Ce=12+r()*62;m(new Ti(1,1).scale(118,Ce,145),d,5396322,ge*Math.cos(fe),-10,ge*Math.sin(fe))}for(let[L,fe]of y){let ge=new gt(_l(fe),L);ge.castShadow=L!==g&&L!==c&&L!==f,ge.receiveShadow=!0,i.add(ge)}return Object.assign((L,fe,ge)=>{let Ce=1-Mt.smoothstep(n.sun?.y??1,-.092,.028);g.color.setScalar(.52+2.9*Ce),Se.opacity=.41*Ce,X.visible=Ce>.001,Ue.emissiveIntensity=je.emissiveIntensity=1-.91*Ce,I(fe,ge);for(let{sprays:Te}of N){let De=Te.boundingBox.distanceToPoint(fe.position);Te.visible=De<(t?89:136)*ge+(Te.visible?6:0)}},{field:I.field})}function ld(i,e){let t={...es},n=new Set,s=document.querySelector("aside"),r=s.firstElementChild,o,a,l,c=0,h=0,f=0,u=0,d=1,g=!1,y=!1,m=w=>{d=Math.max(.65,Math.min(1.85,d*w))};i.addEventListener("wheel",w=>{g&&!w.ctrlKey&&(m(Math.exp(.001*w.deltaY)),w.preventDefault())},{passive:!1});let p=(w,S)=>{(w||S)&&(y=!0),t.yaw+=w,t.pitch=Math.max(-1.42,Math.min(1.42,t.pitch+S))};function _(){n.clear(),o=a=l=null,c=h=f=u=0,r.style.transform="",s.className="",s.style.cssText=""}addEventListener("blur",_),document.addEventListener("visibilitychange",_),addEventListener("keydown",w=>{!g||w.ctrlKey||w.metaKey||w.altKey||(n.add(w.code),w.code.startsWith("Arrow")&&w.preventDefault())}),addEventListener("keyup",w=>n.delete(w.code)),i.oncontextmenu=w=>w.preventDefault(),i.onpointerdown=w=>{if(!g)return;let S=w.pointerType!=="mouse",x={id:w.pointerId,x:w.clientX,y:w.clientY};if(S&&x.x<innerWidth*.43&&x.y>innerHeight*.53&&!a)a=x,s.style.left=a.x+"px",s.style.top=a.y+"px",s.className="active";else if(!o)o=x;else if(S&&!l&&!a)l=x;else return;i.setPointerCapture(w.pointerId)},i.onpointermove=w=>{if(a?.id===w.pointerId){let S=w.clientX-a.x,x=w.clientY-a.y,A=Math.max(38,Math.hypot(S,x));c=S/A,h=-x/A,r.style.transform=`translate(${38*c}px,${-38*h}px)`}else if(o&&l&&(o.id===w.pointerId||l.id===w.pointerId)){let S=()=>Math.max(12,Math.hypot(o.x-l.x,o.y-l.y)),x=S(),A=o.id===w.pointerId?o:l;A.x=w.clientX,A.y=w.clientY,m(x/S())}else if(o?.id===w.pointerId){let S=2.25/Math.max(320,Math.min(innerWidth,innerHeight));p((o.x-w.clientX)*S,(w.clientY-o.y)*S),o.x=w.clientX,o.y=w.clientY}},i.onpointercancel=i.onlostpointercapture=i.onpointerup=w=>{a?.id===w.pointerId&&(a=null,c=h=0,r.style.transform="",s.className="",s.style.cssText=""),o?.id===w.pointerId&&(o=l,l=null),l?.id===w.pointerId&&(l=null)};let M=(...w)=>+w.some(S=>n.has(S));function b(w){if(!g)return;p((M("KeyE")-M("KeyQ"))*1.65*w,(M("PageUp")-M("PageDown"))*w);let S=c+M("KeyD","ArrowRight")-M("KeyA","ArrowLeft"),x=h+M("KeyW","ArrowUp")-M("KeyS","ArrowDown"),A=(M("ShiftLeft","ShiftRight")?6:a?3.9:2.85)/Math.max(1,Math.hypot(x,S)),I=1-Math.exp(-w*18),R=Math.cos(t.yaw),D=Math.sin(t.yaw);f+=((R*x-D*S)*A-f)*I,u+=((D*x+R*S)*A-u)*I,(x||S)&&(y=!0),e.move(t,f*w,u*w)}return{p:t,nav:e,advance:b,clear:_,enable(){_(),g=!0},get zoom(){return d},get moved(){return y}}}var lo={latitude:37.69012,longitude:129.034412},Kt=Math.PI/180,co=16/60*Kt,fd=-50/60*Kt,En=864e5,cd=9*36e5,dd=lo.latitude*Kt,{sin:rn,cos:Vs,tan:pd,atan2:b_,asin:w_,sqrt:T_,floor:ao}=Math,hd=rn(dd),ud=Vs(dd),Sl=i=>ao((i+cd)/En)*En-cd,gh=i=>String(i).padStart(2,"0");function xh(i,e=!1){let t=ao((i-Sl(i))/1e3);return gh(ao(t/3600))+":"+gh(ao(t/60)%60)+(e?":"+gh(t%60):"")}var _h=i=>xh(i+3e4);function md(i,e){let t=i/En-10957.5,n=t/36525,s=(280.46646+n*(36000.76983+3032e-7*n))%360*Kt,r=(357.52911+n*(35999.05029-1537e-7*n))*Kt,o=.016708634-n*(42037e-9+1267e-10*n),a=rn(r)*(1.914602-n*(.004817+14e-6*n))+rn(2*r)*(.019993-101e-6*n)+289e-6*rn(3*r),l=(125.04-1934.136*n)*Kt,c=s+(a-.00569-.00478*rn(l))*Kt,h=(23+(26+(21.448-n*(46.815+n*(59e-5-.001813*n)))/60)/60+.00256*Vs(l))*Kt,f=pd(h/2)**2,u=f*rn(2*s)-2*o*rn(r)+4*o*f*rn(r)*Vs(2*s)-.5*f*f*rn(4*s)-1.25*o*o*rn(2*r),d=(i%En/En*360+lo.longitude-180)*Kt+u,g=rn(h)*rn(c),y=T_(1-g*g),m=y*Vs(d),p=w_(hd*g+ud*m);return e&&(e.yaw=b_(hd*m-ud*g,-y*rn(d)),e.sidereal=(280.46061837+360.98564736629*t+lo.longitude)%360*Kt),p}function gd(i){return 1.02/(60*pd((i+10.3/(i+5.11))*Kt))}var A_=34/60/gd(-50/60);function E_(i){let e=i/Kt;if(i<fd){let n=e+.8333333333333334,s=Math.max(0,1+n/3);return(34/60-.14*n)*Kt*s*s*(3-2*s)}let t=1-Math.min(1,(e+50/60)/6);return Kt*gd(e)*(1+(A_-1)*t*t)}function bl(i,e={}){e.altitude=md(i,e),e.apparent=e.altitude+E_(e.altitude);let t=Vs(e.apparent);return e.x=t*Vs(e.yaw),e.y=rn(e.apparent),e.z=t*rn(e.yaw),e}function vh(i){let e=Sl(i);function t(n){let s=n?e:e+En/2,r=s+En/2;for(;r-s>1;){let o=ao((s+r)/2);md(o)>=fd===n?r=o:s=o}return r}return{day:e,rise:t(!0),set:t(!1)}}var{sin:hn,cos:wl,PI:xd,exp:C_,abs:R_}=Math,st=i=>C_(-i*i),It=(i,e,t)=>Mt.smoothstep(t,i,e);function yh({points:i,faces:e}){let t=i.length/6,n=e.length/4,s=new Map,r=new Float32Array((t+3*n)*6),o=new Uint16Array(n*16),a=new Uint8Array(t),l=new Uint16Array(4),c=0;for(let h=0;h<n;h++){let f=t+h;for(let u=0;u<4;u++){let d=e[h*4+u],g=e[h*4+(u+1)%4],y=d<g?d*t+g:g*t+d,m=s.get(y);if(m===void 0){m=t+n+s.size,s.set(y,m);for(let p=0;p<6;p++)r[6*m+p]=(i[6*d+p]+i[6*g+p])*.25}l[u]=m,a[d]++;for(let p=0;p<6;p++)r[6*f+p]+=i[6*d+p]*.25}for(let u=0;u<4;u++){let d=e[h*4+u],g=e[h*4+(u+1)%4],y=l[u];o[c++]=d,o[c++]=y,o[c++]=f,o[c++]=l[(u+3)%4];for(let m=0;m<6;m++)r[6*y+m]+=r[6*f+m]*.25,r[6*d+m]+=i[6*g+m]+r[6*f+m]}}for(let h=0;h<t;h++){let f=a[h];for(let u=6*h;u<6*h+6;u++)r[u]=r[u]/(f*f)+i[u]*(1-2/f)}return{points:r,faces:o}}var I_=[[0,0,0,1.49,1.14],[.12,0,0,1.48,1.13],[1.31,.07,.05,1.31,.98],[2.53,.12,.15,1.14,.81],[3.04,.11,.15,1.17,.74],[3.54,.08,.05,1.08,.665],[4.02,.02,-.15,1.42,.76],[4.58,-.08,-.37,1.7,.695],[5.14,-.2,-.57,1.875,.57],[5.61,-.26,-.685,1.96,.475],[5.91,-.29,-.655,1.985,.41]],P_=[[[-1.81,5.55,-.1],[-2.21,6.46,.25],[-2.28,7.22,.89],[-2.29,7.68,1.45]],[[-.86,5.86,-.5],[-1.14,7.04,-.14],[-1.19,7.86,.55],[-1.03,8.34,1.29]],[[.17,5.98,-.66],[.04,7.29,-.41],[.09,8.12,.26],[.17,8.53,1.09]],[[1.2,5.88,-.4],[1.4,6.97,-.1],[1.58,7.7,.58],[1.63,8.08,1.32]],[[2.18,4.16,.09],[2.44,5.31,.73],[2.36,6.25,1.31],[1.975,6.97,1.88]]],L_=[[.124,1.035],[.297,.885],[.422,1.055],[.553,.817],[.706,.956],[.804,.874],[.92,.79],[.978,.55]],D_=[.39,.449,.469,.433,.539],Mh=(i,e,t)=>new k(i,e,t);function N_(i){let e=[],t=[],n=[];function s(c,h,f,u=0,d=0,g=0){return e.push(c,h,f,u,d,g),e.length/6-1}function r(c,h,f=!1){for(let u=0;u<h.length;u++){if(f&&(u===8||u===9))continue;let d=(u+1)%h.length;t.push(c[u],c[d],h[d],h[u])}}function o(c,h,f=!1){for(let u=0;u<c.length;u+=2){let d=c[u],g=c[u+1],y=c[(u+2)%c.length];f?t.push(y,g,d,h):t.push(d,g,y,h)}}for(let[c,[h,f,u,d,g]]of I_.entries()){let y=[],m=It(3,5.31,h),p=It(4.57,5.9,h);for(let _=0;_<20;_++){if(c===6&&_===9){y.push(null);continue}let M=(_-4)*xd/10,b=_<=8?_:_===9?8:_===19?0:18-_,w=(b-4)/4,S=_<=8?1:_>=10&&_<=18?-1:0,x=S&&R_(w)===1?.83:1,A=f+d*((1-m)*hn(M)+m*w*(S?.975:1.03)),I=h+p*(-.295*w*w+.185*w+(b%2?.108:-.05)),R=g*((1-m)*wl(M)+m*x*S),D=u+R+w*w*m*(.426-.181*w)+p*S*(b%2?.105:-.074);y.push(s(A,I,D))}c?r(n[c-1],y,c===6||c===7):o(y,s(0,0,0),!0),n.push(y)}let a=n.at(-1),l=[a[19]];for(let c=2;c<=6;c+=2){let h=a[c]*6,f=a[18-c]*6;l.push(s(e[h],e[h+1]-.13,(e[h+2]+e[f+2])*.5))}l.push(a[9]);for(let[c,h]of P_.entries()){let f=c*2,u=c===4,d=u?[n[7][8],n[6][8],n[5][8],n[5][9],n[5][10],n[6][10],n[7][10],n[7][9]]:[a[f],a[f+1],a[f+2],l[c+1],a[16-f],a[17-f],a[18-f],l[c]],g=new wi(h.map(([m,p,_],M)=>Mh(m+(i?0:(c-1.55)*.028*M),p,_+(i?0:.036*M*M))));for(let[m,p]of L_){let _=g.getPointAt(m),M=g.getTangentAt(m),b=Mh(1,0,0);u&&b.set(.65,-1+1.1*m,m*.87);let w=b.clone().cross(M).normalize();b.crossVectors(M,w);let S=[];for(let x=0;x<8;x++){let A=(x-1)*xd/4+(u?.285:.135*(c-1.7))*m,I=hn(A),R=wl(A),D=D_[c]*p*(x%2?1.058:1.19),F=_.clone().addScaledVector(b,D*I).addScaledVector(w,D*R*(R>0?1.11:.94-.115*It(.73,.92,m))).addScaledVector(M,.049*R*It(.75,.985,m));S.push(s(F.x,F.y,F.z,m,I,R))}r(d,S),d=S}let y=g.getPointAt(1).addScaledVector(g.getTangentAt(1),.045);o(d,s(y.x,y.y,y.z,1.03,0,0))}return{points:e,faces:t}}function U_(i,e,t,n,s,r){let o=0,a=0;if(n<.12){let l=It(-.39,.23,t+.67*It(3.57,5.7,e)),c=1-l,h=st((e-3.3)/1.3),f=It(3.22,4.15,e)*(1-It(5.2,5.9,e)),u=.17+.455*(e-4.29)**2+.016*hn(9*e);o+=l*f*(.328*st((i-u-.55)/.63)+.18*st((i+1.21)/.42)-.138*st((i+.29)/.61)),a+=l*f*(st((i-u+.05)/.061)+.41*st((i-u+.173)/.048));let d=e-4.88-.325*i+.086*i*i+.026*hn(6*i);if(a+=l*st((i+.7)/1.08)*st((e-5.19+.069*i-.13*i*i)/.054),a+=l*st((i-.1)/1.12)*(st(d/.059)+.49*st((d-.14+.12*i)/.05)),a+=l*st((i+.32)/.37)*st((i+.4-.21*(e-4.39)**2)/.054)*st((e-4.3)/.64)*.53,a+=l*st(i/.85)*(st((e-3.49-.083*i*i-.081*i)/.064)+.68*st((e-3.28+.074*i)/.061)),o+=h*(.084*l*st((i+.16-.105*(e-3))/.153)+.06*st((i-.41+.15*(e-3))/.116)),o+=.105*st((i+1.012)/.225)*st((e-3.15)/.235),o+=l*st((e-1.89)/1.27)*(.066*st((i-.69+.14*e)/.222)+.052*st((i+.74-.172*e)/.115)),c>0){for(let m=0;m<4;m++){let p=i+.13-(m-1.65)*(.38+.226*(e-3.22));o+=c*(.067*st(p/.152)*st((e-4.54)/1.61)+.118*st(p/.31)*st((e-5.8+.043*i*i)/.24))}let y=i+.46-.123*hn(3*e)-.053*hn(6.2*e)-.19*(e-3);o+=c*(.047*st(y/.074)*st((e-3.16)/2.5)+.033*st((y+.64*(e-4.3))/.062)*st((e-4.88)/.61))}let g=1-It(0,.12,n);o*=g,a*=g}if(n>.04){let l=It(.01,.71,r),c=It(.1,.62,-r),h=n+.034*s*s-.012*s+.004*hn(18*i);for(let f of[.421,.705]){let u=h-f;a+=l*(st(u/.017)+.45*st((u-.048)/.014)),a+=.39*c*(st((u+.035)/.012)+st((u-.017)/.013)),o+=(.052*c+.022*s*s)*st(u/.044)}if(a+=.8*l*st((h-.121)/.019),o+=.051*l*st((n-.861)/.083)+.025*l*st((n-.29)/.093),c&&n>.735){let f=((s/.564)**4+((n-.867)/.087)**4)**.25;o+=c*.033*(1-It(.82,1.05,f)),a+=c*.72*st((f-1.07)/.129)}}return[o-.049*a,a]}function F_(i,e){let t=yh(yh(N_(i)));e||(t=yh(t));let{points:n,faces:s}=t,r=n.length/6,o=new At,a=new Float32Array(r*3),l=new Float32Array(r*3),c=new Uint16Array(s.length*1.5);for(let d=0,g=0;d<s.length;d+=4){let y=s[d],m=s[d+1],p=s[d+2],_=s[d+3];c[g++]=y,c[g++]=m,c[g++]=p,c[g++]=p,c[g++]=_,c[g++]=y}for(let d=0;d<r;d++)for(let g=0;g<3;g++)a[3*d+g]=n[6*d+g];o.setIndex(new Dt(c,1)),o.setAttribute("position",new Dt(a,3)),o.computeVertexNormals();let h=o.attributes.normal.array,f=0;for(let d=0;d<r;d++){let g=3*d,y=a[g],m=a[g+1],p=a[g+2],[_,M]=U_(y,m,p,n[2*g+3],n[2*g+4],n[2*g+5]),b=hn(4*y+3*m+hn(8*p))*hn(5*p-4*m)+.52*wl(11*y+9*m)*hn(12*p+3*y),w=It(5.12,5.44,m)*(1-It(.025,.128,n[2*g+3])),S=(_+.012*b+.004*hn(27*y+11*p)*wl(21*m-7*p))*It(.06,.4,m)*(1-w),x=i?1:.735,A=(i?1:.53)*(.241*It(0,3.46,m)-.65*It(3.37,6.69,m));a[g]=(i?-1:1)*x*(p+S*h[g+2]-.22*It(3.22,6.3,m)),a[g+1]=m+S*h[g+1]-(i?0:1.26*It(0,3.67,m)),a[g+2]=x*(y+S*h[g]+A),f=Math.max(f,a[g+1]);let I=st((y+.22)/.95)*st((m-4.86)/.68)*It(-.56,.06,p),R=(i?.72:1.15)*(1-.51*Math.min(1,M))*(1-.26*I)*(1+.085*b),D=It(-.29,1.45,b*.53+hn(5*y+4*p+.71*hn(2*m))*.48+(i?.26:0));l[g]=R*(.123-.083*D),l[g+1]=R*(.075+.023*D),l[g+2]=R*(.045+.05*D)}if(!i)for(let d=0;d<c.length;d+=3){let g=c[d];c[d]=c[d+1],c[d+1]=g}let u=(i?8.5:5.5)/f;for(let d=1;d<a.length;d+=3)a[d]*=u;return o.setAttribute("color",new Dt(l,3)),o.computeVertexNormals(),o}function O_({sun:i=Mh(.876,.065,.477),clock:e=new yt(0)}){let t=new Uint8Array(32768),n=713;for(let o=0;o<t.length;o++)n=Math.imul(n,1664525)+1013904223>>>0,t[o]=n>>>24;let s=new yi(t,32,32,32);s.format=ci,s.wrapS=s.wrapT=s.wrapR=ln,s.magFilter=xt,s.minFilter=Dc,s.generateMipmaps=!0,s.needsUpdate=!0;let r=new Ft({vertexColors:!0,metalness:.64,roughness:.415});return r.onBeforeCompile=o=>{o.uniforms.castNoise=new yt(s),o.uniforms.castSun=new yt(i),o.uniforms.castTime=e,o.vertexShader=`varying vec3 castPos;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
castPos=position; castPos.y+=modelMatrix[3].y;`),o.fragmentShader=`varying vec3 castPos;
      uniform highp sampler3D castNoise;
      uniform vec3 castSun;
      uniform float castTime;
    `+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float bloom=texture(castNoise,castPos*vec3(.133,.071,.133)).r-.5;
        float runs=texture(castNoise,castPos*vec3(.87,.103,.87)+.067*bloom).r-.5;
        float grain=texture(castNoise,castPos*1.51).r-.5;
        float pits=texture(castNoise,castPos*5.9).r-.5;
        float tarnish=smoothstep(.08,.53,bloom+.49*runs+.6*grain+.36*pits);
        float spray=castPos.y+2.7+.37*bloom+.26*runs+.18*grain;
        float brine=1.-smoothstep(.44,1.22,spray);
        float wet=1.-smoothstep(.04,.54,spray-.062*sin(castTime*(668.*6.2831853/2400.)+castPos.x*3.2));
        float crust=brine*(1.-wet)*smoothstep(-.22,.48,grain+pits+.7*runs);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.53,1.13,1.19),tarnish);
        diffuseColor.rgb*=1.+.34*bloom+.26*runs+.4*grain+.55*pits-.26*wet;
        diffuseColor.rgb+=vec3(.17,.164,.128)*crust;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor+=.149*tarnish+.137*grain+.094*pits+.21*crust-.18*wet;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor*=1.-.39*tarnish-.53*crust;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        float relief=.047*runs+.093*grain+.11*pits+.074*crust;
        vec3 gradient=vec3(dFdx(relief),dFdy(relief),0.);
        normal=normalize(normal-gradient);`).replace("#include <opaque_fragment>",`// Glancing light off the rough cast, only towards the dawn.
        vec3 keyDir=normalize(mat3(viewMatrix)*castSun);
        float beam=smoothstep(-.00465,.008,castSun.y);
        float backlight=beam*smoothstep(.945,.9995,-dot(geometryViewDir,keyDir));
        float grazing=pow(1.-saturate(dot(normal,geometryViewDir)),4.25);
        float edge=backlight*grazing*smoothstep(-.365,.072,dot(normal,keyDir));
        // Light scattered in the last few metres veils the silhouette close to the sun.
        float veil=beam*exp(-32.*length(geometryViewDir+keyDir));
        outgoingLight+=vec3(.008,.009,.011)*backlight*(1.+.41*bloom+.35*grain);
        vec3 tint=mix(vec3(1.,.416,.079),vec3(1.,.86,.72),smoothstep(.05,.32,castSun.y));
        outgoingLight+=tint*(.093*veil+.74*edge*(1.+grain+.67*wet));
        #include <opaque_fragment>`)},r.addEventListener("dispose",()=>s.dispose()),r}function _d(i,e,t={}){let n=O_(t);function s(r,o,a,l,c){let h=new gt(F_(r,e),n);return h.name=r?"Homigot \u2022 Sea right hand":"Homigot \u2022 Land left hand",h.castShadow=h.receiveShadow=!0,h.position.set(o,a,l),h.rotation.y=c,i.add(h),h}return s(!1,0,.72,0,-.21),s(!0,120.77,-3.04,1.79,-.275)}function Tl(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Sh(i,e,t,n){let s=new Vt(new Uint8Array(i.buffer),e,t);return s.wrapS=s.wrapT=ln,s.magFilter=xt,s.minFilter=sn,s.generateMipmaps=!0,s.anisotropy=n?1:4,s.needsUpdate=!0,s}function B_(i){let e=i?128:256,t=Tl(9321),n=new Uint8ClampedArray(e*e*4),s=Float32Array.from({length:e*e},()=>t()-.5);function r(o,a,l,c){let h=o*l,f=a*c,u=Math.floor(h),d=Math.floor(f),g=d*e,y=(d+1)%c*e,m=(u+1)%l,p=s[g+u]*(1-h+u)+s[g+m]*(h-u),_=s[y+u]*(1-h+u)+s[y+m]*(h-u);return p+(_-p)*(f-d)}for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=a/e,c=o/e,h=4*(o*e+a);n[h]=128+173*r(l,c,8,8)+91*r(l,c,32,32),n[h+1]=128+159*r(l,c,64,4)+113*r(l,c,128,16),n[h+2]=128+225*r(l,c,64,64),n[h+3]=t()*255}return Sh(n,e,e,i)}function z_(i){let n=Tl(714),s=new Uint8ClampedArray(512*256*4),r=new Uint8ClampedArray(512*256*4),o=new Float32Array(512*256),a=Float32Array.from({length:64},n);for(let l=0;l<256;l++)for(let c=0;c<512;c++){let h=l>>5,f=(c+h%2*32)%512,u=f%64+.5,d=l%32+.5,g=a[h*8+(f>>6)]-.5,y=n()-.5,m=l*512+c,p=Math.min(u,64-u)*1.375,_=Math.min(d,32-d),M=Math.min(p,_)-.085*Math.max(0,3-Math.abs(p-_))**2+.55*y,b=Mt.smoothstep(M,.65,3.6),w=201+43*b+g*10+9*y;s[4*m]=w,s[4*m+1]=w,s[4*m+2]=w-6*(1-b),s[4*m+3]=255,o[m]=b*(.0024+7e-4*g)+32e-5*y}for(let l=0;l<256;l++)for(let c=0;c<512;c++){let h=l*512+c,f=l*512+(c+512-1)%512,u=l*512+(c+1)%512,d=(o[f]-o[u])*512/(2*1.76),g=(o[(h+512*256-512)%(512*256)]-o[(h+512)%(512*256)])*256/(2*.64);r[4*h]=127.5*(1+d),r[4*h+1]=127.5*(1+g),r[4*h+2]=r[4*h+3]=255}return{map:Sh(s,512,256,i),normalMap:Sh(r,512,256,i)}}function k_(i,e){let t=new yt(B_(e)),n=new yt(i.sun??new k);function s(r,o,a,l){let c=new Ft({vertexColors:!0,roughness:o,metalness:a,...l});return c.defines[r]=1,e&&(c.defines.ARCH_LOW=1),c.onBeforeCompile=h=>{h.uniforms.coastalWear=t,h.uniforms.facadeSun=n,h.vertexShader=`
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
        #include <normal_fragment_maps>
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
          vec2 inset = smoothstep(vec2(.003),vec2(.044)+aa,edge);
          float seal = 1.-inset.x*inset.y;
          float film = .45*runs + (1.-smoothstep(0.,.16,vEdges.y))*(.55+wash.r);
          diffuseColor.rgb *= (.95-.54*seal+.16*wash.r)*(1.-.24*damp);
          roughnessFactor += .075*film+.1*seal+.035*grain.a;
          vec2 bow = (vEdges.xy-vEdges.zw)/max(vEdges.xy+vEdges.zw,vec2(.01));
          vec2 bend = .004*bow+.009*wash.rg+.005*(vBay-.5);
          normal = normalize(normal + mat3(viewMatrix)*vec3(bend.x,bend.y,-bend.x));
        #else
          float wear = .078*wash.r-.052*runs+.055*grain.b+.061*grain.a;
          diffuseColor.rgb *= (1.+wear)*(1.-damp*vec3(.36,.34,.32));
          roughnessFactor += .083*grain.r+.06*wash.g-.13*damp;
          #ifdef ARCH_BRICK
            float gap = vCoat.z > 19.5 ? 21.51-vCoat.z : min(19.15-vCoat.z,mod(3.75-vCoat.z,3.14));
            diffuseColor.rgb *= 1.-(.28+.13*runs)*exp(-max(0.,gap)*10.);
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
        vec3 sky = reflectedLight.indirectSpecular * mix(1.42,3.65,facing);
        vec3 gleam = reflectedLight.directSpecular * (.73+.39*lobe);
        vec3 inside = totalDiffuse * (.48+.23*vBay.y);
        // A few warm rooms behind the glazing; grouped by bay, not by pixel.
        float lit = smoothstep(.69,.91,vBay.x)*(1.-smoothstep(-.075,.052,facadeSun.y));
        inside += vec3(.31,.14,.046)*lit*(.73+.24*wash.r);
        outgoingLight = (inside+sky+gleam)*(1.-.68*seal-.08*film);
        #include <opaque_fragment>`))},c}return{solid:s("ARCH_COAT",.8,0),alloy:s("ARCH_ALLOY",.32,.47),brick:s("ARCH_BRICK",.84,0,z_(e)),glass:s("ARCH_GLASS",.165,.18)}}function vd(i,e,t={},n=!1){let s=Math.PI,r=s/2,o=s,a=-r,{sin:l,cos:c,tan:h}=Math,f=16052712,u=11907238,d=12174280,g=7569029,y=3424328,m=2238764,p=4350059,_=11371867,M=new dn;M.name="\uD638\uBBF8\uACF6 \uAC74\uCD95";let b=Tl(3264873162),w=Tl(1947),{solid:S,alloy:x,brick:A,glass:I}=k_(t,n),R=typeof document<"u"?document.createElement("canvas"):null,D,F,N=new Map;if(R){R.width=2048,R.height=1024,D=R.getContext("2d");let E=new Si(R);E.colorSpace=kt,E.anisotropy=4,F=new Ft({map:E,alphaTest:.32,roughness:.6,vertexColors:!0})}let z=new Map,Z=new Xe,ie,H,Q,K;function J(E,ee,$=0){ie=E,H=ee,Q=c($),K=l($)}function ce(E){for(let[ee,$]of z){let j=new At;j.setAttribute("position",new et($.p,3)),j.setAttribute("color",new vr($.rgb,3,!0)),$.uv.length&&j.setAttribute("uv",new et($.uv,2)),$.edges.length&&j.setAttribute("edgeDistance",new Xn($.edges,4)),j.setIndex($.index),j.computeVertexNormals(),j.computeBoundingSphere();let G=new gt(j,ee);G.name=E,G.castShadow=ee!==F,G.receiveShadow=!0,G.matrixAutoUpdate=!1,M.add(G)}z.clear()}function te(E,ee,$=S,j,G){let ye=z.get($);ye||(ye={p:[],rgb:[],index:[],uv:[],edges:[]},z.set($,ye));let de=ye.p.length/3,he=$===x||$===I||$===S&&!n,T=he&&E.length===4,v=([oe,_e,ne])=>Math.round(512*Math.hypot(oe-E[0][0],_e-E[0][1],ne-E[0][2])),P=T?v(E[1]):0,B=T?v(E[3]):0,W=$===I?w():0;Z.setHex(ee);for(let oe=0;oe<E.length;oe++){let[_e,ne,ae]=E[oe];ye.p.push(ie+_e*Q+ae*K,ne,H+ae*Q-_e*K);let be=255*(G?G[oe]:1);if(ye.rgb.push(Math.round(Z.r*be),Math.round(Z.g*be),Math.round(Z.b*be)),$===I?ye.uv.push(j??0,W):j&&ye.uv.push(j[oe*2],j[oe*2+1]),T){let Ne=oe===1||oe===2?P:0,U=oe>=2?B:0;ye.edges.push(Ne,U,P-Ne,B-U)}else he&&ye.edges.push(512,512,512,512);oe>=2&&ye.index.push(de,de+oe-1,de+oe)}}function Se(E,ee,$,j,G,ye,de,he,T){let v=E-j/2,P=v+j,B=ee-G/2,W=B+G;te([[v,B,$],[P,B,$],[P,W,$],[v,W,$]],ye,de,he,T)}function X(E,ee,$,j,G=!0){G&&(te(E.slice().reverse(),$,j),te(ee,$,j));for(let ye=0;ye<E.length;ye++){let de=(ye+1)%E.length;te([E[ye],E[de],ee[de],ee[ye]],$,j)}}function O(E,ee,$,j,G,ye,de,he,T){let v=E-j/2,P=v+j,B=$+ye/2,W=B-ye,oe=_e=>[[v,_e,B],[P,_e,B],[P,_e,W],[v,_e,W]];X(oe(ee-G/2),oe(ee+G/2),de,he,T)}function me(E,ee,$,j,G=S,ye=$){let de=new k().fromArray(ee).sub(new k().fromArray(E)).normalize(),he=new k(0,0,1);Math.abs(de.z)>.96&&he.set(0,1,0),he.cross(de).normalize().multiplyScalar($/2);let T=de.clone().cross(he).normalize().multiplyScalar(ye/2),v=P=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([B,W])=>[P[0]+B*he.x+W*T.x,P[1]+B*he.y+W*T.y,P[2]+B*he.z+W*T.z]);X(v(E),v(ee),j,G)}function Ie(E,ee,$,j,G,ye,de=f){if(!D)return;N.has(E)||N.set(E,N.size);let he=N.get(E),T=he%4*512,v=Math.floor(he/4)*128;D.clearRect(T,v,512,128),D.fillStyle="#fff",D.font='800 94px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',D.textAlign="center",D.textBaseline="middle",D.fillText(E,T+256,v+68,488);let P=(T+5)/2048,B=(T+507)/2048,W=1-(v+124)/1024,oe=1-(v+4)/1024;Se(ee,$,j,G,ye,de,F,[P,W,B,W,B,oe,P,oe])}function Me(E,ee,$,j,G,ye,de,he,T=S,v=!0){let P=2*s/$,B=h(s/$),W=[];for(let oe=0;oe<$;oe++){J(E,ee,oe*P);let _e=ye*B,ne=de*B,ae=oe*3/8,be=T===A?[ae-_e/1.76,j/.64,ae+_e/1.76,j/.64,ae+ne/1.76,G/.64,ae-ne/1.76,G/.64]:null;te([[-_e,j,ye],[_e,j,ye],[ne,G,de],[-ne,G,de]],he,T,be),W.push([-ne*Q+de*K,G,de*Q+ne*K])}J(E,ee),v&&te(W,he,T)}function ke(E,ee,$,j,G=!0){let ye=Math.ceil(E/j);for(let de=0;de<ye+(G?0:1);de++)O(-E/2+E*de/ye,ee+.53,$,.042,1.06,.042,y,x,!1);for(let de of[.17,.59,1.04])O(0,ee+de,$,E+.025,de===1.04?.055:.032,.045,de===1.04?4740186:y,x)}function je(){let $=h(s/8),j=1.5/$,G=(he,T,v,P,B=f,W=S)=>Me(41,-63,8,he,he+T,v,P,B,W,!1),ye=he=>j-.073*he;e(41,-63,7.68,3.35),e(41,-63,3.35,7.68),e(41,-63,5.72,5.72),G(0,.26,j+.24,j+.24,u),G(.26,0,j+.24,j+.19,u),G(.26,.25,j+.19,j+.05),G(.51,.18,j+.05,ye(.69)),G(.69,18.46,ye(.69),ye(19.15),f,A);for(let he of[3.75,6.89,10.03,13.17,16.31]){let T=ye(he);G(he,0,T,T+.015,u),G(he,.08,T+.015,T+.077,13289151),G(he+.08,.09,T+.077,T+.077),G(he+.17,.08,T+.077,ye(he+.25))}for(let he=0;he<8;he++){J(41,-63,he*s/4);let T=ye(.69),v=ye(19.15);me([-T*$+.055,.69,T],[-v*$+.055,19.15,v],.104,15592163,S,.082);for(let P of[-1,1])O(P*.56,18.93,2.32,.24,.59,.35,f),me([P*.56,18.62,2.26],[P*.56,19.23,2.78],.19,14210251,S,.23);for(let P=0;P<6;P++){let B=he===0&&P===0;if(!B&&(he%2||(he===2||he===6)&&P%2===0))continue;let W=B?.45:1.05+P*3.14,oe=B?2.36:1.47,_e=B?1.31:.79,ne=ye(W)+.042,ae=W+oe,be=ye(ae)+.042,Ne=(ve,Ae,Re,Ee,qe,we)=>{let tt=ne-.073*Ae+Ee,He=ne-.073*Re+Ee;te([[-ve/2,W+Ae,tt],[ve/2,W+Ae,tt],[ve/2,W+Re,He],[-ve/2,W+Re,He]],qe,we)};Ne(_e+.3,-.07,oe+.14,0,9341313),Ne(_e+.06,0,oe,.017,m),Ne(_e-.07,.055,oe-.055,.03,B?4015431:2506572,B?S:I);for(let ve of[-1,1]){let Ae=ve*(_e/2+.091);me([Ae,W,ne+.061],[Ae,ae,be+.061],.15,f,S,.18),O(Ae,ae-.059,be+.09,.226,.126,.24,f),O(Ae,W+.094,ne+.092,.205,.19,.23,f);let Re=ve*(_e/2-.024);if(me([Re,W,ne+.048],[Re,ae,be+.048],.034,B?y:u,x,.04),B){for(let Ee of[.44,1.28])O(ve*.312,W+Ee,ne-.073*Ee+.055,.49,.62,.065,5594461);for(let Ee of[.92,1.2])O(ve*.112,W+Ee,ne-.073*Ee+.07,.052,.042,.105,_,x);O(ve*.112,1.51,ne+.04,.038,.34,.052,_,x)}}me([0,W,ne+.055],[0,ae,be+.055],.048,B?m:u);for(let ve of B?[.81]:[.38,.71])O(0,W+oe*ve,ne-.073*oe*ve+.06,_e,.055,.05,u);O(0,W-.055,ne+.07,_e+.49,.136,.39,f),O(0,W-.147,ne+.048,_e+.33,.05,.29,u),O(0,ae+.033,be+.081,_e+.54,.135,.38,f),O(0,ae-.055,be+.061,_e+.32,.042,.25,14078664);let U=_e/2+.28,pe=ae+.118;te([[-U,pe,be+.1],[U,pe,be+.1],[0,pe+.39,be+.1]],14342092);for(let ve of[-1,1])me([ve*U,pe,be+.1],[0,pe+.42,be+.1],.107,f,S,.35);if(O(0,pe+.1,be+.153,.132,.19,.163,f),B){for(let ve=0;ve<3;ve++)O(0,.067+ve*.13,4.3-.275*ve,2.06-ve*.08,.14,.38,u);e(41,-63+4.08,2.06,.84),O(1.02,1.58,ne-.066,.39,.57,.088,y);for(let ve of[-1,1])for(let Ae of[-1,1])O(1.02+ve*.158,1.58+Ae*.247,ne-.02,.017,.017,.012,_,x);Ie("\uD638\uBBF8\uACF6\uB4F1\uB300",1.02,1.61,ne-.016,.355,.127,15385745)}}}G(19.15,0,ye(19.15),2.26,u),G(19.15,.23,2.26,2.76),G(19.38,.12,2.76,2.82,u),G(19.5,0,2.82,2.94,u),G(19.5,.25,2.94,2.94),G(19.75,0,2.94,2.98,y,x),Me(41,-63,8,19.75,19.82,2.98,2.98,g,x),G(19.82,1.69,1.98,1.9,f,A),G(21.51,.27,1.9,2.33),G(21.78,0,2.33,2.39,u),Me(41,-63,8,21.78,21.97,2.39,2.39,f);for(let he=0;he<8;he++)J(41,-63,he*s/4),ke(5.72*$,19.82,2.86,.37),ke(4.56*$,21.97,2.28,.58),he%2||(O(0,20.61,1.96,.69,1.46,.11,y),Se(0,20.74,2.022,.57,1.01,p,I));let de=(he,T,v,P,B,W=x)=>Me(41,-63,16,he,he+T,v,P,B,W,!1);de(21.97,.46,1.64,1.64,f,S),de(22.43,0,1.64,1.7,g),de(22.43,.14,1.7,1.7,y),de(22.57,0,1.7,1.53,g),de(22.57,1.74,1.53,1.53,7377047,I);for(let he=0;he<16;he++)J(41,-63,he*s/8),O(-1.53*h(s/16),23.44,1.55,.058,1.78,.075,y,x),me([-.3,22.57,1.55],[.3,24.31,1.55],.022,y,x),O(0,23.44,1.55,.62,.028,.043,y,x);de(24.31,0,1.53,1.62,g),de(24.31,.16,1.62,1.86,y),de(24.47,.09,1.86,1.86,g),de(24.56,.57,1.86,1.12,4410706),de(25.13,.34,1.12,.32,5266785),de(25.47,0,.32,.27,g),de(25.47,.17,.27,.27,y),Me(41,-63,16,25.64,25.64,.27,.055,g,x),Me(41,-63,8,25.64,26.4,.046,.022,y,x)}je(),ce("\uD638\uBBF8\uACF6\uB4F1\uB300");function Ue(E,ee,$,j,G,ye,de=!1,he=d){let T=j/ye,v=he===f?S:x,P=w();function B(oe,_e){let ne=_e===ye?.033:.0325;Se(oe,ee+G/2,$+.066,ne*2,G,he,v);for(let ae of[-1,1]){if(!de&&(ae<0?_e!==0:_e!==ye))continue;let be=oe+ae*ne,Ne=$+.066,U=$+.012,pe=ae<0?U:Ne,ve=ae<0?Ne:U;te([[be,ee,pe],[be,ee,ve],[be,ee+G,ve],[be,ee+G,pe]],he,v,null,[.71,.71,.62,.62])}}function W(oe,_e,ne,ae){let be=E-_e/2,Ne=E+_e/2,U=oe-ne/2,pe=oe+ne/2,ve=Ee=>[[be,U,Ee],[Ne,U,Ee],[Ne,pe,Ee],[be,pe,Ee]],Ae=ve($-.044),Re=ve(ae);te(Re,he,v);for(let Ee=0;Ee<4;Ee++){let qe=(Ee+1)%4;te([Ae[Ee],Ae[qe],Re[qe],Re[Ee]],he,v)}}Se(E,ee+G/2,$+.018,j+.14,G+.15,m);for(let oe=0;oe<ye;oe++){let _e=E-j/2+oe*T,ne=[p,4348002,5400691,3559001][Math.floor(b()*4)];Se(_e+T/2,ee+G/2,$+.034,T-.055,G-.06,ne,I,P,[.82,.82,.53,.53]),B(_e,oe)}if(B(E+j/2,ye),W(ee,j+.17,.09,$+.166),W(ee+G,j+.18,.092,$+.188),Se(E,ee+G*.76,$+.074,j,.055,he,v),de){for(let oe of[-1,1])O(E+oe*T,ee+G*.38,$+.09,.08,G*.76,.1,he,v,!1),O(E+oe*.114,ee+1.03,$+.146,.037,.59,.047,d,x);Se(E,ee+.51,$+.084,T*2,.105,f)}}function Ke(E,ee,$){O(E,ee+.14,$,2.38,.28,1.57,g),O(E,ee+.77,$,2.16,1.14,1.31,14013900),Se(E,ee+.73,$+.662,1.88,.83,y);for(let j=0;j<6;j++)Se(E,ee+.39+j*.136,$+.68,1.9,.06,d);O(E+1.55,ee+.71,$,.99,.56,.65,d,x),O(E+2,ee+.49,$,.58,.97,.65,g,x)}function nt(E,ee,$,j,G){let ye=E/2+.38,de=$/2+.38,he=ye*.64,T=(P,B)=>[P,ee,B],v=P=>[P,ee+j,0];O(0,ee-.103,0,2*ye,.22,2*de,y);for(let P of[-1,1]){te([T(-ye*P,de*P),T(ye*P,de*P),v(he*P),v(-he*P)],G,x),te([T(ye*P,de*P),T(ye*P,-de*P),v(he*P)],G,x);for(let B of[-1,1])me(v(he*P),T(ye*P,B*de),.11,y);for(let B=-Math.floor(he);B<=Math.floor(he);B++)me(v(B),T(B,de*P),.046,g)}O(0,ee+j,0,he*2+.24,.155,.165,y)}function L(E,ee,$,j,G,ye,de){let he=Math.abs(ye)===r;e(E,ee,he?j:$,he?$:j),J(E,ee,ye),O(0,G/2,0,$,G,j,de,S,!1),O(0,.238,0,$+.13,.48,j+.13,u),O(0,G-.23,0,$+.14,.13,j+.14,g),O(0,G-.069,0,$+.32,.16,j+.32,f)}function fe(E,ee,$,j,G,ye,de,he){L(E,ee,$,j,ye,G,f),de?nt($,ye+.12,j,1.54,5793397):Ke($*.16,ye,0);for(let T=0;T<4;T++){J(E,ee,G+T*r);let v=T%2?j:$,P=(T%2?$:j)/2,B=2*Math.floor(v/7)+1;for(let W=0;W<B;W++){let oe=!T&&W===(B-1)/2,_e=(W-(B-1)/2)*v/B;Ue(_e,oe?.09:.91,P,oe?2.16:v/B*.61,oe?2.64:1.73,2,oe,f)}for(let W of[-1,1])O(W*(v/2-.28),ye/2,P+.052,.102,ye-.19,.105,g,x);if(!T){O(0,2.98,P+.67,3.55,.168,1.58,g,x);for(let W of[-1,1])me([W*1.46,3.66,P],[W*1.46,3.02,P+1.35],.047,y);he&&Ie(he,0,4.39,P+.12,9,1.3,y)}}}fe(21,-75,18,16,0,4.11,!0),fe(24.5,-51.5,19,11,0,3.89,!0),fe(57.5,-60,12,15,a,3.82,!1),fe(57,-75,12,10,r,3.98,!0),fe(50.5,-85.5,19,11,o,4.04,!1),fe(19.5,-108,21,22,0,6.35,!0,"\uB4F1\uB300\uC5ED\uC0AC\uAD00"),ce("\uB4F1\uB300 \uAD00\uC0AC\uC640 \uC5ED\uC0AC\uAD00");function ge(E,ee,$,j,G,ye,de){L(E,ee,$,j,G,ye,de);for(let he=0;he<4;he++){J(E,ee,ye+he*r);let T=he%2?j:$,v=(he%2?$:j)/2,P=Math.max(2,Math.round(T/6));for(let B=0;B<P;B++){let W=(B+.5-P/2)*T/P;O(W-T/P/2+.24,G/2,v+.09,.34,G,.34,f),Ue(W,1.12,v,T/P*.65,2.35,3,!1,y),G>8&&Ue(W,G-3.71,v,T/P*.78,2.26,3,!1,y)}O(0,4.24,v+.27,T+.32,.27,.82,d,x),O(0,G+.26,v,T+.36,.55,.39,f)}J(E,ee,ye);for(let he=-1;he<=1;he++)Ke($*.26*he,G,0)}ge(-57,-155,122,30,9.25,0,14013905),ge(-99,-125.5,38,29,11.72,0,12041662),ge(-18,-127.5,44,25,7.26,0,15591386),ge(-60,-134,40,12,5.2,0,y);let Ce=(E,ee,$,j,G=x)=>Me(-60,-124,24,E,ee,$,$,j,G);e(-60,-124,23,12),e(-60,-124,12,23),e(-60,-124,18,18),Ce(0,.45,11.45,u,S),Ce(.45,6.15,11.38,p,I),Ce(6.15,7.99,11.87,f,S),Ce(7.99,8.26,12.28,d),Ce(8.26,10.2,8.1,p,I),Me(-60,-124,24,10.2,11.4,8.46,2.65,d,x);for(let E=0;E<24;E++)J(-60,-124,s*E/12),O(-1.5,3.24,11.43,.13,5.94,.24,d,x),O(0,4.2,11.41,3.06,.09,.12,d,x),O(-1.07,9.25,8.13,.09,2,.13,f);J(-60,-124),Ue(0,.06,11.57,5.75,3.25,4,!0),O(0,3.68,11.75,10.42,.38,2.42,f),O(0,7.02,11.78,13.12,1.7,.33,f),Ie("\uAD6D\uB9BD\uB4F1\uB300\uBC15\uBB3C\uAD00",0,7.02,11.97,10.4,1.53,y),ce("\uAD6D\uB9BD\uB4F1\uB300\uBC15\uBB3C\uAD00");function Te(){L(-259,-11.5,42,38,16.8,r,12108229);for(let T of[-1,1]){J(-259,-11.5+21*T,T>0?0:o);for(let v=0;v<3;v++)Ue(0,2.17+4.71*v,0,34,2.42,18);for(let v=-4;v<=4;v++)O(v*4,8.37,.29,.32,16.73,.89,d,x);O(0,16.97,0,38.4,.48,1.72,d,x)}J(-259,-11.5,a);for(let T=0;T<3;T++)Ue(0,2.1+4.72*T,19,38.75,2.3,20);for(let T of[-12,0,12])Ke(T,16.85,6);let $=40,j=40,G=24.28,ye=2*s/$;for(let T=0;T<16;T++){let v=(T-7.5)*G/8,P=j*Math.sqrt(1-(v/G)**2);e(-255+P/2,-11.5+v,P,G/8)}let de=(T,v,P=0)=>[-255+(j+P)*c(ye*T),v,-11.5-(G+P)*l(ye*T)];J(0,0);for(let T=-10;T<10;T++){let v=(P,B,W,oe,_e,ne=x)=>{te([de(T,P,W),de(T+1,P,W),de(T+1,B,oe),de(T,B,oe)],_e,ne)};for(let P=0;P<4;P++){let B=P*4.72,W=1.15+P*.34;v(B,B+3.22,0,0,P===0?p:5533820,I),v(B+3.22,B+3.32,0,W,y),v(B+3.32,B+4.01,W,W+.13,12897229),v(B+4.01,B+4.06,W+.13,W+.13,g),v(B+4.06,B+4.66,W+.13,W+.24,d),v(B+4.66,B+4.72,W+.24,0,f),me(de(T,B,.058),de(T,B+3.22,.058),.13,d,x),me(de(T,B+3.32,W+.018),de(T,B+4.66,W+.265),.049,g);for(let oe of[1.02,2.48])me(de(T,B+oe,.03),de(T+1,B+oe,.03),.077,g)}te([[-255,18.88,-11.5],de(T,18.88),de(T+1,18.88)],u),me(de(T,18.88),de(T,20.08),.09,g,x);for(let P of[19.32,20.07])me(de(T,P),de(T+1,P),.066,d,x)}O(-247,18.01,-11.5,16,1.74,42,d,x);for(let T of[-1,1])O(-255+.055,9.43,-11.5+T*22.46,.22,18.86,7.93,d,x),O(-255+7.85,9.44,-11.5+T*21.28,15.7,18.88,.46,g,x);let he=(T,v,P,B,W=x)=>Me(-241,-11.5,32,T,v,P,P,B,W);he(18.88,20.12,11.7,d),he(20.12,23.63,10.86,p,I),he(23.63,24.24,12.44,f),Me(-241,-11.5,32,24.24,25.77,12.44,3.75,d,x);for(let T=0;T<32;T++)J(-241,-11.5,s*T/16),O(1.07,21.85,10.9,.14,3.61,.23,d,x),me([0,24.28,12.45],[0,25.8,3.72],.078,g);J(-215,-11.5,r),Ue(0,.05,.16,7.48,3.12,6,!0),O(0,3.85,.48,16.5,.49,4.85,d,x),O(0,8.72,1.51,17.47,1.31,.58,d,x),Ie("\uC0C8\uCC9C\uB144\uAE30\uB150\uAD00",0,8.71,1.83,12.8,1.46,y)}Te(),ce("\uC0C8\uCC9C\uB144\uAE30\uB150\uAD00");function De(){J(-137.5,-44.5),e(-137.5,-44.5,45,21.9),e(-137.5,-44.5,46.5,7),O(0,.637,0,45,1.274,21.9,u),O(0,1.31,0,45.38,.16,22.26,13945271),O(0,5.2,-8,32,7.7,5,7433577),Se(0,5.24,-5.47,22.4,7.1,m),Se(0,5.22,-5.43,21.87,6.64,2700343);for(let ee of[-1,1]){for(let $=0;$<7;$++)O(ee*(11.6+.64*$),5.29,-5.43,.53,7.66,.28,10779483);O(ee*18.86,3.31,-6.2,5.4,3.9,8.3,f),O(ee*18.86,5.3,-6.2,5.6,.21,8.5,g),O(ee*18.86,2.65,-2.01,1.62,2.57,.18,y);for(let $=0;$<7;$++)O(ee*16.62,8.31+$*.42,4.1,.94,.38,.78,m);me([ee*16.62,11.2,4.1],[ee*16.62,13.36,4.1],.07,y)}let E=(ee,$,j=0)=>{let G=s*(ee/32-.5),ye=$/8;return[(18.4+6.1*ye)*l(G),1.41+(10.34+5.92*ye)*c(G)+j,-11.5+23*ye]};for(let ee=0;ee<32;ee++){for(let $=0;$<8;$++){let j=G=>[E(ee,$,G),E(ee+1,$,G),E(ee+1,$+1,G),E(ee,$+1,G)];te(j(0),13554385),te(j(.35).reverse(),ee%4?f:14804454,x),ee%2===0&&me(E(ee,$,.36),E(ee,$+1,.36),.09,g,x),$%2===0&&me(E(ee,$),E(ee+1,$),.19,d,x)}me(E(ee,8),E(ee+1,8),.67,f,S,.48),me(E(ee,8,-.94),E(ee+1,8,-.94),.18,d,x),me(E(ee,8,ee%2?-.94:0),E(ee+1,8,ee%2?0:-.94),.096,g,x),me(E(ee,0),E(ee+1,0),.41,f)}for(let ee of[-1,1])me([ee*21.35,1.31,-6],[ee*24.45,1.31,11.5],1.02,f),e(-137.5+ee*23.6,-37.75,2.52,9.5);for(let ee=0;ee<4;ee++){let $=.33*(ee+1);O(0,$/2,11.46-ee*.32,27,$,.36,u)}e(-137.5,-33.13,27,.66)}De(),ce("\uD574\uB9DE\uC774\uAD11\uC7A5 \uC57C\uC678\uBB34\uB300");let V=["\uD574\uB9DE\uC774\uC2DD\uB2F9","\uBC14\uB2E4\uB9C8\uC744","\uD638\uBBF8\uACF6 \uAE30\uB150\uD488","\uD574\uB3CB\uC774 \uCE74\uD398","\uB3D9\uD574 \uD69F\uC9D1","\uD3EC\uD56D\uBB3C\uD68C","\uD574\uD48D \uAC74\uC5B4\uBB3C","\uB4F1\uB300\uB2E4\uBC29","\uAD6C\uB8E1\uD3EC \uACFC\uBA54\uAE30","\uBC14\uB2E4\uAD6D\uC218","\uB3CC\uBB38\uC5B4\uC9D1","\uC0C8\uBCBD\uC0C1\uD68C","\uD574\uB9DE\uC774\uBE75","\uBB38\uC5B4\uB77C\uBA74","\uC218\uD3C9\uC120","\uC624\uC9D5\uC5B4\uAD6C\uC774","\uD574\uC548\uC2DD\uB2F9","\uD574\uB140\uC758 \uC9D1"],Y=[2380401,9780786,3301208,5850168,3097416,10041653],le=[15328213,13290177,14340543,12032387,9936799,15197665];function xe(E,ee,$,j,G,ye,de){let he=Y[E%6],T=4.51+(de-1)*3.31+b()*.43,v=G/2;L(ee,$,j,G,T,ye,le[E*5%6]);let P=j-1.15;Ue(0,.1,v,P,2.76,2*Math.max(3,Math.round(P/2.8)),!0,y),O(0,3.65,v+.147,j-.29,1.04,.31,he),Ie(V[E],0,3.68,v+.315,Math.min(j*.91,V[E].length*1.08),1.04),O(0,4.211,v+.18,j-.09,.081,.51,d,x);for(let B of[-1,1])O(B*(j/2-.26),1.52,v+.1,.39,3.04,.27,g),O(B*(j/2-.113),T*.5,v+.264,.092,T-.27,.11,d,x),E%3===1&&(O(B*j*.343,1.39,v+.09,1.34,.68,.03,he),Ie("\uC601\uC5C5\uC911",B*j*.343,1.4,v+.111,1.17,.43));if(E%3!==1){let B=Math.ceil(j/.57);for(let W=0;W<B;W++){let oe=(W/B-.5)*j,_e=oe+j/B,ne=W%2&&E%2?f:he;te([[oe,2.49,v+1.32],[_e,2.49,v+1.32],[_e,3.12,v+.19],[oe,3.12,v+.19]],ne),te([[oe,3.12,v+.19],[_e,3.12,v+.19],[_e,2.49,v+1.32],[oe,2.49,v+1.32]],11250339),Se((oe+_e)/2,2.405,v+1.32,_e-oe,.175,ne)}for(let W of[-1,1])me([W*P/2,2.98,v],[W*P/2,2.45,v+1.32],.046,y)}for(let B=1;B<de;B++){let W=4.69+(B-1)*3.31;Ue(0,W,v,P,2.28,Math.ceil(P/1.52),!1,E%2?f:y),E%3===0&&(O(0,W-.18,v+.42,P,.22,1.05,u),ke(P,W-.09,v+.87,.63,!1))}if(E%5===2)nt(j,T+.12,G,1.19,5989480);else{for(let B of[-1,1])O(0,T+.19,B*v,j,.45,.193,u),O(B*j/2,T+.19,0,.19,.45,G,u);Ke(-j*.18,T,-G*.21),de>1&&(O(j*.233,T+1.21,-G*.17,3.24,2.42,3.7,u),O(j*.233,T+2.47,-G*.17,3.56,.16,4.01,g))}for(let B of[-1,1])J(ee,$,ye+B*r),Ue(0,1.03,j/2,G*.58,1.6,4),de>1&&Ue(0,5.13,j/2,G*.74,1.74,5),O(-B*G*.32,T/2,j/2+.083,.082,T,.116,g,x);J(ee,$,ye+s),Ue(-j*.186,1.61,v,j*.38,.96,3),O(j*.303,1.206,v+.086,1.36,2.41,.18,g)}xe(0,-2.7,53.2,12.6,16.4,o,2),xe(1,11.45,52.8,12.5,14.7,o,1),xe(2,23.95,52.2,11.28,14.4,o,1),xe(3,38.86,52.23,15.42,14.46,o,2),xe(4,38.4,67.11,12.96,17.2,r,2),xe(5,39.4,82.65,13.83,15.2,r,1),xe(6,20.91,71.29,14.69,14.19,a,1),xe(7,-.54,79.05,14.56,15.27,0,2),ce("\uAD11\uC7A5 \uC0C1\uAC00");for(let E=0;E<5;E++){let ee=13.5+b()*2.8;xe(8+E,49-ee/2,96+E*12,10.55+b()*.99,ee,r,[2,1,2,1,3][E]),xe(13+E,19.54,96+E*12,10.32+b()*.87,14.72,r,1+E%2)}ce("\uD574\uC548 \uC0C1\uAC00"),i.add(M)}var G_=-2.7;function V_(){let e=new Uint8ClampedArray(262144),t=new Float32Array(256*256),n=new Float32Array(256*256),s=748913,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),o=c=>c*c*(3-2*c);for(let c=4;c<=128;c*=2){let h=Float32Array.from({length:c*c},()=>r()-.5),f=c/256,u=.57**Math.log2(c/4);for(let d=0;d<256;d++){let g=Math.floor(d*f),y=o(d*f-g),m=g*c,p=(g+1)%c*c;for(let _=0;_<256;_++){let M=Math.floor(_*f),b=(M+1)%c,w=o(_*f-M),S=h[m+M]*(1-w)+h[m+b]*w,x=h[p+M]*(1-w)+h[p+b]*w,A=(S+y*(x-S))*u;n[d*256+_]+=A,c>=16&&(t[d*256+_]+=A)}}}let a=Float32Array.from({length:256*2},r);for(let c=0;c<256;c++)for(let h=0;h<256;h++){let f=c*256+h,u=t[c*256+(h+1&255)]-t[c*256+(h-1&255)],d=t[f+256&65535]-t[f-256&65535],g=8,y=8;for(let m=(c>>4)-1;m<=(c>>4)+1;m++)for(let p=(h>>4)-1;p<=(h>>4)+1;p++){let _=2*((m&15)*16+(p&15)),M=p+a[_]-h/16,b=m+a[_+1]-c/16,w=M*M+b*b;y=Math.min(y,Math.max(g,w)),g=Math.min(g,w)}e[4*f]=127.5+1230*u,e[4*f+1]=127.5+1230*d,e[4*f+2]=127.5+160*n[f],e[4*f+3]=330*(Math.sqrt(y)-Math.sqrt(g))}let l=new Vt(new Uint8Array(e.buffer),256,256);return l.wrapS=l.wrapT=ln,l.magFilter=xt,l.minFilter=sn,l.generateMipmaps=!0,l.needsUpdate=!0,l}var yd=`
    gl_FragColor = vec4(radiance, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    // Interleaved gradient noise, at most half an output code value.
    float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    gl_FragColor.rgb += (grain - 0.5) / 255.0;
`,H_=`
  varying vec3 sight;
  void main() {
    sight = position;
    vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
    gl_Position = clip.xyww;
  }
`;function W_(i){function e(o,a,l){let c=[];for(let h=o;h<a;h+=l)c.push(h);c.push(a);for(let h=l;h<395;h*=1.205)c.unshift(c[0]-h),c.push(c[c.length-1]+h);return c}let t=e(68,163,i?.9:.51),n=e(-91,72,i?1.21:.73),s=new gn(1,1,t.length-1,n.length-1),r=s.attributes.position;for(let o=0;o<n.length;o++)for(let a=0;a<t.length;a++)r.setXYZ(o*t.length+a,t[a],G_,n[o]);return s.deleteAttribute("normal"),s.deleteAttribute("uv"),s}var Md=`
 uniform vec3 sunlight;
 uniform float seconds;
 uniform float quality;
 uniform sampler2D field;
 uniform vec3 skyCycle; // UTC day fraction, cos and sin of local sidereal angle
 const float radius=${co};
 float daylight(){return smoothstep(.05,.315,sunlight.y);}
 float twilight(){return smoothstep(-.185,.018,sunlight.y);}
 float direct(){return smoothstep(-radius,radius,sunlight.y);}
 vec3 beam(){return mix(mix(vec3(1.,.266,.033),vec3(1.,.486,.084),smoothstep(-radius,.064,sunlight.y)),vec3(1.,.913,.794),daylight());}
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
  float h=max(d.y,0.),a=length(d-sunlight),east=pow(max(dot(d.xz,sunlight.xz),0.),3.);
  float progress=smoothstep(.055,.164,sunlight.y);
  vec3 blue=mix(vec3(.026,.075,.183),vec3(.169,.244,.391),exp(-5.4*h));
  vec3 low=mix(vec3(.353,.31,.396),vec3(1.014,.263,.019),east);
  float rayleigh=exp(-h*(10.4-2.1*east));
  // The low eastern column has a longer path through aerosol than the zenith.
  vec3 extinction=vec3(1.)-vec3(.09,.21,.62)*east*exp(-sq((h-.108)/.128))*(1.-.5*progress);
  vec3 base=mix(blue*extinction*(1.+.36*progress),low,rayleigh);
  base+=vec3(.25,.068,.013)*exp(-sq((h-.032)/.041))*east;
  base+=mix(vec3(.22,.093,.051),vec3(.405,.191,.026),east)*exp(-4.7*a);
  base+=vec3(.181,.162,.057)*east*smoothstep(.024,.175,h)*exp(-sq(h/.32));
  vec3 daylightSky=mix(vec3(.061,.235,.567),vec3(.675,.858,1.04),exp(-3.95*h));
  daylightSky+=vec3(.59,.57,.54)*exp(-3.62*a);
  vec3 dark=mix(vec3(.0045,.010,.026),vec3(.023,.043,.078),exp(-6.1*h));
  float firstGlow=smoothstep(-.142,-.023,sunlight.y);
  base=mix(base*vec3(.21,.43,.72),base,firstGlow);
  return mix(dark,mix(base,daylightSky,daylight()),twilight());
 }
`,X_=`
 ${Md}
 varying vec3 sight;
 // The slant through the cloud layer changes with altitude. Integrate
 // extinction and self-shadow along three to five samples of a sheared bank.
 float cloud(vec2 p, float z){
  vec2 uv=p+vec2(.044,-.029)*z;
  float n=density(uv+skyDrift(vec2(-97.,21.)));
  float wr=density(uv*3.82+.03*z+skyDrift(vec2(-369.,81.)));
  float f=.52*n+.251*wr+.229*density(uv*15.41+vec2(wr*.16,n*.085)+skyDrift(vec2(-1489.,325.)));
  return smoothstep(.504,.644,f-.12*sq(z));
 }
 // A sparse procedural star field, fixed on a sphere about the polar axis.
 // It turns with sidereal time; it is not intended as a star catalogue.
 float stars(vec3 d){
  const float lat=${lo.latitude*Kt};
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
  vec2 uv=p*vec2(.052,.14)/(h+.082)+vec2(.23,.48);
  uv.y+=.062*(density(uv*.73+skyDrift(vec2(-71.,15.)))-.5);
  float mass=0.,rim=0.,tr=1.;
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
   float alpha=1.-exp(-rho*2.3/count);
   float optical=density(q+wind*sunlight.xz*.041+z*.008+skyDrift(vec2(-97.,21.)));
   rim+=tr*alpha*clamp(1.93-2.64*optical-.39*rho,.018,1.);
   mass+=tr*alpha;tr*=1.-alpha;
  }
  vec3 shadow=mix(vec3(.085,.10,.171),vec3(.137,.095,.107),east);
  vec3 fire=mix(vec3(.295,.299,.361),vec3(1.22,.629,.081),east*exp(-2.28*h));
  float masking=smoothstep(.009,.055,h)*mix(.32,1.,smoothstep(.026,.125,a));
  // Wispy, scoured underside. Retain a smaller scale than the integrated
  // density so the brightest fringes are not just blurred cloud outlines.
  shadow=mix(vec3(.006,.014,.031),mix(shadow,vec3(.31,.416,.547),noon),light);
  fire=mix(vec3(.011,.021,.038),mix(fire,vec3(1.19,1.23,1.31),noon),light*light);
  float filaments=density(uv*vec2(29.,53.)+vec2(silk,0.)+skyDrift(vec2(-2542.,1071.)));
  float broken=clamp(.79+.54*filaments,.8,1.24);
  radiance=mix(radiance,shadow,masking*mass*.91)+fire*rim*masking*broken;
  radiance+=fire*.054*east*smoothstep(.12,.19,h);
  // A cooler, irregular inversion layer separates the warm gap from the sea.
  float driftMist=density(d.xz*vec2(7.7,10.4)+h*vec2(12.,92.)+skyDrift(vec2(-30.,6.)));
  float bank=1.-smoothstep(-.002,.0045,d.y-.007*(mist+.62*driftMist-.67));
  float fog=smoothstep(.31,.79,mist*.73+.27*driftMist)*exp(-h*54.);
  vec3 veil=inversion(d,mist);
  radiance=mix(radiance,veil,fog*.77);
  radiance=mix(radiance,veil*(.66+.29*noon),bank*(.28+.46*mist));
  // A veiled solar aureole and a finite photosphere; no screen-space bloom.
  float corona=.44*exp(-8.9*a)+1.26*exp(-31.*a)+2.53*exp(-125.*a);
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
  radiance+=mix(core,vec3(30.,29.,25.),noon)*disc*transmission;
  #ifndef PROBE
   if(sunlight.y<-.104)radiance+=vec3(.79,.85,1.)*stars(d)*tr*tr*(1.-smoothstep(-.225,-.104,sunlight.y))*smoothstep(.025,.342,h);
  #endif
  #ifdef PROBE
   radiance=mix(mix(vec3(.005,.009,.019),vec3(.047,.052,.068)+vec3(.074,.052,.029)*east,light),radiance,smoothstep(-.065,.015,d.y));
  #endif
  ${yd}
 }
`,q_=`
 uniform float seconds;
 varying vec3 surface;
 varying vec2 gradient;
 varying float breaking;
 void train(vec2 p,vec4 kx,vec4 kz,vec4 amplitude,vec4 offsets,float skew){
  vec4 k=sqrt(kx*kx+kz*kz);
  // Nearest whole number of dispersion cycles in 40 minutes. The phase
  // stays small on the GPU and wraps without a jump, including after sleep.
  vec4 cycles=floor(sqrt(9.81*k)*(2400./6.2831853)+.5);
  vec4 theta=kx*p.x+kz*p.y+fract(seconds/2400.*cycles)*6.2831853+offsets;
  vec4 c=cos(theta),s=sin(theta);
  vec4 slope=c*amplitude*(1.+.34*s);
  gradient+=vec2(dot(slope,kx),dot(slope,kz));
  vec4 sideways=skew*c*amplitude/k;
  surface.xz+=vec2(dot(sideways,kx),dot(sideways,kz));
  surface.y+=dot(amplitude,s+.17*(s*s-.5));
  breaking+=dot(amplitude*k,s);
 }
 void main(){
  surface=position;gradient=vec2(0.);breaking=0.;vec2 p=position.xz;
  float D=length(p-cameraPosition.xz);
  float edge=length(max(abs(p-vec2(115.,-9.))-vec2(46.,80.),0.));
  float shelf=1.-smoothstep(11.,93.,edge);
  float g=1.-smoothstep(110.,680.,D);
  train(p,vec4(.234,.372,.478,.303),vec4(.12,-.052,.266,-.288),vec4(.126,.098,.066,.049)*g,vec4(1.,3.,5.,.4),.68);
  train(p,vec4(.812,1.12,.739,1.64),vec4(-.238,.545,.73,.14),vec4(.063,.036,.027,.018)*shelf,vec4(.4,5.,.9,2.2),.52);
  surface.y-=min(1.1,D*D*.00000035);
  gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
 }
`,Y_=`
 ${Md}
 varying vec3 surface;
 varying vec2 gradient;
 varying float breaking;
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
  float swellWash=smoothstep(-.75,.17,ledge+.36*run)*(1.-smoothstep(.22,1.42,ledge-.32*splash+.69*(ebb-.5)));
  wash=max(wash*.69,swellWash);
  float impact=sin(6.2831853*fract(840.*t)+wrist*2.9+3.7*pockets);
  wash=max(wash,1.-smoothstep(.04,1.45,wrist+.34*impact+1.7*(ebb-.5)-wave));
  vec2 flow=p+vec2(pockets,ebb)*.78+slope*.34;
  vec2 foam=texture2D(field,flow*vec2(.23,.159)+vec2(88.,12.)*t).ba;
  float bubbles=1.-smoothstep(.015,.275,foam.y);
  float remnant=1.-smoothstep(.04,.21,texture2D(field,flow*.72+vec2(108.,-9.)*t).a);
  float lace=.3*bubbles+.185*remnant+.22*foam.x+.2*pockets+.14*ebb;
  float residue=wash*smoothstep(.45,.98,.428*wash+lace+.33*wave);
  float caps=smoothstep(.164,.294,breaking+.089*(pockets-.5)) * smoothstep(.35,.64,ebb);
  return clamp(residue*(.4+.6*bubbles)+caps*lace,0.,1.)*(1.-smoothstep(86.,150.,D));
 }
 void main(){
  vec3 delta=surface-cameraPosition;
  float D=length(delta),t=seconds/2400.;
  float noon=daylight(),light=twilight();
  vec3 gold=beam()*direct();
  vec3 ray=delta/D;
  vec2 p=surface.xz,q=wind*p;
  // Mip-filter wind bands with different advection, direction and warp.
  // Gradients in wind coordinates are rotated back to world coordinates.
  float farMix=smoothstep(68.,226.,D);
  vec2 trunk=texture2D(field,q*vec2(.014,.009)+vec2(42.,-4.)*t).rg-.5;
  // A short wave may move almost a whole texel in a phone frame. Integrate
  // the unresolved band as roughness rather than sampling its peaks at 30Hz.
  #ifdef LIGHTWEIGHT
   const float bias=.74,unresolved=.0027;
  #else
   const float bias=.18,unresolved=.00049;
  #endif
  // Cross-wind wavelets shear the long crests. Varying the transverse
  // wavelength avoids a stack of parallel highlights in the telephoto view.
  vec2 mid=texture2D(field,(q+trunk*.45)*vec2(.058,.047)+vec2(101.,-10.)*t,-.38+bias).rg-.5;
  vec2 shortWave=texture2D(field,(q+trunk.yx*.126)*vec2(.146,.171)+vec2(157.,-15.)*t,-.52+bias).rg-.5;
  vec2 capillary=texture2D(field,(wind*q)*vec2(.34,.47)+vec2(170.,53.)*t,-.44+bias).rg-.5;
  vec2 swell=gradient+trunk*vec2(.165,.103)*wind;
  #ifdef LIGHTWEIGHT
   vec2 ripples=mid*vec2(.258,.194)+shortWave*vec2(.206,.161)+capillary*vec2(.092,.085);
  #else
   vec2 ripples=mid*vec2(.291,.206)+shortWave*vec2(.285,.198)+capillary*vec2(.154,.123);
   ripples+=(texture2D(field,q*vec2(.59,.861)+vec2(284.,-27.)*t,-.36).rg-.5)*vec2(.107,.101);
  #endif
  vec2 slope=swell+ripples*wind;
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y)),r=reflect(ray,n);
  float facing=clamp(dot(n,-ray),0.,1.);
  float fresnel=.027+.973*pow(1.-facing,5.);
  float up=smoothstep(-.025,.165,r.y);
  float side=length(normalize(ray.xz)-normalize(sunlight.xz));
  float facingSun=exp(-6.6*side);
  vec3 sea=mix(vec3(.010,.020,.036),vec3(.026,.079,.098),clamp(.41+(surface.y+2.7)+1.4*dot(n,sunlight),0.,1.));
  sea=mix(vec3(.006,.013,.027),sea+vec3(.004,.037,.069)*noon,light);
  vec3 sky=airLight(normalize(vec3(r.x,abs(r.y)+.068,r.z)));
  float trough=clamp(.8+2.15*dot(swell,normalize(sunlight.xz))+.56*breaking,.29,1.21);
  vec3 water=mix(sea,sky*(.51+.31*up),(.12+.74*fresnel)*(.12+.88*up))*trough;
  // Broaden the solar BRDF by the unresolved normal variance instead of
  // thresholding single-pixel highlights. Short and broad lobes conserve a
  // continuous field of broken gold through the foreground.
  vec3 err=r-sunlight;
  float foot=clamp(length(fwidth(p)),0.,1.7);
  float variance=.00056+unresolved+.0013*smoothstep(.024,.31,foot)+.00175*farMix;
  float d2=dot(err,err);
  float points=exp(-d2/variance)*(.0082/variance);
  float streak=exp(-d2/(.0062+.01*farMix))*.39;
  // Unresolved tilted facets still catch light at the foot of a swell.
  // Broadening is governed by footprint and approach, not screen position.
  float nearLobe=smoothstep(.065,.225,-ray.y);
  float flake=dot(mid,vec2(.87,.35))+.59*shortWave.x+.29*capillary.y;
  float facet=smoothstep(.023,.423,flake+.21*dot(swell,normalize(ray.xz)));
  float coronaPath=exp(-sq(side/(.075+.048*nearLobe)))*(.019+1.19*facet*(.34+nearLobe));
  water+=gold*(points+streak+coronaPath*(1.-noon))*(.21+.79*sqrt(fresnel))*trough;
  float reflectionWeight=mirror(slope,D);
  water=mix(water,vec3(.011,.012,.016),reflectionWeight*(.49+.37*fresnel)*(1.-.48*facet));
  // The long-way footprint eventually spans many metres per pixel. Use a
  // cylindrical, continuous angular spectrum then, not flat fog-colour bands.
  vec2 band=ray.xz*vec2(5.8,6.7)+vec2(3.8,52.)*ray.y;
  float l=density(band+vec2(7.,41.)*t);
  vec3 fine=texture2D(field,band*vec2(1.76,2.5)+vec2(29.,106.)*t).rgb-.5;
  vec2 chop=texture2D(field,ray.xz*vec2(13.2,17.1)+vec2(7.,32.)*ray.y+vec2(5.,55.)*t,-.64).rg-.5;
  float facets=1.7*chop.x+.94*chop.y+1.35*fine.z+1.47*(l-.5)+1.26*breaking;
  float seaGrain=clamp(.81+facets,.15,1.94);
  vec3 offshore=mix(vec3(.039,.058,.091),vec3(.087,.048,.04),facingSun);
  offshore=mix(vec3(.009,.021,.039),mix(offshore,vec3(.057,.143,.231),noon),light);
  offshore+=gold*(1.-noon)*(.052*facingSun+exp(-sq(side/.053))*(.186+1.27*smoothstep(.06,.82,facets)));
  float mist=vapour(ray);
  float haze=clamp(.15+.44*mist+.09*sin(ray.z*74.+l*2.),.12,.65);
  offshore=offshore*seaGrain+mix(vec3(.045,.029,.025),vec3(.044,.084,.097),noon)*haze*light;
  // Extinction on the last stretch is strongest where sea fog is thick.
  // Keep the angular pattern shared across both sides of the horizon.
  float air=smoothstep(425.,1610.,D*(.59+mist));
  float edge=min(-.0036,-.0082+.0046*(mist-.5)+.0013*facets);
  float veil=smoothstep(edge,-.003,ray.y);
  water=mix(water,offshore,farMix);
  water=mix(water,inversion(ray,mist),mix(.46*air,1.,veil));
  float foam=surf(p,slope,surface.y+2.7,D);
  vec3 spume=mix(vec3(.222,.269,.33),vec3(.84,.57,.309),clamp(.29+2.7*dot(n,sunlight),0.,1.));
  spume=mix(vec3(.027,.047,.081),mix(spume,vec3(.74,.829,.902),noon),light);
  vec3 radiance=mix(water,spume,foam);
  ${yd}
 }
`;function Sd(i,e,t,n=new yt(0),s=null,r=new yt(new k(0,1,0))){let o=new yt(t?.78:1),a={seconds:n,quality:o,skyCycle:r,sunlight:new yt(e),field:new yt(V_())},l=t?{LIGHTWEIGHT:1}:{},c=new gt(new Yn,new nn({uniforms:a,defines:l,vertexShader:H_,fragmentShader:X_,side:Ht,depthWrite:!1})),h=new gt(W_(t),new nn({uniforms:{...a,wetRocks:new yt(s),reflection:new yt(null),mirrorVP:new yt(new it)},defines:l,vertexShader:q_,fragmentShader:Y_}));return c.name="Dawn sky",h.name="East Sea",c.frustumCulled=h.frustumCulled=!1,h.renderOrder=900,c.renderOrder=901,i.add(c,h),Object.assign((u,d,g=1)=>{n.value=u,o.value=t?Math.min(.78,g):g},{sky:c,sea:h})}var{smoothstep:ho}=Mt;function bd(i,e,t){let n=new k,s=new yt(0),r=new yt(new k),o={},a=new kr(12637430,8876908,.71),l=new Hr(16759404,3.15);l.target.position.set(18,0,-12),l.castShadow=!0,e.add(l,l.target,a);let c=i.shadowMap;c.enabled=!0,c.type=Zi,c.autoUpdate=!1;let h=l.shadow;h.mapSize.set(t?1536:3072,t?768:1536),h.bias=-57e-6,h.normalBias=.031,h.radius=1.25,Object.assign(h.camera,{left:-192,right:192,top:49,bottom:-29,near:15,far:850}),h.camera.updateProjectionMatrix(),e.fog=new xr(10982289,.00335);let f=-1/0;function u(d,g,y,m){n.copy(bl(d,o)),s.value=g,r.value.set(d%En/En,Math.cos(o.sidereal),Math.sin(o.sidereal));let p=n.y,_=ho(p,-.18,.048),M=ho(p,.05,.315),b=ho(o.apparent,-co,co),w=ho(p,-.005,.068),S=1-ho(p,-.195,-.063);if(i.toneMappingExposure=1.16-.215*_-.21*M+.21*S,l.color.setRGB(1,.214+.251*w+.46*M,.043+.117*w+.65*M),l.intensity=b*(.78+3.85*w+2.55*M),a.color.setRGB(.29+.24*_,.48+.18*_,.96),a.groundColor.setRGB(.12+.122*_,.145+.027*_,.25-.1*_),a.intensity=.145+.945*_+.57*M+.125*S,e.environmentIntensity=.39+.14*_+.14*M,e.fog.color.setRGB(.009+.363*_+.135*M,.019+.287*_+.328*M,.048+.272*_+.466*M),e.fog.density=.00405-7e-4*_-84e-5*M,l.position.copy(l.target.position).addScaledVector(n,460),m||Math.abs(d-f)>(t||y<.84?2200:850)){let x=Math.max(0,p)*185;h.camera.top=49+x,h.camera.bottom=-29-x,h.camera.updateProjectionMatrix(),i.shadowMap.needsUpdate=!0,f=d}}return{sun:n,clock:s,skyCycle:r,update:u,state:o}}function wd(i,e,t,n){let s=new Qi(n?64:128,{type:i.extensions.has("EXT_color_buffer_float")?_n:Zt}),r=new Ri(.1,10,s),o=new ri,a=t.clone();a.material=t.material.clone(),a.material.uniforms=t.material.uniforms,a.material.defines={...t.material.defines,PROBE:1},a.material.toneMapped=!1,o.add(a);let l=-1/0;return function(h,f=!1){let u=Math.abs(t.material.uniforms.sunlight.value.y)<.12;!f&&Math.abs(h-l)<(u?12e3:28e3)*(n?1.8:1)||(l=h,r.update(i,o),e.environment=s.texture,i.shadowMap.needsUpdate=!0)}}function Td(i,e,t,n,s){let r=new Gt,o=new ri,a=-2.7,l=new tn(s?384:832,s?288:624,{minFilter:sn,generateMipmaps:!0}),c=new nn({vertexShader:`varying float height;
 void main(){vec4 p=vec4(position,1.);
 #ifdef USE_INSTANCING
 p=instanceMatrix*p;
 #endif
 p=modelMatrix*p;height=p.y;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:"varying float height;void main(){if(height < -2.74)discard;gl_FragColor=vec4(0.,0.,0.,smoothstep(-2.74,-2.63,height));}"});e.traverse(p=>{if(p.isMesh&&(p.userData.reef||p.name.includes("Sea right hand"))){let _=p.isInstancedMesh?new pn(p.geometry,c,p.count):new gt(p.geometry,c);p.isInstancedMesh&&(_.instanceMatrix=p.instanceMatrix),p.updateWorldMatrix(!0,!1),_.matrix.copy(p.matrixWorld),_.matrixAutoUpdate=!1,o.add(_)}});let h=n.material.uniforms;h.reflection.value=l.texture;let f=new k,u=new k,d=new it,g=new Xe,y=!0,m=()=>{if(t.updateMatrixWorld(),!y&&d.equals(t.matrixWorld)&&r.fov===t.fov&&r.aspect===t.aspect)return;y=!1,d.copy(t.matrixWorld),r.fov=t.fov,r.aspect=t.aspect,r.near=.08,r.far=550,r.updateProjectionMatrix(),f.copy(t.position),f.y=2*a-f.y,r.position.copy(f),t.getWorldDirection(u),u.y*=-1,r.lookAt(u.add(f)),r.updateMatrixWorld(),h.mirrorVP.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i.getClearColor(g);let p=i.getClearAlpha(),_=i.getRenderTarget(),M=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,i.setRenderTarget(l),i.setClearColor(0,0),i.render(o,r),i.setRenderTarget(_),i.setClearColor(g,p),i.shadowMap.needsUpdate=M};return m.reset=()=>{y=!0},m}var{sin:on,cos:Hs,PI:Ui,atan2:Ad}=Math,Tt=(i,e,t)=>Mt.smoothstep(t,i,e),Ed=Mt.lerp,fi=i=>new Xe(i);function Z_(i){let e=i.geometry.attributes.position,t=1/0,n=-1/0,s=0;for(let r=0;r<e.count;r++)t=Math.min(t,e.getZ(r));for(let r=0;r<e.count;r++)e.getZ(r)<t+.77&&e.getY(r)>n&&(n=e.getY(r),s=r);return i.localToWorld(new k().fromBufferAttribute(e,s))}function J_(i){let e=[],t=[],n=[],s=[],r=[],o=[],a=[],l=fi(16775401),c=fi(14870249),h=fi(10792891),f=fi(7898777),u=fi(2106162),d=fi(16758069),g=fi(14764324),y=fi(14257197),m=fi(1052179);function p(H,Q,K,J){let ce=new Cs;return ce.position.set(Q/1e3,K/1e3,J/1e3),H&&H.add(ce),a.push(ce),ce}let _=p(null,0,0,0),M=p(_,93,72,0),b=p(_,-98,8,0),w=p(null,0,-50,0),S=p(w,0,-91,0),x=[];function A(H,Q,K,J,ce,te=ce,Se=0,X=[H,Q,K]){e.push(H/1e3,Q/1e3,K/1e3),t.push(X[0]/1e3,X[1]/1e3,X[2]/1e3),n.push(J.r,J.g,J.b),r.push(a.indexOf(ce),a.indexOf(te),0,0),o.push(1-Se,Se,0,0)}function I(H,Q,K,J=!1,ce=!1){let te=e.length/3;for(let Se=0;Se<H;Se++)for(let X=0;X<Q;X++){if(K(Se,X),!Se||!J&&!X)continue;let O=te+(Se-1)*Q+X,me=te+(Se-1)*Q+(X+Q-1)%Q;ce?s.push(me,me+Q,O,O,me+Q,O+Q):s.push(me,O,me+Q,O,O+Q,me+Q)}}function R(H,Q,K=i?10:16,J=0){I(Q.length,K,(ce,te)=>{let[Se,X,O,me,Ie,Me]=Q[ce],ke=2*Ui*te/K,je=Me?Ie.clone().lerp(Me,Tt(.12,.8,Hs(ke))):Ie;A(Se,X+O*Hs(ke),J+me*on(ke),je,H)},!0)}R(_,[[-167,8,1,2,l],[-140,6,19,31,l,h],[-104,3,32,47,c,h],[-62,0,51,58,c,f],[-12,-4,66,64,l,h],[28,-4,70,62,l,h],[65,2,63,55,l,c],[94,11,48,43,l],[109,20,32,29,l],[114,24,5,7,l]]);let D=[[3,66,40],[33,76,46],[62,86,39],[85,99,33]];I(D.length,12,(H,Q)=>{let[K,J,ce]=D[H],te=Q*Ui/6;A(J+ce*Hs(te),K,ce*on(te),l,_,M,Tt(18,81,K))},!0,!0),R(M,[[50,77,5,4,c],[57,79,24,23,c],[73,81,36,34,l],[94,84,41,39,l],[114,84,38,36,l],[132,82,30,28,l],[146,80,16,16,l],[149,81,4,4,l]]),R(M,[[130,80,13,14,y],[145,80,11,11,d],[169,79,8,7,d],[175,79,9,7,d],[176,79,9,7,u],[184,79,9,6,u],[185,78,9,6,g],[191,76,7,5,g],[195,71,1,1,y]],8);for(let H of[-1,1]){for(let[J,ce,te]of[[34,7,g],[35,5.9,d],[36,4.1,m],[37.1,1,l]]){let Se=ce===1?115:117,X=ce===1?94:92;R(M,[[Se-ce,X,.3,.4,te],[Se,X,ce,2,te],[Se+ce,X,.3,.4,te]],8,H*J)}let Q=H*23,K=[[-45,5,8],[-86,-9,4],[-93,-10,5.6],[-99,-8,4],[-143,0,3.6]];I(K.length,7,(J,ce)=>{let[te,Se,X]=K[J],O=ce*2*Ui/7;A(Se+X*Hs(O),te,Q+X*on(O),J?d:c,w)},!0),I(2,3,(J,ce)=>A(J?ce===1?34:25:0,J?-148:-141,Q+(ce-1)*(J?17:4),y,S));for(let J=-1;J<=1;J++){let ce=J?30:39;I(3,5,(te,Se)=>{let X=Se*2*Ui/5,O=3.3-te*1.2;A(-3+ce*te*.5,-142-te*3+O*Hs(X),Q+9*J*te+O*on(X),d,S)},!0)}}let F=i?8:12;for(let H=0;H<F;H++)I(6,3,(Q,K)=>{let J=[0,.61,.65,.91,.94,1][Q],ce=(2*H+1)/F-1,te=ce*(32+24*J)+(K-1)*(Q===5?49:70)/F;A(-95-J*(139-11*ce*ce),10+5*J-6*ce*ce-(K-1)**2,te,Q===2||Q===3?u:l,b)},!1,!0);let N=[[31,65,-90,22,17,72,8,26,33,42],[82,54,-102,26,18,66,-9,49,49,65],[152,33,-119,30,14,25,-22,58,69,79],[225,49,-117,25,11,-33,-21,52,65,74],[294,81,-96,14,10,-82,-14,40,58,60],[360,78,-86,8,8,-118,-7,32,54,47],[425,56,-94,2,6,-151,1,23,42,36],[493,10,-110,-5,4,-185,9,14,33,24],[542,-42,-112,-11,2,-216,15,8,21,13],[575,-97,-100,-15,1,-242,19,4,2,3]];for(let H of[-1,1]){let J=function(te,Se,X,O){let me=1;for(;N[me][0]<te;)me++;let Ie=N[me-1],Me=N[me],ke=(te-Ie[0])/(Me[0]-Ie[0]),[,je,Ue,Ke,nt,L,fe,ge,Ce,Te]=Ie.map((V,Y)=>Ed(V,Me[Y],ke)),De=on(Ui*Se)*nt+X;A(Ed(je,Ue,Se),Ke+De,H*te,O,Q,K,Tt(230,352,te),[L-Ce*Se,fe+Te*Se,H*(ge+De*.8-11*Se*Se)])},Q=p(_,28,22,H*38),K=p(Q,0,-8,H*256);x.push({arm:Q,wrist:K,side:H});let ce=i?16:24;for(let te=0;te<ce;te++){let Se=538/ce,X=32+Se*(te+.5),O=18+112*Tt(230,570,X),me=Tt(350,478,X),Ie=f.clone().lerp(u,me);I(5,3,(Me,ke)=>{let je=[0,.58,.83,.95,1][Me],Ue=[.67,.74,.65,.49,.16][Me],Ke=Mt.clamp(X-O*(1-je)+(ke-1)*Se*Ue,31,575),nt=Ie.clone().lerp(l,Tt(.8,1,je)*(me<.8?1:.29));nt.multiplyScalar(ke===1?1.13:.91),J(Ke,.29+.71*je,(ke===1?1.3:0)-1.7*(1-je),nt)},!1,H>0)}I(N.length,6,(te,Se)=>{let X=N[te][0],O=h.clone().lerp(u,Tt(346,528,X));J(X,[0,.1,.29,.44,.58,.68][Se],Se===0?-3:1.5,O.multiplyScalar(Se===5?.82:1))},!1,H<0)}let z=new At;z.setIndex(s),z.setAttribute("color",new et(n,3)),z.setAttribute("skinIndex",new Xn(r,4)),z.setAttribute("skinWeight",new et(o,4)),z.setAttribute("position",new et(t,3)),z.computeVertexNormals(),z.morphAttributes.position=[z.attributes.position],z.morphAttributes.normal=[z.attributes.normal],z.deleteAttribute("normal"),z.setAttribute("position",new et(e,3)),z.computeVertexNormals();let Z=new Ft({side:cn,vertexColors:!0,roughness:.84});Z.onBeforeCompile=H=>{H.fragmentShader=H.fragmentShader.replace("#include <opaque_fragment>",`
      #if NUM_DIR_LIGHTS > 0
        vec3 lightDir=directionalLights[0].direction;
        float back=smoothstep(.82,1.,-dot(geometryViewDir,lightDir));
        float rim=pow(1.-saturate(dot(normal,geometryViewDir)),3.);
        outgoingLight+=directionalLights[0].color*diffuseColor.rgb*back*(.018+.24*rim);
      #endif
      #include <opaque_fragment>`)};let ie=new Mr(z,Z);return ie.name="Black-tailed gull",ie.add(_,w),ie.bind(new Sr(a)),ie.boundingSphere=new wn(new k,.72),{bird:ie,body:_,legs:w,feet:S,head:M,tail:b,wings:x}}function Cd(i,e,t){let n=Z_(e),{bird:s,body:r,head:o,tail:a,legs:l,feet:c,wings:h}=J_(t);i.add(s);let f=Ui/2-.499,u=new k(0,1,0),d=new wi([[0,0,0],[1,.62,-.2],[3.7,1.5,-1],[6.1,2,-3.9],[6.8,1.87,-8],[5.9,.8,-13.4],[4.2,-.63,-17.8],[1.8,-1.62,-20.35],[-.6,-1.88,-19.35],[-1.36,-1.54,-15.8],[.2,-.58,-10.9],[3,.45,-5],[5.5,1.45,2.6],[6.4,1.5,8.9],[5,1,14.4],[2.1,1.02,16.45],[-.87,1.92,14.8],[-1.48,2.38,10.5],[-1.32,2.08,5.4],[-1,1.57,2.45],[-.56,.93,.65],[-.24,.42,.12],[0,0,0]].map(_=>new k(..._)));d.arcLengthDivisions=420;let g=new k,y=new k,m=new k;function p(_){let M=_%24-5.6,b=13.5-M,w=_*(2*Ui/2400),S=Tt(-.38,.03,M)*Tt(-.73,-.05,b),x=Tt(0,.54,M)*Tt(0,.8,b),A=Tt(.16,.91,M)*Tt(.4,1.36,b),I=Tt(-.45,.05,b)*(1-Tt(.2,1.43,b)),R=Tt(-.56,-.19,M)*(1-Tt(-.19,.09,M))+.75*Tt(-.04,.1,-b)*(1-Tt(.1,.46,-b)),D=0,F=0,N=0;if(s.position.copy(n),M>0&&b>0){let J=(M-.48+Math.max(0,.96-M)**2/1.92-Math.max(0,1.5-b)**2/3)/12.27;d.getPointAt(J,m),s.position.add(m.applyAxisAngle(u,f)),d.getPointAt(Math.max(0,J-.014),g).sub(d.getPointAt(J,m)).negate(),d.getPointAt(Math.min(1,J+.014),y).sub(m),m.addVectors(g,y).normalize(),D=-Ad(m.z,m.x)*Tt(0,.38,M)*Tt(0,.5,b),F=.82*x*Ad(g.x*y.z-g.z*y.x,g.x*y.x+g.z*y.z),N=Mt.clamp(m.y,-.28,.42)*x}let z=(J,ce)=>Tt(J-.3,J,M)*(1-Tt(ce,ce+.33,M)),Z=z(0,1.68)+.74*z(4.35,5.54)+.55*z(6.44,7.21)+.7*z(9.55,10.69)+z(12.14,13.32),ie=2*Ui*(3.12*Math.max(M,0)+.13*on(Math.max(0,M)*2.7)),H=Hs(ie),Q=Z*S;s.position.y+=.148-.018*H*Q*x,s.rotation.set(F,f+D,N+.035*x,"YZX"),r.position.y=-.023*R+.002*on(1261*w)*(1-x),r.rotation.z=.17*I-.085*R+.026*on(ie)*Q,o.position.set(.093+.029*x,.072-.044*x-.006*R,0);let K=Tt(.78,1.03,M+5.6)-Tt(2.2,2.51,M+5.6);o.rotation.set(-.48*F,(.13*on(630*w)+.61*K)*(1-x),-.59*N-.17*I-.17*K+.055*on(1108*w),"YXZ"),l.rotation.z=-1.31*A+.19*I*x,c.rotation.z=-1.47*A,a.scale.z=1+.32*x+.6*I+.26*Q,a.rotation.z=.055+.31*I+.041*on(ie)*Q,s.morphTargetInfluences[0]=1-S;for(let{arm:J,wrist:ce,side:te}of h){let Se=.106+.035*on(802*w+te)+.19*I+.71*Z*H+.63*(1-x);J.rotation.set(-te*Se*S,-te*.1*Q*(1-H),0),ce.rotation.set(te*S*(.21+.49*Z*on(ie+.48)),-te*S*(.08+.28*Z*(1-on(ie))*.5),-.1*Q*on(ie))}}return p(0),p}var{sin:dt,cos:St,abs:bh,sqrt:Rd,pow:Pd,PI:jn,exp:Al}=Math,di=2*jn,Ws=(i,e,t)=>i+(e-i)*t,Id=(i,e)=>Math.sign(i)*Pd(bh(i),e),Fi=(i,e,t)=>Mt.smoothstep(i,e,t),vn=(i,e,t)=>new k(i,e,t),Oi=0,ns=1,El=2,is=3,Xs=4,$_=5,K_=6;function j_(){let i=new Ft({vertexColors:!0});return i.name="\uB3D9\uD574 \xB7 winter cloth",i.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 yarn; varying vec4 weave;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    weave=yarn;`),e.fragmentShader=`varying vec4 weave;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=weave.z;").replace("#include <metalnessmap_fragment>","float textile=floor(weave.w+.5); float metalnessFactor=textile==3.? .68:0.;").replace("#include <normal_fragment_maps>",`
    float fiber=0.;
    if(textile==1. || textile==6.){
      vec2 uv=weave.xy;
      vec2 span=fwidth(uv);
      float strand=cos(6.2831853*uv.x);
      float loop=6.2831853*(uv.y-.84*abs(fract(uv.x+.5)-.5));
      float relief=(.54*strand+.46*cos(loop))*(1.-smoothstep(.15,.85,max(span.x,span.y)));
      float ribs=cos(3.14159265*uv.x)*(1.-smoothstep(.3,1.45,span.x));
      float height=.48*ribs+relief;
      diffuseColor.rgb*=1.+.13*height;
      vec3 dx=dFdx(-vViewPosition), dy=dFdy(-vViewPosition);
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
    }else if(textile==2.) fiber=1.;
   `).replace("#include <opaque_fragment>",`
    float edgeLight=pow(1.-saturate(dot(normal,geometryViewDir)),2.5);
    float floorLight=.065;
    #if NUM_DIR_LIGHTS > 0
      vec3 sunbeam=directionalLights[0].direction;
      vec3 sunshine=directionalLights[0].color;
      floorLight-=.036*smoothstep(.05,3.,sunshine.r);
      float behind=smoothstep(.2,.97,-dot(sunbeam,geometryViewDir));
      float wrap=saturate(.5+.5*dot(sunbeam,normal));
      outgoingLight+=sunshine*diffuseColor.rgb*(fiber*edgeLight*(.038+.19*behind)+
        (textile==4.? .053*wrap:0.));
    #endif
    outgoingLight+=diffuseColor.rgb*(floorLight+fiber*.044*edgeLight);
    if(textile==5.) outgoingLight+=diffuseColor.rgb*.85;
    #include <opaque_fragment>`)},i}function qs(i,e,t=0,n=0,s=0){let r=new dn;return r.name=e,r.position.set(t*.001,n*.001,s*.001),i&&i.add(r),r}function Q_(i,e,t){let n=[],s=[],r=[],o=[],a=[],l=new Map,c=m=>m.isColor?m:(l.has(m)||l.set(m,new Xe(m)),l.get(m));function h(m,p,_,M,b,w,S,x=0,A=0){let I=c(M);n.push((m-e.x)*.001,(p-e.y)*.001,(_-e.z)*.001),s.push(I.r*b,I.g*b,I.b*b),r.push(x,A,w,S)}function f(m,p,_,M=!1){let b=M?p+1:p;for(let w=0;w<=m;w++){let S=n.length/3;for(let x=0;x<b;x++)if(_(w,x%p,x/p),w&&x<p){let A=S+x,I=S+(M?x+1:(x+1)%p);o.push(A-b,I-b,A,A,I-b,I)}M&&a.push(S,S+p)}}function u(m,p,_,{power:M=1,r:b=.85,k:w=Oi,wales:S=0,warp:x}={}){f(m.length-1,_,(A,I,R)=>{let[D,F,N,z=0,Z=1,ie=0,H=p]=m[A],Q=I*di/_,K=vn(ie+F*Id(dt(Q),M),D,z+N*Id(St(Q),M)),J=Z;x&&(J*=x(K,Q,A)??1),h(K.x,K.y,K.z,H,J,b,w,R*S,(D-m[0][0])/6)},!!S)}function d(m,p,_,M,b,w,S,x,A,I=.68,R=Oi,D){let F=[];for(let N=0;N<=A;N++){let z=jn*(N/A-.5),Z=Math.max(.004,St(z));F.push([p+b*dt(z),M*Z,w*Z,_,.91+.09*dt(z),m])}u(F,S,x,{r:I,k:R,warp:D})}function g(m,p,_,M=.65,b=Oi,w=1,S){let x=m.map(D=>vn(...D)),A=S?.clone()||vn(1,0,0),I=vn(),R=vn();f(x.length-1,_,(D,F)=>{let N=x[D],z=m[D][3],Z=di*F/_;F||(R.subVectors(x[Math.min(D+1,x.length-1)],x[Math.max(0,D-1)]).normalize(),A.addScaledVector(R,-A.dot(R)),A.lengthSq()<.001&&A.set(0,1,0).addScaledVector(R,-R.y),A.normalize(),I.crossVectors(A,R));let ie=z*dt(Z),H=z*w*St(Z);h(N.x+A.x*ie+I.x*H,N.y+A.y*ie+I.y*H,N.z+A.z*ie+I.z*H,m[D][4]??p,(m[D][5]??1)*(.92+.08*St(2*Z)),M,b)})}function y(){let m=new At;m.setAttribute("position",new et(n,3)),m.setAttribute("color",new et(s,3)),m.setAttribute("yarn",new et(r,4)),m.setIndex(o),m.computeVertexNormals();let p=m.attributes.normal,_=vn(),M=vn();for(let w=0;w<a.length;w+=2){let S=a[w],x=a[w+1];_.fromBufferAttribute(p,S).add(M.fromBufferAttribute(p,x)).normalize(),p.setXYZ(S,_.x,_.y,_.z),p.setXYZ(x,_.x,_.y,_.z)}let b=new gt(m,t);b.name=i.name+" \xB7 fabric",b.receiveShadow=!0,i.add(b)}return{loft:u,sweep:g,oval:d,grid:f,vertex:h,finish:y,dye:c}}function Ld(i=0,e=2){let t=i===1,n=e===2,s=e>0,r=(V,Y,le)=>n?V:s?Y:le,o=r(36,16,8),a=r(16,8,4),l=r(8,5,3),c=r(8,4,2),h=j_(),f=qs(null,"body"),u=qs(f,"head",0,910,0),d=[],g=[],y=[],m=qs(f,"scarf",-103,846,161),p=(V,Y=0,le=0,xe=0)=>Q_(V,vn(Y,le,xe),h),_=p(u,0,910,0),M=p(f),b=t?16771267:15024425,w=t?16773327:16759619,S=t?14790780:13661737,x=t?12000825:1530250,A=t?7543088:1126230,I=t?14235205:2520224,R=t?2060654:12070692,D=7420972,F=16168777,N=t?3284264:2957347,z=t?5516336:4665387,Z=2168090,ie=16762001,H=15887970,Q=16774105,K=7493,J=()=>(K=Math.imul(K,1664525)+1013904223>>>0)/4294967296;M.loft([[830,74,79,0,.44],[901,93,87,3,.64],[977,95,88,2,.8]],ie,a,{k:Xs});let ce=[[898,2,2,43],[906,67,83,50],[924,118,137,39],[947,161,166,29],[976,195,188,22],[1005,211,198,16],[1048,218,202,9],[1095,219,204,4],[1143,215,200,1],[1194,199,184,0],[1245,144,141,0],[1275,2,2,0]],te=(V,Y)=>10*Al(-V*V/300-(Y-1016)**2/163)+4*Al(-((bh(V)-123)**2)/2300-(Y-1008)**2/930);function Se(V,Y){let le=1;for(;le<ce.length-1&&ce[le][0]<Y;)le++;let xe=ce[le-1],E=ce[le],ee=(Y-xe[0])/(E[0]-xe[0]),$=j=>Ws(xe[j],E[j],ee);return $(3)+$(2)*Rd(Math.max(0,1-(V/$(1))**2))+te(V,Y)}let X=r(56,21,7),O=r(88,44,10),me=_.dye(H);_.grid(X,O,(V,Y)=>{let le=di*Y/O,xe=898+377*V/X,E=1;for(;ce[E][0]<xe;)E++;let ee=ce[E-1],$=ce[E],j=(xe-ee[0])/($[0]-ee[0]),G=B=>Ws(ee[B],$[B],j),ye=dt(le)*G(1),de=G(3)+St(le)*G(2),he=Fi(St(le),0,.5),T=.72*Al(-(((bh(ye)-126)/44)**2)-((xe-1009)/25)**2)+.48*Al(-ye*ye/289-((xe-1017)/13)**2),v=_.dye(ie).clone().lerp(me,T*he),P=.7+.3*Fi(xe,912,968)-.23*Fi(xe,1104,1186)-.09*(1-he);_.vertex(ye,xe,de+he*te(ye,xe),v,P,.84,Xs)});for(let V of[1,-1]){let Y=V===1?"L":"R",le=V*91,xe=1055,E=Se(le,xe),ee=qs(u,"eye"+Y,le,xe-910,E),$=p(ee,le,xe,E);y.push(ee),_.oval(V*214,1024,-3,29,42,29,15964539,a,c,.86,Xs),s&&_.oval(V*222,1024,17,16,24,10,12145479,a,c,.8,Xs);let j=t?30:28,G=t?37:34,ye=r(36,16,7),de=s?[1,.87,.76,.66,.48,.04]:[1,.72,.01];$.grid(de.length-1,ye,(T,v)=>{let P=v*di/ye,B=de[T],W=le+j*B*St(P),oe=xe+G*B*dt(P),_e=s&&(T===1||T===2)?Fi(-dt(P),-.4,1):0,ne=$.dye(Z).clone().lerp($.dye(10836778),_e);$.vertex(W,oe,Se(W,oe)+3+7*(1-B*B),ne,1,.26,Oi)});let he=(T,v,P)=>$.oval(T,v,Se(T,v)+9,P,.97*P,.68*P,16777215,a,c,.16,$_);if(he(le-8,xe+12,7.8),s){he(le+11,xe-12,3.25);let T=[],v=[];for(let P=0;P<=c;P++){let B=P/c,W=jn*(.94-B*.9),oe=le+V*(j+1)*St(W),_e=xe+G*dt(W);T.push([oe,_e,Se(oe,_e)+4,1+3*dt(B*jn*.81)]);let ne=le+V*(B-.5)*55,ae=1113+8*dt(B*jn)-4*B;v.push([ne,ae,Se(ne,ae)+3,1.1+4.6*dt(jn*B)**.6])}if(t&&T.push([le+V*39,xe+16,Se(le+V*39,xe+16)+4,.6]),$.sweep(T,Z,l),_.sweep(v,N,l),n)for(let P=0;P<3;P++){let B=V*(119+10*P),W=1007+2*dt(P*2);_.sweep([[B-2,W-3,Se(B-2,W-3)+1,.55],[B+2,W+3,Se(B+2,W+3)+1,1.3]],14641750,5,.8,Xs)}}$.finish()}let Ie=[];for(let V=0;V<=c;V++){let Y=V/c,le=(Y-.5)*(t?53:60),xe=970+11*(le/29)**2+1.4*dt(Y*di);Ie.push([le,xe,Se(le,xe)+3,1.4+2.3*Pd(dt(jn*Y),.42)])}_.sweep(Ie,8600374,l),n||_.oval(0,1016,215,11,8,9,16225650,a,c,.89,Xs),_.loft([[920,167,163,-15,.66],[956,209,195,-14,.92],[1027,232,219,-11],[1127,235,223,-8],[1201,213,210,-8],[1254,149,140,-6],[1288,2,2]],N,o,{r:.55,warp:(V,Y,le)=>{V.y+=Fi(St(Y),-.12,.79)*[224,199,141,56,15,0,0][le]}});function Me(V,Y,le=.48,xe){_.sweep(V,Y,a,.48,Oi,le,xe)}let ke=t?[[-173,-192,1071,33],[-148,-165,1107,40],[-102,-124,1142,47],[-62,-74,1143,43],[-31,-24,1140,37],[17,21,1146,38],[52,83,1137,46],[94,139,1136,42],[140,179,1102,39],[173,195,1068,34]]:[[-164,-189,1086,39],[-129,-167,1117,44],[-82,-132,1143,51],[-33,-93,1139,48],[9,-49,1115,46],[50,8,1128,44],[85,61,1147,41],[120,146,1129,50],[166,191,1086,40]];for(let[V,Y,le,xe]of ke){let E=[];for(let ee=0;ee<=c;ee++){let $=ee/c,j=Ws(V,Y,$*$),G=Ws(1222,le,$),ye=Se(j,G)+Ws(10,5,$)+21*dt(jn*$);E.push([j,G,ye,Ws(xe,2,$**3),N,.69+.32*dt($*jn)])}Me(E,N,.48,vn(1,0,-Y/200)),n&&_.sweep(E.slice(2,-1).map(([ee,$,j,G])=>[ee-3,$,j+G*.48,1.6]),z,5)}for(let V of[1,-1]){if(Me([[202*V,1162,72,42],[220*V,1115,65,37],[220*V,1055,69,23],[201*V,t?978:1015,78,1]],N,.71,vn(0,0,1)),s)for(let Y=0;Y<7;Y++){let le=(Y+.24)*.213,xe=dt(le)*V,E=-St(le),ee=t?953:917+J()*40;Me([[204*xe,1175,209*E-6,42],[226*xe,1084,215*E-8,38],[229*xe,1001,214*E-8,33],[214*xe,ee+20,192*E-23,24],[193*xe+11*V,ee,177*E-21,1]],Y%3?N:3744554,.36,vn(-E,0,xe))}if(t){let Y=s?3:1,le=r(35,16,5);for(let E=0;E<Y;E++){let ee=[];for(let $=0;$<=le;$++){let j=$/le,G=E*di/3+j*di*2.4;ee.push([V*(171+54*dt(j*2.11)+(s?17*dt(G):0)),1023-280*j,-132-43*j+(s?11*St(2*G):0),(s?28:43)*(1-.29*j),E===1?4334892:N,.72+.27*dt(j*2.7)])}Me(ee,N,.91)}let xe=217*V;Me([[xe,759,-174,14],[xe+3*V,718,-177,31],[xe+13*V,680,-168,19],[xe+6*V,660,-157,1]],N,.81);for(let E of[1,-1])Me([[xe,742,-192,9],[xe+E*31,746,-193,24],[xe+E*41,750,-190,4]],I,.57,vn(0,1,0));_.oval(xe,741,-202,14,15,11,F,a,c,.33,is)}}let je=r(144,40,10),Ue=(V,Y,le)=>{let xe=n?2.8*St(36*Y)+1.1*St(72*Y):0;return V.y+=25*St(Y)+6*dt(Y),V.x+=dt(Y)*xe,V.z+=St(Y)*xe,.95+.05*dt(9*Y+le*.2)};_.loft([[1167,247,237,-10,.64],[1214,258,246,-13,.9],[1261,252,245,-20],[1305,230,226,-33],[1344,187,186,-48],[1371,130,125,-66],[1387,66,71,-74,.81],[1391,6,6,-77,.65]],b,je,{k:ns,wales:144,warp:(V,Y,le)=>{let xe=St(12*Y+.38*le)+.42*St(20*Y);return V.x+=dt(Y)*xe*3,V.z+=St(Y)*xe*3,V.y+=23*St(Y)*(1-le/7),1+.065*xe}}),_.loft([[1143,232,230,-7,.51],[1145,254,246,-8,.85],[1154,266,255,-9],[1174,269,258,-9],[1206,268,258,-11],[1218,265,254,-12],[1225,254,247,-12,.85],[1224,243,230,-11,.5]],b,je,{k:K_,wales:150,warp:Ue}),s&&(_.oval(-146,1200,208,23,24,8,D,a,c,.54),_.oval(-146,1200,214,15,16,7,F,a,c,.36,is));let Ke=t?Q:16737600;if(_.oval(0,1451,-81,75,74,75,Ke,r(54,18,8),r(32,10,4),1,El,(V,Y,le)=>{let xe=vn(V.x,V.y-1451,V.z+81).normalize(),E=3*St(11*Y+le*1.39)+2.4*dt(7*Y-le*.57);return V.addScaledVector(xe,E),.89+.033*E}),s){let V=n?870:110;for(let Y=0;Y<V;Y++){let le=2.39996*Y,xe=2*(Y+.5)/V-1,E=Rd(1-xe*xe),ee=St(le)*E,$=dt(le)*E,j=75+J()*9;_.sweep([[66*ee,1451+66*xe,-81+66*$,4.7],[75*ee+$*2,1451+74*xe,-81+75*$-ee*2,2.6],[j*ee+$*5,1451+j*xe,-81+j*$-ee*5,.14]],Y%6?Ke:b,3,1,El)}}_.finish();let nt=t?[[368,16,14],[369,198,156,0,.65],[377,218,171],[396,219,172],[430,215,168],[533,196,153],[596,182,145],[691,187,153],[747,198,158],[791,191,146],[832,133,112],[852,35,30]]:[[392,40,25],[395,173,132,0,.5],[408,191,148,0,.9],[420,192,150],[424,185,144,0,.66],[438,200,158],[471,205,162],[500,199,157],[510,189,150,0,.72],[525,201,160],[555,205,163],[586,201,160],[596,189,149,0,.7],[608,201,160],[645,207,166],[678,203,163],[688,192,153,0,.7],[701,204,162],[744,211,168],[771,202,158,0,.87],[805,189,146],[838,120,103],[848,24,22]];if(M.loft(s?nt:nt.filter((V,Y)=>Y%3===0||Y===nt.length-1),x,o,{power:.84,r:t?.94:.71,warp:(V,Y)=>(V.y+=3*St(3*Y)+1.5*dt(Y*5+V.y*.03),(.76+.24*Fi(V.y,389,457)-.32*Fi(V.y,725,832))*(1-.16*Fi(-St(Y),.3,.87)))}),s){let V=nt.slice(2,-2).map(([Y,,le])=>[0,Y,le+2,t?14:10]);M.sweep(V,t?A:1126219,l,.8,Oi,.38),t||M.sweep(V.map(([Y,le,xe])=>[Y,le,xe+4,2.5]),8166569,l,.6);for(let Y of[1,-1]){let le=Y*119,xe=t?137:147;M.sweep([[le+Y*25,463,xe-23,4],[le,507,xe+2,11],[le-Y*24,549,xe+7,5]],A,l,.81),n&&M.sweep([[le+Y*24,469,xe-17,1.6],[le,507,xe+12,2.4],[le-Y*24,549,xe+11,1.6]],I,l);let E=t?D:3681323;M.sweep([[Y*169,519,-73,14],[Y*185,545,42,17],[Y*161,611,113,20],[Y*142,719,138,20],[Y*144,788,116,21],[Y*149,823,31,22],[Y*139,821,-79,21],[Y*113,757,-150,18]],E,a,.66,Oi,.43),M.oval(Y*158,641,133,18,11,6,F,a,c,.39,is)}for(let Y of t?[486,593,697]:[524,624,716]){let le=t?Y===486?161:Y===593?147:155:165;t?(M.sweep([[-47,Y,le-2,6],[-12,Y,le+8,4],[29,Y,le+7,4],[42,Y,le,6]],D,l),M.sweep([[-31,Y,le+13,3],[-26,Y,le+15,9],[12,Y,le+15,6],[20,Y,le+15,2]],16041348,l,.45)):M.oval(0,Y,le+4,6,6,4,F,a,c,.42,is)}}let fe=t?1406324:12413235,ge=t?1460306:7617069;if(M.loft([[435,11,9,-180,.5],[440,118,61,-180,.7],[463,153,76,-180],[518,161,86,-180],[639,160,85,-180],[710,151,80,-178],[748,126,61,-170],[762,68,38,-166],[765,7,7,-165]],fe,o,{power:.53}),s){M.loft([[671,111,57,-193,.47],[678,141,77,-191],[708,151,81,-184],[742,138,71,-175],[759,102,56,-164],[767,15,15,-160]],ge,o,{power:.56}),M.sweep([[-53,748,-189,9],[-49,784,-183,10],[-30,795,-178,10],[29,795,-178,10],[49,784,-183,10],[53,748,-189,9]],D,l);for(let V of[1,-1]){let Y=V*105;M.sweep([[Y,623,-252,11],[Y,654,-261,13],[Y,707,-258,13],[Y,749,-219,13]],D,l,.72,Oi,.49),M.oval(Y,647,-265,14,12,5,F,a,c,.38,is),M.sweep([[V*138,499,-233,3],[V*143,543,-236,4],[V*142,640,-235,4],[V*131,669,-238,4]],S,l)}M.loft([[441,84,43,-177,.6],[449,138,73,-181],[482,158,85,-181],[491,157,85,-181,.86]],ge,o,{power:.55})}let Ce=582;if(M.oval(0,Ce,-264,83,83,8,16306571,o,c,.89),M.oval(0,Ce,-269,75,75,7,1586259,o,c,.95),M.oval(0,Ce+10,-275,34,34,5,16746291,a,c,.84),s){for(let Y=0;Y<7;Y++){let le=jn*(.08+.84*Y/6),xe=St(le),E=dt(le);M.sweep([[42*xe,Ce+10+42*E,-277,2.7],[54*xe,Ce+10+54*E,-277,1.7]],F,l)}for(let Y=0;Y<4;Y++){let le=[];for(let xe=0;xe<=a;xe++){let E=(xe/a*2-1)*(65-Y*Y*2.25);le.push([E,Ce-6-14*Y+3*dt(.115*E+Y),-282,4.9])}M.sweep(le,Y===0?Q:Y===2?6410700:2724511,l)}if(n)for(let Y=0;Y<42;Y++){let le=xe=>[79*dt(xe),Ce+79*St(xe),-268,1.35];M.sweep([le(Y*di/42),le((Y+.55)*di/42)],D,5)}let V=-111;M.sweep([[V,648,-266,2],[V-7,625,-273,3],[V,602,-278,3],[V+7,625,-273,3],[V,648,-266,2]],F,l);for(let Y of[1,-1])M.sweep([[V,606,-278,4],[V+15*Y,619,-277,4],[V+22*Y,608,-278,4],[V+16*Y,596,-278,4],[V,606,-278,4]],t?F:2606772,l);M.oval(V,588,-277,9,11,9,F,a,c,.36,is);for(let Y=0;Y<(n?23:7);Y++){let le=J()-.5;M.sweep([[V+9*le,581,-276,2.8],[V+16*le,566,-276,3],[V+31*le,513+J()*8,-274+J()*6,2]],Y%4?13773109:F,5,.8)}}for(let V of[0,1]){let Y=V?831:776;M.loft([[Y,140,135,0,.53],[Y+7,192,175,0,.88],[Y+24,207,190],[Y+55,208,193],[Y+77,190,174],[Y+84,159,133,0,.64],[Y+77,108,99,0,.5]],w,o,{k:ns,wales:104,warp:(le,xe)=>{le.y+=(V?1:-1)*(14*dt(xe)+7*dt(2*xe))+(V?13:10)*(1-St(xe))}})}let Te=p(m,-103,846,161),De=[[598,35,11,179,.78,-94],[605,39,13,179,1,-94],[627,40,13,185,1,-92],[643,41,13,184,1,-93],[685,42,14,178,1,-97],[753,41,14,177,.95,-103],[810,43,17,175,.79,-101],[842,38,14,157,.55,-103]];if(Te.loft(De,w,a,{k:ns,power:.49,wales:20,warp:V=>{V.y+=.15*(V.x+100)}}),s){for(let V of[619,633])Te.sweep([[-131,V-6,187,2.8],[-102,V,199,3],[-75,V+4,198,3],[-54,V+6,189,2.8]],S,l);for(let V=0;V<10;V++){let Y=-127+V*7.3,le=599+(Y+100)*.15;Te.sweep([[Y,le+5,179,3.5],[Y,le-11,180,3],[Y+J()*6,le-24-J()*6,182,2.2]],w,5,.91,El)}}Te.finish(),M.finish();for(let V of[1,-1]){let Y=V===1?"L":"R",le=qs(f,"arm"+Y,192*V,785,0),xe=qs(f,"leg"+Y,101*V,445,0);d.push(le),g.push(xe);let E=p(le),ee=p(xe),$=[[-283,41,43,36,.6,68*V],[-264,64,66,32,1,68*V],[-205,70,72,16,1,63*V],[-173,65,66,11,.8,60*V],[-151,76,76,7,1,58*V],[-104,79,80,0,1,49*V],[-76,75,76,0,.84,43*V],[-55,84,83,0,1,38*V],[-8,87,86,0,1,22*V],[23,77,78,0,.92,12*V],[46,50,59,0,.76,1*V],[55,6,6,0,.56]];E.loft(s?$:$.filter((G,ye)=>[0,1,4,8,10,11].includes(ye)),x,r(28,12,7),{r:t?.95:.74}),E.loft([[-310,48,48,45,.6,69*V],[-301,58,57,42,1,69*V],[-265,61,61,32,1,67*V],[-261,48,46,32,.6,67*V]],A,a,{k:ns,wales:32}),E.loft([[-422,8,6,66,.8,71*V],[-411,35,37,64,.95,71*V],[-383,50,59,64,1,72*V],[-345,53,62,57,1,71*V],[-304,44,46,44,.8,70*V],[-293,15,18,41,.55,68*V]],R,a,{k:ns,wales:32}),E.sweep([[66*V,-320,76,9],[46*V,-337,99,24],[40*V,-362,117,22],[42*V,-381,124,4]],R,a,.94,El),s&&(E.loft([[-321,46,51,49,.7,70*V],[-318,49,54,48,1,70*V],[-310,48,53,46,1,70*V]],w,a,{k:ns,wales:36}),E.oval(128*V,-376,47,5,17,17,w,a,c)),E.finish(),ee.loft([[-289,63,65,-3,.55],[-233,74,74,-5,.83],[-198,71,74,-4,1],[-166,75,76,1],[-114,76,79,6],[-81,78,82,2,.88],[-17,87,92,0,.65],[38,37,46,0,.52]],t?4664642:2308185,r(24,12,6));let j=V*8;if(ee.loft([[-445,.3,.4,37,.46,j],[-445,67,106,37,.46,j],[-441,87,129,37,.77,j],[-420,89,130,37,1,j],[-409,88,129,37,1,j],[-408,80,122,37,.61,j]],3482667,a,{power:.73}),ee.loft([[-413,83,123,37,.71,j],[-393,87,128,37,1,j],[-365,84,122,33,1,j],[-345,82,105,20,1,j],[-324,79,84,0],[-265,79,84,-4,.9],[-253,74,79,-4,.53]],t?D:9851433,a,{power:.83,r:.58}),ee.loft([[-275,77,83,-5,.71],[-267,85,89,-4],[-238,84,89,-5],[-230,73,78,-5,.71]],t?Q:13871739,a,{k:ns,wales:42}),s){for(let G=0;G<3;G++){let ye=-282-G*23,de=[80,85,109][G];if(ee.sweep([[-44,ye,de-10,3],[3,ye-6,de+7,4],[47,ye+1,de-7,3]],S,l),n)for(let he of[1,-1])ee.oval(46*he,ye,de-10,6,6,4,F,8,4,.41,is)}ee.sweep([[-18,-295,-86,5],[-15,-248,-98,6],[0,-228,-95,6],[15,-248,-98,6],[18,-295,-86,5]],D,l)}ee.finish()}return{body:f,head:u,arms:d,legs:g,eyes:y,scarf:m}}var wh="/v1/coast";var Dd=["\uC548\uB155\uD558\uC138\uC694!","\uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!","\uACE0\uB9C8\uC6CC\uC694! \uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!"],ss=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ys=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function Th(i=new Set){let e=crypto.getRandomValues(new Uint32Array(1))[0]%9e4;for(let t=0;t<9e4;t++){let n=1e4+(e+t)%9e4;if(!i.has(n))return n}throw Error("No free number")}var{PI:Bi,sin:an,cos:pi,abs:Nd,atan:Ud,tan:Fd,hypot:Pl,exp:Rl}=Math,{clamp:Cl,smoothstep:Zs}=Mt,Ah=new Map;function ev(i,e){let t=i*3+e;Ah.has(t)||Ah.set(t,Ld(i,e).body);let n=Ah.get(t).clone(),s=o=>n.getObjectByName(o),r=o=>[s(o+"L"),s(o+"R")];return{body:n,head:s("head"),eyes:r("eye"),arms:r("arm"),legs:r("leg"),scarf:s("scarf")}}function tv(i,e,t,n,s=-1,r=0,o=0){let a=s<0?0:Zs(r,0,.31)*(1-Zs(r,1.55,2.02)),l=a*(s===0||s===2),c=a*(s===1||s===2)*(.5-.5*pi(Bi*Math.min(2,r*1.21))),h=an(t)*(.55+.22*n)*n,f=an(e*2.74),u=Nd(an(t)),d=c*.38+n*.065;i.body.position.y=n*(.019-.032*u)+.002*f,i.body.position.z=-.43*an(d),i.body.rotation.set(d,0,.034*an(t)*n+.007*an(1.8*e),"ZXY"),i.head.rotation.set(-.02+.025*f+c*.47+.032*l,o+.067*an(1.14*e),.033*pi(1.61*e)-.09*l),i.scarf.rotation.set(-.09-.1*n-.045*an(5.3*e),.04*an(3.7*e),.052*an(4.1*e));let g=Math.max(.07,Math.min(1,Nd((e+1.3)%3.9-1.95)*10));for(let y=0;y<2;y++){let m=1-2*y,p=y?l:0;i.eyes[y].scale.y=g,i.legs[y].rotation.x=-m*h-d,i.arms[y].rotation.set((m*.82*h-.035)*(1-p)-.42*p-c*.28,.09*m,m*(.075+.022*f+p*(2.06+.36*an(r*13))))}}function nv(i,e){if(i>104&&(so.some(t=>vl(i,e,t)<1.98)||ro.some(([t,n,s])=>Pl(t-i,n-e)<s)))return .039;for(let t=1;t<ks.length;t++)if(vl(i,e,[...ks[t-1],...ks[t]])<3.65)return .031;return-.009}var Od=new gn(1,1).rotateX(-Bi/2);function iv(){let i=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let s=Pl((n-31.5)/32,(t-31.5)/32);i.set([18,11,25,Math.round(205*(1-Zs(s,.16,.98))**1.4)],4*(64*t+n))}let e=new Vt(i,64,64);return e.magFilter=xt,e.needsUpdate=!0,e}var sv=iv(),zd=new qn({map:sv,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3}),Bd=zd.clone();function Il(i,e,t){let n=new dn,s=new gt(Od,zd),r=new gt(Od,Bd),o=[];n.name="Winter walker",s.scale.set(1.04,1,.78),s.position.y=.026,i.add(n,r),n.add(s);let a,l,c=0,h=0,f=-1,u=0;function d(g){l!==g&&(a&&n.remove(a.body),l=g,a=o[g]??(o[g]=ev(e,g)),n.add(a.body))}return d(t),{root:n,style:e,detail:d,say(g,y){f=g,u=y},get action(){return f},get level(){return l},hide(){n.visible=r.visible=!1},remove(){i.remove(n,r)},draw(g,y,m,p,_,M,b,w=0,S=0){let x=p>0&&M<1?M/p:0;if(h+=(Math.min(1,x*.29)-h)*(1-Rl(-p*14)),c+=Math.min(.85,M)*4.7,_-u>2.02&&(f=-1),n.visible=!0,n.position.set(g,nv(g,y),y),n.rotation.y=Bi/2-m,tv(a,_+w,c,h,f,_-u,S),r.visible=b.y>.003,r.visible){let A=1.15/Math.max(.25,b.y),I=-b.x*A,R=-b.z*A;r.rotation.y=Math.atan2(I,R),r.position.set(g+I*.5,n.position.y+.023,y+R*.5),r.scale.set(.96,1,Pl(I,R)*1.52+.6),Bd.opacity=.61*Zs(b.y,.003,.19)}}}}function kd(i,e,t){let n=Array.from(document.querySelectorAll("[data-style]")),s=n.map((p,_)=>{let M=Il(i,_,2);return p.onpointerenter=p.onfocus=()=>{M.focus=!0},p.onpointerleave=p.onblur=()=>{M.focus=!1},M.turn=0,M}),r=e.p,o,a=r.yaw,l=!0,c=0,h=r.x,f=r.z,u=!0,d=document.querySelector("#view");d.onclick=()=>{o&&(l=!l,u=!0,d.querySelector("span").textContent=l?"\uD48D\uACBD":"3\uC778\uCE6D",d.setAttribute("aria-label",l?"\uD48D\uACBD \uBCF4\uAE30":"3\uC778\uCE6D\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30"))};function g(p){if(!o){for(let _ of s)_.remove();o=Il(i,p,2),e.enable(),document.body.classList.add("inside"),document.querySelector("#pick").hidden=!0}}function y(p,_,M,b){let w=p.aspect,S=Zs(1.2-w,0,.73),x=2*Fd(p.fov*Bi/360),A=3.82+S*1.32,I=.773-S*.065,R=1.85,D=Math.min(.155,w*.222),F=Ud((I-.5)*x)-Ud(R/A),N=D*x*(A*pi(F)-R*an(F)),z=t.yaw,Z=pi(z),ie=an(z),H=77.82,Q=t.z;p.position.set(H-A*Z,R,Q-A*ie),p.rotation.set(F,-Bi/2-z,0,"YXZ");for(let K=0;K<2;K++){let J=s[K],ce=2*K-1;J.turn+=(+!!J.focus-J.turn)*(1-Rl(-12*M)),J.draw(H-ce*N*ie,Q+ce*N*Z,z+Bi+ce*(.17+.06*pi(b*1.8+K)+J.turn*.2),M,b,0,_,1.3*K,ce*.06),n[K].style.left=`${50+ce*D/w*100}%`,n[K].style.top=`${100*I}%`}}function m(p,_,M,b){if(!o){y(p,_,M,b);return}let w=r.x-h,S=r.z-f,x=Pl(w,S);h=r.x,f=r.z,x>6e-4&&x<.85&&(a+=ss(Math.atan2(S,w)-a)*(1-Rl(-M*16)));let A=Cl(r.pitch-.185,-1.05,.23),I=pi(r.yaw),R=an(r.yaw),D=p.aspect*Fd(p.fov*Bi/360),F=Cl(1.55/D,4.43,6.3)*e.zoom,N=pi(A)*F,z=l?F*e.nav.sight(r.x,r.z,-N*I,-N*R):0;c=u?z:Math.min(z,c+(z-c)*(1-Rl(-M*12))),u=!1;let Z=Zs(c,1.08,2.68),ie=c*Z,H=l?A*Z+r.pitch*(1-Z):r.pitch,Q=1.62+Z*(Cl(.345*ie,.91,1.59)-1.62);p.position.set(r.x-ie*I*pi(H),Math.max(.39,Q-ie*an(H)),r.z-ie*R*pi(H)),p.rotation.set(H,-Bi/2-r.yaw,0,"YXZ"),ie>1.42?o.draw(r.x,r.z,a,M,b,x,_,0,Cl(ss(a-r.yaw),-.47,.47)*.72):o.hide()}return{enter:g,follow:m,toggle:d,get home(){return o},get heading(){return ss(a)},get third(){return l},get reach(){return c},get active(){return!!o}}}var ov="wss://new-year-village-2-square.banjjak-skdl3965.workers.dev",av=["127.0.0.1","localhost"].includes(location.hostname),uo=location.protocol==="file:"||new URLSearchParams(location.search).has("solo")?null:av?"ws://127.0.0.1:8787"+wh:location.origin==="https://arthong1.github.io"?ov+wh:null,$s=i=>document.getElementById(i),Js=new k;function Gd(i){let e=document.createElement("div"),t=document.createElement("b"),n=document.createElement("span");e.append(n,t),e.hidden=!0,i?t.textContent=i:e.className="self",$s("labels").append(e);let s=0,r=0,o=0;return{box:e,bubble:n,show(a,l){n.textContent=Dd[a],s=l+4200,r=0},draw(a,l,c,h,f){if(c>=s&&n.textContent&&(n.textContent="",r=0),!h||!i&&c>=s){e.hidden=!0;return}if(Js.set(l.x,1.62,l.z).project(a),Math.abs(Js.z)>=1||Math.abs(Js.x)>1||Math.abs(Js.y)>1){e.hidden=!0;return}r||(e.hidden=!1,r=e.offsetWidth*.5+5,o=e.offsetHeight+5);let u=Mt.clamp((1+Js.x)*innerWidth*.5,r,innerWidth-r),d=(1-Js.y)*innerHeight*.5,g=d;for(let _ of f)Math.abs(u-_.x)<r+_.half&&g>_.top&&g-o<_.bottom&&(g=_.top);let y=c<s?112:12;if(e.hidden=d-g>y||g-o<5||g>innerHeight-20,e.hidden)return;let m=g-o,p=f.length;for(;p&&f[p-1].top<m;)p--;f.splice(p,0,{x:u,half:r,top:m,bottom:g}),e.style.transform=`translate(${u.toFixed(1)}px,${g.toFixed(1)}px) translate(-50%,-100%)`}}}function Vd(i,e,t,n){let s=e.p,r=new Map,o=$s("online"),a=$s("name"),l=Gd(),c=$s("reply"),h=$s("wave"),f=$s("bow"),u,d,g="",y,m=!1,p,_,M,b=0,w=900,S,x,A=0,I=0,R=()=>performance.now();function D(){o.className=m?"live":"",o.textContent=m?`${y}\uAD11\uC7A5 \xB7 ${r.size+1}\uBA85`:uo?u?"\uC5F0\uACB0 \uC911":"\uD63C\uC790 \uAC77\uAE30 \xB7 \uC7AC\uC5F0\uACB0 \uC911":"\uD63C\uC790 \uAC77\uAE30",a.textContent=S||"\xB7\xB7\xB7\xB7\xB7"}function F(te){let Se=r.get(te);Se&&(x===te&&(c.hidden=!0),Se.actor.remove(),Se.badge.box.remove(),r.delete(te))}function N([te,Se,X,O,me]){te===S||r.has(te)||r.set(te,{id:te,style:Se,x:X,z:O,yaw:me,to:{x:X,z:O,yaw:me},actor:Il(i,Se,1),badge:Gd(te),visible:!0})}function z(te){u?.readyState===1&&u.send(JSON.stringify(te))}function Z(){let te=u;u=null,m=!1,te&&(te.onopen=te.onclose=te.onmessage=null,te.close());for(let Se of r.keys())F(Se);b=R()+w*(1+.28*Math.random()),w=Math.min(w*1.9,25e3),S??(S=Th()),D()}function ie(){if(!uo||u||d==null||document.hidden||!navigator.onLine)return;_=R();try{u=new WebSocket(uo)}catch{Z();return}D();let te;u.onopen=()=>{te={x:s.x,z:s.z,yaw:t.heading},z(["hi",d,s.x,s.z,te.yaw,g])},u.onclose=Z,u.onmessage=Se=>{let[X,O,me,Ie,Me]=JSON.parse(Se.data),ke=R();if(X==="s"){m=!0,S=O[0],g=Me,y=Ie,w=900,M=ke;let je=s.x-te.x,Ue=s.z-te.z;s.x=O[2],s.z=O[3],e.nav.move(s,je,Ue),p={x:O[2],z:O[3],yaw:O[4],at:ke,ping:ke},me.forEach(N),D()}else if(X==="p")M=ke;else if(X==="c")s.x=O,s.z=me,p.x=O,p.z=me;else if(X==="+")N(O),D();else if(X==="-")F(O),D();else if(r.has(O)){let je=r.get(O);X==="m"&&(je.to={x:me,z:Ie,yaw:Me}),X==="g"&&(je.actor.say(me,ke/1e3),je.badge.show(me,ke),me!==2&&(x=O,A=ke+7400,c.textContent=`${O}\uB2D8\uAED8 \uB2F5\uC778\uC0AC`,c.hidden=!1))}}}function H(te,Se=0){let X=R();d==null||X<I||te===2&&(c.hidden||X>=A)||(I=X+2050,t.home.say(te,X/1e3),l.show(te,X),m&&z(["g",te,Se]),te===2&&(c.hidden=!0))}h.onclick=()=>H(0),f.onclick=()=>H(1),c.onclick=()=>H(2,x),addEventListener("keydown",te=>{te.repeat||te.metaKey||te.ctrlKey||te.altKey||d==null||(te.code==="KeyG"&&H(0),te.code==="KeyH"&&H(1),te.code==="KeyV"&&t.toggle.click())});function Q(){u&&Z()}function K(){b=0,d!=null&&!u&&ie()}addEventListener("pagehide",Q),addEventListener("pageshow",K),addEventListener("offline",Q),addEventListener("online",K),document.addEventListener("visibilitychange",()=>document.hidden?Q():K());function J(te){d==null&&(d=te,t.enter(te),(!uo||!navigator.onLine)&&(S=Th()),D(),ie())}function ce(te,Se,X,O){if(d==null)return;uo&&(!u&&O>=b&&ie(),u&&O-(m?M:_)>(m?33e3:9200)&&Z(),m&&(O-p.at>=(r.size>=12?200:127)&&(Ys(s,p)>.004||Math.abs(ss(t.heading-p.yaw))>.016)&&(z(["m",s.x,s.z,t.heading]),Object.assign(p,{at:O,x:s.x,z:s.z,yaw:t.heading})),O-p.ping>14e3&&(p.ping=O,z(["p"]))));let me=O<I;me!==h.disabled&&(h.disabled=f.disabled=c.disabled=me),!c.hidden&&(O>=A||!r.has(x)||Ys(r.get(x),s)>13)&&(c.hidden=!0);let Ie=[],Me=te.position;l.draw(te,s,O,t.home.root.visible,Ie);let ke=Math.hypot(s.x-Me.x,s.z-Me.z),je=Math.cos(s.yaw),Ue=Math.sin(s.yaw),Ke=n?3:6,nt=[...r.values()].sort((L,fe)=>Ys(L,s)-Ys(fe,s));for(let L of nt){let fe=L.to.x-L.x,ge=L.to.z-L.z,Ce=1-Math.exp(-15*X),Te=Ce*Math.hypot(fe,ge);L.x+=fe*Ce,L.z+=ge*Ce,L.yaw+=Ce*ss(L.to.yaw-L.yaw);let De=Ys(L,Me),V=(L.x-s.x)*je+(L.z-s.z)*Ue,Y=(L.z-s.z)*je-(L.x-s.x)*Ue,le=V<.12&&V>-ke&&Math.abs(Y)<.56,xe=t.third&&!le&&De<=(n?52:90)&&De>.63;if(xe){let E=De<15&&Ke-- >0?!n&&De<5.5?2:1:0;L.actor.detail(E),L.actor.draw(L.x,L.z,L.yaw,X,O/1e3,Te,Se,L.id%29)}else L.actor.hide();xe&&De<19&&(O-L.checked>220||!L.checked)&&(L.visible=e.nav.sight(Me.x,Me.z,L.x-Me.x,L.z-Me.z)===1,L.checked=O),L.badge.draw(te,L,O,xe&&De<19&&L.visible,Ie)}}return{enter:J,tick:ce,others:r,get own(){return S},get ready(){return m},get room(){return y}}}var Ll=document.querySelector("canvas"),Dl=document.querySelector("main"),Hd=matchMedia("(pointer: coarse)").matches,yn=Hd||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4;function lv(){let i=new ml({canvas:Ll,antialias:!yn,powerPreference:"high-performance",alpha:!1});i.toneMapping=Xr;let e=new ri,t=new Gt(21,1,.08,2600),n=bd(i,e,yn),s=td(),r=_d(e,yn,n),o=Cd(e,r,yn),a=ad(e,s,yn,n);vd(e,s.block,n,yn);let l=Sd(e,n.sun,yn,n.clock,a.field,n.skyCycle),c=ld(Ll,s),h=c.p,f=document.querySelector("time"),u=document.querySelector("header span"),d,g=-1,y;function m(X){let O=Math.floor(X/1e3);O!==g&&(g=O,f.textContent=xh(X,!0),(!d||Sl(X)!==d.day)&&(d=vh(X),u.textContent=`\uC77C\uCD9C ${_h(d.rise)} \xB7 \uC77C\uBAB0 ${_h(d.set)}`))}let p=Date.now();m(p);let _=p>d.set?vh(p+En).rise:d.rise,M=p<=_+45*6e4?ed(bl(_).yaw):es,b=s.valid(M.x,M.z)?M:es;Object.assign(h,b);let w=kd(e,c,b),S=Vd(e,c,w,yn);for(let X of document.querySelectorAll("[data-style]"))X.onclick=()=>S.enter(Number(X.dataset.style));let x=Td(i,e,t,l.sea,yn),A=wd(i,e,l.sky,yn),I=0,R=0,D=0,F=1,N=!1,z=1,Z=0,ie=21,H=54,Q,K;function J(){let X=Z*Z*(3-2*Z),O=Q??(w.active?w.third?H:ie+(H-ie)*X:45+(H-54)*.55);O!==t.fov&&(t.fov=O,t.updateProjectionMatrix())}function ce(){let X=innerWidth,O=innerHeight;if(!X||!O)return;t.aspect=X/O;let me=Mt.smoothstep(1.2-X/O,0,.65);ie=21+15*me,H=54+10*me,J(),t.updateProjectionMatrix();let Ie=Math.min(yn?1.85:1.6,devicePixelRatio,Math.sqrt((yn?104e4:245e4)/(X*O)))*F;i.setSize(Math.round(X*Ie),Math.round(O*Ie),!1)}addEventListener("resize",ce),ce();let te=()=>{I=0};document.addEventListener("visibilitychange",te),addEventListener("pageshow",te),Ll.addEventListener("webglcontextlost",X=>{X.preventDefault(),N=!0,c.clear(),Dl.textContent="\uADF8\uB798\uD53D \uC5F0\uACB0\uC744 \uBCF5\uAD6C\uD558\uB294 \uC911\uC785\uB2C8\uB2E4."}),Ll.addEventListener("webglcontextrestored",()=>{x.reset(),ce(),z=R+1,N=!1,te(),Dl.textContent=""});function Se(X){if(N||document.hidden)return;let O=Date.now(),me=!I||Math.abs(O-y)>1500,Ie=I?Math.min(.1,(X-I)/1e3):0;I=X,y=O,m(O);let Me=K??O%24e5/1e3;c.advance(Ie),c.moved&&Z<1&&(Z=Math.min(1,Z+Ie/.88)),J(),n.update(O,Me,F,me),w.follow(t,n.sun,Ie,X/1e3),t.updateMatrixWorld(),S.tick(t,n.sun,Ie,X),l(Me,t,F),a(Me,t,F),o(Me),A(O,me),x(),i.render(e,t),R||(Dl.textContent="",document.body.classList.add("ready"),document.querySelector("small").textContent=Hd?"\uC67C\uCABD \uD328\uB4DC\uB85C \uC774\uB3D9 \xB7 \uD654\uBA74\uC744 \uBC00\uC5B4 \uB458\uB7EC\uBCF4\uAE30":"W A S D \uB610\uB294 \uBC29\uD5A5\uD0A4\uB85C \uAC77\uAE30\u3000\xB7\u3000\uB4DC\uB798\uADF8\uB85C \uB458\uB7EC\uBCF4\uAE30"),R===z&&i.compileAsync(e,t),R++,R>15&&(D+=Ie,(R-15)%75===0&&(D>(yn?2.32:1.52)&&F>.67?(F=Math.max(.65,F*.86),ce()):D<1.31&&F<1&&(F=Math.min(1,F+.025),ce()),D=0))}navigator.webdriver&&(window.__homi={p:h,nav:s,view:w,square:S,renderer:i,scene:e,camera:t,walker:c,sun:n.sun,get wallTime(){return y},get frames(){return R},get quality(){return F},review(X,O){Q=X,K=O,J()}}),i.setAnimationLoop(Se)}try{lv()}catch(i){console.error(i),Dl.textContent="3D \uC7A5\uBA74\uC744 \uC5F4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. WebGL 2\uC640 \uD558\uB4DC\uC6E8\uC5B4 \uAC00\uC18D\uC774 \uCF1C\uC9C4 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694."}
