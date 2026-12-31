(()=>{var ed=0,i0=1,td=2;var ws=1,nd=2,mr=3,ci=0,Ut=1,mn=2,As=0,gr=1,s0=2,r0=3,a0=4,id=5;var Es=100,sd=101,rd=102,ad=103,od=104,ld=200,cd=201,ud=202,hd=203,o0=204,l0=205,dd=206,fd=207,pd=208,md=209,gd=210,_d=211,xd=212,vd=213,yd=214,Bo=0,ko=1,zo=2,er=3,Go=4,Vo=5,Ho=6,Wo=7,ul=0,Md=1,Sd=2,ui=0,c0=1,u0=2,h0=3,d0=4,f0=5,p0=6,xa=7,Kc="attached",bd="detached",m0=300,Fi=301,Ji=302,va=303,ya=304,ti=1e3,Pn=1001,tr=1002,vt=1003,_r=1004;var Ma=1005;var Pt=1006,hl=1007;var Un=1008;var Mn=1009,g0=1010,_0=1011,xr=1012,dl=1013,Kn=1014,gn=1015,Zn=1016,fl=1017,pl=1018,Rs=1020,x0=35902,v0=35899,y0=1021,M0=1022,Fn=1023,ni=1026,hi=1027,ml=1028,gl=1029,$i=1030,_l=1031;var xl=1033,Sa=33776,ba=33777,Ta=33778,wa=33779,vl=35840,yl=35841,Ml=35842,Sl=35843,bl=36196,Tl=37492,wl=37496,Al=37488,El=37489,Aa=37490,Rl=37491,Cl=37808,Il=37809,Pl=37810,Ll=37811,Nl=37812,Dl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,kl=37818,zl=37819,Gl=37820,Vl=37821,Hl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Ea=36285,Kl=36286,Td=2200,Ra=2201,wd=2202,fs=2300,ps=2301,Fo=2302,Zc=2303,hs=2400,ds=2401,Yr=2402,Zl=2500,Ad=2501,S0=0,Ca=1,vr=2,Ed=3200;var Ia=0,Rd=1,Oi="",Bt="srgb",hn="srgb-linear",Kr="linear",dt="srgb";var Oo=7680;var Cd=519,Id=512,Pd=513,Ld=514,b0=515,Nd=516,Dd=517,T0=518,w0=519,A0=35044;var E0="300 es",Ln=2e3,nr=2001;function t1(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var n1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(n1.Float16Array=Float16Array);function i1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ud(){let s=ir("canvas");return s.style.display="block",s}var ch={},sr=null;function Zr(...s){let e="THREE."+s.shift();sr?sr("log",e,...s):console.log(e,...s)}function Fd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ue(...s){s=Fd(s);let e="THREE."+s.shift();if(sr)sr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ve(...s){s=Fd(s);let e="THREE."+s.shift();if(sr)sr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Nn(...s){let e=s.join(" ");e in ch||(ch[e]=!0,Ue(...s))}function Od(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bd={[Bo]:Bo,[zo]:Ho,[Go]:Go,[er]:Vo,[ko]:ko,[Ho]:zo,[Wo]:Wo,[Vo]:er},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uh=1234567,Xr=Math.PI/180,ms=180/Math.PI;function di(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[s&255]+nn[s>>8&255]+nn[s>>16&255]+nn[s>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function et(s,e,t){return Math.max(e,Math.min(t,s))}function R0(s,e){return(s%e+e)%e}function s1(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function r1(s,e,t){return s!==e?(t-s)/(e-s):0}function qr(s,e,t){return(1-t)*s+t*e}function a1(s,e,t,n){return qr(s,e,1-Math.exp(-t*n))}function o1(s,e=1){return e-Math.abs(R0(s,e*2)-e)}function l1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function c1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function u1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function h1(s,e){return s+Math.random()*(e-s)}function d1(s){return s*(.5-Math.random())}function f1(s){s!==void 0&&(uh=s);let e=uh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function p1(s){return s*Xr}function m1(s){return s*ms}function g1(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function _1(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Pa(s){return Math.pow(2,Math.floor(Math.log2(s)))}function x1(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*h,l*d,o*c);break;case"YZY":s.set(l*d,o*u,l*h,o*c);break;case"ZXZ":s.set(l*h,l*d,o*u,o*c);break;case"XZX":s.set(o*u,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*u,o*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function C0(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function I0(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var $l={DEG2RAD:Xr,RAD2DEG:ms,generateUUID:di,clamp:et,euclideanModulo:R0,mapLinear:s1,inverseLerp:r1,lerp:qr,damp:a1,pingpong:o1,smoothstep:l1,smootherstep:c1,randInt:u1,randFloat:h1,randFloatSpread:d1,seededRandom:f1,degToRad:p1,radToDeg:m1,isPowerOfTwo:g1,ceilPowerOfTwo:_1,floorPowerOfTwo:Pa,setQuaternionFromProperEuler:x1,normalize:I0,denormalize:C0},U0=class U0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};U0.prototype.isVector2=!0;var De=U0,kt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==f||u!==g){let _=l*d+c*f+u*g+h*x;_<0&&(d=-d,f=-f,g=-g,x=-x,_=-_);let p=1-o;if(_<.9995){let M=Math.acos(_),E=Math.sin(M);p=Math.sin(p*M)/E,o=Math.sin(o*M)/E,l=l*p+d*o,c=c*p+f*o,u=u*p+g*o,h=h*p+x*o}else{l=l*p+d*o,c=c*p+f*o,u=u*p+g*o,h=h*p+x*o;let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F0=class F0{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};F0.prototype.isVector3=!0;var O=F0,Mc=new O,hh=new kt,O0=class O0{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=i[0],_=i[3],p=i[6],M=i[1],E=i[4],T=i[7],w=i[2],S=i[5],m=i[8];return r[0]=a*x+o*M+l*w,r[3]=a*_+o*E+l*S,r[6]=a*p+o*T+l*m,r[1]=c*x+u*M+h*w,r[4]=c*_+u*E+h*S,r[7]=c*p+u*T+h*m,r[2]=d*x+f*M+g*w,r[5]=d*_+f*E+g*S,r[8]=d*p+f*T+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=t*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(i*c-u*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};O0.prototype.isMatrix3=!0;var Xe=O0,Sc=new Xe,dh=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v1(){let s={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(i.r=wi(i.r),i.g=wi(i.g),i.b=wi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Oi?Kr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[hn]:{primaries:e,whitePoint:n,transfer:Kr,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),s}var Qe=v1();function wi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Us,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Us===void 0&&(Us=ir("canvas")),Us.width=e.width,Us.height=e.height;let i=Us.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},y1=0,rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(bc(i[a].image)):r.push(bc(i[a]))}else r=bc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function bc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var M1=0,Tc=new O,Gt=class s extends qn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Pn,i=Pn,r=Pt,a=Un,o=Fn,l=Mn,c=s.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=di(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==m0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ti:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ti:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=m0;Gt.DEFAULT_ANISOTROPY=1;var B0=class B0{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],_=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-_)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+_)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,T=(f+1)/2,w=(p+1)/2,S=(u+d)/4,m=(h+x)/4,b=(g+_)/4;return E>T&&E>w?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=S/n,r=m/n):T>w?T<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(T),n=S/i,r=b/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=m/r,i=b/r),this.set(n,i,r,t),this}let M=Math.sqrt((_-g)*(_-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(_-g)/M,this.y=(h-x)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};B0.prototype.isVector4=!0;var st=B0,qo=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Gt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jr=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vt,this.minFilter=vt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vt,this.minFilter=vt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var cl=class cl{constructor(e,t,n,i,r,a,o,l,c,u,h,d,f,g,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,h,d,f,g,x,_)}set(e,t,n,i,r,a,o,l,c,u,h,d,f,g,x,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S1,e,b1)}lookAt(e,t,n){let i=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),ki.crossVectors(n,Tn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),ki.crossVectors(n,Tn)),ki.normalize(),no.crossVectors(Tn,ki),i[0]=ki.x,i[4]=no.x,i[8]=Tn.x,i[1]=ki.y,i[5]=no.y,i[9]=Tn.y,i[2]=ki.z,i[6]=no.z,i[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],_=n[10],p=n[14],M=n[3],E=n[7],T=n[11],w=n[15],S=i[0],m=i[4],b=i[8],L=i[12],R=i[1],P=i[5],N=i[9],C=i[13],z=i[2],G=i[6],U=i[10],B=i[14],K=i[3],X=i[7],$=i[11],oe=i[15];return r[0]=a*S+o*R+l*z+c*K,r[4]=a*m+o*P+l*G+c*X,r[8]=a*b+o*N+l*U+c*$,r[12]=a*L+o*C+l*B+c*oe,r[1]=u*S+h*R+d*z+f*K,r[5]=u*m+h*P+d*G+f*X,r[9]=u*b+h*N+d*U+f*$,r[13]=u*L+h*C+d*B+f*oe,r[2]=g*S+x*R+_*z+p*K,r[6]=g*m+x*P+_*G+p*X,r[10]=g*b+x*N+_*U+p*$,r[14]=g*L+x*C+_*B+p*oe,r[3]=M*S+E*R+T*z+w*K,r[7]=M*m+E*P+T*G+w*X,r[11]=M*b+E*N+T*U+w*$,r[15]=M*L+E*C+T*B+w*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],_=e[11],p=e[15],M=l*f-c*d,E=o*f-c*h,T=o*d-l*h,w=a*f-c*u,S=a*d-l*u,m=a*h-o*u;return t*(x*M-_*E+p*T)-n*(g*M-_*w+p*S)+i*(g*E-x*w+p*m)-r*(g*T-x*S+_*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],_=e[14],p=e[15],M=t*o-n*a,E=t*l-i*a,T=t*c-r*a,w=n*l-i*o,S=n*c-r*o,m=i*c-r*l,b=u*x-h*g,L=u*_-d*g,R=u*p-f*g,P=h*_-d*x,N=h*p-f*x,C=d*p-f*_,z=M*C-E*N+T*P+w*R-S*L+m*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/z;return e[0]=(o*C-l*N+c*P)*G,e[1]=(i*N-n*C-r*P)*G,e[2]=(x*m-_*S+p*w)*G,e[3]=(d*S-h*m-f*w)*G,e[4]=(l*R-a*C-c*L)*G,e[5]=(t*C-i*R+r*L)*G,e[6]=(_*T-g*m-p*E)*G,e[7]=(u*m-d*T+f*E)*G,e[8]=(a*N-o*R+c*b)*G,e[9]=(n*R-t*N-r*b)*G,e[10]=(g*S-x*T+p*M)*G,e[11]=(h*T-u*S-f*M)*G,e[12]=(o*L-a*P-l*b)*G,e[13]=(t*P-n*L+i*b)*G,e[14]=(x*E-g*w-_*M)*G,e[15]=(u*w-h*E+d*M)*G,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,x=a*u,_=a*h,p=o*h,M=l*c,E=l*u,T=l*h,w=n.x,S=n.y,m=n.z;return i[0]=(1-(x+p))*w,i[1]=(f+T)*w,i[2]=(g-E)*w,i[3]=0,i[4]=(f-T)*S,i[5]=(1-(d+p))*S,i[6]=(_+M)*S,i[7]=0,i[8]=(g+E)*m,i[9]=(_-M)*m,i[10]=(1-(d+x))*m,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fs.set(i[0],i[1],i[2]).length(),o=Fs.set(i[4],i[5],i[6]).length(),l=Fs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,u=1/o,h=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=h,Gn.elements[9]*=h,Gn.elements[10]*=h,t.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Ln,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Ln)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===nr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Ln,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Ln)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===nr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};cl.prototype.isMatrix4=!0;var Ke=cl,Fs=new O,Gn=new Ke,S1=new O(0,0,0),b1=new O(1,1,1),ki=new O,no=new O,Tn=new O,ph=new Ke,mh=new kt,ii=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mh.setFromEuler(this),this.setFromQuaternion(mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T1=0,gh=new O,Os=new kt,vi=new Ke,io=new O,Lr=new O,w1=new O,A1=new kt,_h=new O(1,0,0),xh=new O(0,1,0),vh=new O(0,0,1),yh={type:"added"},E1={type:"removed"},Bs={type:"childadded",child:null},wc={type:"childremoved",child:null},Ac=!0,Ec=!0,bt=class s extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new O,t=new ii,n=new kt,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Xe}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Ac,this.matrixWorldAutoUpdate=Ec,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(_h,e)}rotateY(e){return this.rotateOnAxis(xh,e)}rotateZ(e){return this.rotateOnAxis(vh,e)}translateOnAxis(e,t){return gh.copy(e).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_h,e)}translateY(e){return this.translateOnAxis(xh,e)}translateZ(e){return this.translateOnAxis(vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?io.copy(e):io.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Lr,io,this.up):vi.lookAt(io,Lr,this.up),this.quaternion.setFromRotationMatrix(vi),i&&(vi.extractRotation(i.matrixWorld),Os.setFromRotationMatrix(vi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(E1),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,w1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,A1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec=e}};bt.DEFAULT_UP=new O(0,1,0);var ht=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},R1={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let _=t.getJointPose(x,n),p=this._getHandJoint(c,x);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(R1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},as={h:0,s:0,l:0};function Rc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Qe.workingColorSpace){if(e=R0(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Rc(a,r,e+1/3),this.g=Rc(a,r,e),this.b=Rc(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,i),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=kd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return Qe.workingToColorSpace(sn.copy(this),e),Math.round(et(sn.r*255,0,255))*65536+Math.round(et(sn.g*255,0,255))*256+Math.round(et(sn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(sn.copy(this),t);let n=sn.r,i=sn.g,r=sn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Bt){Qe.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,i=sn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(as),Vn.s===0&&(Vn.h=as.h),as.s===0&&(as.h=Vn.h);let n=qr(Vn.h,as.h,t),i=qr(Vn.s,as.s,t),r=qr(Vn.l,as.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new we;we.NAMES=kd;var jr=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},si=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new O,yi=new O,Cc=new O,Mi=new O,ks=new O,zs=new O,Mh=new O,Ic=new O,Pc=new O,Lc=new O,Nc=new st,Dc=new st,Uc=new st,or=class s{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hn.subVectors(e,t),i.cross(Hn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Hn.subVectors(i,t),yi.subVectors(n,t),Cc.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(yi),l=Hn.dot(Cc),c=yi.dot(yi),u=yi.dot(Cc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Nc.setScalar(0),Dc.setScalar(0),Uc.setScalar(0),Nc.fromBufferAttribute(e,t),Dc.fromBufferAttribute(e,n),Uc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Nc,r.x),a.addScaledVector(Dc,r.y),a.addScaledVector(Uc,r.z),a}static isFrontFacing(e,t,n,i){return Hn.subVectors(n,t),yi.subVectors(e,t),Hn.cross(yi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Hn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;ks.subVectors(i,n),zs.subVectors(r,n),Ic.subVectors(e,n);let l=ks.dot(Ic),c=zs.dot(Ic);if(l<=0&&c<=0)return t.copy(n);Pc.subVectors(e,i);let u=ks.dot(Pc),h=zs.dot(Pc);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ks,a);Lc.subVectors(e,r);let f=ks.dot(Lc),g=zs.dot(Lc);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(zs,o);let _=u*g-f*h;if(_<=0&&h-u>=0&&f-g>=0)return Mh.subVectors(r,i),o=(h-u)/(h-u+(f-g)),t.copy(i).addScaledVector(Mh,o);let p=1/(_+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(ks,a).addScaledVector(zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},En=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),so.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(e.matrixWorld),this.union(so)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Nr),ro.subVectors(this.max,Nr),Gs.subVectors(e.a,Nr),Vs.subVectors(e.b,Nr),Hs.subVectors(e.c,Nr),!Fc(C1,Gs,Vs,Hs,ro)))return!1;zi.subVectors(Vs,Gs),Gi.subVectors(Hs,Vs),os.subVectors(Gs,Hs);let t=[0,-zi.z,zi.y,0,-Gi.z,Gi.y,0,-os.z,os.y,zi.z,0,-zi.x,Gi.z,0,-Gi.x,os.z,0,-os.x,-zi.y,zi.x,0,-Gi.y,Gi.x,0,-os.y,os.x,0];return Fc(t,Gs,Vs,Hs,ro)?(ao.crossVectors(zi,Gi),t=[ao.x,ao.y,ao.z],Fc(t,Gs,Vs,Hs,ro)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new O,new O,new O,new O,new O,new O,new O,new O],Wn=new O,so=new En,Gs=new O,Vs=new O,Hs=new O,zi=new O,Gi=new O,os=new O,Nr=new O,ro=new O,ao=new O,ls=new O,C1=[1,0,0,0,1,0,0,0,1];function Fc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ls.fromArray(s,r);let o=i.x*Math.abs(ls.x)+i.y*Math.abs(ls.y)+i.z*Math.abs(ls.z),l=e.dot(ls),c=t.dot(ls),u=n.dot(ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Nt=new O,oo=new De,I1=0,zt=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=A0,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?Jl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):C0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):I0(e,this.array)}};var lr=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var cr=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},P1=new En,Dr=new O,Oc=new O,vn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):P1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Dr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Oc)),this.expandByPoint(Dr.copy(e.center).sub(Oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},L1=0,In=new Ke,Bc=new bt,Ws=new O,wn=new En,Ur=new En,jn=new O,lo=new O,co=new O,yt=class s extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(t1(e)?cr:lr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Bc.lookAt(e),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(lo.addVectors(this.boundingBox.min,wn.min),co.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(lo),this.boundingBox.expandByPoint(co)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(lo.addVectors(wn.min,Ur.min),co.addVectors(wn.max,Ur.max),wn.expandByPoint(lo),wn.expandByPoint(co)):(wn.expandByPoint(Ur.min),wn.expandByPoint(Ur.max))}wn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)jn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(jn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)jn.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(e,c),jn.add(Ws)),i=Math.max(i,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new O,l[L]=new O;let u=new O,h=new O,d=new O,f=new De,g=new De,x=new De,_=new O,p=new O;function M(L,R,P){c[L]=c[R]=c[P]=1,u.fromBufferAttribute(n,L),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,P),h.sub(u),d.sub(u),g.sub(f),x.sub(f);let N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(N),p.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(N),o[L].add(_),o[R].add(_),o[P].add(_),l[L].add(p),l[R].add(p),l[P].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,R=E.length;L<R;++L){let P=E[L],N=P.start,C=P.count;for(let z=N,G=Math.min(e.count,N+C);z<G;z+=3)M(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let T=new O,w=new O,S=new O,m=new O;function b(L){S.fromBufferAttribute(i,L),m.copy(S);let R=o[L];T.copy(R),T.sub(S.multiplyScalar(S.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(m.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(m,T).normalize()),w.crossVectors(m,R);let N=w.dot(l[L])<0?-1:1;a.setXYZW(L,T.x,T.y,T.z,N)}for(let L=0,R=n.count;L<R;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),_=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,_),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jn.fromBufferAttribute(e,t),jn.normalize(),e.setXYZ(t,jn.x,jn.y,jn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,_=l.length;x<_;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new zt(d,u,h)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},gs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=A0,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=di()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var un=new O,Wi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Jl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):C0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):I0(e,this.data.array)}},kc=new O,N1=new O,D1=new Xe,Xn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=kc.subVectors(n,t).cross(N1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(kc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||D1.getNormalMatrix(e),i=this.coplanarPoint(kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},U1=0,$t=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=di(),this.name="",this.type="Material",this.blending=gr,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=o0,this.blendDst=l0,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ur=class extends $t{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xs,Fr=new O,qs=new O,Ys=new O,Ks=new De,Or=new De,zd=new Ke,uo=new O,Br=new O,ho=new O,bh=new De,zc=new De,Th=new De,Qr=class extends bt{constructor(e=new ur){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gs(t,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new Wi(n,3,0,!1)),Xs.setAttribute("uv",new Wi(n,2,3,!1))}this.geometry=Xs,this.material=e,this.center=new De(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),zd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;fo(uo.set(-.5,-.5,0),Ys,a,qs,i,r),fo(Br.set(.5,-.5,0),Ys,a,qs,i,r),fo(ho.set(.5,.5,0),Ys,a,qs,i,r),bh.set(0,0),zc.set(1,0),Th.set(1,1);let o=e.ray.intersectTriangle(uo,Br,ho,!1,Fr);if(o===null&&(fo(Br.set(-.5,.5,0),Ys,a,qs,i,r),zc.set(0,1),o=e.ray.intersectTriangle(uo,ho,Br,!1,Fr),o===null))return;let l=e.ray.origin.distanceTo(Fr);l<e.near||l>e.far||t.push({distance:l,point:Fr.clone(),uv:or.getInterpolation(Fr,uo,Br,ho,bh,zc,Th,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function fo(s,e,t,n,i,r){Ks.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Or.x=r*Ks.x-i*Ks.y,Or.y=i*Ks.x+r*Ks.y):Or.copy(Ks),s.copy(e),s.x+=Or.x,s.y+=Or.y,s.applyMatrix4(zd)}var bi=new O,Gc=new O,po=new O,mo=new O,_s=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Gc.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),mo.copy(this.origin).sub(Gc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(po),o=mo.dot(this.direction),l=-mo.dot(po),c=mo.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Gc).addScaledVector(po,d),f}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),i=bi.dot(bi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,_=t.z-a.z,p=n.x-a.x,M=n.y-a.y,E=n.z-a.z,T=Math.abs(l),w=Math.abs(c),S=Math.abs(u),m,b,L,R,P,N,C,z,G,U,B,K;if(T>=w&&T>=S?(L=l,N=h,G=g,K=p,l>=0?(m=c,b=u,R=d,P=f,C=x,z=_,U=M,B=E):(m=u,b=c,R=f,P=d,C=_,z=x,U=E,B=M)):w>=S?(L=c,N=d,G=x,K=M,c>=0?(m=u,b=l,R=f,P=h,C=_,z=g,U=E,B=p):(m=l,b=u,R=h,P=f,C=g,z=_,U=p,B=E)):(L=u,N=f,G=_,K=E,u>=0?(m=l,b=c,R=h,P=d,C=g,z=x,U=p,B=M):(m=c,b=l,R=d,P=h,C=x,z=g,U=M,B=p)),L===0)return null;let X=m/L,$=b/L,oe=1/L,me=R-X*N,Re=P-$*N,k=C-X*G,j=z-$*G,le=U-X*K,de=B-$*K,te=le*j-de*k,ee=me*de-Re*le,ge=k*Re-j*me;if(i){if(te<0||ee<0||ge<0)return null}else if((te<0||ee<0||ge<0)&&(te>0||ee>0||ge>0))return null;let re=te+ee+ge;if(re===0)return null;let Oe=oe*(te*N+ee*G+ge*K);return(re>0?Oe<0:Oe>0)?null:this.at(Oe/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class extends $t{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wh=new Ke,cs=new _s,go=new vn,Ah=new O,_o=new O,xo=new O,vo=new O,Eh=new O,Rh=new O,Ch=new O,yo=new De,Mo=new De,So=new De,Vc=new st,bo=new st,Ih=new O,To=new O,qe=class extends bt{constructor(e=new yt,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){bo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Vc.fromBufferAttribute(a[c],t),o?bo.addScaledVector(Vc,h):bo.addScaledVector(Vc.sub(n),h))}n.add(bo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(go.containsPoint(cs.origin)===!1&&(cs.intersectSphere(go,Ah)===null||cs.origin.distanceToSquared(Ah)>(e.far-e.near)**2))&&(wh.copy(r).invert(),cs.copy(e.ray).applyMatrix4(wh),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let _=d[g],p=a[_.materialIndex],M=Math.max(_.start,f.start),E=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let T=M,w=E;T<w;T+=3){let S=o.getX(T),m=o.getX(T+1),b=o.getX(T+2);i=wo(this,p,e,n,c,u,h,S,m,b),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let _=g,p=x;_<p;_+=3){let M=o.getX(_),E=o.getX(_+1),T=o.getX(_+2);i=wo(this,a,e,n,c,u,h,M,E,T),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let _=d[g],p=a[_.materialIndex],M=Math.max(_.start,f.start),E=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let T=M,w=E;T<w;T+=3){let S=T,m=T+1,b=T+2;i=wo(this,p,e,n,c,u,h,S,m,b),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let _=g,p=x;_<p;_+=3){let M=_,E=_+1,T=_+2;i=wo(this,a,e,n,c,u,h,M,E,T),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}}};function F1(s,e,t,n,i,r,a,o){let l;if(e.side===Ut?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===ci,o),l===null)return null;To.copy(o),To.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(To);return c<t.near||c>t.far?null:{distance:c,point:To.clone(),object:s}}function wo(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,_o),s.getVertexAttribute("position",l,xo),s.getVertexAttribute("position",c,vo);let u=F1(s,e,t,n,_o,xo,vo,Ih);if(u){let h=new O;or.getBarycoord(Ih,_o,xo,vo,h),i&&(s.getVertexAttribute("uv",o,yo),s.getVertexAttribute("uv",l,Mo),s.getVertexAttribute("uv",c,So),u.uv=new De().addScaledVector(yo,h.x).addScaledVector(Mo,h.y).addScaledVector(So,h.z)),r&&(s.getVertexAttribute("uv1",o,yo),s.getVertexAttribute("uv1",l,Mo),s.getVertexAttribute("uv1",c,So),u.uv1=new De().addScaledVector(yo,h.x).addScaledVector(Mo,h.y).addScaledVector(So,h.z)),a&&(s.getVertexAttribute("normal",o,Eh),s.getVertexAttribute("normal",l,Rh),s.getVertexAttribute("normal",c,Ch),u.normal=new O().addScaledVector(Eh,h.x).addScaledVector(Rh,h.y).addScaledVector(Ch,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};or.getNormal(_o,xo,vo,d.normal),u.face=d,u.barycoord=h}return u}var kr=new st,Ph=new st,Lh=new st,Nh=new st,zr=new st,Ao=new O,Hc=new vn,Dh=new Ke,Wc=new _s,ea=class extends qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kc,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ao),this.boundingBox.expandByPoint(Ao)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ao),this.boundingSphere.expandByPoint(Ao)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hc.copy(this.boundingSphere),Hc.applyMatrix4(i),e.ray.intersectsSphere(Hc)!==!1&&(Dh.copy(i).invert(),Wc.copy(e.ray).applyMatrix4(Dh),!(this.boundingBox!==null&&Wc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(zr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,zr),n.x=zr.x,n.y=zr.y,n.z=zr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ph.fromBufferAttribute(i.attributes.skinIndex,e),Lh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(kr.copy(t),t.set(0,0,0,0)):(kr.set(t.x,t.y,t.z,1),t.set(0,0,0)),kr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Lh.getComponent(r);if(a!==0){let o=Ph.getComponent(r);Nh.copy(kr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Nh,a)}}return t.isVector4&&(t.w=kr.w),t.applyMatrix4(this.bindMatrixInverse)}},hr=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xi=class extends Gt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=vt,u=vt,h,d){super(null,a,o,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uh=new Ke,O1=new Ke,ta=class s{constructor(e=[],t=[]){this.uuid=di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:O1;Uh.multiplyMatrices(o,t[r]),Uh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xi(t,e,e,Fn,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ue("Skeleton: No bone found with UUID:",r),a=new hr),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ai=class extends zt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new Ke,Fh=new Ke,Eo=[],Oh=new En,B1=new Ke,Gr=new qe,Vr=new vn,Ei=class extends qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,B1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Oh.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Oh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Vr.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),e.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Zs),Fh.multiplyMatrices(n,Zs),Gr.matrixWorld=Fh,Gr.raycast(e,Eo);for(let a=0,o=Eo.length;a<o;a++){let l=Eo[a];l.instanceId=r,l.object=this,t.push(l)}Eo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xi(new Float32Array(i*this.count),i,this.count,ml,gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},us=new vn,k1=new De(.5,.5),Ro=new O,qi=class{constructor(e=new Xn,t=new Xn,n=new Xn,i=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],_=r[10],p=r[11],M=r[12],E=r[13],T=r[14],w=r[15];if(i[0].setComponents(c-a,f-u,p-g,w-M).normalize(),i[1].setComponents(c+a,f+u,p+g,w+M).normalize(),i[2].setComponents(c+o,f+h,p+x,w+E).normalize(),i[3].setComponents(c-o,f-h,p-x,w-E).normalize(),n)i[4].setComponents(l,d,_,T).normalize(),i[5].setComponents(c-l,f-d,p-_,w-T).normalize();else if(i[4].setComponents(c-l,f-d,p-_,w-T).normalize(),t===Ln)i[5].setComponents(c+l,f+d,p+_,w+T).normalize();else if(t===nr)i[5].setComponents(l,d,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=k1.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ro.x=i.normal.x>0?e.max.x:e.min.x,Ro.y=i.normal.y>0?e.max.y:e.min.y,Ro.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bh=new Ke,Ko=class s{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Bh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new qi),n[i].setFromProjectionMatrix(Bh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new qi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Yi=class extends $t{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zo=new O,Jo=new O,kh=new Ke,Hr=new _s,Co=new vn,Xc=new O,zh=new O,Ri=class extends bt{constructor(e=new yt,t=new Yi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Zo.fromBufferAttribute(t,i-1),Jo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Zo.distanceTo(Jo);e.setAttribute("lineDistance",new ot(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(i),Co.radius+=r,e.ray.intersectsSphere(Co)===!1)return;kh.copy(i).invert(),Hr.copy(e.ray).applyMatrix4(kh);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,_=g-1;x<_;x+=c){let p=u.getX(x),M=u.getX(x+1),E=Io(this,e,Hr,l,p,M,x);E&&t.push(E)}if(this.isLineLoop){let x=u.getX(g-1),_=u.getX(f),p=Io(this,e,Hr,l,x,_,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,_=g-1;x<_;x+=c){let p=Io(this,e,Hr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Io(this,e,Hr,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Io(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Zo.fromBufferAttribute(o,i),Jo.fromBufferAttribute(o,r),t.distanceSqToSegment(Zo,Jo,Xc,zh)>n)return;Xc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Xc);if(!(c<e.near||c>e.far))return{distance:c,point:zh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Gh=new O,Vh=new O,na=class extends Ri{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Gh.fromBufferAttribute(t,i),Vh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Gh.distanceTo(Vh);e.setAttribute("lineDistance",new ot(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ia=class extends Ri{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ki=class extends $t{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hh=new Ke,Jc=new _s,Po=new vn,Lo=new O,xs=class extends bt{constructor(e=new yt,t=new Ki){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(i),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;Hh.copy(i).invert(),Jc.copy(e.ray).applyMatrix4(Hh);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let _=c.getX(g);Lo.fromBufferAttribute(h,_),Wh(Lo,_,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,x=f;g<x;g++)Lo.fromBufferAttribute(h,g),Wh(Lo,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wh(s,e,t,n,i,r,a){let o=Jc.distanceSqToPoint(s);if(o<t){let l=new O;Jc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var sa=class extends Gt{constructor(e=[],t=Fi,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vs=class extends Gt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends Gt{constructor(e,t,n=Kn,i,r,a,o=vt,l=vt,c,u=ni,h=1){if(u!==ni&&u!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ra=class extends Ci{constructor(e,t=Kn,n=Fi,i,r,a=vt,o=vt,l,c=ni){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},aa=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dn=class s extends yt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function g(x,_,p,M,E,T,w,S,m,b,L){let R=T/m,P=w/b,N=T/2,C=w/2,z=S/2,G=m+1,U=b+1,B=0,K=0,X=new O;for(let $=0;$<U;$++){let oe=$*P-C;for(let me=0;me<G;me++){let Re=me*R-N;X[x]=Re*M,X[_]=oe*E,X[p]=z,c.push(X.x,X.y,X.z),X[x]=0,X[_]=0,X[p]=S>0?1:-1,u.push(X.x,X.y,X.z),h.push(me/m),h.push(1-$/b),B+=1}}for(let $=0;$<b;$++)for(let oe=0;oe<m;oe++){let me=d+oe+G*$,Re=d+oe+G*($+1),k=d+(oe+1)+G*($+1),j=d+(oe+1)+G*$;l.push(me,Re,j),l.push(Re,k,j),K+=6}o.addGroup(f,K,L),f+=K,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var oa=class s extends yt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new O,u=new De;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yn=class s extends yt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],_=n/2,p=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function M(){let T=new O,w=new O,S=0,m=(t-e)/n;for(let b=0;b<=r;b++){let L=[],R=b/r,P=R*(t-e)+e;for(let N=0;N<=i;N++){let C=N/i,z=C*l+o,G=Math.sin(z),U=Math.cos(z);w.x=P*G,w.y=-R*n+_,w.z=P*U,h.push(w.x,w.y,w.z),T.set(G,m,U).normalize(),d.push(T.x,T.y,T.z),f.push(C,1-R),L.push(g++)}x.push(L)}for(let b=0;b<i;b++)for(let L=0;L<r;L++){let R=x[L][b],P=x[L+1][b],N=x[L+1][b+1],C=x[L][b+1];(e>0||L!==0)&&(u.push(R,P,C),S+=3),(t>0||L!==r-1)&&(u.push(P,N,C),S+=3)}c.addGroup(p,S,0),p+=S}function E(T){let w=g,S=new De,m=new O,b=0,L=T===!0?e:t,R=T===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,_*R,0),d.push(0,R,0),f.push(.5,.5),g++;let P=g;for(let N=0;N<=i;N++){let z=N/i*l+o,G=Math.cos(z),U=Math.sin(z);m.x=L*U,m.y=_*R,m.z=L*G,h.push(m.x,m.y,m.z),d.push(0,R,0),S.x=G*.5+.5,S.y=U*.5*R+.5,f.push(S.x,S.y),g++}for(let N=0;N<i;N++){let C=w+N,z=P+N;T===!0?u.push(z,z+1,C):u.push(z+1,z,C),b+=3}c.addGroup(p,b,T===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},la=class s extends Yn{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ca=class s extends yt{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=et(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new O,d=new De,f=new O,g=new O,x=new O,_=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:_=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-_,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:_=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-_,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let M=0;M<=t;M++){let E=n+M*u*i,T=Math.sin(E),w=Math.cos(E);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*T,h.y=e[S].y,h.z=e[S].x*w,a.push(h.x,h.y,h.z),d.x=M/t,d.y=S/(e.length-1),o.push(d.x,d.y);let m=l[3*S+0]*T,b=l[3*S+1],L=l[3*S+0]*w;c.push(m,b,L)}}for(let M=0;M<t;M++)for(let E=0;E<e.length-1;E++){let T=E+M*e.length,w=T,S=T+e.length,m=T+e.length+1,b=T+1;r.push(w,S,b),r.push(m,b,S)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var fn=class s extends yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],x=[],_=[];for(let p=0;p<u;p++){let M=p*d-a;for(let E=0;E<c;E++){let T=E*h-r;g.push(T,-M,0),x.push(0,0,1),_.push(E/o),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let E=M+c*p,T=M+c*(p+1),w=M+1+c*(p+1),S=M+1+c*p;f.push(E,T,S),f.push(T,w,S)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ri=class s extends yt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new O,d=new O,f=[],g=[],x=[],_=[];for(let p=0;p<=n;p++){let M=[],E=p/n,T=a+E*o,w=e*Math.cos(T),S=Math.sqrt(e*e-w*w),m=0;p===0&&a===0?m=.5/t:p===n&&l===Math.PI&&(m=-.5/t);for(let b=0;b<=t;b++){let L=b/t,R=i+L*r;h.x=-S*Math.cos(R),h.y=w,h.z=S*Math.sin(R),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),_.push(L+m,1-E),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let E=u[p][M+1],T=u[p][M],w=u[p+1][M],S=u[p+1][M+1];(p!==0||a>0)&&f.push(E,T,S),(p!==n-1||l<Math.PI)&&f.push(T,w,S)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ys=class extends $t{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new we(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Cs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Xh(i))i.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Xh(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function rn(s){let e={};for(let t=0;t<s.length;t++){let n=Cs(s[t]);for(let i in n)e[i]=n[i]}return e}function Xh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function z1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function P0(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Gd={clone:Cs,merge:rn},G1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends $t{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G1,this.fragmentShader=V1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=z1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new we().setHex(i.value);break;case"v2":this.uniforms[n].value=new De().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new st().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$o=class extends Dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zt=class extends $t{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends Zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ii=class extends $t{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jo=class extends $t{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends $t{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Wr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function H1(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function qh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function W1(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var ai=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},el=class extends ai{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hs,endingEnd:hs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ds:r=e,o=2*t-n;break;case Yr:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ds:a=e,l=2*n-t;break;case Yr:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,_=x*g,p=-d*_+2*d*x-d*g,M=(1+d)*_+(-1.5-2*d)*x+(-.5+d)*g+1,E=(-1-f)*_+(1.5+f)*x+.5*g,T=f*_-f*x;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+M*a[c+w]+E*a[l+w]+T*a[h+w];return r}},ua=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},tl=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},nl=class extends ai{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(i-t),x=1-g;for(let _=0;_!==o;++_)r[_]=a[c+_]*x+a[l+_]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let x=a[c+g],_=a[l+g],p=f*d+g*2,M=h[p],E=h[p+1],T=e*d+g*2,w=u[T],S=u[T+1],m=q1(n,t,M,w,i);r[g]=Vd(m,x,E,S,_)}return r}};function Vd(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function X1(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function q1(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Vd(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=X1(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hi(t,this.TimeBufferType),this.values=Hi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hi(e.times,Array),values:Hi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Wr(e.settings)&&(n.settings={inTangents:Hi(e.settings.inTangents,Array),outTangents:Hi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fs:t=this.InterpolantFactoryMethodDiscrete;break;case ps:t=this.InterpolantFactoryMethodLinear;break;case Fo:t=this.InterpolantFactoryMethodSmooth;break;case Zc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return ps;case this.InterpolantFactoryMethodSmooth:return Fo;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Wr(this.settings)&&(Yh(this.settings.inTangents,e),Yh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Wr(this.settings)&&(Kh(this.settings.inTangents,e),Kh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&i1(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Wr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Yh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Kh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=ps;var Pi=class extends yn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=fs;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}};ha.prototype.ValueTypeName="color";var Li=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}};Li.prototype.ValueTypeName="number";var il=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)kt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ni=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}};Ni.prototype.ValueTypeName="quaternion";Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends yn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=fs;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}};Zi.prototype.ValueTypeName="vector";var Ms=class{constructor(e="",t=-1,n=[],i=Zl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(K1(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(yn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=H1(l);l=qh(l,1,u),c=qh(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Li(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Y1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Li;case"vector":case"vector2":case"vector3":case"vector4":return Zi;case"color":return ha;case"quaternion":return Ni;case"bool":case"boolean":return Pi;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function K1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Y1(s.type);if(s.times===void 0){let n=[],i=[];W1(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Wr(s.settings)&&(t.settings={inTangents:Hi(s.settings.inTangents,Float32Array),outTangents:Hi(s.settings.outTangents,Float32Array)}),t}var ei={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Zh(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Zh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Zh(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var sl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hd=new sl,oi=class{constructor(e){this.manager=e!==void 0?e:Hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti={},$c=class extends Error{constructor(e,t){super(e),this.response=t}},dr=class extends oi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ei.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:i});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ti[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,_=new ReadableStream({start(p){M();function M(){h.read().then(({done:E,value:T})=>{if(E)p.close();else{x+=T.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let S=0,m=u.length;S<m;S++){let b=u[S];b.onProgress&&b.onProgress(w)}p.enqueue(T),M()}},E=>{p.error(E)})}}});return new Response(_)}else throw new $c(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ei.add(`file:${e}`,c);let u=Ti[e];delete Ti[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Ti[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ti[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Js=new WeakMap,rl=class extends oi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ei.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Js.get(a);h===void 0&&(h=[],Js.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=ir("img");function l(){u(),t&&t(this);let h=Js.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Js.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),ei.remove(`image:${e}`);let d=Js.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}Js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ei.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var da=class extends oi{constructor(e){super(e)}load(e,t,n,i){let r=new Gt,a=new rl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ss=class extends bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bs=class extends Ss{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},qc=new Ke,Jh=new O,$h=new O,fr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jh),$h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($h),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(qc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===nr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},No=new O,Do=new kt,Qn=new O,fa=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(No,Do,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Do,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(No,Do,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Do,Qn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Vi=new O,jh=new De,Qh=new De,It=class extends fa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,jh,Qh),t.subVectors(Qh,jh)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jc=class extends fr{constructor(){super(new It(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ms*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},pa=class extends Ss{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qc=class extends fr{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0}},ma=class extends Ss{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends fa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},e0=class extends fr{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},li=class extends Ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new e0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ui=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Yc=new WeakMap,ga=class extends oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ei.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Yc.has(a)===!0?(i&&i(Yc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ei.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Yc.set(l,c),ei.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ei.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $s=-90,js=1,pr=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new It($s,js,e,t);i.layers=this.layers,this.add(i);let r=new It($s,js,e,t);r.layers=this.layers,this.add(r);let a=new It($s,js,e,t);a.layers=this.layers,this.add(a);let o=new It($s,js,e,t);o.layers=this.layers,this.add(o);let l=new It($s,js,e,t);l.layers=this.layers,this.add(l);let c=new It($s,js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},al=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ol=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){kt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;kt.multiplyQuaternionsFlat(e,a,e,t,e,n),kt.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},L0="\\[\\]\\.:\\/",Z1=new RegExp("["+L0+"]","g"),N0="[^"+L0+"]",J1="[^"+L0.replace("\\.","")+"]",$1=/((?:WC+[\/:])*)/.source.replace("WC",N0),j1=/(WCOD+)?/.source.replace("WCOD",J1),Q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",N0),ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",N0),tp=new RegExp("^"+$1+j1+Q1+ep+"$"),np=["material","materials","bones","map"],Uo=["__proto__","constructor","prototype"],t0=class{constructor(e,t,n){let i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Z1,"")}static parseTrackName(e){let t=tp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);np.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uo.includes(n)||Uo.includes(t.objectIndex)||Uo.includes(i)||Uo.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=t0;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ll=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:hs,endingEnd:hs};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Ra,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Ad:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case Zl:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===wd;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Td){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=ds,i.endingEnd=ds):(e?i.endingStart=this.zeroSlopeAtStart?ds:hs:i.endingStart=Yr,t?i.endingEnd=this.zeroSlopeAtEnd?ds:hs:i.endingEnd=Yr),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},ip=new Float32Array(1),_a=class extends qn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let h=0;h!==r;++h){let d=i[h],f=d.name,g=u.get(f);if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;g=new ol(pt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,d=(e._localRoot||this._root).uuid;h.delete(d),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(t);a===void 0&&(a=new Map,i.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ua(new Float32Array(2),new Float32Array(2),1,ip),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Ms.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Zl),l!==void 0){let h=l.actionByRoot.get(r);if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new ll(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Ms.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var k0=class k0{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};k0.prototype.isMatrix2=!0;var n0=k0;function D0(s,e,t,n){let i=sp(n);switch(t){case y0:return s*e;case ml:return s*e/i.components*i.byteLength;case gl:return s*e/i.components*i.byteLength;case $i:return s*e*2/i.components*i.byteLength;case _l:return s*e*2/i.components*i.byteLength;case M0:return s*e*3/i.components*i.byteLength;case Fn:return s*e*4/i.components*i.byteLength;case xl:return s*e*4/i.components*i.byteLength;case Sa:case ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ta:case wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yl:case Sl:return Math.max(s,16)*Math.max(e,8)/4;case vl:case Ml:return Math.max(s,8)*Math.max(e,8)/2;case bl:case Tl:case Al:case El:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wl:case Aa:case Rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Wl:case Xl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ql:case Yl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ea:case Kl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sp(s){switch(s){case Mn:case g0:return{byteLength:1,components:1};case xr:case _0:case Zn:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case Kn:case dl:case gn:return{byteLength:4,components:1};case x0:case v0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function df(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ap(s){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=s.HALF_FLOAT;else if(u instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=s.SHORT;else if(u instanceof Uint32Array)g=s.UNSIGNED_INT;else if(u instanceof Int32Array)g=s.INT;else if(u instanceof Int8Array)g=s.BYTE;else if(u instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(s.bindBuffer(u,l),d.length===0)s.bufferSubData(u,0,h);else{d.sort(i);let f=0;for(let g=1;g<d.length;g++){let x=d[f],_=d[g];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,d[f]=_)}d.length=f+1;for(let g=0,x=d.length;g<x;g++){let _=d[g];s.bufferSubData(u,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lp=`#ifdef USE_ALPHAHASH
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
#endif`,cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mp=`#ifdef USE_BATCHING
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
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Mp=`#ifdef USE_BUMPMAP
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ip=`#define PI 3.141592653589793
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
} // validated`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yp=`#ifdef USE_GRADIENTMAP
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
}`,Kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jp=`#ifdef USE_ANISOTROPY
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
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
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
#endif`,sm=`uniform sampler2D dfgLUT;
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
}`,rm=`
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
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
#endif`,Im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e2=`#ifdef USE_TRANSMISSION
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
#endif`,t2=`#ifdef USE_TRANSMISSION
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
#endif`,n2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o2=`uniform sampler2D t2D;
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
}`,l2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c2=`uniform float backgroundBlurriness;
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
}`,u2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d2=`#include <common>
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
}`,f2=`#if DEPTH_PACKING == 3200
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
}`,p2=`#define DISTANCE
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
}`,m2=`#define DISTANCE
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
}`,g2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x2=`uniform float scale;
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
}`,v2=`uniform vec3 diffuse;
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
}`,y2=`#include <common>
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
}`,M2=`uniform vec3 diffuse;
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
}`,S2=`#define LAMBERT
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
}`,b2=`#define LAMBERT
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
}`,T2=`#define MATCAP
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
}`,w2=`#define MATCAP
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
}`,A2=`#define NORMAL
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
}`,E2=`#define NORMAL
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
}`,R2=`#define PHONG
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
}`,C2=`#define PHONG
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
}`,I2=`#define STANDARD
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
}`,P2=`#define STANDARD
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
}`,L2=`#define TOON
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
}`,N2=`#define TOON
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
}`,D2=`uniform float size;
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
}`,U2=`uniform vec3 diffuse;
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
}`,F2=`#include <common>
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
}`,O2=`uniform vec3 color;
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
}`,B2=`uniform float rotation;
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
}`,k2=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:op,alphahash_pars_fragment:lp,alphamap_fragment:cp,alphamap_pars_fragment:up,alphatest_fragment:hp,alphatest_pars_fragment:dp,aomap_fragment:fp,aomap_pars_fragment:pp,batching_pars_vertex:mp,batching_vertex:gp,begin_vertex:_p,beginnormal_vertex:xp,bsdfs:vp,iridescence_fragment:yp,bumpmap_pars_fragment:Mp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:bp,clipping_planes_pars_vertex:Tp,clipping_planes_vertex:wp,color_fragment:Ap,color_pars_fragment:Ep,color_pars_vertex:Rp,color_vertex:Cp,common:Ip,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Lp,displacementmap_vertex:Np,emissivemap_fragment:Dp,emissivemap_pars_fragment:Up,colorspace_fragment:Fp,colorspace_pars_fragment:Op,envmap_fragment:Bp,envmap_common_pars_fragment:kp,envmap_pars_fragment:zp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:jp,envmap_vertex:Vp,fog_vertex:Hp,fog_pars_vertex:Wp,fog_fragment:Xp,fog_pars_fragment:qp,gradientmap_pars_fragment:Yp,lightmap_pars_fragment:Kp,lights_lambert_fragment:Zp,lights_lambert_pars_fragment:Jp,lights_pars_begin:$p,lights_toon_fragment:Qp,lights_toon_pars_fragment:em,lights_phong_fragment:tm,lights_phong_pars_fragment:nm,lights_physical_fragment:im,lights_physical_pars_fragment:sm,lights_fragment_begin:rm,lights_fragment_maps:am,lights_fragment_end:om,lightprobes_pars_fragment:lm,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:um,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:dm,map_fragment:fm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:xm,morphinstance_vertex:vm,morphcolor_vertex:ym,morphnormal_vertex:Mm,morphtarget_pars_vertex:Sm,morphtarget_vertex:bm,normal_fragment_begin:Tm,normal_fragment_maps:wm,normal_pars_fragment:Am,normal_pars_vertex:Em,normal_vertex:Rm,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Im,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Nm,opaque_fragment:Dm,packing:Um,premultiplied_alpha_fragment:Fm,project_vertex:Om,dithering_fragment:Bm,dithering_pars_fragment:km,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Vm,shadowmap_pars_vertex:Hm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:qm,skinning_pars_vertex:Ym,skinning_vertex:Km,skinnormal_vertex:Zm,specularmap_fragment:Jm,specularmap_pars_fragment:$m,tonemapping_fragment:jm,tonemapping_pars_fragment:Qm,transmission_fragment:e2,transmission_pars_fragment:t2,uv_pars_fragment:n2,uv_pars_vertex:i2,uv_vertex:s2,worldpos_vertex:r2,background_vert:a2,background_frag:o2,backgroundCube_vert:l2,backgroundCube_frag:c2,cube_vert:u2,cube_frag:h2,depth_vert:d2,depth_frag:f2,distance_vert:p2,distance_frag:m2,equirect_vert:g2,equirect_frag:_2,linedashed_vert:x2,linedashed_frag:v2,meshbasic_vert:y2,meshbasic_frag:M2,meshlambert_vert:S2,meshlambert_frag:b2,meshmatcap_vert:T2,meshmatcap_frag:w2,meshnormal_vert:A2,meshnormal_frag:E2,meshphong_vert:R2,meshphong_frag:C2,meshphysical_vert:I2,meshphysical_frag:P2,meshtoon_vert:L2,meshtoon_frag:N2,points_vert:D2,points_frag:U2,shadow_vert:F2,shadow_frag:O2,sprite_vert:B2,sprite_frag:k2},Da=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new sa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new dn(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:As});r.uniforms.tEquirect.value=t;let a=new qe(i,r),o=t.minFilter;return t.minFilter===Un&&(t.minFilter=Pt),new pr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},ec=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pr(1,10,null),this._boxMesh=new qe(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Fi||e.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tc(s,e,t){return new Da(s,{minFilter:Un,generateMipmaps:e,type:Zn,colorSpace:hn,depthBuffer:t})}function Mr(s,e,t){return new Dn({name:s,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Ut,blending:As,depthTest:!1,depthWrite:!1})}function Wd(s){return Mr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xd(s){return Mr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var z2=256,qd=256,G2=512,V0=class{constructor(e){this._cubeMapGenerator=new ec(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Pa(6/r),16),z2),o=Math.min(2*a,qd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tc(a,!1,!1),n.texture.minFilter=Pt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=V2());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Fi||e.mapping===Ji?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Pa(i),qd),G2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function V2(){return Mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},pi={basic:{uniforms:rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:rn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:rn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new we(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:rn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:rn([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:rn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:rn([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:rn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:rn([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:rn([Se.common,Se.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:rn([Se.lights,Se.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};pi.physical={uniforms:rn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var jl={r:0,b:0,g:0},H2=new Ke,ff=new Xe;ff.set(-1,0,0,0,1,0,0,0,1);function W2(s,e,t,n,i,r){let a=new we(0),o=i===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,g=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let m=S.mapping;(m===Fi||m===Ji||m===va||m===ya)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=_(w):S=e.get(S)}return S}function _(w){let S=w.background,m=f.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(w,m));let b=w.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==b){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new V0(s)),m.renderTarget=g.fromTexture(S,b,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function p(w){let S=!1,m=x(w);m===null?E(a,o):m&&m.isColor&&(E(m,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(w,S){let m=x(S);m&&m.isCubeTexture?(c===void 0&&(c=new qe(new dn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Cs(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(H2.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ff),c.material.toneMapped=Qe.getTransfer(m.colorSpace)!==dt,(u!==m||h!==m.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new qe(new fn(2,2),new Dn({name:"BackgroundMaterial",uniforms:Cs(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(m.colorSpace)!==dt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,S){w.getRGB(jl,P0(s)),t.buffers.color.setClear(jl.r,jl.g,jl.b,S,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,E(a,o)},render:p,addToRenderList:M,dispose:T}}function X2(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(P,N,C,z,G){let U=!1,B=h(P,z,C,N);r!==B&&(r=B,c(r.object)),U=f(P,z,C,G),U&&g(P,z,C,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,T(P,N,C,z),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function u(P){return s.deleteVertexArray(P)}function h(P,N,C,z){let G=z.wireframe===!0,U=n[N.id];U===void 0&&(U={},n[N.id]=U);let B=P.isInstancedMesh===!0?P.id:0,K=U[B];K===void 0&&(K={},U[B]=K);let X=K[C.id];X===void 0&&(X={},K[C.id]=X);let $=X[G];return $===void 0&&($=d(l()),X[G]=$),$}function d(P){let N=[],C=[],z=[];for(let G=0;G<t;G++)N[G]=0,C[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:C,attributeDivisors:z,object:P,attributes:{},index:null}}function f(P,N,C,z){let G=r.attributes,U=N.attributes,B=0,K=C.getAttributes();for(let X in K)if(K[X].location>=0){let oe=G[X],me=U[X];if(me===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(me=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(me=P.instanceColor)),oe===void 0||oe.attribute!==me||me&&oe.data!==me.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function g(P,N,C,z){let G={},U=N.attributes,B=0,K=C.getAttributes();for(let X in K)if(K[X].location>=0){let oe=U[X];oe===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(oe=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(oe=P.instanceColor));let me={};me.attribute=oe,oe&&oe.data&&(me.data=oe.data),G[X]=me,B++}r.attributes=G,r.attributesNum=B,r.index=z}function x(){let P=r.newAttributes;for(let N=0,C=P.length;N<C;N++)P[N]=0}function _(P){p(P,0)}function p(P,N){let C=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;C[P]=1,z[P]===0&&(s.enableVertexAttribArray(P),z[P]=1),G[P]!==N&&(s.vertexAttribDivisor(P,N),G[P]=N)}function M(){let P=r.newAttributes,N=r.enabledAttributes;for(let C=0,z=N.length;C<z;C++)N[C]!==P[C]&&(s.disableVertexAttribArray(C),N[C]=0)}function E(P,N,C,z,G,U,B){B===!0?s.vertexAttribIPointer(P,N,C,G,U):s.vertexAttribPointer(P,N,C,z,G,U)}function T(P,N,C,z){x();let G=z.attributes,U=C.getAttributes(),B=N.defaultAttributeValues;for(let K in U){let X=U[K];if(X.location>=0){let $=G[K];if($===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let oe=$.normalized,me=$.itemSize,Re=e.get($);if(Re===void 0)continue;let k=Re.buffer,j=Re.type,le=Re.bytesPerElement,de=j===s.INT||j===s.UNSIGNED_INT||$.gpuType===dl;if($.isInterleavedBufferAttribute){let te=$.data,ee=te.isInterleavedBuffer===!0?te.stride:te.itemSize,ge=$.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let re=0;re<X.locationSize;re++)p(X.location+re,te.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let re=0;re<X.locationSize;re++)_(X.location+re);s.bindBuffer(s.ARRAY_BUFFER,k);for(let re=0;re<X.locationSize;re++)E(X.location+re,me/X.locationSize,j,oe,ee*le,(ge+me/X.locationSize*re)*le,de)}else{if($.isInstancedBufferAttribute){for(let te=0;te<X.locationSize;te++)p(X.location+te,$.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let te=0;te<X.locationSize;te++)_(X.location+te);s.bindBuffer(s.ARRAY_BUFFER,k);for(let te=0;te<X.locationSize;te++)E(X.location+te,me/X.locationSize,j,oe,me*le,me/X.locationSize*te*le,de)}}else if(B!==void 0){let oe=B[K];if(oe!==void 0)switch(oe.length){case 2:s.vertexAttrib2fv(X.location,oe);break;case 3:s.vertexAttrib3fv(X.location,oe);break;case 4:s.vertexAttrib4fv(X.location,oe);break;default:s.vertexAttrib1fv(X.location,oe)}}}}M()}function w(){L();for(let P in n){let N=n[P];for(let C in N){let z=N[C];for(let G in z){let U=z[G];for(let B in U)u(U[B].object),delete U[B];delete z[G]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let C in N){let z=N[C];for(let G in z){let U=z[G];for(let B in U)u(U[B].object),delete U[B];delete z[G]}}delete n[P.id]}function m(P){for(let N in n){let C=n[N];for(let z in C){let G=C[z];if(G[P.id]===void 0)continue;let U=G[P.id];for(let B in U)u(U[B].object),delete U[B];delete G[P.id]}}}function b(P){for(let N in n){let C=n[N],z=P.isInstancedMesh===!0?P.id:0,G=C[z];if(G!==void 0){for(let U in G){let B=G[U];for(let K in B)u(B[K].object),delete B[K];delete G[U]}delete C[z],Object.keys(C).length===0&&delete n[N]}}}function L(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:_,disableUnusedAttributes:M}}function q2(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Y2(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(m){return!(m!==Fn&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let b=m===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Mn&&m!==gn&&!b&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ue("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:T,maxSamples:w,samples:S}}function K2(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Xn,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,_=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!_)r?u(null):c();else{let M=r?0:n,E=M*4,T=p.clippingState||null;l.value=T,T=u(g,d,E,f);for(let w=0;w!==E;++w)T[w]=t[w];p.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,_=null;if(x!==0){if(_=l.value,g!==!0||_===null){let p=f+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(_===null||_.length<p)&&(_=new Float32Array(p));for(let E=0,T=f;E!==x;++E,T+=4)a.copy(h[E]).applyMatrix4(M,o),a.normal.toArray(_,T),_[T+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}var Yd=256,Z2=3,J2=20,pf=256,mf=16,$2=3,j2=new O,Q2=new we,ji=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ec(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=j2}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Q2));let _=new pr(n,i,u);return _.position.copy(o),_.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yd,Pa(e))}_fromTexture(e,t){e.mapping===Fi||e.mapping===Ji?this._setSize(e.image.length===0?Yd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tc(e,!1,!1),n=Math.log2(e)-Z2;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=eg(),this._integrationMaterial=tg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/mf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-$2)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(pf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ng());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function eg(){return Mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pf}u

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
	`)}function tg(){return Mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mf}},`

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
	`)}function ng(){return Mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J2}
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
	`)}function ig(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===va||f===ya)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new Da(g.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===va||f===ya,x=f===Fi||f===Ji;if(g||x){let _=t.get(d),p=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new ji(s)),_=g?n.fromEquirectangular(d,_):n.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{let M=d.image;return g&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new ji(s)),_=g?n.fromEquirectangular(d):n.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",u),_.texture):null}}}return d}function o(d,f){return f===va?d.mapping=Fi:f===ya&&(d.mapping=Ji),d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function sg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Nn("WebGLRenderer: "+n+" extension not supported."),i}}}function rg(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let _ in x)e.update(x[_],s.ARRAY_BUFFER)}function h(g){let x=g.index,_=g.attributes.position,p=0;if(_===void 0)return;let M=x!==null?x.count:_.count-1,E=_.count>=65535?cr:lr,T=new E(Math.ceil(M/3)*6,1),w=T.array;if(x!==null){let m=x.array;p=x.version;for(let b=0,L=0;b<M;b+=3){let R=m[b+0],P=m[b+1],N=m[b+2];w[L++]=R,w[L++]=P,w[L++]=P,w[L++]=N,w[L++]=N,w[L++]=R}}else{p=_.version;for(let m=0,b=0;m<M;m+=3){let L=m+0,R=m+1,P=m+2;w[b++]=L,w[b++]=R,w[b++]=R,w[b++]=P,w[b++]=P,w[b++]=L}}T.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,T)}function d(g){let x=r.get(g);if(x){let _=g.index;_!==null&&x.version<_.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in i){let x=i[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function ag(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){s.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let _=0;_<f;_++)x+=d[_];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function og(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function lg(s,e,t){let n=new WeakMap,i=new st;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let L=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let T=o.attributes.position.count*E,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let S=new Float32Array(T*w*4*h),m=new Jr(S,T,w,h);m.type=gn,m.needsUpdate=!0;let b=E*4;for(let R=0;R<h;R++){let P=_[R],N=p[R],C=M[R],z=T*w*4*R;for(let G=0;G<P.count;G++){let U=G*b;f===!0&&(i.fromBufferAttribute(P,G),S[z+U+0]=i.x,S[z+U+1]=i.y,S[z+U+2]=i.z,S[z+U+3]=0),g===!0&&(i.fromBufferAttribute(N,G),S[z+U+4]=i.x,S[z+U+5]=i.y,S[z+U+6]=i.z,S[z+U+7]=0),x===!0&&(i.fromBufferAttribute(C,G),S[z+U+8]=i.x,S[z+U+9]=i.y,S[z+U+10]=i.z,S[z+U+11]=C.itemSize===4?i.w:1)}}d={count:h,texture:m,size:new De(T,w)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function cg(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var ug={[c0]:"LINEAR_TONE_MAPPING",[u0]:"REINHARD_TONE_MAPPING",[h0]:"CINEON_TONE_MAPPING",[d0]:"ACES_FILMIC_TONE_MAPPING",[p0]:"AGX_TONE_MAPPING",[xa]:"NEUTRAL_TONE_MAPPING",[f0]:"CUSTOM_TONE_MAPPING"};function hg(s,e,t,n,i,r){let a=new An(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new yt;u.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ot([0,2,0,0,2,0],2));let h=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qe(u,h),f=new Ts(-1,1,1,-1,0,1),g=null,x=null,_=!1,p,M=null,E=[],T=!1,w=performance.now();this.setSize=function(S,m){a.setSize(S,m),o!==null&&o.setSize(S,m),l!==null&&l.setSize(S,m);for(let b=0;b<E.length;b++){let L=E[b];L.setSize&&L.setSize(S,m)}},this.setEffects=function(S){E=S,T=E.length>0&&E[0].isRenderPass===!0;let m=a.width,b=a.height;E.length>0&&o===null&&(o=new An(m,b,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new An(m,b,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let L=i===!0&&E.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Ci(m,b),r===!0&&(c.format=hi,c.type=Rs)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<E.length;R++){let P=E[R];P.setSize&&P.setSize(m,b),L&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,m){if(_||S.toneMapping===ui&&E.length===0)return!1;if(M=m,m!==null){let b=m.width,L=m.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return T===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=ui,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=p,_=!0;let m=performance.now(),b=(m-w)/1e3;w=m;let L=a,R=o;for(let P=0;P<E.length;P++){let N=E[P];N.enabled!==!1&&(N.render(S,R,L,b),N.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,h.defines={},Qe.getTransfer(g)===dt&&(h.defines.SRGB_TRANSFER="");let P=ug[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(M),S.render(d,f),M=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var gf=new Gt,_f=new Ci(1,1),xf=new ra(1),vf=new Jr,yf=new Yo,Mf=new sa,Kd=[],Zd=[],Jd=new Float32Array(16),$d=new Float32Array(9),jd=new Float32Array(4);function Sr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Kd[i];if(r===void 0&&(r=new Float32Array(i),Kd[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Vt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ht(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ic(s,e){let t=Zd[e];t===void 0&&(t=new Int32Array(e),Zd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function dg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function fg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2fv(this.addr,e),Ht(t,e)}}function pg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;s.uniform3fv(this.addr,e),Ht(t,e)}}function mg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4fv(this.addr,e),Ht(t,e)}}function gg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;jd.set(n),s.uniformMatrix2fv(this.addr,!1,jd),Ht(t,n)}}function _g(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;$d.set(n),s.uniformMatrix3fv(this.addr,!1,$d),Ht(t,n)}}function xg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Jd.set(n),s.uniformMatrix4fv(this.addr,!1,Jd),Ht(t,n)}}function vg(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function yg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2iv(this.addr,e),Ht(t,e)}}function Mg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3iv(this.addr,e),Ht(t,e)}}function Sg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4iv(this.addr,e),Ht(t,e)}}function bg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Tg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2uiv(this.addr,e),Ht(t,e)}}function wg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3uiv(this.addr,e),Ht(t,e)}}function Ag(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4uiv(this.addr,e),Ht(t,e)}}function sc(s){return s.version===0&&(s.compareFunction=w0,s.needsUpdate=!0),s}function Eg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=sc(_f):r=gf,t.setTexture2D(e||r,i)}function Rg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||yf,i)}function Cg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=sc(xf):r=Mf,t.setTextureCube(e||r,i)}function Ig(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||vf,i)}function Pg(s){switch(s){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return _g;case 35676:return xg;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return bg;case 36294:return Tg;case 36295:return wg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Lg(s,e){s.uniform1fv(this.addr,e)}function Ng(s,e){let t=Sr(e,this.size,2);s.uniform2fv(this.addr,t)}function Dg(s,e){let t=Sr(e,this.size,3);s.uniform3fv(this.addr,t)}function Ug(s,e){let t=Sr(e,this.size,4);s.uniform4fv(this.addr,t)}function Fg(s,e){let t=Sr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Og(s,e){let t=Sr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Bg(s,e){let t=Sr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function kg(s,e){s.uniform1iv(this.addr,e)}function zg(s,e){s.uniform2iv(this.addr,e)}function Gg(s,e){s.uniform3iv(this.addr,e)}function Vg(s,e){s.uniform4iv(this.addr,e)}function Hg(s,e){s.uniform1uiv(this.addr,e)}function Wg(s,e){s.uniform2uiv(this.addr,e)}function Xg(s,e){s.uniform3uiv(this.addr,e)}function qg(s,e){s.uniform4uiv(this.addr,e)}function Yg(s,e,t){let n=this.cache,i=e.length,r=ic(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=sc(_f):a=gf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Kg(s,e,t){let n=this.cache,i=e.length,r=ic(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||yf,r[a])}function Zg(s,e,t){let n=this.cache,i=e.length,r=ic(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=sc(xf):a=Mf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Jg(s,e,t){let n=this.cache,i=e.length,r=ic(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||vf,r[a])}function $g(s){switch(s){case 5126:return Lg;case 35664:return Ng;case 35665:return Dg;case 35666:return Ug;case 35674:return Fg;case 35675:return Og;case 35676:return Bg;case 5124:case 35670:return kg;case 35667:case 35671:return zg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Hg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}var H0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pg(t.type)}},W0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$g(t.type)}},X0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},z0=/(\w+)(\])?(\[|\.)?/g;function Qd(s,e){s.seq.push(e),s.map[e.id]=e}function jg(s,e,t){let n=s.name,i=n.length;for(z0.lastIndex=0;;){let r=z0.exec(n),a=z0.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Qd(t,c===void 0?new H0(o,s,e):new W0(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new X0(o),Qd(t,h)),t=h}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);jg(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function ef(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Qg=37297,e_=0;function t_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var tf=new Xe;function n_(s){Qe._getMatrix(tf,Qe.workingColorSpace,s);let e=`mat3( ${tf.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(s)){case Kr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function nf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+t_(s.getShaderSource(e),o)}else return r}function i_(s,e){let t=n_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s_={[c0]:"Linear",[u0]:"Reinhard",[h0]:"Cineon",[d0]:"ACESFilmic",[p0]:"AgX",[xa]:"Neutral",[f0]:"Custom"};function r_(s,e){let t=s_[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ql=new O;function a_(){Qe.getLuminanceCoefficients(Ql);let s=Ql.x.toFixed(4),e=Ql.y.toFixed(4),t=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function l_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function c_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Na(s){return s!==""}function sf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function q0(s){return s.replace(u_,h_)}function h_(s,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return q0(t)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function af(s){return s.replace(d_,f_)}function f_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function of(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var p_={[ws]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function m_(s){return p_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g_={[Ji]:"ENVMAP_MODE_REFRACTION"};function __(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":g_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x_={[ul]:"ENVMAP_BLENDING_MULTIPLY",[Md]:"ENVMAP_BLENDING_MIX",[Sd]:"ENVMAP_BLENDING_ADD"};function v_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":x_[s.combine]||"ENVMAP_BLENDING_NONE"}function y_(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=m_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=__(t),h=v_(t),d=o_(t),f=l_(r),g=i.createProgram(),x,_,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Na).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Na).join(`
`),_.length>0&&(_+=`
`)):(x=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),_=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?je.tonemapping_pars_fragment:"",t.toneMapping!==ui?r_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,i_("linearToOutputTexel",t.outputColorSpace),a_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),a=q0(a),a=sf(a,t),a=rf(a,t),o=q0(o),o=sf(o,t),o=rf(o,t),a=af(a),o=af(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",t.glslVersion===E0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===E0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=p+x+a,E=p+_+o,T=ef(i,i.VERTEX_SHADER,M),w=ef(i,i.FRAGMENT_SHADER,E);i.attachShader(g,T),i.attachShader(g,w),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(R){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(g)||"",N=i.getShaderInfoLog(T)||"",C=i.getShaderInfoLog(w)||"",z=P.trim(),G=N.trim(),U=C.trim(),B=!0,K=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,T,w);else{let X=nf(i,T,"vertex"),$=nf(i,w,"fragment");Ve("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+X+`
`+$)}else z!==""?Ue("WebGLProgram: Program Info Log:",z):(G===""||U==="")&&(K=!1);K&&(R.diagnostics={runnable:B,programLog:z,vertexShader:{log:G,prefix:x},fragmentShader:{log:U,prefix:_}})}i.deleteShader(T),i.deleteShader(w),m=new yr(i,g),b=c_(i,g)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(g,Qg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=w,this}var M_=0,Y0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new K0(e),t.set(e,n)),n}},K0=class{constructor(e){this.id=M_++,this.code=e,this.usedTimes=0}};function S_(s){return s===$i||s===Aa||s===Ea}function b_(s,e,t,n,i,r){let a=new $r,o=new Y0,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,b,L,R,P,N){let C=R.fog,z=P.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=e.get(m.envMap||G,U),K=d[m.type],X=n.precision;m.precision!==null&&(X=n.getMaxPrecision(m.precision),X!==m.precision&&Ue("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let $=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,oe=$!==void 0?$.length:0,me=0;z.morphAttributes.position!==void 0&&(me=1),z.morphAttributes.normal!==void 0&&(me=2),z.morphAttributes.color!==void 0&&(me=3);let Re,k,j,le;if(K){let Me=pi[K];Re=Me.vertexShader,k=Me.fragmentShader}else{Re=m.vertexShader,k=m.fragmentShader;let Me=o.getVertexShaderStage(m),$e=o.getFragmentShaderStage(m);o.update(m,Me,$e),j=Me.id,le=$e.id}let de=s.getRenderTarget(),te=s.state.buffers.depth.getReversed(),ee=P.isInstancedMesh===!0,ge=P.isBatchedMesh===!0,re=!!m.map,Oe=!!m.matcap,Ee=!!B,Ae=Ee&&B.isPMREMTexture===!0,Pe=!!m.aoMap,Je=!!m.lightMap,ke=!!m.bumpMap&&m.wireframe===!1,Ye=!!m.normalMap,Mt=!!m.displacementMap,ft=!!m.emissiveMap,Rt=!!m.metalnessMap,Yt=!!m.roughnessMap,Ft=m.anisotropy>0,F=m.clearcoat>0,Qt=m.diffuseRoughness>0,ct=m.dispersion>0,_t=m.retroreflectivity>0,pe=m.iridescence>0,At=m.sheen>0,ze=m.transmission>0,Ge=Ft&&!!m.anisotropyMap,A=F&&!!m.clearcoatMap,v=F&&!!m.clearcoatNormalMap,V=F&&!!m.clearcoatRoughnessMap,ie=Qt&&!!m.diffuseRoughnessMap,Q=pe&&!!m.iridescenceMap,ne=pe&&!!m.iridescenceThicknessMap,ce=At&&!!m.sheenColorMap,q=At&&!!m.sheenRoughnessMap,Z=!!m.specularMap,fe=!!m.specularColorMap,Te=!!m.specularIntensityMap,I=ze&&!!m.transmissionMap,J=ze&&!!m.thicknessMap,se=!!m.gradientMap,ue=!!m.alphaMap,ve=m.alphaTest>0,ye=!!m.alphaHash,He=!!m.extensions,ae=ui;m.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(ae=s.toneMapping);let Ze=Ae?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ne={shaderID:K,shaderType:m.type,shaderName:m.name,vertexShader:Re,fragmentShader:k,defines:m.defines,customVertexShaderID:j,customFragmentShaderID:le,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:ge,batchingColor:ge&&P._colorsTexture!==null,instancing:ee,instancingColor:ee&&P.instanceColor!==null,instancingMorph:ee&&P.morphTexture!==null,outputColorSpace:de===null?s.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:re,matcap:Oe,envMap:Ee,envMapMode:Ee&&B.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?Ze.length-1:null,envMapSize:Ae?Ze[0].width:null,aoMap:Pe,lightMap:Je,bumpMap:ke,normalMap:Ye,displacementMap:Mt,emissiveMap:ft,normalMapObjectSpace:Ye&&m.normalMapType===Rd,normalMapTangentSpace:Ye&&m.normalMapType===Ia,packedNormalMap:Ye&&m.normalMapType===Ia&&S_(m.normalMap.format),metalnessMap:Rt,roughnessMap:Yt,anisotropy:Ft,anisotropyMap:Ge,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:Qt,diffuseRoughnessMap:ie,dispersion:ct,retroreflection:_t,iridescence:pe,iridescenceMap:Q,iridescenceThicknessMap:ne,sheen:At,sheenColorMap:ce,sheenRoughnessMap:q,specularMap:Z,specularColorMap:fe,specularIntensityMap:Te,transmission:ze,transmissionMap:I,thicknessMap:J,gradientMap:se,opaque:m.transparent===!1&&m.blending===gr&&m.alphaToCoverage===!1,alphaMap:ue,alphaTest:ve,alphaHash:ye,combine:m.combine,mapUv:re&&f(m.map.channel),aoMapUv:Pe&&f(m.aoMap.channel),lightMapUv:Je&&f(m.lightMap.channel),bumpMapUv:ke&&f(m.bumpMap.channel),normalMapUv:Ye&&f(m.normalMap.channel),displacementMapUv:Mt&&f(m.displacementMap.channel),emissiveMapUv:ft&&f(m.emissiveMap.channel),metalnessMapUv:Rt&&f(m.metalnessMap.channel),roughnessMapUv:Yt&&f(m.roughnessMap.channel),anisotropyMapUv:Ge&&f(m.anisotropyMap.channel),clearcoatMapUv:A&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(m.sheenRoughnessMap.channel),specularMapUv:Z&&f(m.specularMap.channel),specularColorMapUv:fe&&f(m.specularColorMap.channel),specularIntensityMapUv:Te&&f(m.specularIntensityMap.channel),transmissionMapUv:I&&f(m.transmissionMap.channel),thicknessMapUv:J&&f(m.thicknessMap.channel),alphaMapUv:ue&&f(m.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ye||Ft),vertexNormals:!!z.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(re||ue),fog:!!C,useFog:m.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||z.attributes.normal===void 0&&Ye===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:te,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:me,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:ae,decodeVideoTexture:re&&m.map.isVideoTexture===!0&&Qe.getTransfer(m.map.colorSpace)===dt,decodeVideoTextureEmissive:ft&&m.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(m.emissiveMap.colorSpace)===dt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===mn,flipSided:m.side===Ut,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:He&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&m.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function x(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)b.push(L),b.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(_(b,m),p(b,m)),b.push(m.customProgramCacheKey),b.join()}function _(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function p(m,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let b=d[m.type],L;if(b){let R=pi[b];L=Gd.clone(R.uniforms)}else L=m.uniforms;return L}function E(m,b){let L=u.get(b);return L!==void 0?++L.usedTimes:(L=new y_(s,b,m,i),c.push(L),u.set(b,L)),L}function T(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function w(m){o.remove(m)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:w,programs:c,dispose:S}}function T_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function w_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function lf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function cf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,x,_,p){let M=s[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:_,group:p},s[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=g,M.materialVariant=a(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=_,M.group=p),e++,M}function l(d,f,g,x,_,p,M){M.reversedDepth===!0&&(_=-_);let E=o(d,f,g,x,_,p);g.transmission>0?n.push(E):g.transparent===!0?i.push(E):t.push(E)}function c(d,f,g,x,_,p){let M=o(d,f,g,x,_,p);g.transmission>0?n.unshift(M):g.transparent===!0?i.unshift(M):t.unshift(M)}function u(d,f){t.length>1&&t.sort(d||w_),n.length>1&&n.sort(f||lf),i.length>1&&i.sort(f||lf)}function h(){for(let d=e,f=s.length;d<f;d++){let g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function A_(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new cf,s.set(n,[a])):i>=r.length?(a=new cf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function E_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new we};break;case"SpotLight":t={position:new O,direction:new O,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function R_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var C_=0;function I_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function P_(s){let e=new E_,t=R_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new O,r=new Ke,a=new Ke;function o(c){let u=0,h=0,d=0,f=0,g=0,x=0,_=0,p=0,M=0,E=0,T=0,w=0,S=0,m=0,b=0,L=0;c.sort(I_);for(let P=0,N=c.length;P<N;P++){let C=c[P],z=C.color,G=C.intensity,U=C.distance,B=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===$i?B=C.shadow.map.texture:B=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=z.r*G,h+=z.g*G,d+=z.b*G;else if(C.isSunLight){let K=e.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,$=t.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=$,n.sunShadowMap[g]=B;let oe=X.getViewportCount();for(let me=0;me<oe;me++)n.sunShadowMatrix[x+me]=X.getMatrix(me),n.sunShadowCascade[x+me]=X._cascadeData[me];x+=oe,g++}n.sun[f]=K,f++}else if(C.isDirectionalLight){let K=e.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,$=t.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.directionalShadow[_]=$,n.directionalShadowMap[_]=B,n.directionalShadowMatrix[_]=C.shadow.matrix,w++}n.directional[_]=K,_++}else if(C.isSpotLight){let K=e.get(C);K.position.setFromMatrixPosition(C.matrixWorld),K.color.copy(z).multiplyScalar(G),K.distance=U,K.coneCos=Math.cos(C.angle),K.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),K.decay=C.decay,n.spot[M]=K;let X=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,X.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[M]=X.matrix,C.castShadow){let $=t.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=B,m++}M++}else if(C.isRectAreaLight){let K=e.get(C);K.color.copy(z).multiplyScalar(G),K.halfWidth.set(C.width*.5,0,0),K.halfHeight.set(0,C.height*.5,0),n.rectArea[E]=K,E++}else if(C.isPointLight){let K=e.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),K.distance=C.distance,K.decay=C.decay,C.castShadow){let X=C.shadow,$=t.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,n.pointShadow[p]=$,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=C.shadow.matrix,S++}n.point[p]=K,p++}else if(C.isHemisphereLight){let K=e.get(C);K.skyColor.copy(C.color).multiplyScalar(G),K.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[T]=K,T++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==_||R.pointLength!==p||R.spotLength!==M||R.rectAreaLength!==E||R.hemiLength!==T||R.numSunShadows!==g||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==m||R.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=_,n.spot.length=M,n.rectArea.length=E,n.point.length=p,n.hemi.length=T,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=_,R.pointLength=p,R.spotLength=M,R.rectAreaLength=E,R.hemiLength=T,R.numSunShadows=g,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=m,R.numSpotMaps=b,n.version=C_++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,_=0,p=u.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let T=c[M];if(T.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(p),h++}else if(T.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),d++}else if(T.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),g++}else if(T.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(p),f++}else if(T.isHemisphereLight){let w=n.hemi[_];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function uf(s){let e=new P_(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function L_(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new uf(s),e.set(i,[o])):r>=a.length?(o=new uf(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`,U_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],F_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],hf=new Ke,La=new O,G0=new O;function O_(s,e,t){let n=new qi,i=new De,r=new De,a=new st,o=new jo,l=new Qo,c={},u=t.maxTextureSize,h={[ci]:Ut,[Ut]:ci,[mn]:mn},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:N_,fragmentShader:D_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new yt;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qe(g,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let p=this.type;this.render=function(S,m,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||S.length===0)return;this.type===nd&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let L=s.getRenderTarget(),R=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending(As),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let C=p!==this.type;C&&m.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(G=>G.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,G=S.length;z<G;z++){let U=S[z],B=U.shadow;if(B===void 0){Ue("WebGLShadowMap:",U,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let K=B.getFrameExtents();i.multiply(K),r.copy(B.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/K.x),i.x=r.x*K.x,B.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/K.y),i.y=r.y*K.y,B.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||C===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===mr){if(U.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new An(i.x,i.y,{format:$i,type:Zn,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),B.map.texture.name=U.name+".shadowMap",B.map.depthTexture=new Ci(i.x,i.y,gn),B.map.depthTexture.name=U.name+".shadowMapDepth",B.map.depthTexture.format=ni,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=vt,B.map.depthTexture.magFilter=vt}else U.isPointLight?(B.map=new Da(i.x),B.map.depthTexture=new ra(i.x,Kn)):(B.map=new An(i.x,i.y),B.map.depthTexture=new Ci(i.x,i.y,Kn)),B.map.depthTexture.name=U.name+".shadowMap",B.map.depthTexture.format=ni,this.type===ws?(B.map.depthTexture.compareFunction=X?T0:b0,B.map.depthTexture.minFilter=Pt,B.map.depthTexture.magFilter=Pt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=vt,B.map.depthTexture.magFilter=vt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();U.isPointLight!==!0&&B.updateMatrices(U,b);let oe=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let me=0;me<$;me++){let Re=B.getCamera(me);if(U.isPointLight){let k=B.camera,j=B.matrix,le=U.distance||k.far;le!==k.far&&(k.far=le,k.updateProjectionMatrix()),La.setFromMatrixPosition(U.matrixWorld),k.position.copy(La),G0.copy(k.position),G0.add(U_[me]),k.up.copy(F_[me]),k.lookAt(G0),k.updateMatrixWorld(),j.makeTranslation(-La.x,-La.y,-La.z),hf.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),B._frustum.setFromProjectionMatrix(hf,k.coordinateSystem,k.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,me),s.clear();else{me===0&&(s.setRenderTarget(B.map),s.clear());let k=B.getViewport(me);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),N.viewport(a)}n=B.getFrustum(me),T(m,b,Re,U,oe,this.type)}B.isPointLightShadow!==!0&&this.type===mr&&M(B,b),B.needsUpdate=!1}p=this.type,_.needsUpdate=!1,s.setRenderTarget(L,R,P)};function M(S,m){let b=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new An(i.x,i.y,{format:$i,type:Zn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(m,null,b,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(m,null,b,f,x,null)}function E(S,m,b,L){let R=null,P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=b.isPointLight===!0?l:o,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=R.uuid,C=m.uuid,z=c[N];z===void 0&&(z={},c[N]=z);let G=z[C];G===void 0&&(G=R.clone(),z[C]=G,m.addEventListener("dispose",w)),R=G}if(R.visible=m.visible,R.wireframe=m.wireframe,L===mr?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:h[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=s.properties.get(R);N.light=b}return R}function T(S,m,b,L,R,P){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===mr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let z=e.update(S),G=S.material;if(Array.isArray(G)){let U=z.groups;for(let B=0,K=U.length;B<K;B++){let X=U[B],$=G[X.materialIndex];if($&&$.visible){let oe=E(S,$,L,P);S.onBeforeShadow(s,S,m,b,z,oe,X),s.renderBufferDirect(b,null,z,oe,S,X),S.onAfterShadow(s,S,m,b,z,oe,X)}}}else if(G.visible){let U=E(S,G,L,P);S.onBeforeShadow(s,S,m,b,z,U,null),s.renderBufferDirect(b,null,z,U,S,null),S.onAfterShadow(s,S,m,b,z,U,null)}}let C=S.children;for(let z=0,G=C.length;z<G;z++)T(C[z],m,b,L,R,P)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let L=c[b],R=S.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function B_(s,e){function t(){let I=!1,J=new st,se=null,ue=new st(0,0,0,0);return{setMask:function(ve){se!==ve&&!I&&(s.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){I=ve},setClear:function(ve,ye,He,ae,Ze){Ze===!0&&(ve*=ae,ye*=ae,He*=ae),J.set(ve,ye,He,ae),ue.equals(J)===!1&&(s.clearColor(ve,ye,He,ae),ue.copy(J))},reset:function(){I=!1,se=null,ue.set(-1,0,0,0)}}}function n(){let I=!1,J=!1,se=null,ue=null,ve=null;return{setReversed:function(ye){if(J!==ye){let He=e.get("EXT_clip_control");ye?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),J=ye;let ae=ve;ve=null,this.setClear(ae)}},getReversed:function(){return J},setTest:function(ye){ye?te(s.DEPTH_TEST):ee(s.DEPTH_TEST)},setMask:function(ye){se!==ye&&!I&&(s.depthMask(ye),se=ye)},setFunc:function(ye){if(J&&(ye=Bd[ye]),ue!==ye){switch(ye){case Bo:s.depthFunc(s.NEVER);break;case ko:s.depthFunc(s.ALWAYS);break;case zo:s.depthFunc(s.LESS);break;case er:s.depthFunc(s.LEQUAL);break;case Go:s.depthFunc(s.EQUAL);break;case Vo:s.depthFunc(s.GEQUAL);break;case Ho:s.depthFunc(s.GREATER);break;case Wo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ue=ye}},setLocked:function(ye){I=ye},setClear:function(ye){ve!==ye&&(ve=ye,J&&(ye=1-ye),s.clearDepth(ye))},reset:function(){I=!1,se=null,ue=null,ve=null,J=!1}}}function i(){let I=!1,J=null,se=null,ue=null,ve=null,ye=null,He=null,ae=null,Ze=null;return{setTest:function(Ne){I||(Ne?te(s.STENCIL_TEST):ee(s.STENCIL_TEST))},setMask:function(Ne){J!==Ne&&!I&&(s.stencilMask(Ne),J=Ne)},setFunc:function(Ne,Me,$e){(se!==Ne||ue!==Me||ve!==$e)&&(s.stencilFunc(Ne,Me,$e),se=Ne,ue=Me,ve=$e)},setOp:function(Ne,Me,$e){(ye!==Ne||He!==Me||ae!==$e)&&(s.stencilOp(Ne,Me,$e),ye=Ne,He=Me,ae=$e)},setLocked:function(Ne){I=Ne},setClear:function(Ne){Ze!==Ne&&(s.clearStencil(Ne),Ze=Ne)},reset:function(){I=!1,J=null,se=null,ue=null,ve=null,ye=null,He=null,ae=null,Ze=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],x=null,_=!1,p=null,M=null,E=null,T=null,w=null,S=null,m=null,b=new we(0,0,0),L=0,R=!1,P=null,N=null,C=null,z=null,G=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=K>=2);let $=null,oe={},me=s.getParameter(s.SCISSOR_BOX),Re=s.getParameter(s.VIEWPORT),k=new st().fromArray(me),j=new st().fromArray(Re);function le(I,J,se,ue){let ve=new Uint8Array(4),ye=s.createTexture();s.bindTexture(I,ye),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let He=0;He<se;He++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,ue,0,s.RGBA,s.UNSIGNED_BYTE,ve):s.texImage2D(J+He,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ve);return ye}let de={};de[s.TEXTURE_2D]=le(s.TEXTURE_2D,s.TEXTURE_2D,1),de[s.TEXTURE_CUBE_MAP]=le(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[s.TEXTURE_2D_ARRAY]=le(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),de[s.TEXTURE_3D]=le(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(s.DEPTH_TEST),a.setFunc(er),Ye(!1),Mt(i0),te(s.CULL_FACE),Je(As);function te(I){u[I]!==!0&&(s.enable(I),u[I]=!0)}function ee(I){u[I]!==!1&&(s.disable(I),u[I]=!1)}function ge(I,J){return I===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===J&&d[s.READ_FRAMEBUFFER]===J?!1:(s.bindFramebuffer(s.FRAMEBUFFER,J),d[s.DRAW_FRAMEBUFFER]=J,d[s.READ_FRAMEBUFFER]=J,!0):d[I]===J?!1:(s.bindFramebuffer(I,J),d[I]=J,!0)}function re(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),d[I]||null}function Oe(I,J){let se=g,ue=!1;if(I){se=f.get(J),se===void 0&&(se=[],f.set(J,se));let ve=I.textures;if(se.length!==ve.length||se[0]!==s.COLOR_ATTACHMENT0){for(let ye=0,He=ve.length;ye<He;ye++)se[ye]=s.COLOR_ATTACHMENT0+ye;se.length=ve.length,ue=!0}}else se[0]!==s.BACK&&(se[0]=s.BACK,ue=!0);ue&&s.drawBuffers(se)}function Ee(I){return x!==I?(s.useProgram(I),x=I,!0):!1}let Ae={[Es]:s.FUNC_ADD,[sd]:s.FUNC_SUBTRACT,[rd]:s.FUNC_REVERSE_SUBTRACT};Ae[ad]=s.MIN,Ae[od]=s.MAX;let Pe={[ld]:s.ZERO,[cd]:s.ONE,[ud]:s.SRC_COLOR,[o0]:s.SRC_ALPHA,[gd]:s.SRC_ALPHA_SATURATE,[pd]:s.DST_COLOR,[dd]:s.DST_ALPHA,[hd]:s.ONE_MINUS_SRC_COLOR,[l0]:s.ONE_MINUS_SRC_ALPHA,[md]:s.ONE_MINUS_DST_COLOR,[fd]:s.ONE_MINUS_DST_ALPHA,[_d]:s.CONSTANT_COLOR,[xd]:s.ONE_MINUS_CONSTANT_COLOR,[vd]:s.CONSTANT_ALPHA,[yd]:s.ONE_MINUS_CONSTANT_ALPHA};function Je(I,J,se,ue,ve,ye,He,ae,Ze,Ne){if(I===As){_===!0&&(ee(s.BLEND),_=!1);return}if(_===!1&&(te(s.BLEND),_=!0),I!==id){if(I!==p||Ne!==R){if((M!==Es||w!==Es)&&(s.blendEquation(s.FUNC_ADD),M=Es,w=Es),Ne)switch(I){case gr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case s0:s.blendFunc(s.ONE,s.ONE);break;case r0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case a0:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ve("WebGLState: Invalid blending: ",I);break}else switch(I){case gr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case s0:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case r0:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case a0:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",I);break}E=null,T=null,S=null,m=null,b.set(0,0,0),L=0,p=I,R=Ne}return}ve=ve||J,ye=ye||se,He=He||ue,(J!==M||ve!==w)&&(s.blendEquationSeparate(Ae[J],Ae[ve]),M=J,w=ve),(se!==E||ue!==T||ye!==S||He!==m)&&(s.blendFuncSeparate(Pe[se],Pe[ue],Pe[ye],Pe[He]),E=se,T=ue,S=ye,m=He),(ae.equals(b)===!1||Ze!==L)&&(s.blendColor(ae.r,ae.g,ae.b,Ze),b.copy(ae),L=Ze),p=I,R=!1}function ke(I,J){I.side===mn?ee(s.CULL_FACE):te(s.CULL_FACE);let se=I.side===Ut;J&&(se=!se),Ye(se),I.blending===gr&&I.transparent===!1?Je(As):Je(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ue=I.stencilWrite;o.setTest(ue),ue&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Rt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(I){P!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),P=I)}function Mt(I){I!==ed?(te(s.CULL_FACE),I!==N&&(I===i0?s.cullFace(s.BACK):I===td?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ee(s.CULL_FACE),N=I}function ft(I){I!==C&&(B&&s.lineWidth(I),C=I)}function Rt(I,J,se){I?(te(s.POLYGON_OFFSET_FILL),(z!==J||G!==se)&&(z=J,G=se,a.getReversed()&&(J=-J,se=-se),s.polygonOffset(J,se))):ee(s.POLYGON_OFFSET_FILL)}function Yt(I){I?te(s.SCISSOR_TEST):ee(s.SCISSOR_TEST)}function Ft(I){I===void 0&&(I=s.TEXTURE0+U-1),$!==I&&(s.activeTexture(I),$=I)}function F(I,J,se){se===void 0&&($===null?se=s.TEXTURE0+U-1:se=$);let ue=oe[se];ue===void 0&&(ue={type:void 0,texture:void 0},oe[se]=ue),(ue.type!==I||ue.texture!==J)&&($!==se&&(s.activeTexture(se),$=se),s.bindTexture(I,J||de[I]),ue.type=I,ue.texture=J)}function Qt(){let I=oe[$];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ct(){try{s.compressedTexImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function _t(){try{s.compressedTexImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function pe(){try{s.texSubImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function At(){try{s.texSubImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function ze(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Ge(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function A(){try{s.texStorage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function v(){try{s.texStorage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function V(){try{s.texImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function ie(){try{s.texImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Q(I){return h[I]!==void 0?h[I]:s.getParameter(I)}function ne(I,J){h[I]!==J&&(s.pixelStorei(I,J),h[I]=J)}function ce(I){k.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),k.copy(I))}function q(I){j.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),j.copy(I))}function Z(I,J){let se=c.get(J);se===void 0&&(se=new WeakMap,c.set(J,se));let ue=se.get(I);ue===void 0&&(ue=s.getUniformBlockIndex(J,I.name),s.uniformBlockBinding(J,ue,ue),se.set(I,ue))}function fe(I,J,se){let ve=c.get(J).get(I);l[ve]!==se&&(s.bindBufferBase(s.UNIFORM_BUFFER,ve,se),l[ve]=se)}function Te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},$=null,oe={},d={},l={},f=new WeakMap,g=[],x=null,_=!1,p=null,M=null,E=null,T=null,w=null,S=null,m=null,b=new we(0,0,0),L=0,R=!1,P=null,N=null,C=null,z=null,G=null,k.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:ee,bindFramebuffer:ge,getBoundFramebuffer:re,drawBuffers:Oe,useProgram:Ee,setBlending:Je,setMaterial:ke,setFlipSided:Ye,setCullFace:Mt,setLineWidth:ft,setPolygonOffset:Rt,setScissorTest:Yt,activeTexture:Ft,bindTexture:F,unbindTexture:Qt,compressedTexImage2D:ct,compressedTexImage3D:_t,texImage2D:V,texImage3D:ie,pixelStorei:ne,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:fe,texStorage2D:A,texStorage3D:v,texSubImage2D:pe,texSubImage3D:At,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ge,scissor:ce,viewport:q,reset:Te}}function k_(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,u=new WeakMap,h=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,v){return _?new OffscreenCanvas(A,v):ir("canvas")}function M(A,v,V){let ie=1,Q=Ge(A);if((Q.width>V||Q.height>V)&&(ie=V/Math.max(Q.width,Q.height)),ie<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ne=Math.floor(ie*Q.width),ce=Math.floor(ie*Q.height);d===void 0&&(d=p(ne,ce));let q=v?p(ne,ce):d;return q.width=ne,q.height=ce,q.getContext("2d").drawImage(A,0,0,ne,ce),Ue("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ne+"x"+ce+")."),q}else return"data"in A&&Ue("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function E(A){return A.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){s.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(A,v,V,ie,Q,ne=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ce;ie&&(ce=e.get("EXT_texture_norm16"),ce||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=v;if(v===s.RED&&(V===s.FLOAT&&(q=s.R32F),V===s.HALF_FLOAT&&(q=s.R16F),V===s.UNSIGNED_BYTE&&(q=s.R8),V===s.UNSIGNED_SHORT&&ce&&(q=ce.R16_EXT),V===s.SHORT&&ce&&(q=ce.R16_SNORM_EXT)),v===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(q=s.R8UI),V===s.UNSIGNED_SHORT&&(q=s.R16UI),V===s.UNSIGNED_INT&&(q=s.R32UI),V===s.BYTE&&(q=s.R8I),V===s.SHORT&&(q=s.R16I),V===s.INT&&(q=s.R32I)),v===s.RG&&(V===s.FLOAT&&(q=s.RG32F),V===s.HALF_FLOAT&&(q=s.RG16F),V===s.UNSIGNED_BYTE&&(q=s.RG8),V===s.UNSIGNED_SHORT&&ce&&(q=ce.RG16_EXT),V===s.SHORT&&ce&&(q=ce.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(q=s.RG8UI),V===s.UNSIGNED_SHORT&&(q=s.RG16UI),V===s.UNSIGNED_INT&&(q=s.RG32UI),V===s.BYTE&&(q=s.RG8I),V===s.SHORT&&(q=s.RG16I),V===s.INT&&(q=s.RG32I)),v===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(q=s.RGB8UI),V===s.UNSIGNED_SHORT&&(q=s.RGB16UI),V===s.UNSIGNED_INT&&(q=s.RGB32UI),V===s.BYTE&&(q=s.RGB8I),V===s.SHORT&&(q=s.RGB16I),V===s.INT&&(q=s.RGB32I)),v===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),V===s.UNSIGNED_INT&&(q=s.RGBA32UI),V===s.BYTE&&(q=s.RGBA8I),V===s.SHORT&&(q=s.RGBA16I),V===s.INT&&(q=s.RGBA32I)),v===s.RGB&&(V===s.UNSIGNED_SHORT&&ce&&(q=ce.RGB16_EXT),V===s.SHORT&&ce&&(q=ce.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),v===s.RGBA){let Z=ne?Kr:Qe.getTransfer(Q);V===s.FLOAT&&(q=s.RGBA32F),V===s.HALF_FLOAT&&(q=s.RGBA16F),V===s.UNSIGNED_BYTE&&(q=Z===dt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&ce&&(q=ce.RGBA16_EXT),V===s.SHORT&&ce&&(q=ce.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function m(A,v){let V;return A?v===null||v===Kn||v===Rs?V=s.DEPTH24_STENCIL8:v===gn?V=s.DEPTH32F_STENCIL8:v===xr&&(V=s.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Kn||v===Rs?V=s.DEPTH_COMPONENT24:v===gn?V=s.DEPTH_COMPONENT32F:v===xr&&(V=s.DEPTH_COMPONENT16),V}function b(A,v){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==vt&&A.minFilter!==Pt?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function L(A){let v=new WeakRef(A);n.get(A).__ref=v,g.add(v),x.register(A,v,v)}function R(A){let v=n.get(A).__ref;v!==void 0&&(g.delete(v),x.unregister(v))}function P(A){C(A.target)}function N(A){z(A.target)}function C(A){A.removeEventListener("dispose",P),R(A),U(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function z(A){A.removeEventListener("dispose",N),R(A),K(A)}function G(){for(let A of g){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?z(v):C(v))}g.clear(),h.clear()}function U(A){let v=n.get(A);if(v.__webglInit===void 0)return;let V=A.source,ie=f.get(V);if(ie){let Q=ie[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(A),Object.keys(ie).length===0&&f.delete(V)}n.remove(A)}function B(A){let v=n.get(A);s.deleteTexture(v.__webglTexture);let V=A.source,ie=f.get(V);delete ie[v.__cacheKey],a.memory.textures--}function K(A){let v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&C(V),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let ne=0;ne<v.__webglFramebuffer[Q].length;ne++)s.deleteFramebuffer(v.__webglFramebuffer[Q][ne]);else s.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)s.deleteFramebuffer(v.__webglFramebuffer[Q]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ie=A.textures;for(let Q=0,ne=ie.length;Q<ne;Q++){let ce=n.get(ie[Q]);ce.__webglTexture&&(s.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(ie[Q])}n.remove(A)}let X=0;function $(){X=0}function oe(){return X}function me(A){X=A}function Re(){let A=X;return A>=i.maxTextures&&Ue("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,A}function k(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function j(A,v){let V=n.get(A);if(A.isVideoTexture&&At(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let ie=A.image;if(ie===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Je(V,A,v);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+v)}function le(A,v){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Je(V,A,v);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+v)}function de(A,v){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Je(V,A,v);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+v)}function te(A,v){let V=n.get(A);if(A.version>0&&V.__version!==A.version){ke(V,A,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+v)}let ee={[ti]:s.REPEAT,[Pn]:s.CLAMP_TO_EDGE,[tr]:s.MIRRORED_REPEAT},ge={[vt]:s.NEAREST,[_r]:s.NEAREST_MIPMAP_NEAREST,[Ma]:s.NEAREST_MIPMAP_LINEAR,[Pt]:s.LINEAR,[hl]:s.LINEAR_MIPMAP_NEAREST,[Un]:s.LINEAR_MIPMAP_LINEAR},re={[Id]:s.NEVER,[w0]:s.ALWAYS,[Pd]:s.LESS,[b0]:s.LEQUAL,[Ld]:s.EQUAL,[T0]:s.GEQUAL,[Nd]:s.GREATER,[Dd]:s.NOTEQUAL};function Oe(A,v){let V=v.magFilter,ie=v.minFilter;if(v.type===gn&&v.format!==ni&&v.format!==hi&&e.has("OES_texture_float_linear")===!1&&((V!==vt||ie!==vt&&ie!==_r)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=vt,ie=ie!==vt&&ie!==Pt&&v.mipmaps.length>0?_r:vt),s.texParameteri(A,s.TEXTURE_WRAP_S,ee[v.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,ee[v.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,ee[v.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ge[V]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ge[ie]),v.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,re[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===vt||v.minFilter!==Ma&&v.minFilter!==Un||v.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ee(A,v){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",P),L(v));let ie=v.source,Q=f.get(ie);Q===void 0&&(Q={},f.set(ie,Q));let ne=k(v);if(ne!==A.__cacheKey){Q[ne]===void 0&&(Q[ne]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[ne].usedTimes++;let ce=Q[A.__cacheKey];ce!==void 0&&(Q[A.__cacheKey].usedTimes--,ce.usedTimes===0&&B(v)),A.__cacheKey=ne,A.__webglTexture=Q[ne].texture}return V}function Ae(A,v,V){return Math.floor(Math.floor(A/V)/v)}function Pe(A,v,V,ie){let ne=A.updateRanges;if(ne.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,V,ie,v.data);else{ne.sort((Te,I)=>Te.start-I.start);let ce=0;for(let Te=1;Te<ne.length;Te++){let I=ne[ce],J=ne[Te],se=I.start+I.count,ue=Ae(J.start,v.width,4),ve=Ae(I.start,v.width,4);J.start<=se+1&&ue===ve&&Ae(J.start+J.count-1,v.width,4)===ue?I.count=Math.max(I.count,J.start+J.count-I.start):(++ce,ne[ce]=J)}ne.length=ce+1;let q=t.getParameter(s.UNPACK_ROW_LENGTH),Z=t.getParameter(s.UNPACK_SKIP_PIXELS),fe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let Te=0,I=ne.length;Te<I;Te++){let J=ne[Te],se=Math.floor(J.start/4),ue=Math.ceil(J.count/4),ve=se%v.width,ye=Math.floor(se/v.width),He=ue,ae=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(s.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(s.TEXTURE_2D,0,ve,ye,He,ae,V,ie,v.data)}A.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(s.UNPACK_SKIP_ROWS,fe)}}function Je(A,v,V){let ie=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ie=s.TEXTURE_3D);let Q=Ee(A,v),ne=v.source;t.bindTexture(ie,A.__webglTexture,s.TEXTURE0+V);let ce=n.get(ne);if(ne.version!==ce.__version||Q===!0){if(t.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ae=Qe.getPrimaries(Qe.workingColorSpace),Ze=v.colorSpace===Oi?null:Qe.getPrimaries(v.colorSpace),Ne=v.colorSpace===Oi||ae===Ze?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=M(v.image,!1,i.maxTextureSize);Z=ze(v,Z);let fe=r.convert(v.format,v.colorSpace),Te=r.convert(v.type),I=S(v.internalFormat,fe,Te,v.normalized,v.colorSpace,v.isVideoTexture);Oe(ie,v);let J,se=v.mipmaps,ue=v.isVideoTexture!==!0,ve=ce.__version===void 0||Q===!0,ye=ne.dataReady,He=b(v,Z);if(v.isDepthTexture)I=m(v.format===hi,v.type),ve&&(ue?t.texStorage2D(s.TEXTURE_2D,1,I,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,I,Z.width,Z.height,0,fe,Te,null));else if(v.isDataTexture)if(se.length>0){ue&&ve&&t.texStorage2D(s.TEXTURE_2D,He,I,se[0].width,se[0].height);for(let ae=0,Ze=se.length;ae<Ze;ae++)J=se[ae],ue?ye&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,J.width,J.height,fe,Te,J.data):t.texImage2D(s.TEXTURE_2D,ae,I,J.width,J.height,0,fe,Te,J.data);v.generateMipmaps=!1}else ue?(ve&&t.texStorage2D(s.TEXTURE_2D,He,I,Z.width,Z.height),ye&&Pe(v,Z,fe,Te)):t.texImage2D(s.TEXTURE_2D,0,I,Z.width,Z.height,0,fe,Te,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ue&&ve&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,I,se[0].width,se[0].height,Z.depth);for(let ae=0,Ze=se.length;ae<Ze;ae++)if(J=se[ae],v.format!==Fn)if(fe!==null)if(ue){if(ye)if(v.layerUpdates.size>0){let Ne=D0(J.width,J.height,v.format,v.type);for(let Me of v.layerUpdates){let $e=J.data.subarray(Me*Ne/J.data.BYTES_PER_ELEMENT,(Me+1)*Ne/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,Me,J.width,J.height,1,fe,$e)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,Z.depth,fe,J.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ae,I,J.width,J.height,Z.depth,0,J.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?ye&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,Z.depth,fe,Te,J.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ae,I,J.width,J.height,Z.depth,0,fe,Te,J.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ue&&ve&&t.texStorage2D(s.TEXTURE_2D,He,I,se[0].width,se[0].height);for(let ae=0,Ze=se.length;ae<Ze;ae++)J=se[ae],v.format!==Fn?fe!==null?ue?ye&&t.compressedTexSubImage2D(s.TEXTURE_2D,ae,0,0,J.width,J.height,fe,J.data):t.compressedTexImage2D(s.TEXTURE_2D,ae,I,J.width,J.height,0,J.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?ye&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,J.width,J.height,fe,Te,J.data):t.texImage2D(s.TEXTURE_2D,ae,I,J.width,J.height,0,fe,Te,J.data)}else if(v.isDataArrayTexture)if(ue){if(ve&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,I,Z.width,Z.height,Z.depth),ye)if(v.layerUpdates.size>0){let ae=D0(Z.width,Z.height,v.format,v.type);for(let Ze of v.layerUpdates){let Ne=Z.data.subarray(Ze*ae/Z.data.BYTES_PER_ELEMENT,(Ze+1)*ae/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ze,Z.width,Z.height,1,fe,Te,Ne)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,fe,Te,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,fe,Te,Z.data);else if(v.isData3DTexture)ue?(ve&&t.texStorage3D(s.TEXTURE_3D,He,I,Z.width,Z.height,Z.depth),ye&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,fe,Te,Z.data)):t.texImage3D(s.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,fe,Te,Z.data);else if(v.isFramebufferTexture){if(ve)if(ue)t.texStorage2D(s.TEXTURE_2D,He,I,Z.width,Z.height);else{let ae=Z.width,Ze=Z.height;for(let Ne=0;Ne<He;Ne++)t.texImage2D(s.TEXTURE_2D,Ne,I,ae,Ze,0,fe,Te,null),ae>>=1,Ze>>=1}}else if(v.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ae=s.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ae){ae.appendChild(Z),h.add(v),ae.onpaint=$e=>{let Lt=$e.changedElements;for(let kn of h)Lt.includes(kn.image)&&(kn.needsUpdate=!0)},ae.requestPaint();return}let Ze;try{Ze=ae.getElementImageDefaultSize(Z)}catch($e){if($e.name!=="InvalidStateError")throw $e;ae.requestPaint();return}let Ne=Math.ceil(Ze.width),Me=Math.ceil(Ze.height);if(Ne===0||Me===0)return;(ve||A.__width!==Ne||A.__height!==Me)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ne,Me,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Ne,A.__height=Me),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Z,{width:Ne,height:Me}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(se.length>0){if(ue&&ve){let ae=Ge(se[0]);t.texStorage2D(s.TEXTURE_2D,He,I,ae.width,ae.height)}for(let ae=0,Ze=se.length;ae<Ze;ae++)J=se[ae],ue?ye&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,fe,Te,J):t.texImage2D(s.TEXTURE_2D,ae,I,fe,Te,J);v.generateMipmaps=!1}else if(ue){if(ve){let ae=Ge(Z);t.texStorage2D(s.TEXTURE_2D,He,I,ae.width,ae.height)}ye&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,Te,Z)}else t.texImage2D(s.TEXTURE_2D,0,I,fe,Te,Z);E(v)&&v.mipmapsAutoUpdate===!0&&T(ie),ce.__version=ne.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ke(A,v,V){if(v.image.length!==6)return;let ie=Ee(A,v),Q=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+V);let ne=n.get(Q);if(Q.version!==ne.__version||ie===!0){t.activeTexture(s.TEXTURE0+V);let ce=Qe.getPrimaries(Qe.workingColorSpace),q=v.colorSpace===Oi?null:Qe.getPrimaries(v.colorSpace),Z=v.colorSpace===Oi||ce===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let fe=v.isCompressedTexture||v.image[0].isCompressedTexture,Te=v.image[0]&&v.image[0].isDataTexture,I=[];for(let Me=0;Me<6;Me++)!fe&&!Te?I[Me]=M(v.image[Me],!0,i.maxCubemapSize):I[Me]=Te?v.image[Me].image:v.image[Me],I[Me]=ze(v,I[Me]);let J=I[0],se=r.convert(v.format,v.colorSpace),ue=r.convert(v.type),ve=S(v.internalFormat,se,ue,v.normalized,v.colorSpace),ye=v.isVideoTexture!==!0,He=ne.__version===void 0||ie===!0,ae=Q.dataReady,Ze=b(v,J);Oe(s.TEXTURE_CUBE_MAP,v);let Ne;if(v.isDepthTexture){if(ve=m(v.format===hi,v.type),He)if(ye)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let Me=0;Me<6;Me++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,J.width,J.height,0,se,ue,null)}else if(fe){ye&&He&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ze,ve,J.width,J.height);for(let Me=0;Me<6;Me++){Ne=I[Me].mipmaps;for(let $e=0;$e<Ne.length;$e++){let Lt=Ne[$e];v.format!==Fn?se!==null?ye?ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e,0,0,Lt.width,Lt.height,se,Lt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e,ve,Lt.width,Lt.height,0,Lt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e,0,0,Lt.width,Lt.height,se,ue,Lt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e,ve,Lt.width,Lt.height,0,se,ue,Lt.data)}}}else{if(Ne=v.mipmaps,ye&&He){Ne.length>0&&Ze++;let Me=Ge(I[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ze,ve,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Te){ye?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,I[Me].width,I[Me].height,se,ue,I[Me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,I[Me].width,I[Me].height,0,se,ue,I[Me].data);for(let $e=0;$e<Ne.length;$e++){let kn=Ne[$e].image[Me].image;ye?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e+1,0,0,kn.width,kn.height,se,ue,kn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e+1,ve,kn.width,kn.height,0,se,ue,kn.data)}}else{ye?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,se,ue,I[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,se,ue,I[Me]);for(let $e=0;$e<Ne.length;$e++){let Lt=Ne[$e];ye?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e+1,0,0,se,ue,Lt.image[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e+1,ve,se,ue,Lt.image[Me])}}}E(v)&&v.mipmapsAutoUpdate===!0&&T(s.TEXTURE_CUBE_MAP),ne.__version=Q.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Ye(A,v,V,ie,Q,ne){let ce=r.convert(V.format,V.colorSpace),q=r.convert(V.type),Z=S(V.internalFormat,ce,q,V.normalized,V.colorSpace),fe=n.get(v),Te=n.get(V);if(Te.__renderTarget=v,!fe.__hasExternalTextures){let I=Math.max(1,v.width>>ne),J=Math.max(1,v.height>>ne);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,ne,Z,I,J,v.depth,0,ce,q,null):t.texImage2D(Q,ne,Z,I,J,0,ce,q,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),pe(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,Q,Te.__webglTexture,0,_t(v)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,Q,Te.__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Mt(A,v,V){if(s.bindRenderbuffer(s.RENDERBUFFER,A),v.depthBuffer){let ie=v.depthTexture,Q=ie&&ie.isDepthTexture?ie.type:null,ne=m(v.stencilBuffer,Q),ce=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pe(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t(v),ne,v.width,v.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t(v),ne,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,ne,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,A)}else{let ie=v.textures;for(let Q=0;Q<ie.length;Q++){let ne=ie[Q],ce=r.convert(ne.format,ne.colorSpace),q=r.convert(ne.type),Z=S(ne.internalFormat,ce,q,ne.normalized,ne.colorSpace);pe(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t(v),Z,v.width,v.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t(v),Z,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,Z,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ft(A,v,V){let ie=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(v.depthTexture);Q.__renderTarget=v;let ne=ie?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||ne.width!==v.width||ne.height!==v.height)&&(ne.width=v.width,ne.height=v.height,v.depthTexture.needsUpdate=!0),ie?te(v.depthTexture,0):j(v.depthTexture,0);let ce=Q.__webglTexture,q=_t(v),Z=ie?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,fe=v.depthTexture.format===hi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===ni)pe(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,Z,ce,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,fe,Z,ce,0);else if(v.depthTexture.format===hi)pe(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,Z,ce,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,fe,Z,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(A){let v=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let ie=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ie){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ie.removeEventListener("dispose",Q)};ie.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=ie}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let ie=0;ie<6;ie++)ft(v.__webglFramebuffer[ie],A,ie);else A.texture.mipmaps.length>0?ft(v.__webglFramebuffer[0],A,0):ft(v.__webglFramebuffer,A,0);else if(V){v.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[ie]),v.__webglDepthbuffer[ie]===void 0)v.__webglDepthbuffer[ie]=s.createRenderbuffer(),Mt(v.__webglDepthbuffer[ie],A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=v.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ne)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Mt(v.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ne)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Yt(A,v,V){let ie=n.get(A);v!==void 0&&Ye(ie.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Rt(A)}function Ft(A){let v=A.texture,V=n.get(A),ie=n.get(v);A.addEventListener("dispose",N),L(A);let Q=A.textures,ne=A.isWebGLCubeRenderTarget===!0,ce=Q.length>1;if(ce||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=v.version,a.memory.textures++),ne){V.__webglFramebuffer=[];for(let q=0;q<6;q++)if(v.mipmaps.length>0){V.__webglFramebuffer[q]=[];for(let Z=0;Z<v.mipmaps.length;Z++)V.__webglFramebuffer[q][Z]=s.createFramebuffer()}else V.__webglFramebuffer[q]=s.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let q=0;q<v.mipmaps.length;q++)V.__webglFramebuffer[q]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ce)for(let q=0,Z=Q.length;q<Z;q++){let fe=n.get(Q[q]);fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&pe(A)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let q=0;q<Q.length;q++){let Z=Q[q];V.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[q]);let fe=r.convert(Z.format,Z.colorSpace),Te=r.convert(Z.type),I=S(Z.internalFormat,fe,Te,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),J=_t(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,I,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,V.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Mt(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),Oe(s.TEXTURE_CUBE_MAP,v);for(let q=0;q<6;q++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)Ye(V.__webglFramebuffer[q][Z],A,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,Z);else Ye(V.__webglFramebuffer[q],A,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);E(v)?T(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let q=0,Z=Q.length;q<Z;q++){let fe=Q[q],Te=n.get(fe),I=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(I,Te.__webglTexture),Oe(I,fe),Ye(V.__webglFramebuffer,A,fe,s.COLOR_ATTACHMENT0+q,I,0),E(fe)&&T(I)}t.unbindTexture()}else{let q=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(q,ie.__webglTexture),Oe(q,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)Ye(V.__webglFramebuffer[Z],A,v,s.COLOR_ATTACHMENT0,q,Z);else Ye(V.__webglFramebuffer,A,v,s.COLOR_ATTACHMENT0,q,0);E(v)?T(q):v.mipmaps.length>0&&s.texParameteri(q,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Rt(A)}function F(A){let v=A.textures;for(let V=0,ie=v.length;V<ie;V++){let Q=v[V];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let ne=w(A),ce=n.get(Q).__webglTexture;t.bindTexture(ne,ce),T(ne),t.unbindTexture()}}}let Qt=[];function ct(A){if(A.samples>0){if(pe(A)===!1){let v=A.textures,V=A.width,ie=A.height,Q=s.COLOR_BUFFER_BIT,ne=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=n.get(A),q=v.length>1;if(q)for(let fe=0;fe<v.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let fe=0;fe<v.length;fe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ce.__webglColorRenderbuffer[fe]);let Te=n.get(v[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Te,0)}s.blitFramebuffer(0,0,V,ie,0,0,V,ie,Q,s.NEAREST),l===!0&&(Qt.length=0,Qt.push(s.COLOR_ATTACHMENT0+fe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Qt.push(ne),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let fe=0;fe<v.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,ce.__webglColorRenderbuffer[fe]);let Te=n.get(v[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,Te,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function _t(A){return Math.min(i.maxSamples,A.samples)}function pe(A){let v=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function At(A){let v=a.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function ze(A,v){let V=A.colorSpace,ie=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==hn&&V!==Oi&&(Qe.getTransfer(V)===dt?(ie!==Fn||Q!==Mn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",V)),v}function Ge(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Re,this.resetTextureUnits=$,this.getTextureUnits=oe,this.setTextureUnits=me,this.setTexture2D=j,this.setTexture2DArray=le,this.setTexture3D=de,this.setTextureCube=te,this.rebindTextures=Yt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=pe,this.dispose=G}function z_(s,e){function t(n,i=Oi){let r,a=Qe.getTransfer(i);if(n===Mn)return s.UNSIGNED_BYTE;if(n===fl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===x0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===v0)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===g0)return s.BYTE;if(n===_0)return s.SHORT;if(n===xr)return s.UNSIGNED_SHORT;if(n===dl)return s.INT;if(n===Kn)return s.UNSIGNED_INT;if(n===gn)return s.FLOAT;if(n===Zn)return s.HALF_FLOAT;if(n===y0)return s.ALPHA;if(n===M0)return s.RGB;if(n===Fn)return s.RGBA;if(n===ni)return s.DEPTH_COMPONENT;if(n===hi)return s.DEPTH_STENCIL;if(n===ml)return s.RED;if(n===gl)return s.RED_INTEGER;if(n===$i)return s.RG;if(n===_l)return s.RG_INTEGER;if(n===xl)return s.RGBA_INTEGER;if(n===Sa||n===ba||n===Ta||n===wa)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===yl||n===Ml||n===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===Tl||n===wl||n===Al||n===El||n===Aa||n===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===Tl)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Al)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Il||n===Pl||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Gl||n===Vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Ea||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V_=`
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

}`,Z0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dn({vertexShader:G_,fragmentShader:V_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},J0=class extends qn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",_=new Z0,p={},M=t.getContextAttributes(),E=null,T=null,w=[],S=[],m=new De,b=null,L=null,R=new It;R.viewport=new st;let P=new It;P.viewport=new st;let N=[R,P],C=new al,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=w[k];return j===void 0&&(j=new ar,w[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=w[k];return j===void 0&&(j=new ar,w[k]=j),j.getGripSpace()},this.getHand=function(k){let j=w[k];return j===void 0&&(j=new ar,w[k]=j),j.getHandSpace()};function U(k){let j=S.indexOf(k.inputSource);if(j===-1)return;let le=w[j];le!==void 0&&(le.update(k.inputSource,k.frame,c||a),le.dispatchEvent({type:k.type,data:k.inputSource}))}function B(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",K);for(let k=0;k<w.length;k++){let j=S[k];j!==null&&(S[k]=null,w[k].disconnect(j))}z=null,G=null,_.reset();for(let k in p)delete p[k];if(e.setRenderTarget(E),f=null,d=null,h=null,i=null,T=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(m.width,m.height,!1),L!==null){let k=L.camera;k.fov=L.fov,k.zoom=L.zoom,k.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",B),i.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,de=null,te=null;M.depth&&(te=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=M.stencil?hi:ni,de=M.stencil?Rs:Kn);let ee={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ee),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new An(d.textureWidth,d.textureHeight,{format:Fn,type:Mn,depthTexture:new Ci(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let le={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new An(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Re.setContext(i),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(k){for(let j=0;j<k.removed.length;j++){let le=k.removed[j],de=S.indexOf(le);de>=0&&(S[de]=null,w[de].disconnect(le))}for(let j=0;j<k.added.length;j++){let le=k.added[j],de=S.indexOf(le);if(de===-1){for(let ee=0;ee<w.length;ee++)if(ee>=S.length){S.push(le),de=ee;break}else if(S[ee]===null){S[ee]=le,de=ee;break}if(de===-1)break}let te=w[de];te&&te.connect(le)}}function X(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let j=k.near,le=k.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(le=_.depthFar)),C.near=P.near=R.near=j,C.far=P.far=R.far=le,(z!==C.near||G!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),z=C.near,G=C.far),C.layers.mask=k.layers.mask|6,R.layers.mask=C.layers.mask&-5,P.layers.mask=C.layers.mask&-3;let de=k.parent,te=C.cameras;X(C,de);for(let ee=0;ee<te.length;ee++)X(te[ee],de);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&k.isPerspectiveCamera&&(L={camera:k,fov:k.fov,zoom:k.zoom}),$(k,C,de)};function $(k,j,le){le===null?k.matrix.copy(j.matrixWorld):(k.matrix.copy(le.matrixWorld),k.matrix.invert(),k.matrix.multiply(j.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ms*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(C)},this.getCameraTexture=function(k){return p[k]};let oe=null;function me(k,j){if(u=j.getViewerPose(c||a),g=j,u!==null){let le=u.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let de=!1;le.length!==C.cameras.length&&(C.cameras.length=0,de=!0);for(let re=0;re<le.length;re++){let Oe=le[re],Ee=null;if(f!==null)Ee=f.getViewport(Oe);else{let Pe=h.getViewSubImage(d,Oe);Ee=Pe.viewport,re===0&&(e.setRenderTargetTextures(T,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(T))}let Ae=N[re];Ae===void 0&&(Ae=new It,Ae.layers.enable(re),Ae.viewport=new st,N[re]=Ae),Ae.matrix.fromArray(Oe.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Oe.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),re===0&&(C.matrix.copy(Ae.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),de===!0&&C.cameras.push(Ae)}let te=i.enabledFeatures;if(te&&te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let re=h.getDepthInformation(le[0]);re&&re.isValid&&re.texture&&_.init(re,i.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let re=0;re<le.length;re++){let Oe=le[re].camera;if(Oe){let Ee=p[Oe];Ee||(Ee=new aa,p[Oe]=Ee);let Ae=h.getCameraImage(Oe);Ee.sourceTexture=Ae}}}}for(let le=0;le<w.length;le++){let de=S[le],te=w[le];de!==null&&te!==void 0&&te.update(de,j,c||a)}oe&&oe(k,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Re=new df;Re.setAnimationLoop(me),this.setAnimationLoop=function(k){oe=k},this.dispose=function(){}}},H_=new Ke,Sf=new Xe;Sf.set(-1,0,0,0,1,0,0,0,1);function W_(s,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,P0(s)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function i(_,p,M,E,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(_,p):p.isMeshLambertMaterial?(r(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(_,p),h(_,p)):p.isMeshPhongMaterial?(r(_,p),u(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(_,p),d(_,p),p.isMeshPhysicalMaterial&&f(_,p,T)):p.isMeshMatcapMaterial?(r(_,p),g(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),x(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?l(_,p,M,E):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===Ut&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===Ut&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let M=e.get(p),E=M.envMap,T=M.envMapRotation;E&&(_.envMap.value=E,_.envMapRotation.value.setFromMatrix4(H_.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Sf),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,M,E){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*M,_.scale.value=E*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function u(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function h(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function d(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function f(_,p,M){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=M.texture,_.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function x(_,p){let M=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(M.matrixWorld),_.nearDistance.value=M.shadow.camera.near,_.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function X_(s,e,t,n){let i={},r={};function a(M,E){let T=E.program;n.uniformBlockBinding(M,T,i[M.id])}function o(M,E){let T=i[M.id];T===void 0&&(g(M),T=l(M),i[M.id]=T,M.addEventListener("dispose",_));let w=E.program;n.updateUBOMapping(M,w);let S=e.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let E=s.createBuffer(),T=M.__size,w=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,T,w),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(M){let E=i[M.id],T=M.uniforms,w=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let S=0,m=T.length;S<m;S++){let b=T[S];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)u(b[L],S,L,w);else u(b,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,E,T,w){if(d(M,E,T,w)===!0){let S=M.__offset,m=M.value;if(Array.isArray(m)){let b=0;for(let L=0;L<m.length;L++){let R=m[L],P=x(R,!0);h(R,M.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,M.__data)}}function h(M,E,T){typeof M=="number"||typeof M=="boolean"?E[T]=M:M.isMatrix3?(E[T]=M.elements[0],E[T+1]=M.elements[1],E[T+2]=M.elements[2],E[T+3]=0,E[T+4]=M.elements[3],E[T+5]=M.elements[4],E[T+6]=M.elements[5],E[T+7]=0,E[T+8]=M.elements[6],E[T+9]=M.elements[7],E[T+10]=M.elements[8],E[T+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-T),T):M.toArray(E,T)}function d(M,E,T,w){let S=M.value,m=E+"_"+T;if(Array.isArray(S)){w[m]===void 0&&(w[m]=[]);let b=w[m],L=!1;for(let R=0;R<S.length;R++)f(S[R],b,R)===!0&&(L=!0);return L}return f(S,w,m)}function f(M,E,T){if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:ArrayBuffer.isView(M)?E[T]=M.slice():E[T]=M.clone(),!0;{let w=E[T];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return E[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function g(M){let E=M.uniforms,T=0,w=16;for(let m=0,b=E.length;m<b;m++){let L=Array.isArray(E[m])?E[m]:[E[m]];for(let R=0,P=L.length;R<P;R++){let N=L[R],C=Array.isArray(N.value)?N.value:[N.value],z=Array.isArray(E[m])||Array.isArray(N.value),G=T;for(let B=0,K=C.length;B<K;B++){let X=C[B],$=x(X,z),oe=T%w,me=oe%$.boundary,Re=oe+me;T+=me,Re!==0&&w-Re<$.storage&&(T+=w-Re),B===0&&(G=T),T+=$.storage}let U=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new U((T-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let S=T%w;return S>0&&(T+=w-S),M.__size=T,M.__cache={},this}function x(M,E){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function _(M){let E=M.target;E.removeEventListener("dispose",_),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:p}}var q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function Y_(){return fi===null&&(fi=new Xi(q_,16,16,$i,Zn),fi.name="DFG_LUT",fi.minFilter=Pt,fi.magFilter=Pt,fi.wrapS=Pn,fi.wrapT=Pn,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var nc=class{constructor(e={}){let{canvas:t=Ud(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Mn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,_=new Set([xl,_l,gl]),p=new Set([Mn,Kn,xr,Rs,fl,pl]),M=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,m=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,N=null,C=null,z=null,G=null;this._outputColorSpace=Bt;let U=0,B=0,K=null,X=-1,$=null,oe=new st,me=new st,Re=null,k=new we(0),j=0,le=t.width,de=t.height,te=1,ee=null,ge=null,re=new st(0,0,le,de),Oe=new st(0,0,le,de),Ee=!1,Ae=new qi,Pe=new Ko,Je=!1,ke=!1,Ye=new Ke,Mt=new O,ft=new st,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function Ft(){return K===null?te:1}let F=n;function Qt(y,D){return t.getContext(y,D)}let ct,_t,pe,At,ze,Ge,A,v,V,ie,Q,ne,ce,q,Z,fe,Te,I,J,se,ue,ve,ye;try{let y={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Me,!1),F===null){let D="webgl2";if(F=Qt(D,y),F===null)throw Qt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(y){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ve("WebGLRenderer: "+y.message),y}function He(){ct=new sg(F),ct.init(),ue=new z_(F,ct),_t=new Y2(F,ct,e,ue),pe=new B_(F,ct),_t.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),C=F.createFramebuffer(),z=F.createFramebuffer(),G=F.createFramebuffer(),At=new og(F),ze=new T_,Ge=new k_(F,ct,pe,ze,_t,ue,At),A=new ig(R),v=new ap(F),ve=new X2(F,v),V=new rg(F,v,At,ve),ie=new cg(F,V,v,ve,At),I=new lg(F,_t,Ge),Z=new K2(ze),Q=new b_(R,A,ct,_t,ve,Z),ne=new W_(R,ze),ce=new A_,q=new L_(ct),Te=new W2(R,A,pe,ie,g,l),fe=new O_(R,ie,_t),ye=new X_(F,At,_t,pe),J=new q2(F,ct,At),se=new ag(F,ct,At),At.programs=Q.programs,R.capabilities=_t,R.extensions=ct,R.properties=ze,R.renderLists=ce,R.shadowMap=fe,R.state=pe,R.info=At}x!==Mn&&(L=new hg(x,t.width,t.height,o,i,r));let ae=new J0(R,F);this.xr=ae,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=ct.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ct.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(y){y===void 0||y===te||(te=y,this.setSize(le,de,!1))},this.getSize=function(y){return y.set(le,de)},this.setSize=function(y,D,Y=!0){if(ae.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}le=y,de=D,t.width=Math.floor(y*te),t.height=Math.floor(D*te),Y===!0&&(t.style.width=y+"px",t.style.height=D+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(le*te,de*te).floor()},this.setDrawingBufferSize=function(y,D,Y){le=y,de=D,te=Y,t.width=Math.floor(y*Y),t.height=Math.floor(D*Y),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(x===Mn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(oe)},this.getViewport=function(y){return y.copy(re)},this.setViewport=function(y,D,Y,H){y.isVector4?re.set(y.x,y.y,y.z,y.w):re.set(y,D,Y,H),pe.viewport(oe.copy(re).multiplyScalar(Ft()).round())},this.getScissor=function(y){return y.copy(Oe)},this.setScissor=function(y,D,Y,H){y.isVector4?Oe.set(y.x,y.y,y.z,y.w):Oe.set(y,D,Y,H),pe.scissor(me.copy(Oe).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(y){pe.setScissorTest(Ee=y)},this.setOpaqueSort=function(y){ee=y},this.setTransparentSort=function(y){ge=y},this.getClearColor=function(y){return y.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,Y=!0){let H=0;if(y){let W=!1;if(K!==null){let _e=K.texture.format;W=_.has(_e)}if(W){let _e=K.texture.type,Ce=p.has(_e),xe=Te.getClearColor(),be=Te.getClearAlpha(),Be=xe.r,We=xe.g,it=xe.b;Ce?(M[0]=Be,M[1]=We,M[2]=it,M[3]=be,F.clearBufferuiv(F.COLOR,0,M)):(E[0]=Be,E[1]=We,E[2]=it,E[3]=be,F.clearBufferiv(F.COLOR,0,E))}else H|=F.COLOR_BUFFER_BIT}D&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),N=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),L!==null&&L.dispose(),Te.dispose(),ce.dispose(),q.dispose(),Ge.dispose(),ze.dispose(),A.dispose(),ie.dispose(),V.dispose(),ve.dispose(),ye.dispose(),Q.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Qu),ae.removeEventListener("sessionend",eh),is.stop()};function Ze(y){y.preventDefault(),Zr("WebGLRenderer: Context Lost."),P=!0}function Ne(){Zr("WebGLRenderer: Context Restored."),P=!1;let y=At.autoReset,D=fe.enabled,Y=fe.autoUpdate,H=fe.needsUpdate,W=fe.type;He(),At.autoReset=y,fe.enabled=D,fe.autoUpdate=Y,fe.needsUpdate=H,fe.type=W}function Me(y){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function $e(y){let D=y.target;D.removeEventListener("dispose",$e),Lt(D)}function Lt(y){kn(y),ze.remove(y)}function kn(y){let D=ze.get(y).programs;D!==void 0&&(D.forEach(function(Y){Q.releaseProgram(Y)}),(y.isShaderMaterial||y.isNodeMaterial)&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,Y,H,W,_e){D===null&&(D=Rt);let Ce=W.isMesh&&W.matrixWorld.determinantAffine()<0,xe=jf(y,D,Y,H,W);pe.setMaterial(H,Ce);let be=Y.index,Be=1;if(H.wireframe===!0){if(be=V.getWireframeAttribute(Y),be===void 0)return;Be=2}let We=Y.drawRange,it=Y.attributes.position,Le=We.start*Be,nt=(We.start+We.count)*Be;_e!==null&&(Le=Math.max(Le,_e.start*Be),nt=Math.min(nt,(_e.start+_e.count)*Be)),be!==null?(Le=Math.max(Le,0),nt=Math.min(nt,be.count)):it!=null&&(Le=Math.max(Le,0),nt=Math.min(nt,it.count));let Ct=nt-Le;if(Ct<0||Ct===1/0)return;ve.setup(W,H,xe,Y,be);let xt,gt=J;if(be!==null&&(xt=v.get(be),gt=se,gt.setIndex(xt)),W.isMesh)H.wireframe===!0?(pe.setLineWidth(H.wireframeLinewidth*Ft()),gt.setMode(F.LINES)):gt.setMode(F.TRIANGLES);else if(W.isLine){let en=H.linewidth;en===void 0&&(en=1),pe.setLineWidth(en*Ft()),W.isLineSegments?gt.setMode(F.LINES):W.isLineLoop?gt.setMode(F.LINE_LOOP):gt.setMode(F.LINE_STRIP)}else W.isPoints?gt.setMode(F.POINTS):W.isSprite&&gt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))gt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let en=W._multiDrawStarts,Ie=W._multiDrawCounts,cn=W._multiDrawCount,ut=be?v.get(be).bytesPerElement:1,ss=ze.get(H).currentProgram.getUniforms();for(let tn=0;tn<cn;tn++)ss.setValue(F,"_gl_DrawID",tn),gt.render(en[tn]/ut,Ie[tn])}else if(W.isInstancedMesh)gt.renderInstances(Le,Ct,W.count);else if(Y.isInstancedBufferGeometry){let en=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ie=Math.min(Y.instanceCount,en);gt.renderInstances(Le,Ct,Ie)}else gt.render(Le,Ct)};function ju(y,D,Y,H){N!==null&&y.isNodeMaterial&&N.setObject(H,y),Je===!0&&Z.setState(y,Y,!1),y.transparent===!0&&y.side===mn&&y.forceSinglePass===!1?(y.side=Ut,y.needsUpdate=!0,Pr(y,D,H),y.side=ci,y.needsUpdate=!0,Pr(y,D,H),y.side=mn):Pr(y,D,H)}this.compile=function(y,D,Y=null){Y===null&&(Y=y),N!==null&&N.renderStart(y,D,Y),S=q.get(Y),S.init(D),b.push(S),Y.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),y!==Y&&y.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),ke=this.localClippingEnabled,Je=Z.init(this.clippingPlanes,ke),Je===!0&&Z.setGlobalState(this.clippingPlanes,D),N!==null&&fe.render(S.state.shadowsArray,Y,D);let H=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let _e=W.material;if(_e)if(Array.isArray(_e))for(let Ce=0;Ce<_e.length;Ce++){let xe=_e[Ce];ju(xe,Y,D,W),H.add(xe)}else ju(_e,Y,D,W),H.add(_e)}),S=b.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(y,D,Y=null){let H=this.compile(y,D,Y);return new Promise(W=>{function _e(){if(H.forEach(function(Ce){let be=ze.get(Ce).currentProgram;(be===void 0||be.isReady())&&H.delete(Ce)}),H.size===0){W(y);return}setTimeout(_e,10)}ct.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let vc=null;function Jf(y){vc&&vc(y)}function Qu(){is.stop()}function eh(){is.start()}let is=new df;is.setAnimationLoop(Jf),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(y){vc=y,ae.setAnimationLoop(y),y===null?is.stop():is.start()},ae.addEventListener("sessionstart",Qu),ae.addEventListener("sessionend",eh),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(y,D);let Y=ae.enabled===!0&&ae.isPresenting===!0,H=L!==null&&(K===null||Y)&&L.begin(R,K);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(D),D=ae.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,D,K),S=q.get(y,b.length),S.init(D),S.state.textureUnits=Ge.getTextureUnits(),b.push(S),Ye.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Pe.setFromArrayCamera(D):Ae.setFromProjectionMatrix(Ye,Ln,D.reversedDepth),ke=this.localClippingEnabled,Je=Z.init(this.clippingPlanes,ke),w=ce.get(y,m.length),w.init(),m.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ce=R.xr.getDepthSensingMesh();Ce!==null&&yc(Ce,D,-1/0,R.sortObjects)}yc(y,D,0,R.sortObjects),w.finish(),N!==null&&N.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(ee,ge),Yt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Yt&&Te.addToRenderList(w,y),this.info.autoReset===!0&&this.info.reset(),Je===!0&&Z.beginShadows();let W=S.state.shadowsArray;if(fe.render(W,y,D),Je===!0&&Z.endShadows(),(H&&L.hasRenderPass())===!1){let Ce=w.opaque,xe=w.transmissive;if(S.setupLights(),D.isArrayCamera){let be=D.cameras;if(xe.length>0)for(let Be=0,We=be.length;Be<We;Be++){let it=be[Be];nh(Ce,xe,y,it)}Yt&&Te.render(y);for(let Be=0,We=be.length;Be<We;Be++){let it=be[Be];th(w,y,it,it.viewport)}}else xe.length>0&&nh(Ce,xe,y,D),Yt&&Te.render(y),th(w,y,D)}K!==null&&B===0&&(Ge.updateMultisampleRenderTarget(K),Ge.updateRenderTargetMipmap(K)),H&&L.end(R),y.isScene===!0&&y.onAfterRender(R,y,D),ve.resetDefaultState(),X=-1,$=null,b.pop(),b.length>0?(S=b[b.length-1],Ge.setTextureUnits(S.state.textureUnits),Je===!0&&Z.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,N!==null&&N.renderEnd()};function yc(y,D,Y,H){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){let Ce=D.isArrayCamera?Pe:Ae;if(!y.frustumCulled||y.intersectsFrustum(Ce)){H&&ft.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ye);let xe=ie.update(y),be=y.material;be.visible&&w.push(y,xe,be,Y,ft.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let Ce=D.isArrayCamera?Pe:Ae;if(!y.frustumCulled||y.intersectsFrustum(Ce)){let xe=ie.update(y),be=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ft.copy(y.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),ft.copy(xe.boundingSphere.center)),ft.applyMatrix4(y.matrixWorld).applyMatrix4(Ye)),Array.isArray(be)){let Be=xe.groups;for(let We=0,it=Be.length;We<it;We++){let Le=Be[We],nt=be[Le.materialIndex];nt&&nt.visible&&w.push(y,xe,nt,Y,ft.z,Le,D)}}else be.visible&&w.push(y,xe,be,Y,ft.z,null,D)}}}let _e=y.children;for(let Ce=0,xe=_e.length;Ce<xe;Ce++)yc(_e[Ce],D,Y,H)}function th(y,D,Y,H){let{opaque:W,transmissive:_e,transparent:Ce}=y;S.setupLightsView(Y),Je===!0&&Z.setGlobalState(R.clippingPlanes,Y),H&&pe.viewport(oe.copy(H)),W.length>0&&eo(W,D,Y),_e.length>0&&eo(_e,D,Y),Ce.length>0&&eo(Ce,D,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function nh(y,D,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Le=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new An(1,1,{generateMipmaps:!0,type:Le?Zn:Mn,minFilter:Un,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let _e=S.state.transmissionRenderTarget[H.id],Ce=H.viewport||oe;_e.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);let xe=R.getRenderTarget(),be=R.getActiveCubeFace(),Be=R.getActiveMipmapLevel();R.setRenderTarget(_e),R.getClearColor(k),j=R.getClearAlpha(),j<1&&R.setClearColor(16777215,.5),R.clear(),Yt&&Te.render(Y);let We=R.toneMapping;R.toneMapping=ui;let it=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),Je===!0&&Z.setGlobalState(R.clippingPlanes,H),eo(y,Y,H),Ge.updateMultisampleRenderTarget(_e),Ge.updateRenderTargetMipmap(_e),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let nt=0,Ct=D.length;nt<Ct;nt++){let xt=D[nt],{object:gt,geometry:en,material:Ie,group:cn}=xt;if(Ie.side===mn&&gt.layers.test(H.layers)){let ut=Ie.side;Ie.side=Ut,Ie.needsUpdate=!0,ih(gt,Y,H,en,Ie,cn),Ie.side=ut,Ie.needsUpdate=!0,Le=!0}}Le===!0&&(Ge.updateMultisampleRenderTarget(_e),Ge.updateRenderTargetMipmap(_e))}R.setRenderTarget(xe,be,Be),R.setClearColor(k,j),it!==void 0&&(H.viewport=it),R.toneMapping=We}function eo(y,D,Y){let H=D.isScene===!0?D.overrideMaterial:null;for(let W=0,_e=y.length;W<_e;W++){let Ce=y[W],{object:xe,geometry:be,group:Be}=Ce,We=Ce.material;We.allowOverride===!0&&H!==null&&(We=H),xe.layers.test(Y.layers)&&ih(xe,D,Y,be,We,Be)}}function ih(y,D,Y,H,W,_e){N!==null&&W.isNodeMaterial&&N.setObject(y,W),y.onBeforeRender(R,D,Y,H,W,_e),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(R,D,Y,H,y,_e),W.transparent===!0&&W.side===mn&&W.forceSinglePass===!1?(W.side=Ut,W.needsUpdate=!0,R.renderBufferDirect(Y,D,H,W,y,_e),W.side=ci,W.needsUpdate=!0,R.renderBufferDirect(Y,D,H,W,y,_e),W.side=mn):R.renderBufferDirect(Y,D,H,W,y,_e),y.onAfterRender(R,D,Y,H,W,_e)}function sh(y){let D=0;for(let Y of y)Y.texture!==null&&D++;return D}function Pr(y,D,Y){D.isScene!==!0&&(D=Rt);let H=ze.get(y),W=S.state.lights,_e=S.state.shadowsArray,Ce=W.state.version,xe=Q.getParameters(y,W.state,_e,D,Y,S.state.lightProbeGridArray),be=Q.getProgramCacheKey(xe),Be=H.programs;H.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let We=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;H.envMap=A.get(y.envMap||H.environment,We),H.envMapRotation=H.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Be===void 0&&(y.addEventListener("dispose",$e),Be=new Map,H.programs=Be,H.programVariants=new Map);let it=Be.get(be);if(it!==void 0){if(H.currentProgram===it&&H.lightsStateVersion===Ce)return ah(y,xe),it}else xe.uniforms=Q.getUniforms(y),N!==null&&y.isNodeMaterial&&N.build(y,Y,xe),y.onBeforeCompile(xe,R),it=Q.acquireProgram(xe,be),Be.set(be,it),H.uniforms=xe.uniforms;let Le=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Le.clippingPlanes=Z.uniform),ah(y,xe),H.needsLights=e1(y),H.lightsStateVersion=Ce,H.needsLights&&(Le.ambientLightColor.value=W.state.ambient,Le.sunLights.value=W.state.sun,Le.sunLightShadows.value=W.state.sunShadow,Le.directionalLights.value=W.state.directional,Le.directionalLightShadows.value=W.state.directionalShadow,Le.spotLights.value=W.state.spot,Le.spotLightShadows.value=W.state.spotShadow,Le.rectAreaLights.value=W.state.rectArea,Le.ltc_1.value=W.state.rectAreaLTC1,Le.ltc_2.value=W.state.rectAreaLTC2,Le.pointLights.value=W.state.point,Le.pointLightShadows.value=W.state.pointShadow,Le.hemisphereLights.value=W.state.hemi,Le.sunShadowMatrix.value=W.state.sunShadowMatrix,Le.sunShadowCascade.value=W.state.sunShadowCascade,Le.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Le.spotLightMatrix.value=W.state.spotLightMatrix,Le.spotLightMap.value=W.state.spotLightMap,Le.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=sh(S.state.lightProbeGridArray),H.currentProgram=it,H.uniformsList=null,it}function $f(y,D,Y,H,W){let _e=ze.get(y),Ce=_e.currentProgram.id+","+H+","+W,xe=_e.programVariants.get(Ce);return xe===void 0?(xe=Pr(y,D,Y),_e.programVariants.set(Ce,xe)):(_e.currentProgram=xe,_e.uniformsList=null,_e.outputColorSpace=H,_e.toneMapping=W),xe}function rh(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=yr.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function ah(y,D){let Y=ze.get(y);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function jf(y,D,Y,H,W){D.isScene!==!0&&(D=Rt),Ge.resetTextureUnits();let _e=D.fog,Ce=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,xe=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Qe.workingColorSpace,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Be=A.get(H.envMap||Ce,be),We=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,it=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Le=!!Y.morphAttributes.position,nt=!!Y.morphAttributes.normal,Ct=!!Y.morphAttributes.color,xt=ui;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(xt=R.toneMapping);let gt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,en=gt!==void 0?gt.length:0,Ie=ze.get(H),cn=S.state.lights;if(Je===!0&&(ke===!0||y!==$)){let St=y===$&&H.id===X;Z.setState(H,y,St)}let ut=!1,ss=!1;H.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==cn.state.version||W.isBatchedMesh&&Ie.batching===!1||!W.isBatchedMesh&&Ie.batching===!0||W.isBatchedMesh&&Ie.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ie.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ie.instancing===!1||!W.isInstancedMesh&&Ie.instancing===!0||W.isSkinnedMesh&&Ie.skinning===!1||!W.isSkinnedMesh&&Ie.skinning===!0||W.isInstancedMesh&&Ie.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ie.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ie.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ie.instancingMorph===!1&&W.morphTexture!==null||Ie.envMap!==Be||H.fog===!0&&Ie.fog!==_e||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Z.numPlanes||Ie.numIntersection!==Z.numIntersection)||Ie.vertexAlphas!==We||Ie.vertexTangents!==it||Ie.morphTargets!==Le||Ie.morphNormals!==nt||Ie.morphColors!==Ct||Ie.morphTargetsCount!==en||Ie.numLightProbeGrids!==sh(S.state.lightProbeGridArray)?ut=!0:(Ie.outputColorSpace!==xe||Ie.toneMapping!==xt)&&(ss=!0):(ut=!0,Ie.__version=H.version);let tn=Ie.currentProgram;(ut===!0||ss===!0)&&(tn=ss===!0?$f(H,D,W,xe,xt):Pr(H,D,W),N&&H.isNodeMaterial&&N.onUpdateProgram(H,tn,Ie));let to=!1,Bi=!1,rs=!1,lt=tn.getUniforms(),Kt=Ie.uniforms;if(pe.useProgram(tn.program)&&(to=!0,Bi=!0,rs=!0),H.id!==X&&(X=H.id,Bi=!0),to||$!==y){pe.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),lt.setValue(F,"projectionMatrix",y.projectionMatrix),lt.setValue(F,"viewMatrix",y.matrixWorldInverse);let Ot=lt.map.cameraPosition;Ot!==void 0&&Ot.setValue(F,Mt.setFromMatrixPosition(y.matrixWorld)),_t.logarithmicDepthBuffer&&lt.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&lt.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),$!==y&&($=y,Bi=!0,rs=!0)}if(Ie.needsLights&&(cn.state.sunShadowMap.length>0&&lt.setValue(F,"sunShadowMap",cn.state.sunShadowMap,Ge),cn.state.directionalShadowMap.length>0&&lt.setValue(F,"directionalShadowMap",cn.state.directionalShadowMap,Ge),cn.state.spotShadowMap.length>0&&lt.setValue(F,"spotShadowMap",cn.state.spotShadowMap,Ge),cn.state.pointShadowMap.length>0&&lt.setValue(F,"pointShadowMap",cn.state.pointShadowMap,Ge)),W.isSkinnedMesh){lt.setOptional(F,W,"bindMatrix"),lt.setOptional(F,W,"bindMatrixInverse");let St=W.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),lt.setValue(F,"boneTexture",St.boneTexture,Ge))}W.isBatchedMesh&&(lt.setOptional(F,W,"batchingTexture"),lt.setValue(F,"batchingTexture",W._matricesTexture,Ge),lt.setOptional(F,W,"batchingIdTexture"),lt.setValue(F,"batchingIdTexture",W._indirectTexture,Ge),lt.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&lt.setValue(F,"batchingColorTexture",W._colorsTexture,Ge));let zn=Y.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&I.update(W,Y,tn),(Bi||Ie.receiveShadow!==W.receiveShadow)&&(Ie.receiveShadow=W.receiveShadow,lt.setValue(F,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(Kt.envMapIntensity.value=D.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=Y_()),Bi){if(lt.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ie.needsLights&&Qf(Kt,rs),_e&&H.fog===!0&&ne.refreshFogUniforms(Kt,_e),ne.refreshMaterialUniforms(Kt,H,te,de,S.state.transmissionRenderTarget[y.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let St=T,Ot=0;for(let $n of S.state.lightProbeGridArray)$n.texture!==null&&(St.textures[Ot]=$n.texture,St.min[Ot]=$n.boundingBox.min,St.max[Ot]=$n.boundingBox.max,St.resolution[Ot]=$n.resolution,St.intensity[Ot]=$n.intensity,Ot++);for(let $n in St)St[$n].length=Ot;Kt.probesSH.value=St.textures,Kt.probesMin.value=St.min,Kt.probesMax.value=St.max,Kt.probesResolution.value=St.resolution,Kt.probesIntensity.value=St.intensity}yr.upload(F,rh(Ie),Kt,Ge)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(yr.upload(F,rh(Ie),Kt,Ge),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&lt.setValue(F,"center",W.center),lt.setValue(F,"modelViewMatrix",W.modelViewMatrix),lt.setValue(F,"normalMatrix",W.normalMatrix),lt.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let St=H.uniformsGroups;for(let Ot=0,$n=St.length;Ot<$n;Ot++){let lh=St[Ot];ye.update(lh,tn),ye.bind(lh,tn)}}return tn}function Qf(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function e1(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(y,D,Y){let H=ze.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ze.get(y.texture).__webglTexture=D,ze.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let Y=ze.get(y);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,Y=0){K=y,U=D,B=Y;let H=null,W=!1,_e=!1;if(y){let xe=ze.get(y);if(xe.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(F.FRAMEBUFFER,xe.__webglFramebuffer),oe.copy(y.viewport),me.copy(y.scissor),Re=y.scissorTest,pe.viewport(oe),pe.scissor(me),pe.setScissorTest(Re),X=-1;return}else if(xe.__webglFramebuffer===void 0)Ge.setupRenderTarget(y);else if(xe.__hasExternalTextures)Ge.rebindTextures(y,ze.get(y.texture).__webglTexture,ze.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let We=y.depthTexture;if(xe.__boundDepthTexture!==We){if(We!==null&&ze.has(We)&&(y.width!==We.image.width||y.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(y)}}let be=y.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(_e=!0);let Be=ze.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Be[D])?H=Be[D][Y]:H=Be[D],W=!0):y.samples>0&&Ge.useMultisampledRTT(y)===!1?H=ze.get(y).__webglMultisampledFramebuffer:Array.isArray(Be)?H=Be[Y]:H=Be,oe.copy(y.viewport),me.copy(y.scissor),Re=y.scissorTest}else oe.copy(re).multiplyScalar(te).round(),me.copy(Oe).multiplyScalar(te).round(),Re=Ee;if(Y!==0&&(H=C),pe.bindFramebuffer(F.FRAMEBUFFER,H)&&pe.drawBuffers(y,H),pe.viewport(oe),pe.scissor(me),pe.setScissorTest(Re),W){let xe=ze.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,xe.__webglTexture,Y)}else if(_e){let xe=D;for(let be=0;be<y.textures.length;be++){let Be=ze.get(y.textures[be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+be,Be.__webglTexture,Y,xe)}}else if(y!==null&&Y!==0){let xe=ze.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xe.__webglTexture,Y)}X=-1};function oh(y){let D=ze.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=_t.textureFormatReadable(y.format),D.__typeReadable=_t.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,Y,H,W,_e,Ce,xe=0){if(!(y&&y.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ze.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce]),Array.isArray(be)&&(be=be[0]),be){let Be=pe.getBoundFramebuffer(F.READ_FRAMEBUFFER);pe.bindFramebuffer(F.READ_FRAMEBUFFER,be);try{let We=y.textures[xe],it=We.format,Le=We.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);let nt=oh(We);if(nt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-H&&Y>=0&&Y<=y.height-W&&F.readPixels(D,Y,H,W,ue.convert(it),ue.convert(Le),_e)}finally{pe.bindFramebuffer(F.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(y,D,Y,H,W,_e,Ce,xe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ze.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce]),Array.isArray(be)&&(be=be[0]),be)if(D>=0&&D<=y.width-H&&Y>=0&&Y<=y.height-W){let Be=pe.getBoundFramebuffer(F.READ_FRAMEBUFFER);pe.bindFramebuffer(F.READ_FRAMEBUFFER,be);let We=y.textures[xe],it=We.format,Le=We.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);let nt=oh(We);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ct),F.bufferData(F.PIXEL_PACK_BUFFER,_e.byteLength,F.STREAM_READ),F.readPixels(D,Y,H,W,ue.convert(it),ue.convert(Le),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(F.READ_FRAMEBUFFER,Be);let xt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Od(F,xt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_e),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ct),F.deleteSync(xt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(y.image.width*H),_e=Math.floor(y.image.height*H),Ce=D!==null?D.x:0,xe=D!==null?D.y:0;Ge.setTexture2D(y,0),pe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Ce,xe,W,_e),pe.unbindTexture()},this.copyTextureToTexture=function(y,D,Y=null,H=null,W=0,_e=0){let Ce,xe,be,Be,We,it,Le,nt,Ct,xt=y.isCompressedTexture?y.mipmaps[_e]:y.image;if(Y!==null)Ce=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,be=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,We=Y.min.y,it=Y.isBox3?Y.min.z:0;else{let lt=Math.pow(2,-W);Ce=Math.floor(y.width*lt),xe=Math.floor(y.height*lt),y.isDataArrayTexture?be=xt.depth:y.isData3DTexture?be=Math.floor(xt.depth*lt):be=1,Be=0,We=0,it=0}H!==null?(Le=H.x,nt=H.y,Ct=H.z):(Le=0,nt=0,Ct=0);let gt=ue.convert(D.format),en=ue.convert(D.type),Ie;D.isData3DTexture?(Ge.setTexture3D(D,0),Ie=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ge.setTexture2DArray(D,0),Ie=F.TEXTURE_2D_ARRAY):(Ge.setTexture2D(D,0),Ie=F.TEXTURE_2D),pe.activeTexture(F.TEXTURE0),pe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),pe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),pe.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let cn=pe.getParameter(F.UNPACK_ROW_LENGTH),ut=pe.getParameter(F.UNPACK_IMAGE_HEIGHT),ss=pe.getParameter(F.UNPACK_SKIP_PIXELS),tn=pe.getParameter(F.UNPACK_SKIP_ROWS),to=pe.getParameter(F.UNPACK_SKIP_IMAGES);pe.pixelStorei(F.UNPACK_ROW_LENGTH,xt.width),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xt.height),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,Be),pe.pixelStorei(F.UNPACK_SKIP_ROWS,We),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,it);let Bi=y.isDataArrayTexture||y.isData3DTexture,rs=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let lt=ze.get(y),Kt=ze.get(D),zn=ze.get(lt.__renderTarget),St=ze.get(Kt.__renderTarget);pe.bindFramebuffer(F.READ_FRAMEBUFFER,zn.__webglFramebuffer),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ot=0;Ot<be;Ot++)Bi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(y).__webglTexture,W,it+Ot),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(D).__webglTexture,_e,Ct+Ot)),F.blitFramebuffer(Be,We,Be+Ce,We+xe,Le,nt,Le+Ce,nt+xe,F.DEPTH_BUFFER_BIT,F.NEAREST);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||ze.has(y)){let lt=ze.get(y),Kt=ze.get(D);pe.bindFramebuffer(F.READ_FRAMEBUFFER,z),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let zn=0;zn<be;zn++)Bi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,lt.__webglTexture,W,it+zn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,lt.__webglTexture,W),rs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.__webglTexture,_e,Ct+zn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Kt.__webglTexture,_e),W!==0?F.blitFramebuffer(Be,We,Be+Ce,We+xe,Le,nt,Le+Ce,nt+xe,F.COLOR_BUFFER_BIT,F.NEAREST):rs?F.copyTexSubImage3D(Ie,_e,Le,nt,Ct+zn,Be,We,Ce,xe):F.copyTexSubImage2D(Ie,_e,Le,nt,Be,We,Ce,xe);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else rs?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(Ie,_e,Le,nt,Ct,Ce,xe,be,gt,en,xt.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(Ie,_e,Le,nt,Ct,xt.width,xt.height,be,gt,xt.data):F.texSubImage3D(Ie,_e,Le,nt,Ct,Ce,xe,be,gt,en,xt):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_e,Le,nt,Ce,xe,gt,en,xt.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_e,Le,nt,xt.width,xt.height,gt,xt.data):F.texSubImage2D(F.TEXTURE_2D,_e,Le,nt,Ce,xe,gt,en,xt);pe.pixelStorei(F.UNPACK_ROW_LENGTH,cn),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ut),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,ss),pe.pixelStorei(F.UNPACK_SKIP_ROWS,tn),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,to),_e===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(Ie),pe.unbindTexture()},this.initRenderTarget=function(y){ze.get(y).__webglFramebuffer===void 0&&Ge.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ge.setTextureCube(y,0):y.isData3DTexture?Ge.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ge.setTexture2DArray(y,0):Ge.setTexture2D(y,0),pe.unbindTexture()},this.resetState=function(){U=0,B=0,K=null,pe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var K_=new Float64Array(1),uM=new Int32Array(K_.buffer);function $0(s,e){if(e===S0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===vr||e===Ca){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===vr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function rc(s){let e=new Map,t=new Map,n=s.clone();return bf(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function bf(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)bf(s.children[n],e.children[n],t)}var ac=class extends oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new oc(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new oc(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new xu(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ui.extractUrlBase(e);a=Ui.resolveURL(c,this.path)}else a=Ui.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new dr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Rf){try{a[tt.KHR_BINARY_GLTF]=new vu(e)}catch(h){i&&i(h);return}r=JSON.parse(a[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Au(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case tt.KHR_MATERIALS_UNLIT:a[h]=new nu;break;case tt.KHR_DRACO_MESH_COMPRESSION:a[h]=new yu(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:a[h]=new Mu;break;case tt.KHR_MESH_QUANTIZATION:a[h]=new Su;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Z_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Et(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tu=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new we(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],hn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new li(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ma(u),c.distance=h;break;case"spot":c=new pa(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),mi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},nu=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(e,t,n){let i=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],hn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Bt))}return Promise.all(i)}},iu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},su=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Et(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(r,r)}return Promise.all(i)}},ru=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Et(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},au=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Et(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Et(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},lu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Et(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],hn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Bt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},cu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Et(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},uu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Et(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(r[0],r[1],r[2],hn),Promise.all(i)}},hu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return Et(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},du=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Et(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(r[0],r[1],r[2],hn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Bt)),Promise.all(i)}},fu=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return Et(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},pu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Et(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},mu=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},gu=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},_u=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},oc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},xu=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==On.TRIANGLES&&c.mode!==On.TRIANGLE_STRIP&&c.mode!==On.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let x=new Ke,_=new O,p=new kt,M=new O(1,1,1),E=new Ei(g.geometry,g.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&_.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,w),l.SCALE&&M.fromBufferAttribute(l.SCALE,w),E.setMatrixAt(w,x.compose(_,p,M));let T=null;for(let w in l)if(w==="_COLOR_0"){let S=l[w];E.instanceColor=new Ai(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(T===null){let m=E.geometry;T=new yt,T.name=m.name;for(let b in m.attributes)T.setAttribute(b,m.attributes[b]);for(let b in m.morphAttributes)T.morphAttributes[b]=m.morphAttributes[b];m.index!==null&&T.setIndex(m.index),T.morphTargetsRelative=m.morphTargetsRelative;for(let b of m.groups)T.addGroup(b.start,b.count,b.materialIndex);m.boundingBox!==null&&(T.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(T.boundingSphere=m.boundingSphere.clone()),T.drawRange.start=m.drawRange.start,T.drawRange.count=m.drawRange.count,T.userData=Object.assign({},m.userData),E.geometry=T}let S=l[w];T.setAttribute(w,new Ai(S.array,S.itemSize,S.normalized))}bt.prototype.copy.call(E,g),this.parser.assignFinalMaterial(E),f.push(E)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Rf="glTF",Ua=12,Tf={JSON:1313821514,BIN:5130562},vu=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ua),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ua,r=new DataView(e,Ua),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Tf.JSON){let c=new Uint8Array(e,Ua+a,o);this.content=n.decode(c)}else if(l===Tf.BIN){let c=Ua+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},yu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Tu[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Tu[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=br[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],_=l[g];_!==void 0&&(x.normalized=_)}h(f)},o,c,hn,d)})})}},Mu=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Su=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},lc=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,_=-2*f+3*d,p=f-d,M=1-_,E=p-d+h;for(let T=0;T!==o;T++){let w=a[x+T+o],S=a[x+T+l]*u,m=a[g+T+o],b=a[g+T]*u;r[T]=M*w+E*S+_*m+p*b}return r}},J_=new kt,bu=class extends lc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return J_.fromArray(r).normalize().toArray(r),r}},On={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wf={9728:vt,9729:Pt,9984:_r,9985:hl,9986:Ma,9987:Un},Af={33071:Pn,33648:tr,10497:ti},j0={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$_={CUBICSPLINE:void 0,LINEAR:ps,STEP:fs},Q0={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function j_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),s.DefaultMaterial}function Is(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Q_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function ex(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tx(s){let e,t=s.extensions&&s.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+eu(t.attributes):e=s.indices+":"+eu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+eu(s.targets[n]);return e}function eu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function wu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ix=new Ke,Au=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Z_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new da(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ga(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new dr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Is(r,o,i),mi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Ui.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=j0[i.type],o=br[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new zt(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=j0[i.type],c=br[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,_;if(f&&f!==h){let p=Math.floor(d/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,E=t.cache.get(M);E||(x=new c(o,p*f,i.count*f/u),E=new gs(x,f/u),t.cache.add(M,E)),_=new Wi(E,l,d%f/u,g)}else o===null?x=new c(i.count*l):x=new c(o,d,i.count*l),_=new zt(x,l,g);if(i.sparse!==void 0){let p=j0.SCALAR,M=br[i.sparse.indices.componentType],E=i.sparse.indices.byteOffset||0,T=i.sparse.values.byteOffset||0,w=new M(a[1],E,i.sparse.count*p),S=new c(a[2],T,i.sparse.count*l);o!==null&&(_=new zt(_.array.slice(),_.itemSize,_.normalized)),_.normalized=!1;for(let m=0,b=w.length;m<b;m++){let L=w[m];if(_.setX(L,S[m*l]),l>=2&&_.setY(L,S[m*l+1]),l>=3&&_.setZ(L,S[m*l+2]),l>=4&&_.setW(L,S[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}_.normalized=g}return _})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=wf[d.magFilter]||Pt,u.minFilter=wf[d.minFilter]||Un,u.wrapS=Af[d.wrapS]||ti,u.wrapT=Af[d.wrapT]||ti,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==vt&&u.minFilter!==Pt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,g){let x=f;t.isImageBitmapLoader===!0&&(x=function(_){let p=new Gt(_);p.needsUpdate=!0,f(p)}),t.load(Ui.resolveURL(d,r.path),x,void 0,g)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),mi(d,a),d.userData.mimeType=a.mimeType||nx(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ki,$t.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Yi,$t.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Zt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let h=i[tt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new we(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],hn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Bt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=mn);let u=r.alphaMode||Q0.OPAQUE;if(u===Q0.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Q0.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Dt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new De(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Dt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Dt){let h=r.emissiveFactor;o.emissive=new we().setRGB(h[0],h[1],h[2],hn)}return r.emissiveTexture!==void 0&&a!==Dt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Bt)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),mi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Is(i,h,r),h})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Ef(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=tx(c),h=i[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Ef(new yt,c,t),c.mode===On.TRIANGLE_STRIP?d=d.then(f=>$0(f,Ca)):c.mode===On.TRIANGLE_FAN&&(d=d.then(f=>$0(f,vr))),i[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?j_(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],_=a[f],p,M=c[f];if(_.mode===On.TRIANGLES||_.mode===On.TRIANGLE_STRIP||_.mode===On.TRIANGLE_FAN||_.mode===void 0){let E=r.isSkinnedMesh===!0,T=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");E&&T===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=E&&T?new ea(x,M):new qe(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(_.mode===On.LINES)p=new na(x,M);else if(_.mode===On.LINE_STRIP)p=new Ri(x,M);else if(_.mode===On.LINE_LOOP)p=new ia(x,M);else if(_.mode===On.POINTS)p=new xs(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+_.mode);Object.keys(p.geometry.morphAttributes).length>0&&ex(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),mi(p,r),_.extensions&&Is(i,p,_),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Is(i,h[0],r),h[0];let d=new ht;r.extensions&&Is(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new It($l.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ts(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new Ke;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ta(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],g=i.samplers[f.sampler],x=f.target,_=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,M=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",_)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],_=h[4],p=[];for(let E=0,T=d.length;E<T;E++){let w=d[E],S=f[E],m=g[E],b=x[E],L=_[E];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let R=n._createAnimationTracks(w,S,m,b,L);if(R)for(let P=0;P<R.length;P++)p.push(R[P])}let M=new Ms(r,void 0,p);return mi(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ix)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,g=h[0];u.pivot=new O().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new hr:c.length>1?u=new ht:c.length===1?u=c[0]:u=new bt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),mi(u,r),r.extensions&&Is(n,u,r),r.matrix!==void 0){let h=new Ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ht;n.name&&(r.name=i.createUniqueName(n.name)),mi(r,n),n.extensions&&Is(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(rc(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof $t||d instanceof Gt)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Qi[r.path]===Qi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Qi[r.path]){case Qi.weights:u=Li;break;case Qi.rotation:u=Ni;break;case Qi.translation:case Qi.scale:u=Zi;break;default:n.itemSize===1?u=Li:u=Zi;break}let h=i.interpolation!==void 0?$_[i.interpolation]:ps,d=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let x=new u(l[f]+"."+Qi[r.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=wu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ni?bu:lc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function sx(s,e,t){let n=e.attributes,i=new En;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),o.normalized){let u=wu(br[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new O,l=new O;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=wu(br[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new vn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Ef(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Tu[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Qe.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),mi(s,e),sx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Q_(s,e.targets,t):s})}var Pf=new O(-.62,.58,.53).normalize(),cc=s=>()=>(s=s*16807%2147483647,s/2147483647),Eu=(s="255,255,255")=>{let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,31);return n.addColorStop(0,`rgba(${s},1)`),n.addColorStop(.45,`rgba(${s},.55)`),n.addColorStop(1,`rgba(${s},0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new vs(e)},Cf=()=>new qe(new ri(180,24,16),new Dn({side:Ut,depthWrite:!1,fog:!1,uniforms:{z:{value:Pf}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 z;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 v=normalize(d);float y=clamp(v.y,-.2,1.);vec3 c=mix(vec3(.80,.90,.98),vec3(.33,.60,.90),smoothstep(.0,.42,y));c=mix(c,vec3(.12,.34,.70),smoothstep(.35,1.,y));vec2 q=v.xz/(abs(v.y)+.18)*1.3;float w=n(q*1.4)*.55+n(q*3.1)*.3+n(q*7.)*.15;c=mix(c,vec3(1.),smoothstep(.56,.86,w)*smoothstep(.02,.22,v.y)*.55);float s=max(0.,dot(v,z));c+=vec3(1.,.93,.78)*(pow(s,600.)*1.4+pow(s,24.)*.22);gl_FragColor=vec4(c,1.);}`}));function rx(s){let e=cc(4711),t=Float32Array.from({length:65536},()=>e()),n=(P,N)=>t[(P&255)<<8|N&255],i=(P,N)=>{let C=Math.floor(P),z=Math.floor(N),G=P-C,U=N-z,B=G*G*G*(G*(G*6-15)+10),K=U*U*U*(U*(U*6-15)+10);return(n(C,z)*(1-B)+n(C+1,z)*B)*(1-K)+(n(C,z+1)*(1-B)+n(C+1,z+1)*B)*K},r=(P,N)=>{let C=1,z=1/26,G=0,U=1,B=0;for(let K=0;K<5;K++){let X=1-Math.abs(i(P*z+K*17.3+40,N*z+K*9.1+40)*2-1);X*=X,G+=X*C*U,B+=C,U=Math.min(1,X*1.6+.15),C*=.5,z*=2.07}return G/B},a=(P,N,C)=>(C=Math.max(0,Math.min(1,(C-P)/(N-P))),C*C*(3-2*C)),o=Math.tan(s),l=(P,N)=>{let C=Math.hypot(P,N),z=a(-20,60,N),G=N<0?-N*o:-Math.min(15,N*o),U=a(44,92,C);return G-2.2+U*(1+z*3)+U*Math.pow(r(P,N),1.25)*(14+z*8)},c=210,u=22,h=[],d=[],f=[];for(let P=0;P<=u;P++){let N=44+62*Math.pow(P/u,.92);f.push(Array.from({length:c+1},(C,z)=>{let G=(z%c+P%2*.5)/c*6.28318,U=Math.sin(G)*N,B=Math.cos(G)*N;return[U,l(U,B),B,N]}))}let g=new we("#ffffff"),x=new we("#a9c3e6"),_=new we("#5c6b88"),p=new we("#8f9bb2"),M=new we("#2f5f66"),E=new we("#c3d9f0"),T=new we,w=new we,S=[],m=[],b=new O,L=(P,N,C)=>{for(let Re=0;Re<3;Re++)S[Re]=N[Re]-P[Re],m[Re]=C[Re]-P[Re];b.set(S[1]*m[2]-S[2]*m[1],S[2]*m[0]-S[0]*m[2],S[0]*m[1]-S[1]*m[0]).normalize(),b.y<0&&b.negate();let z=Math.max(0,b.dot(Pf)),G=(P[0]+N[0]+C[0])/3,U=(P[2]+N[2]+C[2])/3,B=(P[1]+N[1]+C[1])/3,K=(P[3]+N[3]+C[3])/3,X=B-(U<0?-U*o:-Math.min(15,U*o)),$=a(.02,.62,z);T.copy(x).lerp(g,$);let oe=a(.6,.4,b.y+(i(G*.5+90,U*.5+90)-.5)*.34);w.copy(_).lerp(p,$),T.lerp(w,oe*.86);let me=a(5.5,2.5,X+(i(G*.35+7,U*.35+7)-.5)*7)*a(.36,.52,i(G*.22+31,U*.22+31)*.6+i(G*.7+3,U*.7+3)*.4);T.lerp(w.copy(M).lerp(E,.1+.2*$),me*.8),K<64&&T.lerp(w.set("#eaf2ff"),a(64,48,K)*.8*(1-me)),T.lerp(E,.08+.26*a(55,105,K));for(let Re of[P,N,C])h.push(Re[0],Re[1],Re[2]),d.push(T.r,T.g,T.b)};for(let P=0;P<u;P++)for(let N=0;N<c;N++){let C=f[P][N],z=f[P][N+1],G=f[P+1][N],U=f[P+1][N+1];P%2?(L(C,z,U),L(C,U,G)):(L(C,z,G),L(z,U,G))}let R=new yt;return R.setAttribute("position",new ot(h,3)),R.setAttribute("color",new ot(d,3)),new qe(R,new Dt({vertexColors:!0,fog:!1,side:mn}))}function If(s){let e=cc(s),t=[],n=[],i=new we("#2f6654"),r=new we("#1f4a43"),a=new we("#f7fbff"),o=new we("#5a4030"),l=new we,c=(h,d)=>{t.push(...h),n.push(d.r,d.g,d.b)};for(let h=0;h<6;h++){let d=h/6*6.283,f=(h+1)/6*6.283,g=[Math.cos(d)*.035,0,Math.sin(d)*.035],x=[Math.cos(f)*.035,0,Math.sin(f)*.035],_=[g[0]*.7,.2,g[2]*.7],p=[x[0]*.7,.2,x[2]*.7];[g,_,x,x,_,p].forEach(M=>c(M,o))}for(let h=0;h<6;h++){let d=.13+h*.135,f=d+.27-h*.012,g=.27*(1-h/6.6),x=16,_=[0,Math.min(1,f),0],p=Array.from({length:x},(M,E)=>{let T=(E+h*.5)/x*6.283,w=E%2?.7:1,S=.92+e()*.16;return[Math.cos(T)*g*w*S,d-(E%2?-.028:.022)*(1+e()*.5),Math.sin(T)*g*w*S]});for(let M=0;M<x;M++){let E=p[M],T=p[(M+1)%x],w=e()<.55,S=P=>[P[0]*.42,P[1]+(_[1]-P[1])*.62,P[2]*.42],m=S(E),b=S(T),L=l.copy(i).lerp(a,w?.72:.1).clone(),R=l.copy(i).lerp(a,w?.95:.32).clone();c(E,L),c(m,R),c(T,L),c(T,L),c(m,R),c(b,R),c(m,R),c(_,h>3?a:R),c(b,R),c([0,d+.05,0],r),c(E,r),c(T,r)}}let u=new yt;return u.setAttribute("position",new ot(t,3)),u.setAttribute("color",new ot(n,3)),u.computeVertexNormals(),u}function Lf(s,e,t){let n=new ht,i=new ht;n.rotation.x=t,s.add(n,i),i.add(Cf(),rx(t));let r=null,a=new si;a.add(Cf());let o=new qe(new ri(100,12,8,0,6.284,1.62,1.5),new Dt({color:"#eaf2fb",side:Ut}));a.add(o);try{let ee=new ji(e);r=ee.fromScene(a,.02).texture,ee.dispose()}catch{}let l=128,c=new Uint8Array(l*l*4),u=cc(99),h=Array.from({length:4},(ee,ge)=>{let re=8<<ge;return[re,Float32Array.from({length:re*re},()=>u())]}),d=(ee,ge)=>{let re=0,Oe=.5;for(let[Ee,Ae]of h){let Pe=ee/l*Ee,Je=ge/l*Ee,ke=Math.floor(Pe),Ye=Math.floor(Je),Mt=Pe-ke,ft=Je-Ye,Rt=Mt*Mt*(3-2*Mt),Yt=ft*ft*(3-2*ft),Ft=(F,Qt)=>Ae[(Qt%Ee+Ee)%Ee*Ee+(F%Ee+Ee)%Ee];re+=Oe*((Ft(ke,Ye)*(1-Rt)+Ft(ke+1,Ye)*Rt)*(1-Yt)+(Ft(ke,Ye+1)*(1-Rt)+Ft(ke+1,Ye+1)*Rt)*Yt),Oe*=.5}return re/.9375};for(let ee=0;ee<l;ee++)for(let ge=0;ge<l;ge++){let re=(ee*l+ge)*4,Oe=d(ge,ee);c[re]=127+Math.max(-127,Math.min(127,(d(ge+1,ee)-Oe)*1400)),c[re+1]=127+Math.max(-127,Math.min(127,(d(ge,ee+1)-Oe)*1400)),c[re+2]=Oe*255,c[re+3]=u()>.985?255:0}let f=new Xi(c,l,l);f.wrapS=f.wrapT=ti,f.magFilter=Pt,f.minFilter=Un,f.generateMipmaps=!0,f.needsUpdate=!0;let g={uOff:{value:0},uR:{value:f}},x=new Ii({color:"#eaf2ff"});x.onBeforeCompile=ee=>{ee.uniforms.uOff=g.uOff,ee.uniforms.uR=g.uR,ee.vertexShader=`varying vec2 vP;
`+ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP=vec2(position.x,position.z);`),ee.fragmentShader=`varying vec2 vP;uniform float uOff;uniform sampler2D uR;
`+ee.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec2 q=vec2(vP.x,vP.y+uOff);vec4 rs=texture2D(uR,q/7.);float baan=smoothstep(3.25,2.95,abs(vP.x)+.3*(rs.b-.5));float rib=vP.x*95.;float aa=1.-smoothstep(.5,2.2,fwidth(rib));float los=rs.b;diffuseColor.rgb*=mix(.95+.08*los,1.-.05*aa*(.5+.5*cos(rib)),baan);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.88,.98),.22*(1.-baan)*(1.-los));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 dn=vec3(sin(rib)*.30*aa*baan,0.,0.)-vec3(rs.r-.5,0.,rs.g-.5)*.9*(1.-baan);normal=normalize(normal+(viewMatrix*vec4(dn,0.)).xyz);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float af=1.-smoothstep(3.,9.,length(vViewPosition));if(af>0.)totalEmissiveRadiance+=vec3(1.)*texture2D(uR,q*.61).a*af*.35;`)};let _=new fn(150,100,1,1);_.rotateX(-Math.PI/2);let p=new qe(_,x);p.position.set(0,-.012,8),p.receiveShadow=!0,n.add(p);let M=new bt,E=cc(77),T=new Ii({vertexColors:!0,side:mn,flatShading:!0}),w=[If(5),If(91)],S=[[],[]];for(let ee=0;ee<46;ee++){let ge=ee>=18,re=ee%2?1:-1,Oe=re*(ge?9+E()*17:4.7+E()*3.2);S[ee%3?0:1].push({x:Oe,h:(ge?3.2:2.5)+E()*1.9,z:ee<18?ee*2.67:E()*48,d:E()*6.28})}let m=S.map((ee,ge)=>{let re=new Ei(w[ge],T,ee.length);return re.frustumCulled=!1,re.castShadow=!1,n.add(re),re}),b=26,L=new Ei(new Yn(.026,.026,.98,8),new Ii({color:"#2f6fd6"}),b),R=new Ei(new Yn(.031,.031,.13,8),new Ii({color:"#ee6a1f"}),b);L.frustumCulled=R.frustumCulled=!1,n.add(L,R);let P=new ht,N=new Ii({color:"#8592a8"}),C=[0,1,2].map(()=>{let ee=new ht,ge=new qe(new Yn(.11,.17,6.2,8),N),re=new qe(new dn(2.3,.12,.16),N);return ge.position.y=3.1,re.position.y=6.1,ee.add(ge,re),P.add(ee),ee});for(let ee of[-1.1,1.1]){let ge=new Ri(new yt().setAttribute("position",new ot([ee,6.2,-60,ee,6.2,34],3)),new Yi({color:"#4a5a78"}));P.add(ge)}let z=Array.from({length:10},(ee,ge)=>{let re=new ht,Oe=new qe(new Yn(.018,.018,1.1,5),N),Ee=new qe(new dn(.95,.06,.34),new Zt({color:"#d8324f",roughness:.5})),Ae=new qe(new dn(.95,.42,.05),Ee.material);return Oe.position.y=-.55,Ee.position.set(0,-1.12,.05),Ae.position.set(0,-.92,-.13),re.add(Oe,Ee,Ae),re.position.set(ge%2?1.1:-1.1,6.2,0),P.add(re),re});P.position.x=12.5,n.add(P);let G=new ht,U=new Zt({color:"#8a5a36",roughness:.9}),B=new Zt({color:"#f7fbff",roughness:.9}),K=new qe(new dn(3.2,1.7,2.6),U),X=new Zt({color:"#ffd98a",emissive:"#ffc65a",emissiveIntensity:.7});K.position.y=.85,G.add(K);for(let ee of[-1,1]){let ge=new qe(new dn(2.25,.2,3.1),B);ge.position.set(ee*.92,2.16,0),ge.rotation.z=-ee*.62,G.add(ge);let re=new qe(new dn(.5,.55,.05),X);re.position.set(ee*.75,.95,1.31),G.add(re)}n.add(G);let $=170,oe=new Float32Array($*3),me=new Float32Array($*3),Re=new Float32Array($),k=new yt;k.setAttribute("position",new ot(oe,3));let j=new xs(k,new Ki({map:Eu(),size:.085,transparent:!0,depthWrite:!1,opacity:.9,color:"#ffffff"}));j.frustumCulled=!1,n.add(j);let le=0,de=48,te=ee=>Math.max(1e-4,Math.min(1,(ee+25)/4)*Math.min(1,(23.5-ee)/4));return{piste:n,ver:i,spiegel:r,licht(){P.visible=G.visible=j.visible=!1,m.forEach((ee,ge)=>{ee.count=S[ge].length>>1})},scroll(ee,ge){g.uOff.value=-ee;let re=(Ee,Ae=de)=>23-((Ee+ee)%Ae+Ae)%Ae;m.forEach((Ee,Ae)=>{S[Ae].forEach((Pe,Je)=>{let ke=re(Pe.z),Ye=Math.hypot(Pe.x-ge.position.x,ke-ge.position.z)<4.6||Math.abs(Pe.x)<8&&Math.sign(Pe.x)===Math.sign(ge.position.x)&&Math.abs(ge.position.x)>2.2&&Math.abs(ke-ge.position.z*.6)<4.2;M.position.set(Pe.x,-.05,ke),M.rotation.set(-t,Pe.d,0,"XYZ"),M.scale.setScalar(Ye?1e-4:Pe.h*te(ke)),M.updateMatrix(),Ee.setMatrixAt(Je,M.matrix)}),Ee.instanceMatrix.needsUpdate=!0});for(let Ee=0;Ee<b;Ee++){let Ae=Ee%2?3.1:-3.1,Pe=re((Ee>>1)*de/13),Je=Math.hypot(Ae-ge.position.x,Pe-ge.position.z)<3.4||Math.abs(ge.position.x)>2.2&&Ae*ge.position.x>0&&Math.abs(Pe-ge.position.z*.5)<3?1e-4:te(Pe);M.rotation.set(-t,0,0),M.scale.setScalar(Je),M.position.set(Ae,.47*Je,Pe),M.updateMatrix(),L.setMatrixAt(Ee,M.matrix),M.position.y=1*Je,M.updateMatrix(),R.setMatrixAt(Ee,M.matrix)}L.instanceMatrix.needsUpdate=R.instanceMatrix.needsUpdate=!0,C.forEach((Ee,Ae)=>{let Pe=re(Ae*22,66)-6;Ee.position.set(0,0,Pe),Ee.visible=Pe<26}),z.forEach((Ee,Ae)=>{Ee.position.z=30-(((Ae>>1)*13+(Ae%2?1:-1)*ee*.45+ee)%65+65)%65,Ee.rotation.x=-t});let Oe=re(20,96);G.position.set(-10.5,0,Oe-10),G.rotation.set(-t,.5,0),G.visible=Oe>-52},spatten(ee,ge,re,Oe,Ee,Ae){let Pe=k.attributes.position.array;if(ee>0){let Je=Math.min(9,Math.round(re*ee*330));for(;Je-- >0;){let ke=le=(le+1)%$,Ye=ge[Math.random()*ge.length|0],Mt=(Math.random()-.5)*1.1;Pe[ke*3]=Ye.x+Math.sin(Ye.r)*Mt,Pe[ke*3+1]=.02,Pe[ke*3+2]=Ye.z+Math.cos(Ye.r)*Mt,me[ke*3]=Oe*(.6+Math.random()*.9)+(Math.random()-.5)*.6,me[ke*3+1]=.5+Math.random()*1.5*Math.min(1,re),me[ke*3+2]=Ee*(.6+Math.random()*.9)+(Math.random()-.5)*.6,Re[ke]=.75}for(let ke=0;ke<$;ke++){if(Re[ke]<=0){Pe[ke*3+1]=-9;continue}Re[ke]-=ee,Pe[ke*3]+=me[ke*3]*ee,Pe[ke*3+1]+=me[ke*3+1]*ee,Pe[ke*3+2]+=(me[ke*3+2]-Ae)*ee,me[ke*3+1]-=4.4*ee,Pe[ke*3+1]<0&&(Re[ke]=0)}k.attributes.position.needsUpdate=!0}},schoon(){Re.fill(0),k.attributes.position.array.fill(-9),k.attributes.position.needsUpdate=!0}}}var Fa=()=>new O,Nf=new O(0,1,0),Oa="#22b573",Ba="#e5324b",ka="#ff7a1f",Ru="#38a8ff",ax=()=>{let s=document.createElement("canvas");s.width=s.height=96;let e=s.getContext("2d");return e.strokeStyle="#fff",e.lineWidth=9,e.beginPath(),e.arc(48,48,34,0,7),e.stroke(),e.fillStyle="rgba(255,255,255,.35)",e.beginPath(),e.arc(48,48,28,0,7),e.fill(),new vs(s)};function Cu(s,e){let t=new ht;t.visible=!1,s.add(t);let n=(U,B=.95)=>new Dt({color:U,transparent:!0,opacity:B,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}),i=new O(0,Math.cos(e),Math.sin(e)),r=new O(0,-Math.sin(e),Math.cos(e)),a=Eu(),o=["L","R"].map(()=>{let U=new qe(new fn(1,1),new Dt({map:a,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));return U.renderOrder=2,t.add(U),U}),l=new Yn(1,1,1,10),c=new la(1,1,18),u=new ri(1,16,12),h=()=>{let U=new qe(l,n(Oa));return U.renderOrder=20,t.add(U),U},d={schouders:h(),handen:h(),heupen:h(),skis:h()},f=h(),g=new qe(u,n("#ffffff")),x=new qe(u,n(Oa,.9));g.renderOrder=x.renderOrder=21,t.add(g,x);let _=()=>{let U=new ht,B=n(ka),K=new qe(l,B),X=new qe(c,B);return K.renderOrder=X.renderOrder=22,U.add(K,X),U.userData={a:K,b:X,m:B,lv:Fa(),lf:Fa(),n:0},t.add(U),U},p={borst:_(),reis:_(),kant:_(),hoog:_(),voor:_()},M=ax(),E=Array.from({length:8},()=>{let U=new Qr(new ur({map:M,color:ka,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}));return U.renderOrder=24,U.visible=!1,t.add(U),U}),T=new kt,w=Fa(),S=Fa(),m=new we,b=new we,L=(U,B,K,X,$=0)=>{w.subVectors(K,B);let oe=w.length();if(oe<1e-4){U.visible=!1;return}w.normalize(),S.addVectors(B,K).multiplyScalar(.5),U.position.copy(S),U.quaternion.setFromUnitVectors(Nf,w),U.scale.set(X,oe+$*2,X),U.visible=!0},R=(U,B,K,X,$,oe=.02)=>{let{a:me,b:Re,m:k}=U.userData;if(X<.06){U.visible=!1;return}U.visible=!0,U.position.copy(B),T.setFromUnitVectors(Nf,w.copy(K).normalize()),U.quaternion.copy(T);let j=Math.min(.15,X*.5);me.scale.set(oe,X-j,oe),me.position.y=(X-j)/2,Re.scale.set(oe*2.9,j,oe*2.9),Re.position.y=X-j/2,k.color.set($)},P={},N=(U,B)=>{let K=P[B]||(P[B]=Fa());return U.n[B]&&U.n[B].getWorldPosition(K),K},C=null,z=0,G={schuin:0,borst:0,plat:!0};return{g:t,st:G,update(U,B,K,X){if(t.visible=!!(B&&U),!t.visible)return;U.o.updateWorldMatrix(!0,!0);let $=N(U,"armL").clone(),oe=N(U,"armR").clone(),me=N(U,"handL").clone(),Re=N(U,"handR").clone(),k=N(U,"dijL").clone(),j=N(U,"dijR").clone(),le=N(U,"scheenL").clone(),de=N(U,"scheenR").clone(),te=N(U,"voetL").clone(),ee=N(U,"voetR").clone(),ge=N(U,"hoofd").clone(),re=k.clone().add(j).multiplyScalar(.5),Oe=$.clone().add(oe).multiplyScalar(.5),Ee=te.clone().add(ee).multiplyScalar(.5),Ae=le.clone().add(de).multiplyScalar(.5),[Pe,Je,ke]=K||[.5,1,.12],Ye=[Pe,1-Pe],Mt=new kt,ft=ne=>(U.n["voet"+ne].getWorldQuaternion(Mt),new O(0,1,0).applyQuaternion(Mt).normalize()),Rt=ft(Pe>.5?"L":"R");[te,ee].forEach((ne,ce)=>{let q=o[ce],Z=B.druk;if(q.visible=!!Z,!Z)return;let fe=Ye[ce]*Je,Te=ft("LR"[ce]);q.position.copy(ne).addScaledVector(i,-ne.clone().sub(Ee).dot(i)*0-.078).addScaledVector(Te,.02+ke*.16);let I=q.position.y+q.position.z*Math.tan(e);q.position.addScaledVector(i,-I*Math.cos(e)+.014);let J=new O().crossVectors(Te,i).normalize(),se=new O().crossVectors(i,J).normalize();q.matrixAutoUpdate=!0,q.up.copy(se),q.lookAt(q.position.clone().add(i)),q.rotateZ(0);let ue=.3+fe*.5;q.scale.set(ue*.95,ue*1.75,1),m.set(Ru).lerp(b.set("#ff3d0a"),Math.min(1,Math.max(0,(fe-.25)/.55))),q.material.color.copy(m),q.material.opacity=Math.min(1,.45+.75*fe)});let Yt=(ne,ce)=>Math.asin(Math.max(-1,Math.min(1,ce.clone().sub(ne).normalize().dot(i))))*57.3,Ft=Math.abs(te.clone().sub(ee).dot(i))>.07;G.rood=[];for(let[ne,ce,q,Z]of[["schouders",oe,$,10],["handen",Re,me,13],["heupen",j,k,15],["skis",ee,te,14]]){if(!(B.lijnen&&!(ne==="skis"&&(Ft||B.geenSkis))&&!(ne==="handen"&&B.geenHanden))){d[ne].visible=!1;continue}let Te=Yt(ce,q);L(d[ne],ce,q,.0095,.17),d[ne].material.color.set(Math.abs(Te)<=Z?Oa:Ba),Math.abs(Te)>Z&&G.rood.push(ne+Math.round(Te)),ne==="schouders"&&(G.schuin=Te)}G.plat=Math.abs(Yt(oe,$))<=10;let F=re.clone().multiplyScalar(.56).add(Oe.clone().multiplyScalar(.3)).add(Ae.clone().multiplyScalar(.14));if(B.balans){let ne=new O(0,-1,0),ce=F.y+F.z*Math.tan(e),q=F.clone().add(ne.multiplyScalar(ce));f.material.color.set("#ffffff"),f.material.opacity=.75,L(f,F,q,.006),g.position.copy(F),g.scale.setScalar(.036),g.visible=x.visible=!0,x.position.copy(q),x.scale.set(.05,.018,.05),x.material.color.set(ke<-.5?Ba:Oa)}else f.visible=g.visible=x.visible=!1;let Qt=B.pijlen||[],ct=ne=>Qt.includes(ne),_t=$.clone().sub(oe).normalize(),pe=Oe.clone().sub(re).normalize(),At=new O().crossVectors(_t,pe).normalize(),ze=At.clone().addScaledVector(i,-At.dot(i)).normalize(),Ge=Math.acos(Math.max(-1,Math.min(1,ze.dot(r))))*57.3;if(G.borst=Ge,ct("borst")&&R(p.borst,Oe.clone().addScaledVector(pe,-.12).addScaledVector(ze,.16),ze,.52,B.borstVrij&&!B.markFout?Ru:Ge<=(B.borstMax||48)?Oa:Ba),ct("borst")&&!B.borstVrij&&Ge>(B.borstMax||48)?G.rood.push("borst"+Math.round(Ge)):p.borst.visible=!1,ct("reis")){let ne=ft("L").add(ft("R")).normalize();R(p.reis,Ee.clone().addScaledVector(ne,.8).addScaledVector(i,.02),ne,.55,"#ffd34d",.022)}else p.reis.visible=!1;let A=new O().crossVectors(i,Rt).normalize(),v=re.clone().sub(Ee).dot(A);ct("kant")?R(p.kant,re.clone().addScaledVector(A,Math.sign(v)*.17),A.clone().multiplyScalar(Math.sign(v)),Math.min(.5,Math.abs(v)*2.1),ka):p.kant.visible=!1;let V=re.clone().sub(Ee).dot(i);C!==null&&Math.abs(V-C)<.2&&Math.abs(V-C)>1e-5&&(z+=((V-C)/Math.max(.004,B.dt||.016)-z)*.25),C=V,ct("hoog")?R(p.hoog,re.clone().addScaledVector(A,-(Math.sign(v)||1)*.34).addScaledVector(i,z>0?-.05:.25),i.clone().multiplyScalar(Math.sign(z)||1),Math.min(.42,.1+Math.abs(z)*.8),Ru):p.hoog.visible=!1,ct("voor")?R(p.voor,Ae.clone().lerp(Ee,.45).addScaledVector(Rt,-.02),Rt.clone().addScaledVector(i,-.22).normalize(),.34,ke<-.5?Ba:ka,.018):p.voor.visible=!1;let ie={knie:[le,de],scheen:[le.clone().lerp(te,.55),de.clone().lerp(ee,.55)],heup:[re],hand:[me,Re],borst:[Oe.clone().addScaledVector(pe,-.12).addScaledVector(At,.13)],hoofd:[ge.clone().addScaledVector(pe,.16)],voet:[te,ee],dalski:[Pe>.5?te:ee],binnen:[Pe>.5?ee:te]},Q=0;for((B.marks||[]).forEach(ne=>(ie[ne]||[]).forEach(ce=>{if(Q>=E.length)return;let q=E[Q++];q.visible=!0,q.position.copy(ce),q.material.color.set(B.markFout?Ba:ka);let Z=.5+.5*Math.sin(X*5);q.scale.setScalar(.2+.05*Z),q.material.opacity=.72+.28*Z}));Q<E.length;Q++)E[Q].visible=!1}}}var Df={rood:["#ee6a1f","#fffdf8","#3a2a2a","#33293a"],pool:["#eef3f9","#ffffff","#9fb3cf","#c3d0e2"],zilver:["#8e9aad","#f2f4f7","#3a3f4c","#3a3f4c"],woestijn:["#e2b77c","#fff7ea","#b07a4a","#b98a55"],zwart:["#343a4a","#e9edf3","#1d2029","#1d2029"],goud:["#eab02e","#fff6d6","#9a6a00","#a87408"],regenboog:["#ffffff","#ffffff","#5b4a8c","#5b4a8c"]},Uf=["sjaal","muts","bril","medaille","choco","ski"],Iu=s=>s<0?0:s>1?1:s*s*(3-2*s);function Ff(s,e,t){let n=new si,i=new It(22,1,.1,20);n.add(new bs("#ffffff","#b9a08c",1.85));let r=new li("#fffaf2",2.6);r.position.set(-1,3.2,1.9),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-.8,right:.8,top:1.2,bottom:-.6,near:.5,far:7}),r.shadow.radius=4,r.shadow.bias=-6e-4,r.shadow.normalBias=.012,n.add(r);let a=new li("#ffd9a8",1.1);a.position.set(1.6,1.2,-1.6),n.add(a);let o=new qe(new fn(4,4),new ys({opacity:.28}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o);let l=null;try{let k=new si;k.add(new qe(new ri(5),new Dt({color:"#e9d3b8",side:Ut})));let j=new ji(s);l=j.fromScene(k,.1).texture,j.dispose()}catch{}let c={r:{value:0}},u={},h={},d=new ht,f=new ht,g={};n.add(d),d.add(f);let x=(k,j,le,de,te)=>{let ee=new ht;return ee.position.set(j,le,de),ee.userData.p=new O(j,le,de),te.add(ee),g[k]=ee};x("kop",0,.585,.03,d),x("staart",-.03,.09,-.22,f),x("armR",-.075,.455,.055,f),x("armL",.075,.455,.055,f),x("oorR",-.084,.74,.037,g.kop),x("oorL",.084,.74,.037,g.kop),g.oorR.position.sub(g.kop.userData.p),g.oorL.position.sub(g.kop.userData.p);let _=(k,j)=>{k.position.sub(j.userData.p),j.add(k)},p=null,M=[],E="rood",T=!1,w=0,S=0,m=-9,b=-9,L=0,R=2,P=[0,0],N=3,C=0,z=0,G=4,U=0,B=!1,K=null,X=()=>p||(p=e.loadAsync(t).then(k=>{for(let j of[...k.scene.children]){u[j.name]=j;let le=j.name;if(j.traverse(de=>{if(de.isMesh){de.castShadow=de.receiveShadow=!0;let te=de.material;h[te.name]=h[te.name]||te,de.material=h[te.name],de.material.metalness=0}}),/^(hoofd|leden|muts|bril)$/.test(le))_(j,g.kop);else if(/^oren/.test(le)){let de=le.endsWith("L")?g.oorL:g.oorR;_(j,de)}else le==="staart"?_(j,g.staart):le==="armL"||le==="armR"?_(j,g[le]):le==="choco"||le==="ski"?n.add(j):f.add(j)}return h.vacht.onBeforeCompile=j=>{j.uniforms.r=c.r,j.vertexShader=`varying vec3 vw;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vw=position;`),j.fragmentShader=`varying vec3 vw;uniform float r;
`+j.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(r>.5){float t=clamp((1.02-vw.y)*.92+vw.x*.12,0.,1.)*5.;vec3 a=vec3(1.,.12,.12),b=vec3(1.,.40,.07),c=vec3(1.,.77,.15),d=vec3(.14,.69,.25),e=vec3(.10,.45,1.),f=vec3(.39,.2,1.);diffuseColor.rgb=mix(mix(mix(mix(mix(a,b,clamp(t,0.,1.)),c,clamp(t-1.,0.,1.)),d,clamp(t-2.,0.,1.)),e,clamp(t-3.,0.,1.)),f,clamp(t-4.,0.,1.));}`)},$(),!0}).catch(k=>{throw p=null,k}));function $(){if(!u.lijf)return;let k=Df[E]||Df.rood,j=E==="goud";c.r.value=E==="regenboog"?1:0,h.vacht.color.set(k[0]),h.vacht.roughness=j?.38:.8,h.vacht.metalness=j?.25:0,h.vacht.envMap=j?l:null,h.vacht.needsUpdate=!0,h.wit.color.set(k[1]),h.oortip.color.set(k[2]),h.sok.color.set(k[3]);let le=M.includes("goud");h.bril.color.set(le?"#b8860b":"#1b2a4a"),h.glas.color.set(le?"#ffd34d":"#8fd3ff");for(let de of["goud","glas"])h[de].envMap=l;me()}let oe="zit";function me(){let k=oe,j=k==="zit",le=k==="juich",de=k==="slaap",te=(ge,re)=>{u[ge]&&(u[ge].visible=re)},ee=E==="woestijn";for(let ge of["lijf","bef","poten"])te(ge,j);for(let ge of["lijf_j","bef_j","armL","armR","achter"])te(ge,le);for(let ge of["lijf_s","staart_s","poot_s"])te(ge,de);te("staart",!de);for(let ge of"LR")te("oren"+ge,!ee),te("oren_groot"+ge,ee);for(let ge of Uf)te(ge,M.includes(ge)||ge==="bril"&&M.includes("goud"));de&&(te("sjaal",!1),te("medaille",!1)),u.medaille&&(u.medaille.position.z=le?.062:0),u.choco&&u.choco.position.set(de?-.1:0,0,de?.1:0),de?(g.kop.position.set(.155,.115,.215),g.kop.rotation.set(.22,-.34,-.3)):g.kop.position.copy(g.kop.userData.p)}let Re=k=>{k!==oe&&(oe=k,me())};return{S:n,C:i,laad:X,get slaapt(){return oe==="slaap"},get danst(){return L-b<4.2},zet(k){k.k&&(E=k.k),k.items&&(M=k.items),"slaapt"in k&&(T=k.slaapt),"rust"in k&&(B=k.rust),$(),B&&Re(T?"slaap":"zit")},aai(){L-b<4.2||(oe==="slaap"&&(S=L+25),m=L)},dans(){S=L+25,b=L},beeld(k,j){i.aspect=1,i.setViewOffset(1,1,0,1-j/k,1,j/k),i.updateProjectionMatrix()},kijk(k){i.position.set(Math.sin(k)*3,.78,Math.cos(k)*3),i.lookAt(-.03*Math.cos(k),.47,0)},_masker(k,j){o.visible=!k&&!j;for(let le in u){let de=Uf.includes(le);k&&de&&(u[le].visible=u[le].visible&&!0),u[le].traverse(te=>{te.isMesh&&!de&&(te.renderOrder=k?-1:0,te.material=k?te.userData.mk||(te.userData.mk=Object.assign(te.material.clone(),{colorWrite:!1})):te.userData.oud||te.material)})}},_grond(k){o.visible=k},_N:u,_t(k){L=k,b=m=-9},_dans(k){L=k,b=0},tik(k){if(!u.lijf)return;L+=k;let j=L-b,le=L-m,de=j<4.2,te=de?1:Iu(le/.25)*Iu((2.6-le)/.6),ee=T&&L>S&&!de;Re(de?"juich":ee?"slaap":"zit"),(R-=k)<-.13&&(R=1.8+Math.random()*3.6);let ge=oe==="slaap"||R<0||te>.5&&!de||de&&j%1.05>.5;u.leden&&(u.leden.visible=ge),(N-=k)<0&&(N=2+Math.random()*4,P[Math.random()*2|0]=1),P=P.map(Ae=>Math.max(0,Ae-k*2.6)),(G-=k)<0&&(G=2.5+Math.random()*4,z=Math.random()<.45?0:(Math.random()-.5)*.62),C+=(z*(1-te)-C)*Math.min(1,k*3);let re=Math.sin(L*(oe==="slaap"?1.25:1.9)),Oe=(Ae,Pe)=>Math.sin(Ae*Math.PI*3)*Ae*Pe;g.oorL.rotation.z=Oe(P[0],-.22)-te*.1,g.oorR.rotation.z=Oe(P[1],.22)+te*.1,f.scale.set(1+re*.006,1+re*(oe==="slaap"?.022:.007),1+re*.01),U+=((de?1.15:te*.95+.1)-U)*Math.min(1,k*5);let Ee=Math.sin(L*(3+te*9))*.26*U;if(g.staart.rotation.set(0,Ee,Ee*.35),d.position.y=0,d.rotation.set(0,0,0),d.scale.set(1,1,1),oe==="slaap"){g.kop.position.y=.115+re*.003;return}if(g.kop.position.y=g.kop.userData.p.y+re*.0035,g.kop.rotation.set(Math.sin(L*.7)*.018-te*.1,C,Math.sin(L*.53)*.022+(de?0:te*Math.sin(le*4.2)*.13)),de){let Ae=j/4.2,Pe=Math.min(1,(4.2-j)/.35)*Math.min(1,j/.2),Je=j*Math.PI*2/1.05*1,ke=Math.abs(Math.sin(Je*1)),Ye=1-ke;d.position.y=ke*.135*Pe;let Mt=(Ye>.72?(Ye-.72)*.32:-(1-Ye)*.035)*Pe;d.scale.set(1+Mt*.7,1-Mt,1+Mt*.7),d.rotation.z=Math.sin(Je*.5)*.1*Pe,d.rotation.y=Ae>.42&&Ae<.72?Iu((Ae-.42)/.3)*Math.PI*2:Math.sin(Je*.5)*.28*Pe;let ft=Math.sin(Je*2)*.3;g.armL.rotation.z=ft*Pe+.1,g.armR.rotation.z=-ft*Pe-.1}}}}var uc={muur:{meisje:{muurzit:-.26775000000000004,kniemuur:.2105511627906977,kuitrek:.36828000000000005},jongen:{muurzit:-.27825,kniemuur:.21325023255813957,kuitrek:.38016000000000005},vrouw:{muurzit:-.34950000000000003,kniemuur:.23871232558139538,kuitrek:.5379},man:{muurzit:-.3815,kniemuur:.245,kuitrek:.5676}},piste:{hooglaag:{T:3.2,A:1.25,stok:!0,bult:0,druk:[[.5,1,.12],[.56,1,.12],[.62,1,.12],[.67,1,.12],[.72,1,.12],[.77,1,.12],[.82,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.82,1,.12],[.77,1,.12],[.72,1,.12],[.67,1,.12],[.62,1,.12],[.56,1,.12],[.5,1,.12],[.44,1,.12],[.38,1,.12],[.33,1,.12],[.27,1,.12],[.23,1,.12],[.18,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.18,1,.12],[.23,1,.12],[.27,1,.12],[.33,1,.12],[.38,1,.12],[.44,1,.12],[.5,1,.12]]},ploeg:{T:3.6,A:.7142857142857143,stok:!0,bult:0,druk:[[.5,1,.12],[.53,1,.12],[.56,1,.12],[.6,1,.12],[.63,1,.12],[.65,1,.12],[.68,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.68,1,.12],[.65,1,.12],[.63,1,.12],[.6,1,.12],[.56,1,.12],[.53,1,.12],[.5,1,.12],[.47,1,.12],[.44,1,.12],[.4,1,.12],[.37,1,.12],[.35,1,.12],[.32,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.32,1,.12],[.35,1,.12],[.37,1,.12],[.4,1,.12],[.44,1,.12],[.47,1,.12],[.5,1,.12]]},vliegtuig:{T:3.4,A:.8035714285714286,stok:!1,bult:0,druk:[[.5,1,.12],[.53,1,.12],[.57,1,.12],[.6,1,.12],[.63,1,.12],[.66,1,.12],[.69,1,.12],[.71,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.67,1,.12],[.65,1,.12],[.62,1,.12],[.58,1,.12],[.55,1,.12],[.52,1,.12],[.48,1,.12],[.45,1,.12],[.42,1,.12],[.38,1,.12],[.35,1,.12],[.33,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.29,1,.12],[.31,1,.12],[.34,1,.12],[.37,1,.12],[.4,1,.12],[.43,1,.12],[.47,1,.12],[.5,1,.12]]},parallel:{T:3.6,A:.8035714285714286,stok:!0,bult:0,druk:[[.5,1,.12],[.53,1,.12],[.56,1,.12],[.6,1,.12],[.63,1,.12],[.65,1,.12],[.68,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.68,1,.12],[.65,1,.12],[.63,1,.12],[.6,1,.12],[.56,1,.12],[.53,1,.12],[.5,1,.12],[.47,1,.12],[.44,1,.12],[.4,1,.12],[.37,1,.12],[.35,1,.12],[.32,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.32,1,.12],[.35,1,.12],[.37,1,.12],[.4,1,.12],[.44,1,.12],[.47,1,.12],[.5,1,.12]]},knieen:{T:3.2,A:1.1607142857142858,stok:!1,bult:0,druk:[[.5,1,.12],[.56,1,.12],[.62,1,.12],[.67,1,.12],[.72,1,.12],[.77,1,.12],[.82,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.82,1,.12],[.77,1,.12],[.72,1,.12],[.67,1,.12],[.62,1,.12],[.56,1,.12],[.5,1,.12],[.44,1,.12],[.38,1,.12],[.33,1,.12],[.27,1,.12],[.23,1,.12],[.18,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.18,1,.12],[.23,1,.12],[.27,1,.12],[.33,1,.12],[.38,1,.12],[.44,1,.12],[.5,1,.12]]},dienblad:{T:3,A:1.1607142857142858,stok:!1,bult:0,druk:[[.5,1,.12],[.56,1,.12],[.62,1,.12],[.68,1,.12],[.74,1,.12],[.79,1,.12],[.83,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.85,1,.12],[.81,1,.12],[.76,1,.12],[.71,1,.12],[.65,1,.12],[.59,1,.12],[.53,1,.12],[.47,1,.12],[.41,1,.12],[.35,1,.12],[.29,1,.12],[.24,1,.12],[.19,1,.12],[.15,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.17,1,.12],[.21,1,.12],[.26,1,.12],[.32,1,.12],[.38,1,.12],[.44,1,.12],[.5,1,.12]]},stokinzet:{T:1.4,A:.49107142857142855,stok:!0,bult:0,druk:[[.5,1,.12],[.37,1,.12],[.75,1,.12],[.85,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.81,1,.12],[.7,1,.12],[.57,1,.12],[.57,1,.12],[.3,1,.12],[.19,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.15,1,.12],[.25,1,.12],[.37,1,.12],[.5,1,.12]]},schuifelen:{T:3.2,A:1.0714285714285714,stok:!0,bult:0,druk:[[.5,1,.12],[.56,1,.12],[.62,1,.12],[.67,1,.12],[.72,1,.12],[.77,1,.12],[.82,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.82,1,.12],[.77,1,.12],[.72,1,.12],[.67,1,.12],[.62,1,.12],[.56,1,.12],[.5,1,.12],[.44,1,.12],[.38,1,.12],[.33,1,.12],[.27,1,.12],[.23,1,.12],[.18,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.18,1,.12],[.23,1,.12],[.27,1,.12],[.33,1,.12],[.38,1,.12],[.44,1,.12],[.5,1,.12]]},eenski:{T:3.4,A:1.25,stok:!0,bult:0,druk:[[.5,1,.12],[.65,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.86,1,.12],[.53,1,.12],[.47,1,.12],[.14,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.35,1,.12],[.5,1,.12]]},sprongen:{T:1.8,A:.625,stok:!0,bult:0,druk:[[.5,0,.12],[.6,0,.12],[.7,1,.12],[.79,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.83,1,.12],[.75,1,.12],[.65,0,.12],[.55,0,.12],[.45,0,.12],[.35,0,.12],[.25,1,.12],[.17,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.21,1,.12],[.3,1,.12],[.4,0,.12],[.5,0,.12]]},bulten:{T:1.6,A:.5357142857142857,stok:!0,bult:.22,druk:[[.5,1,.12],[.62,1,.12],[.72,1,.12],[.82,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.82,1,.12],[.72,1,.12],[.62,1,.12],[.5,1,.12],[.38,1,.12],[.27,1,.12],[.18,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.18,1,.12],[.27,1,.12],[.38,1,.12],[.5,1,.12]]},ooievaar:{T:3.2,A:1.1607142857142858,stok:!0,bult:0,druk:[[.5,1,.12],[.56,1,.12],[.62,1,.12],[.73,1,.12],[.91,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.91,1,.12],[.73,1,.12],[.62,1,.12],[.56,1,.12],[.5,1,.12],[.44,1,.12],[.38,1,.12],[.27,1,.12],[.09,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.09,1,.12],[.27,1,.12],[.38,1,.12],[.44,1,.12],[.5,1,.12]]},javelin:{T:3.6,A:1.25,stok:!0,bult:0,druk:[[.5,1,.12],[.55,1,.12],[.6,1,.12],[.68,1,.12],[.83,1,.12],[.95,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.95,1,.12],[.83,1,.12],[.68,1,.12],[.6,1,.12],[.55,1,.12],[.5,1,.12],[.45,1,.12],[.4,1,.12],[.32,1,.12],[.17,1,.12],[.05,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.05,1,.12],[.17,1,.12],[.32,1,.12],[.4,1,.12],[.45,1,.12],[.5,1,.12]]},stapjes:{T:4.8,A:1.3392857142857142,stok:!0,bult:0,druk:[[.2,1,.12],[.82,1,.12],[.83,1,.12],[.85,1,.12],[.26,1,.12],[.28,1,.12],[.29,1,.12],[.9,1,.12],[.92,1,.12],[.93,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.94,1,.12],[.94,1,.12],[.94,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.94,1,.12],[.94,1,.12],[.94,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.94,1,.12],[.94,1,.12],[.93,1,.12],[.32,1,.12],[.3,1,.12],[.29,1,.12],[.88,1,.12],[.86,1,.12],[.85,1,.12],[.23,1,.12],[.22,1,.12],[.2,1,.12],[.78,1,.12],[.77,1,.12],[.75,1,.12],[.14,1,.12],[.12,1,.12],[.11,1,.12],[.7,1,.12],[.68,1,.12],[.67,1,.12],[.06,1,.12],[.06,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.06,1,.12],[.06,1,.12],[.06,1,.12],[.06,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.06,1,.12],[.06,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.07,1,.12],[.08,1,.12],[.1,1,.12],[.11,1,.12],[.72,1,.12],[.74,1,.12],[.75,1,.12],[.17,1,.12],[.18,1,.12],[.8,1,.12]]},slepen:{T:3.4,A:1.1607142857142858,stok:!0,bult:0,druk:[[.5,1,.12],[.56,1,.12],[.61,1,.12],[.66,1,.12],[.71,1,.12],[.76,1,.12],[.8,1,.12],[.84,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.82,1,.12],[.78,1,.12],[.74,1,.12],[.69,1,.12],[.64,1,.12],[.58,1,.12],[.53,1,.12],[.47,1,.12],[.42,1,.12],[.36,1,.12],[.31,1,.12],[.26,1,.12],[.22,1,.12],[.18,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.16,1,.12],[.2,1,.12],[.24,1,.12],[.29,1,.12],[.34,1,.12],[.39,1,.12],[.44,1,.12],[.5,1,.12]]},treinsporen:{T:4.8,A:1.0714285714285714,stok:!0,bult:0,druk:[[.5,1,.12],[.54,1,.12],[.58,1,.12],[.62,1,.12],[.65,1,.12],[.69,1,.12],[.72,1,.12],[.76,1,.12],[.79,1,.12],[.82,1,.12],[.84,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.84,1,.12],[.82,1,.12],[.79,1,.12],[.76,1,.12],[.72,1,.12],[.69,1,.12],[.65,1,.12],[.62,1,.12],[.58,1,.12],[.54,1,.12],[.5,1,.12],[.46,1,.12],[.42,1,.12],[.38,1,.12],[.35,1,.12],[.31,1,.12],[.27,1,.12],[.24,1,.12],[.21,1,.12],[.18,1,.12],[.16,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.16,1,.12],[.18,1,.12],[.21,1,.12],[.24,1,.12],[.27,1,.12],[.31,1,.12],[.35,1,.12],[.38,1,.12],[.42,1,.12],[.46,1,.12],[.5,1,.12]]},bergski:{T:11.2,A:1,stok:!0,bult:0,x:[-1.766,-1.71,-1.654,-1.598,-1.542,-1.486,-1.43,-1.374,-1.318,-1.262,-1.206,-1.15,-1.094,-1.038,-.982,-.926,-.87,-.814,-.758,-.702,-.646,-.59,-.534,-.478,-.422,-.366,-.31,-.254,-.198,-.141,-.085,-.029,.027,.083,.139,.195,.251,.307,.363,.419,.475,.531,.587,.643,.699,.755,.811,.867,.923,.979,1.035,1.091,1.147,1.203,1.259,1.315,1.371,1.427,1.483,1.539,1.595,1.652,1.708,1.764,1.819,1.875,1.928,1.979,2.027,2.069,2.105,2.133,2.153,2.164,2.164,2.154,2.135,2.107,2.071,2.029,1.982,1.931,1.877,1.822,1.766,1.71,1.654,1.598,1.542,1.486,1.43,1.374,1.318,1.262,1.206,1.15,1.094,1.038,.982,.926,.87,.814,.758,.702,.646,.59,.534,.478,.422,.366,.31,.254,.198,.141,.085,.029,-.027,-.083,-.139,-.195,-.251,-.307,-.363,-.419,-.475,-.531,-.587,-.643,-.699,-.755,-.811,-.867,-.923,-.979,-1.035,-1.091,-1.147,-1.203,-1.259,-1.315,-1.371,-1.427,-1.483,-1.539,-1.595,-1.652,-1.708,-1.764,-1.819,-1.875,-1.928,-1.979,-2.027,-2.069,-2.105,-2.133,-2.153,-2.164,-2.164,-2.154,-2.135,-2.107,-2.071,-2.029,-1.982,-1.931,-1.877,-1.822,-1.766],w:[0,.025,.05,.075,.1,.125,.15,.175,.2,.225,.249,.274,.299,.324,.349,.374,.399,.424,.449,.474,.499,.524,.549,.574,.599,.624,.649,.674,.699,.723,.748,.773,.798,.823,.848,.873,.898,.923,.948,.973,.998,1.023,1.048,1.073,1.098,1.123,1.148,1.172,1.197,1.222,1.247,1.272,1.297,1.322,1.347,1.372,1.397,1.422,1.447,1.472,1.497,1.522,1.547,1.572,1.597,1.624,1.654,1.688,1.726,1.771,1.82,1.875,1.933,1.993,2.054,2.115,2.173,2.227,2.277,2.322,2.361,2.395,2.425,2.452,2.477,2.502,2.527,2.552,2.577,2.602,2.627,2.652,2.677,2.702,2.727,2.752,2.777,2.802,2.827,2.852,2.876,2.901,2.926,2.951,2.976,3.001,3.026,3.051,3.076,3.101,3.126,3.151,3.176,3.201,3.226,3.251,3.276,3.301,3.326,3.35,3.375,3.4,3.425,3.45,3.475,3.5,3.525,3.55,3.575,3.6,3.625,3.65,3.675,3.7,3.725,3.75,3.775,3.8,3.824,3.849,3.874,3.899,3.924,3.949,3.974,3.999,4.024,4.049,4.074,4.101,4.131,4.165,4.204,4.248,4.298,4.352,4.41,4.47,4.532,4.592,4.65,4.705,4.754,4.799,4.838,4.872,4.903,4.929,4.955],psi:[1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.137,1.093,1.024,.933,.822,.695,.555,.404,.245,.082,-.082,-.245,-.404,-.555,-.695,-.822,-.933,-1.024,-1.093,-1.137,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.137,-1.093,-1.024,-.933,-.822,-.695,-.555,-.404,-.245,-.082,.082,.245,.404,.555,.695,.822,.933,1.024,1.093,1.137,1.152],slip:0,druk:[[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.21,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.21,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.21,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.21,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.22,1,.12],[.28,1,.12],[.36,1,.12],[.37,1,.12],[.69,1,.12],[.75,1,.12],[.8,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.8,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.79,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.79,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.79,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.79,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.78,1,.12],[.72,1,.12],[.64,1,.12],[.63,1,.12],[.31,1,.12],[.25,1,.12],[.2,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.2,1,.12]]},zijslip:{T:10,A:1,stok:!0,bult:0,x:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w:[0,.001,.004,.014,.031,.057,.092,.137,.19,.25,.315,.382,.448,.515,.582,.648,.715,.782,.848,.915,.982,1.048,1.115,1.182,1.248,1.315,1.382,1.445,1.5,1.543,1.574,1.591,1.599,1.6,1.6,1.6,1.6,1.6,1.6,1.6,1.6,1.6,1.6,1.601,1.605,1.616,1.636,1.666,1.706,1.754,1.809,1.869,1.929,1.989,2.049,2.109,2.169,2.229,2.289,2.349,2.409,2.469,2.529,2.589,2.649,2.709,2.769,2.829,2.889,2.949,3.007,3.058,3.095,3.118,3.128,3.13,3.131,3.134,3.144,3.161,3.187,3.222,3.267,3.32,3.38,3.445,3.512,3.578,3.645,3.712,3.778,3.845,3.912,3.978,4.045,4.112,4.178,4.245,4.312,4.378,4.445,4.512,4.575,4.63,4.673,4.704,4.721,4.729,4.73,4.73,4.73,4.73,4.73,4.73,4.73,4.73,4.73,4.73,4.731,4.735,4.746,4.766,4.796,4.836,4.884,4.939,4.998,5.059,5.119,5.179,5.239,5.299,5.359,5.419,5.479,5.539,5.599,5.659,5.719,5.779,5.839,5.899,5.959,6.019,6.079,6.137,6.188,6.225,6.248,6.258,6.26],psi:[1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.461,1.423,1.351,1.249,1.12,.968,.797,.611,.414,.209,0,-.209,-.414,-.611,-.797,-.968,-1.12,-1.249,-1.351,-1.423,-1.461,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.461,-1.423,-1.351,-1.249,-1.12,-.968,-.797,-.611,-.414,-.209,0,.209,.414,.611,.797,.968,1.12,1.249,1.351,1.423,1.461,1.466,1.466,1.466,1.466,1.466],slip:1,druk:[[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.23,1,.12],[.29,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.29,1,.12],[.21,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.2,1,.12],[.26,1,.12],[.3,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.32,1,.12],[.33,1,.12],[.34,1,.12],[.36,1,.12],[.39,1,.12],[.42,1,.12],[.46,1,.12],[.5,1,.12],[.54,1,.12],[.58,1,.12],[.61,1,.12],[.64,1,.12],[.66,1,.12],[.67,1,.12],[.68,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.74,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.77,1,.12],[.71,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.71,1,.12],[.79,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.8,1,.12],[.74,1,.12],[.7,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.68,1,.12],[.67,1,.12],[.66,1,.12],[.64,1,.12],[.61,1,.12],[.58,1,.12],[.54,1,.12],[.5,1,.12],[.46,1,.12],[.42,1,.12],[.39,1,.12],[.36,1,.12],[.34,1,.12],[.33,1,.12],[.32,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.26,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12]]},blad:{T:5.2,A:1,stok:!0,bult:0,x:[-0,.08,.16,.239,.317,.392,.465,.534,.601,.663,.721,.775,.823,.866,.903,.935,.961,.98,.993,.999,.999,.993,.98,.961,.935,.903,.866,.823,.775,.721,.663,.601,.534,.465,.392,.317,.239,.16,.08,0,-.08,-.16,-.239,-.317,-.392,-.465,-.534,-.601,-.663,-.721,-.775,-.823,-.866,-.903,-.935,-.961,-.98,-.993,-.999,-.999,-.993,-.98,-.961,-.935,-.903,-.866,-.823,-.775,-.721,-.663,-.601,-.534,-.465,-.392,-.317,-.239,-.16,-.08,-0],w:[0,.037,.073,.11,.147,.183,.22,.257,.293,.33,.367,.403,.44,.477,.513,.55,.587,.623,.66,.697,.733,.77,.807,.843,.88,.917,.953,.99,1.027,1.063,1.1,1.137,1.173,1.21,1.247,1.283,1.32,1.357,1.393,1.43,1.467,1.503,1.54,1.577,1.613,1.65,1.687,1.723,1.76,1.797,1.833,1.87,1.907,1.943,1.98,2.017,2.053,2.09,2.127,2.163,2.2,2.237,2.273,2.31,2.347,2.383,2.42,2.457,2.493,2.53,2.567,2.603,2.64,2.677,2.713,2.75,2.787,2.823,2.86],psi:[1.204,1.205,1.208,1.213,1.22,1.228,1.238,1.25,1.264,1.279,1.295,1.313,1.332,1.353,1.374,1.396,1.418,1.442,1.465,1.489,1.513,1.537,1.56,1.584,1.606,1.628,1.649,1.67,1.689,1.707,1.723,1.738,1.752,1.764,1.774,1.782,1.789,1.794,1.797,1.798,1.797,1.794,1.789,1.782,1.774,1.764,1.752,1.738,1.723,1.707,1.689,1.67,1.649,1.628,1.606,1.584,1.56,1.537,1.513,1.489,1.465,1.442,1.418,1.396,1.374,1.353,1.332,1.313,1.295,1.279,1.264,1.25,1.238,1.228,1.22,1.213,1.208,1.205,1.204],slip:1,druk:[[.31,1,.57],[.31,1,.57],[.31,1,.56],[.31,1,.56],[.3,1,.55],[.3,1,.53],[.3,1,.52],[.3,1,.5],[.3,1,.48],[.3,1,.46],[.3,1,.43],[.3,1,.4],[.3,1,.38],[.3,1,.34],[.3,1,.31],[.3,1,.28],[.29,1,.25],[.29,1,.21],[.29,1,.17],[.29,1,.14],[.29,1,.1],[.29,1,.07],[.29,1,.03],[.29,1,-.01],[.29,1,-.04],[.29,1,-.07],[.29,1,-.11],[.29,1,-.14],[.29,1,-.16],[.29,1,-.19],[.29,1,-.22],[.29,1,-.24],[.3,1,-.26],[.3,1,-.28],[.3,1,-.29],[.3,1,-.31],[.3,1,-.32],[.3,1,-.32],[.3,1,-.33],[.3,1,-.33],[.3,1,-.33],[.3,1,-.32],[.3,1,-.32],[.3,1,-.31],[.3,1,-.29],[.3,1,-.28],[.3,1,-.26],[.29,1,-.24],[.29,1,-.22],[.29,1,-.19],[.29,1,-.16],[.29,1,-.14],[.29,1,-.1],[.29,1,-.07],[.29,1,-.04],[.29,1,-.01],[.29,1,.03],[.29,1,.07],[.29,1,.1],[.29,1,.14],[.29,1,.17],[.29,1,.21],[.29,1,.25],[.3,1,.28],[.3,1,.31],[.3,1,.35],[.3,1,.38],[.3,1,.4],[.3,1,.43],[.3,1,.46],[.3,1,.48],[.3,1,.5],[.3,1,.52],[.3,1,.53],[.3,1,.55],[.31,1,.56],[.31,1,.56],[.31,1,.57],[.31,1,.57]]},slingers:{T:8,A:1,stok:!0,bult:0,x:[-1.616,-1.529,-1.444,-1.36,-1.279,-1.201,-1.128,-1.061,-1,-.945,-.896,-.851,-.808,-.765,-.72,-.671,-.616,-.556,-.489,-.416,-.339,-.258,-.174,-.089,-.002,.084,.17,.254,.335,.413,.485,.553,.614,.668,.718,.763,.806,.848,.893,.943,.997,1.058,1.125,1.197,1.275,1.356,1.44,1.525,1.611,1.698,1.781,1.857,1.919,1.96,1.975,1.962,1.921,1.86,1.785,1.702,1.616,1.529,1.444,1.36,1.279,1.201,1.128,1.061,1,.945,.896,.851,.808,.765,.72,.671,.616,.556,.489,.416,.339,.258,.174,.089,.002,-.084,-.17,-.254,-.335,-.413,-.485,-.553,-.614,-.668,-.718,-.763,-.806,-.848,-.893,-.943,-.997,-1.058,-1.125,-1.197,-1.275,-1.356,-1.44,-1.525,-1.611,-1.698,-1.781,-1.857,-1.919,-1.96,-1.975,-1.962,-1.921,-1.86,-1.785,-1.702,-1.616],w:[0,.025,.053,.085,.124,.17,.222,.282,.348,.42,.495,.573,.652,.731,.809,.885,.956,1.022,1.083,1.136,1.182,1.221,1.253,1.281,1.307,1.332,1.36,1.392,1.431,1.476,1.529,1.589,1.655,1.726,1.802,1.879,1.959,2.038,2.116,2.191,2.263,2.329,2.389,2.443,2.488,2.527,2.56,2.588,2.613,2.64,2.674,2.722,2.787,2.866,2.954,3.043,3.123,3.189,3.238,3.272,3.299,3.324,3.352,3.384,3.423,3.468,3.521,3.581,3.647,3.719,3.794,3.872,3.951,4.03,4.108,4.183,4.255,4.321,4.381,4.435,4.481,4.52,4.552,4.58,4.606,4.631,4.659,4.691,4.729,4.775,4.828,4.888,4.954,5.025,5.1,5.178,5.257,5.337,5.415,5.49,5.562,5.628,5.688,5.741,5.787,5.826,5.859,5.887,5.912,5.938,5.973,6.021,6.085,6.165,6.253,6.342,6.422,6.488,6.537,6.571,6.598],psi:[1.292,1.276,1.232,1.166,1.083,.99,.89,.791,.697,.614,.548,.504,.489,.504,.548,.614,.697,.791,.89,.99,1.083,1.166,1.232,1.276,1.292,1.276,1.232,1.166,1.083,.99,.89,.791,.697,.614,.548,.504,.489,.504,.548,.614,.697,.791,.89,.99,1.083,1.166,1.232,1.276,1.292,1.241,1.1,.888,.622,.32,0,-.32,-.622,-.888,-1.1,-1.241,-1.292,-1.276,-1.232,-1.166,-1.083,-.99,-.89,-.791,-.697,-.614,-.548,-.504,-.489,-.504,-.548,-.614,-.697,-.791,-.89,-.99,-1.083,-1.166,-1.232,-1.276,-1.292,-1.276,-1.232,-1.166,-1.083,-.99,-.89,-.791,-.697,-.614,-.548,-.504,-.489,-.504,-.548,-.614,-.697,-.791,-.89,-.99,-1.083,-1.166,-1.232,-1.276,-1.292,-1.241,-1.1,-.888,-.622,-.32,-0,.32,.622,.888,1.1,1.241,1.292],slip:0,druk:[[.3,1,.12],[.35,1,.12],[.38,1,.12],[.67,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.67,1,.12],[.62,1,.12],[.43,1,.12],[.39,1,.12],[.32,1,.12],[.26,1,.12],[.2,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.22,1,.12],[.28,1,.12],[.35,1,.12],[.38,1,.12],[.67,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.67,1,.12],[.62,1,.12],[.43,1,.12],[.39,1,.12],[.32,1,.12],[.26,1,.12],[.2,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.22,1,.12],[.31,1,.12],[.72,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.74,1,.12],[.65,1,.12],[.62,1,.12],[.33,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.33,1,.12],[.38,1,.12],[.57,1,.12],[.61,1,.12],[.68,1,.12],[.74,1,.12],[.8,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.78,1,.12],[.72,1,.12],[.65,1,.12],[.62,1,.12],[.33,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.33,1,.12],[.38,1,.12],[.57,1,.12],[.61,1,.12],[.68,1,.12],[.74,1,.12],[.8,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.78,1,.12],[.69,1,.12],[.28,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.25,1,.12]]},hockeystop:{T:8,A:1,stok:!0,bult:0,x:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w:[0,0,.001,.003,.005,.01,.015,.022,.028,.037,.052,.075,.109,.155,.215,.288,.373,.47,.575,.686,.799,.913,1.028,1.145,1.266,1.389,1.517,1.648,1.783,1.922,2.065,2.211,2.36,2.512,2.665,2.818,2.969,3.113,3.247,3.368,3.474,3.564,3.637,3.693,3.733,3.759,3.774,3.779,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.781,3.783,3.785,3.79,3.795,3.802,3.808,3.817,3.832,3.855,3.889,3.935,3.995,4.068,4.153,4.25,4.355,4.466,4.579,4.693,4.808,4.925,5.046,5.169,5.297,5.428,5.563,5.702,5.845,5.991,6.14,6.292,6.445,6.598,6.749,6.893,7.027,7.148,7.254,7.344,7.417,7.473,7.513,7.539,7.554,7.559,7.56,7.56,7.56,7.56,7.56,7.56,7.56,7.56,7.56,7.56,7.56,7.56,7.56],psi:[1.501,1.496,1.483,1.464,1.443,1.423,1.407,1.398,1.387,1.319,1.196,1.034,.847,.648,.454,.277,.133,.036,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-.023,-.189,-.465,-.792,-1.112,-1.366,-1.495,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.496,-1.483,-1.464,-1.443,-1.423,-1.407,-1.398,-1.387,-1.319,-1.196,-1.034,-.847,-.648,-.454,-.277,-.133,-.036,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.023,.189,.465,.792,1.112,1.366,1.495,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501],slip:1,druk:[[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.21,1,.12],[.25,1,.12],[.28,1,.12],[.3,1,.12],[.32,1,.12],[.33,1,.12],[.34,1,.12],[.35,1,.12],[.37,1,.12],[.39,1,.12],[.42,1,.12],[.45,1,.12],[.48,1,.12],[.49,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.53,1,.12],[.58,1,.12],[.63,1,.12],[.71,1,.12],[.81,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.79,1,.12],[.75,1,.12],[.72,1,.12],[.7,1,.12],[.68,1,.12],[.67,1,.12],[.66,1,.12],[.65,1,.12],[.63,1,.12],[.61,1,.12],[.58,1,.12],[.55,1,.12],[.52,1,.12],[.51,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.47,1,.12],[.42,1,.12],[.37,1,.12],[.29,1,.12],[.19,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12]]},draaislip:{T:4.4,A:1,stok:!0,bult:0,x:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w:[0,.07,.14,.21,.28,.35,.42,.49,.56,.63,.7,.77,.84,.91,.98,1.05,1.12,1.19,1.26,1.33,1.4,1.47,1.54,1.61,1.68,1.75,1.82,1.89,1.96,2.03,2.1,2.17,2.24,2.31,2.38,2.45,2.52,2.59,2.66,2.73,2.8,2.87,2.94,3.01,3.08,3.15,3.22,3.29,3.36,3.43,3.5,3.57,3.64,3.71,3.78,3.85,3.92,3.99,4.06,4.13,4.2,4.27,4.34,4.41,4.48,4.55,4.62],psi:[1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.451,1.408,1.34,1.249,1.137,1.008,.863,.706,.538,.363,.183,0,-.183,-.363,-.538,-.706,-.863,-1.008,-1.137,-1.249,-1.34,-1.408,-1.451,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.451,-1.408,-1.34,-1.249,-1.137,-1.008,-.863,-.706,-.538,-.363,-.183,0,.183,.363,.538,.706,.863,1.008,1.137,1.249,1.34,1.408,1.451,1.466],slip:1,druk:[[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.34,1,.12],[.34,1,.12],[.35,1,.12],[.36,1,.12],[.37,1,.12],[.39,1,.12],[.41,1,.12],[.44,1,.12],[.47,1,.12],[.5,1,.12],[.53,1,.12],[.56,1,.12],[.59,1,.12],[.61,1,.12],[.63,1,.12],[.64,1,.12],[.65,1,.12],[.66,1,.12],[.66,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.66,1,.12],[.66,1,.12],[.65,1,.12],[.64,1,.12],[.63,1,.12],[.61,1,.12],[.59,1,.12],[.56,1,.12],[.53,1,.12],[.5,1,.12],[.47,1,.12],[.44,1,.12],[.41,1,.12],[.39,1,.12],[.37,1,.12],[.36,1,.12],[.35,1,.12],[.34,1,.12],[.34,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12]]},bergop:{T:8.8,A:1,stok:!0,bult:0,x:[-.013,-.013,-.013,-.013,-.013,-.013,-.013,-.012,-.01,-.003,.01,.031,.06,.097,.144,.198,.259,.324,.39,.456,.518,.576,.628,.673,.713,.75,.785,.819,.852,.881,.905,.922,.931,.932,.922,.902,.87,.827,.774,.711,.642,.568,.492,.417,.345,.278,.217,.165,.121,.085,.058,.038,.025,.017,.014,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.012,.01,.003,-.01,-.031,-.06,-.097,-.144,-.198,-.259,-.324,-.39,-.456,-.518,-.576,-.628,-.673,-.713,-.75,-.785,-.819,-.852,-.881,-.905,-.922,-.931,-.932,-.922,-.902,-.87,-.827,-.774,-.711,-.642,-.568,-.492,-.417,-.345,-.278,-.217,-.165,-.121,-.085,-.058,-.038,-.025,-.017,-.014,-.013,-.013,-.013,-.013,-.013,-.013,-.013,-.013,-.013,-.013,-.013,-.013],w:[0,0,0,0,0,0,0,-0,-0,-0,-0,.001,.005,.013,.027,.05,.083,.129,.186,.257,.339,.431,.53,.634,.74,.848,.956,1.066,1.177,1.289,1.403,1.52,1.638,1.756,1.875,1.993,2.109,2.221,2.326,2.422,2.507,2.58,2.64,2.687,2.723,2.749,2.765,2.775,2.779,2.781,2.78,2.778,2.776,2.775,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.775,2.779,2.787,2.802,2.824,2.858,2.903,2.961,3.031,3.113,3.205,3.304,3.408,3.514,3.622,3.731,3.84,3.951,4.063,4.178,4.294,4.412,4.531,4.65,4.768,4.883,4.995,5.1,5.196,5.281,5.354,5.414,5.462,5.497,5.523,5.54,5.549,5.554,5.555,5.554,5.552,5.55,5.549,5.549,5.548,5.548,5.548,5.548,5.548,5.548,5.548,5.548,5.548,5.548,5.548,5.548],psi:[1.745,1.739,1.721,1.696,1.669,1.642,1.62,1.607,1.603,1.58,1.538,1.478,1.404,1.318,1.222,1.12,1.014,.906,.8,.698,.602,.516,.442,.382,.34,.317,.312,.298,.269,.229,.176,.114,.042,-.039,-.126,-.22,-.318,-.421,-.527,-.634,-.743,-.851,-.957,-1.062,-1.163,-1.259,-1.35,-1.434,-1.51,-1.577,-1.635,-1.682,-1.716,-1.738,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.739,-1.721,-1.696,-1.669,-1.642,-1.62,-1.607,-1.603,-1.58,-1.538,-1.478,-1.404,-1.318,-1.222,-1.12,-1.014,-.906,-.8,-.698,-.602,-.516,-.442,-.382,-.34,-.317,-.312,-.298,-.269,-.229,-.176,-.114,-.042,.039,.126,.22,.318,.421,.527,.634,.743,.851,.957,1.062,1.163,1.259,1.35,1.434,1.51,1.577,1.635,1.682,1.716,1.738,1.745,1.745,1.745,1.745,1.745,1.745,1.745,1.745,1.745,1.745,1.745,1.745,1.745],slip:0,druk:[[.18,1,.12],[.19,1,.12],[.19,1,.12],[.2,1,.12],[.2,1,.12],[.21,1,.12],[.23,1,.12],[.24,1,.12],[.26,1,.12],[.28,1,.12],[.31,1,.12],[.36,1,.12],[.37,1,.12],[.69,1,.12],[.75,1,.12],[.8,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.81,1,.12],[.74,1,.12],[.66,1,.12],[.57,1,.12],[.45,1,.12],[.61,1,.12],[.66,1,.12],[.71,1,.12],[.75,1,.12],[.79,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.81,1,.12],[.81,1,.12],[.8,1,.12],[.8,1,.12],[.79,1,.12],[.77,1,.12],[.76,1,.12],[.74,1,.12],[.72,1,.12],[.69,1,.12],[.64,1,.12],[.63,1,.12],[.31,1,.12],[.25,1,.12],[.2,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.19,1,.12],[.26,1,.12],[.34,1,.12],[.43,1,.12],[.55,1,.12],[.39,1,.12],[.34,1,.12],[.29,1,.12],[.25,1,.12],[.21,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12]]},helikopter:{T:5,A:1,stok:!0,bult:0,x:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w:[0,.083,.167,.25,.333,.417,.5,.583,.667,.75,.833,.917,1,1.083,1.167,1.25,1.333,1.417,1.5,1.583,1.667,1.75,1.833,1.917,2,2.083,2.167,2.25,2.333,2.417,2.5,2.583,2.667,2.75,2.833,2.917,3,3.083,3.167,3.25,3.333,3.417,3.5,3.583,3.667,3.75,3.833,3.917,4,4.083,4.167,4.25,4.333,4.417,4.5,4.583,4.667,4.75,4.833,4.917,5,5.083,5.167,5.25,5.333,5.417,5.5,5.583,5.667,5.75,5.833,5.917,6,6.083,6.167,6.25],psi:[0,.047,.095,.145,.199,.255,.317,.384,.456,.535,.619,.71,.806,.909,1.016,1.127,1.243,1.361,1.48,1.601,1.721,1.84,1.957,2.071,2.18,2.285,2.384,2.478,2.566,2.647,2.722,2.792,2.856,2.915,2.97,3.022,3.071,3.118,3.165,3.213,3.262,3.313,3.368,3.427,3.491,3.561,3.636,3.718,3.805,3.899,3.998,4.103,4.213,4.326,4.443,4.562,4.682,4.803,4.923,5.041,5.156,5.267,5.375,5.477,5.573,5.664,5.749,5.827,5.899,5.966,6.028,6.085,6.138,6.188,6.236,6.283],slip:1,druk:[[.5,1,.12],[.49,1,.12],[.49,1,.12],[.48,1,.12],[.48,1,.12],[.47,1,.12],[.47,1,.12],[.46,1,.12],[.45,1,.12],[.44,1,.12],[.44,1,.12],[.43,1,.12],[.42,1,.12],[.41,1,.12],[.4,1,.12],[.4,1,.12],[.39,1,.12],[.39,1,.12],[.39,1,.12],[.39,1,.12],[.39,1,.12],[.39,1,.12],[.4,1,.12],[.4,1,.12],[.41,1,.12],[.42,1,.12],[.42,1,.12],[.43,1,.12],[.44,1,.12],[.45,1,.12],[.45,1,.12],[.46,1,.12],[.47,1,.12],[.47,1,.12],[.48,1,.12],[.49,1,.12],[.49,1,.12],[.5,1,.12],[.5,1,.12],[.51,1,.12],[.51,1,.12],[.52,1,.12],[.53,1,.12],[.53,1,.12],[.54,1,.12],[.55,1,.12],[.55,1,.12],[.56,1,.12],[.57,1,.12],[.58,1,.12],[.58,1,.12],[.59,1,.12],[.6,1,.12],[.6,1,.12],[.61,1,.12],[.61,1,.12],[.61,1,.12],[.61,1,.12],[.61,1,.12],[.61,1,.12],[.6,1,.12],[.6,1,.12],[.59,1,.12],[.58,1,.12],[.57,1,.12],[.56,1,.12],[.56,1,.12],[.55,1,.12],[.54,1,.12],[.53,1,.12],[.53,1,.12],[.52,1,.12],[.52,1,.12],[.51,1,.12],[.51,1,.12],[.5,1,.12]]}},fout:{hooglaag_stijf:[[.5,1,-.25],[.56,1,-.25],[.62,1,-.25],[.67,1,-.25],[.72,1,-.25],[.77,1,-.25],[.82,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.82,1,-.25],[.77,1,-.25],[.72,1,-.25],[.67,1,-.25],[.62,1,-.25],[.56,1,-.25],[.5,1,-.25],[.44,1,-.25],[.38,1,-.25],[.33,1,-.25],[.27,1,-.25],[.23,1,-.25],[.18,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.18,1,-.25],[.23,1,-.25],[.27,1,-.25],[.33,1,-.25],[.38,1,-.25],[.44,1,-.25],[.5,1,-.25]],hooglaag_achter:[[.5,1,-.85],[.56,1,-.85],[.62,1,-.85],[.67,1,-.85],[.72,1,-.85],[.77,1,-.85],[.82,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.82,1,-.85],[.77,1,-.85],[.72,1,-.85],[.67,1,-.85],[.62,1,-.85],[.56,1,-.85],[.5,1,-.85],[.44,1,-.85],[.38,1,-.85],[.33,1,-.85],[.27,1,-.85],[.23,1,-.85],[.18,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.18,1,-.85],[.23,1,-.85],[.27,1,-.85],[.33,1,-.85],[.38,1,-.85],[.44,1,-.85],[.5,1,-.85]],ploeg_achter:[[.5,1,-.85],[.53,1,-.85],[.56,1,-.85],[.6,1,-.85],[.63,1,-.85],[.65,1,-.85],[.68,1,-.85],[.7,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.7,1,-.85],[.68,1,-.85],[.65,1,-.85],[.63,1,-.85],[.6,1,-.85],[.56,1,-.85],[.53,1,-.85],[.5,1,-.85],[.47,1,-.85],[.44,1,-.85],[.4,1,-.85],[.37,1,-.85],[.35,1,-.85],[.32,1,-.85],[.3,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.3,1,-.85],[.32,1,-.85],[.35,1,-.85],[.37,1,-.85],[.4,1,-.85],[.44,1,-.85],[.47,1,-.85],[.5,1,-.85]],ploeg_smal:[[.5,1,.12],[.53,1,.12],[.56,1,.12],[.6,1,.12],[.63,1,.12],[.65,1,.12],[.68,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.68,1,.12],[.65,1,.12],[.63,1,.12],[.6,1,.12],[.56,1,.12],[.53,1,.12],[.5,1,.12],[.47,1,.12],[.44,1,.12],[.4,1,.12],[.37,1,.12],[.35,1,.12],[.32,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.32,1,.12],[.35,1,.12],[.37,1,.12],[.4,1,.12],[.44,1,.12],[.47,1,.12],[.5,1,.12]],vliegtuig_scheef:[[.5,1,.12],[.53,1,.12],[.57,1,.12],[.6,1,.12],[.63,1,.12],[.66,1,.12],[.69,1,.12],[.71,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.67,1,.12],[.65,1,.12],[.62,1,.12],[.58,1,.12],[.55,1,.12],[.52,1,.12],[.48,1,.12],[.45,1,.12],[.42,1,.12],[.38,1,.12],[.35,1,.12],[.33,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.29,1,.12],[.31,1,.12],[.34,1,.12],[.37,1,.12],[.4,1,.12],[.43,1,.12],[.47,1,.12],[.5,1,.12]],vliegtuig_binnen:[[.46,1,.12],[.51,1,.12],[.48,1,.12],[.45,1,.12],[.42,1,.12],[.39,1,.12],[.37,1,.12],[.35,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.34,1,.12],[.36,1,.12],[.38,1,.12],[.4,1,.12],[.43,1,.12],[.46,1,.12],[.49,1,.12],[.52,1,.12],[.48,1,.12],[.51,1,.12],[.54,1,.12],[.57,1,.12],[.6,1,.12],[.62,1,.12],[.64,1,.12],[.66,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.65,1,.12],[.63,1,.12],[.61,1,.12],[.58,1,.12],[.55,1,.12],[.52,1,.12],[.49,1,.12],[.46,1,.12]],parallel_wijd:[[.5,1,.12],[.53,1,.12],[.56,1,.12],[.6,1,.12],[.63,1,.12],[.65,1,.12],[.68,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.68,1,.12],[.65,1,.12],[.63,1,.12],[.6,1,.12],[.56,1,.12],[.53,1,.12],[.5,1,.12],[.47,1,.12],[.44,1,.12],[.4,1,.12],[.37,1,.12],[.35,1,.12],[.32,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.32,1,.12],[.35,1,.12],[.37,1,.12],[.4,1,.12],[.44,1,.12],[.47,1,.12],[.5,1,.12]],parallel_binnen:[[.46,1,.12],[.51,1,.12],[.48,1,.12],[.45,1,.12],[.42,1,.12],[.4,1,.12],[.38,1,.12],[.35,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.35,1,.12],[.38,1,.12],[.4,1,.12],[.42,1,.12],[.45,1,.12],[.48,1,.12],[.51,1,.12],[.54,1,.12],[.49,1,.12],[.52,1,.12],[.55,1,.12],[.58,1,.12],[.6,1,.12],[.62,1,.12],[.65,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.65,1,.12],[.62,1,.12],[.6,1,.12],[.58,1,.12],[.55,1,.12],[.52,1,.12],[.49,1,.12],[.46,1,.12]],knieen_achter:[[.5,1,-.85],[.56,1,-.85],[.62,1,-.85],[.67,1,-.85],[.72,1,-.85],[.77,1,-.85],[.82,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.82,1,-.85],[.77,1,-.85],[.72,1,-.85],[.67,1,-.85],[.62,1,-.85],[.56,1,-.85],[.5,1,-.85],[.44,1,-.85],[.38,1,-.85],[.33,1,-.85],[.27,1,-.85],[.23,1,-.85],[.18,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.18,1,-.85],[.23,1,-.85],[.27,1,-.85],[.33,1,-.85],[.38,1,-.85],[.44,1,-.85],[.5,1,-.85]],knieen_kijk:[[.5,1,.35],[.56,1,.35],[.62,1,.35],[.67,1,.35],[.72,1,.35],[.77,1,.35],[.82,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.82,1,.35],[.77,1,.35],[.72,1,.35],[.67,1,.35],[.62,1,.35],[.56,1,.35],[.5,1,.35],[.44,1,.35],[.38,1,.35],[.33,1,.35],[.27,1,.35],[.23,1,.35],[.18,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.18,1,.35],[.23,1,.35],[.27,1,.35],[.33,1,.35],[.38,1,.35],[.44,1,.35],[.5,1,.35]],dienblad_mee:[[.5,1,.12],[.56,1,.12],[.62,1,.12],[.68,1,.12],[.74,1,.12],[.79,1,.12],[.83,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.85,1,.12],[.81,1,.12],[.76,1,.12],[.71,1,.12],[.65,1,.12],[.59,1,.12],[.53,1,.12],[.47,1,.12],[.41,1,.12],[.35,1,.12],[.29,1,.12],[.24,1,.12],[.19,1,.12],[.15,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.17,1,.12],[.21,1,.12],[.26,1,.12],[.32,1,.12],[.38,1,.12],[.44,1,.12],[.5,1,.12]],dienblad_armen:[[.5,1,-.35],[.56,1,-.35],[.62,1,-.35],[.68,1,-.35],[.74,1,-.35],[.79,1,-.35],[.83,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.85,1,-.35],[.81,1,-.35],[.76,1,-.35],[.71,1,-.35],[.65,1,-.35],[.59,1,-.35],[.53,1,-.35],[.47,1,-.35],[.41,1,-.35],[.35,1,-.35],[.29,1,-.35],[.24,1,-.35],[.19,1,-.35],[.15,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.17,1,-.35],[.21,1,-.35],[.26,1,-.35],[.32,1,-.35],[.38,1,-.35],[.44,1,-.35],[.5,1,-.35]],stokinzet_mee:[[.5,1,.12],[.37,1,.12],[.75,1,.12],[.85,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.81,1,.12],[.7,1,.12],[.57,1,.12],[.57,1,.12],[.3,1,.12],[.19,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.15,1,.12],[.25,1,.12],[.37,1,.12],[.5,1,.12]],stokinzet_achter:[[.5,1,-.85],[.37,1,-.85],[.75,1,-.85],[.85,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.81,1,-.85],[.7,1,-.85],[.57,1,-.85],[.57,1,-.85],[.3,1,-.85],[.19,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.15,1,-.85],[.25,1,-.85],[.37,1,-.85],[.5,1,-.85]],schuifelen_achter:[[.5,1,-.85],[.56,1,-.85],[.62,1,-.85],[.67,1,-.85],[.72,1,-.85],[.77,1,-.85],[.82,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.82,1,-.85],[.77,1,-.85],[.72,1,-.85],[.67,1,-.85],[.62,1,-.85],[.56,1,-.85],[.5,1,-.85],[.44,1,-.85],[.38,1,-.85],[.33,1,-.85],[.27,1,-.85],[.23,1,-.85],[.18,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.18,1,-.85],[.23,1,-.85],[.27,1,-.85],[.33,1,-.85],[.38,1,-.85],[.44,1,-.85],[.5,1,-.85]],schuifelen_stijf:[[.5,1,-.25],[.56,1,-.25],[.62,1,-.25],[.67,1,-.25],[.72,1,-.25],[.77,1,-.25],[.82,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.82,1,-.25],[.77,1,-.25],[.72,1,-.25],[.67,1,-.25],[.62,1,-.25],[.56,1,-.25],[.5,1,-.25],[.44,1,-.25],[.38,1,-.25],[.33,1,-.25],[.27,1,-.25],[.23,1,-.25],[.18,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.18,1,-.25],[.23,1,-.25],[.27,1,-.25],[.33,1,-.25],[.38,1,-.25],[.44,1,-.25],[.5,1,-.25]],eenski_binnen:[[.46,1,.12],[.4,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.21,1,.12],[.51,1,.12],[.49,1,.12],[.79,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.6,1,.12],[.46,1,.12]],eenski_mee:[[.5,1,.12],[.65,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.86,1,.12],[.53,1,.12],[.47,1,.12],[.14,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.35,1,.12],[.5,1,.12]],sprongen_achter:[[.5,0,-.85],[.6,0,-.85],[.7,1,-.85],[.79,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.83,1,-.85],[.75,1,-.85],[.65,0,-.85],[.55,0,-.85],[.45,0,-.85],[.35,0,-.85],[.25,1,-.85],[.17,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.21,1,-.85],[.3,1,-.85],[.4,0,-.85],[.5,0,-.85]],sprongen_stijf:[[.5,0,-.25],[.6,0,-.25],[.7,1,-.25],[.79,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.83,1,-.25],[.75,1,-.25],[.65,0,-.25],[.55,0,-.25],[.45,0,-.25],[.35,0,-.25],[.25,1,-.25],[.17,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.21,1,-.25],[.3,1,-.25],[.4,0,-.25],[.5,0,-.25]],bulten_stijf:[[.5,1,-.25],[.62,1,-.25],[.72,1,-.25],[.82,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.82,1,-.25],[.72,1,-.25],[.62,1,-.25],[.5,1,-.25],[.38,1,-.25],[.27,1,-.25],[.18,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.18,1,-.25],[.27,1,-.25],[.38,1,-.25],[.5,1,-.25]],bulten_achter:[[.5,1,-.85],[.62,1,-.85],[.72,1,-.85],[.82,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.82,1,-.85],[.72,1,-.85],[.62,1,-.85],[.5,1,-.85],[.38,1,-.85],[.27,1,-.85],[.18,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.18,1,-.85],[.27,1,-.85],[.38,1,-.85],[.5,1,-.85]],ooievaar_binnen:[[.46,1,.12],[.49,1,.12],[.43,1,.12],[.33,1,.12],[.16,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.16,1,.12],[.33,1,.12],[.43,1,.12],[.49,1,.12],[.54,1,.12],[.51,1,.12],[.57,1,.12],[.67,1,.12],[.84,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.84,1,.12],[.67,1,.12],[.57,1,.12],[.51,1,.12],[.46,1,.12]],ooievaar_achter:[[.5,1,-.85],[.56,1,-.85],[.62,1,-.85],[.73,1,-.85],[.91,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[.91,1,-.85],[.73,1,-.85],[.62,1,-.85],[.56,1,-.85],[.5,1,-.85],[.44,1,-.85],[.38,1,-.85],[.27,1,-.85],[.09,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[.09,1,-.85],[.27,1,-.85],[.38,1,-.85],[.44,1,-.85],[.5,1,-.85]],javelin_binnen:[[.46,1,.12],[.49,1,.12],[.44,1,.12],[.38,1,.12],[.24,1,.12],[.13,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.13,1,.12],[.24,1,.12],[.38,1,.12],[.44,1,.12],[.49,1,.12],[.54,1,.12],[.51,1,.12],[.56,1,.12],[.62,1,.12],[.76,1,.12],[.87,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.87,1,.12],[.76,1,.12],[.62,1,.12],[.56,1,.12],[.51,1,.12],[.46,1,.12]],javelin_mee:[[.5,1,.12],[.55,1,.12],[.6,1,.12],[.68,1,.12],[.83,1,.12],[.95,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.95,1,.12],[.83,1,.12],[.68,1,.12],[.6,1,.12],[.55,1,.12],[.5,1,.12],[.45,1,.12],[.4,1,.12],[.32,1,.12],[.17,1,.12],[.05,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.05,1,.12],[.17,1,.12],[.32,1,.12],[.4,1,.12],[.45,1,.12],[.5,1,.12]],stapjes_achter:[[.2,1,-.85],[.82,1,-.85],[.83,1,-.85],[.85,1,-.85],[.26,1,-.85],[.28,1,-.85],[.29,1,-.85],[.9,1,-.85],[.92,1,-.85],[.93,1,-.85],[.34,1,-.85],[.34,1,-.85],[.34,1,-.85],[.94,1,-.85],[.94,1,-.85],[.94,1,-.85],[.34,1,-.85],[.34,1,-.85],[.34,1,-.85],[.94,1,-.85],[.94,1,-.85],[.94,1,-.85],[.34,1,-.85],[.34,1,-.85],[.34,1,-.85],[.94,1,-.85],[.94,1,-.85],[.93,1,-.85],[.32,1,-.85],[.3,1,-.85],[.29,1,-.85],[.88,1,-.85],[.86,1,-.85],[.85,1,-.85],[.23,1,-.85],[.22,1,-.85],[.2,1,-.85],[.78,1,-.85],[.77,1,-.85],[.75,1,-.85],[.14,1,-.85],[.12,1,-.85],[.11,1,-.85],[.7,1,-.85],[.68,1,-.85],[.67,1,-.85],[.06,1,-.85],[.06,1,-.85],[.66,1,-.85],[.66,1,-.85],[.66,1,-.85],[.06,1,-.85],[.06,1,-.85],[.06,1,-.85],[.06,1,-.85],[.66,1,-.85],[.66,1,-.85],[.66,1,-.85],[.06,1,-.85],[.06,1,-.85],[.66,1,-.85],[.66,1,-.85],[.66,1,-.85],[.07,1,-.85],[.08,1,-.85],[.1,1,-.85],[.11,1,-.85],[.72,1,-.85],[.74,1,-.85],[.75,1,-.85],[.17,1,-.85],[.18,1,-.85],[.8,1,-.85]],stapjes_stijf:[[.2,1,-.25],[.82,1,-.25],[.83,1,-.25],[.85,1,-.25],[.26,1,-.25],[.28,1,-.25],[.29,1,-.25],[.9,1,-.25],[.92,1,-.25],[.93,1,-.25],[.34,1,-.25],[.34,1,-.25],[.34,1,-.25],[.94,1,-.25],[.94,1,-.25],[.94,1,-.25],[.34,1,-.25],[.34,1,-.25],[.34,1,-.25],[.94,1,-.25],[.94,1,-.25],[.94,1,-.25],[.34,1,-.25],[.34,1,-.25],[.34,1,-.25],[.94,1,-.25],[.94,1,-.25],[.93,1,-.25],[.32,1,-.25],[.3,1,-.25],[.29,1,-.25],[.88,1,-.25],[.86,1,-.25],[.85,1,-.25],[.23,1,-.25],[.22,1,-.25],[.2,1,-.25],[.78,1,-.25],[.77,1,-.25],[.75,1,-.25],[.14,1,-.25],[.12,1,-.25],[.11,1,-.25],[.7,1,-.25],[.68,1,-.25],[.67,1,-.25],[.06,1,-.25],[.06,1,-.25],[.66,1,-.25],[.66,1,-.25],[.66,1,-.25],[.06,1,-.25],[.06,1,-.25],[.06,1,-.25],[.06,1,-.25],[.66,1,-.25],[.66,1,-.25],[.66,1,-.25],[.06,1,-.25],[.06,1,-.25],[.66,1,-.25],[.66,1,-.25],[.66,1,-.25],[.07,1,-.25],[.08,1,-.25],[.1,1,-.25],[.11,1,-.25],[.72,1,-.25],[.74,1,-.25],[.75,1,-.25],[.17,1,-.25],[.18,1,-.25],[.8,1,-.25]],slepen_binnen:[[.46,1,.12],[.49,1,.12],[.44,1,.12],[.39,1,.12],[.34,1,.12],[.3,1,.12],[.26,1,.12],[.23,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.24,1,.12],[.28,1,.12],[.32,1,.12],[.37,1,.12],[.41,1,.12],[.46,1,.12],[.51,1,.12],[.49,1,.12],[.54,1,.12],[.59,1,.12],[.63,1,.12],[.68,1,.12],[.72,1,.12],[.76,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.77,1,.12],[.74,1,.12],[.7,1,.12],[.66,1,.12],[.61,1,.12],[.56,1,.12],[.51,1,.12],[.46,1,.12]],slepen_armen:[[.5,1,-.35],[.56,1,-.35],[.61,1,-.35],[.66,1,-.35],[.71,1,-.35],[.76,1,-.35],[.8,1,-.35],[.84,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.82,1,-.35],[.78,1,-.35],[.74,1,-.35],[.69,1,-.35],[.64,1,-.35],[.58,1,-.35],[.53,1,-.35],[.47,1,-.35],[.42,1,-.35],[.36,1,-.35],[.31,1,-.35],[.26,1,-.35],[.22,1,-.35],[.18,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.16,1,-.35],[.2,1,-.35],[.24,1,-.35],[.29,1,-.35],[.34,1,-.35],[.39,1,-.35],[.44,1,-.35],[.5,1,-.35]],treinsporen_slip:[[.5,1,.12],[.54,1,.12],[.58,1,.12],[.62,1,.12],[.65,1,.12],[.69,1,.12],[.72,1,.12],[.76,1,.12],[.79,1,.12],[.82,1,.12],[.84,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.84,1,.12],[.82,1,.12],[.79,1,.12],[.76,1,.12],[.72,1,.12],[.69,1,.12],[.65,1,.12],[.62,1,.12],[.58,1,.12],[.54,1,.12],[.5,1,.12],[.46,1,.12],[.42,1,.12],[.38,1,.12],[.35,1,.12],[.31,1,.12],[.27,1,.12],[.24,1,.12],[.21,1,.12],[.18,1,.12],[.16,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.16,1,.12],[.18,1,.12],[.21,1,.12],[.24,1,.12],[.27,1,.12],[.31,1,.12],[.35,1,.12],[.38,1,.12],[.42,1,.12],[.46,1,.12],[.5,1,.12]],treinsporen_wijd:[[.5,1,.12],[.54,1,.12],[.58,1,.12],[.62,1,.12],[.65,1,.12],[.69,1,.12],[.72,1,.12],[.76,1,.12],[.79,1,.12],[.82,1,.12],[.84,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.84,1,.12],[.82,1,.12],[.79,1,.12],[.76,1,.12],[.72,1,.12],[.69,1,.12],[.65,1,.12],[.62,1,.12],[.58,1,.12],[.54,1,.12],[.5,1,.12],[.46,1,.12],[.42,1,.12],[.38,1,.12],[.35,1,.12],[.31,1,.12],[.27,1,.12],[.24,1,.12],[.21,1,.12],[.18,1,.12],[.16,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.16,1,.12],[.18,1,.12],[.21,1,.12],[.24,1,.12],[.27,1,.12],[.31,1,.12],[.35,1,.12],[.38,1,.12],[.42,1,.12],[.46,1,.12],[.5,1,.12]],bergski_binnen:[[.75,1,.12],[.75,1,.12],[.75,1,.12],[.75,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.75,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.75,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.75,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.75,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.74,1,.12],[.68,1,.12],[.61,1,.12],[.59,1,.12],[.34,1,.12],[.28,1,.12],[.24,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.24,1,.12],[.25,1,.12],[.25,1,.12],[.25,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.25,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.25,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.25,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.25,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.26,1,.12],[.32,1,.12],[.39,1,.12],[.41,1,.12],[.66,1,.12],[.72,1,.12],[.76,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.76,1,.12]],bergski_stijf:[[.21,1,-.25],[.21,1,-.25],[.21,1,-.25],[.21,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[.21,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[.21,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[.21,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[.21,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[.22,1,-.25],[.28,1,-.25],[.36,1,-.25],[.37,1,-.25],[.69,1,-.25],[.75,1,-.25],[.8,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.8,1,-.25],[.79,1,-.25],[.79,1,-.25],[.79,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[.79,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[.79,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[.79,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[.79,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[.78,1,-.25],[.72,1,-.25],[.64,1,-.25],[.63,1,-.25],[.31,1,-.25],[.25,1,-.25],[.2,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.2,1,-.25]],zijslip_binnen:[[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.73,1,.12],[.68,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.68,1,.12],[.75,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.76,1,.12],[.71,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.65,1,.12],[.65,1,.12],[.64,1,.12],[.63,1,.12],[.61,1,.12],[.58,1,.12],[.55,1,.12],[.51,1,.12],[.53,1,.12],[.49,1,.12],[.45,1,.12],[.42,1,.12],[.39,1,.12],[.37,1,.12],[.36,1,.12],[.35,1,.12],[.35,1,.12],[.34,1,.12],[.34,1,.12],[.29,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.27,1,.12],[.32,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.32,1,.12],[.25,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.24,1,.12],[.29,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.35,1,.12],[.35,1,.12],[.36,1,.12],[.37,1,.12],[.39,1,.12],[.42,1,.12],[.45,1,.12],[.49,1,.12],[.53,1,.12],[.51,1,.12],[.55,1,.12],[.58,1,.12],[.61,1,.12],[.63,1,.12],[.64,1,.12],[.65,1,.12],[.65,1,.12],[.66,1,.12],[.66,1,.12],[.71,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12]],zijslip_mee:[[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.23,1,.12],[.29,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.29,1,.12],[.21,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.2,1,.12],[.26,1,.12],[.3,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.32,1,.12],[.33,1,.12],[.34,1,.12],[.36,1,.12],[.39,1,.12],[.42,1,.12],[.46,1,.12],[.5,1,.12],[.54,1,.12],[.58,1,.12],[.61,1,.12],[.64,1,.12],[.66,1,.12],[.67,1,.12],[.68,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.74,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.77,1,.12],[.71,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.71,1,.12],[.79,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.8,1,.12],[.74,1,.12],[.7,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.68,1,.12],[.67,1,.12],[.66,1,.12],[.64,1,.12],[.61,1,.12],[.58,1,.12],[.54,1,.12],[.5,1,.12],[.46,1,.12],[.42,1,.12],[.39,1,.12],[.36,1,.12],[.34,1,.12],[.33,1,.12],[.32,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.26,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12]],blad_stijf:[[.31,1,-.25],[.31,1,-.25],[.31,1,-.25],[.31,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.31,1,-.25],[.31,1,-.25],[.31,1,-.25],[.31,1,-.25]],blad_kijk:[[.31,1,.35],[.31,1,.35],[.31,1,.35],[.31,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.31,1,.35],[.31,1,.35],[.31,1,.35],[.31,1,.35]],slingers_mee:[[.3,1,.12],[.35,1,.12],[.38,1,.12],[.67,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.67,1,.12],[.62,1,.12],[.43,1,.12],[.39,1,.12],[.32,1,.12],[.26,1,.12],[.2,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.22,1,.12],[.28,1,.12],[.35,1,.12],[.38,1,.12],[.67,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.67,1,.12],[.62,1,.12],[.43,1,.12],[.39,1,.12],[.32,1,.12],[.26,1,.12],[.2,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.22,1,.12],[.31,1,.12],[.72,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.74,1,.12],[.65,1,.12],[.62,1,.12],[.33,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.33,1,.12],[.38,1,.12],[.57,1,.12],[.61,1,.12],[.68,1,.12],[.74,1,.12],[.8,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.78,1,.12],[.72,1,.12],[.65,1,.12],[.62,1,.12],[.33,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.33,1,.12],[.38,1,.12],[.57,1,.12],[.61,1,.12],[.68,1,.12],[.74,1,.12],[.8,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.78,1,.12],[.69,1,.12],[.28,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.25,1,.12]],slingers_stijf:[[.3,1,-.25],[.35,1,-.25],[.38,1,-.25],[.67,1,-.25],[.7,1,-.25],[.72,1,-.25],[.72,1,-.25],[.72,1,-.25],[.7,1,-.25],[.67,1,-.25],[.62,1,-.25],[.43,1,-.25],[.39,1,-.25],[.32,1,-.25],[.26,1,-.25],[.2,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.22,1,-.25],[.28,1,-.25],[.35,1,-.25],[.38,1,-.25],[.67,1,-.25],[.7,1,-.25],[.72,1,-.25],[.72,1,-.25],[.72,1,-.25],[.7,1,-.25],[.67,1,-.25],[.62,1,-.25],[.43,1,-.25],[.39,1,-.25],[.32,1,-.25],[.26,1,-.25],[.2,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.22,1,-.25],[.31,1,-.25],[.72,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.74,1,-.25],[.65,1,-.25],[.62,1,-.25],[.33,1,-.25],[.3,1,-.25],[.28,1,-.25],[.28,1,-.25],[.28,1,-.25],[.3,1,-.25],[.33,1,-.25],[.38,1,-.25],[.57,1,-.25],[.61,1,-.25],[.68,1,-.25],[.74,1,-.25],[.8,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.78,1,-.25],[.72,1,-.25],[.65,1,-.25],[.62,1,-.25],[.33,1,-.25],[.3,1,-.25],[.28,1,-.25],[.28,1,-.25],[.28,1,-.25],[.3,1,-.25],[.33,1,-.25],[.38,1,-.25],[.57,1,-.25],[.61,1,-.25],[.68,1,-.25],[.74,1,-.25],[.8,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.78,1,-.25],[.69,1,-.25],[.28,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.25,1,-.25]],hockeystop_mee:[[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.21,1,.12],[.25,1,.12],[.28,1,.12],[.3,1,.12],[.32,1,.12],[.33,1,.12],[.34,1,.12],[.35,1,.12],[.37,1,.12],[.39,1,.12],[.42,1,.12],[.45,1,.12],[.48,1,.12],[.49,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.53,1,.12],[.58,1,.12],[.63,1,.12],[.71,1,.12],[.81,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.79,1,.12],[.75,1,.12],[.72,1,.12],[.7,1,.12],[.68,1,.12],[.67,1,.12],[.66,1,.12],[.65,1,.12],[.63,1,.12],[.61,1,.12],[.58,1,.12],[.55,1,.12],[.52,1,.12],[.51,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.47,1,.12],[.42,1,.12],[.37,1,.12],[.29,1,.12],[.19,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12]],hockeystop_binnen:[[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.75,1,.12],[.72,1,.12],[.69,1,.12],[.66,1,.12],[.65,1,.12],[.64,1,.12],[.63,1,.12],[.62,1,.12],[.6,1,.12],[.58,1,.12],[.55,1,.12],[.52,1,.12],[.5,1,.12],[.48,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.52,1,.12],[.49,1,.12],[.45,1,.12],[.4,1,.12],[.33,1,.12],[.23,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.25,1,.12],[.28,1,.12],[.31,1,.12],[.34,1,.12],[.35,1,.12],[.36,1,.12],[.37,1,.12],[.38,1,.12],[.4,1,.12],[.42,1,.12],[.45,1,.12],[.48,1,.12],[.5,1,.12],[.52,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.48,1,.12],[.51,1,.12],[.55,1,.12],[.6,1,.12],[.67,1,.12],[.77,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12]],draaislip_mee:[[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.34,1,.12],[.34,1,.12],[.35,1,.12],[.36,1,.12],[.37,1,.12],[.39,1,.12],[.41,1,.12],[.44,1,.12],[.47,1,.12],[.5,1,.12],[.53,1,.12],[.56,1,.12],[.59,1,.12],[.61,1,.12],[.63,1,.12],[.64,1,.12],[.65,1,.12],[.66,1,.12],[.66,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.66,1,.12],[.66,1,.12],[.65,1,.12],[.64,1,.12],[.63,1,.12],[.61,1,.12],[.59,1,.12],[.56,1,.12],[.53,1,.12],[.5,1,.12],[.47,1,.12],[.44,1,.12],[.41,1,.12],[.39,1,.12],[.37,1,.12],[.36,1,.12],[.35,1,.12],[.34,1,.12],[.34,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12]],draaislip_binnen:[[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.62,1,.12],[.61,1,.12],[.6,1,.12],[.58,1,.12],[.56,1,.12],[.53,1,.12],[.5,1,.12],[.53,1,.12],[.5,1,.12],[.47,1,.12],[.44,1,.12],[.42,1,.12],[.4,1,.12],[.39,1,.12],[.38,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.38,1,.12],[.39,1,.12],[.4,1,.12],[.42,1,.12],[.44,1,.12],[.47,1,.12],[.5,1,.12],[.48,1,.12],[.5,1,.12],[.53,1,.12],[.56,1,.12],[.58,1,.12],[.6,1,.12],[.61,1,.12],[.62,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12]],bergop_mee:[[.18,1,.12],[.19,1,.12],[.19,1,.12],[.2,1,.12],[.2,1,.12],[.21,1,.12],[.23,1,.12],[.24,1,.12],[.26,1,.12],[.28,1,.12],[.31,1,.12],[.36,1,.12],[.37,1,.12],[.69,1,.12],[.75,1,.12],[.8,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.81,1,.12],[.74,1,.12],[.66,1,.12],[.57,1,.12],[.45,1,.12],[.61,1,.12],[.66,1,.12],[.71,1,.12],[.75,1,.12],[.79,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.81,1,.12],[.81,1,.12],[.8,1,.12],[.8,1,.12],[.79,1,.12],[.77,1,.12],[.76,1,.12],[.74,1,.12],[.72,1,.12],[.69,1,.12],[.64,1,.12],[.63,1,.12],[.31,1,.12],[.25,1,.12],[.2,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.19,1,.12],[.26,1,.12],[.34,1,.12],[.43,1,.12],[.55,1,.12],[.39,1,.12],[.34,1,.12],[.29,1,.12],[.25,1,.12],[.21,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12]],bergop_achter:[[.18,1,-.85],[.19,1,-.85],[.19,1,-.85],[.2,1,-.85],[.2,1,-.85],[.21,1,-.85],[.23,1,-.85],[.24,1,-.85],[.26,1,-.85],[.28,1,-.85],[.31,1,-.85],[.36,1,-.85],[.37,1,-.85],[.69,1,-.85],[.75,1,-.85],[.8,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.81,1,-.85],[.74,1,-.85],[.66,1,-.85],[.57,1,-.85],[.45,1,-.85],[.61,1,-.85],[.66,1,-.85],[.71,1,-.85],[.75,1,-.85],[.79,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.81,1,-.85],[.81,1,-.85],[.8,1,-.85],[.8,1,-.85],[.79,1,-.85],[.77,1,-.85],[.76,1,-.85],[.74,1,-.85],[.72,1,-.85],[.69,1,-.85],[.64,1,-.85],[.63,1,-.85],[.31,1,-.85],[.25,1,-.85],[.2,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.19,1,-.85],[.26,1,-.85],[.34,1,-.85],[.43,1,-.85],[.55,1,-.85],[.39,1,-.85],[.34,1,-.85],[.29,1,-.85],[.25,1,-.85],[.21,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85]],helikopter_achter:[[.5,1,-.85],[.49,1,-.85],[.49,1,-.85],[.48,1,-.85],[.48,1,-.85],[.47,1,-.85],[.47,1,-.85],[.46,1,-.85],[.45,1,-.85],[.44,1,-.85],[.44,1,-.85],[.43,1,-.85],[.42,1,-.85],[.41,1,-.85],[.4,1,-.85],[.4,1,-.85],[.39,1,-.85],[.39,1,-.85],[.39,1,-.85],[.39,1,-.85],[.39,1,-.85],[.39,1,-.85],[.4,1,-.85],[.4,1,-.85],[.41,1,-.85],[.42,1,-.85],[.42,1,-.85],[.43,1,-.85],[.44,1,-.85],[.45,1,-.85],[.45,1,-.85],[.46,1,-.85],[.47,1,-.85],[.47,1,-.85],[.48,1,-.85],[.49,1,-.85],[.49,1,-.85],[.5,1,-.85],[.5,1,-.85],[.51,1,-.85],[.51,1,-.85],[.52,1,-.85],[.53,1,-.85],[.53,1,-.85],[.54,1,-.85],[.55,1,-.85],[.55,1,-.85],[.56,1,-.85],[.57,1,-.85],[.58,1,-.85],[.58,1,-.85],[.59,1,-.85],[.6,1,-.85],[.6,1,-.85],[.61,1,-.85],[.61,1,-.85],[.61,1,-.85],[.61,1,-.85],[.61,1,-.85],[.61,1,-.85],[.6,1,-.85],[.6,1,-.85],[.59,1,-.85],[.58,1,-.85],[.57,1,-.85],[.56,1,-.85],[.56,1,-.85],[.55,1,-.85],[.54,1,-.85],[.53,1,-.85],[.53,1,-.85],[.52,1,-.85],[.52,1,-.85],[.51,1,-.85],[.51,1,-.85],[.5,1,-.85]],helikopter_stijf:[[.5,1,-.25],[.49,1,-.25],[.49,1,-.25],[.48,1,-.25],[.48,1,-.25],[.47,1,-.25],[.47,1,-.25],[.46,1,-.25],[.45,1,-.25],[.44,1,-.25],[.44,1,-.25],[.43,1,-.25],[.42,1,-.25],[.41,1,-.25],[.4,1,-.25],[.4,1,-.25],[.39,1,-.25],[.39,1,-.25],[.39,1,-.25],[.39,1,-.25],[.39,1,-.25],[.39,1,-.25],[.4,1,-.25],[.4,1,-.25],[.41,1,-.25],[.42,1,-.25],[.42,1,-.25],[.43,1,-.25],[.44,1,-.25],[.45,1,-.25],[.45,1,-.25],[.46,1,-.25],[.47,1,-.25],[.47,1,-.25],[.48,1,-.25],[.49,1,-.25],[.49,1,-.25],[.5,1,-.25],[.5,1,-.25],[.51,1,-.25],[.51,1,-.25],[.52,1,-.25],[.53,1,-.25],[.53,1,-.25],[.54,1,-.25],[.55,1,-.25],[.55,1,-.25],[.56,1,-.25],[.57,1,-.25],[.58,1,-.25],[.58,1,-.25],[.59,1,-.25],[.6,1,-.25],[.6,1,-.25],[.61,1,-.25],[.61,1,-.25],[.61,1,-.25],[.61,1,-.25],[.61,1,-.25],[.61,1,-.25],[.6,1,-.25],[.6,1,-.25],[.59,1,-.25],[.58,1,-.25],[.57,1,-.25],[.56,1,-.25],[.56,1,-.25],[.55,1,-.25],[.54,1,-.25],[.53,1,-.25],[.53,1,-.25],[.52,1,-.25],[.52,1,-.25],[.51,1,-.25],[.51,1,-.25],[.5,1,-.25]]}};var Zu=new URL(".",document.currentScript.src).href,Of={rood:["#ee6a1f","#ffd9c2"],pool:["#f4f7fb","#b9c8dc"],zilver:["#8e9aad","#dfe5ee"],woestijn:["#e2b77c","#b07a4a"],zwart:["#3a4054","#e88a8a"],goud:["#f2b632","#9a6a00"],regenboog:["#ffffff","#ffffff"]},ns="rood",rt={},at="squat",Ou=!1,Tr=!1,Ha=!1,Wa=!0,mt=0,_i=null;var Rn=!1,Xa=1,Bu=1,Cn=null,Bn=!1,Jt=null,Rr=null,ku=null,jt=document.createElement("canvas");jt.className="d3c";jt.setAttribute("aria-hidden","true");var wt=null,Wt=null,wr=0,Jn=!1,zu=null;try{wt=new nc({canvas:jt,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{Jn=!0}var $a=Math.min(2,devicePixelRatio||1);wt&&(wt.setPixelRatio($a),wt.shadowMap.enabled=!0,wt.shadowMap.type=ws,wt.toneMapping=xa,wt.toneMappingExposure=1.04);jt.addEventListener("webglcontextlost",s=>{s.preventDefault(),Jn=!0,qt.weg(),qt.stuk&&qt.stuk()});var xi=new si,Sn=new It(30,1,.1,260),lx=new bs("#eef6ff","#b4c8e2",1.7),bn=new li("#fff6ea",2.6);bn.position.set(-2.6,4.6,3.4);bn.castShadow=!0;{let s=(navigator.hardwareConcurrency||4)>4?2048:1024;bn.shadow.mapSize.set(s,s)}bn.shadow.radius=5;bn.shadow.normalBias=.02;Object.assign(bn.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:.5,far:12});xi.add(lx,bn,bn.target);var _c=new ht;xi.add(_c);var xc=new qe(new oa(1,64),new Zt({color:"#ffffff",roughness:1}));xc.rotation.x=-Math.PI/2;xc.position.y=-.004;_c.add(xc);var Ju=new qe(new fn(12,12),new ys({opacity:.16}));Ju.rotation.x=-Math.PI/2;Ju.receiveShadow=!0;_c.add(Ju);var Ns=13*Math.PI/180,Ds=1.95,xn=null,ja=new ht,Gu=new ht,cx=s=>new Zt({color:s,roughness:.95});wt&&(xn=Lf(xi,wt,Ns),ja=xn.piste,Gu=xn.ver,ja.visible=Gu.visible=!1);var fc=44,Pu=[-1,1,-1,1].map((s,e)=>{let t=new yt,n=new Float32Array((fc+1)*6),i=[];for(let a=0;a<fc;a++){let o=a*2;i.push(o,o+1,o+2,o+1,o+3,o+2)}t.setAttribute("position",new zt(n,3)),t.setIndex(i);let r=new qe(t,new Dt({color:"#a9c1de",side:2,transparent:!0,opacity:.45,depthWrite:!1}));return r.frustumCulled=!1,r.userData.sd=s,r.userData.b=e>1,r.renderOrder=1,ja.add(r),r}),ux=new jr("#d9e8f7",16,46),an=-1.12,Vu={mat:1,wd:2.2,r:.86,cy:.3,ky:.95,m:1.05,st:.8},Bf={...Vu,v:-1.57,o:-.75,k:-1.57,n:-1.57},Lu=[1,0,0,0],hc=[1,1,0,0],kf=[0,1,1,0],Nu=[0,0,0,1],hx=[0,0,1,0],Ir={marcheren:{k:an,r:1.08,cy:.82},armcirkels:{k:-.6,wd:1.9,cy:.88,r:1.12,ky:1.1},heupcirkels:{k:-.35,r:1.08,cy:.82},lichtsquat:{k:an,r:1.08,cy:.82},zijstappen:{k:0,m:.95,r:1.08,cy:.82},squat:{k:an,b:.52,sa:hc},muurzit:{k:an,n:an,b:.62,m:.95,muur:1,sa:Lu},uitval:{k:an,b:.5,m:1,sa:hc},zijuitval:{k:0,b:1,m:1.02,br:1.7,sa:hc},kuit:{k:an,n:-2.75,sk:-2.75,b:.45,m:.8,r:1.1,cy:.86,sa:Nu},vliegtuigje:{k:an,n:an,b:.85,br:1.5,m:1,wd:1.95,sa:kf,sk:-1.9},bruggetje:{...Vu,k:-1.3,n:-1.3,sa:kf},beenzij:{...Bf,cy:.4,sh:1},plank:{...Vu,k:-1.3,n:-1.3,sb:[1,0,.8]},zijplank:{...Bf,st:1.22,r:.95,cy:.55,sb:[.6,1,.4],sh:.8},eenbeen:{k:-.75,n:-.7,b:.75,br:1.5,wd:1.8,m:.8,r:1.08,cy:.84,sa:[0,1,0,.7],sh:1,sk:-2.5},schaats:{k:0,b:1,br:1.7,wd:2.2,m:1.05,sa:hc,sh:.8},kniemuur:{k:-1.95,o:-1.95,n:-1.95,b:.62,m:.95,muur:-1,r:1.08,cy:.82,sa:Nu,sk:-2.2},quadrek:{k:an,n:an,b:.55,m:.8,r:1.1,cy:.85,sa:Lu},hamrek:{k:an,n:an,b:.8,br:1.5,mat:1,m:1.05,r:.86,cy:.42,ky:.95,wd:1.75,sa:hx},heuprek:{k:an,n:an,b:.62,br:1.35,mat:1,m:1,sa:Lu},kuitrek:{k:-1.95,o:-1.95,n:-1.95,b:.72,br:1.4,m:1,muur:-1,r:1.1,cy:.82,wd:1.9,sa:Nu,sk:-2.3}},Tt=(s,e,t)=>{let n=s[e],i=Math.min(n.length-1.0001,Math.max(0,t*15)),r=i|0;return n[r]+(n[r+1]-n[r])*(i-r)},_n=uc.piste,on=()=>!!_n[at],zf=new Zt({color:"#e3c9a6",roughness:1,emissive:"#e3c9a6",emissiveIntensity:.28}),Gf=new Zt({color:"#a86f42",roughness:1}),dx=new Zt({color:"#e5b33a",roughness:.95}),ln={sa:{value:new st},sh:{value:0},sb:{value:new st},spier:{value:0},tijd:{value:0}},Du={},$u=new ac,he=null,Fe=null,Vf=0;function fx(s,e){let t={};s.scene.traverse(i=>{i.isMesh&&(i.castShadow=!0,i.frustumCulled=!1,i.material&&!t[i.material.name]&&(t[i.material.name]=i.material),i.material=t[i.material.name])});for(let[i,r]of Object.entries(t))r.metalness=0,xn&&/^(helm|glas|gesp|skirand|skischoen|ski)$/.test(i)&&(r.envMap=xn.spiegel,r.envMapIntensity=i==="glas"?.9:.45);let n=t.broek;return n.onBeforeCompile=i=>{i.uniforms.uS=ln.spier,i.uniforms.uA=ln.sa,i.uniforms.uH=ln.sh,i.uniforms.uT=ln.tijd,i.vertexShader=`attribute vec4 _spier;attribute float _heup;uniform vec4 uA;uniform float uH;varying float vS;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vS=min(1.,dot(_spier,uA)+_heup*uH);`),i.fragmentShader=`uniform float uS;uniform float uT;varying float vS;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float sp=smoothstep(.08,.85,vS)*uS;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.13,.02),sp);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.12,.01)*sp*(.35+.25*sin(uT*3.));`)},t.jas.onBeforeCompile=i=>{i.uniforms.uS=ln.spier,i.uniforms.uT=ln.tijd,i.uniforms.uB=ln.sb,i.vertexShader=`attribute vec4 _romp;uniform vec4 uB;varying float vS;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vS=min(1.,dot(_romp,uB));`),i.fragmentShader=`uniform float uS;uniform float uT;varying float vS;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float sp=smoothstep(.08,.85,vS)*uS;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.13,.02),sp);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.12,.01)*sp*(.35+.25*sin(uT*3.));`)},t.vacht.onBeforeCompile=i=>{i.uniforms.uR=Kf,i.vertexShader=`varying vec3 vO;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO=normal;`),i.fragmentShader=`uniform float uR;varying vec3 vO;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(uR>.5){float h=fract(.5+.33*vO.x+.2*vO.y);diffuseColor.rgb=.12+.88*clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}`)},{scene:s.scene,clips:s.animations,m:t}}var Kf={value:0},px=s=>Du[s]||(Du[s]=$u.loadAsync(`${Zu}${s}.glb`).then(e=>fx(e,s)).catch(e=>{throw delete Du[s],e})),Hf=s=>{let e=rc(s.scene),t=new _a(e),n={};s.clips.forEach(c=>{n[c.name]=t.clipAction(c).setLoop(Ra,1/0)});let i={};e.traverse(c=>{i[c.name]=c});let r=new ht,a=new qe(new fn(1.05,1.75),zf),o=new qe(new fn(1.05,.11),Gf);a.position.y=.875,o.position.set(0,.055,.004),zf.side=Gf.side=2,a.receiveShadow=!0,r.add(a,o),r.visible=!1;let l=new qe(new dn(.66,.014,1.98),dx);return l.position.y=.004,l.receiveShadow=!0,l.visible=!1,e.add(l),e.add(r),xi.add(e),{wand:r,kleedje:l,lijf:rt.lijf,o:e,mix:t,act:n,n:i,m:s.m,nu:null}},dc=(s,e)=>{s.nu!==e&&(s.mix.stopAllAction(),s.act[e].reset().play(),s.nu=e)},Hu="",za={};async function qa(s){if(za[s])return za[s];let e=await px(s);if(za[s])return za[s];let t=rt;rt={...rt,lijf:s};let n={A:Hf(e),B:Hf(e)};return rt=t,n.A.o.visible=n.B.o.visible=!1,za[s]=n}function Wu(s){he&&he!==s.A&&(he.o.visible=Fe.o.visible=!1),he=s.A,Fe=s.B,he.o.visible=!0,Hu=he.lijf}async function Wf(){let s=rt.lijf,e=++Vf,t=await qa(s);return e!==Vf?!1:(Wu(t),!0)}function pc(){if(!he)return;let s=he.m,e=(a,o)=>s[a]&&o&&s[a].color.set(o),t=rt.hoofd!=="mens",n=on()||at==="ik"&&Wa,i=Of[ns]||Of.rood;Kf.value=ns==="regenboog"?1:0,e("jas",rt.jas),e("accent",rt.jas==="#ffcf3f"||rt.jas==="#e9edf3"?"#1b2a4a":"#ffffff"),e("broek",rt.broek),e("helm",rt.helm),e("glas",rt.glas),e("haar",rt.haar),e("ski",rt.ski),e("stok",rt.stok),e("sjaal",rt.sjaal),e("rugzak",rt.rugzak),e("vacht",i[0]),e("oorin",i[1]),e("hand",t||on()?"#20283d":"#f0c3a0"),e("kraag",t?"#d8324f":"#ffffff");let r=!Ir[at];for(let a of[he,Fe]){let o=(l,c)=>{a.n[l]&&(a.n[l].visible=!!c)};o("hoofd_vos",t),o("hoofd_mens",!t),o("oren",t&&ns!=="woestijn"),o("oren_groot",t&&ns==="woestijn"),o("helm",n),o("haar_kort",!t&&!n),o("staartjes",!t&&rt.kapsel==="staartjes"),o("haar_lang",!t&&rt.kapsel==="lang"),o("bril_mens",!t&&rt.bril),o("bril_vos",t&&rt.bril),o("baard",!t&&rt.baard),o("sproeten",!t&&rt.sproeten),o("sjaal",r&&rt.sjaal),o("kraag",!(r&&rt.sjaal));for(let l of["L","R"])o("schoen"+l,!on()),o("skischoen"+l,on()),o("schacht"+l,on());o("rugzak",r&&rt.rugzak);for(let l of["skiL","skiR"])o(l,on());for(let l of["stokL","stokR"])o(l,on()&&_n[at].stok)}}var Xu=s=>{let e=Ir[at];return s==="achter"?e?(e.v||0)+Math.PI:Math.PI:s==="schuin"||s==="begin"&&!e?on()?/^(stokinzet|hockeystop|draaislip|bergski|zijslip|bergop|blad|slingers)$/.test(at)?-.16:-.42:-.25:s==="opzij"?e&&e.o!==void 0?e.o:an:s==="voren"?e&&e.v||0:s==="naast"?e&&e.n||0:s==="spier"?e&&e.sk!==void 0?e.sk:null:e?e.k:-.25};function Ya(){if(!he)return;let s=on(),e=Ir[at],t=!!(e&&e.b||e&&e.st)&&Ha;_c.visible=!s,ja.visible=Gu.visible=s;let n=s&&Bn&&Cn&&!!Fe.act[at+"_"+Cn];he.o.rotation.x=Fe.o.rotation.x=s?Ns:0,xi.fog=s?ux:null,Fe.o.visible=t||!!n;let i=/^(meisje|jongen)$/.test(rt.lijf)?.8:1,r=t&&!e.st?e.b*i:0,a=t&&e.n||0,o=Math.cos(a)*r,l=-Math.sin(a)*r;he.o.position.set(-o,t&&e.st?e.st:0,-l),Fe.o.position.set(o,0,l),n&&(he.o.position.set(-1.02,0,0),Fe.o.position.set(1.02,0,0));for(let d of[he,Fe]){let f=e&&e.muur;d.wand.visible=!!f,f&&(d.wand.position.z=uc.muur[d.lijf][at]+(f>0?-.004:.004),d.wand.rotation.y=f>0?0:Math.PI),d.kleedje.visible=!!(e&&e.mat)}let c=e?at:s?Cn&&!Bn&&he.act[at+"_"+Cn]?at+"_"+Cn:at:"zwaai",u=he.nu?he.act[he.nu].time:0,h=he.nu&&he.nu.split("_")[0]===c.split("_")[0];if(dc(he,c),h&&(he.act[c].time=u),n&&Fe.act[at+"_"+Cn]&&(dc(Fe,at+"_"+Cn),Fe.act[Fe.nu].time=he.act[c].time),t&&dc(Fe,at+"fout"),t&&(he.act[at].time=0,Fe.act[at+"fout"].time=0),xc.scale.setScalar(t&&!e.st?e.b+.75:e?e.m||.86:.62),ln.spier.value=e&&Tr||s&&Jt&&Jt.spier?1:0,s&&Jt&&Jt.spier&&(ln.sa.value.set(...Jt.spier.sa||[0,0,0,0]),ln.sh.value=Jt.spier.sh||0,ln.sb.value.set(...Jt.spier.sb||[0,0,0],0)),e&&(ln.sa.value.set(...e.sa||[0,0,0,0]),ln.sh.value=e.sh||0,ln.sb.value.set(...e.sb||[0,0,0],0)),s){let d=_n[at];if(qu.forEach(f=>f.visible=!!d.bult),d.bult){let f=d.T*Ds/4;qu.forEach(g=>g.scale.set(1.15,d.bult/.22,f))}}}var mx=new ca(Array.from({length:14},(s,e)=>{let t=1-e/13;return new De(Math.max(1e-4,t),.22*Math.cos(t*Math.PI/2)**2)}),28),qu=Array.from({length:14},()=>{let s=new qe(mx,cx("#d9e5f5"));return s.receiveShadow=!0,s.visible=!1,ja.add(s),s}),Cr=Cu(xi,Ns),mc=Cu(xi,Ns),Uu={},Xf=s=>Uu[s]||(Uu[s]=Promise.all([$u.loadAsync(`${Zu}${s}-fouten.glb`),qa(s)]).then(([e,t])=>{for(let n of[t.A,t.B])e.animations.forEach(i=>{n.act[i.name]=n.mix.clipAction(i).setLoop(Ra,1/0)});return!0}).catch(e=>{throw delete Uu[s],e})),Ka=null;jt.addEventListener("pointerdown",s=>{Ka=s.clientX,_i=null;try{jt.setPointerCapture(s.pointerId)}catch{}});jt.addEventListener("pointermove",s=>{Ka!==null&&(mt-=(s.clientX-Ka)*.011,Ka=s.clientX,zu&&zu())});["pointerup","pointercancel"].forEach(s=>jt.addEventListener(s,()=>{Ka=null}));function Qa(){if(!Wt||!wt)return;wt.getPixelRatio()!==$a&&wt.setPixelRatio($a);let s=Wt.clientWidth,e=Wt.clientHeight;!s||!e||(wt.setSize(s,e,!1),Sn.aspect=s/e,Sn.updateProjectionMatrix(),Xt&&Xt.beeld(s,e))}var Ga=new ResizeObserver(Qa),Xt=null,ts=!1,Za=0,gx=()=>Xt||(Xt=Ff(wt,$u,Zu+"vos.glb")),Ls=performance.now(),qf=!1,gi=0,Ar=0,Er=Ls,Ps=0;function Yu(s){if(!Wt){wr=0;return}wr=requestAnimationFrame(Yu);let e=s-Ls,t=Math.min(.1,e/1e3);if(Ls=s,e>600?(Ar=0,Er=s):Ar++,s-Er>2500){let i=Ar*1e3/(s-Er);if(qt.fps=i,Ar=0,Er=s,i<24){if(Ps++,Ps>=1&&!qf)qf=!0,xn&&xn.licht(),bn.shadow.mapSize.set(512,512),bn.shadow.map&&(bn.shadow.map.dispose(),bn.shadow.map=null),Ps=0;else if(Ps>=2&&$a>1)$a=1,wt.setPixelRatio(1),Qa(),Ps=0;else if(Ps>=3&&i<9&&!qt.altijd){Jn=!0,qt.weg(),qt.stuk&&qt.stuk();return}}else Ps=0}if(ts){Za+=t,Za>5&&Math.abs(mt)>.001&&(mt=Math.atan2(Math.sin(mt),Math.cos(mt)),mt-=mt*Math.min(1,t*2.5)),Xt.kijk(mt),Rn||Xt.tik(t),wt.render(Xt.S,Xt.C);return}if(!he)return;let n=Rn?0:t*(Ou?.35:Bu);if(Rr!==null&&!Rn&&he.nu){let i=he.act[he.nu].getClip().duration,r=he.act[he.nu].time,a=((Rr*i-r)%i+i)%i;if(a<=n||a>i-.004){n=a>i-.004?0:a,Rn=!0,Rr=null;let o=ku;ku=null,o&&setTimeout(o,0)}}if(he.mix.update(n),Fe.o.visible&&(Bn&&Fe.nu&&(Fe.act[Fe.nu].time=he.act[he.nu].time/he.act[he.nu].getClip().duration*Fe.act[Fe.nu].getClip().duration),Fe.mix.update(Bn?0:n)),ln.tijd.value=s/1e3,on()){let i=_n[at];if(i.w){let r=he.act[he.nu].time,a=((r-n)%i.T+i.T)%i.T;gc+=r>=a?Tt(i,"w",r)-Tt(i,"w",a):i.w[i.w.length-1]-Tt(i,"w",a)+Tt(i,"w",r)}else gc+=n*Ds}_i!==null&&(mt+=(_i-mt)*Math.min(1,t*7),Math.abs(_i-mt)<.002&&(mt=_i,_i=null)),Ku(t),Zf(n,s/1e3),qt.opTik&&qt.opTik(qt.stand()),wt.render(xi,Sn)}var Ja=(s,e)=>{let t=uc.fout[s]||_n[s]&&_n[s].druk;if(!t)return null;let n=e*(t.length-1),i=Math.min(t.length-2,n|0),r=n-i;return t[i].map((a,o)=>a+(t[i+1][o]-a)*r)};function Zf(s,e){if(!on()||!he.nu){Cr.g.visible=mc.g.visible=!1;return}let n=he.act[he.nu],i=n.time/n.getClip().duration;Jt&&(Jt.dt=Math.max(.001,s)),Cr.update(he,Jt,Ja(he.nu,i),e),mc.update(Fe,Jt&&Fe.o.visible?{...Jt,markFout:!0}:null,Fe.nu&&Ja(Fe.nu,i),e);let r=_n[at];if(s>0&&xn){let a=Math.min(.999,i+.012),o=r.w?Math.hypot(Tt(r,"w",a*r.T)-Tt(r,"w",i*r.T),Tt(r,"x",a*r.T)-Tt(r,"x",i*r.T))/(.012*r.T):Ds,l=r.psi?Tt(r,"psi",i*r.T):Math.atan2(r.A*6.283/r.T*Math.cos(6.283*i),Ds),c=Ja(he.nu,i)||[.5,1,0],u;if(r.w){let f=Tt(r,"x",a*r.T)-Tt(r,"x",i*r.T),g=Tt(r,"w",a*r.T)-Tt(r,"w",i*r.T);u=Math.hypot(f,g)<.002?0:Math.abs(Math.sin(l-Math.atan2(f,g)))}else u=Math.abs(Math.sin(6.283*i))*Math.min(1,r.A*39.5/r.T/r.T/4.8)*.55;let h=Math.min(1.3,o*u*.62)*c[1],d=he.o.position.x+(r.x?Tt(r,"x",i*r.T):r.A*Math.sin(6.283*i));xn.spatten(s,[{x:d,z:.05+he.o.position.z,r:l}],h>.12?h:0,r.x?0:Math.sin(6.283*i)*1.2*h,r.x?o*u*.8:.5,o)}}function Ku(){let e,t,n;if(on()){let r=_n[at],a=r.T,o=r.A;if(Fe.o.visible){let u=r.bult?0:mt;[[he,-1.08],[Fe,1.08]].forEach(([h,d])=>{let f=Math.cos(u)*d,g=-Math.sin(u)*d*1.05;h.o.position.set(f,-g*Math.tan(Ns),g)})}gi=he.act[he.nu].time,xn&&xn.scroll(gc,Sn),Pu.forEach(u=>{u.visible=!u.userData.b||Fe.o.visible;let h=u.userData.b?Fe.o:he.o;u.position.x=h.position.x,u.position.z=h.position.z/Math.cos(Ns)}),r.w?Pu.forEach(u=>{let h=u.geometry.attributes.position,d=r.w[r.w.length-1],f=Tt(r,"w",gi),g=null;for(let x=0;x<=fc;x++){let _=gi-x*.14,p=0;for(;_<0;)_+=r.T,p++;let M=Tt(r,"w",_)-p*d-f,E=Tt(r,"x",_),T=Tt(r,"psi",_),w=Math.min(r.T-.001,_+.05),S=Math.max(0,_-.05),m=Tt(r,"x",w)-Tt(r,"x",S),b=Tt(r,"w",w)-Tt(r,"w",S),L=Math.hypot(m,b),R=L<.002?0:Math.abs(Math.sin(T-Math.atan2(m,b))),P=.035+.52*R*R,N=E+u.userData.sd*.12*Math.cos(T),C=M-u.userData.sd*.12*Math.sin(T),z=L<.002?1:b/L,G=L<.002?0:-m/L;h.setXYZ(x*2,N-z*P,-.003,C-G*P),h.setXYZ(x*2+1,N+z*P,-.003,C+G*P)}h.needsUpdate=!0}):Pu.forEach(u=>{let h=u.geometry.attributes.position,d=2*Math.PI/a;for(let f=0;f<=fc;f++){let g=-f*.22,x=gi+g/Ds,_=o*Math.sin(d*x)+u.userData.sd*.12;h.setXYZ(f*2,_-.035,-.003,g),h.setXYZ(f*2+1,_+.035,-.003,g)}h.needsUpdate=!0}),r.bult&&qu.forEach((u,h)=>{let d=a/2,f=Math.floor(gi/d)-10+h;u.position.set(0,-.004,(f*d-gi)*Ds)});let l=Fe.o.visible;e=(l?6.9+.7*Math.abs(Math.sin(mt)):5.9)*Math.max(1,(l?1.1:1)/Sn.aspect),t=1,n=1.65*.6,t+=(1-Math.cos(mt))*1.1;let c=-Math.cos(mt)*e*Math.tan(Ns);t=Math.max(t,c+1)}else if(at==="ik")e=1.65*2.75*Math.max(1,.62/Sn.aspect),t=1.65*.66,n=1.65*.56;else{let r=Fe.o.visible,a=Ir[at],o=r&&!a.st&&/^(meisje|jongen)$/.test(rt.lijf)?.8:1;r&&a.st?(e=1.65*2.35*Math.max(1,a.wd/2.08/Sn.aspect)*(a.st>1?1.3:1.02),n=a.st>1?1.02:.78,t=a.st>1?1.5:1.35):(e=1.65*2.35*(a.r||1)*Math.max(1,(r?a.b*2+(a.br||1.2):Math.max(a.wd||1.79,(a.m||.86)*1.87))/2.08/(a.r||1)/Sn.aspect)*o,e*=a.cy?1:Xa,t=a.ky||1.65*.72,n=(a.cy||1.65*.47)-(r?1.65*.05:0))}let i=on()?_n[at].x?Tt(_n[at],"x",gi)*.7:_n[at].A*.62*Math.sin(2*Math.PI*gi/_n[at].T):0;Sn.position.set(i+Math.sin(mt)*e,t,Math.cos(mt)*e),Sn.lookAt(i,n,0),bn.position.x=i-2.6,bn.target.position.x=i}var gc=0,Va=0,Fu=0,es=null;function Yf(s,e,t){let n={A:he,B:Fe,K:rt,vos:ns,tab:at,spier:Tr,naast:Ha,helm:Wa,az:mt,dicht:Xa,skiT:gi,fout:Cn,verg:Bn,uit:Jt};Cn=e.fout||null,Bn=!!e.verg,Jt=e.uitleg||null,Cr.g.visible=mc.g.visible=!1,xn&&xn.schoon(),Wu(s),rt=e.K,ns=e.vos,at=e.mode,Tr=Ha=!1,Wa=e.helm!==!1,Xa=1,pc(),Ya();let i=e.beweging||(on()?he.nu:Ir[at]?at:"zwaai");e.beweging&&dc(he,i),e.spier&&(Tr=!0,ln.spier.value=1);let r=he.act[i];r.time=(e.t%r.getClip().duration+r.getClip().duration)%r.getClip().duration,he.mix.update(0),Fe.o.visible&&Fe.nu&&on()&&(Fe.act[Fe.nu].time=r.time,Fe.mix.update(0)),mt=e.az!==void 0?e.az:Xu("begin"),Jt&&Zf(0,.3);let a=t.width,o=t.height,l=wt.getPixelRatio();wt.getPixelRatio()!==1&&wt.setPixelRatio(1),(jt.width!==a||jt.height!==o)&&wt.setSize(a,o,!1),Sn.aspect=a/o,Sn.updateProjectionMatrix(),Ku(),wt.render(xi,Sn);let c=t.getContext("2d");if(c.clearRect(0,0,a,o),c.drawImage(jt,0,0,a,o),{K:rt,vos:ns,tab:at,spier:Tr,naast:Ha,helm:Wa,az:mt,dicht:Xa,skiT:gi,fout:Cn,verg:Bn,uit:Jt}=n,Cr.g.visible=mc.g.visible=!1,n.A){Wu({A:n.A,B:n.B}),pc();let u=he.nu&&he.act[he.nu].time;Ya(),he.nu&&(he.act[he.nu].time=u)}Wt&&(wt.setPixelRatio(l),Qa(),Ku(),wt.render(xi,Sn))}var qt={get kapot(){return Jn},get vak(){return Wt},get duo(){return!!es},fps:0,altijd:!1,stuk:null,kan:s=>!!(Ir[s]||_n[s]),async mountVos(s,e){if(Jn)return!1;qt.duoWeg();let t=++Va,n=gx();try{await n.laad()}catch{return!1}return t!==Va||Jn?!1:(Wt&&Wt!==s&&qt.weg(!0),ts=!0,Rn=!!e.stil,mt=0,_i=null,n.zet({...e,rust:Rn}),Wt=s,n.beeld(s.clientWidth||1,s.clientHeight||1),jt.style.pointerEvents="none",s.appendChild(jt),s.classList.add("is3d"),Ga.disconnect(),Ga.observe(s),Qa(),Rn&&n.tik(0),e.dans&&n.dans(),Ls=performance.now(),Ar=0,Er=Ls,wr||(wr=requestAnimationFrame(Yu)),!0)},zetVos(s){Xt&&ts&&Xt.zet(s)},aai(){return!ts||!Wt||Rn?!1:(Za=9,Xt.aai(),!0)},dans(){return!ts||!Wt||Rn?!1:(Za=9,Xt.dans(),!0)},draai(s){ts&&(Za=0,mt-=s)},get _vos(){return Xt},_vosBeeld(s){return mt=s,Xt.kijk(mt),Xt.tik(0),wt.render(Xt.S,Xt.C),jt.toDataURL()},get vosSlaapt(){return!!(ts&&Xt&&Xt.slaapt)},async mount(s,e){if(Jn)return!1;ts=!1,qt.duoWeg();let t=++Va;Cn=null,Bn=!1,Jt=null,Bu=1,qt.zet({...e,kant:0},!0),_i=null,Ou=!!e.traag;try{if((Hu!==rt.lijf||!he)&&!await Wf())return!1}catch{return!1}return t!==Va||Jn?!1:(Wt&&Wt!==s&&qt.weg(!0),Wt=s,zu=e.bijDraai||null,Xa=e.dicht?.84:1,mt=Xu(e.kant||"begin"),jt.style.pointerEvents=e.vast?"none":"",pc(),Ya(),he.act[he.nu].time=0,s.appendChild(jt),s.classList.add("is3d"),Ga.disconnect(),Ga.observe(s),Qa(),Ls=performance.now(),Ar=0,Er=Ls,wr||(wr=requestAnimationFrame(Yu)),!0)},weg(s){s||Va++,Wt&&(Wt.classList.remove("is3d"),jt.remove(),Ga.disconnect(),Wt=null)},async zet(s,e){if(s.K&&(rt=s.K),s.vos&&(ns=s.vos),s.mode&&(at=s.mode),"traag"in s&&(Ou=s.traag),"spier"in s&&(Tr=s.spier),"naast"in s&&(Ha=s.naast),"helm"in s&&(Wa=s.helm),"stil"in s&&(Rn=s.stil,Rr=null),"tempo"in s&&(Bu=s.tempo),"uitleg"in s&&(Jt=s.uitleg),"fout"in s&&(Cn=s.fout),"verg"in s&&(Bn=s.verg),e)return;if(s.kant){let i=Xu(s.kant);i!==null&&(_i=i)}if(Wt&&Hu!==rt.lijf)try{if(!await Wf())return}catch{return}let t=he&&he.nu,n=t&&!("naast"in s&&s.naast)?he.act[t].time:0;pc(),Ya(),he&&he.nu===t&&!Fe.o.visible&&(he.act[t].time=n)},stand(){if(!he||!he.nu)return null;let s=he.act[he.nu],e=s.getClip().duration,t=s.time/e,n=Bn&&Fe.nu?Fe.nu:he.nu;return{u:t,uB:Bn&&Fe.nu?Fe.act[Fe.nu].time/Fe.act[Fe.nu].getClip().duration:null,mt:[he.nu,Fe.nu,he.act[he.nu].weight,Fe.nu?Fe.act[Fe.nu].isRunning():0],T:e,stil:Rn,voor:Math.cos(mt)>0,druk:Ja(he.nu,t),drukB:Bn&&Fe.nu?Ja(Fe.nu,t):null,rood:Cr.st.rood,borst:Cr.st.borst}},spoel(s){if(!he||!he.nu)return;let e=he.act[he.nu].getClip().duration,t=(s%1+1)%1*e;if(on()){let n=_n[at];gc+=n.w?Tt(n,"w",t)-Tt(n,"w",he.act[he.nu].time):(t-he.act[he.nu].time)*Ds}for(let n of[he,Fe])n.nu&&(n.act[n.nu].time=t);he.mix.update(0),Fe.mix.update(0),xn&&xn.schoon()},naarMoment(s,e){Rn=!1,Rr=s,ku=e||null},fouten:()=>Xf(rt.lijf).then(()=>(Wt&&Cn&&(Ya(),he.act[he.nu].paused=!1),!0)),opTik:null,async foto(s,e){if(Jn)return null;let t=await qa(s.K.lijf);if(s.fout&&await Xf(s.K.lijf),Jn||es)return null;let n=document.createElement("canvas");n.width=e,n.height=Math.round(e*(s.ratio||1));let i=_x(s.mode)?null:s.mode,r=t.A.act[s.mode].getClip().duration;return Yf(t,{...s,t:r*(s.deel??.68)},n),n.toDataURL("image/webp",.85)},async duoStart(s){if(Jn)return!1;qt.weg();let e=++Fu,t;try{t=[await qa(s[0].K.lijf),await qa(s[1].K.lijf)]}catch{return!1}if(e!==Fu)return!1;qt.duoWeg(!0),es=s.map((a,o)=>{let l=document.createElement("canvas");l.className="d3c",l.style.pointerEvents="none";let c=a.vak.getBoundingClientRect(),u=Math.min(2,devicePixelRatio||1);return l.width=Math.max(50,Math.round(c.width*u)),l.height=Math.max(50,Math.round(c.height*u)),a.vak.appendChild(l),a.vak.classList.add("is3d"),{...a,c:l,set:t[o]}});let n=performance.now(),i=0,r=a=>{if(!es||(requestAnimationFrame(r),a-i<30))return;i=a;let o=(a-n)/1e3;es.forEach(l=>Yf(l.set,{K:l.K,vos:l.vos,mode:l.mode,t:o,helm:!1},l.c))};return requestAnimationFrame(r),!0},duoWeg(s){s||Fu++,es&&(es.forEach(e=>{e.c.remove(),e.vak.classList.remove("is3d")}),es=null)},_test(s,e){Rn=!0,Rr=null;for(let t of[he,Fe])t.nu&&(t.act[t.nu].time=s);he.mix.update(0),Fe.mix.update(0),e!==void 0&&(mt=e,_i=null)}},_x=s=>!!_n[s];window.VF3=qt;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
