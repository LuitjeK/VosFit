(()=>{var Fd=0,O0=1,Ud=2;var Ws=1,Od=2,kr=3,vi=0,zt=1,xn=2,qs=0,Br=1,k0=2,B0=3,z0=4,kd=5;var Xs=100,Bd=101,zd=102,Gd=103,Vd=104,Hd=200,Wd=201,qd=202,Xd=203,G0=204,V0=205,jd=206,Kd=207,Yd=208,Jd=209,Zd=210,$d=211,Qd=212,ef=213,tf=214,dc=0,fc=1,pc=2,Mr=3,mc=4,gc=5,bc=6,_c=7,Oc=0,nf=1,sf=2,yi=0,H0=1,W0=2,q0=3,qa=4,X0=5,j0=6,js=7,R0="attached",rf="detached",K0=300,Ji=301,ms=302,Ks=303,Xa=304,Sn=1e3,zn=1001,Sr=1002,wt=1003,zr=1004;var ja=1005;var At=1006,kc=1007;var An=1008;var En=1009,Y0=1010,J0=1011,Gr=1012,Bc=1013,oi=1014,vn=1015,ci=1016,zc=1017,Gc=1018,Ys=1020,Z0=35902,$0=35899,Q0=1021,eh=1022,Xn=1023,mi=1026,Mi=1027,Vc=1028,Hc=1029,Si=1030,Wc=1031;var qc=1033,Ka=33776,Ya=33777,Ja=33778,Za=33779,Xc=35840,jc=35841,Kc=35842,Yc=35843,Jc=36196,Zc=37492,$c=37496,Qc=37488,el=37489,$a=37490,tl=37491,nl=37808,il=37809,sl=37810,rl=37811,al=37812,ol=37813,cl=37814,ll=37815,hl=37816,ul=37817,dl=37818,fl=37819,pl=37820,ml=37821,gl=36492,bl=36494,_l=36495,xl=36283,vl=36284,Qa=36285,yl=36286,af=2200,eo=2201,of=2202,Fs=2300,Us=2301,hc=2302,C0=2303,Ds=2400,Ns=2401,ya=2402,Ml=2500,cf=2501,th=0,to=1,Vr=2,lf=3200;var no=0,hf=1,Zi="",Lt="srgb",gn="srgb-linear",Ma="linear",gt="srgb";var uc=7680;var uf=519,df=512,ff=513,pf=514,nh=515,mf=516,gf=517,ih=518,sh=519,rh=35044;var ah="300 es",Gn=2e3,wr=2001;function Z1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var $1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($1.Float16Array=Float16Array);function Q1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){let i=Tr("canvas");return i.style.display="block",i}var Wu={},Ar=null;function Sa(...i){let e="THREE."+i.shift();Ar?Ar("log",e,...i):console.log(e,...i)}function _f(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=_f(i);let e="THREE."+i.shift();if(Ar)Ar("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function qe(...i){i=_f(i);let e="THREE."+i.shift();if(Ar)Ar("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vn(...i){let e=i.join(" ");e in Wu||(Wu[e]=!0,ze(...i))}function xf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vf={[dc]:dc,[pc]:bc,[mc]:mc,[Mr]:gc,[fc]:fc,[bc]:pc,[_c]:_c,[gc]:Mr},ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,xa=Math.PI/180,Os=180/Math.PI;function wi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function oh(i,e){return(i%e+e)%e}function ep(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function tp(i,e,t){return i!==e?(t-i)/(e-i):0}function va(i,e,t){return(1-t)*i+t*e}function np(i,e,t,n){return va(i,e,1-Math.exp(-t*n))}function ip(i,e=1){return e-Math.abs(oh(i,e*2)-e)}function sp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function rp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ap(i,e){return i+Math.floor(Math.random()*(e-i+1))}function op(i,e){return i+Math.random()*(e-i)}function cp(i){return i*(.5-Math.random())}function lp(i){i!==void 0&&(qu=i);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hp(i){return i*xa}function up(i){return i*Os}function dp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function fp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function io(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),b=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*b,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*b,o*l);break;case"ZYZ":i.set(c*b,c*f,o*h,o*l);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ch(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function lh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wl={DEG2RAD:xa,RAD2DEG:Os,generateUUID:wi,clamp:nt,euclideanModulo:oh,mapLinear:ep,inverseLerp:tp,lerp:va,damp:np,pingpong:ip,smoothstep:sp,smootherstep:rp,randInt:ap,randFloat:op,randFloatSpread:cp,seededRandom:lp,degToRad:hp,radToDeg:up,isPowerOfTwo:dp,ceilPowerOfTwo:fp,floorPowerOfTwo:io,setQuaternionFromProperEuler:pp,normalize:lh,denormalize:ch},ph=class ph{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ph.prototype.isVector2=!0;var Ue=ph,Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],b=r[a+2],x=r[a+3];if(d!==x||c!==u||l!==f||h!==b){let m=c*u+l*f+h*b+d*x;m<0&&(u=-u,f=-f,b=-b,x=-x,m=-m);let p=1-o;if(m<.9995){let _=Math.acos(m),A=Math.sin(_);p=Math.sin(p*_)/A,o=Math.sin(o*_)/A,c=c*p+u*o,l=l*p+f*o,h=h*p+b*o,d=d*p+x*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+b*o,d=d*p+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=_,l*=_,h*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],b=r[a+3];return e[t]=o*b+h*d+c*f-l*u,e[t+1]=c*b+h*u+l*d-o*f,e[t+2]=l*b+h*f+o*u-c*d,e[t+3]=h*b-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),b=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*b,this._y=l*f*d-u*h*b,this._z=l*h*b+u*f*d,this._w=l*h*d-u*f*b;break;case"YXZ":this._x=u*h*d+l*f*b,this._y=l*f*d-u*h*b,this._z=l*h*b-u*f*d,this._w=l*h*d+u*f*b;break;case"ZXY":this._x=u*h*d-l*f*b,this._y=l*f*d+u*h*b,this._z=l*h*b+u*f*d,this._w=l*h*d-u*f*b;break;case"ZYX":this._x=u*h*d-l*f*b,this._y=l*f*d+u*h*b,this._z=l*h*b-u*f*d,this._w=l*h*d+u*f*b;break;case"YZX":this._x=u*h*d+l*f*b,this._y=l*f*d+u*h*b,this._z=l*h*b-u*f*d,this._w=l*h*d-u*f*b;break;case"XZY":this._x=u*h*d-l*f*b,this._y=l*f*d-u*h*b,this._z=l*h*b+u*f*d,this._w=l*h*d+u*f*b;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mh=class mh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return t0.copy(this).projectOnVector(e),this.sub(t0)}reflect(e){return this.sub(t0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mh.prototype.isVector3=!0;var O=mh,t0=new O,Xu=new Jt,gh=class gh{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],b=n[8],x=s[0],m=s[3],p=s[6],_=s[1],A=s[4],M=s[7],T=s[2],v=s[5],g=s[8];return r[0]=a*x+o*_+c*T,r[3]=a*m+o*A+c*v,r[6]=a*p+o*M+c*g,r[1]=l*x+h*_+d*T,r[4]=l*m+h*A+d*v,r[7]=l*p+h*M+d*g,r[2]=u*x+f*_+b*T,r[5]=u*m+f*A+b*v,r[8]=u*p+f*M+b*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,b=t*d+n*u+s*f;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/b;return e[0]=d*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(n0.makeScale(e,t)),this}rotate(e){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(n0.makeRotation(-e)),this}translate(e,t){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(n0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gh.prototype.isMatrix3=!0;var Ke=gh,n0=new Ke,ju=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){let i={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gn]:{primaries:e,whitePoint:n,transfer:Ma,toXYZ:ju,fromXYZ:Ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:ju,fromXYZ:Ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var tt=mp();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=Tr("canvas")),ir.width=e.width,ir.height=e.height;let s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gp=0,Er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(i0(s[a].image)):r.push(i0(s[a]))}else r=i0(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function i0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var bp=0,s0=new O,Zt=class i extends ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=At,a=An,o=Xn,c=En,l=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=wi(),this.name="",this.source=new Er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(s0).x}get height(){return this.source.getSize(s0).y}get depth(){return this.source.getSize(s0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==K0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=K0;Zt.DEFAULT_ANISOTROPY=1;var bh=class bh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],b=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(b-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(b+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,M=(f+1)/2,T=(p+1)/2,v=(h+u)/4,g=(d+x)/4,w=(b+m)/4;return A>M&&A>T?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=v/n,r=g/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=g/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-b)*(m-b)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-b)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bh.prototype.isVector4=!0;var at=bh,vc=class extends ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wa=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rr=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Uc=class Uc{constructor(e,t,n,s,r,a,o,c,l,h,d,u,f,b,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,f,b,x,m)}set(e,t,n,s,r,a,o,c,l,h,d,u,f,b,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=b,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,b=o*h,x=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+b*l,t[5]=u-x*l,t[9]=-o*c,t[2]=x-u*l,t[6]=b+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,b=l*h,x=l*d;t[0]=u+x*o,t[4]=b*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-b,t[6]=x+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,b=l*h,x=l*d;t[0]=u-x*o,t[4]=-a*d,t[8]=b+f*o,t[1]=f+b*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,b=o*h,x=o*d;t[0]=c*h,t[4]=b*l-f,t[8]=u*l+x,t[1]=c*d,t[5]=x*l+u,t[9]=f*l-b,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,b=o*c,x=o*l;t[0]=c*h,t[4]=x-u*d,t[8]=b*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+b,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*c,f=a*l,b=o*c,x=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-b,t[2]=b*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_p,e,xp)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),ss.crossVectors(n,In),ss.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ss.crossVectors(n,In)),ss.normalize(),Io.crossVectors(In,ss),s[0]=ss.x,s[4]=Io.x,s[8]=In.x,s[1]=ss.y,s[5]=Io.y,s[9]=In.y,s[2]=ss.z,s[6]=Io.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],b=n[2],x=n[6],m=n[10],p=n[14],_=n[3],A=n[7],M=n[11],T=n[15],v=s[0],g=s[4],w=s[8],D=s[12],R=s[1],C=s[5],F=s[9],P=s[13],B=s[2],z=s[6],I=s[10],N=s[14],V=s[3],H=s[7],j=s[11],ie=s[15];return r[0]=a*v+o*R+c*B+l*V,r[4]=a*g+o*C+c*z+l*H,r[8]=a*w+o*F+c*I+l*j,r[12]=a*D+o*P+c*N+l*ie,r[1]=h*v+d*R+u*B+f*V,r[5]=h*g+d*C+u*z+f*H,r[9]=h*w+d*F+u*I+f*j,r[13]=h*D+d*P+u*N+f*ie,r[2]=b*v+x*R+m*B+p*V,r[6]=b*g+x*C+m*z+p*H,r[10]=b*w+x*F+m*I+p*j,r[14]=b*D+x*P+m*N+p*ie,r[3]=_*v+A*R+M*B+T*V,r[7]=_*g+A*C+M*z+T*H,r[11]=_*w+A*F+M*I+T*j,r[15]=_*D+A*P+M*N+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],b=e[3],x=e[7],m=e[11],p=e[15],_=c*f-l*u,A=o*f-l*d,M=o*u-c*d,T=a*f-l*h,v=a*u-c*h,g=a*d-o*h;return t*(x*_-m*A+p*M)-n*(b*_-m*T+p*v)+s*(b*A-x*T+p*g)-r*(b*M-x*v+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],b=e[12],x=e[13],m=e[14],p=e[15],_=t*o-n*a,A=t*c-s*a,M=t*l-r*a,T=n*c-s*o,v=n*l-r*o,g=s*l-r*c,w=h*x-d*b,D=h*m-u*b,R=h*p-f*b,C=d*m-u*x,F=d*p-f*x,P=u*p-f*m,B=_*P-A*F+M*C+T*R-v*D+g*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return e[0]=(o*P-c*F+l*C)*z,e[1]=(s*F-n*P-r*C)*z,e[2]=(x*g-m*v+p*T)*z,e[3]=(u*v-d*g-f*T)*z,e[4]=(c*R-a*P-l*D)*z,e[5]=(t*P-s*R+r*D)*z,e[6]=(m*M-b*g-p*A)*z,e[7]=(h*g-u*M+f*A)*z,e[8]=(a*F-o*R+l*w)*z,e[9]=(n*R-t*F-r*w)*z,e[10]=(b*v-x*M+p*_)*z,e[11]=(d*M-h*v-f*_)*z,e[12]=(o*D-a*C-c*w)*z,e[13]=(t*C-n*D+s*w)*z,e[14]=(x*A-b*T-m*_)*z,e[15]=(h*T-d*A+u*_)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,b=r*d,x=a*h,m=a*d,p=o*d,_=c*l,A=c*h,M=c*d,T=n.x,v=n.y,g=n.z;return s[0]=(1-(x+p))*T,s[1]=(f+M)*T,s[2]=(b-A)*T,s[3]=0,s[4]=(f-M)*v,s[5]=(1-(u+p))*v,s[6]=(m+_)*v,s[7]=0,s[8]=(b+A)*g,s[9]=(m-_)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),c=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let l=1/a,h=1/o,d=1/c;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,t.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Gn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),b,x;if(c)b=r/(a-r),x=a*r/(a-r);else if(o===Gn)b=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===wr)b=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Gn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),b,x;if(c)b=1/(a-r),x=a/(a-r);else if(o===Gn)b=-2/(a-r),x=-(a+r)/(a-r);else if(o===wr)b=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=b,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Uc.prototype.isMatrix4=!0;var Ye=Uc,sr=new O,$n=new Ye,_p=new O(0,0,0),xp=new O(1,1,1),ss=new O,Io=new O,In=new O,Yu=new Ye,Ju=new Jt,gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vp=0,Zu=new O,rr=new Jt,Di=new Ye,Lo=new O,aa=new O,yp=new O,Mp=new Jt,$u=new O(1,0,0),Qu=new O(0,1,0),ed=new O(0,0,1),td={type:"added"},Sp={type:"removed"},ar={type:"childadded",child:null},r0={type:"childremoved",child:null},a0=!0,o0=!0,Et=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new gi,n=new Jt,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Ke}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=a0,this.matrixWorldAutoUpdate=o0,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(Qu,e)}rotateZ(e){return this.rotateOnAxis(ed,e)}translateOnAxis(e,t){return Zu.copy(e).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(Qu,e)}translateZ(e){return this.translateOnAxis(ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lo.copy(e):Lo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(aa,Lo,this.up):Di.lookAt(Lo,aa,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Di),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(td),ar.child=e,this.dispatchEvent(ar),ar.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sp),r0.child=e,this.dispatchEvent(r0),r0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(td),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,Mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),b=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),b.length>0&&(n.nodes=b)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),a0}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),a0=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),o0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),o0=e}};Et.DEFAULT_UP=new O(0,1,0);var ht=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},wp={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,b=.005;l.inputState.pinching&&u>f+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function c0(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=oh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=c0(a,r,e+1/3),this.g=c0(a,r,e),this.b=c0(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=yf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return tt.workingToColorSpace(hn.copy(this),e),Math.round(nt(hn.r*255,0,255))*65536+Math.round(nt(hn.g*255,0,255))*256+Math.round(nt(hn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Lt){tt.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(Rs),Qn.s===0&&(Qn.h=Rs.h),Rs.s===0&&(Rs.h=Qn.h);let n=va(Qn.h,Rs.h,t),s=va(Qn.s,Rs.s,t),r=va(Qn.l,Rs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new ve;ve.NAMES=yf;var Aa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ve(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},si=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=new O,Ni=new O,l0=new O,Fi=new O,or=new O,cr=new O,nd=new O,h0=new O,u0=new O,d0=new O,f0=new at,p0=new at,m0=new at,Pr=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Ni.subVectors(n,t),l0.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(Ni),c=ei.dot(l0),l=Ni.dot(Ni),h=Ni.dot(l0),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,b=(a*h-o*c)*u;return r.set(1-f-b,b,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(a,Fi.y),c.addScaledVector(o,Fi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return f0.setScalar(0),p0.setScalar(0),m0.setScalar(0),f0.fromBufferAttribute(e,t),p0.fromBufferAttribute(e,n),m0.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(f0,r.x),a.addScaledVector(p0,r.y),a.addScaledVector(m0,r.z),a}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Ni.subVectors(e,t),ei.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ei.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,n),cr.subVectors(r,n),h0.subVectors(e,n);let c=or.dot(h0),l=cr.dot(h0);if(c<=0&&l<=0)return t.copy(n);u0.subVectors(e,s);let h=or.dot(u0),d=cr.dot(u0);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(or,a);d0.subVectors(e,r);let f=or.dot(d0),b=cr.dot(d0);if(b>=0&&f<=b)return t.copy(r);let x=f*l-c*b;if(x<=0&&l>=0&&b<=0)return o=l/(l-b),t.copy(n).addScaledVector(cr,o);let m=h*b-f*d;if(m<=0&&d-h>=0&&f-b>=0)return nd.subVectors(r,s),o=(d-h)/(d-h+(f-b)),t.copy(s).addScaledVector(nd,o);let p=1/(m+x+u);return a=x*p,o=u*p,t.copy(n).addScaledVector(or,a).addScaledVector(cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oa),No.subVectors(this.max,oa),lr.subVectors(e.a,oa),hr.subVectors(e.b,oa),ur.subVectors(e.c,oa),!g0(Tp,lr,hr,ur,No)))return!1;rs.subVectors(hr,lr),as.subVectors(ur,hr),Cs.subVectors(lr,ur);let t=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Cs.z,Cs.y,rs.z,0,-rs.x,as.z,0,-as.x,Cs.z,0,-Cs.x,-rs.y,rs.x,0,-as.y,as.x,0,-Cs.y,Cs.x,0];return g0(t,lr,hr,ur,No)?(Fo.crossVectors(rs,as),t=[Fo.x,Fo.y,Fo.z],g0(t,lr,hr,ur,No)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new O,new O,new O,new O,new O,new O,new O,new O],ti=new O,Do=new Nn,lr=new O,hr=new O,ur=new O,rs=new O,as=new O,Cs=new O,oa=new O,No=new O,Fo=new O,Ps=new O,Tp=[1,0,0,0,1,0,0,0,1];function g0(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ps.fromArray(i,r);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),c=e.dot(Ps),l=t.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var jt=new O,Uo=new Ue,Ap=0,Dt=class extends ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rh,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?Sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ch(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lh(e,this.array)}};var Ir=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Lr=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ep=new Nn,ca=new O,b0=new O,wn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ep.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);let t=ca.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ca,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(b0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(b0)),this.expandByPoint(ca.copy(e.center).sub(b0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rp=0,Bn=new Ye,_0=new Et,dr=new O,Ln=new Nn,la=new Nn,di=new O,Oo=new O,ko=new O,bt=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Z1(e)?Lr:Ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return _0.lookAt(e),_0.updateMatrix(),this.applyMatrix4(_0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Oo.addVectors(this.boundingBox.min,Ln.min),ko.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Oo),this.boundingBox.expandByPoint(ko)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];la.setFromBufferAttribute(o),this.morphTargetsRelative?(Oo.addVectors(Ln.min,la.min),ko.addVectors(Ln.max,la.max),Ln.expandByPoint(Oo),Ln.expandByPoint(ko)):(Ln.expandByPoint(la.min),Ln.expandByPoint(la.max))}Ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)di.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(di));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)di.fromBufferAttribute(o,l),c&&(dr.fromBufferAttribute(e,l),di.add(dr)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new O,c[D]=new O;let h=new O,d=new O,u=new O,f=new Ue,b=new Ue,x=new Ue,m=new O,p=new O;function _(D,R,C){l[D]=l[R]=l[C]=1,h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,C),f.fromBufferAttribute(r,D),b.fromBufferAttribute(r,R),x.fromBufferAttribute(r,C),d.sub(h),u.sub(h),b.sub(f),x.sub(f);let F=1/(b.x*x.y-x.x*b.y);isFinite(F)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-b.y).multiplyScalar(F),p.copy(u).multiplyScalar(b.x).addScaledVector(d,-x.x).multiplyScalar(F),o[D].add(m),o[R].add(m),o[C].add(m),c[D].add(p),c[R].add(p),c[C].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,R=A.length;D<R;++D){let C=A[D],F=C.start,P=C.count;for(let B=F,z=Math.min(e.count,F+P);B<z;B+=3)_(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new O,T=new O,v=new O,g=new O;function w(D){v.fromBufferAttribute(s,D),g.copy(v);let R=o[D];M.copy(R),M.sub(v.multiplyScalar(v.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),T.crossVectors(g,R);let F=T.dot(c[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,F)}for(let D=0,R=n.count;D<R;++D)l[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,d=new O;if(e)for(let u=0,f=e.count;u<f;u+=3){let b=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)di.fromBufferAttribute(e,t),di.normalize(),e.setXYZ(t,di.x,di.y,di.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,b=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)u[b++]=l[f++]}return new Dt(u,h,d)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ks=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rh,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=id(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=id(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function id(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=wi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mn=new O,ls=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Sl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ch(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lh(e,this.data.array)}},x0=new O,Cp=new O,Pp=new Ke,ni=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=x0.subVectors(n,t).cross(Cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(x0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pp.getNormalMatrix(e),s=this.coplanarPoint(x0).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ip=0,rn=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=Br,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=G0,this.blendDst=V0,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uc,this.stencilZFail=uc,this.stencilZPass=uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dr=class extends rn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fr,ha=new O,pr=new O,mr=new O,gr=new Ue,ua=new Ue,Mf=new Ye,Bo=new O,da=new O,zo=new O,sd=new Ue,v0=new Ue,rd=new Ue,Ea=class extends Et{constructor(e=new Dr){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ks(t,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new ls(n,3,0,!1)),fr.setAttribute("uv",new ls(n,2,3,!1))}this.geometry=fr,this.material=e,this.center=new Ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),Mf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Go(Bo.set(-.5,-.5,0),mr,a,pr,s,r),Go(da.set(.5,-.5,0),mr,a,pr,s,r),Go(zo.set(.5,.5,0),mr,a,pr,s,r),sd.set(0,0),v0.set(1,0),rd.set(1,1);let o=e.ray.intersectTriangle(Bo,da,zo,!1,ha);if(o===null&&(Go(da.set(-.5,.5,0),mr,a,pr,s,r),v0.set(0,1),o=e.ray.intersectTriangle(Bo,zo,da,!1,ha),o===null))return;let c=e.ray.origin.distanceTo(ha);c<e.near||c>e.far||t.push({distance:c,point:ha.clone(),uv:Pr.getInterpolation(ha,Bo,da,zo,sd,v0,rd,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Go(i,e,t,n,s,r){gr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ua.x=r*gr.x-s*gr.y,ua.y=s*gr.x+r*gr.y):ua.copy(gr),i.copy(e),i.x+=ua.x,i.y+=ua.y,i.applyMatrix4(Mf)}var Oi=new O,y0=new O,Vo=new O,Ho=new O,Bs=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){y0.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),Ho.copy(this.origin).sub(y0);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Vo),o=Ho.dot(this.direction),c=-Ho.dot(Vo),l=Ho.lengthSq(),h=Math.abs(1-a*a),d,u,f,b;if(h>0)if(d=a*c-o,u=a*o-c,b=r*h,d>=0)if(u>=-b)if(u<=b){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-b?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=b?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(y0).addScaledVector(Vo,u),f}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,b=t.x-a.x,x=t.y-a.y,m=t.z-a.z,p=n.x-a.x,_=n.y-a.y,A=n.z-a.z,M=Math.abs(c),T=Math.abs(l),v=Math.abs(h),g,w,D,R,C,F,P,B,z,I,N,V;if(M>=T&&M>=v?(D=c,F=d,z=b,V=p,c>=0?(g=l,w=h,R=u,C=f,P=x,B=m,I=_,N=A):(g=h,w=l,R=f,C=u,P=m,B=x,I=A,N=_)):T>=v?(D=l,F=u,z=x,V=_,l>=0?(g=h,w=c,R=f,C=d,P=m,B=b,I=A,N=p):(g=c,w=h,R=d,C=f,P=b,B=m,I=p,N=A)):(D=h,F=f,z=m,V=A,h>=0?(g=c,w=l,R=d,C=u,P=b,B=x,I=p,N=_):(g=l,w=c,R=u,C=d,P=x,B=b,I=_,N=p)),D===0)return null;let H=g/D,j=w/D,ie=1/D,oe=R-H*F,Ee=C-j*F,G=P-H*z,ue=B-j*z,me=I-H*V,Re=N-j*V,de=me*ue-Re*G,te=oe*Re-Ee*me,Z=G*Ee-ue*oe;if(s){if(de<0||te<0||Z<0)return null}else if((de<0||te<0||Z<0)&&(de>0||te>0||Z>0))return null;let K=de+te+Z;if(K===0)return null;let xe=ie*(de*F+te*z+Z*V);return(K>0?xe<0:xe>0)?null:this.at(xe/K,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class extends rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ad=new Ye,Is=new Bs,Wo=new wn,od=new O,qo=new O,Xo=new O,jo=new O,cd=new O,ld=new O,hd=new O,Ko=new Ue,Yo=new Ue,Jo=new Ue,M0=new at,Zo=new at,ud=new O,$o=new O,He=class extends Et{constructor(e=new bt,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Zo.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(M0.fromBufferAttribute(a[l],t),o?Zo.addScaledVector(M0,d):Zo.addScaledVector(M0.sub(n),d))}n.add(Zo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(Wo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Wo,od)===null||Is.origin.distanceToSquared(od)>(e.far-e.near)**2))&&(ad.copy(r).invert(),Is.copy(e.ray).applyMatrix4(ad),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,x=u.length;b<x;b++){let m=u[b],p=a[m.materialIndex],_=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,T=A;M<T;M+=3){let v=o.getX(M),g=o.getX(M+1),w=o.getX(M+2);s=Qo(this,p,e,n,l,h,d,v,g,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let b=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=b,p=x;m<p;m+=3){let _=o.getX(m),A=o.getX(m+1),M=o.getX(m+2);s=Qo(this,a,e,n,l,h,d,_,A,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let b=0,x=u.length;b<x;b++){let m=u[b],p=a[m.materialIndex],_=Math.max(m.start,f.start),A=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,T=A;M<T;M+=3){let v=M,g=M+1,w=M+2;s=Qo(this,p,e,n,l,h,d,v,g,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let b=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=b,p=x;m<p;m+=3){let _=m,A=m+1,M=m+2;s=Qo(this,a,e,n,l,h,d,_,A,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Lp(i,e,t,n,s,r,a,o){let c;if(e.side===zt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===vi,o),c===null)return null;$o.copy(o),$o.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo($o);return l<t.near||l>t.far?null:{distance:l,point:$o.clone(),object:i}}function Qo(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,qo),i.getVertexAttribute("position",c,Xo),i.getVertexAttribute("position",l,jo);let h=Lp(i,e,t,n,qo,Xo,jo,ud);if(h){let d=new O;Pr.getBarycoord(ud,qo,Xo,jo,d),s&&(i.getVertexAttribute("uv",o,Ko),i.getVertexAttribute("uv",c,Yo),i.getVertexAttribute("uv",l,Jo),h.uv=new Ue().addScaledVector(Ko,d.x).addScaledVector(Yo,d.y).addScaledVector(Jo,d.z)),r&&(i.getVertexAttribute("uv1",o,Ko),i.getVertexAttribute("uv1",c,Yo),i.getVertexAttribute("uv1",l,Jo),h.uv1=new Ue().addScaledVector(Ko,d.x).addScaledVector(Yo,d.y).addScaledVector(Jo,d.z)),a&&(i.getVertexAttribute("normal",o,cd),i.getVertexAttribute("normal",c,ld),i.getVertexAttribute("normal",l,hd),h.normal=new O().addScaledVector(cd,d.x).addScaledVector(ld,d.y).addScaledVector(hd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new O,materialIndex:0};Pr.getNormal(qo,Xo,jo,u.normal),h.face=u,h.barycoord=d}return h}var fa=new at,dd=new at,fd=new at,pd=new at,pa=new at,ec=new O,S0=new wn,md=new Ye,w0=new Bs,Ra=class extends He{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=R0,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ec),this.boundingBox.expandByPoint(ec)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ec),this.boundingSphere.expandByPoint(ec)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),S0.copy(this.boundingSphere),S0.applyMatrix4(s),e.ray.intersectsSphere(S0)!==!1&&(md.copy(s).invert(),w0.copy(e.ray).applyMatrix4(md),!(this.boundingBox!==null&&w0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,w0)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(pa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,pa),n.x=pa.x,n.y=pa.y,n.z=pa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===R0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;dd.fromBufferAttribute(s.attributes.skinIndex,e),fd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(fa.copy(t),t.set(0,0,0,0)):(fa.set(t.x,t.y,t.z,1),t.set(0,0,0)),fa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=fd.getComponent(r);if(a!==0){let o=dd.getComponent(r);pd.copy(fa).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(pd,a)}}return t.isVector4&&(t.w=fa.w),t.applyMatrix4(this.bindMatrixInverse)}},Nr=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},bi=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=wt,h=wt,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gd=new Ye,Dp=new Ye,Ca=class i{constructor(e=[],t=[]){this.uuid=wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Dp;gd.multiplyMatrices(o,t[r]),gd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bi(t,e,e,Xn,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ze("Skeleton: No bone found with UUID:",r),a=new Nr),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},zi=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new Ye,bd=new Ye,tc=[],_d=new Nn,Np=new Ye,ma=new He,ga=new wn,ri=class extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Np)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),_d.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(_d)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),ga.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(n),e.ray.intersectsSphere(ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),bd.multiplyMatrices(n,br),ma.matrixWorld=bd,ma.raycast(e,tc);for(let a=0,o=tc.length;a<o;a++){let c=tc[a];c.instanceId=r,c.object=this,t.push(c)}tc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(s*this.count),s,this.count,Vc,vn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new wn,Fp=new Ue(.5,.5),nc=new O,hs=class{constructor(e=new ni,t=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],b=r[8],x=r[9],m=r[10],p=r[11],_=r[12],A=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-a,f-h,p-b,T-_).normalize(),s[1].setComponents(l+a,f+h,p+b,T+_).normalize(),s[2].setComponents(l+o,f+d,p+x,T+A).normalize(),s[3].setComponents(l-o,f-d,p-x,T-A).normalize(),n)s[4].setComponents(c,u,m,M).normalize(),s[5].setComponents(l-c,f-u,p-m,T-M).normalize();else if(s[4].setComponents(l-c,f-u,p-m,T-M).normalize(),t===Gn)s[5].setComponents(l+c,f+u,p+m,T+M).normalize();else if(t===wr)s[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=Fp.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(nc.x=s.normal.x>0?e.max.x:e.min.x,nc.y=s.normal.y>0?e.max.y:e.min.y,nc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xd=new Ye,yc=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hs),n[s].setFromProjectionMatrix(xd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var us=class extends rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mc=new O,Sc=new O,vd=new Ye,ba=new Bs,ic=new wn,T0=new O,yd=new O,Gi=class extends Et{constructor(e=new bt,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Mc.fromBufferAttribute(t,s-1),Sc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Mc.distanceTo(Sc);e.setAttribute("lineDistance",new ut(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(s),ic.radius+=r,e.ray.intersectsSphere(ic)===!1)return;vd.copy(s).invert(),ba.copy(e.ray).applyMatrix4(vd);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),b=Math.min(h.count,a.start+a.count);for(let x=f,m=b-1;x<m;x+=l){let p=h.getX(x),_=h.getX(x+1),A=sc(this,e,ba,c,p,_,x);A&&t.push(A)}if(this.isLineLoop){let x=h.getX(b-1),m=h.getX(f),p=sc(this,e,ba,c,x,m,b-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),b=Math.min(u.count,a.start+a.count);for(let x=f,m=b-1;x<m;x+=l){let p=sc(this,e,ba,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=sc(this,e,ba,c,b-1,f,b-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Mc.fromBufferAttribute(o,s),Sc.fromBufferAttribute(o,r),t.distanceSqToSegment(Mc,Sc,T0,yd)>n)return;T0.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(T0);if(!(l<e.near||l>e.far))return{distance:l,point:yd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Md=new O,Sd=new O,Pa=class extends Gi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Md.fromBufferAttribute(t,s),Sd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Md.distanceTo(Sd);e.setAttribute("lineDistance",new ut(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ia=class extends Gi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ds=class extends rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wd=new Ye,P0=new Bs,rc=new wn,ac=new O,Vi=class extends Et{constructor(e=new bt,t=new ds){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(s),rc.radius+=r,e.ray.intersectsSphere(rc)===!1)return;wd.copy(s).invert(),P0.copy(e.ray).applyMatrix4(wd);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let b=u,x=f;b<x;b++){let m=l.getX(b);ac.fromBufferAttribute(d,m),Td(ac,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let b=u,x=f;b<x;b++)ac.fromBufferAttribute(d,b),Td(ac,b,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Td(i,e,t,n,s,r,a){let o=P0.distanceSqToPoint(i);if(o<t){let c=new O;P0.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var La=class extends Zt{constructor(e=[],t=Ji,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hn=class extends Zt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Zt{constructor(e,t,n=oi,s,r,a,o=wt,c=wt,l,h=mi,d=1){if(h!==mi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Da=class extends Hi{constructor(e,t=oi,n=Ji,s,r,a=wt,o=wt,c,l=mi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Na=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bn=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;b("z","y","x",-1,-1,n,t,e,a,r,0),b("z","y","x",1,-1,n,t,-e,a,r,1),b("x","z","y",1,1,e,n,t,s,a,2),b("x","z","y",1,-1,e,n,-t,s,a,3),b("x","y","z",1,-1,e,t,n,s,r,4),b("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(d,2));function b(x,m,p,_,A,M,T,v,g,w,D){let R=M/g,C=T/w,F=M/2,P=T/2,B=v/2,z=g+1,I=w+1,N=0,V=0,H=new O;for(let j=0;j<I;j++){let ie=j*C-P;for(let oe=0;oe<z;oe++){let Ee=oe*R-F;H[x]=Ee*_,H[m]=ie*A,H[p]=B,l.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[p]=v>0?1:-1,h.push(H.x,H.y,H.z),d.push(oe/g),d.push(1-j/w),N+=1}}for(let j=0;j<w;j++)for(let ie=0;ie<g;ie++){let oe=u+ie+z*j,Ee=u+ie+z*(j+1),G=u+(ie+1)+z*(j+1),ue=u+(ie+1)+z*j;c.push(oe,Ee,ue),c.push(Ee,G,ue),V+=6}o.addGroup(f,V,D),f+=V,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fa=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new O,h=new Ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fn=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],b=0,x=[],m=n/2,p=0;_(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(f,2));function _(){let M=new O,T=new O,v=0,g=(t-e)/n;for(let w=0;w<=r;w++){let D=[],R=w/r,C=R*(t-e)+e;for(let F=0;F<=s;F++){let P=F/s,B=P*c+o,z=Math.sin(B),I=Math.cos(B);T.x=C*z,T.y=-R*n+m,T.z=C*I,d.push(T.x,T.y,T.z),M.set(z,g,I).normalize(),u.push(M.x,M.y,M.z),f.push(P,1-R),D.push(b++)}x.push(D)}for(let w=0;w<s;w++)for(let D=0;D<r;D++){let R=x[D][w],C=x[D+1][w],F=x[D+1][w+1],P=x[D][w+1];(e>0||D!==0)&&(h.push(R,C,P),v+=3),(t>0||D!==r-1)&&(h.push(C,F,P),v+=3)}l.addGroup(p,v,0),p+=v}function A(M){let T=b,v=new Ue,g=new O,w=0,D=M===!0?e:t,R=M===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),b++;let C=b;for(let F=0;F<=s;F++){let B=F/s*c+o,z=Math.cos(B),I=Math.sin(B);g.x=D*I,g.y=m*R,g.z=D*z,d.push(g.x,g.y,g.z),u.push(0,R,0),v.x=z*.5+.5,v.y=I*.5*R+.5,f.push(v.x,v.y),b++}for(let F=0;F<s;F++){let P=T+F,B=C+F;M===!0?h.push(B,B+1,P):h.push(B+1,B,P),w+=3}l.addGroup(p,w,M===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ua=class i extends Fn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Oa=class i extends bt{constructor(e=[new Ue(0,-.5),new Ue(.5,0),new Ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,d=new O,u=new Ue,f=new O,b=new O,x=new O,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,b.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(b)}for(let _=0;_<=t;_++){let A=n+_*h*s,M=Math.sin(A),T=Math.cos(A);for(let v=0;v<=e.length-1;v++){d.x=e[v].x*M,d.y=e[v].y,d.z=e[v].x*T,a.push(d.x,d.y,d.z),u.x=_/t,u.y=v/(e.length-1),o.push(u.x,u.y);let g=c[3*v+0]*M,w=c[3*v+1],D=c[3*v+0]*T;l.push(g,w,D)}}for(let _=0;_<t;_++)for(let A=0;A<e.length-1;A++){let M=A+_*e.length,T=M,v=M+e.length,g=M+e.length+1,w=M+1;r.push(T,v,w),r.push(g,w,v)}this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var tn=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],b=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*u-a;for(let A=0;A<l;A++){let M=A*d-r;b.push(M,-_,0),x.push(0,0,1),m.push(A/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let A=_+l*p,M=_+l*(p+1),T=_+1+l*(p+1),v=_+1+l*p;f.push(A,M,v),f.push(M,T,v)}this.setIndex(f),this.setAttribute("position",new ut(b,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wn=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new O,u=new O,f=[],b=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],A=p/n,M=a+A*o,T=e*Math.cos(M),v=Math.sqrt(e*e-T*T),g=0;p===0&&a===0?g=.5/t:p===n&&c===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let D=w/t,R=s+D*r;d.x=-v*Math.cos(R),d.y=T,d.z=v*Math.sin(R),b.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(D+g,1-A),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let A=h[p][_+1],M=h[p][_],T=h[p+1][_],v=h[p+1][_+1];(p!==0||a>0)&&f.push(A,M,v),(p!==n-1||c<Math.PI)&&f.push(M,T,v)}this.setIndex(f),this.setAttribute("position",new ut(b,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fs=class extends rn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ve(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ad(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ad(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=Js(i[t]);for(let s in n)e[s]=n[s]}return e}function Ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Up(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Sf={clone:Js,merge:dn},Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=Up(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new at().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wc=class extends un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_n=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qn=class extends rn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tc=class extends rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ac=class extends rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Bp(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ed(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function zp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var _i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ec=class extends _i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ds,endingEnd:Ds}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ns:r=e,o=2*t-n;break;case ya:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ns:a=e,c=2*n-t;break;case ya:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,b=(n-t)/(s-t),x=b*b,m=x*b,p=-u*m+2*u*x-u*b,_=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*b+1,A=(-1-f)*m+(1.5+f)*x+.5*b,M=f*m-f*x;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+_*a[l+T]+A*a[c+T]+M*a[d+T];return r}},ka=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Rc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cc=class extends _i{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let b=(n-t)/(s-t),x=1-b;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*b;return r}let u=o*2,f=e-1;for(let b=0;b!==o;++b){let x=a[l+b],m=a[c+b],p=f*u+b*2,_=d[p],A=d[p+1],M=e*u+b*2,T=h[M],v=h[M+1],g=Vp(n,t,_,T,s);r[b]=wf(g,x,A,v,m)}return r}};function wf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Gp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Vp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=wf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Gp(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),_a(e.settings)&&(n.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Us:t=this.InterpolantFactoryMethodLinear;break;case hc:t=this.InterpolantFactoryMethodSmooth;break;case C0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Us;case this.InterpolantFactoryMethodSmooth:return hc;case this.InterpolantFactoryMethodBezier:return C0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;_a(this.settings)&&(Rd(this.settings.inTangents,e),Rd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;_a(this.settings)&&(Cd(this.settings.inTangents,e),Cd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){qe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){qe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Q1(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){qe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let b=0;b!==n;++b){let x=t[d+b];if(x!==t[u+b]||x!==t[f+b]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Cd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Us;var Wi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Fs;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="color";var qi=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};qi.prototype.ValueTypeName="number";var Pc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Jt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Xi=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Tn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Fs;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};ps.prototype.ValueTypeName="vector";var zs=class{constructor(e="",t=-1,n=[],s=Ml){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Wp(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Tn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Bp(c);c=Ed(c,1,h),l=Ed(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new qi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Hp(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qi;case"vector":case"vector2":case"vector3":case"vector4":return ps;case"color":return Ba;case"quaternion":return Xi;case"bool":case"boolean":return Wi;case"string":return ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Wp(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hp(i.type);if(i.times===void 0){let n=[],s=[];zp(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),_a(i.settings)&&(t.settings={inTangents:cs(i.settings.inTangents,Float32Array),outTangents:cs(i.settings.outTangents,Float32Array)}),t}var pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Pd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Pd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Pd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ic=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],b=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tf=new Ic,xi=class{constructor(e){this.manager=e!==void 0?e:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},I0=class extends Error{constructor(e,t){super(e),this.response=t}},Fr=class extends xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=pi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ki[e]!==void 0){ki[e].push({onLoad:t,onProgress:n,onError:s});return}ki[e]=[],ki[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ki[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,b=f!==0,x=0,m=new ReadableStream({start(p){_();function _(){d.read().then(({done:A,value:M})=>{if(A)p.close();else{x+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:b,loaded:x,total:f});for(let v=0,g=h.length;v<g;v++){let w=h[v];w.onProgress&&w.onProgress(T)}p.enqueue(M),_()}},A=>{p.error(A)})}}});return new Response(m)}else throw new I0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(b=>f.decode(b))}}}).then(l=>{pi.add(`file:${e}`,l);let h=ki[e];delete ki[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=ki[e];if(h===void 0)throw this.manager.itemError(e),l;delete ki[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _r=new WeakMap,Lc=class extends xi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=pi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=_r.get(a);d===void 0&&(d=[],_r.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Tr("img");function c(){h(),t&&t(this);let d=_r.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}_r.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),pi.remove(`image:${e}`);let u=_r.get(this)||[];for(let f=0;f<u.length;f++){let b=u[f];b.onError&&b.onError(d)}_r.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ki=class extends xi{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,a=new Lc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Gs=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vs=class extends Gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},A0=new Ye,Id=new O,Ld=new O,Ur=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Id.setFromMatrixPosition(e.matrixWorld),t.position.copy(Id),Ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ld),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){A0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(A0,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===wr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(A0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},oc=new O,cc=new Jt,fi=new O,za=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oc,cc,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,cc,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(oc,cc,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,cc,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},os=new O,Dd=new Ue,Nd=new Ue,Ht=class extends za{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,Dd,Nd),t.subVectors(Nd,Dd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},L0=class extends Ur{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Os*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ga=class extends Gs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new L0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},D0=class extends Ur{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}},Va=class extends Gs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new D0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hs=class extends za{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},N0=class extends Ur{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ai=class extends Gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new N0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Yi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var E0=new WeakMap,Ha=class extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=pi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{E0.has(a)===!0?(s&&s(E0.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return pi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),E0.set(c,l),pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xr=-90,vr=1,Or=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(xr,vr,e,t);s.layers=this.layers,this.add(s);let r=new Ht(xr,vr,e,t);r.layers=this.layers,this.add(r);let a=new Ht(xr,vr,e,t);a.layers=this.layers,this.add(a);let o=new Ht(xr,vr,e,t);o.layers=this.layers,this.add(o);let c=new Ht(xr,vr,e,t);c.layers=this.layers,this.add(c);let l=new Ht(xr,vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},Dc=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Nc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Jt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Jt.multiplyQuaternionsFlat(e,a,e,t,e,n),Jt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},uh="\\[\\]\\.:\\/",qp=new RegExp("["+uh+"]","g"),dh="[^"+uh+"]",Xp="[^"+uh.replace("\\.","")+"]",jp=/((?:WC+[\/:])*)/.source.replace("WC",dh),Kp=/(WCOD+)?/.source.replace("WCOD",Xp),Yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),Jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),Zp=new RegExp("^"+jp+Kp+Yp+Jp+"$"),$p=["material","materials","bones","map"],lc=["__proto__","constructor","prototype"],F0=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qp,"")}static parseTrackName(e){let t=Zp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$p.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(lc.includes(n)||lc.includes(t.objectIndex)||lc.includes(s)||lc.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=F0;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Ds,endingEnd:Ds};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=eo,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case cf:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case Ml:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(a),l[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===of;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===af){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=Ns,s.endingEnd=Ns):(e?s.endingStart=this.zeroSlopeAtStart?Ns:Ds:s.endingStart=ya,t?s.endingEnd=this.zeroSlopeAtEnd?Ns:Ds:s.endingEnd=ya),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let c=0,l=o.length;c!==l;++c)o[c]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},Qp=new Float32Array(1),Wa=class extends ii{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l.get(c);h===void 0&&(h=new Map,l.set(c,h));for(let d=0;d!==r;++d){let u=s[d],f=u.name,b=h.get(f);if(b!==void 0)++b.referenceCount,a[d]=b;else{if(b=a[d],b!==void 0){b._cacheIndex===null&&(++b.referenceCount,this._addInactiveBinding(b,c,f));continue}let x=t&&t._propertyBindings[d].binding.parsedPath;b=new Nc(xt.create(n,f,x),u.ValueTypeName,u.getValueSize()),++b.referenceCount,this._addInactiveBinding(b,c,f),a[d]=b}o[d].resultBuffer=b.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let d=o.actionByRoot,u=(e._localRoot||this._root).uuid;d.delete(u),c.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ka(new Float32Array(2),new Float32Array(2),1,Qp),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?zs.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip.get(o),l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Ml),c!==void 0){let d=c.actionByRoot.get(r);if(d!==void 0&&d.blendMode===n)return d;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new Fc(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?zs.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,d=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(l)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var _h=class _h{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};_h.prototype.isMatrix2=!0;var U0=_h;function fh(i,e,t,n){let s=em(n);switch(t){case Q0:return i*e;case Vc:return i*e/s.components*s.byteLength;case Hc:return i*e/s.components*s.byteLength;case Si:return i*e*2/s.components*s.byteLength;case Wc:return i*e*2/s.components*s.byteLength;case eh:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case qc:return i*e*4/s.components*s.byteLength;case Ka:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ja:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jc:case Yc:return Math.max(i,16)*Math.max(e,8)/4;case Xc:case Kc:return Math.max(i,8)*Math.max(e,8)/2;case Jc:case Zc:case Qc:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $c:case $a:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gl:case bl:case _l:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qa:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function em(i){switch(i){case En:case Y0:return{byteLength:1,components:1};case Gr:case J0:case ci:return{byteLength:2,components:1};case zc:case Gc:return{byteLength:2,components:4};case oi:case Bc:case vn:return{byteLength:4,components:1};case Z0:case $0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function nm(i){let e=new WeakMap;function t(c,l){let h=c.array,d=c.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,d),c.onUploadCallback();let b;if(h instanceof Float32Array)b=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)b=i.HALF_FLOAT;else if(h instanceof Uint16Array)b=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)b=i.SHORT;else if(h instanceof Uint32Array)b=i.UNSIGNED_INT;else if(h instanceof Int32Array)b=i.INT;else if(h instanceof Int8Array)b=i.BYTE;else if(h instanceof Uint8Array)b=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)b=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:b,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let b=1;b<u.length;b++){let x=u[f],m=u[b];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let b=0,x=u.length;b<x;b++){let m=u[b];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sm=`#ifdef USE_ALPHAHASH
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
#endif`,rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um=`#ifdef USE_BATCHING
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
#endif`,dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,bm=`#ifdef USE_BUMPMAP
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Am=`#define PI 3.141592653589793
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
} // validated`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Km=`#ifdef USE_ANISOTROPY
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,e2=`uniform sampler2D dfgLUT;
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
}`,t2=`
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
#endif`,n2=`#if defined( RE_IndirectDiffuse )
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
#endif`,i2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,r2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d2=`#if defined( USE_POINTS_UV )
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
#endif`,f2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g2=`#if defined( USE_MORPHCOLORS )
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
#endif`,b2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_2=`#ifdef USE_MORPHTARGETS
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
#endif`,x2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T2=`#ifdef USE_NORMALMAP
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
#endif`,A2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G2=`float getShadowMask() {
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
}`,V2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H2=`#ifdef USE_SKINNING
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
#endif`,W2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q2=`#ifdef USE_SKINNING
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
#endif`,X2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J2=`#ifdef USE_TRANSMISSION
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
#endif`,Z2=`#ifdef USE_TRANSMISSION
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
#endif`,$2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform float backgroundBlurriness;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,lg=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,_g=`#define LAMBERT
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
}`,xg=`#define LAMBERT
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
}`,vg=`#define MATCAP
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
}`,yg=`#define MATCAP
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
}`,Mg=`#define NORMAL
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
}`,Sg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:im,alphahash_pars_fragment:sm,alphamap_fragment:rm,alphamap_pars_fragment:am,alphatest_fragment:om,alphatest_pars_fragment:cm,aomap_fragment:lm,aomap_pars_fragment:hm,batching_pars_vertex:um,batching_vertex:dm,begin_vertex:fm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:bm,clipping_planes_fragment:_m,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:vm,clipping_planes_vertex:ym,color_fragment:Mm,color_pars_fragment:Sm,color_pars_vertex:wm,color_vertex:Tm,common:Am,defaultnormal_vertex:Em,displacementmap_pars_vertex:Rm,displacementmap_vertex:Cm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Im,colorspace_fragment:Lm,colorspace_pars_fragment:Dm,envmap_fragment:Nm,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Um,envmap_pars_vertex:Om,envmap_physical_pars_fragment:Km,envmap_vertex:km,fog_vertex:Bm,fog_pars_vertex:zm,fog_fragment:Gm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Wm,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Xm,lights_pars_begin:jm,lights_toon_fragment:Ym,lights_toon_pars_fragment:Jm,lights_phong_fragment:Zm,lights_phong_pars_fragment:$m,lights_physical_fragment:Qm,lights_physical_pars_fragment:e2,lights_fragment_begin:t2,lights_fragment_maps:n2,lights_fragment_end:i2,lightprobes_pars_fragment:s2,logdepthbuf_fragment:r2,logdepthbuf_pars_fragment:a2,logdepthbuf_pars_vertex:o2,logdepthbuf_vertex:c2,map_fragment:l2,map_pars_fragment:h2,map_particle_fragment:u2,map_particle_pars_fragment:d2,metalnessmap_fragment:f2,metalnessmap_pars_fragment:p2,morphinstance_vertex:m2,morphcolor_vertex:g2,morphnormal_vertex:b2,morphtarget_pars_vertex:_2,morphtarget_vertex:x2,normal_fragment_begin:v2,normal_fragment_maps:y2,normal_pars_fragment:M2,normal_pars_vertex:S2,normal_vertex:w2,normalmap_pars_fragment:T2,clearcoat_normal_fragment_begin:A2,clearcoat_normal_fragment_maps:E2,clearcoat_pars_fragment:R2,iridescence_pars_fragment:C2,opaque_fragment:P2,packing:I2,premultiplied_alpha_fragment:L2,project_vertex:D2,dithering_fragment:N2,dithering_pars_fragment:F2,roughnessmap_fragment:U2,roughnessmap_pars_fragment:O2,shadowmap_pars_fragment:k2,shadowmap_pars_vertex:B2,shadowmap_vertex:z2,shadowmask_pars_fragment:G2,skinbase_vertex:V2,skinning_pars_vertex:H2,skinning_vertex:W2,skinnormal_vertex:q2,specularmap_fragment:X2,specularmap_pars_fragment:j2,tonemapping_fragment:K2,tonemapping_pars_fragment:Y2,transmission_fragment:J2,transmission_pars_fragment:Z2,uv_pars_fragment:$2,uv_pars_vertex:Q2,uv_vertex:eg,worldpos_vertex:tg,background_vert:ng,background_frag:ig,backgroundCube_vert:sg,backgroundCube_frag:rg,cube_vert:ag,cube_frag:og,depth_vert:cg,depth_frag:lg,distance_vert:hg,distance_frag:ug,equirect_vert:dg,equirect_frag:fg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:bg,meshlambert_vert:_g,meshlambert_frag:xg,meshmatcap_vert:vg,meshmatcap_frag:yg,meshnormal_vert:Mg,meshnormal_frag:Sg,meshphong_vert:wg,meshphong_frag:Tg,meshphysical_vert:Ag,meshphysical_frag:Eg,meshtoon_vert:Rg,meshtoon_frag:Cg,points_vert:Pg,points_frag:Ig,shadow_vert:Lg,shadow_frag:Dg,sprite_vert:Ng,sprite_frag:Fg},ao=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new La(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bn(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:qs});r.uniforms.tEquirect.value=t;let a=new He(s,r),o=t.minFilter;return t.minFilter===An&&(t.minFilter=At),new Or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},El=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Or(1,10,null),this._boxMesh=new He(new bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ji||e.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Af(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rl(i,e,t){return new ao(i,{minFilter:An,generateMipmaps:e,type:ci,colorSpace:gn,depthBuffer:t})}function Wr(i,e,t){return new un({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:zt,blending:qs,depthTest:!1,depthWrite:!1})}function Af(i){return Wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ef(i){return Wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ug=256,Rf=256,Og=512,yh=class{constructor(e){this._cubeMapGenerator=new El(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(io(6/r),16),Ug),o=Math.min(2*a,Rf),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Rl(a,!1,!1),n.texture.minFilter=At);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=kg());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ji||e.mapping===ms?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(io(s),Rf),Og);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function kg(){return Wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Ai={basic:{uniforms:dn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:dn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:dn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:dn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:dn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:dn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:dn([Ae.points,Ae.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:dn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:dn([Ae.common,Ae.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:dn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:dn([Ae.sprite,Ae.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:dn([Ae.common,Ae.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:dn([Ae.lights,Ae.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Ai.physical={uniforms:dn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Tl={r:0,b:0,g:0},Bg=new Ye,Kf=new Ke;Kf.set(-1,0,0,0,1,0,0,0,1);function zg(i,e,t,n,s,r){let a=new ve(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,b=null;function x(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let g=v.mapping;(g===Ji||g===ms||g===Ks||g===Xa)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(T):v=e.get(v)}return v}function m(T){let v=T.background,g=f.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(T,g));let w=T.backgroundBlurriness;if(g.texture!==v||g.version!==v.pmremVersion||g.blurriness!==w){let D=v.image;if(!(D&&(v.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;b===null&&(b=new yh(i)),g.renderTarget=b.fromTexture(v,w,g.renderTarget),g.texture!==v&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),v.addEventListener("dispose",g.onTextureDispose),g.texture=v),g.version=v.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function p(T){let v=!1,g=x(T);g===null?A(a,o):g&&g.isColor&&(A(g,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,v){let g=x(v);g&&g.isCubeTexture?(l===void 0&&(l=new He(new bn(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Js(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(v.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Kf),l.material.toneMapped=tt.getTransfer(g.colorSpace)!==gt,(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new He(new tn(2,2),new un({name:"BackgroundMaterial",uniforms:Js(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=tt.getTransfer(g.colorSpace)!==gt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function A(T,v){T.getRGB(Tl,hh(i)),t.buffers.color.setClear(Tl.r,Tl.g,Tl.b,v,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,b!==null&&(b.dispose(),b=null)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),o=v,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,A(a,o)},render:p,addToRenderList:_,dispose:M}}function Gg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,F,P,B,z){let I=!1,N=d(C,B,P,F);r!==N&&(r=N,l(r.object)),I=f(C,B,P,z),I&&b(C,B,P,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,M(C,F,P,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,F,P,B){let z=B.wireframe===!0,I=n[F.id];I===void 0&&(I={},n[F.id]=I);let N=C.isInstancedMesh===!0?C.id:0,V=I[N];V===void 0&&(V={},I[N]=V);let H=V[P.id];H===void 0&&(H={},V[P.id]=H);let j=H[z];return j===void 0&&(j=u(c()),H[z]=j),j}function u(C){let F=[],P=[],B=[];for(let z=0;z<t;z++)F[z]=0,P[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:B,object:C,attributes:{},index:null}}function f(C,F,P,B){let z=r.attributes,I=F.attributes,N=0,V=P.getAttributes();for(let H in V)if(V[H].location>=0){let ie=z[H],oe=I[H];if(oe===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(oe=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(oe=C.instanceColor)),ie===void 0||ie.attribute!==oe||oe&&ie.data!==oe.data)return!0;N++}return r.attributesNum!==N||r.index!==B}function b(C,F,P,B){let z={},I=F.attributes,N=0,V=P.getAttributes();for(let H in V)if(V[H].location>=0){let ie=I[H];ie===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor));let oe={};oe.attribute=ie,ie&&ie.data&&(oe.data=ie.data),z[H]=oe,N++}r.attributes=z,r.attributesNum=N,r.index=B}function x(){let C=r.newAttributes;for(let F=0,P=C.length;F<P;F++)C[F]=0}function m(C){p(C,0)}function p(C,F){let P=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;P[C]=1,B[C]===0&&(i.enableVertexAttribArray(C),B[C]=1),z[C]!==F&&(i.vertexAttribDivisor(C,F),z[C]=F)}function _(){let C=r.newAttributes,F=r.enabledAttributes;for(let P=0,B=F.length;P<B;P++)F[P]!==C[P]&&(i.disableVertexAttribArray(P),F[P]=0)}function A(C,F,P,B,z,I,N){N===!0?i.vertexAttribIPointer(C,F,P,z,I):i.vertexAttribPointer(C,F,P,B,z,I)}function M(C,F,P,B){x();let z=B.attributes,I=P.getAttributes(),N=F.defaultAttributeValues;for(let V in I){let H=I[V];if(H.location>=0){let j=z[V];if(j===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let ie=j.normalized,oe=j.itemSize,Ee=e.get(j);if(Ee===void 0)continue;let G=Ee.buffer,ue=Ee.type,me=Ee.bytesPerElement,Re=ue===i.INT||ue===i.UNSIGNED_INT||j.gpuType===Bc;if(j.isInterleavedBufferAttribute){let de=j.data,te=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Z=j.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)p(H.location+K,de.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let K=0;K<H.locationSize;K++)m(H.location+K);i.bindBuffer(i.ARRAY_BUFFER,G);for(let K=0;K<H.locationSize;K++)A(H.location+K,oe/H.locationSize,ue,ie,te*me,(Z+oe/H.locationSize*K)*me,Re)}else{if(j.isInstancedBufferAttribute){for(let de=0;de<H.locationSize;de++)p(H.location+de,j.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let de=0;de<H.locationSize;de++)m(H.location+de);i.bindBuffer(i.ARRAY_BUFFER,G);for(let de=0;de<H.locationSize;de++)A(H.location+de,oe/H.locationSize,ue,ie,oe*me,oe/H.locationSize*de*me,Re)}}else if(N!==void 0){let ie=N[V];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(H.location,ie);break;case 3:i.vertexAttrib3fv(H.location,ie);break;case 4:i.vertexAttrib4fv(H.location,ie);break;default:i.vertexAttrib1fv(H.location,ie)}}}}_()}function T(){D();for(let C in n){let F=n[C];for(let P in F){let B=F[P];for(let z in B){let I=B[z];for(let N in I)h(I[N].object),delete I[N];delete B[z]}}delete n[C]}}function v(C){if(n[C.id]===void 0)return;let F=n[C.id];for(let P in F){let B=F[P];for(let z in B){let I=B[z];for(let N in I)h(I[N].object),delete I[N];delete B[z]}}delete n[C.id]}function g(C){for(let F in n){let P=n[F];for(let B in P){let z=P[B];if(z[C.id]===void 0)continue;let I=z[C.id];for(let N in I)h(I[N].object),delete I[N];delete z[C.id]}}}function w(C){for(let F in n){let P=n[F],B=C.isInstancedMesh===!0?C.id:0,z=P[B];if(z!==void 0){for(let I in z){let N=z[I];for(let V in N)h(N[V].object),delete N[V];delete z[I]}delete P[B],Object.keys(P).length===0&&delete n[F]}}}function D(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Vg(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Xn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==En&&g!==vn&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ze("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:b,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:M,maxSamples:T,samples:v}}function Wg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ni,o=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let b=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||b===null||b.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,A=_*4,M=p.clippingState||null;c.value=M,M=h(b,u,A,f);for(let T=0;T!==A;++T)M[T]=t[T];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,b){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,b!==!0||m===null){let p=f+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,M=f;A!==x;++A,M+=4)a.copy(d[A]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Cf=256,qg=3,Xg=20,Yf=256,Jf=16,jg=3,Kg=new O,Yg=new ve,Ei=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new El(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Kg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,b=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Yg));let m=new Or(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=b,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cf,io(e))}_fromTexture(e,t){e.mapping===Ji||e.mapping===ms?this._setSize(e.image.length===0?Cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rl(e,!1,!1),n=Math.log2(e)-qg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jg(),this._integrationMaterial=Zg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-jg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Yf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$g());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Jg(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yf}u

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
	`)}function Zg(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jf}},`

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
	`)}function $g(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xg}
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
	`)}function Qg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ks||f===Xa)if(e.has(u)){let b=e.get(u).texture;return o(b,u.mapping)}else{let b=u.image;if(b&&b.height>0){let x=new ao(b.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,b=f===Ks||f===Xa,x=f===Ji||f===ms;if(b||x){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ei(i)),m=b?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return b&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Ei(i)),m=b?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Ks?u.mapping=Ji:f===Xa&&(u.mapping=ms),u}function c(u){let f=0,b=6;for(let x=0;x<b;x++)u[x]!==void 0&&f++;return f===b}function l(u){let f=u.target;f.removeEventListener("dispose",l);let b=e.get(f);b!==void 0&&(e.delete(f),b.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let b=t.get(f);b!==void 0&&(t.delete(f),b.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function eb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vn("WebGLRenderer: "+n+" extension not supported."),s}}}function tb(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(b=>delete s[b]);function o(b){c(b.target)}function c(b){b.index!==null&&e.remove(b.index);for(let m in b.attributes)e.remove(b.attributes[m]);b.removeEventListener("dispose",o),delete s[b.id],a.unregister(b);let x=r.get(b);x&&(e.remove(x),r.delete(b)),n.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function l(b,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(b){let x=b.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function d(b){let x=b.index,m=b.attributes.position,p=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,A=m.count>=65535?Lr:Ir,M=new A(Math.ceil(_/3)*6,1),T=M.array;if(x!==null){let g=x.array;p=x.version;for(let w=0,D=0;w<_;w+=3){let R=g[w+0],C=g[w+1],F=g[w+2];T[D++]=R,T[D++]=C,T[D++]=C,T[D++]=F,T[D++]=F,T[D++]=R}}else{p=m.version;for(let g=0,w=0;g<_;g+=3){let D=g+0,R=g+1,C=g+2;T[w++]=D,T[w++]=R,T[w++]=R,T[w++]=C,T[w++]=C,T[w++]=D}}M.version=p;let v=r.get(b);v&&e.remove(v),r.set(b,M)}function u(b){let x=r.get(b);if(x){let m=b.index;m!==null&&x.version<m.version&&d(b)}else d(b);return r.get(b)}function f(){for(let b in s){let x=s[b].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function nb(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ib(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sb(i,e,t){let n=new WeakMap,s=new at;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let D=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;f===!0&&(A=1),b===!0&&(A=2),x===!0&&(A=3);let M=o.attributes.position.count*A,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*T*4*d),g=new wa(v,M,T,d);g.type=vn,g.needsUpdate=!0;let w=A*4;for(let R=0;R<d;R++){let C=m[R],F=p[R],P=_[R],B=M*T*4*R;for(let z=0;z<C.count;z++){let I=z*w;f===!0&&(s.fromBufferAttribute(C,z),v[B+I+0]=s.x,v[B+I+1]=s.y,v[B+I+2]=s.z,v[B+I+3]=0),b===!0&&(s.fromBufferAttribute(F,z),v[B+I+4]=s.x,v[B+I+5]=s.y,v[B+I+6]=s.z,v[B+I+7]=0),x===!0&&(s.fromBufferAttribute(P,z),v[B+I+8]=s.x,v[B+I+9]=s.y,v[B+I+10]=s.z,v[B+I+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new Ue(M,T)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let b=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",b),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function rb(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ab={[H0]:"LINEAR_TONE_MAPPING",[W0]:"REINHARD_TONE_MAPPING",[q0]:"CINEON_TONE_MAPPING",[qa]:"ACES_FILMIC_TONE_MAPPING",[j0]:"AGX_TONE_MAPPING",[js]:"NEUTRAL_TONE_MAPPING",[X0]:"CUSTOM_TONE_MAPPING"};function ob(i,e,t,n,s,r){let a=new Dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new bt;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));let d=new wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new He(h,d),f=new Hs(-1,1,1,-1,0,1),b=null,x=null,m=!1,p,_=null,A=[],M=!1,T=performance.now();this.setSize=function(v,g){a.setSize(v,g),o!==null&&o.setSize(v,g),c!==null&&c.setSize(v,g);for(let w=0;w<A.length;w++){let D=A[w];D.setSize&&D.setSize(v,g)}},this.setEffects=function(v){A=v,M=A.length>0&&A[0].isRenderPass===!0;let g=a.width,w=a.height;A.length>0&&o===null&&(o=new Dn(g,w,{type:ci,depthBuffer:!1,stencilBuffer:!1}),c=new Dn(g,w,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&A.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&l===null&&(l=new Hi(g,w),r===!0&&(l.format=Mi,l.type=Ys)),a.dispose(),a.depthTexture=D?l:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<A.length;R++){let C=A[R];C.setSize&&C.setSize(g,w),D&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(v,g){if(m||v.toneMapping===yi&&A.length===0)return!1;if(_=g,g!==null){let w=g.width,D=g.height;(a.width!==w||a.height!==D)&&this.setSize(w,D)}return M===!1&&v.setRenderTarget(a),p=v.toneMapping,v.toneMapping=yi,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=p,m=!0;let g=performance.now(),w=(g-T)/1e3;T=g;let D=a,R=o;for(let C=0;C<A.length;C++){let F=A[C];F.enabled!==!1&&(F.render(v,R,D,w),F.needsSwap!==!1&&(D=R,R=R===o?c:o))}if(b!==v.outputColorSpace||x!==v.toneMapping){b=v.outputColorSpace,x=v.toneMapping,d.defines={},tt.getTransfer(b)===gt&&(d.defines.SRGB_TRANSFER="");let C=ab[x];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,v.setRenderTarget(_),v.render(u,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Zf=new Zt,$f=new Hi(1,1),Qf=new Da(1),e1=new wa,t1=new Rr,n1=new La,Pf=[],If=[],Lf=new Float32Array(16),Df=new Float32Array(9),Nf=new Float32Array(4);function qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Pf[s];if(r===void 0&&(r=new Float32Array(s),Pf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pl(i,e){let t=If[e];t===void 0&&(t=new Int32Array(e),If[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function db(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Nf.set(n),i.uniformMatrix2fv(this.addr,!1,Nf),Qt(t,n)}}function fb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Df.set(n),i.uniformMatrix3fv(this.addr,!1,Df),Qt(t,n)}}function pb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Lf.set(n),i.uniformMatrix4fv(this.addr,!1,Lf),Qt(t,n)}}function mb(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function _b(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function xb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function Mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function Il(i){return i.version===0&&(i.compareFunction=sh,i.needsUpdate=!0),i}function Sb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Il($f):r=Zf,t.setTexture2D(e||r,s)}function wb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||t1,s)}function Tb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Il(Qf):r=n1,t.setTextureCube(e||r,s)}function Ab(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||e1,s)}function Eb(i){switch(i){case 5126:return cb;case 35664:return lb;case 35665:return hb;case 35666:return ub;case 35674:return db;case 35675:return fb;case 35676:return pb;case 5124:case 35670:return mb;case 35667:case 35671:return gb;case 35668:case 35672:return bb;case 35669:case 35673:return _b;case 5125:return xb;case 36294:return vb;case 36295:return yb;case 36296:return Mb;case 35678:case 36198:case 36298:case 36306:case 35682:return Sb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}function Rb(i,e){i.uniform1fv(this.addr,e)}function Cb(i,e){let t=qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Pb(i,e){let t=qr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ib(i,e){let t=qr(e,this.size,4);i.uniform4fv(this.addr,t)}function Lb(i,e){let t=qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Db(i,e){let t=qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nb(i,e){let t=qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fb(i,e){i.uniform1iv(this.addr,e)}function Ub(i,e){i.uniform2iv(this.addr,e)}function Ob(i,e){i.uniform3iv(this.addr,e)}function kb(i,e){i.uniform4iv(this.addr,e)}function Bb(i,e){i.uniform1uiv(this.addr,e)}function zb(i,e){i.uniform2uiv(this.addr,e)}function Gb(i,e){i.uniform3uiv(this.addr,e)}function Vb(i,e){i.uniform4uiv(this.addr,e)}function Hb(i,e,t){let n=this.cache,s=e.length,r=Pl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Il($f):a=Zf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Wb(i,e,t){let n=this.cache,s=e.length,r=Pl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||t1,r[a])}function qb(i,e,t){let n=this.cache,s=e.length,r=Pl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Il(Qf):a=n1;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Xb(i,e,t){let n=this.cache,s=e.length,r=Pl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||e1,r[a])}function jb(i){switch(i){case 5126:return Rb;case 35664:return Cb;case 35665:return Pb;case 35666:return Ib;case 35674:return Lb;case 35675:return Db;case 35676:return Nb;case 5124:case 35670:return Fb;case 35667:case 35671:return Ub;case 35668:case 35672:return Ob;case 35669:case 35673:return kb;case 5125:return Bb;case 36294:return zb;case 36295:return Gb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Hb;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return qb;case 36289:case 36303:case 36311:case 36292:return Xb}}var Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Eb(t.type)}},Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jb(t.type)}},wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function Ff(i,e){i.seq.push(e),i.map[e.id]=e}function Kb(i,e,t){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),a=xh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ff(t,l===void 0?new Mh(o,i,e):new Sh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new wh(o),Ff(t,d)),t=d}}}var Hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Kb(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Uf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yb=37297,Jb=0;function Zb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Of=new Ke;function $b(i){tt._getMatrix(Of,tt.workingColorSpace,i);let e=`mat3( ${Of.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Ma:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zb(i.getShaderSource(e),o)}else return r}function Qb(i,e){let t=$b(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e_={[H0]:"Linear",[W0]:"Reinhard",[q0]:"Cineon",[qa]:"ACESFilmic",[j0]:"AgX",[js]:"Neutral",[X0]:"Custom"};function t_(i,e){let t=e_[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Al=new O;function n_(){tt.getLuminanceCoefficients(Al);let i=Al.x.toFixed(4),e=Al.y.toFixed(4),t=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function s_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ro(i){return i!==""}function Bf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(i){return i.replace(a_,o_)}function o_(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Th(t)}var c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(i){return i.replace(c_,l_)}function l_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var h_={[Ws]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function u_(i){return h_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d_={[ms]:"ENVMAP_MODE_REFRACTION"};function f_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":d_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p_={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[nf]:"ENVMAP_BLENDING_MIX",[sf]:"ENVMAP_BLENDING_ADD"};function m_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":p_[i.combine]||"ENVMAP_BLENDING_NONE"}function g_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=u_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f_(t),d=m_(t),u=i_(t),f=s_(r),b=s.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ro).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(x=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?et.tonemapping_pars_fragment:"",t.toneMapping!==yi?t_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Qb("linearToOutputTexel",t.outputColorSpace),n_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=Th(a),a=Bf(a,t),a=zf(a,t),o=Th(o),o=Bf(o,t),o=zf(o,t),a=Gf(a),o=Gf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+x+a,A=p+m+o,M=Uf(s,s.VERTEX_SHADER,_),T=Uf(s,s.FRAGMENT_SHADER,A);s.attachShader(b,M),s.attachShader(b,T),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function v(R){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(b)||"",F=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(T)||"",B=C.trim(),z=F.trim(),I=P.trim(),N=!0,V=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,M,T);else{let H=kf(s,M,"vertex"),j=kf(s,T,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+H+`
`+j)}else B!==""?ze("WebGLProgram: Program Info Log:",B):(z===""||I==="")&&(V=!1);V&&(R.diagnostics={runnable:N,programLog:B,vertexShader:{log:z,prefix:x},fragmentShader:{log:I,prefix:m}})}s.deleteShader(M),s.deleteShader(T),g=new Hr(s,b),w=r_(s,b)}let g;this.getUniforms=function(){return g===void 0&&v(this),g};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(b,Yb)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jb++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=M,this.fragmentShader=T,this}var b_=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eh(e),t.set(e,n)),n}},Eh=class{constructor(e){this.id=b_++,this.code=e,this.usedTimes=0}};function __(i){return i===Si||i===$a||i===Qa}function x_(i,e,t,n,s,r){let a=new Ta,o=new Ah,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function b(g,w,D,R,C,F){let P=R.fog,B=C.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,I=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=e.get(g.envMap||z,I),V=u[g.type],H=n.precision;g.precision!==null&&(H=n.getMaxPrecision(g.precision),H!==g.precision&&ze("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let j=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ie=j!==void 0?j.length:0,oe=0;B.morphAttributes.position!==void 0&&(oe=1),B.morphAttributes.normal!==void 0&&(oe=2),B.morphAttributes.color!==void 0&&(oe=3);let Ee,G,ue,me;if(V){let Te=Ai[V];Ee=Te.vertexShader,G=Te.fragmentShader}else{Ee=g.vertexShader,G=g.fragmentShader;let Te=o.getVertexShaderStage(g),Qe=o.getFragmentShaderStage(g);o.update(g,Te,Qe),ue=Te.id,me=Qe.id}let Re=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),te=C.isInstancedMesh===!0,Z=C.isBatchedMesh===!0,K=!!g.map,xe=!!g.matcap,ne=!!N,ae=ne&&N.isPMREMTexture===!0,be=!!g.aoMap,Pe=!!g.lightMap,Le=!!g.bumpMap&&g.wireframe===!1,Ze=!!g.normalMap,It=!!g.displacementMap,ot=!!g.emissiveMap,pt=!!g.metalnessMap,Ft=!!g.roughnessMap,kt=g.anisotropy>0,k=g.clearcoat>0,qt=g.diffuseRoughness>0,lt=g.dispersion>0,Mt=g.retroreflectivity>0,_e=g.iridescence>0,Ut=g.sheen>0,Ve=g.transmission>0,We=kt&&!!g.anisotropyMap,E=k&&!!g.clearcoatMap,y=k&&!!g.clearcoatNormalMap,W=k&&!!g.clearcoatRoughnessMap,ce=qt&&!!g.diffuseRoughnessMap,ee=_e&&!!g.iridescenceMap,re=_e&&!!g.iridescenceThicknessMap,fe=Ut&&!!g.sheenColorMap,Y=Ut&&!!g.sheenRoughnessMap,$=!!g.specularMap,ge=!!g.specularColorMap,Ie=!!g.specularIntensityMap,L=Ve&&!!g.transmissionMap,Q=Ve&&!!g.thicknessMap,le=!!g.gradientMap,pe=!!g.alphaMap,Se=g.alphaTest>0,we=!!g.alphaHash,Xe=!!g.extensions,he=yi;g.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(he=i.toneMapping);let $e=ae?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Be={shaderID:V,shaderType:g.type,shaderName:g.name,vertexShader:Ee,fragmentShader:G,defines:g.defines,customVertexShaderID:ue,customFragmentShaderID:me,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:Z,batchingColor:Z&&C._colorsTexture!==null,instancing:te,instancingColor:te&&C.instanceColor!==null,instancingMorph:te&&C.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:K,matcap:xe,envMap:ne,envMapMode:ne&&N.mapping,envMapPMREM:ae,envMapMaxLod:ae?$e.length-1:null,envMapSize:ae?$e[0].width:null,aoMap:be,lightMap:Pe,bumpMap:Le,normalMap:Ze,displacementMap:It,emissiveMap:ot,normalMapObjectSpace:Ze&&g.normalMapType===hf,normalMapTangentSpace:Ze&&g.normalMapType===no,packedNormalMap:Ze&&g.normalMapType===no&&__(g.normalMap.format),metalnessMap:pt,roughnessMap:Ft,anisotropy:kt,anisotropyMap:We,clearcoat:k,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:W,diffuseRoughness:qt,diffuseRoughnessMap:ce,dispersion:lt,retroreflection:Mt,iridescence:_e,iridescenceMap:ee,iridescenceThicknessMap:re,sheen:Ut,sheenColorMap:fe,sheenRoughnessMap:Y,specularMap:$,specularColorMap:ge,specularIntensityMap:Ie,transmission:Ve,transmissionMap:L,thicknessMap:Q,gradientMap:le,opaque:g.transparent===!1&&g.blending===Br&&g.alphaToCoverage===!1,alphaMap:pe,alphaTest:Se,alphaHash:we,combine:g.combine,mapUv:K&&f(g.map.channel),aoMapUv:be&&f(g.aoMap.channel),lightMapUv:Pe&&f(g.lightMap.channel),bumpMapUv:Le&&f(g.bumpMap.channel),normalMapUv:Ze&&f(g.normalMap.channel),displacementMapUv:It&&f(g.displacementMap.channel),emissiveMapUv:ot&&f(g.emissiveMap.channel),metalnessMapUv:pt&&f(g.metalnessMap.channel),roughnessMapUv:Ft&&f(g.roughnessMap.channel),anisotropyMapUv:We&&f(g.anisotropyMap.channel),clearcoatMapUv:E&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(g.sheenRoughnessMap.channel),specularMapUv:$&&f(g.specularMap.channel),specularColorMapUv:ge&&f(g.specularColorMap.channel),specularIntensityMapUv:Ie&&f(g.specularIntensityMap.channel),transmissionMapUv:L&&f(g.transmissionMap.channel),thicknessMapUv:Q&&f(g.thicknessMap.channel),alphaMapUv:pe&&f(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ze||kt),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!B.attributes.uv&&(K||pe),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&Ze===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:oe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:K&&g.map.isVideoTexture===!0&&tt.getTransfer(g.map.colorSpace)===gt,decodeVideoTextureEmissive:ot&&g.emissiveMap.isVideoTexture===!0&&tt.getTransfer(g.emissiveMap.colorSpace)===gt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===xn,flipSided:g.side===zt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&g.extensions.multiDraw===!0||Z)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function x(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)w.push(D),w.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(m(w,g),p(w,g)),w.push(g.customProgramCacheKey),w.join()}function m(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function p(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let w=u[g.type],D;if(w){let R=Ai[w];D=Sf.clone(R.uniforms)}else D=g.uniforms;return D}function A(g,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new g_(i,w,g,s),l.push(D),h.set(w,D)),D}function M(g){if(--g.usedTimes===0){let w=l.indexOf(g);l[w]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function v(){o.dispose()}return{getParameters:b,getProgramCacheKey:x,getUniforms:_,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:v}}function v_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function y_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,b,x,m,p){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:b,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:p},i[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=b,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=m,_.group=p),e++,_}function c(u,f,b,x,m,p,_){_.reversedDepth===!0&&(m=-m);let A=o(u,f,b,x,m,p);b.transmission>0?n.push(A):b.transparent===!0?s.push(A):t.push(A)}function l(u,f,b,x,m,p){let _=o(u,f,b,x,m,p);b.transmission>0?n.unshift(_):b.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,f){t.length>1&&t.sort(u||y_),n.length>1&&n.sort(f||Hf),s.length>1&&s.sort(f||Hf)}function d(){for(let u=e,f=i.length;u<f;u++){let b=i[u];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function M_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Wf,i.set(n,[a])):s>=r.length?(a=new Wf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function S_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new ve};break;case"SpotLight":t={position:new O,direction:new O,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function w_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var T_=0;function A_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function E_(i){let e=new S_,t=w_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Ye,a=new Ye;function o(l){let h=0,d=0,u=0,f=0,b=0,x=0,m=0,p=0,_=0,A=0,M=0,T=0,v=0,g=0,w=0,D=0;l.sort(A_);for(let C=0,F=l.length;C<F;C++){let P=l[C],B=P.color,z=P.intensity,I=P.distance,N=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Si?N=P.shadow.map.texture:N=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*z,d+=B.g*z,u+=B.b*z;else if(P.isSunLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,j=t.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[b]=j,n.sunShadowMap[b]=N;let ie=H.getViewportCount();for(let oe=0;oe<ie;oe++)n.sunShadowMatrix[x+oe]=H.getMatrix(oe),n.sunShadowCascade[x+oe]=H._cascadeData[oe];x+=ie,b++}n.sun[f]=V,f++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,j=t.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=V,m++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(B).multiplyScalar(z),V.distance=I,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[_]=V;let H=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,H.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[_]=H.matrix,P.castShadow){let j=t.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=N,g++}_++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(B).multiplyScalar(z),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=V,A++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let H=P.shadow,j=t.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=P.shadow.matrix,v++}n.point[p]=V,p++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(z),V.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[M]=V,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==A||R.hemiLength!==M||R.numSunShadows!==b||R.numDirectionalShadows!==T||R.numPointShadows!==v||R.numSpotShadows!==g||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=A,n.point.length=p,n.hemi.length=M,n.sunShadow.length=b,n.sunShadowMap.length=b,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,R.sunLength=f,R.directionalLength=m,R.pointLength=p,R.spotLength=_,R.rectAreaLength=A,R.hemiLength=M,R.numSunShadows=b,R.numDirectionalShadows=T,R.numPointShadows=v,R.numSpotShadows=g,R.numSpotMaps=w,n.version=T_++)}function c(l,h){let d=0,u=0,f=0,b=0,x=0,m=0,p=h.matrixWorldInverse;for(let _=0,A=l.length;_<A;_++){let M=l[_];if(M.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(M.isSpotLight){let T=n.spot[b];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),b++}else if(M.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function qf(i){let e=new E_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function R_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new qf(i),e.set(s,[o])):r>=a.length?(o=new qf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var C_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P_=`uniform sampler2D shadow_pass;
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
}`,I_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],L_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Xf=new Ye,so=new O,vh=new O;function D_(i,e,t){let n=new hs,s=new Ue,r=new Ue,a=new at,o=new Tc,c=new Ac,l={},h=t.maxTextureSize,d={[vi]:zt,[zt]:vi,[xn]:xn},u=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:C_,fragmentShader:P_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let b=new bt;b.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(b,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let p=this.type;this.render=function(v,g,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Od&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending(qs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=p!==this.type;P&&g.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=v.length;B<z;B++){let I=v[B],N=I.shadow;if(N===void 0){ze("WebGLShadowMap:",I,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let V=N.getFrameExtents();s.multiply(V),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,N.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=H,N.map===null||P===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===kr){if(I.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Dn(s.x,s.y,{format:Si,type:ci,minFilter:At,magFilter:At,generateMipmaps:!1}),N.map.texture.name=I.name+".shadowMap",N.map.depthTexture=new Hi(s.x,s.y,vn),N.map.depthTexture.name=I.name+".shadowMapDepth",N.map.depthTexture.format=mi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=wt,N.map.depthTexture.magFilter=wt}else I.isPointLight?(N.map=new ao(s.x),N.map.depthTexture=new Da(s.x,oi)):(N.map=new Dn(s.x,s.y),N.map.depthTexture=new Hi(s.x,s.y,oi)),N.map.depthTexture.name=I.name+".shadowMap",N.map.depthTexture.format=mi,this.type===Ws?(N.map.depthTexture.compareFunction=H?ih:nh,N.map.depthTexture.minFilter=At,N.map.depthTexture.magFilter=At):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=wt,N.map.depthTexture.magFilter=wt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let j=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();I.isPointLight!==!0&&N.updateMatrices(I,w);let ie=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:w.layers;for(let oe=0;oe<j;oe++){let Ee=N.getCamera(oe);if(I.isPointLight){let G=N.camera,ue=N.matrix,me=I.distance||G.far;me!==G.far&&(G.far=me,G.updateProjectionMatrix()),so.setFromMatrixPosition(I.matrixWorld),G.position.copy(so),vh.copy(G.position),vh.add(I_[oe]),G.up.copy(L_[oe]),G.lookAt(vh),G.updateMatrixWorld(),ue.makeTranslation(-so.x,-so.y,-so.z),Xf.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Xf,G.coordinateSystem,G.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(N.map),i.clear());let G=N.getViewport(oe);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),F.viewport(a)}n=N.getFrustum(oe),M(g,w,Ee,I,ie,this.type)}N.isPointLightShadow!==!0&&this.type===kr&&_(N,w),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,R,C)};function _(v,g){let w=e.update(x);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Dn(s.x,s.y,{format:Si,type:ci}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(g,null,w,u,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(g,null,w,f,x,null)}function A(v,g,w,D){let R=null,C=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(C!==void 0)R=C;else if(R=w.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=R.uuid,P=g.uuid,B=l[F];B===void 0&&(B={},l[F]=B);let z=B[P];z===void 0&&(z=R.clone(),B[P]=z,g.addEventListener("dispose",T)),R=z}if(R.visible=g.visible,R.wireframe=g.wireframe,D===kr?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=w}return R}function M(v,g,w,D,R,C){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&C===kr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let B=e.update(v),z=v.material;if(Array.isArray(z)){let I=B.groups;for(let N=0,V=I.length;N<V;N++){let H=I[N],j=z[H.materialIndex];if(j&&j.visible){let ie=A(v,j,D,C);v.onBeforeShadow(i,v,g,w,B,ie,H),i.renderBufferDirect(w,null,B,ie,v,H),v.onAfterShadow(i,v,g,w,B,ie,H)}}}else if(z.visible){let I=A(v,z,D,C);v.onBeforeShadow(i,v,g,w,B,I,null),i.renderBufferDirect(w,null,B,I,v,null),v.onAfterShadow(i,v,g,w,B,I,null)}}let P=v.children;for(let B=0,z=P.length;B<z;B++)M(P[B],g,w,D,R,C)}function T(v){v.target.removeEventListener("dispose",T);for(let w in l){let D=l[w],R=v.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function N_(i,e){function t(){let L=!1,Q=new at,le=null,pe=new at(0,0,0,0);return{setMask:function(Se){le!==Se&&!L&&(i.colorMask(Se,Se,Se,Se),le=Se)},setLocked:function(Se){L=Se},setClear:function(Se,we,Xe,he,$e){$e===!0&&(Se*=he,we*=he,Xe*=he),Q.set(Se,we,Xe,he),pe.equals(Q)===!1&&(i.clearColor(Se,we,Xe,he),pe.copy(Q))},reset:function(){L=!1,le=null,pe.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,le=null,pe=null,Se=null;return{setReversed:function(we){if(Q!==we){let Xe=e.get("EXT_clip_control");we?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Q=we;let he=Se;Se=null,this.setClear(he)}},getReversed:function(){return Q},setTest:function(we){we?de(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(we){le!==we&&!L&&(i.depthMask(we),le=we)},setFunc:function(we){if(Q&&(we=vf[we]),pe!==we){switch(we){case dc:i.depthFunc(i.NEVER);break;case fc:i.depthFunc(i.ALWAYS);break;case pc:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case mc:i.depthFunc(i.EQUAL);break;case gc:i.depthFunc(i.GEQUAL);break;case bc:i.depthFunc(i.GREATER);break;case _c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=we}},setLocked:function(we){L=we},setClear:function(we){Se!==we&&(Se=we,Q&&(we=1-we),i.clearDepth(we))},reset:function(){L=!1,le=null,pe=null,Se=null,Q=!1}}}function s(){let L=!1,Q=null,le=null,pe=null,Se=null,we=null,Xe=null,he=null,$e=null;return{setTest:function(Be){L||(Be?de(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(Be){Q!==Be&&!L&&(i.stencilMask(Be),Q=Be)},setFunc:function(Be,Te,Qe){(le!==Be||pe!==Te||Se!==Qe)&&(i.stencilFunc(Be,Te,Qe),le=Be,pe=Te,Se=Qe)},setOp:function(Be,Te,Qe){(we!==Be||Xe!==Te||he!==Qe)&&(i.stencilOp(Be,Te,Qe),we=Be,Xe=Te,he=Qe)},setLocked:function(Be){L=Be},setClear:function(Be){$e!==Be&&(i.clearStencil(Be),$e=Be)},reset:function(){L=!1,Q=null,le=null,pe=null,Se=null,we=null,Xe=null,he=null,$e=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,b=[],x=null,m=!1,p=null,_=null,A=null,M=null,T=null,v=null,g=null,w=new ve(0,0,0),D=0,R=!1,C=null,F=null,P=null,B=null,z=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=V>=2);let j=null,ie={},oe=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),G=new at().fromArray(oe),ue=new at().fromArray(Ee);function me(L,Q,le,pe){let Se=new Uint8Array(4),we=i.createTexture();i.bindTexture(L,we),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<le;Xe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(Q+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return we}let Re={};Re[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(Mr),Ze(!1),It(O0),de(i.CULL_FACE),Pe(qs);function de(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function te(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Z(L,Q){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Q&&u[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),u[i.DRAW_FRAMEBUFFER]=Q,u[i.READ_FRAMEBUFFER]=Q,!0):u[L]===Q?!1:(i.bindFramebuffer(L,Q),u[L]=Q,!0)}function K(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function xe(L,Q){let le=b,pe=!1;if(L){le=f.get(Q),le===void 0&&(le=[],f.set(Q,le));let Se=L.textures;if(le.length!==Se.length||le[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Xe=Se.length;we<Xe;we++)le[we]=i.COLOR_ATTACHMENT0+we;le.length=Se.length,pe=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,pe=!0);pe&&i.drawBuffers(le)}function ne(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let ae={[Xs]:i.FUNC_ADD,[Bd]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};ae[Gd]=i.MIN,ae[Vd]=i.MAX;let be={[Hd]:i.ZERO,[Wd]:i.ONE,[qd]:i.SRC_COLOR,[G0]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[Yd]:i.DST_COLOR,[jd]:i.DST_ALPHA,[Xd]:i.ONE_MINUS_SRC_COLOR,[V0]:i.ONE_MINUS_SRC_ALPHA,[Jd]:i.ONE_MINUS_DST_COLOR,[Kd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[Qd]:i.ONE_MINUS_CONSTANT_COLOR,[ef]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function Pe(L,Q,le,pe,Se,we,Xe,he,$e,Be){if(L===qs){m===!0&&(te(i.BLEND),m=!1);return}if(m===!1&&(de(i.BLEND),m=!0),L!==kd){if(L!==p||Be!==R){if((_!==Xs||T!==Xs)&&(i.blendEquation(i.FUNC_ADD),_=Xs,T=Xs),Be)switch(L){case Br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case k0:i.blendFunc(i.ONE,i.ONE);break;case B0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case z0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",L);break}else switch(L){case Br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case k0:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case B0:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case z0:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",L);break}A=null,M=null,v=null,g=null,w.set(0,0,0),D=0,p=L,R=Be}return}Se=Se||Q,we=we||le,Xe=Xe||pe,(Q!==_||Se!==T)&&(i.blendEquationSeparate(ae[Q],ae[Se]),_=Q,T=Se),(le!==A||pe!==M||we!==v||Xe!==g)&&(i.blendFuncSeparate(be[le],be[pe],be[we],be[Xe]),A=le,M=pe,v=we,g=Xe),(he.equals(w)===!1||$e!==D)&&(i.blendColor(he.r,he.g,he.b,$e),w.copy(he),D=$e),p=L,R=!1}function Le(L,Q){L.side===xn?te(i.CULL_FACE):de(i.CULL_FACE);let le=L.side===zt;Q&&(le=!le),Ze(le),L.blending===Br&&L.transparent===!1?Pe(qs):Pe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let pe=L.stencilWrite;o.setTest(pe),pe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),pt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(L){C!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),C=L)}function It(L){L!==Fd?(de(i.CULL_FACE),L!==F&&(L===O0?i.cullFace(i.BACK):L===Ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),F=L}function ot(L){L!==P&&(N&&i.lineWidth(L),P=L)}function pt(L,Q,le){L?(de(i.POLYGON_OFFSET_FILL),(B!==Q||z!==le)&&(B=Q,z=le,a.getReversed()&&(Q=-Q,le=-le),i.polygonOffset(Q,le))):te(i.POLYGON_OFFSET_FILL)}function Ft(L){L?de(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function kt(L){L===void 0&&(L=i.TEXTURE0+I-1),j!==L&&(i.activeTexture(L),j=L)}function k(L,Q,le){le===void 0&&(j===null?le=i.TEXTURE0+I-1:le=j);let pe=ie[le];pe===void 0&&(pe={type:void 0,texture:void 0},ie[le]=pe),(pe.type!==L||pe.texture!==Q)&&(j!==le&&(i.activeTexture(le),j=le),i.bindTexture(L,Q||Re[L]),pe.type=L,pe.texture=Q)}function qt(){let L=ie[j];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function _e(){try{i.texSubImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function Ut(){try{i.texSubImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function E(){try{i.texStorage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function W(){try{i.texImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function ce(){try{i.texImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function ee(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function re(L,Q){d[L]!==Q&&(i.pixelStorei(L,Q),d[L]=Q)}function fe(L){G.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),G.copy(L))}function Y(L){ue.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ue.copy(L))}function $(L,Q){let le=l.get(Q);le===void 0&&(le=new WeakMap,l.set(Q,le));let pe=le.get(L);pe===void 0&&(pe=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,pe,pe),le.set(L,pe))}function ge(L,Q,le){let Se=l.get(Q).get(L);c[Se]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,le),c[Se]=le)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,ie={},u={},c={},f=new WeakMap,b=[],x=null,m=!1,p=null,_=null,A=null,M=null,T=null,v=null,g=null,w=new ve(0,0,0),D=0,R=!1,C=null,F=null,P=null,B=null,z=null,G.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:te,bindFramebuffer:Z,getBoundFramebuffer:K,drawBuffers:xe,useProgram:ne,setBlending:Pe,setMaterial:Le,setFlipSided:Ze,setCullFace:It,setLineWidth:ot,setPolygonOffset:pt,setScissorTest:Ft,activeTexture:kt,bindTexture:k,unbindTexture:qt,compressedTexImage2D:lt,compressedTexImage3D:Mt,texImage2D:W,texImage3D:ce,pixelStorei:re,getParameter:ee,updateUBOMapping:$,uniformBlockBinding:ge,texStorage2D:E,texStorage3D:y,texSubImage2D:_e,texSubImage3D:Ut,compressedTexSubImage2D:Ve,compressedTexSubImage3D:We,scissor:fe,viewport:Y,reset:Ie}}function F_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ue,h=new WeakMap,d=new Set,u,f=new WeakMap,b=new Set,x=new FinalizationRegistry(E=>b.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,y){return m?new OffscreenCanvas(E,y):Tr("canvas")}function _(E,y,W){let ce=1,ee=We(E);if((ee.width>W||ee.height>W)&&(ce=W/Math.max(ee.width,ee.height)),ce<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let re=Math.floor(ce*ee.width),fe=Math.floor(ce*ee.height);u===void 0&&(u=p(re,fe));let Y=y?p(re,fe):u;return Y.width=re,Y.height=fe,Y.getContext("2d").drawImage(E,0,0,re,fe),ze("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+re+"x"+fe+")."),Y}else return"data"in E&&ze("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function A(E){return E.type===vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function M(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(E,y,W,ce,ee,re=!1){if(E!==null){if(i[E]!==void 0)return i[E];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let fe;ce&&(fe=e.get("EXT_texture_norm16"),fe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=y;if(y===i.RED&&(W===i.FLOAT&&(Y=i.R32F),W===i.HALF_FLOAT&&(Y=i.R16F),W===i.UNSIGNED_BYTE&&(Y=i.R8),W===i.UNSIGNED_SHORT&&fe&&(Y=fe.R16_EXT),W===i.SHORT&&fe&&(Y=fe.R16_SNORM_EXT)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Y=i.R8UI),W===i.UNSIGNED_SHORT&&(Y=i.R16UI),W===i.UNSIGNED_INT&&(Y=i.R32UI),W===i.BYTE&&(Y=i.R8I),W===i.SHORT&&(Y=i.R16I),W===i.INT&&(Y=i.R32I)),y===i.RG&&(W===i.FLOAT&&(Y=i.RG32F),W===i.HALF_FLOAT&&(Y=i.RG16F),W===i.UNSIGNED_BYTE&&(Y=i.RG8),W===i.UNSIGNED_SHORT&&fe&&(Y=fe.RG16_EXT),W===i.SHORT&&fe&&(Y=fe.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Y=i.RG8UI),W===i.UNSIGNED_SHORT&&(Y=i.RG16UI),W===i.UNSIGNED_INT&&(Y=i.RG32UI),W===i.BYTE&&(Y=i.RG8I),W===i.SHORT&&(Y=i.RG16I),W===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),W===i.UNSIGNED_INT&&(Y=i.RGB32UI),W===i.BYTE&&(Y=i.RGB8I),W===i.SHORT&&(Y=i.RGB16I),W===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),W===i.UNSIGNED_INT&&(Y=i.RGBA32UI),W===i.BYTE&&(Y=i.RGBA8I),W===i.SHORT&&(Y=i.RGBA16I),W===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&(W===i.UNSIGNED_SHORT&&fe&&(Y=fe.RGB16_EXT),W===i.SHORT&&fe&&(Y=fe.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),y===i.RGBA){let $=re?Ma:tt.getTransfer(ee);W===i.FLOAT&&(Y=i.RGBA32F),W===i.HALF_FLOAT&&(Y=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Y=$===gt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&fe&&(Y=fe.RGBA16_EXT),W===i.SHORT&&fe&&(Y=fe.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function g(E,y){let W;return E?y===null||y===oi||y===Ys?W=i.DEPTH24_STENCIL8:y===vn?W=i.DEPTH32F_STENCIL8:y===Gr&&(W=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===oi||y===Ys?W=i.DEPTH_COMPONENT24:y===vn?W=i.DEPTH_COMPONENT32F:y===Gr&&(W=i.DEPTH_COMPONENT16),W}function w(E,y){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==wt&&E.minFilter!==At?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function D(E){let y=new WeakRef(E);n.get(E).__ref=y,b.add(y),x.register(E,y,y)}function R(E){let y=n.get(E).__ref;y!==void 0&&(b.delete(y),x.unregister(y))}function C(E){P(E.target)}function F(E){B(E.target)}function P(E){E.removeEventListener("dispose",C),R(E),I(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function B(E){E.removeEventListener("dispose",F),R(E),V(E)}function z(){for(let E of b){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?B(y):P(y))}b.clear(),d.clear()}function I(E){let y=n.get(E);if(y.__webglInit===void 0)return;let W=E.source,ce=f.get(W);if(ce){let ee=ce[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&N(E),Object.keys(ce).length===0&&f.delete(W)}n.remove(E)}function N(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let W=E.source,ce=f.get(W);delete ce[y.__cacheKey],a.memory.textures--}function V(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let W=E.depthTexture;if(W&&W.renderTarget===E&&P(W),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let re=0;re<y.__webglFramebuffer[ee].length;re++)i.deleteFramebuffer(y.__webglFramebuffer[ee][re]);else i.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)i.deleteFramebuffer(y.__webglFramebuffer[ee]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ce=E.textures;for(let ee=0,re=ce.length;ee<re;ee++){let fe=n.get(ce[ee]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(ce[ee])}n.remove(E)}let H=0;function j(){H=0}function ie(){return H}function oe(E){H=E}function Ee(){let E=H;return E>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,E}function G(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function ue(E,y){let W=n.get(E);if(E.isVideoTexture&&Ut(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&W.__version!==E.version){let ce=E.image;if(ce===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(W,E,y);return}}else E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function me(E,y){let W=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){Pe(W,E,y);return}else E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function Re(E,y){let W=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){Pe(W,E,y);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function de(E,y){let W=n.get(E);if(E.version>0&&W.__version!==E.version){Le(W,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}let te={[Sn]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Sr]:i.MIRRORED_REPEAT},Z={[wt]:i.NEAREST,[zr]:i.NEAREST_MIPMAP_NEAREST,[ja]:i.NEAREST_MIPMAP_LINEAR,[At]:i.LINEAR,[kc]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},K={[df]:i.NEVER,[sh]:i.ALWAYS,[ff]:i.LESS,[nh]:i.LEQUAL,[pf]:i.EQUAL,[ih]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function xe(E,y){let W=y.magFilter,ce=y.minFilter;if(y.type===vn&&y.format!==mi&&y.format!==Mi&&e.has("OES_texture_float_linear")===!1&&((W!==wt||ce!==wt&&ce!==zr)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=wt,ce=ce!==wt&&ce!==At&&y.mipmaps.length>0?zr:wt),i.texParameteri(E,i.TEXTURE_WRAP_S,te[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,te[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,te[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Z[W]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Z[ce]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,K[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===wt||y.minFilter!==ja&&y.minFilter!==An||y.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ne(E,y){let W=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",C),D(y));let ce=y.source,ee=f.get(ce);ee===void 0&&(ee={},f.set(ce,ee));let re=G(y);if(re!==E.__cacheKey){ee[re]===void 0&&(ee[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ee[re].usedTimes++;let fe=ee[E.__cacheKey];fe!==void 0&&(ee[E.__cacheKey].usedTimes--,fe.usedTimes===0&&N(y)),E.__cacheKey=re,E.__webglTexture=ee[re].texture}return W}function ae(E,y,W){return Math.floor(Math.floor(E/W)/y)}function be(E,y,W,ce){let re=E.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,W,ce,y.data);else{re.sort((Ie,L)=>Ie.start-L.start);let fe=0;for(let Ie=1;Ie<re.length;Ie++){let L=re[fe],Q=re[Ie],le=L.start+L.count,pe=ae(Q.start,y.width,4),Se=ae(L.start,y.width,4);Q.start<=le+1&&pe===Se&&ae(Q.start+Q.count-1,y.width,4)===pe?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++fe,re[fe]=Q)}re.length=fe+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Ie=0,L=re.length;Ie<L;Ie++){let Q=re[Ie],le=Math.floor(Q.start/4),pe=Math.ceil(Q.count/4),Se=le%y.width,we=Math.floor(le/y.width),Xe=pe,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,Se,we,Xe,he,W,ce,y.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function Pe(E,y,W){let ce=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ce=i.TEXTURE_3D);let ee=ne(E,y),re=y.source;t.bindTexture(ce,E.__webglTexture,i.TEXTURE0+W);let fe=n.get(re);if(re.version!==fe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let he=tt.getPrimaries(tt.workingColorSpace),$e=y.colorSpace===Zi?null:tt.getPrimaries(y.colorSpace),Be=y.colorSpace===Zi||he===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let $=_(y.image,!1,s.maxTextureSize);$=Ve(y,$);let ge=r.convert(y.format,y.colorSpace),Ie=r.convert(y.type),L=v(y.internalFormat,ge,Ie,y.normalized,y.colorSpace,y.isVideoTexture);xe(ce,y);let Q,le=y.mipmaps,pe=y.isVideoTexture!==!0,Se=fe.__version===void 0||ee===!0,we=re.dataReady,Xe=w(y,$);if(y.isDepthTexture)L=g(y.format===Mi,y.type),Se&&(pe?t.texStorage2D(i.TEXTURE_2D,1,L,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,ge,Ie,null));else if(y.isDataTexture)if(le.length>0){pe&&Se&&t.texStorage2D(i.TEXTURE_2D,Xe,L,le[0].width,le[0].height);for(let he=0,$e=le.length;he<$e;he++)Q=le[he],pe?we&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Q.width,Q.height,ge,Ie,Q.data):t.texImage2D(i.TEXTURE_2D,he,L,Q.width,Q.height,0,ge,Ie,Q.data);y.generateMipmaps=!1}else pe?(Se&&t.texStorage2D(i.TEXTURE_2D,Xe,L,$.width,$.height),we&&be(y,$,ge,Ie)):t.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,ge,Ie,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){pe&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,L,le[0].width,le[0].height,$.depth);for(let he=0,$e=le.length;he<$e;he++)if(Q=le[he],y.format!==Xn)if(ge!==null)if(pe){if(we)if(y.layerUpdates.size>0){let Be=fh(Q.width,Q.height,y.format,y.type);for(let Te of y.layerUpdates){let Qe=Q.data.subarray(Te*Be/Q.data.BYTES_PER_ELEMENT,(Te+1)*Be/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Te,Q.width,Q.height,1,ge,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Q.width,Q.height,$.depth,ge,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,L,Q.width,Q.height,$.depth,0,Q.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Q.width,Q.height,$.depth,ge,Ie,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,L,Q.width,Q.height,$.depth,0,ge,Ie,Q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{pe&&Se&&t.texStorage2D(i.TEXTURE_2D,Xe,L,le[0].width,le[0].height);for(let he=0,$e=le.length;he<$e;he++)Q=le[he],y.format!==Xn?ge!==null?pe?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,Q.width,Q.height,ge,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,he,L,Q.width,Q.height,0,Q.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?we&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Q.width,Q.height,ge,Ie,Q.data):t.texImage2D(i.TEXTURE_2D,he,L,Q.width,Q.height,0,ge,Ie,Q.data)}else if(y.isDataArrayTexture)if(pe){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,L,$.width,$.height,$.depth),we)if(y.layerUpdates.size>0){let he=fh($.width,$.height,y.format,y.type);for(let $e of y.layerUpdates){let Be=$.data.subarray($e*he/$.data.BYTES_PER_ELEMENT,($e+1)*he/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,$.width,$.height,1,ge,Ie,Be)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ge,Ie,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,$.width,$.height,$.depth,0,ge,Ie,$.data);else if(y.isData3DTexture)pe?(Se&&t.texStorage3D(i.TEXTURE_3D,Xe,L,$.width,$.height,$.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ge,Ie,$.data)):t.texImage3D(i.TEXTURE_3D,0,L,$.width,$.height,$.depth,0,ge,Ie,$.data);else if(y.isFramebufferTexture){if(Se)if(pe)t.texStorage2D(i.TEXTURE_2D,Xe,L,$.width,$.height);else{let he=$.width,$e=$.height;for(let Be=0;Be<Xe;Be++)t.texImage2D(i.TEXTURE_2D,Be,L,he,$e,0,ge,Ie,null),he>>=1,$e>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==he){he.appendChild($),d.add(y),he.onpaint=Qe=>{let Xt=Qe.changedElements;for(let Jn of d)Xt.includes(Jn.image)&&(Jn.needsUpdate=!0)},he.requestPaint();return}let $e;try{$e=he.getElementImageDefaultSize($)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;he.requestPaint();return}let Be=Math.ceil($e.width),Te=Math.ceil($e.height);if(Be===0||Te===0)return;(Se||E.__width!==Be||E.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Be,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Be,E.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Be,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(pe&&Se){let he=We(le[0]);t.texStorage2D(i.TEXTURE_2D,Xe,L,he.width,he.height)}for(let he=0,$e=le.length;he<$e;he++)Q=le[he],pe?we&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ge,Ie,Q):t.texImage2D(i.TEXTURE_2D,he,L,ge,Ie,Q);y.generateMipmaps=!1}else if(pe){if(Se){let he=We($);t.texStorage2D(i.TEXTURE_2D,Xe,L,he.width,he.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Ie,$)}else t.texImage2D(i.TEXTURE_2D,0,L,ge,Ie,$);A(y)&&y.mipmapsAutoUpdate===!0&&M(ce),fe.__version=re.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Le(E,y,W){if(y.image.length!==6)return;let ce=ne(E,y),ee=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+W);let re=n.get(ee);if(ee.version!==re.__version||ce===!0){t.activeTexture(i.TEXTURE0+W);let fe=tt.getPrimaries(tt.workingColorSpace),Y=y.colorSpace===Zi?null:tt.getPrimaries(y.colorSpace),$=y.colorSpace===Zi||fe===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ge=y.isCompressedTexture||y.image[0].isCompressedTexture,Ie=y.image[0]&&y.image[0].isDataTexture,L=[];for(let Te=0;Te<6;Te++)!ge&&!Ie?L[Te]=_(y.image[Te],!0,s.maxCubemapSize):L[Te]=Ie?y.image[Te].image:y.image[Te],L[Te]=Ve(y,L[Te]);let Q=L[0],le=r.convert(y.format,y.colorSpace),pe=r.convert(y.type),Se=v(y.internalFormat,le,pe,y.normalized,y.colorSpace),we=y.isVideoTexture!==!0,Xe=re.__version===void 0||ce===!0,he=ee.dataReady,$e=w(y,Q);xe(i.TEXTURE_CUBE_MAP,y);let Be;if(y.isDepthTexture){if(Se=g(y.format===Mi,y.type),Xe)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,Q.width,Q.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,Q.width,Q.height,0,le,pe,null)}else if(ge){we&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Se,Q.width,Q.height);for(let Te=0;Te<6;Te++){Be=L[Te].mipmaps;for(let Qe=0;Qe<Be.length;Qe++){let Xt=Be[Qe];y.format!==Xn?le!==null?we?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,0,0,Xt.width,Xt.height,le,Xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,Se,Xt.width,Xt.height,0,Xt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,0,0,Xt.width,Xt.height,le,pe,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,Se,Xt.width,Xt.height,0,le,pe,Xt.data)}}}else{if(Be=y.mipmaps,we&&Xe){Be.length>0&&$e++;let Te=We(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Se,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ie){we?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,L[Te].width,L[Te].height,le,pe,L[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,L[Te].width,L[Te].height,0,le,pe,L[Te].data);for(let Qe=0;Qe<Be.length;Qe++){let Jn=Be[Qe].image[Te].image;we?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,0,0,Jn.width,Jn.height,le,pe,Jn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,Se,Jn.width,Jn.height,0,le,pe,Jn.data)}}else{we?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,le,pe,L[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,le,pe,L[Te]);for(let Qe=0;Qe<Be.length;Qe++){let Xt=Be[Qe];we?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,0,0,le,pe,Xt.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,Se,le,pe,Xt.image[Te])}}}A(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),re.__version=ee.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Ze(E,y,W,ce,ee,re){let fe=r.convert(W.format,W.colorSpace),Y=r.convert(W.type),$=v(W.internalFormat,fe,Y,W.normalized,W.colorSpace),ge=n.get(y),Ie=n.get(W);if(Ie.__renderTarget=y,!ge.__hasExternalTextures){let L=Math.max(1,y.width>>re),Q=Math.max(1,y.height>>re);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,re,$,L,Q,y.depth,0,fe,Y,null):t.texImage2D(ee,re,$,L,Q,0,fe,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),_e(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ee,Ie.__webglTexture,0,Mt(y)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ee,Ie.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(E,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let ce=y.depthTexture,ee=ce&&ce.isDepthTexture?ce.type:null,re=g(y.stencilBuffer,ee),fe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(y),re,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(y),re,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,re,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,E)}else{let ce=y.textures;for(let ee=0;ee<ce.length;ee++){let re=ce[ee],fe=r.convert(re.format,re.colorSpace),Y=r.convert(re.type),$=v(re.internalFormat,fe,Y,re.normalized,re.colorSpace);_e(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(y),$,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(y),$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(E,y,W){let ce=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(y.depthTexture);ee.__renderTarget=y;let re=ce?y.depthTexture.image[0]:y.depthTexture.image;(!ee.__webglTexture||re.width!==y.width||re.height!==y.height)&&(re.width=y.width,re.height=y.height,y.depthTexture.needsUpdate=!0),ce?de(y.depthTexture,0):ue(y.depthTexture,0);let fe=ee.__webglTexture,Y=Mt(y),$=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ge=y.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===mi)_e(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,$,fe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ge,$,fe,0);else if(y.depthTexture.format===Mi)_e(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,$,fe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ge,$,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(E){let y=n.get(E),W=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let ce=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ce){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ce.removeEventListener("dispose",ee)};ce.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=ce}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)ot(y.__webglFramebuffer[ce],E,ce);else E.texture.mipmaps.length>0?ot(y.__webglFramebuffer[0],E,0):ot(y.__webglFramebuffer,E,0);else if(W){y.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ce]),y.__webglDepthbuffer[ce]===void 0)y.__webglDepthbuffer[ce]=i.createRenderbuffer(),It(y.__webglDepthbuffer[ce],E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,re)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),It(y.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(E,y,W){let ce=n.get(E);y!==void 0&&Ze(ce.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&pt(E)}function kt(E){let y=E.texture,W=n.get(E),ce=n.get(y);E.addEventListener("dispose",F),D(E);let ee=E.textures,re=E.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=y.version,a.memory.textures++),re){W.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0){W.__webglFramebuffer[Y]=[];for(let $=0;$<y.mipmaps.length;$++)W.__webglFramebuffer[Y][$]=i.createFramebuffer()}else W.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(y.mipmaps.length>0){W.__webglFramebuffer=[];for(let Y=0;Y<y.mipmaps.length;Y++)W.__webglFramebuffer[Y]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(fe)for(let Y=0,$=ee.length;Y<$;Y++){let ge=n.get(ee[Y]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&_e(E)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Y=0;Y<ee.length;Y++){let $=ee[Y];W.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Y]);let ge=r.convert($.format,$.colorSpace),Ie=r.convert($.type),L=v($.internalFormat,ge,Ie,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),Q=Mt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,L,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,W.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),It(W.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),xe(i.TEXTURE_CUBE_MAP,y);for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Ze(W.__webglFramebuffer[Y][$],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$);else Ze(W.__webglFramebuffer[Y],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);A(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Y=0,$=ee.length;Y<$;Y++){let ge=ee[Y],Ie=n.get(ge),L=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Ie.__webglTexture),xe(L,ge),Ze(W.__webglFramebuffer,E,ge,i.COLOR_ATTACHMENT0+Y,L,0),A(ge)&&M(L)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Y=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ce.__webglTexture),xe(Y,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Ze(W.__webglFramebuffer[$],E,y,i.COLOR_ATTACHMENT0,Y,$);else Ze(W.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,Y,0);A(y)?M(Y):y.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&pt(E)}function k(E){let y=E.textures;for(let W=0,ce=y.length;W<ce;W++){let ee=y[W];if(A(ee)&&ee.mipmapsAutoUpdate===!0){let re=T(E),fe=n.get(ee).__webglTexture;t.bindTexture(re,fe),M(re),t.unbindTexture()}}}let qt=[];function lt(E){if(E.samples>0){if(_e(E)===!1){let y=E.textures,W=E.width,ce=E.height,ee=i.COLOR_BUFFER_BIT,re=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(E),Y=y.length>1;if(Y)for(let ge=0;ge<y.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ge=0;ge<y.length;ge++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ge]);let Ie=n.get(y[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,W,ce,0,0,W,ce,ee,i.NEAREST),c===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+ge),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&qt.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ge=0;ge<y.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ge]);let Ie=n.get(y[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Mt(E){return Math.min(s.maxSamples,E.samples)}function _e(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ut(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Ve(E,y){let W=E.colorSpace,ce=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||W!==gn&&W!==Zi&&(tt.getTransfer(W)===gt?(ce!==Xn||ee!==En)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",W)),y}function We(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Ee,this.resetTextureUnits=j,this.getTextureUnits=ie,this.setTextureUnits=oe,this.setTexture2D=ue,this.setTexture2DArray=me,this.setTexture3D=Re,this.setTextureCube=de,this.rebindTextures=Ft,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=_e,this.dispose=z}function U_(i,e){function t(n,s=Zi){let r,a=tt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Z0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Y0)return i.BYTE;if(n===J0)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Bc)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===Q0)return i.ALPHA;if(n===eh)return i.RGB;if(n===Xn)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===Vc)return i.RED;if(n===Hc)return i.RED_INTEGER;if(n===Si)return i.RG;if(n===Wc)return i.RG_INTEGER;if(n===qc)return i.RGBA_INTEGER;if(n===Ka||n===Ya||n===Ja||n===Za)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xc||n===jc||n===Kc||n===Yc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jc||n===Zc||n===$c||n===Qc||n===el||n===$a||n===tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jc||n===Zc)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$c)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qc)return r.COMPRESSED_R11_EAC;if(n===el)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$a)return r.COMPRESSED_RG11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gl||n===bl||n===_l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gl)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===vl||n===Qa||n===yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new un({vertexShader:O_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends ii{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,b=null,x=typeof XRWebGLBinding<"u",m=new Rh,p={},_=t.getContextAttributes(),A=null,M=null,T=[],v=[],g=new Ue,w=null,D=null,R=new Ht;R.viewport=new at;let C=new Ht;C.viewport=new at;let F=[R,C],P=new Dc,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ue=T[G];return ue===void 0&&(ue=new Cr,T[G]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(G){let ue=T[G];return ue===void 0&&(ue=new Cr,T[G]=ue),ue.getGripSpace()},this.getHand=function(G){let ue=T[G];return ue===void 0&&(ue=new Cr,T[G]=ue),ue.getHandSpace()};function I(G){let ue=v.indexOf(G.inputSource);if(ue===-1)return;let me=T[ue];me!==void 0&&(me.update(G.inputSource,G.frame,l||a),me.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let G=0;G<T.length;G++){let ue=v[G];ue!==null&&(v[G]=null,T[G].disconnect(ue))}B=null,z=null,m.reset();for(let G in p)delete p[G];if(e.setRenderTarget(A),f=null,u=null,d=null,s=null,M=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),D!==null){let G=D.camera;G.fov=D.fov,G.zoom=D.zoom,G.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Re=null,de=null;_.depth&&(de=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=_.stencil?Mi:mi,Re=_.stencil?Ys:oi);let te={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(te),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Dn(u.textureWidth,u.textureHeight,{format:Xn,type:En,depthTexture:new Hi(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Dn(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(G){for(let ue=0;ue<G.removed.length;ue++){let me=G.removed[ue],Re=v.indexOf(me);Re>=0&&(v[Re]=null,T[Re].disconnect(me))}for(let ue=0;ue<G.added.length;ue++){let me=G.added[ue],Re=v.indexOf(me);if(Re===-1){for(let te=0;te<T.length;te++)if(te>=v.length){v.push(me),Re=te;break}else if(v[te]===null){v[te]=me,Re=te;break}if(Re===-1)break}let de=T[Re];de&&de.connect(me)}}function H(G,ue){ue===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ue.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ue=G.near,me=G.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(me=m.depthFar)),P.near=C.near=R.near=ue,P.far=C.far=R.far=me,(B!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,z=P.far),P.layers.mask=G.layers.mask|6,R.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Re=G.parent,de=P.cameras;H(P,Re);for(let te=0;te<de.length;te++)H(de[te],Re);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&G.isPerspectiveCamera&&(D={camera:G,fov:G.fov,zoom:G.zoom}),j(G,P,Re)};function j(G,ue,me){me===null?G.matrix.copy(ue.matrixWorld):(G.matrix.copy(me.matrixWorld),G.matrix.invert(),G.matrix.multiply(ue.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ue.projectionMatrix),G.projectionMatrixInverse.copy(ue.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Os*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(G){c=G,u!==null&&(u.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(G){return p[G]};let ie=null;function oe(G,ue){if(h=ue.getViewerPose(l||a),b=ue,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Re=!1;me.length!==P.cameras.length&&(P.cameras.length=0,Re=!0);for(let K=0;K<me.length;K++){let xe=me[K],ne=null;if(f!==null)ne=f.getViewport(xe);else{let be=d.getViewSubImage(u,xe);ne=be.viewport,K===0&&(e.setRenderTargetTextures(M,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(M))}let ae=F[K];ae===void 0&&(ae=new Ht,ae.layers.enable(K),ae.viewport=new at,F[K]=ae),ae.matrix.fromArray(xe.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(xe.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ne.x,ne.y,ne.width,ne.height),K===0&&(P.matrix.copy(ae.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Re===!0&&P.cameras.push(ae)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let K=d.getDepthInformation(me[0]);K&&K.isValid&&K.texture&&m.init(K,s.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let K=0;K<me.length;K++){let xe=me[K].camera;if(xe){let ne=p[xe];ne||(ne=new Na,p[xe]=ne);let ae=d.getCameraImage(xe);ne.sourceTexture=ae}}}}for(let me=0;me<T.length;me++){let Re=v[me],de=T[me];Re!==null&&de!==void 0&&de.update(Re,ue,l||a)}ie&&ie(G,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),b=null}let Ee=new jf;Ee.setAnimationLoop(oe),this.setAnimationLoop=function(G){ie=G},this.dispose=function(){}}},B_=new Ye,i1=new Ke;i1.set(-1,0,0,0,1,0,0,0,1);function z_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,hh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,A,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),b(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,A):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),A=_.envMap,M=_.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(B_.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(i1),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G_(i,e,t,n){let s={},r={};function a(_,A){let M=A.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,A){let M=s[_.id];M===void 0&&(b(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",m));let T=A.program;n.updateUBOMapping(_,T);let v=e.render.frame;r[_.id]!==v&&(l(_),r[_.id]=v)}function c(_){let A=i.createBuffer(),M=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(_){let A=s[_.id],M=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let v=0,g=M.length;v<g;v++){let w=M[v];if(Array.isArray(w))for(let D=0,R=w.length;D<R;D++)h(w[D],v,D,T);else h(w,v,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,A,M,T){if(u(_,A,M,T)===!0){let v=_.__offset,g=_.value;if(Array.isArray(g)){let w=0;for(let D=0;D<g.length;D++){let R=g[D],C=x(R,!0);d(R,_.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}function d(_,A,M){typeof _=="number"||typeof _=="boolean"?A[M]=_:_.isMatrix3?(A[M]=_.elements[0],A[M+1]=_.elements[1],A[M+2]=_.elements[2],A[M+3]=0,A[M+4]=_.elements[3],A[M+5]=_.elements[4],A[M+6]=_.elements[5],A[M+7]=0,A[M+8]=_.elements[6],A[M+9]=_.elements[7],A[M+10]=_.elements[8],A[M+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-M),M):_.toArray(A,M)}function u(_,A,M,T){let v=_.value,g=A+"_"+M;if(Array.isArray(v)){T[g]===void 0&&(T[g]=[]);let w=T[g],D=!1;for(let R=0;R<v.length;R++)f(v[R],w,R)===!0&&(D=!0);return D}return f(v,T,g)}function f(_,A,M){if(A[M]===void 0)return typeof _=="number"||typeof _=="boolean"?A[M]=_:ArrayBuffer.isView(_)?A[M]=_.slice():A[M]=_.clone(),!0;{let T=A[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return A[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function b(_){let A=_.uniforms,M=0,T=16;for(let g=0,w=A.length;g<w;g++){let D=Array.isArray(A[g])?A[g]:[A[g]];for(let R=0,C=D.length;R<C;R++){let F=D[R],P=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(A[g])||Array.isArray(F.value),z=M;for(let N=0,V=P.length;N<V;N++){let H=P[N],j=x(H,B),ie=M%T,oe=ie%j.boundary,Ee=ie+oe;M+=oe,Ee!==0&&T-Ee<j.storage&&(M+=T-Ee),N===0&&(z=M),M+=j.storage}let I=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new I((M-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let v=M%T;return v>0&&(M+=T-v),_.__size=M,_.__cache={},this}function x(_,A){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let A=_.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var V_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function H_(){return Ti===null&&(Ti=new bi(V_,16,16,Si,ci),Ti.name="DFG_LUT",Ti.minFilter=At,Ti.magFilter=At,Ti.wrapS=zn,Ti.wrapT=zn,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var Cl=class{constructor(e={}){let{canvas:t=bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=En}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=a;let x=f,m=new Set([qc,Wc,Hc]),p=new Set([En,oi,Gr,Ys,zc,Gc]),_=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,g=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,F=null,P=null,B=null,z=null;this._outputColorSpace=Lt;let I=0,N=0,V=null,H=-1,j=null,ie=new at,oe=new at,Ee=null,G=new ve(0),ue=0,me=t.width,Re=t.height,de=1,te=null,Z=null,K=new at(0,0,me,Re),xe=new at(0,0,me,Re),ne=!1,ae=new hs,be=new yc,Pe=!1,Le=!1,Ze=new Ye,It=new O,ot=new at,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function kt(){return V===null?de:1}let k=n;function qt(S,U){return t.getContext(S,U)}let lt,Mt,_e,Ut,Ve,We,E,y,W,ce,ee,re,fe,Y,$,ge,Ie,L,Q,le,pe,Se,we;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Te,!1),k===null){let U="webgl2";if(k=qt(U,S),k===null)throw qt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(S){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),qe("WebGLRenderer: "+S.message),S}function Xe(){lt=new eb(k),lt.init(),pe=new U_(k,lt),Mt=new Hg(k,lt,e,pe),_e=new N_(k,lt),Mt.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),P=k.createFramebuffer(),B=k.createFramebuffer(),z=k.createFramebuffer(),Ut=new ib(k),Ve=new v_,We=new F_(k,lt,_e,Ve,Mt,pe,Ut),E=new Qg(R),y=new nm(k),Se=new Gg(k,y),W=new tb(k,y,Ut,Se),ce=new rb(k,W,y,Se,Ut),L=new sb(k,Mt,We),$=new Wg(Ve),ee=new x_(R,E,lt,Mt,Se,$),re=new z_(R,Ve),fe=new M_,Y=new R_(lt),Ie=new zg(R,E,_e,ce,b,c),ge=new D_(R,ce,Mt),we=new G_(k,Ut,Mt,_e),Q=new Vg(k,lt,Ut),le=new nb(k,lt,Ut),Ut.programs=ee.programs,R.capabilities=Mt,R.extensions=lt,R.properties=Ve,R.renderLists=fe,R.shadowMap=ge,R.state=_e,R.info=Ut}x!==En&&(D=new ob(x,t.width,t.height,o,s,r));let he=new Ch(R,k);this.xr=he,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let S=lt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=lt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(S){S===void 0||S===de||(de=S,this.setSize(me,Re,!1))},this.getSize=function(S){return S.set(me,Re)},this.setSize=function(S,U,J=!0){if(he.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}me=S,Re=U,t.width=Math.floor(S*de),t.height=Math.floor(U*de),J===!0&&(t.style.width=S+"px",t.style.height=U+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(me*de,Re*de).floor()},this.setDrawingBufferSize=function(S,U,J){me=S,Re=U,de=J,t.width=Math.floor(S*J),t.height=Math.floor(U*J),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(x===En){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ie)},this.getViewport=function(S){return S.copy(K)},this.setViewport=function(S,U,J,q){S.isVector4?K.set(S.x,S.y,S.z,S.w):K.set(S,U,J,q),_e.viewport(ie.copy(K).multiplyScalar(kt()).round())},this.getScissor=function(S){return S.copy(xe)},this.setScissor=function(S,U,J,q){S.isVector4?xe.set(S.x,S.y,S.z,S.w):xe.set(S,U,J,q),_e.scissor(oe.copy(xe).multiplyScalar(kt()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(S){_e.setScissorTest(ne=S)},this.setOpaqueSort=function(S){te=S},this.setTransparentSort=function(S){Z=S},this.getClearColor=function(S){return S.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,J=!0){let q=0;if(S){let X=!1;if(V!==null){let ye=V.texture.format;X=m.has(ye)}if(X){let ye=V.texture.type,De=p.has(ye),Me=Ie.getClearColor(),Ce=Ie.getClearAlpha(),Ge=Me.r,je=Me.g,rt=Me.b;De?(_[0]=Ge,_[1]=je,_[2]=rt,_[3]=Ce,k.clearBufferuiv(k.COLOR,0,_)):(A[0]=Ge,A[1]=je,A[2]=rt,A[3]=Ce,k.clearBufferiv(k.COLOR,0,A))}else q|=k.COLOR_BUFFER_BIT}U&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),D!==null&&D.dispose(),Ie.dispose(),fe.dispose(),Y.dispose(),We.dispose(),Ve.dispose(),E.dispose(),ce.dispose(),W.dispose(),Se.dispose(),we.dispose(),ee.dispose(),he.dispose(),he.removeEventListener("sessionstart",Nu),he.removeEventListener("sessionend",Fu),Ts.stop()};function $e(S){S.preventDefault(),Sa("WebGLRenderer: Context Lost."),C=!0}function Be(){Sa("WebGLRenderer: Context Restored."),C=!1;let S=Ut.autoReset,U=ge.enabled,J=ge.autoUpdate,q=ge.needsUpdate,X=ge.type;Xe(),Ut.autoReset=S,ge.enabled=U,ge.autoUpdate=J,ge.needsUpdate=q,ge.type=X}function Te(S){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Qe(S){let U=S.target;U.removeEventListener("dispose",Qe),Xt(U)}function Xt(S){Jn(S),Ve.remove(S)}function Jn(S){let U=Ve.get(S).programs;U!==void 0&&(U.forEach(function(J){ee.releaseProgram(J)}),(S.isShaderMaterial||S.isNodeMaterial)&&ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,J,q,X,ye){U===null&&(U=pt);let De=X.isMesh&&X.matrixWorld.determinantAffine()<0,Me=K1(S,U,J,q,X);_e.setMaterial(q,De);let Ce=J.index,Ge=1;if(q.wireframe===!0){if(Ce=W.getWireframeAttribute(J),Ce===void 0)return;Ge=2}let je=J.drawRange,rt=J.attributes.position,Oe=je.start*Ge,st=(je.start+je.count)*Ge;ye!==null&&(Oe=Math.max(Oe,ye.start*Ge),st=Math.min(st,(ye.start+ye.count)*Ge)),Ce!==null?(Oe=Math.max(Oe,0),st=Math.min(st,Ce.count)):rt!=null&&(Oe=Math.max(Oe,0),st=Math.min(st,rt.count));let Bt=st-Oe;if(Bt<0||Bt===1/0)return;Se.setup(X,q,Me,J,Ce);let St,yt=Q;if(Ce!==null&&(St=y.get(Ce),yt=le,yt.setIndex(St)),X.isMesh)q.wireframe===!0?(_e.setLineWidth(q.wireframeLinewidth*kt()),yt.setMode(k.LINES)):yt.setMode(k.TRIANGLES);else if(X.isLine){let on=q.linewidth;on===void 0&&(on=1),_e.setLineWidth(on*kt()),X.isLineSegments?yt.setMode(k.LINES):X.isLineLoop?yt.setMode(k.LINE_LOOP):yt.setMode(k.LINE_STRIP)}else X.isPoints?yt.setMode(k.POINTS):X.isSprite&&yt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))yt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let on=X._multiDrawStarts,Ne=X._multiDrawCounts,pn=X._multiDrawCount,mt=Ce?y.get(Ce).bytesPerElement:1,As=Ve.get(q).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)As.setValue(k,"_gl_DrawID",cn),yt.render(on[cn]/mt,Ne[cn])}else if(X.isInstancedMesh)yt.renderInstances(Oe,Bt,X.count);else if(J.isInstancedBufferGeometry){let on=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ne=Math.min(J.instanceCount,on);yt.renderInstances(Oe,Bt,Ne)}else yt.render(Oe,Bt)};function Du(S,U,J,q){F!==null&&S.isNodeMaterial&&F.setObject(q,S),Pe===!0&&$.setState(S,J,!1),S.transparent===!0&&S.side===xn&&S.forceSinglePass===!1?(S.side=zt,S.needsUpdate=!0,ra(S,U,q),S.side=vi,S.needsUpdate=!0,ra(S,U,q),S.side=xn):ra(S,U,q)}this.compile=function(S,U,J=null){J===null&&(J=S),F!==null&&F.renderStart(S,U,J),v=Y.get(J),v.init(U),w.push(v),J.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),S!==J&&S.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights(),F!==null&&F.updateLights(v.state.lightsArray),Le=this.localClippingEnabled,Pe=$.init(this.clippingPlanes,Le),Pe===!0&&$.setGlobalState(this.clippingPlanes,U),F!==null&&ge.render(v.state.shadowsArray,J,U);let q=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ye=X.material;if(ye)if(Array.isArray(ye))for(let De=0;De<ye.length;De++){let Me=ye[De];Du(Me,J,U,X),q.add(Me)}else Du(ye,J,U,X),q.add(ye)}),v=w.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(S,U,J=null){let q=this.compile(S,U,J);return new Promise(X=>{function ye(){if(q.forEach(function(De){let Ce=Ve.get(De).currentProgram;(Ce===void 0||Ce.isReady())&&q.delete(De)}),q.size===0){X(S);return}setTimeout(ye,10)}lt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Ql=null;function X1(S){Ql&&Ql(S)}function Nu(){Ts.stop()}function Fu(){Ts.start()}let Ts=new jf;Ts.setAnimationLoop(X1),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(S){Ql=S,he.setAnimationLoop(S),S===null?Ts.stop():Ts.start()},he.addEventListener("sessionstart",Nu),he.addEventListener("sessionend",Fu),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;F!==null&&F.renderStart(S,U);let J=he.enabled===!0&&he.isPresenting===!0,q=D!==null&&(V===null||J)&&D.begin(R,V);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(U),U=he.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,U,V),v=Y.get(S,w.length),v.init(U),v.state.textureUnits=We.getTextureUnits(),w.push(v),Ze.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?be.setFromArrayCamera(U):ae.setFromProjectionMatrix(Ze,Gn,U.reversedDepth),Le=this.localClippingEnabled,Pe=$.init(this.clippingPlanes,Le),T=fe.get(S,g.length),T.init(),g.push(T),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let De=R.xr.getDepthSensingMesh();De!==null&&e0(De,U,-1/0,R.sortObjects)}e0(S,U,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(v.state.lightsArray),R.sortObjects===!0&&T.sort(te,Z),Ft=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ft&&Ie.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&$.beginShadows();let X=v.state.shadowsArray;if(ge.render(X,S,U),Pe===!0&&$.endShadows(),(q&&D.hasRenderPass())===!1){let De=T.opaque,Me=T.transmissive;if(v.setupLights(),U.isArrayCamera){let Ce=U.cameras;if(Me.length>0)for(let Ge=0,je=Ce.length;Ge<je;Ge++){let rt=Ce[Ge];Ou(De,Me,S,rt)}Ft&&Ie.render(S);for(let Ge=0,je=Ce.length;Ge<je;Ge++){let rt=Ce[Ge];Uu(T,S,rt,rt.viewport)}}else Me.length>0&&Ou(De,Me,S,U),Ft&&Ie.render(S),Uu(T,S,U)}V!==null&&N===0&&(We.updateMultisampleRenderTarget(V),We.updateRenderTargetMipmap(V)),q&&D.end(R),S.isScene===!0&&S.onAfterRender(R,S,U),Se.resetDefaultState(),H=-1,j=null,w.pop(),w.length>0?(v=w[w.length-1],We.setTextureUnits(v.state.textureUnits),Pe===!0&&$.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,F!==null&&F.renderEnd()};function e0(S,U,J,q){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)J=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)v.pushLight(S),S.castShadow&&v.pushShadow(S);else if(S.isSprite){let De=U.isArrayCamera?be:ae;if(!S.frustumCulled||S.intersectsFrustum(De)){q&&ot.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ze);let Me=ce.update(S),Ce=S.material;Ce.visible&&T.push(S,Me,Ce,J,ot.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let De=U.isArrayCamera?be:ae;if(!S.frustumCulled||S.intersectsFrustum(De)){let Me=ce.update(S),Ce=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ot.copy(S.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ot.copy(Me.boundingSphere.center)),ot.applyMatrix4(S.matrixWorld).applyMatrix4(Ze)),Array.isArray(Ce)){let Ge=Me.groups;for(let je=0,rt=Ge.length;je<rt;je++){let Oe=Ge[je],st=Ce[Oe.materialIndex];st&&st.visible&&T.push(S,Me,st,J,ot.z,Oe,U)}}else Ce.visible&&T.push(S,Me,Ce,J,ot.z,null,U)}}}let ye=S.children;for(let De=0,Me=ye.length;De<Me;De++)e0(ye[De],U,J,q)}function Uu(S,U,J,q){let{opaque:X,transmissive:ye,transparent:De}=S;v.setupLightsView(J),Pe===!0&&$.setGlobalState(R.clippingPlanes,J),q&&_e.viewport(ie.copy(q)),X.length>0&&Co(X,U,J),ye.length>0&&Co(ye,U,J),De.length>0&&Co(De,U,J),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Ou(S,U,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[q.id]===void 0){let Oe=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[q.id]=new Dn(1,1,{generateMipmaps:!0,type:Oe?ci:En,minFilter:An,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let ye=v.state.transmissionRenderTarget[q.id],De=q.viewport||ie;ye.setSize(De.z*R.transmissionResolutionScale,De.w*R.transmissionResolutionScale);let Me=R.getRenderTarget(),Ce=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(G),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),Ft&&Ie.render(J);let je=R.toneMapping;R.toneMapping=yi;let rt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),v.setupLightsView(q),Pe===!0&&$.setGlobalState(R.clippingPlanes,q),Co(S,J,q),We.updateMultisampleRenderTarget(ye),We.updateRenderTargetMipmap(ye),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let st=0,Bt=U.length;st<Bt;st++){let St=U[st],{object:yt,geometry:on,material:Ne,group:pn}=St;if(Ne.side===xn&&yt.layers.test(q.layers)){let mt=Ne.side;Ne.side=zt,Ne.needsUpdate=!0,ku(yt,J,q,on,Ne,pn),Ne.side=mt,Ne.needsUpdate=!0,Oe=!0}}Oe===!0&&(We.updateMultisampleRenderTarget(ye),We.updateRenderTargetMipmap(ye))}R.setRenderTarget(Me,Ce,Ge),R.setClearColor(G,ue),rt!==void 0&&(q.viewport=rt),R.toneMapping=je}function Co(S,U,J){let q=U.isScene===!0?U.overrideMaterial:null;for(let X=0,ye=S.length;X<ye;X++){let De=S[X],{object:Me,geometry:Ce,group:Ge}=De,je=De.material;je.allowOverride===!0&&q!==null&&(je=q),Me.layers.test(J.layers)&&ku(Me,U,J,Ce,je,Ge)}}function ku(S,U,J,q,X,ye){F!==null&&X.isNodeMaterial&&F.setObject(S,X),S.onBeforeRender(R,U,J,q,X,ye),S.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(R,U,J,q,S,ye),X.transparent===!0&&X.side===xn&&X.forceSinglePass===!1?(X.side=zt,X.needsUpdate=!0,R.renderBufferDirect(J,U,q,X,S,ye),X.side=vi,X.needsUpdate=!0,R.renderBufferDirect(J,U,q,X,S,ye),X.side=xn):R.renderBufferDirect(J,U,q,X,S,ye),S.onAfterRender(R,U,J,q,X,ye)}function Bu(S){let U=0;for(let J of S)J.texture!==null&&U++;return U}function ra(S,U,J){U.isScene!==!0&&(U=pt);let q=Ve.get(S),X=v.state.lights,ye=v.state.shadowsArray,De=X.state.version,Me=ee.getParameters(S,X.state,ye,U,J,v.state.lightProbeGridArray),Ce=ee.getProgramCacheKey(Me),Ge=q.programs;q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let je=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;q.envMap=E.get(S.envMap||q.environment,je),q.envMapRotation=q.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ge===void 0&&(S.addEventListener("dispose",Qe),Ge=new Map,q.programs=Ge,q.programVariants=new Map);let rt=Ge.get(Ce);if(rt!==void 0){if(q.currentProgram===rt&&q.lightsStateVersion===De)return Gu(S,Me),rt}else Me.uniforms=ee.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,J,Me),S.onBeforeCompile(Me,R),rt=ee.acquireProgram(Me,Ce),Ge.set(Ce,rt),q.uniforms=Me.uniforms;let Oe=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Oe.clippingPlanes=$.uniform),Gu(S,Me),q.needsLights=J1(S),q.lightsStateVersion=De,q.needsLights&&(Oe.ambientLightColor.value=X.state.ambient,Oe.sunLights.value=X.state.sun,Oe.sunLightShadows.value=X.state.sunShadow,Oe.directionalLights.value=X.state.directional,Oe.directionalLightShadows.value=X.state.directionalShadow,Oe.spotLights.value=X.state.spot,Oe.spotLightShadows.value=X.state.spotShadow,Oe.rectAreaLights.value=X.state.rectArea,Oe.ltc_1.value=X.state.rectAreaLTC1,Oe.ltc_2.value=X.state.rectAreaLTC2,Oe.pointLights.value=X.state.point,Oe.pointLightShadows.value=X.state.pointShadow,Oe.hemisphereLights.value=X.state.hemi,Oe.sunShadowMatrix.value=X.state.sunShadowMatrix,Oe.sunShadowCascade.value=X.state.sunShadowCascade,Oe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Oe.spotLightMatrix.value=X.state.spotLightMatrix,Oe.spotLightMap.value=X.state.spotLightMap,Oe.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=Bu(v.state.lightProbeGridArray),q.currentProgram=rt,q.uniformsList=null,rt}function j1(S,U,J,q,X){let ye=Ve.get(S),De=ye.currentProgram.id+","+q+","+X,Me=ye.programVariants.get(De);return Me===void 0?(Me=ra(S,U,J),ye.programVariants.set(De,Me)):(ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=q,ye.toneMapping=X),Me}function zu(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Hr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Gu(S,U){let J=Ve.get(S);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function K1(S,U,J,q,X){U.isScene!==!0&&(U=pt),We.resetTextureUnits();let ye=U.fog,De=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,Me=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:tt.workingColorSpace,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ge=E.get(q.envMap||De,Ce),je=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,rt=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Oe=!!J.morphAttributes.position,st=!!J.morphAttributes.normal,Bt=!!J.morphAttributes.color,St=yi;q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(St=R.toneMapping);let yt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,on=yt!==void 0?yt.length:0,Ne=Ve.get(q),pn=v.state.lights;if(Pe===!0&&(Le===!0||S!==j)){let Tt=S===j&&q.id===H;$.setState(q,S,Tt)}let mt=!1,As=!1;q.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==pn.state.version||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==Ge||q.fog===!0&&Ne.fog!==ye||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==$.numPlanes||Ne.numIntersection!==$.numIntersection)||Ne.vertexAlphas!==je||Ne.vertexTangents!==rt||Ne.morphTargets!==Oe||Ne.morphNormals!==st||Ne.morphColors!==Bt||Ne.morphTargetsCount!==on||Ne.numLightProbeGrids!==Bu(v.state.lightProbeGridArray)?mt=!0:(Ne.outputColorSpace!==Me||Ne.toneMapping!==St)&&(As=!0):(mt=!0,Ne.__version=q.version);let cn=Ne.currentProgram;(mt===!0||As===!0)&&(cn=As===!0?j1(q,U,X,Me,St):ra(q,U,X),F&&q.isNodeMaterial&&F.onUpdateProgram(q,cn,Ne));let Po=!1,is=!1,Es=!1,dt=cn.getUniforms(),en=Ne.uniforms;if(_e.useProgram(cn.program)&&(Po=!0,is=!0,Es=!0),q.id!==H&&(H=q.id,is=!0),Po||j!==S){_e.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),dt.setValue(k,"projectionMatrix",S.projectionMatrix),dt.setValue(k,"viewMatrix",S.matrixWorldInverse);let Yt=dt.map.cameraPosition;Yt!==void 0&&Yt.setValue(k,It.setFromMatrixPosition(S.matrixWorld)),Mt.logarithmicDepthBuffer&&dt.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&dt.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,is=!0,Es=!0)}if(Ne.needsLights&&(pn.state.sunShadowMap.length>0&&dt.setValue(k,"sunShadowMap",pn.state.sunShadowMap,We),pn.state.directionalShadowMap.length>0&&dt.setValue(k,"directionalShadowMap",pn.state.directionalShadowMap,We),pn.state.spotShadowMap.length>0&&dt.setValue(k,"spotShadowMap",pn.state.spotShadowMap,We),pn.state.pointShadowMap.length>0&&dt.setValue(k,"pointShadowMap",pn.state.pointShadowMap,We)),X.isSkinnedMesh){dt.setOptional(k,X,"bindMatrix"),dt.setOptional(k,X,"bindMatrixInverse");let Tt=X.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),dt.setValue(k,"boneTexture",Tt.boneTexture,We))}X.isBatchedMesh&&(dt.setOptional(k,X,"batchingTexture"),dt.setValue(k,"batchingTexture",X._matricesTexture,We),dt.setOptional(k,X,"batchingIdTexture"),dt.setValue(k,"batchingIdTexture",X._indirectTexture,We),dt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&dt.setValue(k,"batchingColorTexture",X._colorsTexture,We));let Zn=J.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&L.update(X,J,cn),(is||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,dt.setValue(k,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(en.envMapIntensity.value=U.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=H_()),is){if(dt.setValue(k,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&Y1(en,Es),ye&&q.fog===!0&&re.refreshFogUniforms(en,ye),re.refreshMaterialUniforms(en,q,de,Re,v.state.transmissionRenderTarget[S.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Tt=M,Yt=0;for(let ui of v.state.lightProbeGridArray)ui.texture!==null&&(Tt.textures[Yt]=ui.texture,Tt.min[Yt]=ui.boundingBox.min,Tt.max[Yt]=ui.boundingBox.max,Tt.resolution[Yt]=ui.resolution,Tt.intensity[Yt]=ui.intensity,Yt++);for(let ui in Tt)Tt[ui].length=Yt;en.probesSH.value=Tt.textures,en.probesMin.value=Tt.min,en.probesMax.value=Tt.max,en.probesResolution.value=Tt.resolution,en.probesIntensity.value=Tt.intensity}Hr.upload(k,zu(Ne),en,We)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Hr.upload(k,zu(Ne),en,We),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&dt.setValue(k,"center",X.center),dt.setValue(k,"modelViewMatrix",X.modelViewMatrix),dt.setValue(k,"normalMatrix",X.normalMatrix),dt.setValue(k,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let Tt=q.uniformsGroups;for(let Yt=0,ui=Tt.length;Yt<ui;Yt++){let Hu=Tt[Yt];we.update(Hu,cn),we.bind(Hu,cn)}}return cn}function Y1(S,U){S.ambientLightColor.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function J1(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(S,U,J){let q=Ve.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ve.get(S.texture).__webglTexture=U,Ve.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let J=Ve.get(S);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,J=0){V=S,I=U,N=J;let q=null,X=!1,ye=!1;if(S){let Me=Ve.get(S);if(Me.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(k.FRAMEBUFFER,Me.__webglFramebuffer),ie.copy(S.viewport),oe.copy(S.scissor),Ee=S.scissorTest,_e.viewport(ie),_e.scissor(oe),_e.setScissorTest(Ee),H=-1;return}else if(Me.__webglFramebuffer===void 0)We.setupRenderTarget(S);else if(Me.__hasExternalTextures)We.rebindTextures(S,Ve.get(S.texture).__webglTexture,Ve.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let je=S.depthTexture;if(Me.__boundDepthTexture!==je){if(je!==null&&Ve.has(je)&&(S.width!==je.image.width||S.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(S)}}let Ce=S.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ye=!0);let Ge=Ve.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ge[U])?q=Ge[U][J]:q=Ge[U],X=!0):S.samples>0&&We.useMultisampledRTT(S)===!1?q=Ve.get(S).__webglMultisampledFramebuffer:Array.isArray(Ge)?q=Ge[J]:q=Ge,ie.copy(S.viewport),oe.copy(S.scissor),Ee=S.scissorTest}else ie.copy(K).multiplyScalar(de).round(),oe.copy(xe).multiplyScalar(de).round(),Ee=ne;if(J!==0&&(q=P),_e.bindFramebuffer(k.FRAMEBUFFER,q)&&_e.drawBuffers(S,q),_e.viewport(ie),_e.scissor(oe),_e.setScissorTest(Ee),X){let Me=Ve.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,J)}else if(ye){let Me=U;for(let Ce=0;Ce<S.textures.length;Ce++){let Ge=Ve.get(S.textures[Ce]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ce,Ge.__webglTexture,J,Me)}}else if(S!==null&&J!==0){let Me=Ve.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Me.__webglTexture,J)}H=-1};function Vu(S){let U=Ve.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=Mt.textureFormatReadable(S.format),U.__typeReadable=Mt.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,J,q,X,ye,De,Me=0){if(!(S&&S.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&De!==void 0&&(Ce=Ce[De]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let Ge=_e.getBoundFramebuffer(k.READ_FRAMEBUFFER);_e.bindFramebuffer(k.READ_FRAMEBUFFER,Ce);try{let je=S.textures[Me],rt=je.format,Oe=je.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me);let st=Vu(je);if(st.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-q&&J>=0&&J<=S.height-X&&k.readPixels(U,J,q,X,pe.convert(rt),pe.convert(Oe),ye)}finally{_e.bindFramebuffer(k.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(S,U,J,q,X,ye,De,Me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&De!==void 0&&(Ce=Ce[De]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(U>=0&&U<=S.width-q&&J>=0&&J<=S.height-X){let Ge=_e.getBoundFramebuffer(k.READ_FRAMEBUFFER);_e.bindFramebuffer(k.READ_FRAMEBUFFER,Ce);let je=S.textures[Me],rt=je.format,Oe=je.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me);let st=Vu(je);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Bt),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(U,J,q,X,pe.convert(rt),pe.convert(Oe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(k.READ_FRAMEBUFFER,Ge);let St=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await xf(k,St,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Bt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Bt),k.deleteSync(St),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,J=0){let q=Math.pow(2,-J),X=Math.floor(S.image.width*q),ye=Math.floor(S.image.height*q),De=U!==null?U.x:0,Me=U!==null?U.y:0;We.setTexture2D(S,0),_e.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,De,Me,X,ye),_e.unbindTexture()},this.copyTextureToTexture=function(S,U,J=null,q=null,X=0,ye=0){let De,Me,Ce,Ge,je,rt,Oe,st,Bt,St=S.isCompressedTexture?S.mipmaps[ye]:S.image;if(J!==null)De=J.max.x-J.min.x,Me=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,Ge=J.min.x,je=J.min.y,rt=J.isBox3?J.min.z:0;else{let dt=Math.pow(2,-X);De=Math.floor(S.width*dt),Me=Math.floor(S.height*dt),S.isDataArrayTexture?Ce=St.depth:S.isData3DTexture?Ce=Math.floor(St.depth*dt):Ce=1,Ge=0,je=0,rt=0}q!==null?(Oe=q.x,st=q.y,Bt=q.z):(Oe=0,st=0,Bt=0);let yt=pe.convert(U.format),on=pe.convert(U.type),Ne;U.isData3DTexture?(We.setTexture3D(U,0),Ne=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(We.setTexture2DArray(U,0),Ne=k.TEXTURE_2D_ARRAY):(We.setTexture2D(U,0),Ne=k.TEXTURE_2D),_e.activeTexture(k.TEXTURE0),_e.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),_e.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_e.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let pn=_e.getParameter(k.UNPACK_ROW_LENGTH),mt=_e.getParameter(k.UNPACK_IMAGE_HEIGHT),As=_e.getParameter(k.UNPACK_SKIP_PIXELS),cn=_e.getParameter(k.UNPACK_SKIP_ROWS),Po=_e.getParameter(k.UNPACK_SKIP_IMAGES);_e.pixelStorei(k.UNPACK_ROW_LENGTH,St.width),_e.pixelStorei(k.UNPACK_IMAGE_HEIGHT,St.height),_e.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),_e.pixelStorei(k.UNPACK_SKIP_ROWS,je),_e.pixelStorei(k.UNPACK_SKIP_IMAGES,rt);let is=S.isDataArrayTexture||S.isData3DTexture,Es=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let dt=Ve.get(S),en=Ve.get(U),Zn=Ve.get(dt.__renderTarget),Tt=Ve.get(en.__renderTarget);_e.bindFramebuffer(k.READ_FRAMEBUFFER,Zn.__webglFramebuffer),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Yt=0;Yt<Ce;Yt++)is&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ve.get(S).__webglTexture,X,rt+Yt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ve.get(U).__webglTexture,ye,Bt+Yt)),k.blitFramebuffer(Ge,je,Ge+De,je+Me,Oe,st,Oe+De,st+Me,k.DEPTH_BUFFER_BIT,k.NEAREST);_e.bindFramebuffer(k.READ_FRAMEBUFFER,null),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||Ve.has(S)){let dt=Ve.get(S),en=Ve.get(U);_e.bindFramebuffer(k.READ_FRAMEBUFFER,B),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let Zn=0;Zn<Ce;Zn++)is?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dt.__webglTexture,X,rt+Zn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dt.__webglTexture,X),Es?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,en.__webglTexture,ye,Bt+Zn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,en.__webglTexture,ye),X!==0?k.blitFramebuffer(Ge,je,Ge+De,je+Me,Oe,st,Oe+De,st+Me,k.COLOR_BUFFER_BIT,k.NEAREST):Es?k.copyTexSubImage3D(Ne,ye,Oe,st,Bt+Zn,Ge,je,De,Me):k.copyTexSubImage2D(Ne,ye,Oe,st,Ge,je,De,Me);_e.bindFramebuffer(k.READ_FRAMEBUFFER,null),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Es?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(Ne,ye,Oe,st,Bt,De,Me,Ce,yt,on,St.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Ne,ye,Oe,st,Bt,St.width,St.height,Ce,yt,St.data):k.texSubImage3D(Ne,ye,Oe,st,Bt,De,Me,Ce,yt,on,St):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,Oe,st,De,Me,yt,on,St.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,Oe,st,St.width,St.height,yt,St.data):k.texSubImage2D(k.TEXTURE_2D,ye,Oe,st,De,Me,yt,on,St);_e.pixelStorei(k.UNPACK_ROW_LENGTH,pn),_e.pixelStorei(k.UNPACK_IMAGE_HEIGHT,mt),_e.pixelStorei(k.UNPACK_SKIP_PIXELS,As),_e.pixelStorei(k.UNPACK_SKIP_ROWS,cn),_e.pixelStorei(k.UNPACK_SKIP_IMAGES,Po),ye===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Ne),_e.unbindTexture()},this.initRenderTarget=function(S){Ve.get(S).__webglFramebuffer===void 0&&We.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?We.setTextureCube(S,0):S.isData3DTexture?We.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?We.setTexture2DArray(S,0):We.setTexture2D(S,0),_e.unbindTexture()},this.resetState=function(){I=0,N=0,V=null,_e.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var q_=new Float64Array(1),yM=new Int32Array(q_.buffer);function Ph(i,e){if(e===th)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Vr||e===to){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Vr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Ll(i){let e=new Map,t=new Map,n=i.clone();return s1(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function s1(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)s1(i.children[n],e.children[n],t)}var Dl=class extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Oh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Nl(t,it.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nl(t,it.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Yi.extractUrlBase(e);a=Yi.resolveURL(l,this.path)}else a=Yi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Fr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===l1){try{a[it.KHR_BINARY_GLTF]=new $h(e)}catch(d){s&&s(d);return}r=JSON.parse(a[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ru(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case it.KHR_MATERIALS_UNLIT:a[d]=new Fh;break;case it.KHR_DRACO_MESH_COMPRESSION:a[d]=new Qh(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:a[d]=new eu;break;case it.KHR_MESH_QUANTIZATION:a[d]=new tu;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function X_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ot(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Nh=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ve(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],gn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ai(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Va(h),l.distance=d;break;case"spot":l=new Ga(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ri(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Fh=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,n){let s=[];e.color=new ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],gn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Oh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(r,r)}return Promise.all(s)}},kh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Bh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},zh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Gh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ve(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Lt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Vh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Hh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ve().setRGB(r[0],r[1],r[2],gn),Promise.all(s)}},Wh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},qh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ve().setRGB(r[0],r[1],r[2],gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Lt)),Promise.all(s)}},Xh=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},jh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Kh=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Yh=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Jh=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Nl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,s.mode,s.filter),f})})}else return null}},Zh=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==jn.TRIANGLES&&l.mode!==jn.TRIANGLE_STRIP&&l.mode!==jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(let b of d){let x=new Ye,m=new O,p=new Jt,_=new O(1,1,1),A=new ri(b.geometry,b.material,u);for(let T=0;T<u;T++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,T),c.SCALE&&_.fromBufferAttribute(c.SCALE,T),A.setMatrixAt(T,x.compose(m,p,_));let M=null;for(let T in c)if(T==="_COLOR_0"){let v=c[T];A.instanceColor=new zi(v.array,v.itemSize,v.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(M===null){let g=A.geometry;M=new bt,M.name=g.name;for(let w in g.attributes)M.setAttribute(w,g.attributes[w]);for(let w in g.morphAttributes)M.morphAttributes[w]=g.morphAttributes[w];g.index!==null&&M.setIndex(g.index),M.morphTargetsRelative=g.morphTargetsRelative;for(let w of g.groups)M.addGroup(w.start,w.count,w.materialIndex);g.boundingBox!==null&&(M.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(M.boundingSphere=g.boundingSphere.clone()),M.drawRange.start=g.drawRange.start,M.drawRange.count=g.drawRange.count,M.userData=Object.assign({},g.userData),A.geometry=M}let v=c[T];M.setAttribute(T,new zi(v.array,v.itemSize,v.normalized))}Et.prototype.copy.call(A,b),this.parser.assignFinalMaterial(A),f.push(A)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},l1="glTF",oo=12,r1={JSON:1313821514,BIN:5130562},$h=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,oo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==l1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-oo,r=new DataView(e,oo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===r1.JSON){let l=new Uint8Array(e,oo+a,o);this.content=n.decode(l)}else if(c===r1.BIN){let l=oo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Qh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let d=iu[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=iu[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],f=Xr[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(f){for(let b in f.attributes){let x=f.attributes[b],m=c[b];m!==void 0&&(x.normalized=m)}d(f)},o,l,gn,u)})})}},eu=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},tu=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},Fl=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,d=(n-t)/h,u=d*d,f=u*d,b=e*l,x=b-l,m=-2*f+3*u,p=f-u,_=1-m,A=p-u+d;for(let M=0;M!==o;M++){let T=a[x+M+o],v=a[x+M+c]*h,g=a[b+M+o],w=a[b+M]*h;r[M]=_*T+A*v+m*g+p*w}return r}},j_=new Jt,nu=class extends Fl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return j_.fromArray(r).normalize().toArray(r),r}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},a1={9728:wt,9729:At,9984:zr,9985:kc,9986:ja,9987:An},o1={33071:zn,33648:Sr,10497:Sn},Ih={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},iu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},K_={CUBICSPLINE:void 0,LINEAR:Us,STEP:Fs},Lh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Y_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vi})),i.DefaultMaterial}function Zs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ri(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function J_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(u)}if(s){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Z_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $_(i){let e,t=i.extensions&&i.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Dh(t.attributes):e=i.indices+":"+Dh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Dh(i.targets[n]);return e}function Dh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function su(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Q_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ex=new Ye,ru=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new X_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Ki(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ha(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Zs(r,o,s),Ri(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Yi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ih[s.type],o=Xr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Dt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Ih[s.type],l=Xr[s.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,b=s.normalized===!0,x,m;if(f&&f!==d){let p=Math.floor(u/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,A=t.cache.get(_);A||(x=new l(o,p*f,s.count*f/h),A=new ks(x,f/h),t.cache.add(_,A)),m=new ls(A,c,u%f/h,b)}else o===null?x=new l(s.count*c):x=new l(o,u,s.count*c),m=new Dt(x,c,b);if(s.sparse!==void 0){let p=Ih.SCALAR,_=Xr[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,T=new _(a[1],A,s.sparse.count*p),v=new l(a[2],M,s.sparse.count*c);o!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let g=0,w=T.length;g<w;g++){let D=T[g];if(m.setX(D,v[g*c]),c>=2&&m.setY(D,v[g*c+1]),c>=3&&m.setZ(D,v[g*c+2]),c>=4&&m.setW(D,v[g*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=b}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=a1[u.magFilter]||At,h.minFilter=a1[u.minFilter]||An,h.wrapS=o1[u.wrapS]||Sn,h.wrapT=o1[u.wrapT]||Sn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wt&&h.minFilter!==At,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(f,b){t.parse(u,f,b)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(u){return new Promise(function(f,b){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let p=new Zt(m);p.needsUpdate=!0,f(p)}),t.load(Yi.resolveURL(u,r.path),x,void 0,b)})})}let d=h.then(function(u){return l===!0&&o.revokeObjectURL(c),Ri(u,a),u.userData.mimeType=a.mimeType||Q_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ds,rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new us,rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Rt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[it.KHR_MATERIALS_UNLIT]){let d=s[it.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new ve(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],gn),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Lt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=xn);let h=r.alphaMode||Lh.OPAQUE;if(h===Lh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Lh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Kt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Kt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Kt){let d=r.emissiveFactor;o.emissive=new ve().setRGB(d[0],d[1],d[2],gn)}return r.emissiveTexture!==void 0&&a!==Kt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Ri(d,r),t.associations.set(d,{materials:e}),r.extensions&&Zs(s,d,r),d})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return c1(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=$_(l),d=s[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[it.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=c1(new bt,l,t),l.mode===jn.TRIANGLE_STRIP?u=u.then(f=>Ph(f,to)):l.mode===jn.TRIANGLE_FAN&&(u=u.then(f=>Ph(f,Vr))),s[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Y_(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,b=h.length;f<b;f++){let x=h[f],m=a[f],p,_=l[f];if(m.mode===jn.TRIANGLES||m.mode===jn.TRIANGLE_STRIP||m.mode===jn.TRIANGLE_FAN||m.mode===void 0){let A=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");A&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=A&&M?new Ra(x,_):new He(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===jn.LINES)p=new Pa(x,_);else if(m.mode===jn.LINE_STRIP)p=new Gi(x,_);else if(m.mode===jn.LINE_LOOP)p=new Ia(x,_);else if(m.mode===jn.POINTS)p=new Vi(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Z_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ri(p,r),m.extensions&&Zs(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,b=d.length;f<b;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Zs(s,d[0],r),d[0];let u=new ht;r.extensions&&Zs(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,b=d.length;f<b;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(wl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Hs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ri(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let d=a[l];if(d){o.push(d);let u=new Ye;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ca(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){let f=s.channels[d],b=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[b.input]:b.input,_=s.parameters!==void 0?s.parameters[b.output]:b.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(b),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],b=d[2],x=d[3],m=d[4],p=[];for(let A=0,M=u.length;A<M;A++){let T=u[A],v=f[A],g=b[A],w=x[A],D=m[A];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,v,g,w,D);if(R)for(let C=0;C<R.length;C++)p.push(R[C])}let _=new zs(r,void 0,p);return Ri(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,ex)});for(let f=0,b=d.length;f<b;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,b=d[0];h.pivot=new O().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],b.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Nr:l.length>1?h=new ht:l.length===1?h=l[0]:h=new Et,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=a),Ri(h,r),r.extensions&&Zs(n,h,r),r.matrix!==void 0){let d=new Ye;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ht;n.name&&(r.name=s.createUniqueName(n.name)),Ri(r,n),n.extensions&&Zs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++){let u=c[h];u.parent!==null?r.add(Ll(u)):r.add(u)}let l=h=>{let d=new Map;for(let[u,f]of s.associations)(u instanceof rn||u instanceof Zt)&&d.set(u,f);return h.traverse(u=>{let f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}gs[r.path]===gs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(gs[r.path]){case gs.weights:h=qi;break;case gs.rotation:h=Xi;break;case gs.translation:case gs.scale:h=ps;break;default:n.itemSize===1?h=qi:h=ps;break}let d=s.interpolation!==void 0?K_[s.interpolation]:Us,u=this._getArrayFromAccessor(n);for(let f=0,b=c.length;f<b;f++){let x=new h(c[f]+"."+gs[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=su(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Xi?nu:Fl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tx(i,e,t){let n=e.attributes,s=new Nn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),o.normalized){let h=su(Xr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new O,c=new O;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,b=u.max;if(f!==void 0&&b!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(b[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(b[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(b[2]))),u.normalized){let x=su(Xr[u.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new wn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function c1(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=iu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return tt.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Ri(i,e),tx(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?J_(i,e.targets,t):i})}var d1=new O(-.62,.58,.53).normalize(),Ul=i=>()=>(i=i*16807%2147483647,i/2147483647),au=(i="255,255,255")=>{let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,31);return n.addColorStop(0,`rgba(${i},1)`),n.addColorStop(.45,`rgba(${i},.55)`),n.addColorStop(1,`rgba(${i},0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new Hn(e)},h1=()=>new He(new Wn(180,24,16),new un({side:zt,depthWrite:!1,fog:!1,uniforms:{z:{value:d1}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 z;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 v=normalize(d);float y=clamp(v.y,-.2,1.);vec3 c=mix(vec3(.80,.90,.98),vec3(.33,.60,.90),smoothstep(.0,.42,y));c=mix(c,vec3(.12,.34,.70),smoothstep(.35,1.,y));vec2 q=v.xz/(abs(v.y)+.18)*1.3;float w=n(q*1.4)*.55+n(q*3.1)*.3+n(q*7.)*.15;c=mix(c,vec3(1.),smoothstep(.56,.86,w)*smoothstep(.02,.22,v.y)*.55);float s=max(0.,dot(v,z));c+=vec3(1.,.93,.78)*(pow(s,600.)*1.4+pow(s,24.)*.22);gl_FragColor=vec4(c,1.);}`}));function nx(i){let e=Ul(4711),t=Float32Array.from({length:65536},()=>e()),n=(C,F)=>t[(C&255)<<8|F&255],s=(C,F)=>{let P=Math.floor(C),B=Math.floor(F),z=C-P,I=F-B,N=z*z*z*(z*(z*6-15)+10),V=I*I*I*(I*(I*6-15)+10);return(n(P,B)*(1-N)+n(P+1,B)*N)*(1-V)+(n(P,B+1)*(1-N)+n(P+1,B+1)*N)*V},r=(C,F)=>{let P=1,B=1/26,z=0,I=1,N=0;for(let V=0;V<5;V++){let H=1-Math.abs(s(C*B+V*17.3+40,F*B+V*9.1+40)*2-1);H*=H,z+=H*P*I,N+=P,I=Math.min(1,H*1.6+.15),P*=.5,B*=2.07}return z/N},a=(C,F,P)=>(P=Math.max(0,Math.min(1,(P-C)/(F-C))),P*P*(3-2*P)),o=Math.tan(i),c=(C,F)=>{let P=Math.hypot(C,F),B=a(-20,60,F),z=F<0?-F*o:-Math.min(15,F*o),I=a(44,92,P);return z-2.2+I*(1+B*3)+I*Math.pow(r(C,F),1.25)*(14+B*8)},l=210,h=22,d=[],u=[],f=[];for(let C=0;C<=h;C++){let F=44+62*Math.pow(C/h,.92);f.push(Array.from({length:l+1},(P,B)=>{let z=(B%l+C%2*.5)/l*6.28318,I=Math.sin(z)*F,N=Math.cos(z)*F;return[I,c(I,N),N,F]}))}let b=new ve("#ffffff"),x=new ve("#a9c3e6"),m=new ve("#5c6b88"),p=new ve("#8f9bb2"),_=new ve("#2f5f66"),A=new ve("#c3d9f0"),M=new ve,T=new ve,v=[],g=[],w=new O,D=(C,F,P)=>{for(let Ee=0;Ee<3;Ee++)v[Ee]=F[Ee]-C[Ee],g[Ee]=P[Ee]-C[Ee];w.set(v[1]*g[2]-v[2]*g[1],v[2]*g[0]-v[0]*g[2],v[0]*g[1]-v[1]*g[0]).normalize(),w.y<0&&w.negate();let B=Math.max(0,w.dot(d1)),z=(C[0]+F[0]+P[0])/3,I=(C[2]+F[2]+P[2])/3,N=(C[1]+F[1]+P[1])/3,V=(C[3]+F[3]+P[3])/3,H=N-(I<0?-I*o:-Math.min(15,I*o)),j=a(.02,.62,B);M.copy(x).lerp(b,j);let ie=a(.6,.4,w.y+(s(z*.5+90,I*.5+90)-.5)*.34);T.copy(m).lerp(p,j),M.lerp(T,ie*.86);let oe=a(5.5,2.5,H+(s(z*.35+7,I*.35+7)-.5)*7)*a(.36,.52,s(z*.22+31,I*.22+31)*.6+s(z*.7+3,I*.7+3)*.4);M.lerp(T.copy(_).lerp(A,.1+.2*j),oe*.8),V<64&&M.lerp(T.set("#eaf2ff"),a(64,48,V)*.8*(1-oe)),M.lerp(A,.08+.26*a(55,105,V));for(let Ee of[C,F,P])d.push(Ee[0],Ee[1],Ee[2]),u.push(M.r,M.g,M.b)};for(let C=0;C<h;C++)for(let F=0;F<l;F++){let P=f[C][F],B=f[C][F+1],z=f[C+1][F],I=f[C+1][F+1];C%2?(D(P,B,I),D(P,I,z)):(D(P,B,z),D(B,I,z))}let R=new bt;return R.setAttribute("position",new ut(d,3)),R.setAttribute("color",new ut(u,3)),new He(R,new Kt({vertexColors:!0,fog:!1,side:xn}))}function u1(i){let e=Ul(i),t=[],n=[],s=new ve("#2f6654"),r=new ve("#1f4a43"),a=new ve("#f7fbff"),o=new ve("#5a4030"),c=new ve,l=(d,u)=>{t.push(...d),n.push(u.r,u.g,u.b)};for(let d=0;d<6;d++){let u=d/6*6.283,f=(d+1)/6*6.283,b=[Math.cos(u)*.035,0,Math.sin(u)*.035],x=[Math.cos(f)*.035,0,Math.sin(f)*.035],m=[b[0]*.7,.2,b[2]*.7],p=[x[0]*.7,.2,x[2]*.7];[b,m,x,x,m,p].forEach(_=>l(_,o))}for(let d=0;d<6;d++){let u=.13+d*.135,f=u+.27-d*.012,b=.27*(1-d/6.6),x=16,m=[0,Math.min(1,f),0],p=Array.from({length:x},(_,A)=>{let M=(A+d*.5)/x*6.283,T=A%2?.7:1,v=.92+e()*.16;return[Math.cos(M)*b*T*v,u-(A%2?-.028:.022)*(1+e()*.5),Math.sin(M)*b*T*v]});for(let _=0;_<x;_++){let A=p[_],M=p[(_+1)%x],T=e()<.55,v=C=>[C[0]*.42,C[1]+(m[1]-C[1])*.62,C[2]*.42],g=v(A),w=v(M),D=c.copy(s).lerp(a,T?.72:.1).clone(),R=c.copy(s).lerp(a,T?.95:.32).clone();l(A,D),l(g,R),l(M,D),l(M,D),l(g,R),l(w,R),l(g,R),l(m,d>3?a:R),l(w,R),l([0,u+.05,0],r),l(A,r),l(M,r)}}let h=new bt;return h.setAttribute("position",new ut(t,3)),h.setAttribute("color",new ut(n,3)),h.computeVertexNormals(),h}function f1(i,e,t){let n=new ht,s=new ht;n.rotation.x=t,i.add(n,s),s.add(h1(),nx(t));let r=null,a=new si;a.add(h1());let o=new He(new Wn(100,12,8,0,6.284,1.62,1.5),new Kt({color:"#eaf2fb",side:zt}));a.add(o);try{let te=new Ei(e);r=te.fromScene(a,.02).texture,te.dispose()}catch{}let c=128,l=new Uint8Array(c*c*4),h=Ul(99),d=Array.from({length:4},(te,Z)=>{let K=8<<Z;return[K,Float32Array.from({length:K*K},()=>h())]}),u=(te,Z)=>{let K=0,xe=.5;for(let[ne,ae]of d){let be=te/c*ne,Pe=Z/c*ne,Le=Math.floor(be),Ze=Math.floor(Pe),It=be-Le,ot=Pe-Ze,pt=It*It*(3-2*It),Ft=ot*ot*(3-2*ot),kt=(k,qt)=>ae[(qt%ne+ne)%ne*ne+(k%ne+ne)%ne];K+=xe*((kt(Le,Ze)*(1-pt)+kt(Le+1,Ze)*pt)*(1-Ft)+(kt(Le,Ze+1)*(1-pt)+kt(Le+1,Ze+1)*pt)*Ft),xe*=.5}return K/.9375};for(let te=0;te<c;te++)for(let Z=0;Z<c;Z++){let K=(te*c+Z)*4,xe=u(Z,te);l[K]=127+Math.max(-127,Math.min(127,(u(Z+1,te)-xe)*1400)),l[K+1]=127+Math.max(-127,Math.min(127,(u(Z,te+1)-xe)*1400)),l[K+2]=xe*255,l[K+3]=h()>.985?255:0}let f=new bi(l,c,c);f.wrapS=f.wrapT=Sn,f.magFilter=At,f.minFilter=An,f.generateMipmaps=!0,f.needsUpdate=!0;let b={uOff:{value:0},uR:{value:f}},x=new qn({color:"#eaf2ff"});x.onBeforeCompile=te=>{te.uniforms.uOff=b.uOff,te.uniforms.uR=b.uR,te.vertexShader=`varying vec2 vP;
`+te.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP=vec2(position.x,position.z);`),te.fragmentShader=`varying vec2 vP;uniform float uOff;uniform sampler2D uR;
`+te.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec2 q=vec2(vP.x,vP.y+uOff);vec4 rs=texture2D(uR,q/7.);float baan=smoothstep(3.25,2.95,abs(vP.x)+.3*(rs.b-.5));float rib=vP.x*95.;float aa=1.-smoothstep(.5,2.2,fwidth(rib));float los=rs.b;diffuseColor.rgb*=mix(.95+.08*los,1.-.05*aa*(.5+.5*cos(rib)),baan);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.88,.98),.22*(1.-baan)*(1.-los));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 dn=vec3(sin(rib)*.30*aa*baan,0.,0.)-vec3(rs.r-.5,0.,rs.g-.5)*.9*(1.-baan);normal=normalize(normal+(viewMatrix*vec4(dn,0.)).xyz);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float af=1.-smoothstep(3.,9.,length(vViewPosition));if(af>0.)totalEmissiveRadiance+=vec3(1.)*texture2D(uR,q*.61).a*af*.35;`)};let m=new tn(150,100,1,1);m.rotateX(-Math.PI/2);let p=new He(m,x);p.position.set(0,-.012,8),p.receiveShadow=!0,n.add(p);let _=new Et,A=Ul(77),M=new qn({vertexColors:!0,side:xn,flatShading:!0}),T=[u1(5),u1(91)],v=[[],[]];for(let te=0;te<46;te++){let Z=te>=18,K=te%2?1:-1,xe=K*(Z?9+A()*17:4.7+A()*3.2);v[te%3?0:1].push({x:xe,h:(Z?3.2:2.5)+A()*1.9,z:te<18?te*2.67:A()*48,d:A()*6.28})}let g=v.map((te,Z)=>{let K=new ri(T[Z],M,te.length);return K.frustumCulled=!1,K.castShadow=!1,n.add(K),K}),w=26,D=new ri(new Fn(.026,.026,.98,8),new qn({color:"#2f6fd6"}),w),R=new ri(new Fn(.031,.031,.13,8),new qn({color:"#ee6a1f"}),w);D.frustumCulled=R.frustumCulled=!1,n.add(D,R);let C=new ht,F=new qn({color:"#8592a8"}),P=[0,1,2].map(()=>{let te=new ht,Z=new He(new Fn(.11,.17,6.2,8),F),K=new He(new bn(2.3,.12,.16),F);return Z.position.y=3.1,K.position.y=6.1,te.add(Z,K),C.add(te),te});for(let te of[-1.1,1.1]){let Z=new Gi(new bt().setAttribute("position",new ut([te,6.2,-60,te,6.2,34],3)),new us({color:"#4a5a78"}));C.add(Z)}let B=Array.from({length:10},(te,Z)=>{let K=new ht,xe=new He(new Fn(.018,.018,1.1,5),F),ne=new He(new bn(.95,.06,.34),new Rt({color:"#d8324f",roughness:.5})),ae=new He(new bn(.95,.42,.05),ne.material);return xe.position.y=-.55,ne.position.set(0,-1.12,.05),ae.position.set(0,-.92,-.13),K.add(xe,ne,ae),K.position.set(Z%2?1.1:-1.1,6.2,0),C.add(K),K});C.position.x=12.5,n.add(C);let z=new ht,I=new Rt({color:"#8a5a36",roughness:.9}),N=new Rt({color:"#f7fbff",roughness:.9}),V=new He(new bn(3.2,1.7,2.6),I),H=new Rt({color:"#ffd98a",emissive:"#ffc65a",emissiveIntensity:.7});V.position.y=.85,z.add(V);for(let te of[-1,1]){let Z=new He(new bn(2.25,.2,3.1),N);Z.position.set(te*.92,2.16,0),Z.rotation.z=-te*.62,z.add(Z);let K=new He(new bn(.5,.55,.05),H);K.position.set(te*.75,.95,1.31),z.add(K)}n.add(z);let j=170,ie=new Float32Array(j*3),oe=new Float32Array(j*3),Ee=new Float32Array(j),G=new bt;G.setAttribute("position",new ut(ie,3));let ue=new Vi(G,new ds({map:au(),size:.085,transparent:!0,depthWrite:!1,opacity:.9,color:"#ffffff"}));ue.frustumCulled=!1,n.add(ue);let me=0,Re=48,de=te=>Math.max(1e-4,Math.min(1,(te+25)/4)*Math.min(1,(23.5-te)/4));return{piste:n,ver:s,spiegel:r,licht(){C.visible=z.visible=ue.visible=!1,g.forEach((te,Z)=>{te.count=v[Z].length>>1})},scroll(te,Z){b.uOff.value=(te%700+700)%700;let K=(ne,ae=Re)=>23-((ne+te)%ae+ae)%ae;g.forEach((ne,ae)=>{v[ae].forEach((be,Pe)=>{let Le=K(be.z),Ze=Math.hypot(be.x-Z.position.x,Le-Z.position.z)<4.6||Math.abs(be.x)<8&&Math.sign(be.x)===Math.sign(Z.position.x)&&Math.abs(Z.position.x)>2.2&&Math.abs(Le-Z.position.z*.6)<4.2;_.position.set(be.x,-.05,Le),_.rotation.set(-t,be.d,0,"XYZ"),_.scale.setScalar(Ze?1e-4:be.h*de(Le)),_.updateMatrix(),ne.setMatrixAt(Pe,_.matrix)}),ne.instanceMatrix.needsUpdate=!0});for(let ne=0;ne<w;ne++){let ae=ne%2?3.1:-3.1,be=K((ne>>1)*Re/13),Pe=Math.hypot(ae-Z.position.x,be-Z.position.z)<3.4||Math.abs(Z.position.x)>2.2&&ae*Z.position.x>0&&Math.abs(be-Z.position.z*.5)<3?1e-4:de(be);_.rotation.set(-t,0,0),_.scale.setScalar(Pe),_.position.set(ae,.47*Pe,be),_.updateMatrix(),D.setMatrixAt(ne,_.matrix),_.position.y=1*Pe,_.updateMatrix(),R.setMatrixAt(ne,_.matrix)}D.instanceMatrix.needsUpdate=R.instanceMatrix.needsUpdate=!0,P.forEach((ne,ae)=>{let be=K(ae*22,66)-6;ne.position.set(0,0,be),ne.visible=be<26}),B.forEach((ne,ae)=>{ne.position.z=30-(((ae>>1)*13+(ae%2?1:-1)*te*.45+te)%65+65)%65,ne.rotation.x=-t});let xe=K(20,96);z.position.set(-10.5,0,xe-10),z.rotation.set(-t,.5,0),z.visible=xe>-52},spatten(te,Z,K,xe,ne,ae){let be=G.attributes.position.array;if(te>0){let Pe=Math.min(9,Math.round(K*te*330));for(;Pe-- >0;){let Le=me=(me+1)%j,Ze=Z[Math.random()*Z.length|0],It=(Math.random()-.5)*1.1;be[Le*3]=Ze.x+Math.sin(Ze.r)*It,be[Le*3+1]=.02,be[Le*3+2]=Ze.z+Math.cos(Ze.r)*It,oe[Le*3]=xe*(.6+Math.random()*.9)+(Math.random()-.5)*.6,oe[Le*3+1]=.5+Math.random()*1.5*Math.min(1,K),oe[Le*3+2]=ne*(.6+Math.random()*.9)+(Math.random()-.5)*.6,Ee[Le]=.75}for(let Le=0;Le<j;Le++){if(Ee[Le]<=0){be[Le*3+1]=-9;continue}Ee[Le]-=te,be[Le*3]+=oe[Le*3]*te,be[Le*3+1]+=oe[Le*3+1]*te,be[Le*3+2]+=(oe[Le*3+2]-ae)*te,oe[Le*3+1]-=4.4*te,be[Le*3+1]<0&&(Ee[Le]=0)}G.attributes.position.needsUpdate=!0}},schoon(){Ee.fill(0),G.attributes.position.array.fill(-9),G.attributes.position.needsUpdate=!0}}}var co=()=>new O,p1=new O(0,1,0),lo="#22b573",ho="#e5324b",uo="#ff7a1f",ou="#38a8ff",ix=()=>{let i=document.createElement("canvas");i.width=i.height=96;let e=i.getContext("2d");return e.strokeStyle="#fff",e.lineWidth=9,e.beginPath(),e.arc(48,48,34,0,7),e.stroke(),e.fillStyle="rgba(255,255,255,.35)",e.beginPath(),e.arc(48,48,28,0,7),e.fill(),new Hn(i)};function cu(i,e){let t=new ht;t.visible=!1,i.add(t);let n=(I,N=.95)=>new Kt({color:I,transparent:!0,opacity:N,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}),s=new O(0,Math.cos(e),Math.sin(e)),r=new O(0,-Math.sin(e),Math.cos(e)),a=au(),o=["L","R"].map(()=>{let I=new He(new tn(1,1),new Kt({map:a,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));return I.renderOrder=2,t.add(I),I}),c=new Fn(1,1,1,10),l=new Ua(1,1,18),h=new Wn(1,16,12),d=()=>{let I=new He(c,n(lo));return I.renderOrder=20,t.add(I),I},u={schouders:d(),handen:d(),heupen:d(),skis:d()},f=d(),b=new He(h,n("#ffffff")),x=new He(h,n(lo,.9));b.renderOrder=x.renderOrder=21,t.add(b,x);let m=()=>{let I=new ht,N=n(uo),V=new He(c,N),H=new He(l,N);return V.renderOrder=H.renderOrder=22,I.add(V,H),I.userData={a:V,b:H,m:N,lv:co(),lf:co(),n:0},t.add(I),I},p={borst:m(),reis:m(),kant:m(),hoog:m(),voor:m()},_=ix(),A=Array.from({length:8},()=>{let I=new Ea(new Dr({map:_,color:uo,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}));return I.renderOrder=24,I.visible=!1,t.add(I),I}),M=new Jt,T=co(),v=co(),g=new ve,w=new ve,D=(I,N,V,H,j=0)=>{T.subVectors(V,N);let ie=T.length();if(ie<1e-4){I.visible=!1;return}T.normalize(),v.addVectors(N,V).multiplyScalar(.5),I.position.copy(v),I.quaternion.setFromUnitVectors(p1,T),I.scale.set(H,ie+j*2,H),I.visible=!0},R=(I,N,V,H,j,ie=.02)=>{let{a:oe,b:Ee,m:G}=I.userData;if(H<.06){I.visible=!1;return}I.visible=!0,I.position.copy(N),M.setFromUnitVectors(p1,T.copy(V).normalize()),I.quaternion.copy(M);let ue=Math.min(.15,H*.5);oe.scale.set(ie,H-ue,ie),oe.position.y=(H-ue)/2,Ee.scale.set(ie*2.9,ue,ie*2.9),Ee.position.y=H-ue/2,G.color.set(j)},C={},F=(I,N)=>{let V=C[N]||(C[N]=co());return I.n[N]&&I.n[N].getWorldPosition(V),V},P=null,B=0,z={schuin:0,borst:0,plat:!0};return{g:t,st:z,update(I,N,V,H){if(t.visible=!!(N&&I),!t.visible)return;I.o.updateWorldMatrix(!0,!0);let j=F(I,"armL").clone(),ie=F(I,"armR").clone(),oe=F(I,"handL").clone(),Ee=F(I,"handR").clone(),G=F(I,"dijL").clone(),ue=F(I,"dijR").clone(),me=F(I,"scheenL").clone(),Re=F(I,"scheenR").clone(),de=F(I,"voetL").clone(),te=F(I,"voetR").clone(),Z=F(I,"hoofd").clone(),K=G.clone().add(ue).multiplyScalar(.5),xe=j.clone().add(ie).multiplyScalar(.5),ne=de.clone().add(te).multiplyScalar(.5),ae=me.clone().add(Re).multiplyScalar(.5),[be,Pe,Le]=V||[.5,1,.12],Ze=[be,1-be],It=new Jt,ot=re=>(I.n["voet"+re].getWorldQuaternion(It),new O(0,1,0).applyQuaternion(It).normalize()),pt=ot(be>.5?"L":"R");[de,te].forEach((re,fe)=>{let Y=o[fe],$=N.druk;if(Y.visible=!!$,!$)return;let ge=Ze[fe]*Pe,Ie=ot("LR"[fe]);Y.position.copy(re).addScaledVector(s,-re.clone().sub(ne).dot(s)*0-.078).addScaledVector(Ie,.02+Le*.16);let L=Y.position.y+Y.position.z*Math.tan(e);Y.position.addScaledVector(s,-L*Math.cos(e)+.014);let Q=new O().crossVectors(Ie,s).normalize(),le=new O().crossVectors(s,Q).normalize();Y.matrixAutoUpdate=!0,Y.up.copy(le),Y.lookAt(Y.position.clone().add(s)),Y.rotateZ(0);let pe=.3+ge*.5;Y.scale.set(pe*.95,pe*1.75,1),g.set(ou).lerp(w.set("#ff3d0a"),Math.min(1,Math.max(0,(ge-.25)/.55))),Y.material.color.copy(g),Y.material.opacity=Math.min(1,.45+.75*ge)});let Ft=(re,fe)=>Math.asin(Math.max(-1,Math.min(1,fe.clone().sub(re).normalize().dot(s))))*57.3,kt=Math.abs(de.clone().sub(te).dot(s))>.07;z.rood=[];for(let[re,fe,Y,$]of[["schouders",ie,j,10],["handen",Ee,oe,13],["heupen",ue,G,15],["skis",te,de,14]]){if(!(N.lijnen&&!(re==="skis"&&(kt||N.geenSkis))&&!(re==="handen"&&N.geenHanden))){u[re].visible=!1;continue}let Ie=Ft(fe,Y);D(u[re],fe,Y,.0095,.17),u[re].material.color.set(Math.abs(Ie)<=$?lo:ho),Math.abs(Ie)>$&&z.rood.push(re+Math.round(Ie)),re==="schouders"&&(z.schuin=Ie)}z.plat=Math.abs(Ft(ie,j))<=10;let k=K.clone().multiplyScalar(.56).add(xe.clone().multiplyScalar(.3)).add(ae.clone().multiplyScalar(.14));if(N.balans){let re=new O(0,-1,0),fe=k.y+k.z*Math.tan(e),Y=k.clone().add(re.multiplyScalar(fe));f.material.color.set("#ffffff"),f.material.opacity=.75,D(f,k,Y,.006),b.position.copy(k),b.scale.setScalar(.036),b.visible=x.visible=!0,x.position.copy(Y),x.scale.set(.05,.018,.05),x.material.color.set(Le<-.5?ho:lo)}else f.visible=b.visible=x.visible=!1;let qt=N.pijlen||[],lt=re=>qt.includes(re),Mt=j.clone().sub(ie).normalize(),_e=xe.clone().sub(K).normalize(),Ut=new O().crossVectors(Mt,_e).normalize(),Ve=Ut.clone().addScaledVector(s,-Ut.dot(s)).normalize(),We=Math.acos(Math.max(-1,Math.min(1,Ve.dot(r))))*57.3;if(z.borst=We,lt("borst")&&R(p.borst,xe.clone().addScaledVector(_e,-.12).addScaledVector(Ve,.16),Ve,.52,N.borstVrij&&!N.markFout?ou:We<=(N.borstMax||48)?lo:ho),lt("borst")&&!N.borstVrij&&We>(N.borstMax||48)?z.rood.push("borst"+Math.round(We)):p.borst.visible=!1,lt("reis")){let re=ot("L").add(ot("R")).normalize();R(p.reis,ne.clone().addScaledVector(re,.8).addScaledVector(s,.02),re,.55,"#ffd34d",.022)}else p.reis.visible=!1;let E=new O().crossVectors(s,pt).normalize(),y=K.clone().sub(ne).dot(E);lt("kant")?R(p.kant,K.clone().addScaledVector(E,Math.sign(y)*.17),E.clone().multiplyScalar(Math.sign(y)),Math.min(.5,Math.abs(y)*2.1),uo):p.kant.visible=!1;let W=K.clone().sub(ne).dot(s);P!==null&&Math.abs(W-P)<.2&&Math.abs(W-P)>1e-5&&(B+=((W-P)/Math.max(.004,N.dt||.016)-B)*.25),P=W,lt("hoog")?R(p.hoog,K.clone().addScaledVector(E,-(Math.sign(y)||1)*.34).addScaledVector(s,B>0?-.05:.25),s.clone().multiplyScalar(Math.sign(B)||1),Math.min(.42,.1+Math.abs(B)*.8),ou):p.hoog.visible=!1,lt("voor")?R(p.voor,ae.clone().lerp(ne,.45).addScaledVector(pt,-.02),pt.clone().addScaledVector(s,-.22).normalize(),.34,Le<-.5?ho:uo,.018):p.voor.visible=!1;let ce={knie:[me,Re],scheen:[me.clone().lerp(de,.55),Re.clone().lerp(te,.55)],heup:[K],hand:[oe,Ee],borst:[xe.clone().addScaledVector(_e,-.12).addScaledVector(Ut,.13)],hoofd:[Z.clone().addScaledVector(_e,.16)],voet:[de,te],dalski:[be>.5?de:te],binnen:[be>.5?te:de]},ee=0;for((N.marks||[]).forEach(re=>(ce[re]||[]).forEach(fe=>{if(ee>=A.length)return;let Y=A[ee++];Y.visible=!0,Y.position.copy(fe),Y.material.color.set(N.markFout?ho:uo);let $=.5+.5*Math.sin(H*5);Y.scale.setScalar(.2+.05*$),Y.material.opacity=.72+.28*$}));ee<A.length;ee++)A[ee].visible=!1}}}var m1=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var _=new Uint8Array(p.length),A=0;A<p.length;++A){var M=p.charCodeAt(A);_[A]=M>96?M-97:M>64?M-39:M+4}for(var T=0,A=0;A<p.length;++A)_[T++]=_[A]<60?n[_[A]]:(_[A]-60)*64+_[++A];return _.buffer.slice(0,T)}function c(p,_,A,M,T,v,g){var w=p.exports.sbrk,D=M+3&-4,R=w(D*T),C=w(v.length),F=new Uint8Array(p.exports.memory.buffer);F.set(v,C);var P=_(R,M,T,C,v.length);if(P==0&&g&&g(R,D,T),A.set(F.subarray(R,R+M*T)),w(R-w(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(A){var M=A.data;_.pending-=M.count,_.requests[M.id][M.action](M.value),delete _.requests[M.id]},_}function b(p){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),A=new Blob([_],{type:"text/javascript"}),M=URL.createObjectURL(A),T=d.length;T<p;++T)d[T]=f(M);for(var T=p;T<d.length;++T)d[T].object.postMessage({});d.length=p,URL.revokeObjectURL(M)}function x(p,_,A,M,T){for(var v=d[0],g=1;g<d.length;++g)d[g].pending<v.pending&&(v=d[g]);return new Promise(function(w,D){var R=new Uint8Array(A),C=++u;v.pending+=p,v.requests[C]={resolve:w,reject:D},v.object.postMessage({id:C,count:p,size:_,source:R,mode:M,filter:T},[R.buffer])})}function m(p){var _=p.data;self.ready.then(function(A){if(!_.id)return self.close();try{var M=new Uint8Array(_.count*_.size);c(A,A.exports[_.mode],M,_.count,_.size,_.source,A.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:M},[M.buffer])}catch(T){self.postMessage({id:_.id,count:_.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(p){b(p)},decodeVertexBuffer:function(p,_,A,M,T){c(r,r.exports.meshopt_decodeVertexBuffer,p,_,A,M,r.exports[l[T]])},decodeIndexBuffer:function(p,_,A,M){c(r,r.exports.meshopt_decodeIndexBuffer,p,_,A,M)},decodeIndexSequence:function(p,_,A,M){c(r,r.exports.meshopt_decodeIndexSequence,p,_,A,M)},decodeGltfBuffer:function(p,_,A,M,T,v){c(r,r.exports[h[T]],p,_,A,M,r.exports[l[v]])},decodeGltfBufferAsync:function(p,_,A,M,T){return d.length>0?x(p,_,A,h[M],l[T]):a.then(function(){var v=new Uint8Array(p*_);return c(r,r.exports[h[M]],v,p,_,A,r.exports[l[T]]),v})}}})();var b1=new O(-.62,.55,.56).normalize(),_1=i=>i.setMeshoptDecoder(m1),lu=i=>()=>(i=i*16807%2147483647)/2147483647,Kn=null,sx=()=>{if(Kn)return Kn;let i=32,e=new Uint8Array(i*i*i*2),t=lu(99),n=Float32Array.from({length:i*i*i},t),s=(r,a,o)=>n[(o+i)%i*i*i+(a+i)%i*i+(r+i)%i];for(let r=0;r<i;r++)for(let a=0;a<i;a++)for(let o=0;o<i;o++){let c=(r*i*i+a*i+o)*2;e[c]=s(o,a,r)*255;let l=0;for(let[h,d,u]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])l+=s(o+h,a+d,r+u);e[c+1]=Math.max(0,Math.min(255,((l/6-.5)*2.2+.5)*255))}return Kn=new Rr(e,i,i,i),Kn.format=Si,Kn.wrapS=Kn.wrapT=Kn.wrapR=Sn,Kn.minFilter=Kn.magFilter=At,Kn.unpackAlignment=1,Kn.needsUpdate=!0,Kn},$i=(i=.03)=>({uN:{value:sx()},uLen:{value:i},uHelm:{value:0},uGroot:{value:0},uBoog:{value:0},uNek:{value:0},uTik:{value:new Ue},uLagen:{value:14},cV:{value:new ve},cW:{value:new ve},cD:{value:new ve},cO:{value:new ve}});function Ci(i,e,t){let n=e?new qn({}):new Rt({roughness:.95});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.vertexShader=`attribute vec4 _mix;attribute vec3 _kam;attribute float _dek;attribute float _oor;uniform float uHelm;uniform float uGroot;uniform vec2 uTik;uniform float uLen;uniform float uLagen;varying float vD;varying vec4 vM;varying vec3 vP;varying float vL;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float L_=${e?"(float(gl_InstanceID)+1.)/uLagen":"0."};vL=L_;vM=_mix;vP=position;vD=_dek*uHelm;float oo=abs(_oor);
 transformed+=uGroot*(vec3(_oor*.050,oo*.030,0.)+normal*.016*oo*(1.-oo)*4.);transformed.x+=(_oor>0.?uTik.x:uTik.y)*oo*oo;
 transformed+=(normal*(1.-.30*L_)+_kam*L_*.95)*uLen*_mix.b*L_*(1.-.92*vD)-normal*.006*vD;`),s.fragmentShader=`varying vec4 vM;varying vec3 vP;varying float vL;varying float vD;uniform vec3 cV;uniform vec3 cW;uniform vec3 cD;uniform vec3 cO;uniform float uBoog;uniform float uNek;uniform mediump sampler3D uN;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float st=texture(uN,vP*28.1).r,pl=texture(uN,vP*5.9).r,gr=texture(uN,vP*1.7).g;
 ${e?"if(vD>.5)discard;if(st*.62+pl*.38<.30+.52*vL)discard;":""}
 vec3 bs=cV;if(uBoog>.5){float t=uBoog>1.5?clamp((1.02-vP.y)*.92+vP.x*.12,0.,1.)*5.:clamp(.98-(vP.y-uNek)*2.4+vP.x*.8,0.,1.)*5.;vec3 a=vec3(1.,.09,.07),b=vec3(1.,.33,.04),c=vec3(1.,.66,.08),d=vec3(.10,.56,.16),e=vec3(.06,.32,.95),f=vec3(.32,.12,.88);bs=mix(mix(mix(mix(mix(a,b,clamp(t,0.,1.)),c,clamp(t-1.,0.,1.)),d,clamp(t-2.,0.,1.)),e,clamp(t-3.,0.,1.)),f,clamp(t-4.,0.,1.));}
 vec3 k=bs*(.78+.42*gr);${t?"":"k=mix(k,cW*(.93+.10*gr),smoothstep(.25,.75,vM.r+(pl-.5)*.35));k=mix(k,cO,vM.a*.9);k=mix(k,cD,smoothstep(.15,.85,vM.g+(pl-.5)*.3));"}
 k*=mix(.50,1.12,${e?".35+.65*vL":".25+.35*(1.-vM.b)"});k*=.86+.28*st;diffuseColor.rgb=k;`)},n.customProgramCacheKey=()=>"pels"+(e?1:0)+(t?"h":""),n}var g1=14;function Ol(i,e){let t=new ri(i.geometry,e,g1),n=new Ye;for(let s=0;s<g1;s++)t.setMatrixAt(s,n);return t.position.copy(i.position),t.quaternion.copy(i.quaternion),t.scale.copy(i.scale),t.frustumCulled=!1,t.castShadow=!1,t.receiveShadow=!0,t.name=i.name+"_lagen",i.parent.add(t),t}var bs={rood:["#d9691c","#fbf3e6","#2a1712","#caa07c"],pool:["#eef2f7","#ffffff","#8ea0bb","#c9b4b0"],zilver:["#77869d","#eef0f3","#242833","#b9a5a0"],woestijn:["#d3a268","#fbf1e0","#8d5c36","#d8ab8c"],zwart:["#2b303d","#dfe4ec","#12141b","#8d7072"],goud:["#e0a01e","#fff3cf","#7d5200","#d9a86c"],regenboog:["#ffffff","#ffffff","#43336f","#e2b6c9"]};function kl(i,e){let t=bs[e]||bs.rood;i.cV.value.set(t[0]),i.cW.value.set(t[1]),i.cD.value.set(t[2]),i.cO.value.set(t[3]),i.uGroot.value=e==="woestijn"?1:0}function x1(i,e,t,n,s,r){let a=document.createElement("canvas");a.width=a.height=256;let o=a.getContext("2d");o.scale(.5,.5),o.fillStyle=i,o.fillRect(0,0,512,512);let c=o.createRadialGradient(256,256,20,256,256,s);c.addColorStop(0,e),c.addColorStop(.55,t),c.addColorStop(.86,n),c.addColorStop(1,"#1c0f08"),o.fillStyle=c,o.beginPath(),o.arc(256,256,s,0,7),o.fill(),o.globalAlpha=.35;let l=lu(5);for(let d=0;d<90;d++){let u=d/90*6.283+l()*.05;o.strokeStyle=d%2?e:"#33200e",o.lineWidth=2,o.beginPath(),o.moveTo(256+Math.cos(u)*r,256+Math.sin(u)*r),o.lineTo(256+Math.cos(u)*s*.92,256+Math.sin(u)*s*.92),o.stroke()}o.globalAlpha=1,o.fillStyle="#060405",o.beginPath(),o.arc(256,256,r,0,7),o.fill();let h=new Hn(a);return h.flipY=!1,h.colorSpace=Lt,h}var hu=(i=1)=>x1("#f4eee4","#e0962f","#b06a1a","#7a410e",118*i,56*(i>1?i*1.18:1)),rx=()=>x1("#f3efe8","#9cb7c9","#5f8197","#35505f",138,62);function uu(i,e){let t=e?e.image:document.createElement("canvas");t.width=128,t.height=1024;let n=t.getContext("2d"),s=new ve(i),r={};s.getHSL(r);let a=r.l>.62;n.setTransform(1,0,0,2/3,0,0),n.fillStyle="#"+s.clone().lerp(new ve(a?"#ffffff":"#0c111d"),a?.25:.18).getHexString(),n.fillRect(0,0,128,1536),n.fillStyle=a?"#1b2a4a":"#f3f5f9",n.fillRect(8,0,3,1536),n.fillRect(117,0,3,1536);let o=(h,d)=>{n.save(),n.translate(64,h),n.scale(d,-d);for(let u of[[[-1,-.5],[-.35,.45],[-.12,.1],[-.3,-.02],[-.44,.08],[-.66,-.5]],[[-.42,-.5],[.18,.62],[1,-.5],[.62,-.5],[.34,-.06],[.18,.1],[.02,-.1],[-.16,-.5]]])n.beginPath(),u.forEach((f,b)=>b?n.lineTo(...f):n.moveTo(...f)),n.fill();n.restore()};o(1320,40),o(180,34);let c=(h,d,u)=>{n.fillStyle=u,n.beginPath(),n.moveTo(20,h),n.lineTo(108,h-70),n.lineTo(108,h-70+d),n.lineTo(20,h+d),n.fill()};if(c(1130,25,a?"#2f6fd6":"#ffffff"),c(1100,16,"#e0702a"),c(430,20,a?"#2f6fd6":"#ffffff"),e)return e.needsUpdate=!0,e;let l=new Hn(t);return l.flipY=!1,l.colorSpace=Lt,l.anisotropy=8,l}var ax=()=>{let e=new Uint8Array(1048576),t=lu(77),n=[8,16,32,64,128,256].map(o=>[o,Float32Array.from({length:o*o},t)]),s=new Float32Array(512*512);for(let o=0;o<512;o++)for(let c=0;c<512;c++){let l=0,h=.5;for(let[d,u]of n){let f=c/512*d,b=o/512*d,x=f|0,m=b|0,p=f-x,_=b-m,A=p*p*(3-2*p),M=_*_*(3-2*_),T=(v,g)=>u[g%d*d+v%d];l+=h*((T(x,m)*(1-A)+T(x+1,m)*A)*(1-M)+(T(x,m+1)*(1-A)+T(x+1,m+1)*A)*M),h*=.56}s[o*512+c]=l/1.1}let r=o=>Math.max(0,Math.min(255,o));for(let o=0;o<512;o++)for(let c=0;c<512;c++){let l=(o*512+c)*4,h=s[o*512+c];e[l]=r(127.5+(s[o*512+(c+1)%512]-h)*1500),e[l+1]=r(127.5+(s[(o+1)%512*512+c]-h)*1500),e[l+2]=r(h*255),e[l+3]=t()>.9975?255:0}let a=new bi(e,512,512);return a.wrapS=a.wrapT=Sn,a.magFilter=At,a.minFilter=An,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a};function ox(i,e,t,n=.62){let s=document.createElement("canvas");s.width=1024,s.height=512;let r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,512);a.addColorStop(0,"#3d69a8"),a.addColorStop(.3,"#6f9cd4"),a.addColorStop(.64,"#eef3fb"),a.addColorStop(1,"#dfe8f6"),r.fillStyle=a,r.fillRect(0,0,1024,512),r.drawImage(t.image,0,25/180*512,1024,90/180*512);let o=new Hn(s);o.mapping=Ks,o.colorSpace=Lt;let c=new Ei(e);i.environment=c.fromEquirectangular(o).texture,i.environmentRotation.y=-Math.PI/2,i.environmentIntensity=n,c.dispose(),o.dispose()}async function v1(i,e,t,n,s){let r=new Ki,a=await r.loadAsync(n+"pano.webp?v="+s);a.colorSpace=Lt,a.wrapS=Sn,a.minFilter=At,a.generateMipmaps=!1,ox(i,e,a);let o=new He(new Wn(200,64,40),new un({side:zt,depthWrite:!1,uniforms:{p:{value:a}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform sampler2D p;void main(){vec3 v=normalize(d);float la=degrees(asin(v.y));vec2 u=vec2(.5+atan(v.x,-v.z)/6.28318530718,clamp((la+25.)/90.,.002,.998));gl_FragColor=vec4(textureGrad(p,u,vec2(0.),vec2(0.)).rgb,1.);
  #include <colorspace_fragment>
 }`}));o.frustumCulled=!1,o.renderOrder=-5,i.add(o);let c=new ht;c.rotation.x=t,i.add(c);let l={uOff:{value:0},uR:{value:ax()}},h=I=>{let N=new qn({color:I?"#eef3fb":"#ffffff",transparent:!I});return N.customProgramCacheKey=()=>"sn"+!!I,N.onBeforeCompile=V=>{V.uniforms.uOff=I?{value:0}:l.uOff,V.uniforms.uR=l.uR,V.vertexShader=`varying vec2 vQ;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=position.xz;`),V.fragmentShader=`varying vec2 vQ;uniform float uOff;uniform sampler2D uR;
`+V.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec2 q=vec2(vQ.x,vQ.y+uOff);float af=length(vViewPosition);vec4 r1=texture2D(uR,q*.55),r2=texture2D(uR,q*.083+.3),r3=texture2D(uR,q*2.3);float los=${I?"1.":"smoothstep(.52,.68,r2.b)"};diffuseColor.rgb*=vec3(.93,.965,1.)*(.90+.10*r1.b+.06*r3.b);${I?"":"diffuseColor.a=1.-smoothstep(20.,34.,length(vQ));"}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {float fr=q.x*96.+5.*r2.b;float aa=1.-smoothstep(.6,2.6,fwidth(fr));vec2 g=(r1.rg-.5)*1.5*(.45+.55*los)+(r3.rg-.5)*.85*(1.-smoothstep(5.,14.,af))+(r2.rg-.5)*.5;g.x+=cos(fr)*.36*aa*(1.-.92*los)*(.45+r1.b);normal=normalize(normal-(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz*.62);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float gl=texture2D(uR,q*1.9).a;totalEmissiveRadiance+=vec3(1.)*gl*.55*(1.-smoothstep(3.,8.,af));`)},N},d=new tn(90,90);d.rotateX(-Math.PI/2);let u=new He(d,h());u.receiveShadow=!0,u.renderOrder=-2,c.add(u);let f=new Rt({color:"#d8341f",roughness:.55,side:2}),b=12,x=6.5,m=[];for(let I=0;I<b;I++){let N=new ht;for(let j of[-.34,.34]){let ie=new He(new Fn(.018,.018,1.75,10),f);ie.position.set(j,.87,0),N.add(ie)}let V=new tn(.68,.52,10,6);for(let j=0;j<V.attributes.position.count;j++)V.attributes.position.setZ(j,.03*Math.sin(V.attributes.position.getX(j)*9+I));V.computeVertexNormals();let H=new He(V,f);H.position.y=1.36,N.add(H),c.add(N),m.push(N)}let p=60,_=new bt;_.setAttribute("position",new Dt(new Float32Array((p+1)*6),3)),_.setAttribute("a",new Dt(new Float32Array((p+1)*2),1));{let I=[];for(let N=0;N<p;N++){let V=N*2;I.push(V,V+1,V+2,V+1,V+3,V+2)}_.setIndex(I)}let A=new He(_,new un({transparent:!0,depthWrite:!1,side:2,vertexShader:"attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v;void main(){gl_FragColor=vec4(.24,.72,.36,v);}"}));A.frustumCulled=!1,A.visible=!1,c.add(A);let M=document.createElement("canvas");M.width=M.height=64;{let I=M.getContext("2d"),N=I.createRadialGradient(32,32,0,32,32,32);N.addColorStop(0,"rgba(255,255,255,1)"),N.addColorStop(.35,"rgba(255,255,255,.55)"),N.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=N,I.fillRect(0,0,64,64)}let T=620,v=new Float32Array(T*3),g=new Float32Array(T*2),w=new Float32Array(T*3),D=new Float32Array(T),R=new Float32Array(T),C=new bt;C.setAttribute("position",new Dt(v,3)),C.setAttribute("g",new Dt(g,2));let F=new Vi(C,new un({transparent:!0,depthWrite:!1,uniforms:{t:{value:new Hn(M)},h:{value:600}},vertexShader:"attribute vec2 g;varying float o;uniform float h;void main(){o=g.y;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=g.x*h/-m.z;}",fragmentShader:"varying float o;uniform sampler2D t;void main(){float a=texture2D(t,gl_PointCoord).a*o;if(a<.004)discard;gl_FragColor=vec4(vec3(.96,.975,1.),a);}"}));F.frustumCulled=!1,c.add(F);let P=0,B=1,z=0;return v.fill(-9),{piste:c,ver:o,boog:A,sneeuw:h,licht(I){B=[1,.6,.35][I]},hoogte(I){F.material.uniforms.h.value=I},scroll(I,N){l.uOff.value=(I%1e3+1e3)%1e3,o.position.copy(N.position);let V=Math.ceil((I-36)/x),H=N.position.x;m.forEach((j,ie)=>{let oe=V+((ie-V)%b+b)%b,Ee=oe*x-I,G=oe&1?-1:1,ue=G*(4.2+.5*Math.abs(Math.sin(oe*2.4))),me=Math.max(0,Math.min(1,(35.9-Math.abs(Ee))/7))*(G*H>0?Math.max(0,Math.min(1,(3.1-Math.abs(H))/.9)):1);j.visible=me>.02,j.userData.k=oe,j.position.set(ue,0,Ee),j.rotation.y=G*-.18,j.scale.setScalar(Math.max(.001,me*me*(3-2*me)))})},lijn(I,N){let V=_.attributes.position,H=_.attributes.a;for(let j=0;j<=p;j++){let ie=.16+j*.022*Math.min(1.5,N/3.4),[oe,Ee]=I(ie),[G,ue]=I(ie+.03),me=G-oe,Re=ue-Ee,de=Math.hypot(me,Re),te=de<1e-4?.045:Re/de*.045,Z=de<1e-4?0:-me/de*.045;V.setXYZ(j*2,oe-te,.01,Ee-Z),V.setXYZ(j*2+1,oe+te,.01,Ee+Z);let K=Math.min(1,j/8)*Math.min(1,(p-j)/22)*.9*Math.min(1,de/.012);H.setX(j*2,K),H.setX(j*2+1,K)}V.needsUpdate=H.needsUpdate=!0},spatten(I,N,V,H,j,ie){let oe=Math.random;if(I>0){z+=Math.min(1.3,V)*I*430*B;let Ee=Math.min(24,z|0);for(z-=z|0;Ee-- >0;){let G=P=(P+1)%T,ue=N[oe()*N.length|0],me=(oe()-.5)*1.15,Re=oe()>.72;v[G*3]=ue.x+Math.sin(ue.r)*me,v[G*3+1]=.02,v[G*3+2]=ue.z+Math.cos(ue.r)*me,w[G*3]=H*(.5+oe()*1.2)+(oe()-.5)*.5,w[G*3+1]=(.25+1.35*oe()*oe())*Math.min(1,V)+.15,w[G*3+2]=j*(.5+oe()*.9)+(oe()-.5)*.5,R[G]=D[G]=.45+oe()*.5,g[G*2]=Re?-.2:.014+.028*oe()}for(let G=0;G<T;G++){if(D[G]<=0){v[G*3+1]=-9,g[G*2+1]=0;continue}D[G]-=I;let ue=1-D[G]/R[G],me=g[G*2]<0||g[G*2]>.1;v[G*3]+=w[G*3]*I,v[G*3+1]+=w[G*3+1]*I,v[G*3+2]+=(w[G*3+2]-ie)*I,w[G*3+1]-=(me?1.2:3.4)*I,me&&(g[G*2]=.18+.34*ue,w[G*3]*=1-I*1.5),v[G*3+1]<0&&(v[G*3+1]=0,w[G*3+1]=0),g[G*2+1]=(me?.13:.78)*(1-ue)*Math.min(1,ue*9)}C.attributes.position.needsUpdate=C.attributes.g.needsUpdate=!0}},schoon(){D.fill(0),z=0,v.fill(-9),g.fill(0),C.attributes.position.needsUpdate=C.attributes.g.needsUpdate=!0}}}function y1(i){let e=(n,s,r={})=>new Rt({color:n,roughness:s,...r});return{jas:e("#20304c",.72,{normalMap:i[0],normalScale:new Ue(1.15,1.15),aoMap:i[1],aoMapIntensity:1.1}),broek:e("#3b3a3f",.8,{normalMap:i[2],normalScale:new Ue(1.1,1.1),aoMap:i[3],aoMapIntensity:1.1}),rits:e("#0c111c",.45),logo:e("#f4f6fa",.55),zool:e("#13161d",.6),schaal:e("#171d2b",.28),klep:e("#202a40",.34),messing:e("#c89b4e",.28,{metalness:1}),staal:e("#c9d0da",.22,{metalness:1}),lens:e("#7d86f2",.09,{metalness:.92}),band:e("#121721",.75),oogwit:e("#ffffff",.22,{map:hu()}),mensoog:e("#ffffff",.2,{map:rx()}),neus:e("#15131a",.3),lid:e("#cf6a22",.85),mond:e("#2c1510",.8),lip:e("#c4735f",.5),rand:e("#21130f",.6),helm:e("#20304c",.28),helmrand:e("#10141d",.6),handsch:e("#161a24",.72),grip:e("#101218",.6),pool:e("#272c37",.3,{metalness:.5}),skitop:e("#ffffff",.25,{map:uu("#1a2133")}),skikant:e("#b9a67c",.3,{metalness:.6}),huid:e("#dca07a",.58),haar2:e("#6b4226",.9),montuur:e("#1b2030",.35),rugzak:e("#3d7be0",.75),donker:e("#20283d",.6),sjaal:e("#d8324f",.95)}}var M1={rood:["#ee6a1f","#fffdf8","#3a2a2a","#33293a"],pool:["#eef3f9","#ffffff","#9fb3cf","#c3d0e2"],zilver:["#8e9aad","#f2f4f7","#3a3f4c","#3a3f4c"],woestijn:["#e2b77c","#fff7ea","#b07a4a","#b98a55"],zwart:["#343a4a","#e9edf3","#1d2029","#1d2029"],goud:["#eab02e","#fff6d6","#9a6a00","#a87408"],regenboog:["#ffffff","#ffffff","#5b4a8c","#5b4a8c"]},S1=["sjaal","muts","bril","medaille","choco","ski"],du=i=>i<0?0:i>1?1:i*i*(3-2*i);function Bl(i,e,t,n,s=()=>14){let r=new si,a=new Ht(22,1,.1,20);r.add(new Vs("#ffffff","#b9a08c",1.85));let o=new ai("#fffaf2",2.6);o.position.set(-1,3.2,1.9),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-.8,right:.8,top:1.2,bottom:-.6,near:.5,far:7}),o.shadow.radius=4,o.shadow.bias=-6e-4,o.shadow.normalBias=.012,r.add(o);let c=new ai("#ffd9a8",1.1);c.position.set(1.6,1.2,-1.6),r.add(c);let l=new He(new tn(4,4),new fs({opacity:.28}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,r.add(l);let h=null;try{let Z=new si;Z.add(new He(new Wn(5),new Kt({color:"#e9d3b8",side:zt})));let K=new Ei(i);h=K.fromScene(Z,.1).texture,K.dispose()}catch{}let d={r:{value:0}},u={},f={},b=new ht,x=new ht,m={};r.add(b),b.add(x);let p=(Z,K,xe,ne,ae)=>{let be=new ht;return be.position.set(K,xe,ne),be.userData.p=new O(K,xe,ne),ae.add(be),m[Z]=be};p("kop",0,.585,.03,b),p("staart",-.03,.09,-.22,x),p("armR",-.075,.455,.055,x),p("armL",.075,.455,.055,x),p("oorR",-.084,.74,.037,m.kop),p("oorL",.084,.74,.037,m.kop),m.oorR.position.sub(m.kop.userData.p),m.oorL.position.sub(m.kop.userData.p);let _=(Z,K)=>{Z.position.sub(K.userData.p),K.add(Z)},A=null,M=[],T="rood",v=!1,g=0,w=0,D=-9,R=-9,C=0,F=2,P=[0,0],B=3,z=0,I=0,N=4,V=0,H=!1,j=null,ie=n?{vos:$i(),sjaal:$i(.03),muts:$i(.03),pompon:$i(.055)}:null,oe=[];function Ee(Z){let K=(be,Pe,Le={})=>new Rt({color:be,roughness:Pe,...Le}),xe={oogwit:K("#ffffff",.22,{map:hu(1.24)}),neus:K("#15131a",.3),lid:K("#cf6a22",.85),rand:K("#21130f",.6),mond:K("#2c1510",.8)},ne=[],ae={};for(let be in ie){let Pe=be!=="vos";ae[be]=[Ci(ie[be],0,Pe),Ci(ie[be],1,Pe)]}ie.sjaal.cV.value.set("#c62c46"),ie.muts.cV.value.set("#c62c46"),ie.pompon.cV.value.set("#f6efe2"),Z.traverse(be=>{if(!be.isMesh)return;let Pe=be.material.name;be.frustumCulled=!1,Pe==="vacht"?be.material=ae.vos[0]:Pe==="pels"?(ne.push([be,ae.vos[1]]),be.visible=!1):ae[Pe]?(be.material=ae[Pe][0],ne.push([be,ae[Pe][1]])):xe[Pe]&&(be.material=xe[Pe])});for(let[be,Pe]of ne){let Le=Ol(be,Pe);oe.push(Le),be.visible||be.parent.remove(be)}for(let be in xe)f[be]=xe[be];r.environment=h,r.environmentIntensity=.55}let G=()=>{if(!n)return;let Z=s();oe.forEach(K=>{K.count=Z});for(let K in ie)ie[K].uLagen.value=Z},ue=()=>A||(A=e.loadAsync(t).then(Z=>{n&&(Ee(Z.scene),G());for(let K of[...Z.scene.children]){u[K.name]=K;let xe=K.name;if(n||K.traverse(ne=>{if(ne.isMesh){ne.castShadow=ne.receiveShadow=!0;let ae=ne.material;f[ae.name]=f[ae.name]||ae,ne.material=f[ae.name],ne.material.metalness=0}}),n&&K.traverse(ne=>{ne.isMesh&&(ne.isInstancedMesh||(ne.castShadow=ne.receiveShadow=!0),ne.material.name&&!f[ne.material.name]?f[ne.material.name]=ne.material:f[ne.material.name]&&(ne.material=f[ne.material.name]))}),/^(hoofd|leden|muts|bril|kop.*|gezicht)$/.test(xe))_(K,m.kop);else if(/^oren/.test(xe)){let ne=xe.endsWith("L")?m.oorL:m.oorR;_(K,ne)}else/^staart(_schil|_lagen)?$/.test(xe)?_(K,m.staart):/^arm[LR]/.test(xe)?_(K,m[xe.slice(0,4)]):xe==="choco"||xe==="ski"?r.add(K):x.add(K)}return n||(f.vacht.onBeforeCompile=K=>{K.uniforms.r=d.r,K.vertexShader=`varying vec3 vw;
`+K.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vw=position;`),K.fragmentShader=`varying vec3 vw;uniform float r;
`+K.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(r>.5){float t=clamp((1.02-vw.y)*.92+vw.x*.12,0.,1.)*5.;vec3 a=vec3(1.,.12,.12),b=vec3(1.,.40,.07),c=vec3(1.,.77,.15),d=vec3(.14,.69,.25),e=vec3(.10,.45,1.),f=vec3(.39,.2,1.);diffuseColor.rgb=mix(mix(mix(mix(mix(a,b,clamp(t,0.,1.)),c,clamp(t-1.,0.,1.)),d,clamp(t-2.,0.,1.)),e,clamp(t-3.,0.,1.)),f,clamp(t-4.,0.,1.));}`)}),me(),!0}).catch(Z=>{throw A=null,Z}));function me(){if(!u.lijf)return;let Z=M1[T]||M1.rood,K=T==="goud";n?(kl(ie.vos,T),ie.vos.uBoog.value=T==="regenboog"?2:0,f.lid.color.set(T==="regenboog"?"#e2504a":(bs[T]||bs.rood)[0]),G()):(d.r.value=T==="regenboog"?1:0,f.vacht.color.set(Z[0]),f.vacht.roughness=K?.38:.8,f.vacht.metalness=K?.25:0,f.vacht.envMap=K?h:null,f.vacht.needsUpdate=!0,f.wit.color.set(Z[1]),f.oortip.color.set(Z[2]),f.sok.color.set(Z[3]));let xe=M.includes("goud");f.bril.color.set(xe?"#b8860b":"#1b2a4a"),f.glas.color.set(xe?"#ffd34d":"#8fd3ff");for(let ne of["goud","glas"])f[ne].envMap=h;de()}let Re="zit";function de(){let Z=Re,K=Z==="zit",xe=Z==="juich",ne=Z==="slaap",ae=(Pe,Le)=>{u[Pe]&&(u[Pe].visible=Le),u[Pe+"_lagen"]&&(u[Pe+"_lagen"].visible=Le),u[Pe+"_schil_lagen"]&&(u[Pe+"_schil_lagen"].visible=Le)},be=T==="woestijn";for(let Pe of["lijf","bef","poten"])ae(Pe,K);for(let Pe of["lijf_j","bef_j","armL","armR","achter"])ae(Pe,xe);for(let Pe of["lijf_s","staart_s","poot_s"])ae(Pe,ne);ae("staart",!ne);for(let Pe of"LR")ae("oren"+Pe,!be),ae("oren_groot"+Pe,be);for(let Pe of S1)ae(Pe,M.includes(Pe)||Pe==="bril"&&M.includes("goud"));ne&&(ae("sjaal",!1),ae("medaille",!1)),u.medaille&&(u.medaille.position.z=xe?.062:0),u.choco&&u.choco.position.set(ne?-.1:0,0,ne?.1:0),ne?(m.kop.position.set(.155,.115,.215),m.kop.rotation.set(.22,-.34,-.3)):m.kop.position.copy(m.kop.userData.p)}let te=Z=>{Z!==Re&&(Re=Z,de())};return{S:r,C:a,laad:ue,hd:!!n,lagen:G,get slaapt(){return Re==="slaap"},get danst(){return C-R<4.2},zet(Z){Z.k&&(T=Z.k),Z.items&&(M=Z.items),"slaapt"in Z&&(v=Z.slaapt),"rust"in Z&&(H=Z.rust),me(),H&&te(v?"slaap":"zit")},aai(){C-R<4.2||(Re==="slaap"&&(w=C+25),D=C)},dans(){w=C+25,R=C},beeld(Z,K){a.aspect=1,a.setViewOffset(1,1,0,1-K/Z,1,K/Z),a.updateProjectionMatrix()},kijk(Z){a.position.set(Math.sin(Z)*3,.78,Math.cos(Z)*3),a.lookAt(-.03*Math.cos(Z),.47,0)},_masker(Z,K){l.visible=!Z&&!K;for(let xe in u){let ne=S1.includes(xe.replace("_lagen",""));Z&&ne&&(u[xe].visible=u[xe].visible&&!0),u[xe].traverse(ae=>{if(n){ae.isMesh&&(ae.material.colorWrite=ne||!Z),ne||(ae.renderOrder=Z?-1:0);return}ae.isMesh&&!ne&&(ae.renderOrder=Z?-1:0,ae.material=Z?ae.userData.mk||(ae.userData.mk=Object.assign(ae.material.clone(),{colorWrite:!1})):ae.userData.oud||ae.material)})}},_grond(Z){l.visible=Z},_N:u,_t(Z){C=Z,R=D=-9},_dans(Z){C=Z,R=0},tik(Z){if(!u.lijf)return;C+=Z;let K=C-R,xe=C-D,ne=K<4.2,ae=ne?1:du(xe/.25)*du((2.6-xe)/.6),be=v&&C>=w&&!ne;te(ne?"juich":be?"slaap":"zit"),(F-=Z)<-.13&&(F=1.8+Math.random()*3.6);let Pe=Re==="slaap"||F<0||ae>.5&&!ne||ne&&K%1.05>.5;u.leden&&(u.leden.visible=Pe),(B-=Z)<0&&(B=2+Math.random()*4,P[Math.random()*2|0]=1),P=P.map(ot=>Math.max(0,ot-Z*2.6)),(N-=Z)<0&&(N=2.5+Math.random()*4,I=Math.random()<.45?0:(Math.random()-.5)*.62),z+=(I*(1-ae)-z)*Math.min(1,Z*3);let Le=Math.sin(C*(Re==="slaap"?1.25:1.9)),Ze=(ot,pt)=>Math.sin(ot*Math.PI*3)*ot*pt;m.oorL.rotation.z=Ze(P[0],-.22)-ae*.1,m.oorR.rotation.z=Ze(P[1],.22)+ae*.1,n&&ie.vos.uTik.value.set(-m.oorL.rotation.z*.16,-m.oorR.rotation.z*.16),x.scale.set(1+Le*.006,1+Le*(Re==="slaap"?.022:.007),1+Le*.01),V+=((ne?1.15:ae*.95+.1)-V)*Math.min(1,Z*5);let It=Math.sin(C*(3+ae*9))*.26*V;if(m.staart.rotation.set(0,It,It*.35),b.position.y=0,b.rotation.set(0,0,0),b.scale.set(1,1,1),Re==="slaap"){m.kop.position.y=.115+Le*.003;return}if(m.kop.position.y=m.kop.userData.p.y+Le*.0035,m.kop.rotation.set(Math.sin(C*.7)*.018-ae*.1,z,Math.sin(C*.53)*.022+(ne?0:ae*Math.sin(xe*4.2)*.13)),ne){let ot=K/4.2,pt=Math.min(1,(4.2-K)/.35)*Math.min(1,K/.2),Ft=K*Math.PI*2/1.05*1,kt=Math.abs(Math.sin(Ft*1)),k=1-kt;b.position.y=kt*.135*pt;let qt=(k>.72?(k-.72)*.32:-(1-k)*.035)*pt;b.scale.set(1+qt*.7,1-qt,1+qt*.7),b.rotation.z=Math.sin(Ft*.5)*.1*pt,b.rotation.y=ot>.42&&ot<.72?du((ot-.42)/.3)*Math.PI*2:Math.sin(Ft*.5)*.28*pt;let lt=Math.sin(Ft*2)*.3;m.armL.rotation.z=lt*pt+.1,m.armR.rotation.z=-lt*pt-.1}}}}var zl={muur:{meisje:{muurzit:-.26775000000000004,kniemuur:.2105511627906977,kuitrek:.36828000000000005},jongen:{muurzit:-.27825,kniemuur:.21325023255813957,kuitrek:.38016000000000005},vrouw:{muurzit:-.34950000000000003,kniemuur:.23871232558139538,kuitrek:.5379},man:{muurzit:-.3815,kniemuur:.245,kuitrek:.5676}},piste:{hooglaag:{T:3.2,A:1.25,stok:!0,bult:0,druk:[[.5,1,.12],[.56,1,.12],[.62,1,.12],[.67,1,.12],[.72,1,.12],[.77,1,.12],[.82,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.82,1,.12],[.77,1,.12],[.72,1,.12],[.67,1,.12],[.62,1,.12],[.56,1,.12],[.5,1,.12],[.44,1,.12],[.38,1,.12],[.33,1,.12],[.27,1,.12],[.23,1,.12],[.18,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.18,1,.12],[.23,1,.12],[.27,1,.12],[.33,1,.12],[.38,1,.12],[.44,1,.12],[.5,1,.12]]},ploeg:{T:3.6,A:.7142857142857143,stok:!0,bult:0,druk:[[.5,1,.12],[.53,1,.12],[.56,1,.12],[.6,1,.12],[.63,1,.12],[.65,1,.12],[.68,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.68,1,.12],[.65,1,.12],[.63,1,.12],[.6,1,.12],[.56,1,.12],[.53,1,.12],[.5,1,.12],[.47,1,.12],[.44,1,.12],[.4,1,.12],[.37,1,.12],[.35,1,.12],[.32,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.32,1,.12],[.35,1,.12],[.37,1,.12],[.4,1,.12],[.44,1,.12],[.47,1,.12],[.5,1,.12]]},vliegtuig:{T:3.4,A:.8035714285714286,stok:!1,bult:0,druk:[[.5,1,.12],[.53,1,.12],[.57,1,.12],[.6,1,.12],[.63,1,.12],[.66,1,.12],[.69,1,.12],[.71,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.67,1,.12],[.65,1,.12],[.62,1,.12],[.58,1,.12],[.55,1,.12],[.52,1,.12],[.48,1,.12],[.45,1,.12],[.42,1,.12],[.38,1,.12],[.35,1,.12],[.33,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.29,1,.12],[.31,1,.12],[.34,1,.12],[.37,1,.12],[.4,1,.12],[.43,1,.12],[.47,1,.12],[.5,1,.12]]},parallel:{T:3.6,A:.8035714285714286,stok:!0,bult:0,druk:[[.5,1,.12],[.53,1,.12],[.56,1,.12],[.6,1,.12],[.63,1,.12],[.65,1,.12],[.68,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.68,1,.12],[.65,1,.12],[.63,1,.12],[.6,1,.12],[.56,1,.12],[.53,1,.12],[.5,1,.12],[.47,1,.12],[.44,1,.12],[.4,1,.12],[.37,1,.12],[.35,1,.12],[.32,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.32,1,.12],[.35,1,.12],[.37,1,.12],[.4,1,.12],[.44,1,.12],[.47,1,.12],[.5,1,.12]]},knieen:{T:3.2,A:1.1607142857142858,stok:!1,bult:0,druk:[[.5,1,.12],[.56,1,.12],[.62,1,.12],[.67,1,.12],[.72,1,.12],[.77,1,.12],[.82,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.82,1,.12],[.77,1,.12],[.72,1,.12],[.67,1,.12],[.62,1,.12],[.56,1,.12],[.5,1,.12],[.44,1,.12],[.38,1,.12],[.33,1,.12],[.27,1,.12],[.23,1,.12],[.18,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.18,1,.12],[.23,1,.12],[.27,1,.12],[.33,1,.12],[.38,1,.12],[.44,1,.12],[.5,1,.12]]},dienblad:{T:3,A:1.1607142857142858,stok:!1,bult:0,druk:[[.5,1,.12],[.56,1,.12],[.62,1,.12],[.68,1,.12],[.74,1,.12],[.79,1,.12],[.83,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.85,1,.12],[.81,1,.12],[.76,1,.12],[.71,1,.12],[.65,1,.12],[.59,1,.12],[.53,1,.12],[.47,1,.12],[.41,1,.12],[.35,1,.12],[.29,1,.12],[.24,1,.12],[.19,1,.12],[.15,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.17,1,.12],[.21,1,.12],[.26,1,.12],[.32,1,.12],[.38,1,.12],[.44,1,.12],[.5,1,.12]]},stokinzet:{T:1.4,A:.49107142857142855,stok:!0,bult:0,druk:[[.5,1,.12],[.37,1,.12],[.75,1,.12],[.85,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.81,1,.12],[.7,1,.12],[.57,1,.12],[.57,1,.12],[.3,1,.12],[.19,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.15,1,.12],[.25,1,.12],[.37,1,.12],[.5,1,.12]]},schuifelen:{T:3.2,A:1.0714285714285714,stok:!0,bult:0,druk:[[.5,1,.12],[.56,1,.12],[.62,1,.12],[.67,1,.12],[.72,1,.12],[.77,1,.12],[.82,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.82,1,.12],[.77,1,.12],[.72,1,.12],[.67,1,.12],[.62,1,.12],[.56,1,.12],[.5,1,.12],[.44,1,.12],[.38,1,.12],[.33,1,.12],[.27,1,.12],[.23,1,.12],[.18,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.18,1,.12],[.23,1,.12],[.27,1,.12],[.33,1,.12],[.38,1,.12],[.44,1,.12],[.5,1,.12]]},eenski:{T:3.4,A:1.25,stok:!0,bult:0,druk:[[.5,1,.12],[.65,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.86,1,.12],[.53,1,.12],[.47,1,.12],[.14,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.35,1,.12],[.5,1,.12]]},sprongen:{T:1.8,A:.625,stok:!0,bult:0,druk:[[.5,0,.12],[.6,0,.12],[.7,1,.12],[.79,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.83,1,.12],[.75,1,.12],[.65,0,.12],[.55,0,.12],[.45,0,.12],[.35,0,.12],[.25,1,.12],[.17,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.21,1,.12],[.3,1,.12],[.4,0,.12],[.5,0,.12]]},bulten:{T:1.6,A:.5357142857142857,stok:!0,bult:.22,druk:[[.5,1,.12],[.62,1,.12],[.72,1,.12],[.82,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.82,1,.12],[.72,1,.12],[.62,1,.12],[.5,1,.12],[.38,1,.12],[.27,1,.12],[.18,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.18,1,.12],[.27,1,.12],[.38,1,.12],[.5,1,.12]]},ooievaar:{T:3.2,A:1.1607142857142858,stok:!0,bult:0,druk:[[.5,1,.12],[.56,1,.12],[.62,1,.12],[.73,1,.12],[.91,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.91,1,.12],[.73,1,.12],[.62,1,.12],[.56,1,.12],[.5,1,.12],[.44,1,.12],[.38,1,.12],[.27,1,.12],[.09,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.09,1,.12],[.27,1,.12],[.38,1,.12],[.44,1,.12],[.5,1,.12]]},javelin:{T:3.6,A:1.25,stok:!0,bult:0,druk:[[.5,1,.12],[.55,1,.12],[.6,1,.12],[.68,1,.12],[.83,1,.12],[.95,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.95,1,.12],[.83,1,.12],[.68,1,.12],[.6,1,.12],[.55,1,.12],[.5,1,.12],[.45,1,.12],[.4,1,.12],[.32,1,.12],[.17,1,.12],[.05,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.05,1,.12],[.17,1,.12],[.32,1,.12],[.4,1,.12],[.45,1,.12],[.5,1,.12]]},stapjes:{T:4.8,A:1.3392857142857142,stok:!0,bult:0,druk:[[.2,1,.12],[.82,1,.12],[.83,1,.12],[.85,1,.12],[.26,1,.12],[.28,1,.12],[.29,1,.12],[.9,1,.12],[.92,1,.12],[.93,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.94,1,.12],[.94,1,.12],[.94,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.94,1,.12],[.94,1,.12],[.94,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.94,1,.12],[.94,1,.12],[.93,1,.12],[.32,1,.12],[.3,1,.12],[.29,1,.12],[.88,1,.12],[.86,1,.12],[.85,1,.12],[.23,1,.12],[.22,1,.12],[.2,1,.12],[.78,1,.12],[.77,1,.12],[.75,1,.12],[.14,1,.12],[.12,1,.12],[.11,1,.12],[.7,1,.12],[.68,1,.12],[.67,1,.12],[.06,1,.12],[.06,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.06,1,.12],[.06,1,.12],[.06,1,.12],[.06,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.06,1,.12],[.06,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.07,1,.12],[.08,1,.12],[.1,1,.12],[.11,1,.12],[.72,1,.12],[.74,1,.12],[.75,1,.12],[.17,1,.12],[.18,1,.12],[.8,1,.12]]},slepen:{T:3.4,A:1.1607142857142858,stok:!0,bult:0,druk:[[.5,1,.12],[.56,1,.12],[.61,1,.12],[.66,1,.12],[.71,1,.12],[.76,1,.12],[.8,1,.12],[.84,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.82,1,.12],[.78,1,.12],[.74,1,.12],[.69,1,.12],[.64,1,.12],[.58,1,.12],[.53,1,.12],[.47,1,.12],[.42,1,.12],[.36,1,.12],[.31,1,.12],[.26,1,.12],[.22,1,.12],[.18,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.16,1,.12],[.2,1,.12],[.24,1,.12],[.29,1,.12],[.34,1,.12],[.39,1,.12],[.44,1,.12],[.5,1,.12]]},treinsporen:{T:4.8,A:1.0714285714285714,stok:!0,bult:0,druk:[[.5,1,.12],[.54,1,.12],[.58,1,.12],[.62,1,.12],[.65,1,.12],[.69,1,.12],[.72,1,.12],[.76,1,.12],[.79,1,.12],[.82,1,.12],[.84,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.84,1,.12],[.82,1,.12],[.79,1,.12],[.76,1,.12],[.72,1,.12],[.69,1,.12],[.65,1,.12],[.62,1,.12],[.58,1,.12],[.54,1,.12],[.5,1,.12],[.46,1,.12],[.42,1,.12],[.38,1,.12],[.35,1,.12],[.31,1,.12],[.27,1,.12],[.24,1,.12],[.21,1,.12],[.18,1,.12],[.16,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.16,1,.12],[.18,1,.12],[.21,1,.12],[.24,1,.12],[.27,1,.12],[.31,1,.12],[.35,1,.12],[.38,1,.12],[.42,1,.12],[.46,1,.12],[.5,1,.12]]},bergski:{T:11.2,A:1,stok:!0,bult:0,x:[-1.766,-1.71,-1.654,-1.598,-1.542,-1.486,-1.43,-1.374,-1.318,-1.262,-1.206,-1.15,-1.094,-1.038,-.982,-.926,-.87,-.814,-.758,-.702,-.646,-.59,-.534,-.478,-.422,-.366,-.31,-.254,-.198,-.141,-.085,-.029,.027,.083,.139,.195,.251,.307,.363,.419,.475,.531,.587,.643,.699,.755,.811,.867,.923,.979,1.035,1.091,1.147,1.203,1.259,1.315,1.371,1.427,1.483,1.539,1.595,1.652,1.708,1.764,1.819,1.875,1.928,1.979,2.027,2.069,2.105,2.133,2.153,2.164,2.164,2.154,2.135,2.107,2.071,2.029,1.982,1.931,1.877,1.822,1.766,1.71,1.654,1.598,1.542,1.486,1.43,1.374,1.318,1.262,1.206,1.15,1.094,1.038,.982,.926,.87,.814,.758,.702,.646,.59,.534,.478,.422,.366,.31,.254,.198,.141,.085,.029,-.027,-.083,-.139,-.195,-.251,-.307,-.363,-.419,-.475,-.531,-.587,-.643,-.699,-.755,-.811,-.867,-.923,-.979,-1.035,-1.091,-1.147,-1.203,-1.259,-1.315,-1.371,-1.427,-1.483,-1.539,-1.595,-1.652,-1.708,-1.764,-1.819,-1.875,-1.928,-1.979,-2.027,-2.069,-2.105,-2.133,-2.153,-2.164,-2.164,-2.154,-2.135,-2.107,-2.071,-2.029,-1.982,-1.931,-1.877,-1.822,-1.766],w:[0,.025,.05,.075,.1,.125,.15,.175,.2,.225,.249,.274,.299,.324,.349,.374,.399,.424,.449,.474,.499,.524,.549,.574,.599,.624,.649,.674,.699,.723,.748,.773,.798,.823,.848,.873,.898,.923,.948,.973,.998,1.023,1.048,1.073,1.098,1.123,1.148,1.172,1.197,1.222,1.247,1.272,1.297,1.322,1.347,1.372,1.397,1.422,1.447,1.472,1.497,1.522,1.547,1.572,1.597,1.624,1.654,1.688,1.726,1.771,1.82,1.875,1.933,1.993,2.054,2.115,2.173,2.227,2.277,2.322,2.361,2.395,2.425,2.452,2.477,2.502,2.527,2.552,2.577,2.602,2.627,2.652,2.677,2.702,2.727,2.752,2.777,2.802,2.827,2.852,2.876,2.901,2.926,2.951,2.976,3.001,3.026,3.051,3.076,3.101,3.126,3.151,3.176,3.201,3.226,3.251,3.276,3.301,3.326,3.35,3.375,3.4,3.425,3.45,3.475,3.5,3.525,3.55,3.575,3.6,3.625,3.65,3.675,3.7,3.725,3.75,3.775,3.8,3.824,3.849,3.874,3.899,3.924,3.949,3.974,3.999,4.024,4.049,4.074,4.101,4.131,4.165,4.204,4.248,4.298,4.352,4.41,4.47,4.532,4.592,4.65,4.705,4.754,4.799,4.838,4.872,4.903,4.929,4.955],psi:[1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.152,1.137,1.093,1.024,.933,.822,.695,.555,.404,.245,.082,-.082,-.245,-.404,-.555,-.695,-.822,-.933,-1.024,-1.093,-1.137,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.152,-1.137,-1.093,-1.024,-.933,-.822,-.695,-.555,-.404,-.245,-.082,.082,.245,.404,.555,.695,.822,.933,1.024,1.093,1.137,1.152],slip:0,druk:[[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.21,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.21,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.21,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.21,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.22,1,.12],[.28,1,.12],[.36,1,.12],[.37,1,.12],[.69,1,.12],[.75,1,.12],[.8,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.8,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.79,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.79,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.79,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.79,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.78,1,.12],[.72,1,.12],[.64,1,.12],[.63,1,.12],[.31,1,.12],[.25,1,.12],[.2,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.2,1,.12]]},zijslip:{T:10,A:1,stok:!0,bult:0,x:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w:[0,.001,.004,.014,.031,.057,.092,.137,.19,.25,.315,.382,.448,.515,.582,.648,.715,.782,.848,.915,.982,1.048,1.115,1.182,1.248,1.315,1.382,1.445,1.5,1.543,1.574,1.591,1.599,1.6,1.6,1.6,1.6,1.6,1.6,1.6,1.6,1.6,1.6,1.601,1.605,1.616,1.636,1.666,1.706,1.754,1.809,1.869,1.929,1.989,2.049,2.109,2.169,2.229,2.289,2.349,2.409,2.469,2.529,2.589,2.649,2.709,2.769,2.829,2.889,2.949,3.007,3.058,3.095,3.118,3.128,3.13,3.131,3.134,3.144,3.161,3.187,3.222,3.267,3.32,3.38,3.445,3.512,3.578,3.645,3.712,3.778,3.845,3.912,3.978,4.045,4.112,4.178,4.245,4.312,4.378,4.445,4.512,4.575,4.63,4.673,4.704,4.721,4.729,4.73,4.73,4.73,4.73,4.73,4.73,4.73,4.73,4.73,4.73,4.731,4.735,4.746,4.766,4.796,4.836,4.884,4.939,4.998,5.059,5.119,5.179,5.239,5.299,5.359,5.419,5.479,5.539,5.599,5.659,5.719,5.779,5.839,5.899,5.959,6.019,6.079,6.137,6.188,6.225,6.248,6.258,6.26],psi:[1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.461,1.423,1.351,1.249,1.12,.968,.797,.611,.414,.209,0,-.209,-.414,-.611,-.797,-.968,-1.12,-1.249,-1.351,-1.423,-1.461,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.461,-1.423,-1.351,-1.249,-1.12,-.968,-.797,-.611,-.414,-.209,0,.209,.414,.611,.797,.968,1.12,1.249,1.351,1.423,1.461,1.466,1.466,1.466,1.466,1.466],slip:1,druk:[[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.23,1,.12],[.29,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.29,1,.12],[.21,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.2,1,.12],[.26,1,.12],[.3,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.32,1,.12],[.33,1,.12],[.34,1,.12],[.36,1,.12],[.39,1,.12],[.42,1,.12],[.46,1,.12],[.5,1,.12],[.54,1,.12],[.58,1,.12],[.61,1,.12],[.64,1,.12],[.66,1,.12],[.67,1,.12],[.68,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.74,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.77,1,.12],[.71,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.71,1,.12],[.79,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.8,1,.12],[.74,1,.12],[.7,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.68,1,.12],[.67,1,.12],[.66,1,.12],[.64,1,.12],[.61,1,.12],[.58,1,.12],[.54,1,.12],[.5,1,.12],[.46,1,.12],[.42,1,.12],[.39,1,.12],[.36,1,.12],[.34,1,.12],[.33,1,.12],[.32,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.26,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12]]},blad:{T:5.2,A:1,stok:!0,bult:0,x:[-0,.08,.16,.239,.317,.392,.465,.534,.601,.663,.721,.775,.823,.866,.903,.935,.961,.98,.993,.999,.999,.993,.98,.961,.935,.903,.866,.823,.775,.721,.663,.601,.534,.465,.392,.317,.239,.16,.08,0,-.08,-.16,-.239,-.317,-.392,-.465,-.534,-.601,-.663,-.721,-.775,-.823,-.866,-.903,-.935,-.961,-.98,-.993,-.999,-.999,-.993,-.98,-.961,-.935,-.903,-.866,-.823,-.775,-.721,-.663,-.601,-.534,-.465,-.392,-.317,-.239,-.16,-.08,-0],w:[0,.037,.073,.11,.147,.183,.22,.257,.293,.33,.367,.403,.44,.477,.513,.55,.587,.623,.66,.697,.733,.77,.807,.843,.88,.917,.953,.99,1.027,1.063,1.1,1.137,1.173,1.21,1.247,1.283,1.32,1.357,1.393,1.43,1.467,1.503,1.54,1.577,1.613,1.65,1.687,1.723,1.76,1.797,1.833,1.87,1.907,1.943,1.98,2.017,2.053,2.09,2.127,2.163,2.2,2.237,2.273,2.31,2.347,2.383,2.42,2.457,2.493,2.53,2.567,2.603,2.64,2.677,2.713,2.75,2.787,2.823,2.86],psi:[1.204,1.205,1.208,1.213,1.22,1.228,1.238,1.25,1.264,1.279,1.295,1.313,1.332,1.353,1.374,1.396,1.418,1.442,1.465,1.489,1.513,1.537,1.56,1.584,1.606,1.628,1.649,1.67,1.689,1.707,1.723,1.738,1.752,1.764,1.774,1.782,1.789,1.794,1.797,1.798,1.797,1.794,1.789,1.782,1.774,1.764,1.752,1.738,1.723,1.707,1.689,1.67,1.649,1.628,1.606,1.584,1.56,1.537,1.513,1.489,1.465,1.442,1.418,1.396,1.374,1.353,1.332,1.313,1.295,1.279,1.264,1.25,1.238,1.228,1.22,1.213,1.208,1.205,1.204],slip:1,druk:[[.31,1,.57],[.31,1,.57],[.31,1,.56],[.31,1,.56],[.3,1,.55],[.3,1,.53],[.3,1,.52],[.3,1,.5],[.3,1,.48],[.3,1,.46],[.3,1,.43],[.3,1,.4],[.3,1,.38],[.3,1,.34],[.3,1,.31],[.3,1,.28],[.29,1,.25],[.29,1,.21],[.29,1,.17],[.29,1,.14],[.29,1,.1],[.29,1,.07],[.29,1,.03],[.29,1,-.01],[.29,1,-.04],[.29,1,-.07],[.29,1,-.11],[.29,1,-.14],[.29,1,-.16],[.29,1,-.19],[.29,1,-.22],[.29,1,-.24],[.3,1,-.26],[.3,1,-.28],[.3,1,-.29],[.3,1,-.31],[.3,1,-.32],[.3,1,-.32],[.3,1,-.33],[.3,1,-.33],[.3,1,-.33],[.3,1,-.32],[.3,1,-.32],[.3,1,-.31],[.3,1,-.29],[.3,1,-.28],[.3,1,-.26],[.29,1,-.24],[.29,1,-.22],[.29,1,-.19],[.29,1,-.16],[.29,1,-.14],[.29,1,-.1],[.29,1,-.07],[.29,1,-.04],[.29,1,-.01],[.29,1,.03],[.29,1,.07],[.29,1,.1],[.29,1,.14],[.29,1,.17],[.29,1,.21],[.29,1,.25],[.3,1,.28],[.3,1,.31],[.3,1,.35],[.3,1,.38],[.3,1,.4],[.3,1,.43],[.3,1,.46],[.3,1,.48],[.3,1,.5],[.3,1,.52],[.3,1,.53],[.3,1,.55],[.31,1,.56],[.31,1,.56],[.31,1,.57],[.31,1,.57]]},slingers:{T:8,A:1,stok:!0,bult:0,x:[-1.616,-1.529,-1.444,-1.36,-1.279,-1.201,-1.128,-1.061,-1,-.945,-.896,-.851,-.808,-.765,-.72,-.671,-.616,-.556,-.489,-.416,-.339,-.258,-.174,-.089,-.002,.084,.17,.254,.335,.413,.485,.553,.614,.668,.718,.763,.806,.848,.893,.943,.997,1.058,1.125,1.197,1.275,1.356,1.44,1.525,1.611,1.698,1.781,1.857,1.919,1.96,1.975,1.962,1.921,1.86,1.785,1.702,1.616,1.529,1.444,1.36,1.279,1.201,1.128,1.061,1,.945,.896,.851,.808,.765,.72,.671,.616,.556,.489,.416,.339,.258,.174,.089,.002,-.084,-.17,-.254,-.335,-.413,-.485,-.553,-.614,-.668,-.718,-.763,-.806,-.848,-.893,-.943,-.997,-1.058,-1.125,-1.197,-1.275,-1.356,-1.44,-1.525,-1.611,-1.698,-1.781,-1.857,-1.919,-1.96,-1.975,-1.962,-1.921,-1.86,-1.785,-1.702,-1.616],w:[0,.025,.053,.085,.124,.17,.222,.282,.348,.42,.495,.573,.652,.731,.809,.885,.956,1.022,1.083,1.136,1.182,1.221,1.253,1.281,1.307,1.332,1.36,1.392,1.431,1.476,1.529,1.589,1.655,1.726,1.802,1.879,1.959,2.038,2.116,2.191,2.263,2.329,2.389,2.443,2.488,2.527,2.56,2.588,2.613,2.64,2.674,2.722,2.787,2.866,2.954,3.043,3.123,3.189,3.238,3.272,3.299,3.324,3.352,3.384,3.423,3.468,3.521,3.581,3.647,3.719,3.794,3.872,3.951,4.03,4.108,4.183,4.255,4.321,4.381,4.435,4.481,4.52,4.552,4.58,4.606,4.631,4.659,4.691,4.729,4.775,4.828,4.888,4.954,5.025,5.1,5.178,5.257,5.337,5.415,5.49,5.562,5.628,5.688,5.741,5.787,5.826,5.859,5.887,5.912,5.938,5.973,6.021,6.085,6.165,6.253,6.342,6.422,6.488,6.537,6.571,6.598],psi:[1.292,1.276,1.232,1.166,1.083,.99,.89,.791,.697,.614,.548,.504,.489,.504,.548,.614,.697,.791,.89,.99,1.083,1.166,1.232,1.276,1.292,1.276,1.232,1.166,1.083,.99,.89,.791,.697,.614,.548,.504,.489,.504,.548,.614,.697,.791,.89,.99,1.083,1.166,1.232,1.276,1.292,1.241,1.1,.888,.622,.32,0,-.32,-.622,-.888,-1.1,-1.241,-1.292,-1.276,-1.232,-1.166,-1.083,-.99,-.89,-.791,-.697,-.614,-.548,-.504,-.489,-.504,-.548,-.614,-.697,-.791,-.89,-.99,-1.083,-1.166,-1.232,-1.276,-1.292,-1.276,-1.232,-1.166,-1.083,-.99,-.89,-.791,-.697,-.614,-.548,-.504,-.489,-.504,-.548,-.614,-.697,-.791,-.89,-.99,-1.083,-1.166,-1.232,-1.276,-1.292,-1.241,-1.1,-.888,-.622,-.32,-0,.32,.622,.888,1.1,1.241,1.292],slip:0,druk:[[.3,1,.12],[.35,1,.12],[.38,1,.12],[.67,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.67,1,.12],[.62,1,.12],[.43,1,.12],[.39,1,.12],[.32,1,.12],[.26,1,.12],[.2,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.22,1,.12],[.28,1,.12],[.35,1,.12],[.38,1,.12],[.67,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.67,1,.12],[.62,1,.12],[.43,1,.12],[.39,1,.12],[.32,1,.12],[.26,1,.12],[.2,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.22,1,.12],[.31,1,.12],[.72,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.74,1,.12],[.65,1,.12],[.62,1,.12],[.33,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.33,1,.12],[.38,1,.12],[.57,1,.12],[.61,1,.12],[.68,1,.12],[.74,1,.12],[.8,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.78,1,.12],[.72,1,.12],[.65,1,.12],[.62,1,.12],[.33,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.33,1,.12],[.38,1,.12],[.57,1,.12],[.61,1,.12],[.68,1,.12],[.74,1,.12],[.8,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.78,1,.12],[.69,1,.12],[.28,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.25,1,.12]]},hockeystop:{T:8,A:1,stok:!0,bult:0,x:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w:[0,0,.001,.003,.005,.01,.015,.022,.028,.037,.052,.075,.109,.155,.215,.288,.373,.47,.575,.686,.799,.913,1.028,1.145,1.266,1.389,1.517,1.648,1.783,1.922,2.065,2.211,2.36,2.512,2.665,2.818,2.969,3.113,3.247,3.368,3.474,3.564,3.637,3.693,3.733,3.759,3.774,3.779,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.78,3.781,3.783,3.785,3.79,3.795,3.802,3.808,3.817,3.832,3.855,3.889,3.935,3.995,4.068,4.153,4.25,4.355,4.466,4.579,4.693,4.808,4.925,5.046,5.169,5.297,5.428,5.563,5.702,5.845,5.991,6.14,6.292,6.445,6.598,6.749,6.893,7.027,7.148,7.254,7.344,7.417,7.473,7.513,7.539,7.554,7.559,7.56,7.56,7.56,7.56,7.56,7.56,7.56,7.56,7.56,7.56,7.56,7.56,7.56],psi:[1.501,1.496,1.483,1.464,1.443,1.423,1.407,1.398,1.387,1.319,1.196,1.034,.847,.648,.454,.277,.133,.036,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-.023,-.189,-.465,-.792,-1.112,-1.366,-1.495,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.501,-1.496,-1.483,-1.464,-1.443,-1.423,-1.407,-1.398,-1.387,-1.319,-1.196,-1.034,-.847,-.648,-.454,-.277,-.133,-.036,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.023,.189,.465,.792,1.112,1.366,1.495,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501,1.501],slip:1,druk:[[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.21,1,.12],[.25,1,.12],[.28,1,.12],[.3,1,.12],[.32,1,.12],[.33,1,.12],[.34,1,.12],[.35,1,.12],[.37,1,.12],[.39,1,.12],[.42,1,.12],[.45,1,.12],[.48,1,.12],[.49,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.53,1,.12],[.58,1,.12],[.63,1,.12],[.71,1,.12],[.81,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.79,1,.12],[.75,1,.12],[.72,1,.12],[.7,1,.12],[.68,1,.12],[.67,1,.12],[.66,1,.12],[.65,1,.12],[.63,1,.12],[.61,1,.12],[.58,1,.12],[.55,1,.12],[.52,1,.12],[.51,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.47,1,.12],[.42,1,.12],[.37,1,.12],[.29,1,.12],[.19,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12]]},draaislip:{T:4.4,A:1,stok:!0,bult:0,x:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w:[0,.07,.14,.21,.28,.35,.42,.49,.56,.63,.7,.77,.84,.91,.98,1.05,1.12,1.19,1.26,1.33,1.4,1.47,1.54,1.61,1.68,1.75,1.82,1.89,1.96,2.03,2.1,2.17,2.24,2.31,2.38,2.45,2.52,2.59,2.66,2.73,2.8,2.87,2.94,3.01,3.08,3.15,3.22,3.29,3.36,3.43,3.5,3.57,3.64,3.71,3.78,3.85,3.92,3.99,4.06,4.13,4.2,4.27,4.34,4.41,4.48,4.55,4.62],psi:[1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.466,1.451,1.408,1.34,1.249,1.137,1.008,.863,.706,.538,.363,.183,0,-.183,-.363,-.538,-.706,-.863,-1.008,-1.137,-1.249,-1.34,-1.408,-1.451,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.466,-1.451,-1.408,-1.34,-1.249,-1.137,-1.008,-.863,-.706,-.538,-.363,-.183,0,.183,.363,.538,.706,.863,1.008,1.137,1.249,1.34,1.408,1.451,1.466],slip:1,druk:[[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.34,1,.12],[.34,1,.12],[.35,1,.12],[.36,1,.12],[.37,1,.12],[.39,1,.12],[.41,1,.12],[.44,1,.12],[.47,1,.12],[.5,1,.12],[.53,1,.12],[.56,1,.12],[.59,1,.12],[.61,1,.12],[.63,1,.12],[.64,1,.12],[.65,1,.12],[.66,1,.12],[.66,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.66,1,.12],[.66,1,.12],[.65,1,.12],[.64,1,.12],[.63,1,.12],[.61,1,.12],[.59,1,.12],[.56,1,.12],[.53,1,.12],[.5,1,.12],[.47,1,.12],[.44,1,.12],[.41,1,.12],[.39,1,.12],[.37,1,.12],[.36,1,.12],[.35,1,.12],[.34,1,.12],[.34,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12]]},bergop:{T:8.8,A:1,stok:!0,bult:0,x:[-.013,-.013,-.013,-.013,-.013,-.013,-.013,-.012,-.01,-.003,.01,.031,.06,.097,.144,.198,.259,.324,.39,.456,.518,.576,.628,.673,.713,.75,.785,.819,.852,.881,.905,.922,.931,.932,.922,.902,.87,.827,.774,.711,.642,.568,.492,.417,.345,.278,.217,.165,.121,.085,.058,.038,.025,.017,.014,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.013,.012,.01,.003,-.01,-.031,-.06,-.097,-.144,-.198,-.259,-.324,-.39,-.456,-.518,-.576,-.628,-.673,-.713,-.75,-.785,-.819,-.852,-.881,-.905,-.922,-.931,-.932,-.922,-.902,-.87,-.827,-.774,-.711,-.642,-.568,-.492,-.417,-.345,-.278,-.217,-.165,-.121,-.085,-.058,-.038,-.025,-.017,-.014,-.013,-.013,-.013,-.013,-.013,-.013,-.013,-.013,-.013,-.013,-.013,-.013],w:[0,0,0,0,0,0,0,-0,-0,-0,-0,.001,.005,.013,.027,.05,.083,.129,.186,.257,.339,.431,.53,.634,.74,.848,.956,1.066,1.177,1.289,1.403,1.52,1.638,1.756,1.875,1.993,2.109,2.221,2.326,2.422,2.507,2.58,2.64,2.687,2.723,2.749,2.765,2.775,2.779,2.781,2.78,2.778,2.776,2.775,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.774,2.775,2.779,2.787,2.802,2.824,2.858,2.903,2.961,3.031,3.113,3.205,3.304,3.408,3.514,3.622,3.731,3.84,3.951,4.063,4.178,4.294,4.412,4.531,4.65,4.768,4.883,4.995,5.1,5.196,5.281,5.354,5.414,5.462,5.497,5.523,5.54,5.549,5.554,5.555,5.554,5.552,5.55,5.549,5.549,5.548,5.548,5.548,5.548,5.548,5.548,5.548,5.548,5.548,5.548,5.548,5.548],psi:[1.745,1.739,1.721,1.696,1.669,1.642,1.62,1.607,1.603,1.58,1.538,1.478,1.404,1.318,1.222,1.12,1.014,.906,.8,.698,.602,.516,.442,.382,.34,.317,.312,.298,.269,.229,.176,.114,.042,-.039,-.126,-.22,-.318,-.421,-.527,-.634,-.743,-.851,-.957,-1.062,-1.163,-1.259,-1.35,-1.434,-1.51,-1.577,-1.635,-1.682,-1.716,-1.738,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.745,-1.739,-1.721,-1.696,-1.669,-1.642,-1.62,-1.607,-1.603,-1.58,-1.538,-1.478,-1.404,-1.318,-1.222,-1.12,-1.014,-.906,-.8,-.698,-.602,-.516,-.442,-.382,-.34,-.317,-.312,-.298,-.269,-.229,-.176,-.114,-.042,.039,.126,.22,.318,.421,.527,.634,.743,.851,.957,1.062,1.163,1.259,1.35,1.434,1.51,1.577,1.635,1.682,1.716,1.738,1.745,1.745,1.745,1.745,1.745,1.745,1.745,1.745,1.745,1.745,1.745,1.745,1.745],slip:0,druk:[[.18,1,.12],[.19,1,.12],[.19,1,.12],[.2,1,.12],[.2,1,.12],[.21,1,.12],[.23,1,.12],[.24,1,.12],[.26,1,.12],[.28,1,.12],[.31,1,.12],[.36,1,.12],[.37,1,.12],[.69,1,.12],[.75,1,.12],[.8,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.81,1,.12],[.74,1,.12],[.66,1,.12],[.57,1,.12],[.45,1,.12],[.61,1,.12],[.66,1,.12],[.71,1,.12],[.75,1,.12],[.79,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.81,1,.12],[.81,1,.12],[.8,1,.12],[.8,1,.12],[.79,1,.12],[.77,1,.12],[.76,1,.12],[.74,1,.12],[.72,1,.12],[.69,1,.12],[.64,1,.12],[.63,1,.12],[.31,1,.12],[.25,1,.12],[.2,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.19,1,.12],[.26,1,.12],[.34,1,.12],[.43,1,.12],[.55,1,.12],[.39,1,.12],[.34,1,.12],[.29,1,.12],[.25,1,.12],[.21,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12]]},helikopter:{T:5,A:1,stok:!0,bult:0,x:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w:[0,.083,.167,.25,.333,.417,.5,.583,.667,.75,.833,.917,1,1.083,1.167,1.25,1.333,1.417,1.5,1.583,1.667,1.75,1.833,1.917,2,2.083,2.167,2.25,2.333,2.417,2.5,2.583,2.667,2.75,2.833,2.917,3,3.083,3.167,3.25,3.333,3.417,3.5,3.583,3.667,3.75,3.833,3.917,4,4.083,4.167,4.25,4.333,4.417,4.5,4.583,4.667,4.75,4.833,4.917,5,5.083,5.167,5.25,5.333,5.417,5.5,5.583,5.667,5.75,5.833,5.917,6,6.083,6.167,6.25],psi:[0,.047,.095,.145,.199,.255,.317,.384,.456,.535,.619,.71,.806,.909,1.016,1.127,1.243,1.361,1.48,1.601,1.721,1.84,1.957,2.071,2.18,2.285,2.384,2.478,2.566,2.647,2.722,2.792,2.856,2.915,2.97,3.022,3.071,3.118,3.165,3.213,3.262,3.313,3.368,3.427,3.491,3.561,3.636,3.718,3.805,3.899,3.998,4.103,4.213,4.326,4.443,4.562,4.682,4.803,4.923,5.041,5.156,5.267,5.375,5.477,5.573,5.664,5.749,5.827,5.899,5.966,6.028,6.085,6.138,6.188,6.236,6.283],slip:1,druk:[[.5,1,.12],[.49,1,.12],[.49,1,.12],[.48,1,.12],[.48,1,.12],[.47,1,.12],[.47,1,.12],[.46,1,.12],[.45,1,.12],[.44,1,.12],[.44,1,.12],[.43,1,.12],[.42,1,.12],[.41,1,.12],[.4,1,.12],[.4,1,.12],[.39,1,.12],[.39,1,.12],[.39,1,.12],[.39,1,.12],[.39,1,.12],[.39,1,.12],[.4,1,.12],[.4,1,.12],[.41,1,.12],[.42,1,.12],[.42,1,.12],[.43,1,.12],[.44,1,.12],[.45,1,.12],[.45,1,.12],[.46,1,.12],[.47,1,.12],[.47,1,.12],[.48,1,.12],[.49,1,.12],[.49,1,.12],[.5,1,.12],[.5,1,.12],[.51,1,.12],[.51,1,.12],[.52,1,.12],[.53,1,.12],[.53,1,.12],[.54,1,.12],[.55,1,.12],[.55,1,.12],[.56,1,.12],[.57,1,.12],[.58,1,.12],[.58,1,.12],[.59,1,.12],[.6,1,.12],[.6,1,.12],[.61,1,.12],[.61,1,.12],[.61,1,.12],[.61,1,.12],[.61,1,.12],[.61,1,.12],[.6,1,.12],[.6,1,.12],[.59,1,.12],[.58,1,.12],[.57,1,.12],[.56,1,.12],[.56,1,.12],[.55,1,.12],[.54,1,.12],[.53,1,.12],[.53,1,.12],[.52,1,.12],[.52,1,.12],[.51,1,.12],[.51,1,.12],[.5,1,.12]]}},fout:{hooglaag_stijf:[[.5,1,-.25],[.56,1,-.25],[.62,1,-.25],[.67,1,-.25],[.72,1,-.25],[.77,1,-.25],[.82,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.82,1,-.25],[.77,1,-.25],[.72,1,-.25],[.67,1,-.25],[.62,1,-.25],[.56,1,-.25],[.5,1,-.25],[.44,1,-.25],[.38,1,-.25],[.33,1,-.25],[.27,1,-.25],[.23,1,-.25],[.18,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.18,1,-.25],[.23,1,-.25],[.27,1,-.25],[.33,1,-.25],[.38,1,-.25],[.44,1,-.25],[.5,1,-.25]],hooglaag_achter:[[.5,1,-.85],[.56,1,-.85],[.62,1,-.85],[.67,1,-.85],[.72,1,-.85],[.77,1,-.85],[.82,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.82,1,-.85],[.77,1,-.85],[.72,1,-.85],[.67,1,-.85],[.62,1,-.85],[.56,1,-.85],[.5,1,-.85],[.44,1,-.85],[.38,1,-.85],[.33,1,-.85],[.27,1,-.85],[.23,1,-.85],[.18,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.18,1,-.85],[.23,1,-.85],[.27,1,-.85],[.33,1,-.85],[.38,1,-.85],[.44,1,-.85],[.5,1,-.85]],ploeg_achter:[[.5,1,-.85],[.53,1,-.85],[.56,1,-.85],[.6,1,-.85],[.63,1,-.85],[.65,1,-.85],[.68,1,-.85],[.7,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.72,1,-.85],[.7,1,-.85],[.68,1,-.85],[.65,1,-.85],[.63,1,-.85],[.6,1,-.85],[.56,1,-.85],[.53,1,-.85],[.5,1,-.85],[.47,1,-.85],[.44,1,-.85],[.4,1,-.85],[.37,1,-.85],[.35,1,-.85],[.32,1,-.85],[.3,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.28,1,-.85],[.3,1,-.85],[.32,1,-.85],[.35,1,-.85],[.37,1,-.85],[.4,1,-.85],[.44,1,-.85],[.47,1,-.85],[.5,1,-.85]],ploeg_smal:[[.5,1,.12],[.53,1,.12],[.56,1,.12],[.6,1,.12],[.63,1,.12],[.65,1,.12],[.68,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.68,1,.12],[.65,1,.12],[.63,1,.12],[.6,1,.12],[.56,1,.12],[.53,1,.12],[.5,1,.12],[.47,1,.12],[.44,1,.12],[.4,1,.12],[.37,1,.12],[.35,1,.12],[.32,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.32,1,.12],[.35,1,.12],[.37,1,.12],[.4,1,.12],[.44,1,.12],[.47,1,.12],[.5,1,.12]],vliegtuig_scheef:[[.5,1,.12],[.53,1,.12],[.57,1,.12],[.6,1,.12],[.63,1,.12],[.66,1,.12],[.69,1,.12],[.71,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.67,1,.12],[.65,1,.12],[.62,1,.12],[.58,1,.12],[.55,1,.12],[.52,1,.12],[.48,1,.12],[.45,1,.12],[.42,1,.12],[.38,1,.12],[.35,1,.12],[.33,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.29,1,.12],[.31,1,.12],[.34,1,.12],[.37,1,.12],[.4,1,.12],[.43,1,.12],[.47,1,.12],[.5,1,.12]],vliegtuig_binnen:[[.46,1,.12],[.51,1,.12],[.48,1,.12],[.45,1,.12],[.42,1,.12],[.39,1,.12],[.37,1,.12],[.35,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.34,1,.12],[.36,1,.12],[.38,1,.12],[.4,1,.12],[.43,1,.12],[.46,1,.12],[.49,1,.12],[.52,1,.12],[.48,1,.12],[.51,1,.12],[.54,1,.12],[.57,1,.12],[.6,1,.12],[.62,1,.12],[.64,1,.12],[.66,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.65,1,.12],[.63,1,.12],[.61,1,.12],[.58,1,.12],[.55,1,.12],[.52,1,.12],[.49,1,.12],[.46,1,.12]],parallel_wijd:[[.5,1,.12],[.53,1,.12],[.56,1,.12],[.6,1,.12],[.63,1,.12],[.65,1,.12],[.68,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.68,1,.12],[.65,1,.12],[.63,1,.12],[.6,1,.12],[.56,1,.12],[.53,1,.12],[.5,1,.12],[.47,1,.12],[.44,1,.12],[.4,1,.12],[.37,1,.12],[.35,1,.12],[.32,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.32,1,.12],[.35,1,.12],[.37,1,.12],[.4,1,.12],[.44,1,.12],[.47,1,.12],[.5,1,.12]],parallel_binnen:[[.46,1,.12],[.51,1,.12],[.48,1,.12],[.45,1,.12],[.42,1,.12],[.4,1,.12],[.38,1,.12],[.35,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.35,1,.12],[.38,1,.12],[.4,1,.12],[.42,1,.12],[.45,1,.12],[.48,1,.12],[.51,1,.12],[.54,1,.12],[.49,1,.12],[.52,1,.12],[.55,1,.12],[.58,1,.12],[.6,1,.12],[.62,1,.12],[.65,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.65,1,.12],[.62,1,.12],[.6,1,.12],[.58,1,.12],[.55,1,.12],[.52,1,.12],[.49,1,.12],[.46,1,.12]],knieen_achter:[[.5,1,-.85],[.56,1,-.85],[.62,1,-.85],[.67,1,-.85],[.72,1,-.85],[.77,1,-.85],[.82,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.82,1,-.85],[.77,1,-.85],[.72,1,-.85],[.67,1,-.85],[.62,1,-.85],[.56,1,-.85],[.5,1,-.85],[.44,1,-.85],[.38,1,-.85],[.33,1,-.85],[.27,1,-.85],[.23,1,-.85],[.18,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.18,1,-.85],[.23,1,-.85],[.27,1,-.85],[.33,1,-.85],[.38,1,-.85],[.44,1,-.85],[.5,1,-.85]],knieen_kijk:[[.5,1,.35],[.56,1,.35],[.62,1,.35],[.67,1,.35],[.72,1,.35],[.77,1,.35],[.82,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.86,1,.35],[.82,1,.35],[.77,1,.35],[.72,1,.35],[.67,1,.35],[.62,1,.35],[.56,1,.35],[.5,1,.35],[.44,1,.35],[.38,1,.35],[.33,1,.35],[.27,1,.35],[.23,1,.35],[.18,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.14,1,.35],[.18,1,.35],[.23,1,.35],[.27,1,.35],[.33,1,.35],[.38,1,.35],[.44,1,.35],[.5,1,.35]],dienblad_mee:[[.5,1,.12],[.56,1,.12],[.62,1,.12],[.68,1,.12],[.74,1,.12],[.79,1,.12],[.83,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.85,1,.12],[.81,1,.12],[.76,1,.12],[.71,1,.12],[.65,1,.12],[.59,1,.12],[.53,1,.12],[.47,1,.12],[.41,1,.12],[.35,1,.12],[.29,1,.12],[.24,1,.12],[.19,1,.12],[.15,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.17,1,.12],[.21,1,.12],[.26,1,.12],[.32,1,.12],[.38,1,.12],[.44,1,.12],[.5,1,.12]],dienblad_armen:[[.5,1,-.35],[.56,1,-.35],[.62,1,-.35],[.68,1,-.35],[.74,1,-.35],[.79,1,-.35],[.83,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.85,1,-.35],[.81,1,-.35],[.76,1,-.35],[.71,1,-.35],[.65,1,-.35],[.59,1,-.35],[.53,1,-.35],[.47,1,-.35],[.41,1,-.35],[.35,1,-.35],[.29,1,-.35],[.24,1,-.35],[.19,1,-.35],[.15,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.17,1,-.35],[.21,1,-.35],[.26,1,-.35],[.32,1,-.35],[.38,1,-.35],[.44,1,-.35],[.5,1,-.35]],stokinzet_mee:[[.5,1,.12],[.37,1,.12],[.75,1,.12],[.85,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.81,1,.12],[.7,1,.12],[.57,1,.12],[.57,1,.12],[.3,1,.12],[.19,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.15,1,.12],[.25,1,.12],[.37,1,.12],[.5,1,.12]],stokinzet_achter:[[.5,1,-.85],[.37,1,-.85],[.75,1,-.85],[.85,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.81,1,-.85],[.7,1,-.85],[.57,1,-.85],[.57,1,-.85],[.3,1,-.85],[.19,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.15,1,-.85],[.25,1,-.85],[.37,1,-.85],[.5,1,-.85]],schuifelen_achter:[[.5,1,-.85],[.56,1,-.85],[.62,1,-.85],[.67,1,-.85],[.72,1,-.85],[.77,1,-.85],[.82,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.82,1,-.85],[.77,1,-.85],[.72,1,-.85],[.67,1,-.85],[.62,1,-.85],[.56,1,-.85],[.5,1,-.85],[.44,1,-.85],[.38,1,-.85],[.33,1,-.85],[.27,1,-.85],[.23,1,-.85],[.18,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.18,1,-.85],[.23,1,-.85],[.27,1,-.85],[.33,1,-.85],[.38,1,-.85],[.44,1,-.85],[.5,1,-.85]],schuifelen_stijf:[[.5,1,-.25],[.56,1,-.25],[.62,1,-.25],[.67,1,-.25],[.72,1,-.25],[.77,1,-.25],[.82,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.82,1,-.25],[.77,1,-.25],[.72,1,-.25],[.67,1,-.25],[.62,1,-.25],[.56,1,-.25],[.5,1,-.25],[.44,1,-.25],[.38,1,-.25],[.33,1,-.25],[.27,1,-.25],[.23,1,-.25],[.18,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.18,1,-.25],[.23,1,-.25],[.27,1,-.25],[.33,1,-.25],[.38,1,-.25],[.44,1,-.25],[.5,1,-.25]],eenski_binnen:[[.46,1,.12],[.4,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.21,1,.12],[.51,1,.12],[.49,1,.12],[.79,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.6,1,.12],[.46,1,.12]],eenski_mee:[[.5,1,.12],[.65,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.86,1,.12],[.53,1,.12],[.47,1,.12],[.14,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.35,1,.12],[.5,1,.12]],sprongen_achter:[[.5,0,-.85],[.6,0,-.85],[.7,1,-.85],[.79,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.83,1,-.85],[.75,1,-.85],[.65,0,-.85],[.55,0,-.85],[.45,0,-.85],[.35,0,-.85],[.25,1,-.85],[.17,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.21,1,-.85],[.3,1,-.85],[.4,0,-.85],[.5,0,-.85]],sprongen_stijf:[[.5,0,-.25],[.6,0,-.25],[.7,1,-.25],[.79,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.83,1,-.25],[.75,1,-.25],[.65,0,-.25],[.55,0,-.25],[.45,0,-.25],[.35,0,-.25],[.25,1,-.25],[.17,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.21,1,-.25],[.3,1,-.25],[.4,0,-.25],[.5,0,-.25]],bulten_stijf:[[.5,1,-.25],[.62,1,-.25],[.72,1,-.25],[.82,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.86,1,-.25],[.82,1,-.25],[.72,1,-.25],[.62,1,-.25],[.5,1,-.25],[.38,1,-.25],[.27,1,-.25],[.18,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.14,1,-.25],[.18,1,-.25],[.27,1,-.25],[.38,1,-.25],[.5,1,-.25]],bulten_achter:[[.5,1,-.85],[.62,1,-.85],[.72,1,-.85],[.82,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.86,1,-.85],[.82,1,-.85],[.72,1,-.85],[.62,1,-.85],[.5,1,-.85],[.38,1,-.85],[.27,1,-.85],[.18,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.14,1,-.85],[.18,1,-.85],[.27,1,-.85],[.38,1,-.85],[.5,1,-.85]],ooievaar_binnen:[[.46,1,.12],[.49,1,.12],[.43,1,.12],[.33,1,.12],[.16,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.16,1,.12],[.33,1,.12],[.43,1,.12],[.49,1,.12],[.54,1,.12],[.51,1,.12],[.57,1,.12],[.67,1,.12],[.84,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.84,1,.12],[.67,1,.12],[.57,1,.12],[.51,1,.12],[.46,1,.12]],ooievaar_achter:[[.5,1,-.85],[.56,1,-.85],[.62,1,-.85],[.73,1,-.85],[.91,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[1,1,-.85],[.91,1,-.85],[.73,1,-.85],[.62,1,-.85],[.56,1,-.85],[.5,1,-.85],[.44,1,-.85],[.38,1,-.85],[.27,1,-.85],[.09,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[0,1,-.85],[.09,1,-.85],[.27,1,-.85],[.38,1,-.85],[.44,1,-.85],[.5,1,-.85]],javelin_binnen:[[.46,1,.12],[.49,1,.12],[.44,1,.12],[.38,1,.12],[.24,1,.12],[.13,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.08,1,.12],[.13,1,.12],[.24,1,.12],[.38,1,.12],[.44,1,.12],[.49,1,.12],[.54,1,.12],[.51,1,.12],[.56,1,.12],[.62,1,.12],[.76,1,.12],[.87,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.92,1,.12],[.87,1,.12],[.76,1,.12],[.62,1,.12],[.56,1,.12],[.51,1,.12],[.46,1,.12]],javelin_mee:[[.5,1,.12],[.55,1,.12],[.6,1,.12],[.68,1,.12],[.83,1,.12],[.95,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[1,1,.12],[.95,1,.12],[.83,1,.12],[.68,1,.12],[.6,1,.12],[.55,1,.12],[.5,1,.12],[.45,1,.12],[.4,1,.12],[.32,1,.12],[.17,1,.12],[.05,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[0,1,.12],[.05,1,.12],[.17,1,.12],[.32,1,.12],[.4,1,.12],[.45,1,.12],[.5,1,.12]],stapjes_achter:[[.2,1,-.85],[.82,1,-.85],[.83,1,-.85],[.85,1,-.85],[.26,1,-.85],[.28,1,-.85],[.29,1,-.85],[.9,1,-.85],[.92,1,-.85],[.93,1,-.85],[.34,1,-.85],[.34,1,-.85],[.34,1,-.85],[.94,1,-.85],[.94,1,-.85],[.94,1,-.85],[.34,1,-.85],[.34,1,-.85],[.34,1,-.85],[.94,1,-.85],[.94,1,-.85],[.94,1,-.85],[.34,1,-.85],[.34,1,-.85],[.34,1,-.85],[.94,1,-.85],[.94,1,-.85],[.93,1,-.85],[.32,1,-.85],[.3,1,-.85],[.29,1,-.85],[.88,1,-.85],[.86,1,-.85],[.85,1,-.85],[.23,1,-.85],[.22,1,-.85],[.2,1,-.85],[.78,1,-.85],[.77,1,-.85],[.75,1,-.85],[.14,1,-.85],[.12,1,-.85],[.11,1,-.85],[.7,1,-.85],[.68,1,-.85],[.67,1,-.85],[.06,1,-.85],[.06,1,-.85],[.66,1,-.85],[.66,1,-.85],[.66,1,-.85],[.06,1,-.85],[.06,1,-.85],[.06,1,-.85],[.06,1,-.85],[.66,1,-.85],[.66,1,-.85],[.66,1,-.85],[.06,1,-.85],[.06,1,-.85],[.66,1,-.85],[.66,1,-.85],[.66,1,-.85],[.07,1,-.85],[.08,1,-.85],[.1,1,-.85],[.11,1,-.85],[.72,1,-.85],[.74,1,-.85],[.75,1,-.85],[.17,1,-.85],[.18,1,-.85],[.8,1,-.85]],stapjes_stijf:[[.2,1,-.25],[.82,1,-.25],[.83,1,-.25],[.85,1,-.25],[.26,1,-.25],[.28,1,-.25],[.29,1,-.25],[.9,1,-.25],[.92,1,-.25],[.93,1,-.25],[.34,1,-.25],[.34,1,-.25],[.34,1,-.25],[.94,1,-.25],[.94,1,-.25],[.94,1,-.25],[.34,1,-.25],[.34,1,-.25],[.34,1,-.25],[.94,1,-.25],[.94,1,-.25],[.94,1,-.25],[.34,1,-.25],[.34,1,-.25],[.34,1,-.25],[.94,1,-.25],[.94,1,-.25],[.93,1,-.25],[.32,1,-.25],[.3,1,-.25],[.29,1,-.25],[.88,1,-.25],[.86,1,-.25],[.85,1,-.25],[.23,1,-.25],[.22,1,-.25],[.2,1,-.25],[.78,1,-.25],[.77,1,-.25],[.75,1,-.25],[.14,1,-.25],[.12,1,-.25],[.11,1,-.25],[.7,1,-.25],[.68,1,-.25],[.67,1,-.25],[.06,1,-.25],[.06,1,-.25],[.66,1,-.25],[.66,1,-.25],[.66,1,-.25],[.06,1,-.25],[.06,1,-.25],[.06,1,-.25],[.06,1,-.25],[.66,1,-.25],[.66,1,-.25],[.66,1,-.25],[.06,1,-.25],[.06,1,-.25],[.66,1,-.25],[.66,1,-.25],[.66,1,-.25],[.07,1,-.25],[.08,1,-.25],[.1,1,-.25],[.11,1,-.25],[.72,1,-.25],[.74,1,-.25],[.75,1,-.25],[.17,1,-.25],[.18,1,-.25],[.8,1,-.25]],slepen_binnen:[[.46,1,.12],[.49,1,.12],[.44,1,.12],[.39,1,.12],[.34,1,.12],[.3,1,.12],[.26,1,.12],[.23,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.21,1,.12],[.24,1,.12],[.28,1,.12],[.32,1,.12],[.37,1,.12],[.41,1,.12],[.46,1,.12],[.51,1,.12],[.49,1,.12],[.54,1,.12],[.59,1,.12],[.63,1,.12],[.68,1,.12],[.72,1,.12],[.76,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.79,1,.12],[.77,1,.12],[.74,1,.12],[.7,1,.12],[.66,1,.12],[.61,1,.12],[.56,1,.12],[.51,1,.12],[.46,1,.12]],slepen_armen:[[.5,1,-.35],[.56,1,-.35],[.61,1,-.35],[.66,1,-.35],[.71,1,-.35],[.76,1,-.35],[.8,1,-.35],[.84,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.86,1,-.35],[.82,1,-.35],[.78,1,-.35],[.74,1,-.35],[.69,1,-.35],[.64,1,-.35],[.58,1,-.35],[.53,1,-.35],[.47,1,-.35],[.42,1,-.35],[.36,1,-.35],[.31,1,-.35],[.26,1,-.35],[.22,1,-.35],[.18,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.14,1,-.35],[.16,1,-.35],[.2,1,-.35],[.24,1,-.35],[.29,1,-.35],[.34,1,-.35],[.39,1,-.35],[.44,1,-.35],[.5,1,-.35]],treinsporen_slip:[[.5,1,.12],[.54,1,.12],[.58,1,.12],[.62,1,.12],[.65,1,.12],[.69,1,.12],[.72,1,.12],[.76,1,.12],[.79,1,.12],[.82,1,.12],[.84,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.84,1,.12],[.82,1,.12],[.79,1,.12],[.76,1,.12],[.72,1,.12],[.69,1,.12],[.65,1,.12],[.62,1,.12],[.58,1,.12],[.54,1,.12],[.5,1,.12],[.46,1,.12],[.42,1,.12],[.38,1,.12],[.35,1,.12],[.31,1,.12],[.27,1,.12],[.24,1,.12],[.21,1,.12],[.18,1,.12],[.16,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.16,1,.12],[.18,1,.12],[.21,1,.12],[.24,1,.12],[.27,1,.12],[.31,1,.12],[.35,1,.12],[.38,1,.12],[.42,1,.12],[.46,1,.12],[.5,1,.12]],treinsporen_wijd:[[.5,1,.12],[.54,1,.12],[.58,1,.12],[.62,1,.12],[.65,1,.12],[.69,1,.12],[.72,1,.12],[.76,1,.12],[.79,1,.12],[.82,1,.12],[.84,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.86,1,.12],[.84,1,.12],[.82,1,.12],[.79,1,.12],[.76,1,.12],[.72,1,.12],[.69,1,.12],[.65,1,.12],[.62,1,.12],[.58,1,.12],[.54,1,.12],[.5,1,.12],[.46,1,.12],[.42,1,.12],[.38,1,.12],[.35,1,.12],[.31,1,.12],[.27,1,.12],[.24,1,.12],[.21,1,.12],[.18,1,.12],[.16,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.14,1,.12],[.16,1,.12],[.18,1,.12],[.21,1,.12],[.24,1,.12],[.27,1,.12],[.31,1,.12],[.35,1,.12],[.38,1,.12],[.42,1,.12],[.46,1,.12],[.5,1,.12]],bergski_binnen:[[.75,1,.12],[.75,1,.12],[.75,1,.12],[.75,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.75,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.75,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.75,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.75,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.95,1,.12],[.74,1,.12],[.68,1,.12],[.61,1,.12],[.59,1,.12],[.34,1,.12],[.28,1,.12],[.24,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.24,1,.12],[.25,1,.12],[.25,1,.12],[.25,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.25,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.25,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.25,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.25,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.05,1,.12],[.26,1,.12],[.32,1,.12],[.39,1,.12],[.41,1,.12],[.66,1,.12],[.72,1,.12],[.76,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.76,1,.12]],bergski_stijf:[[.21,1,-.25],[.21,1,-.25],[.21,1,-.25],[.21,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[.21,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[.21,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[.21,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[.21,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[0,1,-.25],[.22,1,-.25],[.28,1,-.25],[.36,1,-.25],[.37,1,-.25],[.69,1,-.25],[.75,1,-.25],[.8,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.8,1,-.25],[.79,1,-.25],[.79,1,-.25],[.79,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[.79,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[.79,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[.79,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[.79,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[1,1,-.25],[.78,1,-.25],[.72,1,-.25],[.64,1,-.25],[.63,1,-.25],[.31,1,-.25],[.25,1,-.25],[.2,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.2,1,-.25]],zijslip_binnen:[[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.73,1,.12],[.68,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.68,1,.12],[.75,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.76,1,.12],[.71,1,.12],[.66,1,.12],[.66,1,.12],[.66,1,.12],[.65,1,.12],[.65,1,.12],[.64,1,.12],[.63,1,.12],[.61,1,.12],[.58,1,.12],[.55,1,.12],[.51,1,.12],[.53,1,.12],[.49,1,.12],[.45,1,.12],[.42,1,.12],[.39,1,.12],[.37,1,.12],[.36,1,.12],[.35,1,.12],[.35,1,.12],[.34,1,.12],[.34,1,.12],[.29,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.27,1,.12],[.32,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.32,1,.12],[.25,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.24,1,.12],[.29,1,.12],[.34,1,.12],[.34,1,.12],[.34,1,.12],[.35,1,.12],[.35,1,.12],[.36,1,.12],[.37,1,.12],[.39,1,.12],[.42,1,.12],[.45,1,.12],[.49,1,.12],[.53,1,.12],[.51,1,.12],[.55,1,.12],[.58,1,.12],[.61,1,.12],[.63,1,.12],[.64,1,.12],[.65,1,.12],[.65,1,.12],[.66,1,.12],[.66,1,.12],[.71,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12]],zijslip_mee:[[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.23,1,.12],[.29,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.29,1,.12],[.21,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.2,1,.12],[.26,1,.12],[.3,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.32,1,.12],[.33,1,.12],[.34,1,.12],[.36,1,.12],[.39,1,.12],[.42,1,.12],[.46,1,.12],[.5,1,.12],[.54,1,.12],[.58,1,.12],[.61,1,.12],[.64,1,.12],[.66,1,.12],[.67,1,.12],[.68,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.74,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.77,1,.12],[.71,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.71,1,.12],[.79,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.8,1,.12],[.74,1,.12],[.7,1,.12],[.69,1,.12],[.69,1,.12],[.69,1,.12],[.68,1,.12],[.67,1,.12],[.66,1,.12],[.64,1,.12],[.61,1,.12],[.58,1,.12],[.54,1,.12],[.5,1,.12],[.46,1,.12],[.42,1,.12],[.39,1,.12],[.36,1,.12],[.34,1,.12],[.33,1,.12],[.32,1,.12],[.31,1,.12],[.31,1,.12],[.31,1,.12],[.26,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12]],blad_stijf:[[.31,1,-.25],[.31,1,-.25],[.31,1,-.25],[.31,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.29,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.3,1,-.25],[.31,1,-.25],[.31,1,-.25],[.31,1,-.25],[.31,1,-.25]],blad_kijk:[[.31,1,.35],[.31,1,.35],[.31,1,.35],[.31,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.29,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.3,1,.35],[.31,1,.35],[.31,1,.35],[.31,1,.35],[.31,1,.35]],slingers_mee:[[.3,1,.12],[.35,1,.12],[.38,1,.12],[.67,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.67,1,.12],[.62,1,.12],[.43,1,.12],[.39,1,.12],[.32,1,.12],[.26,1,.12],[.2,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.22,1,.12],[.28,1,.12],[.35,1,.12],[.38,1,.12],[.67,1,.12],[.7,1,.12],[.72,1,.12],[.72,1,.12],[.72,1,.12],[.7,1,.12],[.67,1,.12],[.62,1,.12],[.43,1,.12],[.39,1,.12],[.32,1,.12],[.26,1,.12],[.2,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.22,1,.12],[.31,1,.12],[.72,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.74,1,.12],[.65,1,.12],[.62,1,.12],[.33,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.33,1,.12],[.38,1,.12],[.57,1,.12],[.61,1,.12],[.68,1,.12],[.74,1,.12],[.8,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.78,1,.12],[.72,1,.12],[.65,1,.12],[.62,1,.12],[.33,1,.12],[.3,1,.12],[.28,1,.12],[.28,1,.12],[.28,1,.12],[.3,1,.12],[.33,1,.12],[.38,1,.12],[.57,1,.12],[.61,1,.12],[.68,1,.12],[.74,1,.12],[.8,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.78,1,.12],[.69,1,.12],[.28,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.25,1,.12]],slingers_stijf:[[.3,1,-.25],[.35,1,-.25],[.38,1,-.25],[.67,1,-.25],[.7,1,-.25],[.72,1,-.25],[.72,1,-.25],[.72,1,-.25],[.7,1,-.25],[.67,1,-.25],[.62,1,-.25],[.43,1,-.25],[.39,1,-.25],[.32,1,-.25],[.26,1,-.25],[.2,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.22,1,-.25],[.28,1,-.25],[.35,1,-.25],[.38,1,-.25],[.67,1,-.25],[.7,1,-.25],[.72,1,-.25],[.72,1,-.25],[.72,1,-.25],[.7,1,-.25],[.67,1,-.25],[.62,1,-.25],[.43,1,-.25],[.39,1,-.25],[.32,1,-.25],[.26,1,-.25],[.2,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.22,1,-.25],[.31,1,-.25],[.72,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.74,1,-.25],[.65,1,-.25],[.62,1,-.25],[.33,1,-.25],[.3,1,-.25],[.28,1,-.25],[.28,1,-.25],[.28,1,-.25],[.3,1,-.25],[.33,1,-.25],[.38,1,-.25],[.57,1,-.25],[.61,1,-.25],[.68,1,-.25],[.74,1,-.25],[.8,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.78,1,-.25],[.72,1,-.25],[.65,1,-.25],[.62,1,-.25],[.33,1,-.25],[.3,1,-.25],[.28,1,-.25],[.28,1,-.25],[.28,1,-.25],[.3,1,-.25],[.33,1,-.25],[.38,1,-.25],[.57,1,-.25],[.61,1,-.25],[.68,1,-.25],[.74,1,-.25],[.8,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.82,1,-.25],[.78,1,-.25],[.69,1,-.25],[.28,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.18,1,-.25],[.25,1,-.25]],hockeystop_mee:[[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.21,1,.12],[.25,1,.12],[.28,1,.12],[.3,1,.12],[.32,1,.12],[.33,1,.12],[.34,1,.12],[.35,1,.12],[.37,1,.12],[.39,1,.12],[.42,1,.12],[.45,1,.12],[.48,1,.12],[.49,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.53,1,.12],[.58,1,.12],[.63,1,.12],[.71,1,.12],[.81,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.79,1,.12],[.75,1,.12],[.72,1,.12],[.7,1,.12],[.68,1,.12],[.67,1,.12],[.66,1,.12],[.65,1,.12],[.63,1,.12],[.61,1,.12],[.58,1,.12],[.55,1,.12],[.52,1,.12],[.51,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.5,1,.12],[.47,1,.12],[.42,1,.12],[.37,1,.12],[.29,1,.12],[.19,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12]],hockeystop_binnen:[[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.75,1,.12],[.72,1,.12],[.69,1,.12],[.66,1,.12],[.65,1,.12],[.64,1,.12],[.63,1,.12],[.62,1,.12],[.6,1,.12],[.58,1,.12],[.55,1,.12],[.52,1,.12],[.5,1,.12],[.48,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.52,1,.12],[.49,1,.12],[.45,1,.12],[.4,1,.12],[.33,1,.12],[.23,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.22,1,.12],[.25,1,.12],[.28,1,.12],[.31,1,.12],[.34,1,.12],[.35,1,.12],[.36,1,.12],[.37,1,.12],[.38,1,.12],[.4,1,.12],[.42,1,.12],[.45,1,.12],[.48,1,.12],[.5,1,.12],[.52,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.53,1,.12],[.48,1,.12],[.51,1,.12],[.55,1,.12],[.6,1,.12],[.67,1,.12],[.77,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12],[.78,1,.12]],draaislip_mee:[[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12],[.34,1,.12],[.34,1,.12],[.35,1,.12],[.36,1,.12],[.37,1,.12],[.39,1,.12],[.41,1,.12],[.44,1,.12],[.47,1,.12],[.5,1,.12],[.53,1,.12],[.56,1,.12],[.59,1,.12],[.61,1,.12],[.63,1,.12],[.64,1,.12],[.65,1,.12],[.66,1,.12],[.66,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.67,1,.12],[.66,1,.12],[.66,1,.12],[.65,1,.12],[.64,1,.12],[.63,1,.12],[.61,1,.12],[.59,1,.12],[.56,1,.12],[.53,1,.12],[.5,1,.12],[.47,1,.12],[.44,1,.12],[.41,1,.12],[.39,1,.12],[.37,1,.12],[.36,1,.12],[.35,1,.12],[.34,1,.12],[.34,1,.12],[.33,1,.12],[.33,1,.12],[.33,1,.12]],draaislip_binnen:[[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.62,1,.12],[.61,1,.12],[.6,1,.12],[.58,1,.12],[.56,1,.12],[.53,1,.12],[.5,1,.12],[.53,1,.12],[.5,1,.12],[.47,1,.12],[.44,1,.12],[.42,1,.12],[.4,1,.12],[.39,1,.12],[.38,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.37,1,.12],[.38,1,.12],[.39,1,.12],[.4,1,.12],[.42,1,.12],[.44,1,.12],[.47,1,.12],[.5,1,.12],[.48,1,.12],[.5,1,.12],[.53,1,.12],[.56,1,.12],[.58,1,.12],[.6,1,.12],[.61,1,.12],[.62,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12],[.63,1,.12]],bergop_mee:[[.18,1,.12],[.19,1,.12],[.19,1,.12],[.2,1,.12],[.2,1,.12],[.21,1,.12],[.23,1,.12],[.24,1,.12],[.26,1,.12],[.28,1,.12],[.31,1,.12],[.36,1,.12],[.37,1,.12],[.69,1,.12],[.75,1,.12],[.8,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.81,1,.12],[.74,1,.12],[.66,1,.12],[.57,1,.12],[.45,1,.12],[.61,1,.12],[.66,1,.12],[.71,1,.12],[.75,1,.12],[.79,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.82,1,.12],[.81,1,.12],[.81,1,.12],[.8,1,.12],[.8,1,.12],[.79,1,.12],[.77,1,.12],[.76,1,.12],[.74,1,.12],[.72,1,.12],[.69,1,.12],[.64,1,.12],[.63,1,.12],[.31,1,.12],[.25,1,.12],[.2,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.19,1,.12],[.26,1,.12],[.34,1,.12],[.43,1,.12],[.55,1,.12],[.39,1,.12],[.34,1,.12],[.29,1,.12],[.25,1,.12],[.21,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12],[.18,1,.12]],bergop_achter:[[.18,1,-.85],[.19,1,-.85],[.19,1,-.85],[.2,1,-.85],[.2,1,-.85],[.21,1,-.85],[.23,1,-.85],[.24,1,-.85],[.26,1,-.85],[.28,1,-.85],[.31,1,-.85],[.36,1,-.85],[.37,1,-.85],[.69,1,-.85],[.75,1,-.85],[.8,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.81,1,-.85],[.74,1,-.85],[.66,1,-.85],[.57,1,-.85],[.45,1,-.85],[.61,1,-.85],[.66,1,-.85],[.71,1,-.85],[.75,1,-.85],[.79,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.82,1,-.85],[.81,1,-.85],[.81,1,-.85],[.8,1,-.85],[.8,1,-.85],[.79,1,-.85],[.77,1,-.85],[.76,1,-.85],[.74,1,-.85],[.72,1,-.85],[.69,1,-.85],[.64,1,-.85],[.63,1,-.85],[.31,1,-.85],[.25,1,-.85],[.2,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.19,1,-.85],[.26,1,-.85],[.34,1,-.85],[.43,1,-.85],[.55,1,-.85],[.39,1,-.85],[.34,1,-.85],[.29,1,-.85],[.25,1,-.85],[.21,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85],[.18,1,-.85]],helikopter_achter:[[.5,1,-.85],[.49,1,-.85],[.49,1,-.85],[.48,1,-.85],[.48,1,-.85],[.47,1,-.85],[.47,1,-.85],[.46,1,-.85],[.45,1,-.85],[.44,1,-.85],[.44,1,-.85],[.43,1,-.85],[.42,1,-.85],[.41,1,-.85],[.4,1,-.85],[.4,1,-.85],[.39,1,-.85],[.39,1,-.85],[.39,1,-.85],[.39,1,-.85],[.39,1,-.85],[.39,1,-.85],[.4,1,-.85],[.4,1,-.85],[.41,1,-.85],[.42,1,-.85],[.42,1,-.85],[.43,1,-.85],[.44,1,-.85],[.45,1,-.85],[.45,1,-.85],[.46,1,-.85],[.47,1,-.85],[.47,1,-.85],[.48,1,-.85],[.49,1,-.85],[.49,1,-.85],[.5,1,-.85],[.5,1,-.85],[.51,1,-.85],[.51,1,-.85],[.52,1,-.85],[.53,1,-.85],[.53,1,-.85],[.54,1,-.85],[.55,1,-.85],[.55,1,-.85],[.56,1,-.85],[.57,1,-.85],[.58,1,-.85],[.58,1,-.85],[.59,1,-.85],[.6,1,-.85],[.6,1,-.85],[.61,1,-.85],[.61,1,-.85],[.61,1,-.85],[.61,1,-.85],[.61,1,-.85],[.61,1,-.85],[.6,1,-.85],[.6,1,-.85],[.59,1,-.85],[.58,1,-.85],[.57,1,-.85],[.56,1,-.85],[.56,1,-.85],[.55,1,-.85],[.54,1,-.85],[.53,1,-.85],[.53,1,-.85],[.52,1,-.85],[.52,1,-.85],[.51,1,-.85],[.51,1,-.85],[.5,1,-.85]],helikopter_stijf:[[.5,1,-.25],[.49,1,-.25],[.49,1,-.25],[.48,1,-.25],[.48,1,-.25],[.47,1,-.25],[.47,1,-.25],[.46,1,-.25],[.45,1,-.25],[.44,1,-.25],[.44,1,-.25],[.43,1,-.25],[.42,1,-.25],[.41,1,-.25],[.4,1,-.25],[.4,1,-.25],[.39,1,-.25],[.39,1,-.25],[.39,1,-.25],[.39,1,-.25],[.39,1,-.25],[.39,1,-.25],[.4,1,-.25],[.4,1,-.25],[.41,1,-.25],[.42,1,-.25],[.42,1,-.25],[.43,1,-.25],[.44,1,-.25],[.45,1,-.25],[.45,1,-.25],[.46,1,-.25],[.47,1,-.25],[.47,1,-.25],[.48,1,-.25],[.49,1,-.25],[.49,1,-.25],[.5,1,-.25],[.5,1,-.25],[.51,1,-.25],[.51,1,-.25],[.52,1,-.25],[.53,1,-.25],[.53,1,-.25],[.54,1,-.25],[.55,1,-.25],[.55,1,-.25],[.56,1,-.25],[.57,1,-.25],[.58,1,-.25],[.58,1,-.25],[.59,1,-.25],[.6,1,-.25],[.6,1,-.25],[.61,1,-.25],[.61,1,-.25],[.61,1,-.25],[.61,1,-.25],[.61,1,-.25],[.61,1,-.25],[.6,1,-.25],[.6,1,-.25],[.59,1,-.25],[.58,1,-.25],[.57,1,-.25],[.56,1,-.25],[.56,1,-.25],[.55,1,-.25],[.54,1,-.25],[.53,1,-.25],[.53,1,-.25],[.52,1,-.25],[.52,1,-.25],[.51,1,-.25],[.51,1,-.25],[.5,1,-.25]]}};var ys=new URL(".",document.currentScript.src).href,w1={rood:["#ee6a1f","#ffd9c2"],pool:["#f4f7fb","#b9c8dc"],zilver:["#8e9aad","#dfe5ee"],woestijn:["#e2b77c","#b07a4a"],zwart:["#3a4054","#e88a8a"],goud:["#f2b632","#9a6a00"],regenboog:["#ffffff","#ffffff"]},Yn="rood",Fe={},Je="squat",_u=!1,jr=!1,mo=!1,Zr=!0,ft=0,Ii=null;var On=!1,go=1,xu=1,Rn=null,kn=!1,nn=null,$r=null,vu=null,an=document.createElement("canvas");an.className="d3c";an.setAttribute("aria-hidden","true");var ct=null,Gt=null,Kr=0,hi=!1,yu=null;try{ct=new Cl({canvas:an,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{hi=!0}var ns=Math.min(2,devicePixelRatio||1);ct&&(ct.setPixelRatio(ns),ct.shadowMap.enabled=!0,ct.shadowMap.type=Ws,ct.toneMapping=js,ct.toneMappingExposure=1.04);an.addEventListener("webglcontextlost",i=>{i.preventDefault(),hi=!0,Nt.weg(),Nt.stuk&&Nt.stuk()});var ws=new si,Ct=new Ht(30,1,.1,260),lx=new Vs("#eef6ff","#b4c8e2",1.7),yn=new ai("#fff6ea",2.6);yn.position.set(-2.6,4.6,3.4);yn.castShadow=!0;{let i=(navigator.hardwareConcurrency||4)>4?2048:1024;yn.shadow.mapSize.set(i,i)}yn.shadow.radius=5;yn.shadow.normalBias=.02;Object.assign(yn.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:.5,far:12});ws.add(lx,yn,yn.target);var Lu="28",hx="29",ia=[["Hoog",14,2,2048],["Middel",9,1.5,1024],["Licht",5,1,1024]],U1="vosfit-3d",Mn=0,xs=!0;try{let i=JSON.parse(localStorage.getItem(U1)||"null");i&&Date.now()-i.d<14*864e5?i.n>=3?xs=!1:Mn=i.n:(navigator.deviceMemory||8)<=3&&(Mn=1);let e=new URLSearchParams(location.search).get("stijl");e==="oud"&&(xs=!1),e==="nieuw"&&(xs=!0)}catch{}var Xl=i=>{try{localStorage.setItem(U1,JSON.stringify({n:i,d:Date.now()}))}catch{}},bo=new si,Pn=new ai("#fff0d8",3.4);Pn.castShadow=!0;Pn.shadow.radius=3;Pn.shadow.normalBias=.012;Pn.shadow.bias=-4e-4;Object.assign(Pn.shadow.camera,{left:-2.6,right:2.6,top:2.4,bottom:-2.4,near:.5,far:14});bo.add(Pn,Pn.target);var Jl=new ht;ws.add(Jl);var Ro=new He(new Fa(1,64),new Rt({color:"#ffffff",roughness:1}));Ro.rotation.x=-Math.PI/2;Ro.position.y=-.004;Jl.add(Ro);var Zl=new He(new tn(12,12),new fs({opacity:.16}));Zl.rotation.x=-Math.PI/2;Zl.receiveShadow=!0;Jl.add(Zl);var Qi=13*Math.PI/180,vs=1.95,Vt=null,Qs=new ht,Mo=new ht,ux=i=>new Rt({color:i,roughness:.95});ct&&(Vt=f1(ws,ct,Qi),Qs=Vt.piste,Mo=Vt.ver,Qs.visible=Mo.visible=!1);var sa=[],jl=44,O1=(i,e,t)=>[-1,1,-1,1].map((n,s)=>{let r=new bt,a=new Float32Array((jl+1)*6),o=[];for(let l=0;l<jl;l++){let h=l*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}r.setAttribute("position",new Dt(a,3)),r.setIndex(o);let c=new He(r,new Kt({color:e,side:2,transparent:!0,opacity:t,depthWrite:!1}));return c.frustumCulled=!1,c.userData.sd=n,c.userData.b=s>1,c.renderOrder=1,i.add(c),c}),_o=O1(Qs,"#a9c1de",.45),dx=new Aa("#d9e8f7",16,46),fn=-1.12,Mu={mat:1,wd:2.2,r:.86,cy:.3,ky:.95,m:1.05,st:.8},T1={...Mu,v:-1.57,o:-.75,k:-1.57,n:-1.57},fu=[1,0,0,0],Gl=[1,1,0,0],A1=[0,1,1,0],pu=[0,0,0,1],fx=[0,0,1,0],Ms={marcheren:{k:fn,r:1.08,cy:.82},armcirkels:{k:-.6,wd:1.9,cy:.88,r:1.12,ky:1.1},heupcirkels:{k:-.35,r:1.08,cy:.82},lichtsquat:{k:fn,r:1.08,cy:.82},zijstappen:{k:0,m:.95,r:1.08,cy:.82},squat:{k:fn,b:.52,sa:Gl},muurzit:{k:fn,n:fn,b:.62,m:.95,muur:1,sa:fu},uitval:{k:fn,b:.5,m:1,sa:Gl},zijuitval:{k:0,b:1,m:1.02,br:1.7,sa:Gl},kuit:{k:fn,n:-2.75,sk:-2.75,b:.45,m:.8,r:1.1,cy:.86,sa:pu},vliegtuigje:{k:fn,n:fn,b:.85,br:1.5,m:1,wd:1.95,sa:A1,sk:-1.9},bruggetje:{...Mu,k:-1.3,n:-1.3,sa:A1},beenzij:{...T1,cy:.4,sh:1},plank:{...Mu,k:-1.3,n:-1.3,sb:[1,0,.8]},zijplank:{...T1,st:1.22,r:.95,cy:.55,sb:[.6,1,.4],sh:.8},eenbeen:{k:-.75,n:-.7,b:.75,br:1.5,wd:1.8,m:.8,r:1.08,cy:.84,sa:[0,1,0,.7],sh:1,sk:-2.5},schaats:{k:0,b:1,br:1.7,wd:2.2,m:1.05,sa:Gl,sh:.8},kniemuur:{k:-1.95,o:-1.95,n:-1.95,b:.62,m:.95,muur:-1,r:1.08,cy:.82,sa:pu,sk:-2.2},quadrek:{k:fn,n:fn,b:.55,m:.8,r:1.1,cy:.85,sa:fu},hamrek:{k:fn,n:fn,b:.8,br:1.5,mat:1,m:1.05,r:.86,cy:.42,ky:.95,wd:1.75,sa:fx},heuprek:{k:fn,n:fn,b:.62,br:1.35,mat:1,m:1,sa:fu},kuitrek:{k:-1.95,o:-1.95,n:-1.95,b:.72,br:1.4,m:1,muur:-1,r:1.1,cy:.82,wd:1.9,sa:pu,sk:-2.3}},vt=(i,e,t)=>{let n=i[e],s=Math.min(n.length-1.0001,Math.max(0,t*15)),r=s|0;return n[r]+(n[r+1]-n[r])*(s-r)},sn=zl.piste,Pt=()=>!!sn[Je],E1=new Rt({color:"#e3c9a6",roughness:1,emissive:"#e3c9a6",emissiveIntensity:.28}),R1=new Rt({color:"#a86f42",roughness:1}),px=new Rt({color:"#e5b33a",roughness:.95}),Wt={sa:{value:new at},sh:{value:0},sb:{value:new at},spier:{value:0},tijd:{value:0}},Qr={},er=new Dl,se=null,ke=null,C1=0;function mx(i,e){let t={};i.scene.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.frustumCulled=!1,s.material&&!t[s.material.name]&&(t[s.material.name]=s.material),s.material=t[s.material.name])});for(let[s,r]of Object.entries(t))r.metalness=0,Vt&&/^(helm|glas|gesp|skirand|skischoen|ski)$/.test(s)&&(r.envMap=Vt.spiegel,r.envMapIntensity=s==="glas"?.9:.45);let n=t.broek;return n.onBeforeCompile=s=>{s.uniforms.uS=Wt.spier,s.uniforms.uA=Wt.sa,s.uniforms.uH=Wt.sh,s.uniforms.uT=Wt.tijd,s.vertexShader=`attribute vec4 _spier;attribute float _heup;uniform vec4 uA;uniform float uH;varying float vS;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vS=min(1.,dot(_spier,uA)+_heup*uH);`),s.fragmentShader=`uniform float uS;uniform float uT;varying float vS;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float sp=smoothstep(.08,.85,vS)*uS;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.13,.02),sp);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.12,.01)*sp*(.35+.25*sin(uT*3.));`)},t.jas.onBeforeCompile=s=>{s.uniforms.uS=Wt.spier,s.uniforms.uT=Wt.tijd,s.uniforms.uB=Wt.sb,s.vertexShader=`attribute vec4 _romp;uniform vec4 uB;varying float vS;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vS=min(1.,dot(_romp,uB));`),s.fragmentShader=`uniform float uS;uniform float uT;varying float vS;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float sp=smoothstep(.08,.85,vS)*uS;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.13,.02),sp);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.12,.01)*sp*(.35+.25*sin(uT*3.));`)},t.vacht.onBeforeCompile=s=>{s.uniforms.uR=k1,s.vertexShader=`varying vec3 vO;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO=normal;`),s.fragmentShader=`uniform float uR;varying vec3 vO;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(uR>.5){float h=fract(.5+.33*vO.x+.2*vO.y);diffuseColor.rgb=.12+.88*clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}`)},{scene:i.scene,clips:i.animations,m:t}}var k1={value:0};function gx(i,e,t){let n=y1(t),s=$i(),r=Ci(s,0),a=Ci(s,1),o=Ci(So,0,1),c=Ci(So,1,1),l=Ci(Kl,0,1),h=Ci(Kl,1,1);i.scene.traverse(f=>{if(!f.isMesh)return;let b=f.material.name.replace(/\.\d+$/,"");f.frustumCulled=!1,f.castShadow=f.receiveShadow=!0,b==="vacht"?f.material=r:b==="pels"?(f.visible=!1,f.castShadow=!1,f.userData.lagen=1):b==="haar"?(f.material=o,f.userData.lagen=2):b==="sjaal"?(f.material=l,f.userData.lagen=3):n[b]?f.material=n[b]:console.warn("stof",b)});let d=(f,b,x)=>{f.onBeforeCompile=m=>{Object.assign(m.uniforms,{uS:Wt.spier,uT:Wt.tijd,uA:Wt.sa,uH:Wt.sh,uB:Wt.sb}),m.vertexShader=b+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vS=min(1.,`+x+");"),m.fragmentShader=`uniform float uS;uniform float uT;varying float vS;
`+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float sp=smoothstep(.08,.85,vS)*uS;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.13,.02),sp);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.12,.01)*sp*(.35+.25*sin(uT*3.));`)}};d(n.broek,`attribute vec4 _spier;attribute float _heup;uniform vec4 uA;uniform float uH;varying float vS;
`,"dot(_spier,uA)+_heup*uH"),n.jas=n.jas,d(n.jas,`attribute vec4 _romp;uniform vec4 uB;varying float vS;
`,"dot(_romp,uB)");let u={value:0};return n.huid.userData.spr=u,n.huid.onBeforeCompile=f=>{f.uniforms.uSp=u,f.uniforms.uNek=s.uNek,f.uniforms.uN=s.uN,f.vertexShader=`varying vec3 vH;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vH=position;`),f.fragmentShader=`varying vec3 vH;uniform float uSp;uniform float uNek;uniform mediump sampler3D uN;
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec2 g_=vec2(abs(vH.x)-.052,vH.y-HY);float wang=exp(-dot(g_,g_)/.0007)*step(0.,vH.z);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.33,.24),wang*.34);float nw=exp(-(vH.x*vH.x/.0042+(vH.y-HY-.012)*(vH.y-HY-.012)/.0005))*step(0.,vH.z);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45,.19,.08),uSp*nw*.75*smoothstep(.60,.70,texture(uN,vH*7.3).r));`.replace(/HY/g,bx))},s.uNek.value=u.nek=-i.scene.getObjectByName("hoofd_mens").position.y,n.huid.customProgramCacheKey=()=>"huidH",n.broek.customProgramCacheKey=()=>"broekH",n.jas.customProgramCacheKey=()=>"jasH",Object.assign(n,{_u:s,_m1:a,_h1:c,_s1:h}),{scene:i.scene,clips:i.animations,m:n,hd:!0}}var bx="uNek-.142",So=$i(.03),Kl=$i(.03);So.cW.value.set("#fff");_1(er);var _x=new Ki,xx=i=>Qr["+"+i]||(Qr["+"+i]=Promise.all([er.loadAsync(`${ys}hd/${i}.glb?v=${hx}`),...["jas_normal","jas_ao","broek_normal","broek_ao"].map(e=>_x.loadAsync(`${ys}hd/${i}_${e}.webp?v=${Lu}`).then(t=>(t.flipY=!1,t.anisotropy=8,t))),wx()]).then(([e,t,n,s,r])=>gx(e,i,[t,n,s,r])).catch(e=>{throw delete Qr["+"+i],e})),vx=i=>Qr[i]||(Qr[i]=er.loadAsync(`${ys}${i}.glb`).then(e=>mx(e,i)).catch(e=>{throw delete Qr[i],e})),P1=i=>{let e=Ll(i.scene),t=new Wa(e),n={};i.clips.forEach(h=>{n[h.name]=t.clipAction(h).setLoop(eo,1/0)});let s={};e.traverse(h=>{s[h.name]=h});let r=new ht,a=new He(new tn(1.05,1.75),E1),o=new He(new tn(1.05,.11),R1);a.position.y=.875,o.position.set(0,.055,.004),E1.side=R1.side=2,a.receiveShadow=!0,r.add(a,o),r.visible=!1;let c=new He(new bn(.66,.014,1.98),px);c.position.y=.004,c.receiveShadow=!0,c.visible=!1,e.add(c),e.add(r),(i.hd?bo:ws).add(e);let l=[];if(i.hd){let h=[];e.traverse(d=>{d.userData.lagen&&h.push(d)});for(let d of h){let u=Ol(d,d.userData.lagen===2?i.m._h1:d.userData.lagen===3?i.m._s1:i.m._m1);u.userData.van=d,l.push(u)}}return{hd:!!i.hd,schil:l,wand:r,kleedje:c,lijf:Fe.lijf,o:e,mix:t,act:n,n:s,m:i.m,nu:null}},Wl=(i,e)=>{i.nu!==e&&(i.mix.stopAllAction(),i.act[e].reset().play(),i.nu=e)},$l="",Li={},es=(i=Je)=>xs&&!Ms[i];async function ea(i,e=es()){let t=(e?"+":"")+i;if(Li[t])return Li[t];let n;try{n=await(e?xx(i):vx(i))}catch(a){if(e)return ea(i,!1);throw a}if(Li[t])return Li[t];let s=Fe;Fe={...Fe,lijf:i};let r={A:P1(n),B:P1(n),hd:e,k:t};if(Fe=s,r.A.o.visible=r.B.o.visible=!1,e)for(let a of[r.A,r.B])G1(a);return Li[t]=r}function Su(i){se&&se!==i.A&&(se.o.visible=ke.o.visible=!1),se=i.A,ke=i.B,se.o.visible=!0,$l=se.lijf,tr=!!i.hd,Tx(tr?ts:To)}var tr=!1,I1=()=>$l!==Fe.lijf||!se||tr!==es()&&!(es()&&!Li["+"+Fe.lijf]&&wu),wu=!1;async function Tu(){let i=Fe.lijf,e=++C1,t=es(),n=await ea(i,t);if(e!==C1)return!1;t!==n.hd?wu=!0:t&&(wu=!1);let s=Math.min(n.hd?ia[Mn][2]:Cu?1.5:2,devicePixelRatio||1);return Su(n),s!==ns&&(ns=s,Gt&&Ss()),!0}function yx(){let i=se.m,e=(o,c)=>i[o]&&c&&i[o].color.set(c),t=Fe.hoofd!=="mens",n=Pt()||Je==="ik"&&Zr,s=Fe.op==="bril",r=n&&!s,a=Fe.jas==="#ffcf3f"||Fe.jas==="#e9edf3";e("jas",Fe.jas),i.jas.color.lerp(new ve("#10182a"),.16),e("broek",Fe.broek),e("helm",Fe.helm),e("lens",Fe.glas),i.lens.color.lerp(new ve("#2b3a78"),.25),e("haar2",Fe.haar),e("pool",Fe.stok),Kl.cV.value.set(Fe.sjaal||"#d8324f"),e("rugzak",Fe.rugzak),e("logo",a?"#1b2a4a":"#f4f6fa"),e("lid",Yn==="regenboog"?"#e2504a":(bs[Yn]||bs.rood)[0]),So.cV.value.set(Fe.haar||"#6b4226"),i._ski!==Fe.ski&&Fe.ski&&(i._ski=Fe.ski,uu(Fe.ski,i.skitop.map)),kl(i._u,Yn),i._u.uBoog.value=Yn==="regenboog"?1:0,i._u.uHelm.value=r&&t?1:0,i.huid.userData.spr.value=Fe.sproeten?1:0;for(let o of[se,ke]){let c=(l,h)=>{o.n[l]&&(o.n[l].visible=!!h)};c("kop",t),c("gezicht",t),c("hoofd_mens",!t),c("haar_kort",!t&&!r),c("staartjes",!t&&Fe.kapsel==="staartjes"),c("haar_lang",!t&&Fe.kapsel==="lang"),c("baard",!t&&Fe.baard),c("bril_mens",!t&&Fe.bril),c("bril_vos",t&&Fe.bril),c("helm",r),c("skibril",n),c("sjaal",Fe.sjaal),c("rugzak",Fe.rugzak);for(let l of o.schil)l.visible=l.userData.van.name==="kop_schil"?t:l.userData.van.visible;for(let l of["L","R"])c("ski"+l,Pt()),c("stok"+l,Pt()&&sn[Je].stok);Mx(o,r,t)}}var L1=new O(0,.158,0);function Mx(i,e,t){for(let n of["helm","skibril"]){let s=i.n[n];if(!s)continue;s.userData.p||(s.userData.p=s.position.clone(),s.userData.s=s.scale.clone());let r=(n==="skibril"&&e?1.1:1)*(t?1:ql[0]);s.scale.copy(s.userData.s).multiplyScalar(r),s.position.copy(s.userData.p).sub(L1).multiplyScalar(r).add(L1),t||(s.position.y+=ql[1],s.position.z+=ql[2])}}var ql=[.9,0,0];function wo(){if(!se)return;if(se.hd)return yx();let i=se.m,e=(a,o)=>i[a]&&o&&i[a].color.set(o),t=Fe.hoofd!=="mens",n=Pt()||Je==="ik"&&Zr,s=w1[Yn]||w1.rood;k1.value=Yn==="regenboog"?1:0,e("jas",Fe.jas),e("accent",Fe.jas==="#ffcf3f"||Fe.jas==="#e9edf3"?"#1b2a4a":"#ffffff"),e("broek",Fe.broek),e("helm",Fe.helm),e("glas",Fe.glas),e("haar",Fe.haar),e("ski",Fe.ski),e("stok",Fe.stok),e("sjaal",Fe.sjaal),e("rugzak",Fe.rugzak),e("vacht",s[0]),e("oorin",s[1]),e("hand",t||Pt()?"#20283d":"#f0c3a0"),e("kraag",t?"#d8324f":"#ffffff");let r=!Ms[Je];for(let a of[se,ke]){let o=(c,l)=>{a.n[c]&&(a.n[c].visible=!!l)};o("hoofd_vos",t),o("hoofd_mens",!t),o("oren",t&&Yn!=="woestijn"),o("oren_groot",t&&Yn==="woestijn"),o("helm",n&&(Fe.op!=="bril"||!Pt()||!0)),o("haar_kort",!t&&!n),o("staartjes",!t&&Fe.kapsel==="staartjes"),o("haar_lang",!t&&Fe.kapsel==="lang"),o("bril_mens",!t&&Fe.bril),o("bril_vos",t&&Fe.bril),o("baard",!t&&Fe.baard),o("sproeten",!t&&Fe.sproeten),o("sjaal",r&&Fe.sjaal),o("kraag",!(r&&Fe.sjaal));for(let c of["L","R"])o("schoen"+c,!Pt()),o("skischoen"+c,Pt()),o("schacht"+c,Pt());o("rugzak",r&&Fe.rugzak);for(let c of["skiL","skiR"])o(c,Pt());for(let c of["stokL","stokR"])o(c,Pt()&&sn[Je].stok)}}var Au=i=>{let e=Ms[Je];return i==="achter"?e?(e.v||0)+Math.PI:Math.PI:i==="schuin"||i==="begin"&&!e?Pt()?/^(stokinzet|hockeystop|draaislip|bergski|zijslip|bergop|blad|slingers)$/.test(Je)?-.16:-.42:-.25:i==="opzij"?e&&e.o!==void 0?e.o:fn:i==="voren"?e&&e.v||0:i==="naast"?e&&e.n||0:i==="spier"?e&&e.sk!==void 0?e.sk:null:e?e.k:-.25};function ta(){if(!se)return;let i=Pt(),e=Ms[Je],t=!!(e&&e.b||e&&e.st)&&mo;Cn.thuis.visible=!i,Qs.visible=Mo.visible=i,Cn.OMG&&Cn.OMG.boog&&(Cn.OMG.boog.visible=i&&na&&!Rx());let n=i&&kn&&Rn&&!!ke.act[Je+"_"+Rn];se.o.rotation.x=ke.o.rotation.x=i?Qi:0,ws.fog=i&&!se.hd?dx:null,ke.o.visible=t||!!n;let s=/^(meisje|jongen)$/.test(Fe.lijf)?.8:1,r=t&&!e.st?e.b*s:0,a=t&&e.n||0,o=Math.cos(a)*r,c=-Math.sin(a)*r;se.o.position.set(-o,t&&e.st?e.st:0,-c),ke.o.position.set(o,0,c),n&&(se.o.position.set(-1.02,0,0),ke.o.position.set(1.02,0,0));for(let u of[se,ke]){let f=e&&e.muur;u.wand.visible=!!f,f&&(u.wand.position.z=zl.muur[u.lijf][Je]+(f>0?-.004:.004),u.wand.rotation.y=f>0?0:Math.PI),u.kleedje.visible=!!(e&&e.mat)}let l=e?Je:i?Rn&&!kn&&se.act[Je+"_"+Rn]?Je+"_"+Rn:Je:"zwaai",h=se.nu?se.act[se.nu].time:0,d=se.nu&&se.nu.split("_")[0]===l.split("_")[0];if(Wl(se,l),d&&(se.act[l].time=h),n&&ke.act[Je+"_"+Rn]&&(Wl(ke,Je+"_"+Rn),ke.act[ke.nu].time=se.act[l].time),t&&Wl(ke,Je+"fout"),t&&(se.act[Je].time=0,ke.act[Je+"fout"].time=0),Cn.mat.scale.setScalar(t&&!e.st?e.b+.75:e?e.m||.86:.62),Wt.spier.value=e&&jr||i&&nn&&nn.spier?1:0,i&&nn&&nn.spier&&(Wt.sa.value.set(...nn.spier.sa||[0,0,0,0]),Wt.sh.value=nn.spier.sh||0,Wt.sb.value.set(...nn.spier.sb||[0,0,0],0)),e&&(Wt.sa.value.set(...e.sa||[0,0,0,0]),Wt.sh.value=e.sh||0,Wt.sb.value.set(...e.sb||[0,0,0],0)),i){let u=sn[Je];if(sa.forEach(f=>f.visible=!!u.bult),u.bult){let f=u.T*vs/4;sa.forEach(b=>b.scale.set(1.15,u.bult/.22,f))}}}var Sx=new Oa(Array.from({length:14},(i,e)=>{let t=1-e/13;return new Ue(Math.max(1e-4,t),.22*Math.cos(t*Math.PI/2)**2)}),28),B1=(i,e)=>Array.from({length:14},()=>{let t=new He(Sx,e);return t.receiveShadow=!0,t.visible=!1,i.add(t),t});sa=B1(Qs,ux("#d9e5f5"));var To={S:ws,OMG:Vt,piste:Qs,berg:Mo,sporen:_o,bulten:sa,thuis:Jl,mat:Ro,zon:yn},Cn=To,ts=null,mu=null,wx=()=>mu||(mu=v1(bo,ct,Qi,ys+"hd/",Lu).then(i=>{let e=new ht,t=Ro.clone(),n=Zl.clone();return t.material=new Rt({color:"#f3f6fb",roughness:1}),n.material=new fs({opacity:.22}),e.add(t,n),bo.add(e),ts={S:bo,OMG:i,piste:i.piste,berg:i.ver,sporen:O1(i.piste,"#7f9cc8",.42),bulten:B1(i.piste,i.sneeuw(!0)),thuis:e,mat:t,zon:Pn},i.licht(Mn),z1(),ts}).catch(i=>{throw mu=null,i})),z1=()=>{let i=ia[Mn][3];Pn.shadow.mapSize.set(i,i),Pn.shadow.map&&(Pn.shadow.map.dispose(),Pn.shadow.map=null)};function Tx(i){Cn!==i&&(Cn=i,Vt=i.OMG,Qs=i.piste,Mo=i.berg,_o=i.sporen,sa=i.bulten,i.S.add(nr.g,Ao.g),ct&&(ct.toneMapping=i===To?js:qa,ct.toneMappingExposure=i===To?1.04:1.12))}function Eu(){if(Nt._cam){let i=Nt._cam;Ct.position.set(i[0],i[1],i[2]),Ct.lookAt(i[3],i[4],i[5]),Ct.updateMatrixWorld()}if(Cn===ts){let i=se.n.heup;i&&(i.getWorldPosition(Vl),Vl.y-=.3),Pn.target.position.copy(Vl),Pn.position.copy(Vl).addScaledVector(b1,6);let e=Pt();Cn.OMG.ver.visible=e,Vt.hoogte(ct.domElement.height/(2*Math.tan(Ct.fov*Math.PI/360)))}ct.render(Cn.S,Ct)}var Vl=new O,Ax=()=>{for(let i in Li)if(Li[i].hd)for(let e of[Li[i].A,Li[i].B])G1(e)},G1=i=>{i.schil.forEach(e=>{e.count=ia[Mn][1],e.receiveShadow=Mn===0}),i.m._u.uLagen.value=So.uLagen.value=Kl.uLagen.value=ia[Mn][1]};function Ru(i,e){Mn=i,Ax(),_t&&_t.lagen&&_t.lagen(),ts&&(ts.OMG.licht(i),z1()),Cn===ts&&(ns=Math.min(ia[i][2],devicePixelRatio||1)),Gt&&Ss(),e&&Xl(i)}async function V1(){if(xs=!1,Xl(3),ns=Math.min(1.5,devicePixelRatio||1),await Tu()){let i=se.nu;wo(),ta(),Ss()}}var nr=cu(ws,Qi),Ao=cu(ws,Qi),Hl={},D1=(i,e=es())=>Hl[(e?"+":"")+i]||(Hl[(e?"+":"")+i]=Promise.all([er.loadAsync(`${ys}${i}-fouten.glb`),ea(i,e)]).then(([t,n])=>{for(let s of[n.A,n.B])t.animations.forEach(r=>{s.act[r.name]=s.mix.clipAction(r).setLoop(eo,1/0)});return!0}).catch(t=>{throw delete Hl[i],delete Hl["+"+i],t})),xo=null;an.addEventListener("pointerdown",i=>{xo=i.clientX,Ii=null;try{an.setPointerCapture(i.pointerId)}catch{}});an.addEventListener("pointermove",i=>{xo!==null&&(ft-=(i.clientX-xo)*.011,xo=i.clientX,yu&&yu())});["pointerup","pointercancel"].forEach(i=>an.addEventListener(i,()=>{xo=null}));function Ss(){if(!Gt||!ct)return;ct.getPixelRatio()!==ns&&ct.setPixelRatio(ns);let i=Gt.clientWidth,e=Gt.clientHeight;!i||!e||(ct.setSize(i,e,!1),Ct.aspect=i/e,Ct.updateProjectionMatrix(),_t&&_t.beeld(i,e))}var fo=new ResizeObserver(Ss),_t=null,H1=null,Pi=!1,vo=0,Ex=()=>(_t&&_t.hd&&!xs&&(_t=null),_t||(_t=xs?Bl(ct,er,ys+"hd/flits.glb?v="+Lu,!0,()=>ia[Mn][1]):Bl(ct,er,ys+"vos.glb"))),Yl=0,$s=performance.now(),Cu=!1,li=0,Yr=0,Jr=$s,Un=0;function Pu(i){if(!Gt){Kr=0;return}Kr=requestAnimationFrame(Pu);let e=i-$s,t=Math.max(0,Math.min(.1,e/1e3));if($s=i,e>600?(Yr=0,Jr=i):Yr++,i-Jr>2500){let s=Yr*1e3/(i-Jr);if(Nt.fps=s,Yr=0,Jr=i,tr&&!Pi)s<27&&!Nt.altijd&&i-Yl>4e3?++Un>=2&&(Un=0,Mn<2?Ru(Mn+1,!0):s<25?V1():Xl(2)):Un=0;else if(Pi&&_t&&_t.hd)if(s<27&&!Nt.altijd&&i-Yl>4e3){if(++Un>=2){if(Un=0,Mn<2)Ru(Mn+1,!0);else if(s<22){Xl(3),xs=!1;let r=Gt,a=H1;_t=null,Nt.mountVos(r,a);return}}}else Un=0;else if(s<24){if(Un++,Un>=1&&!Cu)Cu=!0,Vt&&Vt.licht(),yn.shadow.mapSize.set(512,512),yn.shadow.map&&(yn.shadow.map.dispose(),yn.shadow.map=null),Un=0;else if(Un>=2&&ns>1)ns=1,ct.setPixelRatio(1),Ss(),Un=0;else if(Un>=3&&s<9&&!Nt.altijd){hi=!0,Nt.weg(),Nt.stuk&&Nt.stuk();return}}else Un=0}if(Pi){vo+=t,vo>5&&Math.abs(ft)>.001&&(ft=Math.atan2(Math.sin(ft),Math.cos(ft)),ft-=ft*Math.min(1,t*2.5)),_t.kijk(ft),On||_t.tik(t),W1();return}if(!se)return;let n=On?0:t*(_u?.35:xu);if($r!==null&&!On&&se.nu){let s=se.act[se.nu].getClip().duration,r=se.act[se.nu].time,a=(($r*s-r)%s+s)%s;if(a<=n||a>s-.004){n=a>s-.004?0:a,On=!0,$r=null;let o=vu;vu=null,o&&setTimeout(o,0)}}if(se.mix.update(n),ke.o.visible&&(kn&&ke.nu&&(ke.act[ke.nu].time=se.act[se.nu].time/se.act[se.nu].getClip().duration*ke.act[ke.nu].getClip().duration),ke.mix.update(kn?0:n)),Wt.tijd.value=i/1e3,Pt()){let s=sn[Je];if(s.w){let r=se.act[se.nu].time,a=((r-n)%s.T+s.T)%s.T;Eo+=r>=a?vt(s,"w",r)-vt(s,"w",a):s.w[s.w.length-1]-vt(s,"w",a)+vt(s,"w",r)}else Eo+=n*vs}Ii!==null&&(ft+=(Ii-ft)*Math.min(1,t*7),Math.abs(Ii-ft)<.002&&(ft=Ii,Ii=null)),Iu(t),q1(n,i/1e3),Nt.opTik&&Nt.opTik(Nt.stand()),Eu()}var na=!1,W1=()=>{let i=ct.toneMapping,e=ct.toneMappingExposure;ct.toneMapping=js,ct.toneMappingExposure=_t.hd?1:1.04,ct.render(_t.S,_t.C),ct.toneMapping=i,ct.toneMappingExposure=e},Rx=()=>Pt()&&kn&&Rn,yo=(i,e)=>{let t=zl.fout[i]||sn[i]&&sn[i].druk;if(!t)return null;let n=e*(t.length-1),s=Math.min(t.length-2,n|0),r=n-s;return t[s].map((a,o)=>a+(t[s+1][o]-a)*r)};function q1(i,e){if(!Pt()||!se.nu){nr.g.visible=Ao.g.visible=!1;return}let n=se.act[se.nu],s=n.time/n.getClip().duration;nn&&(nn.dt=Math.max(.001,i)),nr.update(se,nn,yo(se.nu,s),e),Ao.update(ke,nn&&ke.o.visible?{...nn,markFout:!0}:null,ke.nu&&yo(ke.nu,s),e);let r=sn[Je];if(i>0&&Vt){let a=Math.min(.999,s+.012),o=r.w?Math.hypot(vt(r,"w",a*r.T)-vt(r,"w",s*r.T),vt(r,"x",a*r.T)-vt(r,"x",s*r.T))/(.012*r.T):vs,c=r.psi?vt(r,"psi",s*r.T):Math.atan2(r.A*6.283/r.T*Math.cos(6.283*s),vs),l=yo(se.nu,s)||[.5,1,0],h;if(r.w){let f=vt(r,"x",a*r.T)-vt(r,"x",s*r.T),b=vt(r,"w",a*r.T)-vt(r,"w",s*r.T);h=Math.hypot(f,b)<.002?0:Math.abs(Math.sin(c-Math.atan2(f,b)))}else h=Math.abs(Math.sin(6.283*s))*Math.min(1,r.A*39.5/r.T/r.T/4.8)*.55;let d=Math.min(1.3,o*h*.62)*l[1],u=se.o.position.x+(r.x?vt(r,"x",s*r.T):r.A*Math.sin(6.283*s));Vt.spatten(i,[{x:u,z:.05+se.o.position.z,r:c}],d>.12?d:0,r.x?0:Math.sin(6.283*s)*1.2*d,r.x?o*h*.8:.5,o)}}function Iu(){let e,t,n;if(Pt()){let o=sn[Je],c=o.T,l=o.A;if(ke.o.visible){let u=o.bult?0:ft;[[se,-1.08],[ke,1.08]].forEach(([f,b])=>{let x=Math.cos(u)*b,m=-Math.sin(u)*b*1.05;f.o.position.set(x,-m*Math.tan(Qi),m)})}li=se.act[se.nu].time,Vt&&Vt.scroll(Eo,Ct),_o.forEach(u=>{u.visible=!u.userData.b||ke.o.visible;let f=u.userData.b?ke.o:se.o;u.position.x=f.position.x,u.position.z=f.position.z/Math.cos(Qi)}),o.w?_o.forEach(u=>{let f=u.geometry.attributes.position,b=o.w[o.w.length-1],x=vt(o,"w",li),m=null;for(let p=0;p<=jl;p++){let _=li-p*.14,A=0;for(;_<0;)_+=o.T,A++;let M=vt(o,"w",_)-A*b-x,T=vt(o,"x",_),v=vt(o,"psi",_),g=Math.min(o.T-.001,_+.05),w=Math.max(0,_-.05),D=vt(o,"x",g)-vt(o,"x",w),R=vt(o,"w",g)-vt(o,"w",w),C=Math.hypot(D,R),F=C<.002?0:Math.abs(Math.sin(v-Math.atan2(D,R))),P=.035+.52*F*F,B=T+u.userData.sd*.12*Math.cos(v),z=M-u.userData.sd*.12*Math.sin(v),I=C<.002?1:R/C,N=C<.002?0:-D/C;f.setXYZ(p*2,B-I*P,-.003,z-N*P),f.setXYZ(p*2+1,B+I*P,-.003,z+N*P)}f.needsUpdate=!0}):_o.forEach(u=>{let f=u.geometry.attributes.position,b=2*Math.PI/c;for(let x=0;x<=jl;x++){let m=-x*.22,p=li+m/vs,_=l*Math.sin(b*p)+u.userData.sd*.12;f.setXYZ(x*2,_-.035,-.003,m),f.setXYZ(x*2+1,_+.035,-.003,m)}f.needsUpdate=!0}),o.bult&&sa.forEach((u,f)=>{let b=c/2,x=Math.floor(li/b)-10+f;u.position.set(0,-.004,(x*b-li)*vs)});let h=ke.o.visible;e=(h?6.9+.7*Math.abs(Math.sin(ft)):5.9)*Math.max(1,(h?1.1:1)/Ct.aspect),t=1,n=1.65*.6,t+=(1-Math.cos(ft))*1.1;let d=-Math.cos(ft)*e*Math.tan(Qi);t=Math.max(t,d+1)}else if(Je==="ik")e=1.65*2.75*Math.max(1,.62/Ct.aspect),t=1.65*.66,n=1.65*.56;else{let o=ke.o.visible,c=Ms[Je],l=o&&!c.st&&/^(meisje|jongen)$/.test(Fe.lijf)?.8:1;o&&c.st?(e=1.65*2.35*Math.max(1,c.wd/2.08/Ct.aspect)*(c.st>1?1.3:1.02),n=c.st>1?1.02:.78,t=c.st>1?1.5:1.35):(e=1.65*2.35*(c.r||1)*Math.max(1,(o?c.b*2+(c.br||1.2):Math.max(c.wd||1.79,(c.m||.86)*1.87))/2.08/(c.r||1)/Ct.aspect)*l,e*=c.cy?1:go,t=c.ky||1.65*.72,n=(c.cy||1.65*.47)-(o?1.65*.05:0))}let s=Pt()?sn[Je].x?vt(sn[Je],"x",li)*.7:sn[Je].A*.62*Math.sin(2*Math.PI*li/sn[Je].T):0,r=Cn===ts&&Pt()?26:30;Ct.fov!==r&&(Ct.fov=r,Ct.updateProjectionMatrix());let a=s;if(r===26){let o=ke.o.visible;e=(o?8+.8*Math.abs(Math.sin(ft)):5.8)*Math.max(1,(o?Je==="vliegtuig"?1.36:1.1:.98)/Ct.aspect),a=s/(sn[Je].x?.7:.62)*(o?.6:Ct.aspect<1.3?.85:.6),t=-Math.cos(ft)*e*Math.tan(Qi)+1.08+.175*(1-Math.cos(ft))+Math.abs(Math.sin(ft))*.1,n=o?.8:.96}if(Ct.position.set(a+Math.sin(ft)*e,t,Math.cos(ft)*e),Ct.lookAt(a,n,0),r===26&&(Ct.updateMatrixWorld(),Vt.scroll(Eo,Ct)),Cn===To)yn.position.x=s-2.6,yn.target.position.x=s;else if(Pt()&&Vt.boog.visible){let o=sn[Je],c=li;if(o.w){let l=o.w[o.w.length-1],h=vt(o,"w",c);Vt.lijn(d=>{let u=c+d,f=0;for(;u>=o.T;)u-=o.T,f++;return[vt(o,"x",u),vt(o,"w",u)+f*l-h]},o.T)}else Vt.lijn(l=>[o.A*Math.sin(2*Math.PI*(c+l)/o.T),l*vs],o.T)}}var Eo=0,po=0,gu=0,_s=null;function N1(i,e,t){let n={hdNu:tr,boogAan:na,A:se,B:ke,K:Fe,vos:Yn,tab:Je,spier:jr,naast:mo,helm:Zr,az:ft,dicht:go,skiT:li,fout:Rn,verg:kn,uit:nn};Rn=e.fout||null,kn=!!e.verg,nn=e.uitleg||null,nr.g.visible=Ao.g.visible=!1,Vt&&Vt.schoon(),Su(i),Fe=e.K,Yn=e.vos,Je=e.mode,na=!!e.boog,jr=mo=!1,Zr=e.helm!==!1,go=1,wo(),ta();let s=e.beweging||(Pt()?se.nu:Ms[Je]?Je:"zwaai");e.beweging&&Wl(se,s),e.spier&&(jr=!0,Wt.spier.value=1);let r=se.act[s];r.time=(e.t%r.getClip().duration+r.getClip().duration)%r.getClip().duration,se.mix.update(0),ke.o.visible&&ke.nu&&Pt()&&(ke.act[ke.nu].time=r.time,ke.mix.update(0)),ft=e.az!==void 0?e.az:Au("begin"),nn&&q1(0,.3);let a=t.width,o=t.height,c=ct.getPixelRatio();ct.getPixelRatio()!==1&&ct.setPixelRatio(1),(an.width!==a||an.height!==o)&&ct.setSize(a,o,!1),Ct.aspect=a/o,Ct.updateProjectionMatrix(),Iu(),Eu();let l=t.getContext("2d");if(l.clearRect(0,0,a,o),l.drawImage(an,0,0,a,o),{K:Fe,vos:Yn,tab:Je,spier:jr,naast:mo,helm:Zr,az:ft,dicht:go,skiT:li,fout:Rn,verg:kn,uit:nn,boogAan:na}=n,nr.g.visible=Ao.g.visible=!1,n.A){if(Su({A:n.A,B:n.B,hd:n.hdNu}),!Ms[Je]||se.act[Je]){wo();let h=se.nu&&se.act[se.nu].time;ta(),se.nu&&(se.act[se.nu].time=h)}}else i.A.o.visible=i.B.o.visible=!1,se=ke=null,$l="";Gt&&(ct.setPixelRatio(c),Ss(),Iu(),Eu())}var Nt={get kapot(){return hi},get vak(){return Gt},get duo(){return!!_s},fps:0,altijd:!1,stuk:null,kan:i=>!!(Ms[i]||sn[i]),async mountVos(i,e){if(hi)return!1;Nt.duoWeg();let t=++po,n=Ex();try{await n.laad()}catch{if(!n.hd)return!1;_t=n=Bl(ct,er,ys+"vos.glb");try{await n.laad()}catch{return _t=null,!1}}return t!==po||hi?!1:(Gt&&Gt!==i&&Nt.weg(!0),Pi=!0,H1=e,Yl=performance.now(),On=!!e.stil,ft=0,Ii=null,n.zet({...e,rust:On}),Gt=i,n.beeld(i.clientWidth||1,i.clientHeight||1),an.style.pointerEvents="none",i.appendChild(an),i.classList.add("is3d"),fo.disconnect(),fo.observe(i),Ss(),On&&n.tik(0),e.dans&&n.dans(),$s=performance.now(),Yr=0,Jr=$s,Kr||(Kr=requestAnimationFrame(Pu)),!0)},zetVos(i){_t&&Pi&&_t.zet(i)},aai(){return!Pi||!Gt||On?!1:(vo=9,_t.aai(),!0)},dans(){return!Pi||!Gt||On?!1:(vo=9,_t.dans(),!0)},draai(i){Pi&&(vo=0,ft-=i)},get _vos(){return _t},_vosBeeld(i){return ft=i,_t.kijk(ft),_t.tik(0),W1(),an.toDataURL()},get vosSlaapt(){return!!(Pi&&_t&&_t.slaapt)},async mount(i,e){if(hi)return!1;Pi=!1,Nt.duoWeg();let t=++po;Rn=null,kn=!1,nn=null,na=!1,xu=1,Yl=performance.now(),Nt.zet({...e,kant:0},!0),Ii=null,_u=!!e.traag;try{if(I1()&&!await Tu())return!1}catch{return!1}return t!==po||hi?!1:(Gt&&Gt!==i&&Nt.weg(!0),Gt=i,yu=e.bijDraai||null,go=e.dicht?.84:1,ft=Au(e.kant||"begin"),an.style.pointerEvents=e.vast?"none":"",wo(),ta(),se.act[se.nu].time=0,i.appendChild(an),i.classList.add("is3d"),fo.disconnect(),fo.observe(i),Ss(),$s=performance.now(),Yr=0,Jr=$s,Kr||(Kr=requestAnimationFrame(Pu)),!0)},weg(i){i||po++,Gt&&(Gt.classList.remove("is3d"),an.remove(),fo.disconnect(),Gt=null)},async zet(i,e){if(i.K&&(Fe=i.K),i.vos&&(Yn=i.vos),i.mode&&(Je=i.mode),"traag"in i&&(_u=i.traag),"spier"in i&&(jr=i.spier),"naast"in i&&(mo=i.naast),"helm"in i&&(Zr=i.helm),"stil"in i&&(On=i.stil,$r=null),"tempo"in i&&(xu=i.tempo),"uitleg"in i&&(nn=i.uitleg),"fout"in i&&(Rn=i.fout),"verg"in i&&(kn=i.verg),"boog"in i&&(na=i.boog),e)return;if(i.kant){let s=Au(i.kant);s!==null&&(Ii=s)}if(Gt&&I1())try{if(!await Tu())return}catch{return}let t=se&&se.nu,n=t&&!("naast"in i&&i.naast)?se.act[t].time:0;wo(),ta(),se&&se.nu===t&&!ke.o.visible&&(se.act[t].time=n)},stand(){if(!se||!se.nu)return null;let i=se.act[se.nu],e=i.getClip().duration,t=i.time/e,n=kn&&ke.nu?ke.nu:se.nu;return{u:t,uB:kn&&ke.nu?ke.act[ke.nu].time/ke.act[ke.nu].getClip().duration:null,mt:[se.nu,ke.nu,se.act[se.nu].weight,ke.nu?ke.act[ke.nu].isRunning():0],T:e,stil:On,voor:Math.cos(ft)>0,druk:yo(se.nu,t),drukB:kn&&ke.nu?yo(ke.nu,t):null,rood:nr.st.rood,borst:nr.st.borst}},coach(){if(!se||!se.nu||!Pt())return null;let i=F1(se),e=(tr?"+":"")+$l+se.nu;if(bu[e]===void 0){let s=se.act[se.nu],r=s.time,a=s.getClip().duration,o=0;for(let c=0;c<24;c++)s.time=a*c/24,se.mix.update(0),o=Math.max(o,Math.abs(F1(se).hoek));s.time=r,se.mix.update(0),bu[e]=o}let t=i.hoek>0?1:-1,n=(s,r,a)=>{let o=se.n[s].getWorldPosition(new O);return o.x+=r,o.y+=a,o.project(Ct),[(o.x+1)/2,(1-o.y)/2]};return{hoek:i.hoek,piek:bu[e],a:n("voet"+(t>0?"R":"L"),0,-.05),b:n("arm"+(t>0?"L":"R"),t*.1,.02),sd:t,voor:Math.cos(ft)}},get hd(){return tr},get niv(){return Mn},niveau:Ru,_oud:V1,_W:()=>({W:Cn,A:se,B:ke,C:Ct,K:Fe,NIEUW:ts,MENS:ql}),spoel(i){if(!se||!se.nu)return;let e=se.act[se.nu].getClip().duration,t=(i%1+1)%1*e;if(Pt()){let n=sn[Je];Eo+=n.w?vt(n,"w",t)-vt(n,"w",se.act[se.nu].time):(t-se.act[se.nu].time)*vs}for(let n of[se,ke])n.nu&&(n.act[n.nu].time=t);se.mix.update(0),ke.mix.update(0),Vt&&Vt.schoon()},naarMoment(i,e){On=!1,$r=i,vu=e||null},fouten:()=>D1(Fe.lijf).then(()=>(Gt&&Rn&&(ta(),se.act[se.nu].paused=!1),!0)),opTik:null,async foto(i,e){if(hi)return null;let t=await ea(i.K.lijf,es(i.mode));if(i.fout&&await D1(i.K.lijf,es(i.mode)),hi||_s)return null;let n=document.createElement("canvas");n.width=e,n.height=Math.round(e*(i.ratio||1));let s=Cx(i.mode)?null:i.mode,r=(t.A.act[i.mode]||t.A.act.zwaai).getClip().duration;return N1(t,{...i,t:r*(i.deel??.68)},n),n.toDataURL("image/webp",.85)},async duoStart(i){if(hi)return!1;Nt.weg();let e=++gu,t;try{t=[await ea(i[0].K.lijf,es(i[0].mode)),await ea(i[1].K.lijf,es(i[1].mode))]}catch{return!1}if(e!==gu)return!1;Nt.duoWeg(!0),_s=i.map((a,o)=>{let c=document.createElement("canvas");c.className="d3c",c.style.pointerEvents="none";let l=a.vak.getBoundingClientRect(),h=Math.min(2,devicePixelRatio||1);return c.width=Math.max(50,Math.round(l.width*h)),c.height=Math.max(50,Math.round(l.height*h)),a.vak.appendChild(c),a.vak.classList.add("is3d"),{...a,c,set:t[o]}});let n=performance.now(),s=0,r=a=>{if(!_s||(requestAnimationFrame(r),a-s<30))return;s=a;let o=(a-n)/1e3;_s.forEach(c=>N1(c.set,{K:c.K,vos:c.vos,mode:c.mode,t:o,helm:!1},c.c))};return requestAnimationFrame(r),!0},duoWeg(i){i||gu++,_s&&(_s.forEach(e=>{e.c.remove(),e.vak.classList.remove("is3d")}),_s=null)},_test(i,e){On=!0,$r=null;for(let t of[se,ke])t.nu&&(t.act[t.nu].time=i);se.mix.update(0),ke.mix.update(0),e!==void 0&&(ft=e,Ii=null)}},Cx=i=>!!sn[i],bu={},F1=i=>{i.o.updateWorldMatrix(!0,!0);let e=r=>i.n[r].getWorldPosition(new O),t=e("heup"),n=e("voetL").add(e("voetR")).multiplyScalar(.5),s=t.sub(n);return s.z=0,{hoek:Math.atan2(s.x,s.y)*57.3}};window.VF3=Nt;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
