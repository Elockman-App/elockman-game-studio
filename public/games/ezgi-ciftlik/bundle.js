(()=>{var Of=0,Gh=1,Ff=2;var Ko=1,Ll=2,Cr=3,ci=0,Sn=1,En=2,Ds=0,Ir=1,Vh=2,Wh=3,Xh=4,Hf=5;var ks=100,zf=101,Gf=102,Vf=103,Wf=104,Xf=200,$f=201,qf=202,Yf=203,$h=204,qh=205,Zf=206,Kf=207,Jf=208,jf=209,Qf=210,ep=211,tp=212,np=213,ip=214,el=0,tl=1,nl=2,lr=3,il=4,sl=5,rl=6,ol=7,Yh=0,sp=1,rp=2,hi=0,Zh=1,Kh=2,Jh=3,Jo=4,jh=5,Qh=6,eu=7,Rh="attached",op="detached",tu=300,Ns=301,Pr=302,Dl=303,kl=304,Qn=1e3,zn=1001,cr=1002,Wt=1003,Nl=1004;var Us=1005;var Zt=1006,Lr=1007;var Vn=1008;var Cn=1009,nu=1010,iu=1011,Dr=1012,Ul=1013,ti=1014,Fn=1015,ni=1016,Bl=1017,Ol=1018,Bs=1020,su=35902,ru=35899,ou=1021,au=1022,Wn=1023,Ri=1026,Oi=1027,Fl=1028,Hl=1029,is=1030,zl=1031;var Gl=1033,jo=33776,Qo=33777,ea=33778,ta=33779,Vl=35840,Wl=35841,Xl=35842,$l=35843,ql=36196,Yl=37492,Zl=37496,Kl=37488,Jl=37489,na=37490,jl=37491,Ql=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,yc=36284,ia=36285,xc=36286,ap=2200,lp=2201,cp=2202,Ms=2300,bs=2301,ja=2302,Ch=2303,ys=2400,xs=2401,uo=2402,vc=2500,hp=2501,lu=0,sa=1,kr=2,up=3200;var _c=0,dp=1,Fi="",Ft="srgb",_n="srgb-linear",fo="linear",_t="srgb";var Qa=7680;var fp=519,pp=512,mp=513,gp=514,cu=515,yp=516,xp=517,hu=518,uu=519,du=35044;var fu="300 es",Gn=2e3,hr=2001;function p0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function m0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vp(){let i=ur("canvas");return i.style.display="block",i}var zd={},dr=null;function po(...i){let e="THREE."+i.shift();dr?dr("log",e,...i):console.log(e,...i)}function _p(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=_p(i);let e="THREE."+i.shift();if(dr)dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=_p(i);let e="THREE."+i.shift();if(dr)dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _s(...i){let e=i.join(" ");e in zd||(zd[e]=!0,Xe(...i))}function Mp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bp={[el]:el,[nl]:rl,[il]:il,[lr]:sl,[tl]:tl,[rl]:nl,[ol]:ol,[sl]:lr},ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gd=1234567,ao=Math.PI/180,Ss=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function pu(i,e){return(i%e+e)%e}function g0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function y0(i,e,t){return i!==e?(t-i)/(e-i):0}function lo(i,e,t){return(1-t)*i+t*e}function x0(i,e,t,n){return lo(i,e,1-Math.exp(-t*n))}function v0(i,e=1){return e-Math.abs(pu(i,e*2)-e)}function _0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function M0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function b0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function S0(i,e){return i+Math.random()*(e-i)}function E0(i){return i*(.5-Math.random())}function w0(i){i!==void 0&&(Gd=i);let e=Gd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T0(i){return i*ao}function A0(i){return i*Ss}function R0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function C0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gu(i,e){if(e.constructor===Float32Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function yu(i,e){if(e.constructor===Float32Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Hi={DEG2RAD:ao,RAD2DEG:Ss,generateUUID:ii,clamp:dt,euclideanModulo:pu,mapLinear:g0,inverseLerp:y0,lerp:lo,damp:x0,pingpong:v0,smoothstep:_0,smootherstep:M0,randInt:b0,randFloat:S0,randFloatSpread:E0,seededRandom:w0,degToRad:T0,radToDeg:A0,isPowerOfTwo:R0,ceilPowerOfTwo:C0,floorPowerOfTwo:mu,setQuaternionFromProperEuler:I0,normalize:yu,denormalize:gu},Su=class Su{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Su.prototype.isVector2=!0;var de=Su,gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*y;m<0&&(d=-d,f=-f,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);g=Math.sin(g*_)/S,a=Math.sin(a*_)/S,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+y*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+y*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Eu=class Eu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eh.copy(this).projectOnVector(e),this.sub(eh)}reflect(e){return this.sub(eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Eu.prototype.isVector3=!0;var P=Eu,eh=new P,Vd=new gn,wu=class wu{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],m=s[3],g=s[6],_=s[1],S=s[4],v=s[7],T=s[2],E=s[5],x=s[8];return r[0]=o*y+a*_+l*T,r[3]=o*m+a*S+l*E,r[6]=o*g+a*v+l*x,r[1]=c*y+h*_+u*T,r[4]=c*m+h*S+u*E,r[7]=c*g+h*v+u*x,r[2]=d*y+f*_+p*T,r[5]=d*m+f*S+p*E,r[8]=d*g+f*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(th.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(th.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wu.prototype.isMatrix3=!0;var tt=wu,th=new tt,Wd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P0(){let i={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_n]:{primaries:e,whitePoint:n,transfer:fo,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var ut=P0();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,al=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=ur("canvas")),Vs.width=e.width,Vs.height=e.height;let s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},L0=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nh(s[o].image)):r.push(nh(s[o]))}else r=nh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var D0=0,ih=new P,Kt=class i extends ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=Zt,o=Vn,a=Wn,l=Cn,c=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=ii(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=tu;Kt.DEFAULT_ANISOTROPY=1;var Tu=class Tu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(f+1)/2,T=(g+1)/2,E=(h+d)/4,x=(u+y)/4,M=(p+m)/4;return S>v&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=x/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=M/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tu.prototype.isVector4=!0;var bt=Tu,ll=class extends ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends ll{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mo=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pl=class Pl{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,y,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),o=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d+y*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,y=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(k0,e,N0)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Xi.crossVectors(n,Dn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Xi.crossVectors(n,Dn)),Xi.normalize(),ba.crossVectors(Dn,Xi),s[0]=Xi.x,s[4]=ba.x,s[8]=Dn.x,s[1]=Xi.y,s[5]=ba.y,s[9]=Dn.y,s[2]=Xi.z,s[6]=ba.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],m=n[10],g=n[14],_=n[3],S=n[7],v=n[11],T=n[15],E=s[0],x=s[4],M=s[8],L=s[12],A=s[1],C=s[5],k=s[9],O=s[13],I=s[2],F=s[6],W=s[10],H=s[14],te=s[3],z=s[7],Z=s[11],Q=s[15];return r[0]=o*E+a*A+l*I+c*te,r[4]=o*x+a*C+l*F+c*z,r[8]=o*M+a*k+l*W+c*Z,r[12]=o*L+a*O+l*H+c*Q,r[1]=h*E+u*A+d*I+f*te,r[5]=h*x+u*C+d*F+f*z,r[9]=h*M+u*k+d*W+f*Z,r[13]=h*L+u*O+d*H+f*Q,r[2]=p*E+y*A+m*I+g*te,r[6]=p*x+y*C+m*F+g*z,r[10]=p*M+y*k+m*W+g*Z,r[14]=p*L+y*O+m*H+g*Q,r[3]=_*E+S*A+v*I+T*te,r[7]=_*x+S*C+v*F+T*z,r[11]=_*M+S*k+v*W+T*Z,r[15]=_*L+S*O+v*H+T*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],y=e[7],m=e[11],g=e[15],_=l*f-c*d,S=a*f-c*u,v=a*d-l*u,T=o*f-c*h,E=o*d-l*h,x=o*u-a*h;return t*(y*_-m*S+g*v)-n*(p*_-m*T+g*E)+s*(p*S-y*T+g*x)-r*(p*v-y*E+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],m=e[14],g=e[15],_=t*a-n*o,S=t*l-s*o,v=t*c-r*o,T=n*l-s*a,E=n*c-r*a,x=s*c-r*l,M=h*y-u*p,L=h*m-d*p,A=h*g-f*p,C=u*m-d*y,k=u*g-f*y,O=d*g-f*m,I=_*O-S*k+v*C+T*A-E*L+x*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return e[0]=(a*O-l*k+c*C)*F,e[1]=(s*k-n*O-r*C)*F,e[2]=(y*x-m*E+g*T)*F,e[3]=(d*E-u*x-f*T)*F,e[4]=(l*A-o*O-c*L)*F,e[5]=(t*O-s*A+r*L)*F,e[6]=(m*v-p*x-g*S)*F,e[7]=(h*x-d*v+f*S)*F,e[8]=(o*k-a*A+c*M)*F,e[9]=(n*A-t*k-r*M)*F,e[10]=(p*E-y*v+g*_)*F,e[11]=(u*v-h*E-f*_)*F,e[12]=(a*L-o*C-l*M)*F,e[13]=(t*C-n*L+s*M)*F,e[14]=(y*S-p*T-m*_)*F,e[15]=(h*T-u*S+d*_)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,y=o*h,m=o*u,g=a*u,_=l*c,S=l*h,v=l*u,T=n.x,E=n.y,x=n.z;return s[0]=(1-(y+g))*T,s[1]=(f+v)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+g))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(p+S)*x,s[9]=(m-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ws.set(s[0],s[1],s[2]).length(),a=Ws.set(s[4],s[5],s[6]).length(),l=Ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Kn.copy(this);let c=1/o,h=1/a,u=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Gn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===Gn)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===hr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Gn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===Gn)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===hr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Pl.prototype.isMatrix4=!0;var et=Pl,Ws=new P,Kn=new et,k0=new P(0,0,0),N0=new P(1,1,1),Xi=new P,ba=new P,Dn=new P,$d=new et,qd=new gn,Ci=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $d.makeRotationFromQuaternion(e),this.setFromRotationMatrix($d,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qd.setFromEuler(this),this.setFromQuaternion(qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},U0=0,Yd=new P,Xs=new gn,_i=new et,Sa=new P,Yr=new P,B0=new P,O0=new gn,Zd=new P(1,0,0),Kd=new P(0,1,0),Jd=new P(0,0,1),jd={type:"added"},F0={type:"removed"},$s={type:"childadded",child:null},sh={type:"childremoved",child:null},Et=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Ci,n=new gn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new tt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Zd,e)}rotateY(e){return this.rotateOnAxis(Kd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return Yd.copy(e).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zd,e)}translateY(e){return this.translateOnAxis(Kd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sa.copy(e):Sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Yr,Sa,this.up):_i.lookAt(Sa,Yr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(_i),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),$s.child=e,this.dispatchEvent($s),$s.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(F0),sh.child=e,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,B0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,O0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Et.DEFAULT_UP=new P(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Re=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=pu(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=rh(o,r,e+1/3),this.g=rh(o,r,e),this.b=rh(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Sp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ut.workingToColorSpace(mn.copy(this),e),Math.round(dt(mn.r*255,0,255))*65536+Math.round(dt(mn.g*255,0,255))*256+Math.round(dt(mn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Ft){ut.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Ea);let n=lo($i.h,Ea.h,t),s=lo($i.s,Ea.s,t),r=lo($i.l,Ea.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ve;Ve.NAMES=Sp;var go=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yo=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new P,Mi=new P,oh=new P,bi=new P,qs=new P,Ys=new P,Qd=new P,ah=new P,lh=new P,ch=new P,hh=new bt,uh=new bt,dh=new bt,Ti=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Mi.subVectors(n,t),oh.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(Mi),l=Jn.dot(oh),c=Mi.dot(Mi),h=Mi.dot(oh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return hh.setScalar(0),uh.setScalar(0),dh.setScalar(0),hh.fromBufferAttribute(e,t),uh.fromBufferAttribute(e,n),dh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hh,r.x),o.addScaledVector(uh,r.y),o.addScaledVector(dh,r.z),o}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Mi.subVectors(e,t),Jn.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Jn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),ah.subVectors(e,n);let l=qs.dot(ah),c=Ys.dot(ah);if(l<=0&&c<=0)return t.copy(n);lh.subVectors(e,s);let h=qs.dot(lh),u=Ys.dot(lh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(qs,o);ch.subVectors(e,r);let f=qs.dot(ch),p=Ys.dot(ch);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ys,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Qd.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Qd,a);let g=1/(m+y+d);return o=y*g,a=d*g,t.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),Ta.subVectors(this.max,Zr),Zs.subVectors(e.a,Zr),Ks.subVectors(e.b,Zr),Js.subVectors(e.c,Zr),qi.subVectors(Ks,Zs),Yi.subVectors(Js,Ks),fs.subVectors(Zs,Js);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-fs.z,fs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,fs.z,0,-fs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-fs.y,fs.x,0];return!fh(t,Zs,Ks,Js,Ta)||(t=[1,0,0,0,1,0,0,0,1],!fh(t,Zs,Ks,Js,Ta))?!1:(Aa.crossVectors(qi,Yi),t=[Aa.x,Aa.y,Aa.z],fh(t,Zs,Ks,Js,Ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new P,new P,new P,new P,new P,new P,new P,new P],jn=new P,wa=new Jt,Zs=new P,Ks=new P,Js=new P,qi=new P,Yi=new P,fs=new P,Zr=new P,Ta=new P,Aa=new P,ps=new P;function fh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ps.fromArray(i,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qt=new P,Ra=new de,z0=0,Nt=class extends ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=du,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=e!==void 0?Mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yu(e,this.array)}};var xo=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vo=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},G0=new Jt,Kr=new P,ph=new P,An=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):G0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(ph)),this.expandByPoint(Kr.copy(e.center).sub(ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},V0=0,Hn=new et,mh=new Et,js=new P,kn=new Jt,Jr=new Jt,sn=new P,Rt=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(p0(e)?vo:xo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return mh.lookAt(e),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(kn.min,Jr.min),kn.expandByPoint(sn),sn.addVectors(kn.max,Jr.max),kn.expandByPoint(sn)):(kn.expandByPoint(Jr.min),kn.expandByPoint(Jr.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(js.fromBufferAttribute(e,c),sn.add(js)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new P,l[L]=new P;let h=new P,u=new P,d=new P,f=new de,p=new de,y=new de,m=new P,g=new P;function _(L,A,C){c[L]=c[A]=c[C]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,A),y.fromBufferAttribute(r,C),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let k=1/(p.x*y.y-y.x*p.y);isFinite(k)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(k),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(k),a[L].add(m),a[A].add(m),a[C].add(m),l[L].add(g),l[A].add(g),l[C].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,A=S.length;L<A;++L){let C=S[L],k=C.start,O=C.count;for(let I=k,F=k+O;I<F;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new P,T=new P,E=new P,x=new P;function M(L){E.fromBufferAttribute(s,L),x.copy(E);let A=a[L];v.copy(A),v.sub(E.multiplyScalar(E.dot(A))).normalize(),T.crossVectors(x,A);let k=T.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,k)}for(let L=0,A=n.count;L<A;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Nt(d,h,u)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Es=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=du,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ef(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ef(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ef(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ii()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vn=new P,Ji=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Mc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yu(e,this.data.array)}},gh=new P,W0=new P,X0=new tt,Nn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gh.subVectors(n,t).cross(W0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||X0.getNormalMatrix(e),s=this.coplanarPoint(gh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$0=0,Mn=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Ir,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$h,this.blendDst=qh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},gr=class extends Mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qs,jr=new P,er=new P,tr=new P,nr=new de,Qr=new de,Ep=new et,Ca=new P,eo=new P,Ia=new P,tf=new de,yh=new de,nf=new de,_o=class extends Et{constructor(e=new gr){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Es(t,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new Ji(n,3,0,!1)),Qs.setAttribute("uv",new Ji(n,2,3,!1))}this.geometry=Qs,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),Ep.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-tr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Pa(Ca.set(-.5,-.5,0),tr,o,er,s,r),Pa(eo.set(.5,-.5,0),tr,o,er,s,r),Pa(Ia.set(.5,.5,0),tr,o,er,s,r),tf.set(0,0),yh.set(1,0),nf.set(1,1);let a=e.ray.intersectTriangle(Ca,eo,Ia,!1,jr);if(a===null&&(Pa(eo.set(-.5,.5,0),tr,o,er,s,r),yh.set(0,1),a=e.ray.intersectTriangle(Ca,Ia,eo,!1,jr),a===null))return;let l=e.ray.origin.distanceTo(jr);l<e.near||l>e.far||t.push({distance:l,point:jr.clone(),uv:Ti.getInterpolation(jr,Ca,eo,Ia,tf,yh,nf,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Pa(i,e,t,n,s,r){nr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Qr.x=r*nr.x-s*nr.y,Qr.y=s*nr.x+r*nr.y):Qr.copy(nr),i.copy(e),i.x+=Qr.x,i.y+=Qr.y,i.applyMatrix4(Ep)}var Ei=new P,xh=new P,La=new P,Da=new P,ji=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xh.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),Da.copy(this.origin).sub(xh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(La),a=Da.dot(this.direction),l=-Da.dot(La),c=Da.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xh).addScaledVector(La,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,S=n.z-o.z,v=Math.abs(l),T=Math.abs(c),E=Math.abs(h),x,M,L,A,C,k,O,I,F,W,H,te;if(v>=T&&v>=E?(L=l,k=u,F=p,te=g,l>=0?(x=c,M=h,A=d,C=f,O=y,I=m,W=_,H=S):(x=h,M=c,A=f,C=d,O=m,I=y,W=S,H=_)):T>=E?(L=c,k=d,F=y,te=_,c>=0?(x=h,M=l,A=f,C=u,O=m,I=p,W=S,H=g):(x=l,M=h,A=u,C=f,O=p,I=m,W=g,H=S)):(L=h,k=f,F=m,te=S,h>=0?(x=l,M=c,A=u,C=d,O=p,I=y,W=g,H=_):(x=c,M=l,A=d,C=u,O=y,I=p,W=_,H=g)),L===0)return null;let z=x/L,Z=M/L,Q=1/L,Ce=A-z*k,Pe=C-Z*k,$=O-z*F,he=I-Z*F,Te=W-z*te,ze=H-Z*te,ge=Te*he-ze*$,ie=Ce*ze-Pe*Te,Ie=$*Pe-he*Ce;if(s){if(ge<0||ie<0||Ie<0)return null}else if((ge<0||ie<0||Ie<0)&&(ge>0||ie>0||Ie>0))return null;let ve=ge+ie+Ie;if(ve===0)return null;let Je=Q*(ge*k+ie*F+Ie*te);return(ve>0?Je<0:Je>0)?null:this.at(Je/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sf=new et,ms=new ji,ka=new An,rf=new P,Na=new P,Ua=new P,Ba=new P,vh=new P,Oa=new P,of=new P,Fa=new P,N=class extends Et{constructor(e=new Rt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Oa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(vh.fromBufferAttribute(u,e),o?Oa.addScaledVector(vh,h):Oa.addScaledVector(vh.sub(t),h))}t.add(Oa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(ka.containsPoint(ms.origin)===!1&&(ms.intersectSphere(ka,rf)===null||ms.origin.distanceToSquared(rf)>(e.far-e.near)**2))&&(sf.copy(r).invert(),ms.copy(e.ray).applyMatrix4(sf),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,T=S;v<T;v+=3){let E=a.getX(v),x=a.getX(v+1),M=a.getX(v+2);s=Ha(this,g,e,n,c,h,u,E,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let _=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);s=Ha(this,o,e,n,c,h,u,_,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,T=S;v<T;v+=3){let E=v,x=v+1,M=v+2;s=Ha(this,g,e,n,c,h,u,E,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let _=m,S=m+1,v=m+2;s=Ha(this,o,e,n,c,h,u,_,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function q0(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ci,a),l===null)return null;Fa.copy(a),Fa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:i}}function Ha(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Na),i.getVertexPosition(l,Ua),i.getVertexPosition(c,Ba);let h=q0(i,e,t,n,Na,Ua,Ba,of);if(h){let u=new P;Ti.getBarycoord(of,Na,Ua,Ba,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,l,c,u,new de)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,l,c,u,new de)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};Ti.getNormal(Na,Ua,Ba,d.normal),h.face=d,h.barycoord=u}return h}var to=new bt,af=new bt,lf=new bt,Y0=new bt,cf=new et,za=new P,_h=new An,hf=new et,Mh=new ji,Mo=class extends N{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rh,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,za),this.boundingBox.expandByPoint(za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,za),this.boundingSphere.expandByPoint(za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_h.copy(this.boundingSphere),_h.applyMatrix4(s),e.ray.intersectsSphere(_h)!==!1&&(hf.copy(s).invert(),Mh.copy(e.ray).applyMatrix4(hf),!(this.boundingBox!==null&&Mh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===op?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;af.fromBufferAttribute(s.attributes.skinIndex,e),lf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(to.copy(t),t.set(0,0,0,0)):(to.set(t.x,t.y,t.z,1),t.set(0,0,0)),to.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=lf.getComponent(r);if(o!==0){let a=af.getComponent(r);cf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Y0.copy(to).applyMatrix4(cf),o)}}return t.isVector4&&(t.w=to.w),t.applyMatrix4(this.bindMatrixInverse)}},yr=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},xr=class extends Kt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Wt,h=Wt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},uf=new et,Z0=new et,bo=class i{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Z0;uf.multiplyMatrices(a,t[r]),uf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new xr(t,e,e,Wn,Fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Xe("Skeleton: No bone found with UUID:",r),o=new yr),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ii=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new et,df=new et,Ga=[],ff=new Jt,K0=new et,no=new N,io=new An,So=class extends N{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,K0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),ff.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(ff)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),io.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(n),e.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),df.multiplyMatrices(n,ir),no.matrixWorld=df,no.raycast(e,Ga);for(let o=0,a=Ga.length;o<a;o++){let l=Ga[o];l.instanceId=r,l.object=this,t.push(l)}Ga.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xr(new Float32Array(s*this.count),s,this.count,Fl,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gs=new An,J0=new de(.5,.5),Va=new P,Qi=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],m=r[10],g=r[11],_=r[12],S=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,g-p,T-_).normalize(),s[1].setComponents(c+o,f+h,g+p,T+_).normalize(),s[2].setComponents(c+a,f+u,g+y,T+S).normalize(),s[3].setComponents(c-a,f-u,g-y,T-S).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,g-m,T-v).normalize();else if(s[4].setComponents(c-l,f-d,g-m,T-v).normalize(),t===Gn)s[5].setComponents(c+l,f+d,g+m,T+v).normalize();else if(t===hr)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=J0.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Va.x=s.normal.x>0?e.max.x:e.min.x,Va.y=s.normal.y>0?e.max.y:e.min.y,Va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pf=new et,hl=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(pf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var vr=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ul=new P,dl=new P,mf=new et,so=new ji,Wa=new An,bh=new P,gf=new P,ws=class extends Et{constructor(e=new Rt,t=new vr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ul.fromBufferAttribute(t,s-1),dl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ul.distanceTo(dl);e.setAttribute("lineDistance",new pt(n,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,e.ray.intersectsSphere(Wa)===!1)return;mf.copy(s).invert(),so.copy(e.ray).applyMatrix4(mf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=f,m=p-1;y<m;y+=c){let g=h.getX(y),_=h.getX(y+1),S=Xa(this,e,so,l,g,_,y);S&&t.push(S)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(f),g=Xa(this,e,so,l,y,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let y=f,m=p-1;y<m;y+=c){let g=Xa(this,e,so,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Xa(this,e,so,l,p-1,f,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ul.fromBufferAttribute(a,s),dl.fromBufferAttribute(a,r),t.distanceSqToSegment(ul,dl,bh,gf)>n)return;bh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(bh);if(!(c<e.near||c>e.far))return{distance:c,point:gf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var yf=new P,xf=new P,Eo=class extends ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)yf.fromBufferAttribute(t,s),xf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yf.distanceTo(xf);e.setAttribute("lineDistance",new pt(n,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wo=class extends ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_r=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vf=new et,Ih=new ji,$a=new An,qa=new P,To=class extends Et{constructor(e=new Rt,t=new _r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,e.ray.intersectsSphere($a)===!1)return;vf.copy(s).invert(),Ih.copy(e.ray).applyMatrix4(vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,y=f;p<y;p++){let m=c.getX(p);qa.fromBufferAttribute(u,m),_f(qa,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,y=f;p<y;p++)qa.fromBufferAttribute(u,p),_f(qa,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _f(i,e,t,n,s,r,o){let a=Ih.distanceSqToPoint(i);if(a<t){let l=new P;Ih.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ao=class extends Kt{constructor(e=[],t=Ns,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mr=class extends Kt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends Kt{constructor(e,t,n=ti,s,r,o,a=Wt,l=Wt,c,h=Ri,u=1){if(h!==Ri&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ro=class extends Pi{constructor(e,t=ti,n=Ns,s,r,o=Wt,a=Wt,l,c=Ri){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Co=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ke=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function p(y,m,g,_,S,v,T,E,x,M,L){let A=v/x,C=T/M,k=v/2,O=T/2,I=E/2,F=x+1,W=M+1,H=0,te=0,z=new P;for(let Z=0;Z<W;Z++){let Q=Z*C-O;for(let Ce=0;Ce<F;Ce++){let Pe=Ce*A-k;z[y]=Pe*_,z[m]=Q*S,z[g]=I,c.push(z.x,z.y,z.z),z[y]=0,z[m]=0,z[g]=E>0?1:-1,h.push(z.x,z.y,z.z),u.push(Ce/x),u.push(1-Z/M),H+=1}}for(let Z=0;Z<M;Z++)for(let Q=0;Q<x;Q++){let Ce=d+Q+F*Z,Pe=d+Q+F*(Z+1),$=d+(Q+1)+F*(Z+1),he=d+(Q+1)+F*Z;l.push(Ce,Pe,he),l.push(Pe,$,he),te+=6}a.addGroup(f,te,L),f+=te,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},br=class i extends Rt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,y=s+1,m=new P,g=new P;for(let _=0;_<=p;_++){let S=0,v=0,T=0,E=0;if(_<=n){let L=_/n,A=L*Math.PI/2;v=-h-e*Math.cos(A),T=e*Math.sin(A),E=-e*Math.cos(A),S=L*u}else if(_<=n+r){let L=(_-n)/r;v=-h+L*t,T=e,E=0,S=u+L*d}else{let L=(_-n-r)/n,A=L*Math.PI/2;v=h+e*Math.sin(A),T=e*Math.cos(A),E=e*Math.sin(A),S=u+d+L*u}let x=Math.max(0,Math.min(1,S/f)),M=0;_===0?M=.5/s:_===p&&(M=-.5/s);for(let L=0;L<=s;L++){let A=L/s,C=A*Math.PI*2,k=Math.sin(C),O=Math.cos(C);g.x=-T*O,g.y=v,g.z=T*k,a.push(g.x,g.y,g.z),m.set(-T*O,E,T*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+M,x)}if(_>0){let L=(_-1)*y;for(let A=0;A<s;A++){let C=L+A,k=L+A+1,O=_*y+A,I=_*y+A+1;o.push(C,k,O),o.push(k,I,O)}}}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},es=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fe=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],m=n/2,g=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function _(){let v=new P,T=new P,E=0,x=(t-e)/n;for(let M=0;M<=r;M++){let L=[],A=M/r,C=A*(t-e)+e;for(let k=0;k<=s;k++){let O=k/s,I=O*l+a,F=Math.sin(I),W=Math.cos(I);T.x=C*F,T.y=-A*n+m,T.z=C*W,u.push(T.x,T.y,T.z),v.set(F,x,W).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-A),L.push(p++)}y.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let A=y[L][M],C=y[L+1][M],k=y[L+1][M+1],O=y[L][M+1];(e>0||L!==0)&&(h.push(A,C,O),E+=3),(t>0||L!==r-1)&&(h.push(C,k,O),E+=3)}c.addGroup(g,E,0),g+=E}function S(v){let T=p,E=new de,x=new P,M=0,L=v===!0?e:t,A=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let C=p;for(let k=0;k<=s;k++){let I=k/s*l+a,F=Math.cos(I),W=Math.sin(I);x.x=L*W,x.y=m*A,x.z=L*F,u.push(x.x,x.y,x.z),d.push(0,A,0),E.x=F*.5+.5,E.y=W*.5*A+.5,f.push(E.x,E.y),p++}for(let k=0;k<s;k++){let O=T+k,I=C+k;v===!0?h.push(I,I+1,O):h.push(I+1,I,O),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zt=class i extends Fe{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Io=class i extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new P,v=new P,T=new P;for(let E=0;E<t.length;E+=3)f(t[E+0],S),f(t[E+1],v),f(t[E+2],T),l(S,v,T,_)}function l(_,S,v,T){let E=T+1,x=[];for(let M=0;M<=E;M++){x[M]=[];let L=_.clone().lerp(v,M/E),A=S.clone().lerp(v,M/E),C=E-M;for(let k=0;k<=C;k++)k===0&&M===E?x[M][k]=L:x[M][k]=L.clone().lerp(A,k/C)}for(let M=0;M<E;M++)for(let L=0;L<2*(E-M)-1;L++){let A=Math.floor(L/2);L%2===0?(d(x[M][A+1]),d(x[M+1][A]),d(x[M][A])):(d(x[M][A+1]),d(x[M+1][A+1]),d(x[M+1][A]))}}function c(_){let S=new P;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(_),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let _=new P;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let v=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;o.push(v,1-T)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let S=o[_+0],v=o[_+2],T=o[_+4],E=Math.max(S,v,T),x=Math.min(S,v,T);E>.9&&x<.1&&(S<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,S){let v=_*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function p(){let _=new P,S=new P,v=new P,T=new P,E=new de,x=new de,M=new de;for(let L=0,A=0;L<r.length;L+=9,A+=6){_.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),E.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),T.copy(_).add(S).add(v).divideScalar(3);let C=m(T);y(E,A+0,_,C),y(x,A+2,S,C),y(M,A+4,v,C)}}function y(_,S,v,T){T<0&&_.x===1&&(o[S]=_.x-1),v.x===0&&v.z===0&&(o[S]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Li=class i extends Io{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new de:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new et;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sr=class extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends Sr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Mf=new P,bf=new P,Sh=new xu,Eh=new xu,wh=new xu,pl=class extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(bf.subVectors(s[0],s[1]).add(s[0]),c=bf);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Mf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Sh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,y,m),Eh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,y,m),wh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(Sh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Eh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),wh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Sh.calc(l),Eh.calc(l),wh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function j0(i,e){let t=1-i;return t*t*e}function Q0(i,e){return 2*(1-i)*i*e}function ey(i,e){return i*i*e}function co(i,e,t,n){return j0(i,e)+Q0(i,t)+ey(i,n)}function ty(i,e){let t=1-i;return t*t*t*e}function ny(i,e){let t=1-i;return 3*t*t*i*e}function iy(i,e){return 3*(1-i)*i*i*e}function sy(i,e){return i*i*i*e}function ho(i,e,t,n,s){return ty(i,e)+ny(i,t)+iy(i,n)+sy(i,s)}var Po=class extends Bn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ho(e,s.x,r.x,o.x,a.x),ho(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends Bn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ho(e,s.x,r.x,o.x,a.x),ho(e,s.y,r.y,o.y,a.y),ho(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lo=class extends Bn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Bn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends Bn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(co(e,s.x,r.x,o.x),co(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends Bn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(co(e,s.x,r.x,o.x),co(e,s.y,r.y,o.y),co(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Sf(a,l.x,c.x,h.x,u.x),Sf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Ph=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:pl,CubicBezierCurve:Po,CubicBezierCurve3:ml,EllipseCurve:Sr,LineCurve:Lo,LineCurve3:gl,QuadraticBezierCurve:Do,QuadraticBezierCurve3:yl,SplineCurve:ko}),xl=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ph[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ph[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},No=class extends xl{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Lo(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Do(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Po(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ko(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Sr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Er=class extends No{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new No().fromJSON(s))}return this}};function ry(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=hy(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Uo(r,o,t,a,l,c,0),o}function wp(i,e,t,n,s){let r;if(s===My(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ef(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ef(o/n|0,i[o],i[o+1],r);return r&&wr(r,r.next)&&(Oo(r),r=r.next),r}function Ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wr(t,t.next)||kt(t.prev,t,t.next)===0)){if(Oo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Uo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&my(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ay(i,n,s,r):oy(i)){e.push(l.i,i.i,c.i),Oo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ly(Ts(i),e),Uo(i,e,t,n,s,r,2)):o===2&&cy(i,e,t,n,s,r):Uo(Ts(i),e,t,n,s,r,1);break}}}function oy(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ro(s,a,r,l,o,c,p.x,p.y)&&kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ay(i,e,t,n){let s=i.prev,r=i,o=i.next;if(kt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),y=Math.max(a,l,c),m=Math.max(h,u,d),g=Lh(f,p,e,t,n),_=Lh(y,m,e,t,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=g&&v&&v.z<=_;){if(S.x>=f&&S.x<=y&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&ro(a,h,l,u,c,d,S.x,S.y)&&kt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&ro(a,h,l,u,c,d,v.x,v.y)&&kt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=y&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&ro(a,h,l,u,c,d,S.x,S.y)&&kt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&ro(a,h,l,u,c,d,v.x,v.y)&&kt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ly(i,e){let t=i;do{let n=t.prev,s=t.next.next;!wr(n,s)&&Ap(n,t,t.next,s)&&Bo(n,s)&&Bo(s,n)&&(e.push(n.i,t.i,s.i),Oo(t),Oo(t.next),t=i=s),t=t.next}while(t!==i);return Ts(t)}function cy(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xy(o,a)){let l=Rp(o,a);o=Ts(o,o.next),l=Ts(l,l.next),Uo(o,e,t,n,s,r,0),Uo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hy(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=wp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(yy(c))}s.sort(uy);for(let r=0;r<s.length;r++)t=dy(s[r],t);return t}function uy(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function dy(i,e){let t=fy(i,e);if(!t)return e;let n=Rp(t,i);return Ts(n,n.next),Ts(t,t.next)}function fy(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(wr(i,t))return t;do{if(wr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Tp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Bo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&py(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function py(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function my(i,e,t,n){let s=i;do s.z===0&&(s.z=Lh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gy(s)}function gy(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Lh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ro(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Tp(i,e,t,n,s,r,o,a)}function xy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!vy(i,e)&&(Bo(i,e)&&Bo(e,i)&&_y(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||wr(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wr(i,e){return i.x===e.x&&i.y===e.y}function Ap(i,e,t,n){let s=Za(kt(i,e,t)),r=Za(kt(i,e,n)),o=Za(kt(t,n,i)),a=Za(kt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ya(i,t,e)||r===0&&Ya(i,n,e)||o===0&&Ya(t,i,n)||a===0&&Ya(t,e,n))}function Ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Za(i){return i>0?1:i<0?-1:0}function vy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ap(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Bo(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function _y(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rp(i,e){let t=Dh(i.i,i.x,i.y),n=Dh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ef(i,e,t,n){let s=Dh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function My(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var kh=class{static triangulate(e,t,n=2){return ry(e,t,n)}},vs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];wf(e),Tf(n,e);let o=e.length;t.forEach(wf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Tf(n,t[l]);let a=kh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function wf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Tf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var As=class i extends Rt{constructor(e=new Er([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:by,S,v=!1,T,E,x,M;if(g){S=g.getSpacedPoints(h),v=!0,d=!1;let K=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,K),E=new P,x=new P,M=new P}d||(m=0,f=0,p=0,y=0);let L=a.extractPoints(c),A=L.shape,C=L.holes;if(!vs.isClockWise(A)){A=A.reverse();for(let K=0,le=C.length;K<le;K++){let se=C[K];vs.isClockWise(se)&&(C[K]=se.reverse())}}function O(K){let se=10000000000000001e-36,me=K[0];for(let ue=1;ue<=K.length;ue++){let nt=ue%K.length,Ge=K[nt],ot=Ge.x-me.x,at=Ge.y-me.y,lt=ot*ot+at*at,B=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(me.x),Math.abs(me.y)),Ot=se*B*B;if(lt<=Ot){K.splice(nt,1),ue--;continue}me=Ge}}O(A),C.forEach(O);let I=C.length,F=A;for(let K=0;K<I;K++){let le=C[K];A=A.concat(le)}function W(K,le,se){return le||je("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(le,se)}let H=A.length;function te(K,le,se){let me,ue,nt,Ge=K.x-le.x,ot=K.y-le.y,at=se.x-K.x,lt=se.y-K.y,B=Ge*Ge+ot*ot,Ot=Ge*lt-ot*at;if(Math.abs(Ot)>Number.EPSILON){let st=Math.sqrt(B),yt=Math.sqrt(at*at+lt*lt),_e=le.x-ot/st,Pt=le.y+Ge/st,$e=se.x-lt/yt,Ye=se.y+at/yt,R=(($e-_e)*lt-(Ye-Pt)*at)/(Ge*lt-ot*at);me=_e+Ge*R-K.x,ue=Pt+ot*R-K.y;let b=me*me+ue*ue;if(b<=2)return new de(me,ue);nt=Math.sqrt(b/2)}else{let st=!1;Ge>Number.EPSILON?at>Number.EPSILON&&(st=!0):Ge<-Number.EPSILON?at<-Number.EPSILON&&(st=!0):Math.sign(ot)===Math.sign(lt)&&(st=!0),st?(me=-ot,ue=Ge,nt=Math.sqrt(B)):(me=Ge,ue=ot,nt=Math.sqrt(B/2))}return new de(me/nt,ue/nt)}let z=[];for(let K=0,le=F.length,se=le-1,me=K+1;K<le;K++,se++,me++)se===le&&(se=0),me===le&&(me=0),z[K]=te(F[K],F[se],F[me]);let Z=[],Q,Ce=z.concat();for(let K=0,le=I;K<le;K++){let se=C[K];Q=[];for(let me=0,ue=se.length,nt=ue-1,Ge=me+1;me<ue;me++,nt++,Ge++)nt===ue&&(nt=0),Ge===ue&&(Ge=0),Q[me]=te(se[me],se[nt],se[Ge]);Z.push(Q),Ce=Ce.concat(Q)}let Pe;if(m===0)Pe=vs.triangulateShape(F,C);else{let K=[],le=[];for(let se=0;se<m;se++){let me=se/m,ue=f*Math.cos(me*Math.PI/2),nt=p*Math.sin(me*Math.PI/2)+y;for(let Ge=0,ot=F.length;Ge<ot;Ge++){let at=W(F[Ge],z[Ge],nt);ie(at.x,at.y,-ue),me===0&&K.push(at)}for(let Ge=0,ot=I;Ge<ot;Ge++){let at=C[Ge];Q=Z[Ge];let lt=[];for(let B=0,Ot=at.length;B<Ot;B++){let st=W(at[B],Q[B],nt);ie(st.x,st.y,-ue),me===0&&lt.push(st)}me===0&&le.push(lt)}}Pe=vs.triangulateShape(K,le)}let $=Pe.length,he=p+y;for(let K=0;K<H;K++){let le=d?W(A[K],Ce[K],he):A[K];v?(x.copy(T.normals[0]).multiplyScalar(le.x),E.copy(T.binormals[0]).multiplyScalar(le.y),M.copy(S[0]).add(x).add(E),ie(M.x,M.y,M.z)):ie(le.x,le.y,0)}for(let K=1;K<=h;K++)for(let le=0;le<H;le++){let se=d?W(A[le],Ce[le],he):A[le];v?(x.copy(T.normals[K]).multiplyScalar(se.x),E.copy(T.binormals[K]).multiplyScalar(se.y),M.copy(S[K]).add(x).add(E),ie(M.x,M.y,M.z)):ie(se.x,se.y,u/h*K)}for(let K=m-1;K>=0;K--){let le=K/m,se=f*Math.cos(le*Math.PI/2),me=p*Math.sin(le*Math.PI/2)+y;for(let ue=0,nt=F.length;ue<nt;ue++){let Ge=W(F[ue],z[ue],me);ie(Ge.x,Ge.y,u+se)}for(let ue=0,nt=C.length;ue<nt;ue++){let Ge=C[ue];Q=Z[ue];for(let ot=0,at=Ge.length;ot<at;ot++){let lt=W(Ge[ot],Q[ot],me);v?ie(lt.x,lt.y+S[h-1].y,S[h-1].x+se):ie(lt.x,lt.y,u+se)}}}Te(),ze();function Te(){let K=s.length/3;if(d){let le=0,se=H*le;for(let me=0;me<$;me++){let ue=Pe[me];Ie(ue[2]+se,ue[1]+se,ue[0]+se)}le=h+m*2,se=H*le;for(let me=0;me<$;me++){let ue=Pe[me];Ie(ue[0]+se,ue[1]+se,ue[2]+se)}}else{for(let le=0;le<$;le++){let se=Pe[le];Ie(se[2],se[1],se[0])}for(let le=0;le<$;le++){let se=Pe[le];Ie(se[0]+H*h,se[1]+H*h,se[2]+H*h)}}n.addGroup(K,s.length/3-K,0)}function ze(){let K=s.length/3,le=0;ge(F,le),le+=F.length;for(let se=0,me=C.length;se<me;se++){let ue=C[se];ge(ue,le),le+=ue.length}n.addGroup(K,s.length/3-K,1)}function ge(K,le){let se=K.length;for(;--se>=0;){let me=se,ue=se-1;ue<0&&(ue=K.length-1);for(let nt=0,Ge=h+m*2;nt<Ge;nt++){let ot=H*nt,at=H*(nt+1),lt=le+me+ot,B=le+ue+ot,Ot=le+ue+at,st=le+me+at;ve(lt,B,Ot,st)}}}function ie(K,le,se){l.push(K),l.push(le),l.push(se)}function Ie(K,le,se){Je(K),Je(le),Je(se);let me=s.length/3,ue=_.generateTopUV(n,s,me-3,me-2,me-1);Ke(ue[0]),Ke(ue[1]),Ke(ue[2])}function ve(K,le,se,me){Je(K),Je(le),Je(me),Je(le),Je(se),Je(me);let ue=s.length/3,nt=_.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);Ke(nt[0]),Ke(nt[1]),Ke(nt[3]),Ke(nt[1]),Ke(nt[2]),Ke(nt[3])}function Je(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ke(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ph[s.type]().fromJSON(s)),new i(n,e.options)}},by={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new de(r,o),new de(a,l),new de(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-u),new de(d,1-p),new de(y,1-g)]:[new de(a,1-l),new de(h,1-u),new de(f,1-p),new de(m,1-g)]}};function Sy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fo=class i extends Io{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ts=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let _=g*d-o;for(let S=0;S<c;S++){let v=S*u-r;p.push(v,-_,0),y.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let S=_+c*g,v=_+c*(g+1),T=_+1+c*(g+1),E=_+1+c*g;f.push(S,v,E),f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(y,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Rs=class i extends Rt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new P,p=new de;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let y=0;y<s;y++){let m=y*(n+1);for(let g=0;g<n;g++){let _=g+m,S=_,v=_+n+1,T=_+n+2,E=_+1;a.push(S,v,E),a.push(v,T,E)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qe=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,f=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let _=[],S=g/n,v=o+S*a,T=e*Math.cos(v),E=Math.sqrt(e*e-T*T),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let L=M/t,A=s+L*r;u.x=-E*Math.cos(A),u.y=T,u.z=E*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(L+x,1-S),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let S=h[g][_+1],v=h[g][_],T=h[g+1][_],E=h[g+1][_+1];(g!==0||o>0)&&f.push(S,v,E),(g!==n-1||l<Math.PI)&&f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(y,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var On=class i extends Rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new P,f=new P,p=new P;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,S=(s+1)*(y-1)+m,v=(s+1)*y+m;l.push(g,_,v),l.push(_,S,v)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Af(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Af(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function Af(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ey(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Cp={clone:Os,merge:yn},wy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ty=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wy,this.fragmentShader=Ty,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=Ey(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vl=class extends oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rn=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _l=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ml=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ki(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ay(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Rf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Ry(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bl=class extends ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ys,endingEnd:ys}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xs:r=e,a=2*t-n;break;case uo:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xs:o=e,l=2*n-t;break;case uo:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-d*m+2*d*y-d*p,_=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*p+1,S=(-1-f)*m+(1.5+f)*y+.5*p,v=f*m-f*y;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+_*o[c+T]+S*o[l+T]+v*o[u+T];return r}},Ho=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Sl=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},El=class extends ai{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[l+p],g=f*d+p*2,_=u[g],S=u[g+1],v=e*d+p*2,T=h[v],E=h[v+1],x=Iy(n,t,_,T,s);r[p]=Ip(x,y,S,E,m)}return r}};function Ip(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cy(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Iy(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ip(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Cy(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ki(t,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ki(e.times,Array),values:Ki(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),oo(e.settings)&&(n.settings={inTangents:Ki(e.settings.inTangents,Array),outTangents:Ki(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new El(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case bs:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth;break;case Ch:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return bs;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return Ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;oo(this.settings)&&(Cf(this.settings.inTangents,e),Cf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;oo(this.settings)&&(If(this.settings.inTangents,e),If(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&m0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ja,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function If(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=bs;var Di=class extends Rn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Ms;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};zo.prototype.ValueTypeName="color";var ki=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};ki.prototype.ValueTypeName="number";var wl=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ni=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};Ni.prototype.ValueTypeName="quaternion";Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Rn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Ms;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};ns.prototype.ValueTypeName="vector";var Cs=class{constructor(e="",t=-1,n=[],s=vc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ly(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Rn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Ay(l);l=Rf(l,1,h),c=Rf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ki(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Py(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ki;case"vector":case"vector2":case"vector3":case"vector4":return ns;case"color":return zo;case"quaternion":return Ni;case"bool":case"boolean":return Di;case"string":return Ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ly(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Py(i.type);if(i.times===void 0){let n=[],s=[];Ry(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),oo(i.settings)&&(t.settings={inTangents:Ki(i.settings.inTangents,Float32Array),outTangents:Ki(i.settings.outTangents,Float32Array)}),t}var ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Pf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Pf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Pf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Tl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pp=new Tl,li=class{constructor(e){this.manager=e!==void 0?e:Pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};li.DEFAULT_MATERIAL_NAME="__DEFAULT";var wi={},Nh=class extends Error{constructor(e,t){super(e),this.response=t}},Tr=class extends li{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ri.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(wi[e]!==void 0){wi[e].push({onLoad:t,onProgress:n,onError:s});return}wi[e]=[],wi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=wi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,y=0,m=new ReadableStream({start(g){_();function _(){u.read().then(({done:S,value:v})=>{if(S)g.close();else{y+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:f});for(let E=0,x=h.length;E<x;E++){let M=h[E];M.onProgress&&M.onProgress(T)}g.enqueue(v),_()}},S=>{g.error(S)})}}});return new Response(m)}else throw new Nh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ri.add(`file:${e}`,c);let h=wi[e];delete wi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=wi[e];if(h===void 0)throw this.manager.itemError(e),c;delete wi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sr=new WeakMap,Al=class extends li{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ri.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=sr.get(o);u===void 0&&(u=[],sr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=ur("img");function l(){h(),t&&t(this);let u=sr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}sr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ri.remove(`image:${e}`);let d=sr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ri.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Go=class extends li{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,o=new Al(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Is=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vo=class extends Is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Th=new et,Lf=new P,Df=new P,Ar=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),Df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Df),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Th,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===hr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ka=new P,Ja=new gn,si=new P,Wo=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ka,Ja,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,Ja,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ka,Ja,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,Ja,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zi=new P,kf=new de,Nf=new de,Yt=class extends Wo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,kf,Nf),t.subVectors(Nf,kf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ao*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uh=class extends Ar{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ss*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Xo=class extends Is{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Uh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Bh=class extends Ar{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},$o=class extends Is{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ps=class extends Wo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oh=class extends Ar{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ah=new WeakMap,qo=class extends li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ri.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Ah.has(o)===!0?(s&&s(Ah.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ri.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ah.set(l,c),ri.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var rr=-90,or=1,Rr=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(rr,or,e,t);s.layers=this.layers,this.add(s);let r=new Yt(rr,or,e,t);r.layers=this.layers,this.add(r);let o=new Yt(rr,or,e,t);o.layers=this.layers,this.add(o);let a=new Yt(rr,or,e,t);a.layers=this.layers,this.add(a);let l=new Yt(rr,or,e,t);l.layers=this.layers,this.add(l);let c=new Yt(rr,or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Rl=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){gn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;gn.multiplyQuaternionsFlat(e,o,e,t,e,n),gn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},_u="\\[\\]\\.:\\/",Dy=new RegExp("["+_u+"]","g"),Mu="[^"+_u+"]",ky="[^"+_u.replace("\\.","")+"]",Ny=/((?:WC+[\/:])*)/.source.replace("WC",Mu),Uy=/(WCOD+)?/.source.replace("WCOD",ky),By=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),Oy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),Fy=new RegExp("^"+Ny+Uy+By+Oy+"$"),Hy=["material","materials","bones","map"],Fh=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dy,"")}static parseTrackName(e){let t=Fy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Fh;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Il=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:ys,endingEnd:ys};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=lp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case hp:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case vc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===cp;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===ap){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=xs,s.endingEnd=xs):(e?s.endingStart=this.zeroSlopeAtStart?xs:ys:s.endingStart=uo,t?s.endingEnd=this.zeroSlopeAtEnd?xs:ys:s.endingEnd=uo)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},zy=new Float32Array(1),Yo=class extends ei{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=s[u],f=d.name,p=h[f];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let y=t&&t._propertyBindings[u].binding.parsedPath;p=new Cl(St.create(n,f,y),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ho(new Float32Array(2),new Float32Array(2),1,zy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Cs.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=vc),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Il(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Cs.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Uf=new et,Zo=class{constructor(e,t,n=0,s=1/0){this.ray=new ji(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uf),this}intersectObject(e,t=!0,n=[]){return Hh(e,this,n,t),n.sort(Bf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Hh(e[s],this,n,t);return n.sort(Bf),n}};function Bf(i,e){return i.distance-e.distance}function Hh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Hh(r[o],e,t,!0)}}var Au=class Au{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Au.prototype.isMatrix2=!0;var zh=Au;function bu(i,e,t,n){let s=Gy(n);switch(t){case ou:return i*e;case Fl:return i*e/s.components*s.byteLength;case Hl:return i*e/s.components*s.byteLength;case is:return i*e*2/s.components*s.byteLength;case zl:return i*e*2/s.components*s.byteLength;case au:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case Gl:return i*e*4/s.components*s.byteLength;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:case $l:return Math.max(i,16)*Math.max(e,8)/4;case Vl:case Xl:return Math.max(i,8)*Math.max(e,8)/2;case ql:case Yl:case Kl:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:case na:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gc:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ia:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gy(i){switch(i){case Cn:case nu:return{byteLength:1,components:1};case Dr:case iu:case ni:return{byteLength:2,components:1};case Bl:case Ol:return{byteLength:2,components:4};case ti:case Ul:case Fn:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wy(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],y=u[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let y=u[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Xy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$y=`#ifdef USE_ALPHAHASH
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
#endif`,qy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ky=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jy=`#ifdef USE_AOMAP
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
#endif`,jy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qy=`#ifdef USE_BATCHING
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
#endif`,ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sx=`#ifdef USE_IRIDESCENCE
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
#endif`,rx=`#ifdef USE_BUMPMAP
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,px=`#define PI 3.141592653589793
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
} // validated`,mx=`vec3 transformedNormal = objectNormal;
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
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_x="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Px=`#ifdef USE_GRADIENTMAP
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
}`,Lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nx=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Ux=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zx=`PhysicalMaterial material;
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
#endif`,Gx=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vx=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$x=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ev=`#if defined( USE_POINTS_UV )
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
#endif`,tv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sv=`#if defined( USE_MORPHCOLORS )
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
#endif`,rv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ov=`#ifdef USE_MORPHTARGETS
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
#endif`,av=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fv=`#ifdef USE_NORMALMAP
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
#endif`,pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cv=`float getShadowMask() {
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
}`,Iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pv=`#ifdef USE_SKINNING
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
#endif`,Lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ov=`#ifdef USE_TRANSMISSION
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
#endif`,Fv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xv=`uniform sampler2D t2D;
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`#include <common>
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
}`,Jv=`#if DEPTH_PACKING == 3200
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
}`,jv=`#define DISTANCE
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
}`,Qv=`#define DISTANCE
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`uniform float scale;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 diffuse;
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
}`,o_=`#define LAMBERT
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
}`,a_=`#define LAMBERT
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
}`,l_=`#define MATCAP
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
}`,c_=`#define MATCAP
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
}`,h_=`#define NORMAL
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
}`,u_=`#define NORMAL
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
}`,d_=`#define PHONG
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
}`,f_=`#define PHONG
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
}`,p_=`#define STANDARD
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
}`,m_=`#define STANDARD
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
}`,g_=`#define TOON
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
}`,y_=`#define TOON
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
}`,x_=`uniform float size;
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
}`,v_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,M_=`uniform vec3 color;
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
}`,b_=`uniform float rotation;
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
}`,S_=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Xy,alphahash_pars_fragment:$y,alphamap_fragment:qy,alphamap_pars_fragment:Yy,alphatest_fragment:Zy,alphatest_pars_fragment:Ky,aomap_fragment:Jy,aomap_pars_fragment:jy,batching_pars_vertex:Qy,batching_vertex:ex,begin_vertex:tx,beginnormal_vertex:nx,bsdfs:ix,iridescence_fragment:sx,bumpmap_pars_fragment:rx,clipping_planes_fragment:ox,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:lx,clipping_planes_vertex:cx,color_fragment:hx,color_pars_fragment:ux,color_pars_vertex:dx,color_vertex:fx,common:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:yx,emissivemap_fragment:xx,emissivemap_pars_fragment:vx,colorspace_fragment:_x,colorspace_pars_fragment:Mx,envmap_fragment:bx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:Ex,envmap_pars_vertex:wx,envmap_physical_pars_fragment:Ux,envmap_vertex:Tx,fog_vertex:Ax,fog_pars_vertex:Rx,fog_fragment:Cx,fog_pars_fragment:Ix,gradientmap_pars_fragment:Px,lightmap_pars_fragment:Lx,lights_lambert_fragment:Dx,lights_lambert_pars_fragment:kx,lights_pars_begin:Nx,lights_toon_fragment:Bx,lights_toon_pars_fragment:Ox,lights_phong_fragment:Fx,lights_phong_pars_fragment:Hx,lights_physical_fragment:zx,lights_physical_pars_fragment:Gx,lights_fragment_begin:Vx,lights_fragment_maps:Wx,lights_fragment_end:Xx,lightprobes_pars_fragment:$x,logdepthbuf_fragment:qx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:Zx,logdepthbuf_vertex:Kx,map_fragment:Jx,map_pars_fragment:jx,map_particle_fragment:Qx,map_particle_pars_fragment:ev,metalnessmap_fragment:tv,metalnessmap_pars_fragment:nv,morphinstance_vertex:iv,morphcolor_vertex:sv,morphnormal_vertex:rv,morphtarget_pars_vertex:ov,morphtarget_vertex:av,normal_fragment_begin:lv,normal_fragment_maps:cv,normal_pars_fragment:hv,normal_pars_vertex:uv,normal_vertex:dv,normalmap_pars_fragment:fv,clearcoat_normal_fragment_begin:pv,clearcoat_normal_fragment_maps:mv,clearcoat_pars_fragment:gv,iridescence_pars_fragment:yv,opaque_fragment:xv,packing:vv,premultiplied_alpha_fragment:_v,project_vertex:Mv,dithering_fragment:bv,dithering_pars_fragment:Sv,roughnessmap_fragment:Ev,roughnessmap_pars_fragment:wv,shadowmap_pars_fragment:Tv,shadowmap_pars_vertex:Av,shadowmap_vertex:Rv,shadowmask_pars_fragment:Cv,skinbase_vertex:Iv,skinning_pars_vertex:Pv,skinning_vertex:Lv,skinnormal_vertex:Dv,specularmap_fragment:kv,specularmap_pars_fragment:Nv,tonemapping_fragment:Uv,tonemapping_pars_fragment:Bv,transmission_fragment:Ov,transmission_pars_fragment:Fv,uv_pars_fragment:Hv,uv_pars_vertex:zv,uv_vertex:Gv,worldpos_vertex:Vv,background_vert:Wv,background_frag:Xv,backgroundCube_vert:$v,backgroundCube_frag:qv,cube_vert:Yv,cube_frag:Zv,depth_vert:Kv,depth_frag:Jv,distance_vert:jv,distance_frag:Qv,equirect_vert:e_,equirect_frag:t_,linedashed_vert:n_,linedashed_frag:i_,meshbasic_vert:s_,meshbasic_frag:r_,meshlambert_vert:o_,meshlambert_frag:a_,meshmatcap_vert:l_,meshmatcap_frag:c_,meshnormal_vert:h_,meshnormal_frag:u_,meshphong_vert:d_,meshphong_frag:f_,meshphysical_vert:p_,meshphysical_frag:m_,meshtoon_vert:g_,meshtoon_frag:y_,points_vert:x_,points_frag:v_,shadow_vert:__,shadow_frag:M_,sprite_vert:b_,sprite_frag:S_},De={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},di={basic:{uniforms:yn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:yn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:yn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:yn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:yn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:yn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:yn([De.points,De.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:yn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:yn([De.common,De.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:yn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:yn([De.sprite,De.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:yn([De.common,De.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:yn([De.lights,De.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};di.physical={uniforms:yn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var bc={r:0,b:0,g:0},E_=new et,em=new tt;em.set(-1,0,0,0,1,0,0,0,1);function w_(i,e,t,n,s,r){let o=new Ve(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let v=_.backgroundBlurriness>0;S=e.get(S,v)}return S}function p(_){let S=!1,v=f(_);v===null?m(o,a):v&&v.isColor&&(m(v,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,S){let v=f(S);v&&v.isCubeTexture?(c===void 0&&(c=new N(new ke(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Os(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(em),c.material.toneMapped=ut.getTransfer(v.colorSpace)!==_t,(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new N(new ts(2,2),new oi({name:"BackgroundMaterial",uniforms:Os(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ut.getTransfer(v.colorSpace)!==_t,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,S){_.getRGB(bc,vu(i)),t.buffers.color.setClear(bc.r,bc.g,bc.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:y,dispose:g}}function T_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(C,k,O,I,F){let W=!1,H=u(C,I,O,k);r!==H&&(r=H,c(r.object)),W=f(C,I,O,F),W&&p(C,I,O,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(C,k,O,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,k,O,I){let F=I.wireframe===!0,W=n[k.id];W===void 0&&(W={},n[k.id]=W);let H=C.isInstancedMesh===!0?C.id:0,te=W[H];te===void 0&&(te={},W[H]=te);let z=te[O.id];z===void 0&&(z={},te[O.id]=z);let Z=z[F];return Z===void 0&&(Z=d(l()),z[F]=Z),Z}function d(C){let k=[],O=[],I=[];for(let F=0;F<t;F++)k[F]=0,O[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:O,attributeDivisors:I,object:C,attributes:{},index:null}}function f(C,k,O,I){let F=r.attributes,W=k.attributes,H=0,te=O.getAttributes();for(let z in te)if(te[z].location>=0){let Q=F[z],Ce=W[z];if(Ce===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(Ce=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(Ce=C.instanceColor)),Q===void 0||Q.attribute!==Ce||Ce&&Q.data!==Ce.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function p(C,k,O,I){let F={},W=k.attributes,H=0,te=O.getAttributes();for(let z in te)if(te[z].location>=0){let Q=W[z];Q===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor));let Ce={};Ce.attribute=Q,Q&&Q.data&&(Ce.data=Q.data),F[z]=Ce,H++}r.attributes=F,r.attributesNum=H,r.index=I}function y(){let C=r.newAttributes;for(let k=0,O=C.length;k<O;k++)C[k]=0}function m(C){g(C,0)}function g(C,k){let O=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;O[C]=1,I[C]===0&&(i.enableVertexAttribArray(C),I[C]=1),F[C]!==k&&(i.vertexAttribDivisor(C,k),F[C]=k)}function _(){let C=r.newAttributes,k=r.enabledAttributes;for(let O=0,I=k.length;O<I;O++)k[O]!==C[O]&&(i.disableVertexAttribArray(O),k[O]=0)}function S(C,k,O,I,F,W,H){H===!0?i.vertexAttribIPointer(C,k,O,F,W):i.vertexAttribPointer(C,k,O,I,F,W)}function v(C,k,O,I){y();let F=I.attributes,W=O.getAttributes(),H=k.defaultAttributeValues;for(let te in W){let z=W[te];if(z.location>=0){let Z=F[te];if(Z===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),Z!==void 0){let Q=Z.normalized,Ce=Z.itemSize,Pe=e.get(Z);if(Pe===void 0)continue;let $=Pe.buffer,he=Pe.type,Te=Pe.bytesPerElement,ze=he===i.INT||he===i.UNSIGNED_INT||Z.gpuType===Ul;if(Z.isInterleavedBufferAttribute){let ge=Z.data,ie=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Ie=Z.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let ve=0;ve<z.locationSize;ve++)g(z.location+ve,ge.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ve=0;ve<z.locationSize;ve++)m(z.location+ve);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ve=0;ve<z.locationSize;ve++)S(z.location+ve,Ce/z.locationSize,he,Q,ie*Te,(Ie+Ce/z.locationSize*ve)*Te,ze)}else{if(Z.isInstancedBufferAttribute){for(let ge=0;ge<z.locationSize;ge++)g(z.location+ge,Z.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ge=0;ge<z.locationSize;ge++)m(z.location+ge);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ge=0;ge<z.locationSize;ge++)S(z.location+ge,Ce/z.locationSize,he,Q,Ce*Te,Ce/z.locationSize*ge*Te,ze)}}else if(H!==void 0){let Q=H[te];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(z.location,Q);break;case 3:i.vertexAttrib3fv(z.location,Q);break;case 4:i.vertexAttrib4fv(z.location,Q);break;default:i.vertexAttrib1fv(z.location,Q)}}}}_()}function T(){L();for(let C in n){let k=n[C];for(let O in k){let I=k[O];for(let F in I){let W=I[F];for(let H in W)h(W[H].object),delete W[H];delete I[F]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let k=n[C.id];for(let O in k){let I=k[O];for(let F in I){let W=I[F];for(let H in W)h(W[H].object),delete W[H];delete I[F]}}delete n[C.id]}function x(C){for(let k in n){let O=n[k];for(let I in O){let F=O[I];if(F[C.id]===void 0)continue;let W=F[C.id];for(let H in W)h(W[H].object),delete W[H];delete F[C.id]}}}function M(C){for(let k in n){let O=n[k],I=C.isInstancedMesh===!0?C.id:0,F=O[I];if(F!==void 0){for(let W in F){let H=F[W];for(let te in H)h(H[te].object),delete H[te];delete F[W]}delete O[I],Object.keys(O).length===0&&delete n[k]}}}function L(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function A_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function R_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Wn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Cn&&x!==Fn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:v,maxSamples:T,samples:E}}function C_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Nn,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,S=_*4,v=g.clippingState||null;l.value=v,v=h(p,d,S,f);for(let T=0;T!==S;++T)v[T]=t[T];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=f+y*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,v=f;S!==y;++S,v+=4)o.copy(u[S]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var aa=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ao(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Ds});r.uniforms.tEquirect.value=t;let o=new N(s,r),a=t.minFilter;return t.minFilter===Vn&&(t.minFilter=Zt),new Rr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Lp=256,I_=3,P_=20,tm=256,nm=16,L_=3,D_=new P,k_=new Ve,Ec=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new N(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=D_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(k_));let m=new Rr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lp,mu(e))}_fromTexture(e,t){e.mapping===Ns||e.mapping===Pr?this._setSize(e.image.length===0?Lp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Dp(e,!1,!1),n=Math.log2(e)-I_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ns||e.mapping===Pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Np()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=N_(),this._integrationMaterial=U_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/nm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-L_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(tm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=B_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Dp(i,e,t){return new aa(i,{minFilter:Vn,generateMipmaps:e,type:ni,colorSpace:_n,depthBuffer:t})}function la(i,e,t){return new oi({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:Sn,blending:Ds,depthTest:!1,depthWrite:!1})}function N_(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tm}u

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
	`)}function U_(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nm}},`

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
	`)}function B_(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P_}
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
	`)}function kp(){return la("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Np(){return la("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function O_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Dl||f===kl)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new aa(p.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Dl||f===kl,y=f===Ns||f===Pr;if(p||y){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ec(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new Ec(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Dl?d.mapping=Ns:f===kl&&(d.mapping=Pr),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function F_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_s("WebGLRenderer: "+n+" extension not supported."),s}}}function H_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.array.length:m.array.length/3-1,S=m.count>=65535?vo:xo,v=new S(Math.ceil(_/3)*6,1),T=v.array;if(y!==null){let x=y.array;g=y.version;for(let M=0,L=0;M<_;M+=3){let A=x[M+0],C=x[M+1],k=x[M+2];T[L++]=A,T[L++]=C,T[L++]=C,T[L++]=k,T[L++]=k,T[L++]=A}}else{g=m.version;for(let x=0,M=0;x<_;x+=3){let L=x+0,A=x+1,C=x+2;T[M++]=L,T[M++]=A,T[M++]=A,T[M++]=C,T[M++]=C,T[M++]=L}}v.version=g;let E=r.get(p);E&&e.remove(E),r.set(p,v)}function d(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function z_(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function G_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function V_(i,e,t){let n=new WeakMap,s=new bt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let L=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),y===!0&&(S=3);let v=a.attributes.position.count*S,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*T*4*u),x=new mo(E,v,T,u);x.type=Fn,x.needsUpdate=!0;let M=S*4;for(let A=0;A<u;A++){let C=m[A],k=g[A],O=_[A],I=v*T*4*A;for(let F=0;F<C.count;F++){let W=F*M;f===!0&&(s.fromBufferAttribute(C,F),E[I+W+0]=s.x,E[I+W+1]=s.y,E[I+W+2]=s.z,E[I+W+3]=0),p===!0&&(s.fromBufferAttribute(k,F),E[I+W+4]=s.x,E[I+W+5]=s.y,E[I+W+6]=s.z,E[I+W+7]=0),y===!0&&(s.fromBufferAttribute(O,F),E[I+W+8]=s.x,E[I+W+9]=s.y,E[I+W+10]=s.z,E[I+W+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new de(v,T)},n.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function W_(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var X_={[Zh]:"LINEAR_TONE_MAPPING",[Kh]:"REINHARD_TONE_MAPPING",[Jh]:"CINEON_TONE_MAPPING",[Jo]:"ACES_FILMIC_TONE_MAPPING",[Qh]:"AGX_TONE_MAPPING",[eu]:"NEUTRAL_TONE_MAPPING",[jh]:"CUSTOM_TONE_MAPPING"};function $_(i,e,t,n,s,r){let o=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Rt;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let u=new vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new N(h,u),f=new Ps(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,_=null,S=[],v=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let x=0;x<S.length;x++){let M=S[x];M.setSize&&M.setSize(T,E)}},this.setEffects=function(T){S=T,v=S.length>0&&S[0].isRenderPass===!0;let E=o.width,x=o.height;S.length>0&&a===null&&(a=new Un(E,x,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new Un(E,x,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(L=>L.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Pi(E,x),r===!0&&(c.format=Oi,c.type=Bs)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let L=0;L<S.length;L++){let A=S[L];A.setSize&&A.setSize(E,x),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,E){if(m||T.toneMapping===hi&&S.length===0)return!1;if(_=E,E!==null){let x=E.width,M=E.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return v===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=hi,!0},this.hasRenderPass=function(){return v},this.end=function(T,E){T.toneMapping=g,m=!0;let x=o,M=a;for(let L=0;L<S.length;L++){let A=S[L];A.enabled!==!1&&(A.render(T,M,x,E),A.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(p!==T.outputColorSpace||y!==T.toneMapping){p=T.outputColorSpace,y=T.toneMapping,u.defines={},ut.getTransfer(p)===_t&&(u.defines.SRGB_TRANSFER="");let L=X_[y];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(_),T.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var im=new Kt,sm=new Pi(1,1),rm=new Ro(1),om=new mo,am=new cl,lm=new Ao,Up=[],Bp=[],Op=new Float32Array(16),Fp=new Float32Array(9),Hp=new Float32Array(4);function Ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Up[s];if(r===void 0&&(r=new Float32Array(s),Up[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tc(i,e){let t=Bp[e];t===void 0&&(t=new Int32Array(e),Bp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function q_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function Z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function J_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Hp.set(n),i.uniformMatrix2fv(this.addr,!1,Hp),Qt(t,n)}}function j_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Fp.set(n),i.uniformMatrix3fv(this.addr,!1,Fp),Qt(t,n)}}function Q_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Op.set(n),i.uniformMatrix4fv(this.addr,!1,Op),Qt(t,n)}}function eM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function nM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function iM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function sM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function aM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function Ac(i){return i.version===0&&(i.compareFunction=uu,i.needsUpdate=!0),i}function lM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ac(sm):r=im,t.setTexture2D(e||r,s)}function cM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||am,s)}function hM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ac(rm):r=lm,t.setTextureCube(e||r,s)}function uM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||om,s)}function dM(i){switch(i){case 5126:return q_;case 35664:return Y_;case 35665:return Z_;case 35666:return K_;case 35674:return J_;case 35675:return j_;case 35676:return Q_;case 5124:case 35670:return eM;case 35667:case 35671:return tM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return oM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return uM}}function fM(i,e){i.uniform1fv(this.addr,e)}function pM(i,e){let t=Ur(e,this.size,2);i.uniform2fv(this.addr,t)}function mM(i,e){let t=Ur(e,this.size,3);i.uniform3fv(this.addr,t)}function gM(i,e){let t=Ur(e,this.size,4);i.uniform4fv(this.addr,t)}function yM(i,e){let t=Ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xM(i,e){let t=Ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vM(i,e){let t=Ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _M(i,e){i.uniform1iv(this.addr,e)}function MM(i,e){i.uniform2iv(this.addr,e)}function bM(i,e){i.uniform3iv(this.addr,e)}function SM(i,e){i.uniform4iv(this.addr,e)}function EM(i,e){i.uniform1uiv(this.addr,e)}function wM(i,e){i.uniform2uiv(this.addr,e)}function TM(i,e){i.uniform3uiv(this.addr,e)}function AM(i,e){i.uniform4uiv(this.addr,e)}function RM(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ac(sm):o=im;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function CM(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||am,r[o])}function IM(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ac(rm):o=lm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function PM(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||om,r[o])}function LM(i){switch(i){case 5126:return fM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return yM;case 35675:return xM;case 35676:return vM;case 5124:case 35670:return _M;case 35667:case 35671:return MM;case 35668:case 35672:return bM;case 35669:case 35673:return SM;case 5125:return EM;case 36294:return wM;case 36295:return TM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return PM}}var Iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dM(t.type)}},Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=LM(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ru=/(\w+)(\])?(\[|\.)?/g;function zp(i,e){i.seq.push(e),i.map[e.id]=e}function DM(i,e,t){let n=i.name,s=n.length;for(Ru.lastIndex=0;;){let r=Ru.exec(n),o=Ru.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){zp(t,c===void 0?new Iu(a,i,e):new Pu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Lu(a),zp(t,u)),t=u}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);DM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Gp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kM=37297,NM=0;function UM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Vp=new tt;function BM(i){ut._getMatrix(Vp,ut.workingColorSpace,i);let e=`mat3( ${Vp.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case fo:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+UM(i.getShaderSource(e),a)}else return r}function OM(i,e){let t=BM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var FM={[Zh]:"Linear",[Kh]:"Reinhard",[Jh]:"Cineon",[Jo]:"ACESFilmic",[Qh]:"AgX",[eu]:"Neutral",[jh]:"Custom"};function HM(i,e){let t=FM[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sc=new P;function zM(){ut.getLuminanceCoefficients(Sc);let i=Sc.x.toFixed(4),e=Sc.y.toFixed(4),t=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function VM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function WM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function oa(i){return i!==""}function Xp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $p(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var XM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(i){return i.replace(XM,$M)}function $M(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Du(t)}var qM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qp(i){return i.replace(qM,YM)}function YM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ZM={[Ko]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function KM(i){return ZM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var JM={[Pr]:"ENVMAP_MODE_REFRACTION"};function jM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":JM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QM={[Yh]:"ENVMAP_BLENDING_MULTIPLY",[sp]:"ENVMAP_BLENDING_MIX",[rp]:"ENVMAP_BLENDING_ADD"};function eb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":QM[i.combine]||"ENVMAP_BLENDING_NONE"}function tb(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=KM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jM(t),u=eb(t),d=GM(t),f=VM(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oa).join(`
`),m.length>0&&(m+=`
`)):(y=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),m=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?ht.tonemapping_pars_fragment:"",t.toneMapping!==hi?HM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,OM("linearToOutputTexel",t.outputColorSpace),zM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=Du(o),o=Xp(o,t),o=$p(o,t),a=Du(a),a=Xp(a,t),a=$p(a,t),o=qp(o),a=qp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+o,S=g+m+a,v=Gp(s,s.VERTEX_SHADER,_),T=Gp(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(A){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(T)||"",I=C.trim(),F=k.trim(),W=O.trim(),H=!0,te=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,T);else{let z=Wp(s,v,"vertex"),Z=Wp(s,T,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+z+`
`+Z)}else I!==""?Xe("WebGLProgram: Program Info Log:",I):(F===""||W==="")&&(te=!1);te&&(A.diagnostics={runnable:H,programLog:I,vertexShader:{log:F,prefix:y},fragmentShader:{log:W,prefix:m}})}s.deleteShader(v),s.deleteShader(T),x=new Nr(s,p),M=WM(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,kM)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=NM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}var nb=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nu(e),t.set(e,n)),n}},Nu=class{constructor(e){this.id=nb++,this.code=e,this.usedTimes=0}};function ib(i){return i===is||i===na||i===ia}function sb(i,e,t,n,s,r){let o=new pr,a=new ku,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,L,A,C,k){let O=A.fog,I=C.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||F,W),te=d[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=Z!==void 0?Z.length:0,Ce=0;I.morphAttributes.position!==void 0&&(Ce=1),I.morphAttributes.normal!==void 0&&(Ce=2),I.morphAttributes.color!==void 0&&(Ce=3);let Pe,$,he,Te;if(te){let Le=di[te];Pe=Le.vertexShader,$=Le.fragmentShader}else{Pe=x.vertexShader,$=x.fragmentShader;let Le=a.getVertexShaderStage(x),Mt=a.getFragmentShaderStage(x);a.update(x,Le,Mt),he=Le.id,Te=Mt.id}let ze=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),ie=C.isInstancedMesh===!0,Ie=C.isBatchedMesh===!0,ve=!!x.map,Je=!!x.matcap,Ke=!!H,K=Ke&&H.isPMREMTexture===!0,le=!!x.aoMap,se=!!x.lightMap,me=!!x.bumpMap&&x.wireframe===!1,ue=!!x.normalMap,nt=!!x.displacementMap,Ge=!!x.emissiveMap,ot=!!x.metalnessMap,at=!!x.roughnessMap,lt=x.anisotropy>0,B=x.clearcoat>0,Ot=x.diffuseRoughness>0,st=x.dispersion>0,yt=x.retroreflectivity>0,_e=x.iridescence>0,Pt=x.sheen>0,$e=x.transmission>0,Ye=lt&&!!x.anisotropyMap,R=B&&!!x.clearcoatMap,b=B&&!!x.clearcoatNormalMap,G=B&&!!x.clearcoatRoughnessMap,ce=Ot&&!!x.diffuseRoughnessMap,oe=_e&&!!x.iridescenceMap,xe=_e&&!!x.iridescenceThicknessMap,Me=Pt&&!!x.sheenColorMap,j=Pt&&!!x.sheenRoughnessMap,ne=!!x.specularMap,Se=!!x.specularColorMap,D=!!x.specularIntensityMap,re=$e&&!!x.transmissionMap,J=$e&&!!x.thicknessMap,Ee=!!x.gradientMap,ye=!!x.alphaMap,be=x.alphaTest>0,qe=!!x.alphaHash,ct=!!x.extensions,fe=hi;x.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Ze=K?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,rt={shaderID:te,shaderType:x.type,shaderName:x.name,vertexShader:Pe,fragmentShader:$,defines:x.defines,customVertexShaderID:he,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Ie,batchingColor:Ie&&C._colorsTexture!==null,instancing:ie,instancingColor:ie&&C.instanceColor!==null,instancingMorph:ie&&C.morphTexture!==null,outputColorSpace:ze===null?i.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ve,matcap:Je,envMap:Ke,envMapMode:Ke&&H.mapping,envMapPMREM:K,envMapMaxLod:K?Ze.length-1:null,envMapSize:K?Ze[0].width:null,aoMap:le,lightMap:se,bumpMap:me,normalMap:ue,displacementMap:nt,emissiveMap:Ge,normalMapObjectSpace:ue&&x.normalMapType===dp,normalMapTangentSpace:ue&&x.normalMapType===_c,packedNormalMap:ue&&x.normalMapType===_c&&ib(x.normalMap.format),metalnessMap:ot,roughnessMap:at,anisotropy:lt,anisotropyMap:Ye,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:Ot,diffuseRoughnessMap:ce,dispersion:st,retroreflection:yt,iridescence:_e,iridescenceMap:oe,iridescenceThicknessMap:xe,sheen:Pt,sheenColorMap:Me,sheenRoughnessMap:j,specularMap:ne,specularColorMap:Se,specularIntensityMap:D,transmission:$e,transmissionMap:re,thicknessMap:J,gradientMap:Ee,opaque:x.transparent===!1&&x.blending===Ir&&x.alphaToCoverage===!1,alphaMap:ye,alphaTest:be,alphaHash:qe,combine:x.combine,mapUv:ve&&f(x.map.channel),aoMapUv:le&&f(x.aoMap.channel),lightMapUv:se&&f(x.lightMap.channel),bumpMapUv:me&&f(x.bumpMap.channel),normalMapUv:ue&&f(x.normalMap.channel),displacementMapUv:nt&&f(x.displacementMap.channel),emissiveMapUv:Ge&&f(x.emissiveMap.channel),metalnessMapUv:ot&&f(x.metalnessMap.channel),roughnessMapUv:at&&f(x.roughnessMap.channel),anisotropyMapUv:Ye&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:ne&&f(x.specularMap.channel),specularColorMapUv:Se&&f(x.specularColorMap.channel),specularIntensityMapUv:D&&f(x.specularIntensityMap.channel),transmissionMapUv:re&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:ye&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ue||lt),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(ve||ye),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&ue===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:k.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:ve&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:Ge&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===En,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ct&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&x.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function y(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)M.push(L),M.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let M=d[x.type],L;if(M){let A=di[M];L=Cp.clone(A.uniforms)}else L=x.uniforms;return L}function S(x,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new tb(i,M,x,s),c.push(L),h.set(M,L)),L}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:E}}function rb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ob(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,y,m,g){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=o(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=m,_.group=g),e++,_}function l(d,f,p,y,m,g,_){_.reversedDepth===!0&&(m=-m);let S=a(d,f,p,y,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(d,f,p,y,m,g){let _=a(d,f,p,y,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||ob),n.length>1&&n.sort(f||Zp),s.length>1&&s.sort(f||Zp)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ab(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Kp,i.set(n,[o])):s>=r.length?(o=new Kp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function lb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ve};break;case"SpotLight":t={position:new P,direction:new P,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function cb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var hb=0;function ub(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function db(i){let e=new lb,t=cb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new et,o=new et;function a(c){let h=0,u=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,p=0,y=0,m=0,g=0,_=0,S=0,v=0,T=0,E=0,x=0,M=0,L=0,A=0;c.sort(ub);for(let k=0,O=c.length;k<O;k++){let I=c[k],F=I.color,W=I.intensity,H=I.distance,te=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===is?te=I.shadow.map.texture:te=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*W,u+=F.g*W,d+=F.b*W;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],W);A++}else if(I.isSunLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,Q=t.get(I);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=te;let Ce=Z.getViewportCount();for(let Pe=0;Pe<Ce;Pe++)n.sunShadowMatrix[y+Pe]=Z.getMatrix(Pe),n.sunShadowCascade[y+Pe]=Z._cascadeData[Pe];y+=Ce,p++}n.sun[f]=z,f++}else if(I.isDirectionalLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,Q=t.get(I);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=te,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=z,m++}else if(I.isSpotLight){let z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(F).multiplyScalar(W),z.distance=H,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[_]=z;let Z=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,Z.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[_]=Z.matrix,I.castShadow){let Q=t.get(I);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=te,x++}_++}else if(I.isRectAreaLight){let z=e.get(I);z.color.copy(F).multiplyScalar(W),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=z,S++}else if(I.isPointLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let Z=I.shadow,Q=t.get(I);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=te,n.pointShadowMatrix[g]=I.shadow.matrix,E++}n.point[g]=z,g++}else if(I.isHemisphereLight){let z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(W),z.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[v]=z,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==S||C.hemiLength!==v||C.numSunShadows!==p||C.numDirectionalShadows!==T||C.numPointShadows!==E||C.numSpotShadows!==x||C.numSpotMaps!==M||C.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=A,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=_,C.rectAreaLength=S,C.hemiLength=v,C.numSunShadows=p,C.numDirectionalShadows=T,C.numPointShadows=E,C.numSpotShadows=x,C.numSpotMaps=M,C.numLightProbes=A,n.version=hb++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let v=c[_];if(v.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(v.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Jp(i){let e=new db(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function fb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Jp(i),e.set(s,[a])):r>=o.length?(a=new Jp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mb=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gb=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],yb=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],jp=new et,ra=new P,Cu=new P;function xb(i,e,t){let n=new Qi,s=new de,r=new de,o=new bt,a=new _l,l=new Ml,c={},h=t.maxTextureSize,u={[ci]:Sn,[Sn]:ci,[En]:En},d=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:pb,fragmentShader:mb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new N(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ko;let g=this.type;this.render=function(E,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Ll&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ko);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ds),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=g!==this.type;O&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=E.length;I<F;I++){let W=E[I],H=W.shadow;if(H===void 0){Xe("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let te=H.getFrameExtents();s.multiply(te),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,H.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=z,H.map===null||O===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Cr){if(W.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Un(s.x,s.y,{format:is,type:ni,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Pi(s.x,s.y,Fn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=Ri,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Wt,H.map.depthTexture.magFilter=Wt}else W.isPointLight?(H.map=new aa(s.x),H.map.depthTexture=new Ro(s.x,ti)):(H.map=new Un(s.x,s.y),H.map.depthTexture=new Pi(s.x,s.y,ti)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=Ri,this.type===Ko?(H.map.depthTexture.compareFunction=z?hu:cu,H.map.depthTexture.minFilter=Zt,H.map.depthTexture.magFilter=Zt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Wt,H.map.depthTexture.magFilter=Wt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,M);let Q=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let Ce=0;Ce<Z;Ce++){let Pe=H.getCamera(Ce);if(W.isPointLight){let $=H.camera,he=H.matrix,Te=W.distance||$.far;Te!==$.far&&($.far=Te,$.updateProjectionMatrix()),ra.setFromMatrixPosition(W.matrixWorld),$.position.copy(ra),Cu.copy($.position),Cu.add(gb[Ce]),$.up.copy(yb[Ce]),$.lookAt(Cu),$.updateMatrixWorld(),he.makeTranslation(-ra.x,-ra.y,-ra.z),jp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(jp,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(H.map),i.clear());let $=H.getViewport(Ce);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(o)}n=H.getFrustum(Ce),v(x,M,Pe,W,Q,this.type)}H.isPointLightShadow!==!0&&this.type===Cr&&_(H,M),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,A,C)};function _(E,x){let M=e.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Un(s.x,s.y,{format:is,type:ni}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,M,f,y,null)}function S(E,x,M,L){let A=null,C=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)A=C;else if(A=M.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=A.uuid,O=x.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let F=I[O];F===void 0&&(F=A.clone(),I[O]=F,x.addEventListener("dispose",T)),A=F}if(A.visible=x.visible,A.wireframe=x.wireframe,L===Cr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let k=i.properties.get(A);k.light=M}return A}function v(E,x,M,L,A,C){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Cr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let I=e.update(E),F=E.material;if(Array.isArray(F)){let W=I.groups;for(let H=0,te=W.length;H<te;H++){let z=W[H],Z=F[z.materialIndex];if(Z&&Z.visible){let Q=S(E,Z,L,C);E.onBeforeShadow(i,E,x,M,I,Q,z),i.renderBufferDirect(M,null,I,Q,E,z),E.onAfterShadow(i,E,x,M,I,Q,z)}}}else if(F.visible){let W=S(E,F,L,C);E.onBeforeShadow(i,E,x,M,I,W,null),i.renderBufferDirect(M,null,I,W,E,null),E.onAfterShadow(i,E,x,M,I,W,null)}}let O=E.children;for(let I=0,F=O.length;I<F;I++)v(O[I],x,M,L,A,C)}function T(E){E.target.removeEventListener("dispose",T);for(let M in c){let L=c[M],A=E.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function vb(i,e){function t(){let D=!1,re=new bt,J=null,Ee=new bt(0,0,0,0);return{setMask:function(ye){J!==ye&&!D&&(i.colorMask(ye,ye,ye,ye),J=ye)},setLocked:function(ye){D=ye},setClear:function(ye,be,qe,ct,fe){fe===!0&&(ye*=ct,be*=ct,qe*=ct),re.set(ye,be,qe,ct),Ee.equals(re)===!1&&(i.clearColor(ye,be,qe,ct),Ee.copy(re))},reset:function(){D=!1,J=null,Ee.set(-1,0,0,0)}}}function n(){let D=!1,re=!1,J=null,Ee=null,ye=null;return{setReversed:function(be){if(re!==be){let qe=e.get("EXT_clip_control");be?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),re=be;let ct=ye;ye=null,this.setClear(ct)}},getReversed:function(){return re},setTest:function(be){be?ge(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(be){J!==be&&!D&&(i.depthMask(be),J=be)},setFunc:function(be){if(re&&(be=bp[be]),Ee!==be){switch(be){case el:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=be}},setLocked:function(be){D=be},setClear:function(be){ye!==be&&(ye=be,re&&(be=1-be),i.clearDepth(be))},reset:function(){D=!1,J=null,Ee=null,ye=null,re=!1}}}function s(){let D=!1,re=null,J=null,Ee=null,ye=null,be=null,qe=null,ct=null,fe=null;return{setTest:function(Ze){D||(Ze?ge(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(Ze){re!==Ze&&!D&&(i.stencilMask(Ze),re=Ze)},setFunc:function(Ze,rt,Le){(J!==Ze||Ee!==rt||ye!==Le)&&(i.stencilFunc(Ze,rt,Le),J=Ze,Ee=rt,ye=Le)},setOp:function(Ze,rt,Le){(be!==Ze||qe!==rt||ct!==Le)&&(i.stencilOp(Ze,rt,Le),be=Ze,qe=rt,ct=Le)},setLocked:function(Ze){D=Ze},setClear:function(Ze){fe!==Ze&&(i.clearStencil(Ze),fe=Ze)},reset:function(){D=!1,re=null,J=null,Ee=null,ye=null,be=null,qe=null,ct=null,fe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,m=!1,g=null,_=null,S=null,v=null,T=null,E=null,x=null,M=new Ve(0,0,0),L=0,A=!1,C=null,k=null,O=null,I=null,F=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,te=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=te>=1):z.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=te>=2);let Z=null,Q={},Ce=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),$=new bt().fromArray(Ce),he=new bt().fromArray(Pe);function Te(D,re,J,Ee){let ye=new Uint8Array(4),be=i.createTexture();i.bindTexture(D,be),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<J;qe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(re+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return be}let ze={};ze[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),ze[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ze[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(i.DEPTH_TEST),o.setFunc(lr),me(!1),ue(Gh),ge(i.CULL_FACE),le(Ds);function ge(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function ie(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ie(D,re){return d[D]!==re?(i.bindFramebuffer(D,re),d[D]=re,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=re),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=re),!0):!1}function ve(D,re){let J=p,Ee=!1;if(D){J=f.get(re),J===void 0&&(J=[],f.set(re,J));let ye=D.textures;if(J.length!==ye.length||J[0]!==i.COLOR_ATTACHMENT0){for(let be=0,qe=ye.length;be<qe;be++)J[be]=i.COLOR_ATTACHMENT0+be;J.length=ye.length,Ee=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(J)}function Je(D){return y!==D?(i.useProgram(D),y=D,!0):!1}let Ke={[ks]:i.FUNC_ADD,[zf]:i.FUNC_SUBTRACT,[Gf]:i.FUNC_REVERSE_SUBTRACT};Ke[Vf]=i.MIN,Ke[Wf]=i.MAX;let K={[Xf]:i.ZERO,[$f]:i.ONE,[qf]:i.SRC_COLOR,[$h]:i.SRC_ALPHA,[Qf]:i.SRC_ALPHA_SATURATE,[Jf]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[Yf]:i.ONE_MINUS_SRC_COLOR,[qh]:i.ONE_MINUS_SRC_ALPHA,[jf]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[ep]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[np]:i.CONSTANT_ALPHA,[ip]:i.ONE_MINUS_CONSTANT_ALPHA};function le(D,re,J,Ee,ye,be,qe,ct,fe,Ze){if(D===Ds){m===!0&&(ie(i.BLEND),m=!1);return}if(m===!1&&(ge(i.BLEND),m=!0),D!==Hf){if(D!==g||Ze!==A){if((_!==ks||T!==ks)&&(i.blendEquation(i.FUNC_ADD),_=ks,T=ks),Ze)switch(D){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vh:i.blendFunc(i.ONE,i.ONE);break;case Wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",D);break}else switch(D){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",D);break}S=null,v=null,E=null,x=null,M.set(0,0,0),L=0,g=D,A=Ze}return}ye=ye||re,be=be||J,qe=qe||Ee,(re!==_||ye!==T)&&(i.blendEquationSeparate(Ke[re],Ke[ye]),_=re,T=ye),(J!==S||Ee!==v||be!==E||qe!==x)&&(i.blendFuncSeparate(K[J],K[Ee],K[be],K[qe]),S=J,v=Ee,E=be,x=qe),(ct.equals(M)===!1||fe!==L)&&(i.blendColor(ct.r,ct.g,ct.b,fe),M.copy(ct),L=fe),g=D,A=!1}function se(D,re){D.side===En?ie(i.CULL_FACE):ge(i.CULL_FACE);let J=D.side===Sn;re&&(J=!J),me(J),D.blending===Ir&&D.transparent===!1?le(Ds):le(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Ee=D.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ge(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(D){C!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),C=D)}function ue(D){D!==Of?(ge(i.CULL_FACE),D!==k&&(D===Gh?i.cullFace(i.BACK):D===Ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),k=D}function nt(D){D!==O&&(H&&i.lineWidth(D),O=D)}function Ge(D,re,J){D?(ge(i.POLYGON_OFFSET_FILL),(I!==re||F!==J)&&(I=re,F=J,o.getReversed()&&(re=-re,J=-J),i.polygonOffset(re,J))):ie(i.POLYGON_OFFSET_FILL)}function ot(D){D?ge(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function at(D){D===void 0&&(D=i.TEXTURE0+W-1),Z!==D&&(i.activeTexture(D),Z=D)}function lt(D,re,J){J===void 0&&(Z===null?J=i.TEXTURE0+W-1:J=Z);let Ee=Q[J];Ee===void 0&&(Ee={type:void 0,texture:void 0},Q[J]=Ee),(Ee.type!==D||Ee.texture!==re)&&(Z!==J&&(i.activeTexture(J),Z=J),i.bindTexture(D,re||ze[D]),Ee.type=D,Ee.texture=re)}function B(){let D=Q[Z];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ot(){try{i.compressedTexImage2D(...arguments)}catch(D){je("WebGLState:",D)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(D){je("WebGLState:",D)}}function yt(){try{i.texSubImage2D(...arguments)}catch(D){je("WebGLState:",D)}}function _e(){try{i.texSubImage3D(...arguments)}catch(D){je("WebGLState:",D)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){je("WebGLState:",D)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(D){je("WebGLState:",D)}}function Ye(){try{i.texStorage2D(...arguments)}catch(D){je("WebGLState:",D)}}function R(){try{i.texStorage3D(...arguments)}catch(D){je("WebGLState:",D)}}function b(){try{i.texImage2D(...arguments)}catch(D){je("WebGLState:",D)}}function G(){try{i.texImage3D(...arguments)}catch(D){je("WebGLState:",D)}}function ce(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function oe(D,re){u[D]!==re&&(i.pixelStorei(D,re),u[D]=re)}function xe(D){$.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function Me(D){he.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),he.copy(D))}function j(D,re){let J=c.get(re);J===void 0&&(J=new WeakMap,c.set(re,J));let Ee=J.get(D);Ee===void 0&&(Ee=i.getUniformBlockIndex(re,D.name),i.uniformBlockBinding(re,Ee,Ee),J.set(D,Ee))}function ne(D,re,J){let ye=c.get(re).get(D);l[ye]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,J),l[ye]=J)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,Q={},d={},l={},f=new WeakMap,p=[],y=null,m=!1,g=null,_=null,S=null,v=null,T=null,E=null,x=null,M=new Ve(0,0,0),L=0,A=!1,C=null,k=null,O=null,I=null,F=null,$.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:ie,bindFramebuffer:Ie,drawBuffers:ve,useProgram:Je,setBlending:le,setMaterial:se,setFlipSided:me,setCullFace:ue,setLineWidth:nt,setPolygonOffset:Ge,setScissorTest:ot,activeTexture:at,bindTexture:lt,unbindTexture:B,compressedTexImage2D:Ot,compressedTexImage3D:st,texImage2D:b,texImage3D:G,pixelStorei:oe,getParameter:ce,updateUBOMapping:j,uniformBlockBinding:ne,texStorage2D:Ye,texStorage3D:R,texSubImage2D:yt,texSubImage3D:_e,compressedTexSubImage2D:Pt,compressedTexSubImage3D:$e,scissor:xe,viewport:Me,reset:Se}}function _b(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return m?new OffscreenCanvas(R,b):ur("canvas")}function _(R,b,G){let ce=1,oe=Ye(R);if((oe.width>G||oe.height>G)&&(ce=G/Math.max(oe.width,oe.height)),ce<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let xe=Math.floor(ce*oe.width),Me=Math.floor(ce*oe.height);d===void 0&&(d=g(xe,Me));let j=b?g(xe,Me):d;return j.width=xe,j.height=Me,j.getContext("2d").drawImage(R,0,0,xe,Me),Xe("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+xe+"x"+Me+")."),j}else return"data"in R&&Xe("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function S(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,b,G,ce,oe,xe=!1){if(R!==null){if(i[R]!==void 0)return i[R];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Me;ce&&(Me=e.get("EXT_texture_norm16"),Me||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&Me&&(j=Me.R16_EXT),G===i.SHORT&&Me&&(j=Me.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),b===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&Me&&(j=Me.RG16_EXT),G===i.SHORT&&Me&&(j=Me.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&Me&&(j=Me.RGB16_EXT),G===i.SHORT&&Me&&(j=Me.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let ne=xe?fo:ut.getTransfer(oe);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=ne===_t?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Me&&(j=Me.RGBA16_EXT),G===i.SHORT&&Me&&(j=Me.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(R,b){let G;return R?b===null||b===ti||b===Bs?G=i.DEPTH24_STENCIL8:b===Fn?G=i.DEPTH32F_STENCIL8:b===Dr&&(G=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ti||b===Bs?G=i.DEPTH_COMPONENT24:b===Fn?G=i.DEPTH_COMPONENT32F:b===Dr&&(G=i.DEPTH_COMPONENT16),G}function M(R,b){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Wt&&R.minFilter!==Zt?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function L(R){let b=new WeakRef(R);n.get(R).__ref=b,p.add(b),y.register(R,b,b)}function A(R){let b=n.get(R).__ref;b!==void 0&&(p.delete(b),y.unregister(b))}function C(R){O(R.target)}function k(R){I(R.target)}function O(R){R.removeEventListener("dispose",C),A(R),W(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function I(R){R.removeEventListener("dispose",k),A(R),te(R)}function F(){for(let R of p){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):O(b))}p.clear(),u.clear()}function W(R){let b=n.get(R);if(b.__webglInit===void 0)return;let G=R.source,ce=f.get(G);if(ce){let oe=ce[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&H(R),Object.keys(ce).length===0&&f.delete(G)}n.remove(R)}function H(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let G=R.source,ce=f.get(G);delete ce[b.__cacheKey],o.memory.textures--}function te(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&O(G),R.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(b.__webglFramebuffer[oe]))for(let xe=0;xe<b.__webglFramebuffer[oe].length;xe++)i.deleteFramebuffer(b.__webglFramebuffer[oe][xe]);else i.deleteFramebuffer(b.__webglFramebuffer[oe]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[oe])}else{if(Array.isArray(b.__webglFramebuffer))for(let oe=0;oe<b.__webglFramebuffer.length;oe++)i.deleteFramebuffer(b.__webglFramebuffer[oe]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let oe=0;oe<b.__webglColorRenderbuffer.length;oe++)b.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[oe]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ce=R.textures;for(let oe=0,xe=ce.length;oe<xe;oe++){let Me=n.get(ce[oe]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(ce[oe])}n.remove(R)}let z=0;function Z(){z=0}function Q(){return z}function Ce(R){z=R}function Pe(){let R=z;return R>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,R}function $(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function he(R,b){let G=n.get(R);if(R.isVideoTexture&&Pt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let ce=R.image;if(ce===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{se(G,R,b);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function Te(R,b){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){se(G,R,b);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function ze(R,b){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){se(G,R,b);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function ge(R,b){let G=n.get(R);if(R.version>0&&G.__version!==R.version){me(G,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let ie={[Qn]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[cr]:i.MIRRORED_REPEAT},Ie={[Wt]:i.NEAREST,[Nl]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Lr]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},ve={[pp]:i.NEVER,[uu]:i.ALWAYS,[mp]:i.LESS,[cu]:i.LEQUAL,[gp]:i.EQUAL,[hu]:i.GEQUAL,[yp]:i.GREATER,[xp]:i.NOTEQUAL};function Je(R,b){if(b.type===Fn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Zt||b.magFilter===Lr||b.magFilter===Us||b.magFilter===Vn||b.minFilter===Zt||b.minFilter===Lr||b.minFilter===Us||b.minFilter===Vn)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ie[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ie[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ie[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ie[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ie[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ve[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wt||b.minFilter!==Us&&b.minFilter!==Vn||b.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ke(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",C),L(b));let ce=b.source,oe=f.get(ce);oe===void 0&&(oe={},f.set(ce,oe));let xe=$(b);if(xe!==R.__cacheKey){oe[xe]===void 0&&(oe[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),oe[xe].usedTimes++;let Me=oe[R.__cacheKey];Me!==void 0&&(oe[R.__cacheKey].usedTimes--,Me.usedTimes===0&&H(b)),R.__cacheKey=xe,R.__webglTexture=oe[xe].texture}return G}function K(R,b,G){return Math.floor(Math.floor(R/G)/b)}function le(R,b,G,ce){let xe=R.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,ce,b.data);else{xe.sort((D,re)=>D.start-re.start);let Me=0;for(let D=1;D<xe.length;D++){let re=xe[Me],J=xe[D],Ee=re.start+re.count,ye=K(J.start,b.width,4),be=K(re.start,b.width,4);J.start<=Ee+1&&ye===be&&K(J.start+J.count-1,b.width,4)===ye?re.count=Math.max(re.count,J.start+J.count-re.start):(++Me,xe[Me]=J)}xe.length=Me+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let D=0,re=xe.length;D<re;D++){let J=xe[D],Ee=Math.floor(J.start/4),ye=Math.ceil(J.count/4),be=Ee%b.width,qe=Math.floor(Ee/b.width),ct=ye,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(i.TEXTURE_2D,0,be,qe,ct,fe,G,ce,b.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function se(R,b,G){let ce=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ce=i.TEXTURE_3D);let oe=Ke(R,b),xe=b.source;t.bindTexture(ce,R.__webglTexture,i.TEXTURE0+G);let Me=n.get(xe);if(xe.version!==Me.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let fe=ut.getPrimaries(ut.workingColorSpace),Ze=b.colorSpace===Fi?null:ut.getPrimaries(b.colorSpace),rt=b.colorSpace===Fi||fe===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ne=_(b.image,!1,s.maxTextureSize);ne=$e(b,ne);let Se=r.convert(b.format,b.colorSpace),D=r.convert(b.type),re=E(b.internalFormat,Se,D,b.normalized,b.colorSpace,b.isVideoTexture);Je(ce,b);let J,Ee=b.mipmaps,ye=b.isVideoTexture!==!0,be=Me.__version===void 0||oe===!0,qe=xe.dataReady,ct=M(b,ne);if(b.isDepthTexture)re=x(b.format===Oi,b.type),be&&(ye?t.texStorage2D(i.TEXTURE_2D,1,re,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,re,ne.width,ne.height,0,Se,D,null));else if(b.isDataTexture)if(Ee.length>0){ye&&be&&t.texStorage2D(i.TEXTURE_2D,ct,re,Ee[0].width,Ee[0].height);for(let fe=0,Ze=Ee.length;fe<Ze;fe++)J=Ee[fe],ye?qe&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,J.width,J.height,Se,D,J.data):t.texImage2D(i.TEXTURE_2D,fe,re,J.width,J.height,0,Se,D,J.data);b.generateMipmaps=!1}else ye?(be&&t.texStorage2D(i.TEXTURE_2D,ct,re,ne.width,ne.height),qe&&le(b,ne,Se,D)):t.texImage2D(i.TEXTURE_2D,0,re,ne.width,ne.height,0,Se,D,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ye&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,re,Ee[0].width,Ee[0].height,ne.depth);for(let fe=0,Ze=Ee.length;fe<Ze;fe++)if(J=Ee[fe],b.format!==Wn)if(Se!==null)if(ye){if(qe)if(b.layerUpdates.size>0){let rt=bu(J.width,J.height,b.format,b.type);for(let Le of b.layerUpdates){let Mt=J.data.subarray(Le*rt/J.data.BYTES_PER_ELEMENT,(Le+1)*rt/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Le,J.width,J.height,1,Se,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,J.width,J.height,ne.depth,Se,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,re,J.width,J.height,ne.depth,0,J.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,J.width,J.height,ne.depth,Se,D,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,re,J.width,J.height,ne.depth,0,Se,D,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ye&&be&&t.texStorage2D(i.TEXTURE_2D,ct,re,Ee[0].width,Ee[0].height);for(let fe=0,Ze=Ee.length;fe<Ze;fe++)J=Ee[fe],b.format!==Wn?Se!==null?ye?qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,J.width,J.height,Se,J.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,re,J.width,J.height,0,J.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?qe&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,J.width,J.height,Se,D,J.data):t.texImage2D(i.TEXTURE_2D,fe,re,J.width,J.height,0,Se,D,J.data)}else if(b.isDataArrayTexture)if(ye){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,re,ne.width,ne.height,ne.depth),qe)if(b.layerUpdates.size>0){let fe=bu(ne.width,ne.height,b.format,b.type);for(let Ze of b.layerUpdates){let rt=ne.data.subarray(Ze*fe/ne.data.BYTES_PER_ELEMENT,(Ze+1)*fe/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,ne.width,ne.height,1,Se,D,rt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Se,D,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,ne.width,ne.height,ne.depth,0,Se,D,ne.data);else if(b.isData3DTexture)ye?(be&&t.texStorage3D(i.TEXTURE_3D,ct,re,ne.width,ne.height,ne.depth),qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Se,D,ne.data)):t.texImage3D(i.TEXTURE_3D,0,re,ne.width,ne.height,ne.depth,0,Se,D,ne.data);else if(b.isFramebufferTexture){if(be)if(ye)t.texStorage2D(i.TEXTURE_2D,ct,re,ne.width,ne.height);else{let fe=ne.width,Ze=ne.height;for(let rt=0;rt<ct;rt++)t.texImage2D(i.TEXTURE_2D,rt,re,fe,Ze,0,Se,D,null),fe>>=1,Ze>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let fe=i.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),ne.parentNode!==fe){fe.appendChild(ne),u.add(b),fe.onpaint=Ze=>{let rt=Ze.changedElements;for(let Le of u)rt.includes(Le.image)&&(Le.needsUpdate=!0)},fe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{let rt=i.RGBA,Le=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,rt,Le,Mt,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(ye&&be){let fe=Ye(Ee[0]);t.texStorage2D(i.TEXTURE_2D,ct,re,fe.width,fe.height)}for(let fe=0,Ze=Ee.length;fe<Ze;fe++)J=Ee[fe],ye?qe&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Se,D,J):t.texImage2D(i.TEXTURE_2D,fe,re,Se,D,J);b.generateMipmaps=!1}else if(ye){if(be){let fe=Ye(ne);t.texStorage2D(i.TEXTURE_2D,ct,re,fe.width,fe.height)}qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,D,ne)}else t.texImage2D(i.TEXTURE_2D,0,re,Se,D,ne);S(b)&&b.mipmapsAutoUpdate===!0&&v(ce),Me.__version=xe.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function me(R,b,G){if(b.image.length!==6)return;let ce=Ke(R,b),oe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let xe=n.get(oe);if(oe.version!==xe.__version||ce===!0){t.activeTexture(i.TEXTURE0+G);let Me=ut.getPrimaries(ut.workingColorSpace),j=b.colorSpace===Fi?null:ut.getPrimaries(b.colorSpace),ne=b.colorSpace===Fi||Me===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Se=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,re=[];for(let Le=0;Le<6;Le++)!Se&&!D?re[Le]=_(b.image[Le],!0,s.maxCubemapSize):re[Le]=D?b.image[Le].image:b.image[Le],re[Le]=$e(b,re[Le]);let J=re[0],Ee=r.convert(b.format,b.colorSpace),ye=r.convert(b.type),be=E(b.internalFormat,Ee,ye,b.normalized,b.colorSpace),qe=b.isVideoTexture!==!0,ct=xe.__version===void 0||ce===!0,fe=oe.dataReady,Ze=M(b,J);Je(i.TEXTURE_CUBE_MAP,b);let rt;if(b.isDepthTexture){if(be=x(b.format===Oi,b.type),ct)if(qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,J.width,J.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,be,J.width,J.height,0,Ee,ye,null)}else if(Se){qe&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,be,J.width,J.height);for(let Le=0;Le<6;Le++){rt=re[Le].mipmaps;for(let Mt=0;Mt<rt.length;Mt++){let tn=rt[Mt];b.format!==Wn?Ee!==null?qe?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Mt,0,0,tn.width,tn.height,Ee,tn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Mt,be,tn.width,tn.height,0,tn.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Mt,0,0,tn.width,tn.height,Ee,ye,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Mt,be,tn.width,tn.height,0,Ee,ye,tn.data)}}}else{if(rt=b.mipmaps,qe&&ct){rt.length>0&&Ze++;let Le=Ye(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,be,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(D){qe?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,re[Le].width,re[Le].height,Ee,ye,re[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,be,re[Le].width,re[Le].height,0,Ee,ye,re[Le].data);for(let Mt=0;Mt<rt.length;Mt++){let Vi=rt[Mt].image[Le].image;qe?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Mt+1,0,0,Vi.width,Vi.height,Ee,ye,Vi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Mt+1,be,Vi.width,Vi.height,0,Ee,ye,Vi.data)}}else{qe?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Ee,ye,re[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,be,Ee,ye,re[Le]);for(let Mt=0;Mt<rt.length;Mt++){let tn=rt[Mt];qe?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Mt+1,0,0,Ee,ye,tn.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Mt+1,be,Ee,ye,tn.image[Le])}}}S(b)&&b.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),xe.__version=oe.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ue(R,b,G,ce,oe,xe){let Me=r.convert(G.format,G.colorSpace),j=r.convert(G.type),ne=E(G.internalFormat,Me,j,G.normalized,G.colorSpace),Se=n.get(b),D=n.get(G);if(D.__renderTarget=b,!Se.__hasExternalTextures){let re=Math.max(1,b.width>>xe),J=Math.max(1,b.height>>xe);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,xe,ne,re,J,b.depth,0,Me,j,null):t.texImage2D(oe,xe,ne,re,J,0,Me,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),_e(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,oe,D.__webglTexture,0,yt(b)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,oe,D.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(R,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let ce=b.depthTexture,oe=ce&&ce.isDepthTexture?ce.type:null,xe=x(b.stencilBuffer,oe),Me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(b),xe,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(b),xe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,R)}else{let ce=b.textures;for(let oe=0;oe<ce.length;oe++){let xe=ce[oe],Me=r.convert(xe.format,xe.colorSpace),j=r.convert(xe.type),ne=E(xe.internalFormat,Me,j,xe.normalized,xe.colorSpace);_e(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(b),ne,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(b),ne,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ne,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(R,b,G){let ce=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(b.depthTexture);oe.__renderTarget=b;let xe=ce?b.depthTexture.image[0]:b.depthTexture.image;(!oe.__webglTexture||xe.width!==b.width||xe.height!==b.height)&&(xe.width=b.width,xe.height=b.height,b.depthTexture.needsUpdate=!0),ce?ge(b.depthTexture,0):he(b.depthTexture,0);let Me=oe.__webglTexture,j=yt(b),ne=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Se=b.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ri)_e(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ne,Me,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ne,Me,0);else if(b.depthTexture.format===Oi)_e(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ne,Me,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ne,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(R){let b=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let ce=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ce){let oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ce.removeEventListener("dispose",oe)};ce.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=ce}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let ce=0;ce<6;ce++)Ge(b.__webglFramebuffer[ce],R,ce);else R.texture.mipmaps.length>0?Ge(b.__webglFramebuffer[0],R,0):Ge(b.__webglFramebuffer,R,0);else if(G){b.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ce]),b.__webglDepthbuffer[ce]===void 0)b.__webglDepthbuffer[ce]=i.createRenderbuffer(),nt(b.__webglDepthbuffer[ce],R,!1);else{let oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,xe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),nt(b.__webglDepthbuffer,R,!1);else{let oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(R,b,G){let ce=n.get(R);b!==void 0&&ue(ce.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ot(R)}function lt(R){let b=R.texture,G=n.get(R),ce=n.get(b);R.addEventListener("dispose",k),L(R);let oe=R.textures,xe=R.isWebGLCubeRenderTarget===!0,Me=oe.length>1;if(Me||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=b.version,o.memory.textures++),xe){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let ne=0;ne<b.mipmaps.length;ne++)G.__webglFramebuffer[j][ne]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Me)for(let j=0,ne=oe.length;j<ne;j++){let Se=n.get(oe[j]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&_e(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<oe.length;j++){let ne=oe[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let Se=r.convert(ne.format,ne.colorSpace),D=r.convert(ne.type),re=E(ne.internalFormat,Se,D,ne.normalized,ne.colorSpace,R.isXRRenderTarget===!0),J=yt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,re,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Je(i.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)ue(G.__webglFramebuffer[j][ne],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ne);else ue(G.__webglFramebuffer[j],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(b)?v(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let j=0,ne=oe.length;j<ne;j++){let Se=oe[j],D=n.get(Se),re=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,D.__webglTexture),Je(re,Se),ue(G.__webglFramebuffer,R,Se,i.COLOR_ATTACHMENT0+j,re,0),S(Se)&&v(re)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ce.__webglTexture),Je(j,b),b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)ue(G.__webglFramebuffer[ne],R,b,i.COLOR_ATTACHMENT0,j,ne);else ue(G.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,j,0);S(b)?v(j):b.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&ot(R)}function B(R){let b=R.textures;for(let G=0,ce=b.length;G<ce;G++){let oe=b[G];if(S(oe)&&oe.mipmapsAutoUpdate===!0){let xe=T(R),Me=n.get(oe).__webglTexture;t.bindTexture(xe,Me),v(xe),t.unbindTexture()}}}let Ot=[];function st(R){if(R.samples>0){if(_e(R)===!1){let b=R.textures,G=R.width,ce=R.height,oe=i.COLOR_BUFFER_BIT,xe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(R),j=b.length>1;if(j)for(let Se=0;Se<b.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Se=0;Se<b.length;Se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Se]);let D=n.get(b[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,G,ce,0,0,G,ce,oe,i.NEAREST),l===!0&&(Ot.length=0,Ot.push(i.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ot.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Se=0;Se<b.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Se]);let D=n.get(b[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function yt(R){return Math.min(s.maxSamples,R.samples)}function _e(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function $e(R,b){let G=R.colorSpace,ce=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==_n&&G!==Fi&&(ut.getTransfer(G)===_t?(ce!==Wn||oe!==Cn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",G)),b}function Ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=Z,this.getTextureUnits=Q,this.setTextureUnits=Ce,this.setTexture2D=he,this.setTexture2DArray=Te,this.setTexture3D=ze,this.setTextureCube=ge,this.rebindTextures=at,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=_e,this.dispose=F}function Mb(i,e){function t(n,s=Fi){let r,o=ut.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===Ul)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===ou)return i.ALPHA;if(n===au)return i.RGB;if(n===Wn)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===Hl)return i.RED_INTEGER;if(n===is)return i.RG;if(n===zl)return i.RG_INTEGER;if(n===Gl)return i.RGBA_INTEGER;if(n===jo||n===Qo||n===ea||n===ta)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Wl||n===Xl||n===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Yl||n===Zl||n===Kl||n===Jl||n===na||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Yl)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kl)return r.COMPRESSED_R11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===pc||n===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===yc||n===ia||n===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sb=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new oi({vertexShader:bb,fragmentShader:Sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new N(new ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends ei{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new Uu,g={},_=t.getContextAttributes(),S=null,v=null,T=[],E=[],x=new de,M=null,L=null,A=new Yt;A.viewport=new bt;let C=new Yt;C.viewport=new bt;let k=[A,C],O=new Rl,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let he=T[$];return he===void 0&&(he=new mr,T[$]=he),he.getTargetRaySpace()},this.getControllerGrip=function($){let he=T[$];return he===void 0&&(he=new mr,T[$]=he),he.getGripSpace()},this.getHand=function($){let he=T[$];return he===void 0&&(he=new mr,T[$]=he),he.getHandSpace()};function W($){let he=E.indexOf($.inputSource);if(he===-1)return;let Te=T[he];Te!==void 0&&(Te.update($.inputSource,$.frame,c||o),Te.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",te);for(let $=0;$<T.length;$++){let he=E[$];he!==null&&(E[$]=null,T[$].disconnect(he))}I=null,F=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(S),f=null,d=null,u=null,s=null,v=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),L!==null){let $=L.camera;$.fov=L.fov,$.zoom=L.zoom,$.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,ze=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=_.stencil?Oi:Ri,ze=_.stencil?Bs:ti);let ie={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Un(d.textureWidth,d.textureHeight,{format:Wn,type:Cn,depthTexture:new Pi(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Un(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te($){for(let he=0;he<$.removed.length;he++){let Te=$.removed[he],ze=E.indexOf(Te);ze>=0&&(E[ze]=null,T[ze].disconnect(Te))}for(let he=0;he<$.added.length;he++){let Te=$.added[he],ze=E.indexOf(Te);if(ze===-1){for(let ie=0;ie<T.length;ie++)if(ie>=E.length){E.push(Te),ze=ie;break}else if(E[ie]===null){E[ie]=Te,ze=ie;break}if(ze===-1)break}let ge=T[ze];ge&&ge.connect(Te)}}function z($,he){he===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(he.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let he=$.near,Te=$.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),O.near=C.near=A.near=he,O.far=C.far=A.far=Te,(I!==O.near||F!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,F=O.far),O.layers.mask=$.layers.mask|6,A.layers.mask=O.layers.mask&-5,C.layers.mask=O.layers.mask&-3;let ze=$.parent,ge=O.cameras;z(O,ze);for(let ie=0;ie<ge.length;ie++)z(ge[ie],ze);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&$.isPerspectiveCamera&&(L={camera:$,fov:$.fov,zoom:$.zoom}),Z($,O,ze)};function Z($,he,Te){Te===null?$.matrix.copy(he.matrixWorld):($.matrix.copy(Te.matrixWorld),$.matrix.invert(),$.matrix.multiply(he.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(he.projectionMatrix),$.projectionMatrixInverse.copy(he.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ss*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function($){return g[$]};let Q=null;function Ce($,he){if(h=he.getViewerPose(c||o),p=he,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ze=!1;Te.length!==O.cameras.length&&(O.cameras.length=0,ze=!0);for(let ve=0;ve<Te.length;ve++){let Je=Te[ve],Ke=null;if(f!==null)Ke=f.getViewport(Je);else{let le=u.getViewSubImage(d,Je);Ke=le.viewport,ve===0&&(e.setRenderTargetTextures(v,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(v))}let K=k[ve];K===void 0&&(K=new Yt,K.layers.enable(ve),K.viewport=new bt,k[ve]=K),K.matrix.fromArray(Je.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Je.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),ve===0&&(O.matrix.copy(K.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ze===!0&&O.cameras.push(K)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let ve=u.getDepthInformation(Te[0]);ve&&ve.isValid&&ve.texture&&m.init(ve,s.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let ve=0;ve<Te.length;ve++){let Je=Te[ve].camera;if(Je){let Ke=g[Je];Ke||(Ke=new Co,g[Je]=Ke);let K=u.getCameraImage(Je);Ke.sourceTexture=K}}}}for(let Te=0;Te<T.length;Te++){let ze=E[Te],ge=T[Te];ze!==null&&ge!==void 0&&ge.update(ze,he,c||o)}Q&&Q($,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),p=null}let Pe=new Qp;Pe.setAnimationLoop(Ce),this.setAnimationLoop=function($){Q=$},this.dispose=function(){}}},Eb=new et,cm=new tt;cm.set(-1,0,0,0,1,0,0,0,1);function wb(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,vu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),S=_.envMap,v=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Eb.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(cm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tb(i,e,t,n){let s={},r={};function o(_,S){let v=S.program;n.uniformBlockBinding(_,v,s[_.id])}function a(_,S){let v=s[_.id];v===void 0&&(p(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(_,T);let E=e.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let S=i.createBuffer(),v=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],v=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,x=v.length;E<x;E++){let M=v[E];if(Array.isArray(M))for(let L=0,A=M.length;L<A;L++)h(M[L],E,L,T);else h(M,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,v,T){if(d(_,S,v,T)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let L=0;L<x.length;L++){let A=x[L],C=y(A,!0);u(A,_.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function u(_,S,v){typeof _=="number"||typeof _=="boolean"?S[v]=_:_.isMatrix3?(S[v]=_.elements[0],S[v+1]=_.elements[1],S[v+2]=_.elements[2],S[v+3]=0,S[v+4]=_.elements[3],S[v+5]=_.elements[4],S[v+6]=_.elements[5],S[v+7]=0,S[v+8]=_.elements[6],S[v+9]=_.elements[7],S[v+10]=_.elements[8],S[v+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-v),v):_.toArray(S,v)}function d(_,S,v,T){let E=_.value,x=S+"_"+v;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);let M=T[x],L=!1;for(let A=0;A<E.length;A++)f(E[A],M,A)===!0&&(L=!0);return L}return f(E,T,x)}function f(_,S,v){if(S[v]===void 0)return typeof _=="number"||typeof _=="boolean"?S[v]=_:ArrayBuffer.isView(_)?S[v]=_.slice():S[v]=_.clone(),!0;{let T=S[v];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return S[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let S=_.uniforms,v=0,T=16;for(let x=0,M=S.length;x<M;x++){let L=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,C=L.length;A<C;A++){let k=L[A],O=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(S[x])||Array.isArray(k.value),F=v;for(let H=0,te=O.length;H<te;H++){let z=O[H],Z=y(z,I),Q=v%T,Ce=Q%Z.boundary,Pe=Q+Ce;v+=Ce,Pe!==0&&T-Pe<Z.storage&&(v+=T-Pe),H===0&&(F=v),v+=Z.storage}let W=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new W((v-F)/Float32Array.BYTES_PER_ELEMENT),k.__offset=F}}let E=v%T;return E>0&&(v+=T-E),_.__size=v,_.__cache={},this}function y(_,S){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let S=_.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var Ab=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function Rb(){return ui===null&&(ui=new xr(Ab,16,16,is,ni),ui.name="DFG_LUT",ui.minFilter=Zt,ui.magFilter=Zt,ui.wrapS=zn,ui.wrapT=zn,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var wc=class{constructor(e={}){let{canvas:t=vp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Cn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=f,m=new Set([Gl,zl,Hl]),g=new Set([Cn,ti,Dr,Bs,Bl,Ol]),_=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,E=null,x=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,k=null,O=null,I=null,F=null;this._outputColorSpace=Ft;let W=0,H=0,te=null,z=-1,Z=null,Q=new bt,Ce=new bt,Pe=null,$=new Ve(0),he=0,Te=t.width,ze=t.height,ge=1,ie=null,Ie=null,ve=new bt(0,0,Te,ze),Je=new bt(0,0,Te,ze),Ke=!1,K=new Qi,le=new hl,se=!1,me=!1,ue=new et,nt=new P,Ge=new bt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function lt(){return te===null?ge:1}let B=n;function Ot(w,U){return t.getContext(w,U)}let st,yt,_e,Pt,$e,Ye,R,b,G,ce,oe,xe,Me,j,ne,Se,D,re,J,Ee,ye,be,qe;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Le,!1),B===null){let U="webgl2";if(B=Ot(U,w),B===null)throw Ot(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(w){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),je("WebGLRenderer: "+w.message),w}function ct(){st=new F_(B),st.init(),ye=new Mb(B,st),yt=new R_(B,st,e,ye),_e=new vb(B,st),yt.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),O=B.createFramebuffer(),I=B.createFramebuffer(),F=B.createFramebuffer(),Pt=new G_(B),$e=new rb,Ye=new _b(B,st,_e,$e,yt,ye,Pt),R=new O_(A),b=new Wy(B),be=new T_(B,b),G=new H_(B,b,Pt,be),ce=new W_(B,G,b,be,Pt),re=new V_(B,yt,Ye),ne=new C_($e),oe=new sb(A,R,st,yt,be,ne),xe=new wb(A,$e),Me=new ab,j=new fb(st),D=new w_(A,R,_e,ce,p,l),Se=new xb(A,ce,yt),qe=new Tb(B,Pt,yt,_e),J=new A_(B,st,Pt),Ee=new z_(B,st,Pt),Pt.programs=oe.programs,A.capabilities=yt,A.extensions=st,A.properties=$e,A.renderLists=Me,A.shadowMap=Se,A.state=_e,A.info=Pt}y!==Cn&&(L=new $_(y,t.width,t.height,a,s,r));let fe=new Bu(A,B);this.xr=fe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=st.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=st.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(w){w!==void 0&&(ge=w,this.setSize(Te,ze,!1))},this.getSize=function(w){return w.set(Te,ze)},this.setSize=function(w,U,Y=!0){if(fe.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=w,ze=U,t.width=Math.floor(w*ge),t.height=Math.floor(U*ge),Y===!0&&(t.style.width=w+"px",t.style.height=U+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Te*ge,ze*ge).floor()},this.setDrawingBufferSize=function(w,U,Y){Te=w,ze=U,ge=Y,t.width=Math.floor(w*Y),t.height=Math.floor(U*Y),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(y===Cn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Q)},this.getViewport=function(w){return w.copy(ve)},this.setViewport=function(w,U,Y,V){w.isVector4?ve.set(w.x,w.y,w.z,w.w):ve.set(w,U,Y,V),_e.viewport(Q.copy(ve).multiplyScalar(lt()).round())},this.getScissor=function(w){return w.copy(Je)},this.setScissor=function(w,U,Y,V){w.isVector4?Je.set(w.x,w.y,w.z,w.w):Je.set(w,U,Y,V),_e.scissor(Ce.copy(Je).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(w){_e.setScissorTest(Ke=w)},this.setOpaqueSort=function(w){ie=w},this.setTransparentSort=function(w){Ie=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,Y=!0){let V=0;if(w){let X=!1;if(te!==null){let Ae=te.texture.format;X=m.has(Ae)}if(X){let Ae=te.texture.type,Ue=g.has(Ae),we=D.getClearColor(),Ne=D.getClearAlpha(),We=we.r,it=we.g,mt=we.b;Ue?(_[0]=We,_[1]=it,_[2]=mt,_[3]=Ne,B.clearBufferuiv(B.COLOR,0,_)):(S[0]=We,S[1]=it,S[2]=mt,S[3]=Ne,B.clearBufferiv(B.COLOR,0,S))}else V|=B.COLOR_BUFFER_BIT}U&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),D.dispose(),Me.dispose(),j.dispose(),Ye.dispose(),$e.dispose(),R.dispose(),ce.dispose(),G.dispose(),be.dispose(),qe.dispose(),oe.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Pd),fe.removeEventListener("sessionend",Ld),hs.stop()};function Ze(w){w.preventDefault(),po("WebGLRenderer: Context Lost."),C=!0}function rt(){po("WebGLRenderer: Context Restored."),C=!1;let w=Pt.autoReset,U=Se.enabled,Y=Se.autoUpdate,V=Se.needsUpdate,X=Se.type;ct(),Pt.autoReset=w,Se.enabled=U,Se.autoUpdate=Y,Se.needsUpdate=V,Se.type=X}function Le(w){je("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Mt(w){let U=w.target;U.removeEventListener("dispose",Mt),tn(U)}function tn(w){Vi(w),$e.remove(w)}function Vi(w){let U=$e.get(w).programs;U!==void 0&&(U.forEach(function(Y){oe.releaseProgram(Y)}),w.isShaderMaterial&&oe.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,Y,V,X,Ae){U===null&&(U=ot);let Ue=X.isMesh&&X.matrixWorld.determinantAffine()<0,we=u0(w,U,Y,V,X);_e.setMaterial(V,Ue);let Ne=Y.index,We=1;if(V.wireframe===!0){if(Ne=G.getWireframeAttribute(Y),Ne===void 0)return;We=2}let it=Y.drawRange,mt=Y.attributes.position,Be=it.start*We,gt=(it.start+it.count)*We;Ae!==null&&(Be=Math.max(Be,Ae.start*We),gt=Math.min(gt,(Ae.start+Ae.count)*We)),Ne!==null?(Be=Math.max(Be,0),gt=Math.min(gt,Ne.count)):mt!=null&&(Be=Math.max(Be,0),gt=Math.min(gt,mt.count));let $t=gt-Be;if($t<0||$t===1/0)return;be.setup(X,V,we,Y,Ne);let At,wt=J;if(Ne!==null&&(At=b.get(Ne),wt=Ee,wt.setIndex(At)),X.isMesh)V.wireframe===!0?(_e.setLineWidth(V.wireframeLinewidth*lt()),wt.setMode(B.LINES)):wt.setMode(B.TRIANGLES);else if(X.isLine){let dn=V.linewidth;dn===void 0&&(dn=1),_e.setLineWidth(dn*lt()),X.isLineSegments?wt.setMode(B.LINES):X.isLineLoop?wt.setMode(B.LINE_LOOP):wt.setMode(B.LINE_STRIP)}else X.isPoints?wt.setMode(B.POINTS):X.isSprite&&wt.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(st.get("WEBGL_multi_draw"))wt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let dn=X._multiDrawStarts,Oe=X._multiDrawCounts,xn=X._multiDrawCount,vt=Ne?b.get(Ne).bytesPerElement:1,us=$e.get(V).currentProgram.getUniforms();for(let fn=0;fn<xn;fn++)us.setValue(B,"_gl_DrawID",fn),wt.render(dn[fn]/vt,Oe[fn])}else if(X.isInstancedMesh)wt.renderInstances(Be,$t,X.count);else if(Y.isInstancedBufferGeometry){let dn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Oe=Math.min(Y.instanceCount,dn);wt.renderInstances(Be,$t,Oe)}else wt.render(Be,$t)};function Id(w,U,Y,V){k!==null&&w.isNodeMaterial&&k.setObject(V,w),se===!0&&ne.setState(w,Y,!1),w.transparent===!0&&w.side===En&&w.forceSinglePass===!1?(w.side=Sn,w.needsUpdate=!0,qr(w,U,V),w.side=ci,w.needsUpdate=!0,qr(w,U,V),w.side=En):qr(w,U,V)}this.compile=function(w,U,Y=null){Y===null&&(Y=w),k!==null&&k.renderStart(w,U,Y),E=j.get(Y),E.init(U),M.push(E),Y.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),w!==Y&&w.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),me=this.localClippingEnabled,se=ne.init(this.clippingPlanes,me),se===!0&&ne.setGlobalState(this.clippingPlanes,U),k!==null&&Se.render(E.state.shadowsArray,Y,U);let V=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let Ue=0;Ue<Ae.length;Ue++){let we=Ae[Ue];Id(we,Y,U,X),V.add(we)}else Id(Ae,Y,U,X),V.add(Ae)}),E=M.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(w,U,Y=null){let V=this.compile(w,U,Y);return new Promise(X=>{function Ae(){if(V.forEach(function(Ue){let Ne=$e.get(Ue).currentProgram;(Ne===void 0||Ne.isReady())&&V.delete(Ue)}),V.size===0){X(w);return}setTimeout(Ae,10)}st.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let jc=null;function c0(w){jc&&jc(w)}function Pd(){hs.stop()}function Ld(){hs.start()}let hs=new Qp;hs.setAnimationLoop(c0),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(w){jc=w,fe.setAnimationLoop(w),w===null?hs.stop():hs.start()},fe.addEventListener("sessionstart",Pd),fe.addEventListener("sessionend",Ld),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;k!==null&&k.renderStart(w,U);let Y=fe.enabled===!0&&fe.isPresenting===!0,V=L!==null&&(te===null||Y)&&L.begin(A,te);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(U),U=fe.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,U,te),E=j.get(w,M.length),E.init(U),E.state.textureUnits=Ye.getTextureUnits(),M.push(E),ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?le.setFromArrayCamera(U):K.setFromProjectionMatrix(ue,Gn,U.reversedDepth),me=this.localClippingEnabled,se=ne.init(this.clippingPlanes,me),T=Me.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Ue=A.xr.getDepthSensingMesh();Ue!==null&&Qc(Ue,U,-1/0,A.sortObjects)}Qc(w,U,0,A.sortObjects),T.finish(),k!==null&&k.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(ie,Ie),at=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,at&&D.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),se===!0&&ne.beginShadows();let X=E.state.shadowsArray;if(Se.render(X,w,U),se===!0&&ne.endShadows(),(V&&L.hasRenderPass())===!1){let Ue=T.opaque,we=T.transmissive;if(E.setupLights(),U.isArrayCamera){let Ne=U.cameras;if(we.length>0)for(let We=0,it=Ne.length;We<it;We++){let mt=Ne[We];kd(Ue,we,w,mt)}at&&D.render(w);for(let We=0,it=Ne.length;We<it;We++){let mt=Ne[We];Dd(T,w,mt,mt.viewport)}}else we.length>0&&kd(Ue,we,w,U),at&&D.render(w),Dd(T,w,U)}te!==null&&H===0&&(Ye.updateMultisampleRenderTarget(te),Ye.updateRenderTargetMipmap(te)),V&&L.end(A),w.isScene===!0&&w.onAfterRender(A,w,U),be.resetDefaultState(),z=-1,Z=null,M.pop(),M.length>0?(E=M[M.length-1],Ye.setTextureUnits(E.state.textureUnits),se===!0&&ne.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,k!==null&&k.renderEnd()};function Qc(w,U,Y,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ue=U.isArrayCamera?le:K;if(!w.frustumCulled||w.intersectsFrustum(Ue)){V&&Ge.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ue);let we=ce.update(w),Ne=w.material;Ne.visible&&T.push(w,we,Ne,Y,Ge.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let Ue=U.isArrayCamera?le:K;if(!w.frustumCulled||w.intersectsFrustum(Ue)){let we=ce.update(w),Ne=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ge.copy(w.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ge.copy(we.boundingSphere.center)),Ge.applyMatrix4(w.matrixWorld).applyMatrix4(ue)),Array.isArray(Ne)){let We=we.groups;for(let it=0,mt=We.length;it<mt;it++){let Be=We[it],gt=Ne[Be.materialIndex];gt&&gt.visible&&T.push(w,we,gt,Y,Ge.z,Be,U)}}else Ne.visible&&T.push(w,we,Ne,Y,Ge.z,null,U)}}}let Ae=w.children;for(let Ue=0,we=Ae.length;Ue<we;Ue++)Qc(Ae[Ue],U,Y,V)}function Dd(w,U,Y,V){let{opaque:X,transmissive:Ae,transparent:Ue}=w;E.setupLightsView(Y),se===!0&&ne.setGlobalState(A.clippingPlanes,Y),V&&_e.viewport(Q.copy(V)),X.length>0&&_a(X,U,Y),Ae.length>0&&_a(Ae,U,Y),Ue.length>0&&_a(Ue,U,Y),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function kd(w,U,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Be=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new Un(1,1,{generateMipmaps:!0,type:Be?ni:Cn,minFilter:Vn,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Ae=E.state.transmissionRenderTarget[V.id],Ue=V.viewport||Q;Ae.setSize(Ue.z*A.transmissionResolutionScale,Ue.w*A.transmissionResolutionScale);let we=A.getRenderTarget(),Ne=A.getActiveCubeFace(),We=A.getActiveMipmapLevel();A.setRenderTarget(Ae),A.getClearColor($),he=A.getClearAlpha(),he<1&&A.setClearColor(16777215,.5),A.clear(),at&&D.render(Y);let it=A.toneMapping;A.toneMapping=hi;let mt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),se===!0&&ne.setGlobalState(A.clippingPlanes,V),_a(w,Y,V),Ye.updateMultisampleRenderTarget(Ae),Ye.updateRenderTargetMipmap(Ae),st.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let gt=0,$t=U.length;gt<$t;gt++){let At=U[gt],{object:wt,geometry:dn,material:Oe,group:xn}=At;if(Oe.side===En&&wt.layers.test(V.layers)){let vt=Oe.side;Oe.side=Sn,Oe.needsUpdate=!0,Nd(wt,Y,V,dn,Oe,xn),Oe.side=vt,Oe.needsUpdate=!0,Be=!0}}Be===!0&&(Ye.updateMultisampleRenderTarget(Ae),Ye.updateRenderTargetMipmap(Ae))}A.setRenderTarget(we,Ne,We),A.setClearColor($,he),mt!==void 0&&(V.viewport=mt),A.toneMapping=it}function _a(w,U,Y){let V=U.isScene===!0?U.overrideMaterial:null;for(let X=0,Ae=w.length;X<Ae;X++){let Ue=w[X],{object:we,geometry:Ne,group:We}=Ue,it=Ue.material;it.allowOverride===!0&&V!==null&&(it=V),we.layers.test(Y.layers)&&Nd(we,U,Y,Ne,it,We)}}function Nd(w,U,Y,V,X,Ae){k!==null&&X.isNodeMaterial&&k.setObject(w,X),w.onBeforeRender(A,U,Y,V,X,Ae),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(A,U,Y,V,w,Ae),X.transparent===!0&&X.side===En&&X.forceSinglePass===!1?(X.side=Sn,X.needsUpdate=!0,A.renderBufferDirect(Y,U,V,X,w,Ae),X.side=ci,X.needsUpdate=!0,A.renderBufferDirect(Y,U,V,X,w,Ae),X.side=En):A.renderBufferDirect(Y,U,V,X,w,Ae),w.onAfterRender(A,U,Y,V,X,Ae)}function Ud(w){let U=0;for(let Y of w)Y.texture!==null&&U++;return U}function qr(w,U,Y){U.isScene!==!0&&(U=ot);let V=$e.get(w),X=E.state.lights,Ae=E.state.shadowsArray,Ue=X.state.version,we=oe.getParameters(w,X.state,Ae,U,Y,E.state.lightProbeGridArray),Ne=oe.getProgramCacheKey(we),We=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let it=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=R.get(w.envMap||V.environment,it),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,We===void 0&&(w.addEventListener("dispose",Mt),We=new Map,V.programs=We,V.programVariants=new Map);let mt=We.get(Ne);if(mt!==void 0){if(V.currentProgram===mt&&V.lightsStateVersion===Ue)return Od(w,we),mt}else we.uniforms=oe.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,Y,we),w.onBeforeCompile(we,A),mt=oe.acquireProgram(we,Ne),We.set(Ne,mt),V.uniforms=we.uniforms;let Be=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Be.clippingPlanes=ne.uniform),Od(w,we),V.needsLights=f0(w),V.lightsStateVersion=Ue,V.needsLights&&(Be.ambientLightColor.value=X.state.ambient,Be.lightProbe.value=X.state.probe,Be.sunLights.value=X.state.sun,Be.sunLightShadows.value=X.state.sunShadow,Be.directionalLights.value=X.state.directional,Be.directionalLightShadows.value=X.state.directionalShadow,Be.spotLights.value=X.state.spot,Be.spotLightShadows.value=X.state.spotShadow,Be.rectAreaLights.value=X.state.rectArea,Be.ltc_1.value=X.state.rectAreaLTC1,Be.ltc_2.value=X.state.rectAreaLTC2,Be.pointLights.value=X.state.point,Be.pointLightShadows.value=X.state.pointShadow,Be.hemisphereLights.value=X.state.hemi,Be.sunShadowMatrix.value=X.state.sunShadowMatrix,Be.sunShadowCascade.value=X.state.sunShadowCascade,Be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Be.spotLightMatrix.value=X.state.spotLightMatrix,Be.spotLightMap.value=X.state.spotLightMap,Be.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Ud(E.state.lightProbeGridArray),V.currentProgram=mt,V.uniformsList=null,mt}function h0(w,U,Y,V,X){let Ae=$e.get(w),Ue=Ae.currentProgram.id+","+V+","+X,we=Ae.programVariants.get(Ue);return we===void 0?(we=qr(w,U,Y),Ae.programVariants.set(Ue,we)):(Ae.currentProgram=we,Ae.uniformsList=null,Ae.outputColorSpace=V,Ae.toneMapping=X),we}function Bd(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Nr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Od(w,U){let Y=$e.get(w);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function u0(w,U,Y,V,X){U.isScene!==!0&&(U=ot),Ye.resetTextureUnits();let Ae=U.fog,Ue=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,we=te===null?A.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ut.workingColorSpace,Ne=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,We=R.get(V.envMap||Ue,Ne),it=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,mt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Be=!!Y.morphAttributes.position,gt=!!Y.morphAttributes.normal,$t=!!Y.morphAttributes.color,At=hi;V.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(At=A.toneMapping);let wt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,dn=wt!==void 0?wt.length:0,Oe=$e.get(V),xn=E.state.lights;if(se===!0&&(me===!0||w!==Z)){let Dt=w===Z&&V.id===z;ne.setState(V,w,Dt)}let vt=!1,us=!1;V.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==xn.state.version||X.isBatchedMesh&&Oe.batching===!1||!X.isBatchedMesh&&Oe.batching===!0||X.isBatchedMesh&&Oe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Oe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Oe.instancing===!1||!X.isInstancedMesh&&Oe.instancing===!0||X.isSkinnedMesh&&Oe.skinning===!1||!X.isSkinnedMesh&&Oe.skinning===!0||X.isInstancedMesh&&Oe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Oe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Oe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Oe.instancingMorph===!1&&X.morphTexture!==null||Oe.envMap!==We||V.fog===!0&&Oe.fog!==Ae||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ne.numPlanes||Oe.numIntersection!==ne.numIntersection)||Oe.vertexAlphas!==it||Oe.vertexTangents!==mt||Oe.morphTargets!==Be||Oe.morphNormals!==gt||Oe.morphColors!==$t||Oe.morphTargetsCount!==dn||Oe.numLightProbeGrids!==Ud(E.state.lightProbeGridArray)?vt=!0:(Oe.outputColorSpace!==we||Oe.toneMapping!==At)&&(us=!0):(vt=!0,Oe.__version=V.version);let fn=Oe.currentProgram;(vt===!0||us===!0)&&(fn=us===!0?h0(V,U,X,we,At):qr(V,U,X),k&&V.isNodeMaterial&&k.onUpdateProgram(V,fn,Oe));let Ma=!1,Wi=!1,ds=!1,xt=fn.getUniforms(),cn=Oe.uniforms;if(_e.useProgram(fn.program)&&(Ma=!0,Wi=!0,ds=!0),V.id!==z&&(z=V.id,Wi=!0),Ma||Z!==w){_e.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xt.setValue(B,"projectionMatrix",w.projectionMatrix),xt.setValue(B,"viewMatrix",w.matrixWorldInverse);let nn=xt.map.cameraPosition;nn!==void 0&&nn.setValue(B,nt.setFromMatrixPosition(w.matrixWorld)),yt.logarithmicDepthBuffer&&xt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,Wi=!0,ds=!0)}if(Oe.needsLights&&(xn.state.sunShadowMap.length>0&&xt.setValue(B,"sunShadowMap",xn.state.sunShadowMap,Ye),xn.state.directionalShadowMap.length>0&&xt.setValue(B,"directionalShadowMap",xn.state.directionalShadowMap,Ye),xn.state.spotShadowMap.length>0&&xt.setValue(B,"spotShadowMap",xn.state.spotShadowMap,Ye),xn.state.pointShadowMap.length>0&&xt.setValue(B,"pointShadowMap",xn.state.pointShadowMap,Ye)),X.isSkinnedMesh){xt.setOptional(B,X,"bindMatrix"),xt.setOptional(B,X,"bindMatrixInverse");let Dt=X.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),xt.setValue(B,"boneTexture",Dt.boneTexture,Ye))}X.isBatchedMesh&&(xt.setOptional(B,X,"batchingTexture"),xt.setValue(B,"batchingTexture",X._matricesTexture,Ye),xt.setOptional(B,X,"batchingIdTexture"),xt.setValue(B,"batchingIdTexture",X._indirectTexture,Ye),xt.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&xt.setValue(B,"batchingColorTexture",X._colorsTexture,Ye));let Zn=Y.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&re.update(X,Y,fn),(Wi||Oe.receiveShadow!==X.receiveShadow)&&(Oe.receiveShadow=X.receiveShadow,xt.setValue(B,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(cn.envMapIntensity.value=U.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=Rb()),Wi){if(xt.setValue(B,"toneMappingExposure",A.toneMappingExposure),Oe.needsLights&&d0(cn,ds),Ae&&V.fog===!0&&xe.refreshFogUniforms(cn,Ae),xe.refreshMaterialUniforms(cn,V,ge,ze,E.state.transmissionRenderTarget[w.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Dt=v,nn=0;for(let vi of E.state.lightProbeGridArray)vi.texture!==null&&(Dt.textures[nn]=vi.texture,Dt.min[nn]=vi.boundingBox.min,Dt.max[nn]=vi.boundingBox.max,Dt.resolution[nn]=vi.resolution,nn++);for(let vi in Dt)Dt[vi].length=nn;cn.probesSH.value=Dt.textures,cn.probesMin.value=Dt.min,cn.probesMax.value=Dt.max,cn.probesResolution.value=Dt.resolution}Nr.upload(B,Bd(Oe),cn,Ye)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Nr.upload(B,Bd(Oe),cn,Ye),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xt.setValue(B,"center",X.center),xt.setValue(B,"modelViewMatrix",X.modelViewMatrix),xt.setValue(B,"normalMatrix",X.normalMatrix),xt.setValue(B,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Dt=V.uniformsGroups;for(let nn=0,vi=Dt.length;nn<vi;nn++){let Hd=Dt[nn];qe.update(Hd,fn),qe.bind(Hd,fn)}}return fn}function d0(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function f0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(w,U,Y){let V=$e.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),$e.get(w.texture).__webglTexture=U,$e.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let Y=$e.get(w);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,Y=0){te=w,W=U,H=Y;let V=null,X=!1,Ae=!1;if(w){let we=$e.get(w);if(we.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(B.FRAMEBUFFER,we.__webglFramebuffer),Q.copy(w.viewport),Ce.copy(w.scissor),Pe=w.scissorTest,_e.viewport(Q),_e.scissor(Ce),_e.setScissorTest(Pe),z=-1;return}else if(we.__webglFramebuffer===void 0)Ye.setupRenderTarget(w);else if(we.__hasExternalTextures)Ye.rebindTextures(w,$e.get(w.texture).__webglTexture,$e.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let it=w.depthTexture;if(we.__boundDepthTexture!==it){if(it!==null&&$e.has(it)&&(w.width!==it.image.width||w.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(w)}}let Ne=w.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ae=!0);let We=$e.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[U])?V=We[U][Y]:V=We[U],X=!0):w.samples>0&&Ye.useMultisampledRTT(w)===!1?V=$e.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?V=We[Y]:V=We,Q.copy(w.viewport),Ce.copy(w.scissor),Pe=w.scissorTest}else Q.copy(ve).multiplyScalar(ge).floor(),Ce.copy(Je).multiplyScalar(ge).floor(),Pe=Ke;if(Y!==0&&(V=O),_e.bindFramebuffer(B.FRAMEBUFFER,V)&&_e.drawBuffers(w,V),_e.viewport(Q),_e.scissor(Ce),_e.setScissorTest(Pe),X){let we=$e.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,we.__webglTexture,Y)}else if(Ae){let we=U;for(let Ne=0;Ne<w.textures.length;Ne++){let We=$e.get(w.textures[Ne]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ne,We.__webglTexture,Y,we)}}else if(w!==null&&Y!==0){let we=$e.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,we.__webglTexture,Y)}z=-1};function Fd(w){let U=$e.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=yt.textureFormatReadable(w.format),U.__typeReadable=yt.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,Y,V,X,Ae,Ue,we=0){if(!(w&&w.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ne=Ne[Ue],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){_e.bindFramebuffer(B.FRAMEBUFFER,Ne);try{let We=w.textures[we],it=We.format,mt=We.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we);let Be=Fd(We);if(Be.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&Y>=0&&Y<=w.height-X&&B.readPixels(U,Y,V,X,ye.convert(it),ye.convert(mt),Ae)}finally{let We=te!==null?$e.get(te).__webglFramebuffer:null;_e.bindFramebuffer(B.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(w,U,Y,V,X,Ae,Ue,we=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ne=Ne[Ue],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(U>=0&&U<=w.width-V&&Y>=0&&Y<=w.height-X){_e.bindFramebuffer(B.FRAMEBUFFER,Ne);let We=w.textures[we],it=We.format,mt=We.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we);let Be=Fd(We);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,gt),B.bufferData(B.PIXEL_PACK_BUFFER,Ae.byteLength,B.STREAM_READ),B.readPixels(U,Y,V,X,ye.convert(it),ye.convert(mt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let $t=te!==null?$e.get(te).__webglFramebuffer:null;_e.bindFramebuffer(B.FRAMEBUFFER,$t);let At=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Mp(B,At,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,gt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ae),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(gt),B.deleteSync(At),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,Y=0){let V=Math.pow(2,-Y),X=Math.floor(w.image.width*V),Ae=Math.floor(w.image.height*V),Ue=U!==null?U.x:0,we=U!==null?U.y:0;Ye.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Ue,we,X,Ae),_e.unbindTexture()},this.copyTextureToTexture=function(w,U,Y=null,V=null,X=0,Ae=0){let Ue,we,Ne,We,it,mt,Be,gt,$t,At=w.isCompressedTexture?w.mipmaps[Ae]:w.image;if(Y!==null)Ue=Y.max.x-Y.min.x,we=Y.max.y-Y.min.y,Ne=Y.isBox3?Y.max.z-Y.min.z:1,We=Y.min.x,it=Y.min.y,mt=Y.isBox3?Y.min.z:0;else{let xt=Math.pow(2,-X);Ue=Math.floor(At.width*xt),we=Math.floor(At.height*xt),w.isDataArrayTexture?Ne=At.depth:w.isData3DTexture?Ne=Math.floor(At.depth*xt):Ne=1,We=0,it=0,mt=0}V!==null?(Be=V.x,gt=V.y,$t=V.z):(Be=0,gt=0,$t=0);let wt=ye.convert(U.format),dn=ye.convert(U.type),Oe;U.isData3DTexture?(Ye.setTexture3D(U,0),Oe=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ye.setTexture2DArray(U,0),Oe=B.TEXTURE_2D_ARRAY):(Ye.setTexture2D(U,0),Oe=B.TEXTURE_2D),_e.activeTexture(B.TEXTURE0),_e.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),_e.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_e.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let xn=_e.getParameter(B.UNPACK_ROW_LENGTH),vt=_e.getParameter(B.UNPACK_IMAGE_HEIGHT),us=_e.getParameter(B.UNPACK_SKIP_PIXELS),fn=_e.getParameter(B.UNPACK_SKIP_ROWS),Ma=_e.getParameter(B.UNPACK_SKIP_IMAGES);_e.pixelStorei(B.UNPACK_ROW_LENGTH,At.width),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,At.height),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,We),_e.pixelStorei(B.UNPACK_SKIP_ROWS,it),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,mt);let Wi=w.isDataArrayTexture||w.isData3DTexture,ds=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let xt=$e.get(w),cn=$e.get(U),Zn=$e.get(xt.__renderTarget),Dt=$e.get(cn.__renderTarget);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Zn.__webglFramebuffer),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let nn=0;nn<Ne;nn++)Wi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$e.get(w).__webglTexture,X,mt+nn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$e.get(U).__webglTexture,Ae,$t+nn)),B.blitFramebuffer(We,it,We+Ue,it+we,Be,gt,Be+Ue,gt+we,B.DEPTH_BUFFER_BIT,B.NEAREST);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||$e.has(w)){let xt=$e.get(w),cn=$e.get(U);_e.bindFramebuffer(B.READ_FRAMEBUFFER,I),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let Zn=0;Zn<Ne;Zn++)Wi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xt.__webglTexture,X,mt+Zn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xt.__webglTexture,X),ds?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,cn.__webglTexture,Ae,$t+Zn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,cn.__webglTexture,Ae),X!==0?B.blitFramebuffer(We,it,We+Ue,it+we,Be,gt,Be+Ue,gt+we,B.COLOR_BUFFER_BIT,B.NEAREST):ds?B.copyTexSubImage3D(Oe,Ae,Be,gt,$t+Zn,We,it,Ue,we):B.copyTexSubImage2D(Oe,Ae,Be,gt,We,it,Ue,we);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ds?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Oe,Ae,Be,gt,$t,Ue,we,Ne,wt,dn,At.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Oe,Ae,Be,gt,$t,Ue,we,Ne,wt,At.data):B.texSubImage3D(Oe,Ae,Be,gt,$t,Ue,we,Ne,wt,dn,At):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ae,Be,gt,Ue,we,wt,dn,At.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ae,Be,gt,At.width,At.height,wt,At.data):B.texSubImage2D(B.TEXTURE_2D,Ae,Be,gt,Ue,we,wt,dn,At);_e.pixelStorei(B.UNPACK_ROW_LENGTH,xn),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,us),_e.pixelStorei(B.UNPACK_SKIP_ROWS,fn),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,Ma),Ae===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Oe),_e.unbindTexture()},this.initRenderTarget=function(w){$e.get(w).__webglFramebuffer===void 0&&Ye.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ye.setTextureCube(w,0):w.isData3DTexture?Ye.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ye.setTexture2DArray(w,0):Ye.setTexture2D(w,0),_e.unbindTexture()},this.resetState=function(){W=0,H=0,te=null,_e.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function dm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Rt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=um(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let p=um(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function um(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Nt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let y=h.getComponent(d,p);a.setComponent(d+u,p,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Ou(i,e){if(e===lu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===kr||e===sa){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===kr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function fm(i){let e=new Map,t=new Map,n=i.clone();return pm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function pm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)pm(i.children[n],e.children[n],t)}var Rc=class extends li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Cc(t,ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cc(t,ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new rd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Bi.extractUrlBase(e);o=Bi.resolveURL(c,this.path)}else o=Bi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Tr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===vm){try{o[ft.KHR_BINARY_GLTF]=new od(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new fd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:o[u]=new Vu;break;case ft.KHR_DRACO_MESH_COMPRESSION:o[u]=new ad(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:o[u]=new ld;break;case ft.KHR_MESH_QUANTIZATION:o[u]=new cd;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Cb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ut(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gu=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ve(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],_n);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ls(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new $o(h),c.distance=u;break;case"spot":c=new Xo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Vu=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,n){let s=[];e.color=new Ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],_n),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},Wu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Xu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(r,r)}return Promise.all(s)}},$u=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Yu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],_n)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Ku=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(r[0],r[1],r[2],_n),Promise.all(s)}},ju=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Qu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(r[0],r[1],r[2],_n),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},td=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},nd=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},id=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},sd=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Cc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},rd=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Xn.TRIANGLES&&c.mode!==Xn.TRIANGLE_STRIP&&c.mode!==Xn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let y=new et,m=new P,g=new gn,_=new P(1,1,1),S=new So(p.geometry,p.material,d);for(let T=0;T<d;T++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,T),l.SCALE&&_.fromBufferAttribute(l.SCALE,T),S.setMatrixAt(T,y.compose(m,g,_));let v=null;for(let T in l)if(T==="_COLOR_0"){let E=l[T];S.instanceColor=new Ii(E.array,E.itemSize,E.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(v===null){let x=S.geometry;v=new Rt,v.name=x.name;for(let M in x.attributes)v.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)v.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)v.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),S.geometry=v}let E=l[T];v.setAttribute(T,new Ii(E.array,E.itemSize,E.normalized))}Et.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},vm="glTF",ca=12,mm={JSON:1313821514,BIN:5130562},od=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==vm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ca,r=new DataView(e,ca),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===mm.JSON){let c=new Uint8Array(e,ca+o,a);this.content=n.decode(c)}else if(l===mm.BIN){let c=ca+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ad=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=ud[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=ud[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Br[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let y=f.attributes[p],m=l[p];m!==void 0&&(y.normalized=m)}u(f)},a,c,_n,d)})})}},ld=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},cd=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},Ic=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,y=p-c,m=-2*f+3*d,g=f-d,_=1-m,S=g-d+u;for(let v=0;v!==a;v++){let T=o[y+v+a],E=o[y+v+l]*h,x=o[p+v+a],M=o[p+v]*h;r[v]=_*T+S*E+m*x+g*M}return r}},Ib=new gn,hd=class extends Ic{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Ib.fromArray(r).normalize().toArray(r),r}},Xn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gm={9728:Wt,9729:Zt,9984:Nl,9985:Lr,9986:Us,9987:Vn},ym={33071:zn,33648:cr,10497:Qn},Fu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ud={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Pb={CUBICSPLINE:void 0,LINEAR:bs,STEP:Ms},Hu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Lb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new rn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),i.DefaultMaterial}function Fs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function fi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Db(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function kb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Nb(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zu(t.attributes):e=i.indices+":"+zu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+zu(i.targets[n]);return e}function zu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function dd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ub(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Bb=new et,fd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Cb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Go(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new qo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Tr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Fs(r,a,s),fi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Bi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Fu[s.type],a=Br[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Nt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Fu[s.type],c=Br[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,m;if(f&&f!==u){let g=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,S=t.cache.get(_);S||(y=new c(a,g*f,s.count*f/h),S=new Es(y,f/h),t.cache.add(_,S)),m=new Ji(S,l,d%f/h,p)}else a===null?y=new c(s.count*l):y=new c(a,d,s.count*l),m=new Nt(y,l,p);if(s.sparse!==void 0){let g=Fu.SCALAR,_=Br[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,T=new _(o[1],S,s.sparse.count*g),E=new c(o[2],v,s.sparse.count*l);a!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,M=T.length;x<M;x++){let L=T[x];if(m.setX(L,E[x*l]),l>=2&&m.setY(L,E[x*l+1]),l>=3&&m.setZ(L,E[x*l+2]),l>=4&&m.setW(L,E[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=gm[d.magFilter]||Zt,h.minFilter=gm[d.minFilter]||Vn,h.wrapS=ym[d.wrapS]||Qn,h.wrapT=ym[d.wrapT]||Qn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Wt&&h.minFilter!==Zt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let y=f;t.isImageBitmapLoader===!0&&(y=function(m){let g=new Kt(m);g.needsUpdate=!0,f(g)}),t.load(Bi.resolveURL(d,r.path),y,void 0,p)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),fi(d,o),d.userData.mimeType=o.mimeType||Ub(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new _r,Mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new vr,Mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return rn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let u=s[ft.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ve(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],_n),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ft)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=En);let h=r.alphaMode||Hu.OPAQUE;if(h===Hu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Hu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ht&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ht&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ht){let u=r.emissiveFactor;a.emissive=new Ve().setRGB(u[0],u[1],u[2],_n)}return r.emissiveTexture!==void 0&&o!==Ht&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),fi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Fs(s,u,r),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return xm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Nb(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=xm(new Rt,c,t),c.mode===Xn.TRIANGLE_STRIP?d=d.then(f=>Ou(f,sa)):c.mode===Xn.TRIANGLE_FAN&&(d=d.then(f=>Ou(f,kr))),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Lb(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let y=h[f],m=o[f],g,_=c[f];if(m.mode===Xn.TRIANGLES||m.mode===Xn.TRIANGLE_STRIP||m.mode===Xn.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,v=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");S&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&v?new Mo(y,_):new N(y,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Xn.LINES)g=new Eo(y,_);else if(m.mode===Xn.LINE_STRIP)g=new ws(y,_);else if(m.mode===Xn.LINE_LOOP)g=new wo(y,_);else if(m.mode===Xn.POINTS)g=new To(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&kb(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),fi(g,r),m.extensions&&Fs(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Fs(s,u[0],r),u[0];let d=new Re;r.extensions&&Fs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(Hi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ps(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new et;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new bo(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],y=f.target,m=y.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],y=u[3],m=u[4],g=[];for(let S=0,v=d.length;S<v;S++){let T=d[S],E=f[S],x=p[S],M=y[S],L=m[S];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let A=n._createAnimationTracks(T,E,x,M,L);if(A)for(let C=0;C<A.length;C++)g.push(A[C])}let _=new Cs(r,void 0,g);return fi(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Bb)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new P().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new yr:c.length>1?h=new Re:c.length===1?h=c[0]:h=new Et,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),fi(h,r),r.extensions&&Fs(n,h,r),r.matrix!==void 0){let u=new et;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Re;n.name&&(r.name=s.createUniqueName(n.name)),fi(r,n),n.extensions&&Fs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(fm(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Mn||d instanceof Kt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ss[r.path]===ss.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(ss[r.path]){case ss.weights:h=ki;break;case ss.rotation:h=Ni;break;case ss.translation:case ss.scale:h=ns;break;default:n.itemSize===1?h=ki:h=ns;break}let u=s.interpolation!==void 0?Pb[s.interpolation]:bs,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let y=new h(l[f]+"."+ss[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=dd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ni?hd:Ic;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ob(i,e,t){let n=e.attributes,s=new Jt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let h=dd(Br[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let y=dd(Br[d.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new An;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function xm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=ud[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ut.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),fi(i,e),Ob(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Db(i,e.targets,t):i})}var pd={skin:"#f5d5be",hair:"#3a2016",hairStyle:"updo_wavy",eyes:"#3d2516",blush:"#f6a4a4",lips:"#d86272",hatBand:"#d96677",shirtA:"#e86aa8",shirtB:"#8d5bc7",denim:"#355c96",boots:"#6a3d1c",freckles:!1,height:1},_m={name:"Gofrik",furColor:"#d6a766",bellyColor:"#ebd2a9",earColor:"#b88546",noseColor:"#261c16",bowColor:"#d96677"},Or={name:"Ezgi",dateText:"27 Kas\u0131m",giftCoins:2711,giftGems:27,badgeTitle:"\xC7iftli\u011Fin Krali\xE7esi Ezgi",message:"\u{1F382} \u0130yi ki Do\u011Fdun Ezgi! Seni \xE7ok seven e\u015Finden sonsuz sevgiyle haz\u0131rlanan \xF6zel \xE7iftli\u011Fin ve Gofrik seni bekliyor! \u{1F388}\u{1F33E}"},Pc={skin:["#fde5d2","#f5d5be","#e2b38f","#c68c5e","#9c6640","#6e4428"],hair:["#1d1310","#3a2016","#592e18","#7b4823","#a0622d","#d3a256","#efd28a"],hairStyle:["updo_wavy","long","ponytail","bob","braids"],eyes:["#2a1a10","#3d2516","#5b3a1a","#6a8c3a","#3a6fa8"],hatBand:["#d96677","#e05a9c","#8d5bc7","#e8463c","#3aa6a0","#f2b33d"]},Mm={updo_wavy:"Zarif Dalgal\u0131",long:"Uzun Dalgal\u0131",ponytail:"At Kuyru\u011Fu",bob:"K\xFCt",braids:"\xD6rg\xFCl\xFC"},He={wheat:{name:"Bu\u011Fday",icon:"\u{1F33E}",value:3,kind:"crop"},corn:{name:"M\u0131s\u0131r",icon:"\u{1F33D}",value:7,kind:"crop"},carrot:{name:"Havu\xE7",icon:"\u{1F955}",value:9,kind:"crop"},tomato:{name:"Domates",icon:"\u{1F345}",value:14,kind:"crop"},strawberry:{name:"\xC7ilek",icon:"\u{1F353}",value:18,kind:"crop"},sunflower:{name:"Ay\xE7i\xE7e\u011Fi",icon:"\u{1F33B}",value:22,kind:"crop"},chicken_feed:{name:"Tavuk Yemi",icon:"\u{1F33E}",badge:"\u{1F414}",value:4,kind:"feed"},cow_feed:{name:"\u0130nek Yemi",icon:"\u{1F33E}",badge:"\u{1F42E}",value:7,kind:"feed"},sheep_feed:{name:"Koyun Yemi",icon:"\u{1F33E}",badge:"\u{1F411}",value:8,kind:"feed"},pig_feed:{name:"Domuz Yemi",icon:"\u{1F33E}",badge:"\u{1F437}",value:10,kind:"feed"},egg:{name:"Yumurta",icon:"\u{1F95A}",value:12,kind:"animal"},milk:{name:"S\xFCt",icon:"\u{1F95B}",value:20,kind:"animal"},wool:{name:"Y\xFCn",icon:"\u{1F9F6}",value:30,kind:"animal"},truffle:{name:"Tr\xFCf Mantar\u0131",icon:"\u{1F344}",value:40,kind:"animal"},apple:{name:"Elma",icon:"\u{1F34E}",value:16,kind:"fruit"},cherry:{name:"Kiraz",icon:"\u{1F352}",value:24,kind:"fruit"},blackberry:{name:"B\xF6\u011F\xFCrtlen",icon:"\u{1FAD0}",value:28,kind:"fruit"},bread:{name:"Ekmek",icon:"\u{1F35E}",value:15,kind:"goods"},cornbread:{name:"M\u0131s\u0131r Ekme\u011Fi",icon:"\u{1FAD3}",value:30,kind:"goods"},apple_pie:{name:"Elmal\u0131 Turta",icon:"\u{1F967}",value:115,kind:"goods"},berry_cupcake:{name:"B\xF6\u011F\xFCrtlenli Kek",icon:"\u{1F9C1}",value:155,kind:"goods"},cookie:{name:"Kurabiye",icon:"\u{1F36A}",value:85,kind:"goods"},cake:{name:"\xC7ilekli Pasta",icon:"\u{1F370}",value:140,kind:"goods"},butter:{name:"Tereya\u011F\u0131",icon:"\u{1F9C8}",value:50,kind:"goods"},cheese:{name:"Peynir",icon:"\u{1F9C0}",value:75,kind:"goods"},jam:{name:"\xC7ilek Re\xE7eli",icon:"\u{1F36F}",value:66,kind:"goods"},lollipop:{name:"Lolipop",icon:"\u{1F36D}",value:60,kind:"goods"},cherry_icecream:{name:"Kirazl\u0131 Dondurma",icon:"\u{1F368}",value:135,kind:"goods"},helva:{name:"Ay\xE7i\xE7ek Helvas\u0131",icon:"\u{1F96E}",value:110,kind:"goods"},hamsi:{name:"Hamsi",icon:"\u{1F41F}",value:8,kind:"fish"},cipura:{name:"\xC7ipura",icon:"\u{1F420}",value:14,kind:"fish"},sazan:{name:"Sazan",icon:"\u{1F421}",value:20,kind:"fish"},levrek:{name:"Levrek",icon:"\u{1F41F}",value:32,kind:"fish",rare:!0}},Bt={wheat:{seed:0,time:20,xp:1,level:1,yield:2,color:"#e8c24a",stem:"#9bbf3c"},corn:{seed:2,time:45,xp:2,level:2,yield:2,color:"#f6d33c",stem:"#5fa83a"},carrot:{seed:3,time:90,xp:3,level:3,yield:2,color:"#f08a24",stem:"#4fa83a"},tomato:{seed:5,time:180,xp:4,level:5,yield:2,color:"#e5402f",stem:"#3f9a35"},strawberry:{seed:7,time:300,xp:5,level:7,yield:2,color:"#e8344f",stem:"#3d9a3a"},sunflower:{seed:9,time:480,xp:6,level:9,yield:2,color:"#f7c51e",stem:"#4c9a35"}},ha=["wheat","corn","carrot","tomato","strawberry","sunflower"],Tt={chicken:{name:"Tavuk",icon:"\u{1F414}",feed:"chicken_feed",product:"egg",time:300,xp:2,level:1,price:20,penPrice:0,max:6},cow:{name:"\u0130nek",icon:"\u{1F42E}",feed:"cow_feed",product:"milk",time:600,xp:3,level:3,price:60,penPrice:180,max:5},sheep:{name:"Koyun",icon:"\u{1F411}",feed:"sheep_feed",product:"wool",time:900,xp:4,level:6,price:90,penPrice:350,max:5},pig:{name:"Domuz",icon:"\u{1F437}",feed:"pig_feed",product:"truffle",time:1200,xp:5,level:8,price:120,penPrice:500,max:5}},rs=["chicken","cow","sheep","pig"];var hn={feedmill:{name:"Yem Fabrikas\u0131",icon:"\u{1F3ED}",level:1,price:0,slots:3},bakery:{name:"F\u0131r\u0131n",icon:"\u{1F956}",level:2,price:120,slots:3},dairy:{name:"Mand\u0131ra",icon:"\u{1F9C0}",level:4,price:350,slots:3},candy:{name:"\u015Eekerci",icon:"\u{1F36C}",level:7,price:600,slots:3}};var In={chicken_feed:{building:"feedmill",in:{wheat:2,corn:1},out:3,time:60,xp:1,level:1},cow_feed:{building:"feedmill",in:{corn:2,wheat:1},out:3,time:120,xp:1,level:3},sheep_feed:{building:"feedmill",in:{carrot:2,wheat:1},out:3,time:180,xp:2,level:6},pig_feed:{building:"feedmill",in:{tomato:1,carrot:2},out:3,time:240,xp:2,level:8},bread:{building:"bakery",in:{wheat:3},out:1,time:180,xp:3,level:2},apple_pie:{building:"bakery",in:{wheat:2,egg:1,apple:2},out:1,time:300,xp:7,level:3},cornbread:{building:"bakery",in:{corn:2,egg:1},out:1,time:360,xp:4,level:4},berry_cupcake:{building:"bakery",in:{wheat:2,milk:1,blackberry:2},out:1,time:420,xp:9,level:6},cookie:{building:"bakery",in:{wheat:2,egg:1,butter:1},out:1,time:600,xp:6,level:6},cake:{building:"bakery",in:{wheat:2,egg:2,milk:1,strawberry:2},out:1,time:900,xp:9,level:8},butter:{building:"dairy",in:{milk:2},out:1,time:420,xp:5,level:4},cheese:{building:"dairy",in:{milk:3},out:1,time:600,xp:6,level:5},cherry_icecream:{building:"candy",in:{milk:2,cherry:2},out:1,time:360,xp:8,level:7},jam:{building:"candy",in:{strawberry:3},out:1,time:600,xp:6,level:7},lollipop:{building:"candy",in:{strawberry:2,corn:2},out:1,time:480,xp:5,level:7},helva:{building:"candy",in:{sunflower:3,milk:1},out:1,time:900,xp:7,level:9}},Gt={apple:{name:"Elma A\u011Fac\u0131",product:"apple",icon:"\u{1F34E}",fruitColor:"#e53935",leafColor:"#4caf50",level:2,price:65,time:180,xp:4,harvestQty:3,maxHarvests:3},cherry:{name:"Kiraz A\u011Fac\u0131",product:"cherry",icon:"\u{1F352}",fruitColor:"#d81b60",leafColor:"#43a047",level:4,price:110,time:270,xp:6,harvestQty:3,maxHarvests:3},blackberry:{name:"B\xF6\u011F\xFCrtlen \xC7al\u0131s\u0131",product:"blackberry",icon:"\u{1FAD0}",fruitColor:"#5e35b1",leafColor:"#2e7d32",level:6,price:155,time:360,xp:8,harvestQty:3,maxHarvests:3}},Fr=["apple","cherry","blackberry"],on=[{x:7.6,z:-3.2},{x:9.8,z:-3.2},{x:12,z:-3.2},{x:7.6,z:-.6},{x:9.8,z:-.6},{x:12,z:-.6}],an=2,ua=4*3600*1e3,da=120*1e3,Hs=[{label:"75 Alt\u0131n",icon:"\u{1FA99}",color:"#f59e0b",kind:"coins",qty:75},{label:"2 M\xFCcevher",icon:"\u{1F48E}",color:"#38bdf8",kind:"gems",qty:2},{label:"\xC7ilekli Pasta",icon:"\u{1F370}",color:"#ec4899",kind:"item",key:"cake",qty:1},{label:"150 Alt\u0131n",icon:"\u{1F4B0}",color:"#f97316",kind:"coins",qty:150},{label:"3 Elma",icon:"\u{1F34E}",color:"#ef4444",kind:"item",key:"apple",qty:3},{label:"Peynir",icon:"\u{1F9C0}",color:"#eab308",kind:"item",key:"cheese",qty:2},{label:"5 M\xFCcevher",icon:"\u{1F451}",color:"#a855f7",kind:"gems",qty:5},{label:"300 Alt\u0131n",icon:"\u{1F31F}",color:"#10b981",kind:"coins",qty:300}],Hr=180*1e3,Lc=["Erdem'in F\u0131rsat Tezgah\u0131 \u{1F496}","Ay\u015Fe Teyze \xC7iftli\u011Fi","Mehmet Amca Bostan\u0131","Zeynep Han\u0131m Mand\u0131ras\u0131","Can Ba\u011F Evi","Merve \xC7i\xE7ek\xE7isi"],bm=["\u201CTekne sand\u0131\u011F\u0131n benden g\xFCzelim! Sen kahveni yudumla \u{1F496}\u201D \u2014 Erdem","\u201C\xC7iftli\u011Fin Krali\xE7esine \xF6zel acil kargo deste\u011Fi! \u26F5\u2728\u201D \u2014 Erdem","\u201CBir sand\u0131k daha tamam, Gofrik de pati sall\u0131yor! \u{1F436}\u201D \u2014 Erdem","\u201CHer zaman arkanday\u0131m, nehirde r\xFCzg\xE2r hep seninle! \u{1F495}\u201D \u2014 Erdem"],zr=[{x:-6.8,z:-9.2},{x:4.5,z:-9.2},{x:-11.5,z:3.2},{x:3,z:13.4},{x:15.8,z:10.6}],$n={fence:{name:"\xC7it",icon:"\u{1FAB5}",price:5,level:1},flowers:{name:"\xC7i\xE7ek",icon:"\u{1F337}",price:8,level:1},path:{name:"Ta\u015F Yol",icon:"\u{1FAA8}",price:3,level:1},bench:{name:"Bank",icon:"\u{1FA91}",price:25,level:2},lamp:{name:"Fener",icon:"\u{1F3EE}",price:30,level:3},bush:{name:"\xC7al\u0131",icon:"\u{1F333}",price:12,level:2},hay:{name:"Saman Balyas\u0131",icon:"\u{1F7E8}",price:10,level:2},well:{name:"Kuyu",icon:"\u{1FAA3}",price:80,level:5},scarecrow:{name:"Korkuluk",icon:"\u{1F383}",price:50,level:4},windmill:{name:"Yel De\u011Firmeni",icon:"\u{1F32C}\uFE0F",price:150,level:6}},Sm=Object.keys($n),Dc=30;function kc(i){return Math.floor(15*Math.pow(i,1.7))}function Em(i){return 15*i}var Nc=6,os=24;function Uc(i){return Math.round(40*Math.pow(1.22,i-Nc))}var Bc=50,wm=25;function Oc(i){return Math.round(80*Math.pow(i+1,1.6))}function Tm(i,e){return Math.round(Tt[i].price*Math.pow(1.35,Math.max(0,e-1)))}var Fc=4,Hc=3,zc=4;function Am(i){return Math.min(6,3+Math.floor((i-1)/2))}var md=45,zs=[{coins:25},{coins:35,items:{wheat:4}},{coins:45,items:{corn:3}},{coins:60,items:{egg:2}},{coins:75,items:{carrot:4}},{coins:90,items:{milk:2}},{coins:150,items:{bread:2}}],qn=[{id:"harvest",action:"harvest",title:"Reng\xE2renk Hasat",description:"4 tarladaki ekinleri topla.",icon:"\u{1F33E}",target:4,coins:45,xp:10},{id:"animal",action:"animal",title:"\xC7iftlik Dostlar\u0131",description:"Hayvanlardan 2 \xFCr\xFCn topla.",icon:"\u{1F414}",target:2,coins:55,xp:15},{id:"produce",action:"produce",title:"Usta \xDCretici",description:"Bir makineden haz\u0131r \xFCr\xFCn al.",icon:"\u{1F95B}",target:1,coins:60,xp:15},{id:"delivery",action:"delivery",title:"Kamyon Yola \xC7\u0131ks\u0131n",description:"Bir kasaba sipari\u015Fini teslim et.",icon:"\u{1F69A}",target:1,coins:75,xp:20}],Rm=["Ay\u015Fe Teyze","Mehmet Amca","Zeynep","Can","Elif","Hasan Dede","Fatma Nine","Burak","Selin","Emre","Deniz","Kerem","Merve","Ali Usta","Nazl\u0131"],un={half:22};function Xt(i){let e=1;if(i>2&&i<6){let t=(i-2)/4;e=1-t*t*(3-2*t)}else if(i>=6&&i<=16)e=0;else if(i>16&&i<20){let t=(i-16)/4;e=t*t*(3-2*t)}return 18.8+e*Math.sin(i*.14)*.75}var ee={house:{x:-11,z:-12,w:5.2,d:5.4},dogHouse:{x:-15.3,z:-11},bdayGift:{x:-7.1,z:-10.2},catSpot:{x:-9.5,z:-8.5},storage:{x:-15.4,z:-5.6,w:4.4,d:4.2},mailbox:{x:-15.5,z:-2},shop:{x:-15,z:1},board:{x:-15,z:6},truck:{x:-19,z:6},wheelStand:{x:-15.2,z:10.4},feedmill:{x:-3,z:-13,w:4,d:4},bakery:{x:3,z:-13,w:4,d:4},dairy:{x:9,z:-13,w:4,d:4},candy:{x:14.2,z:-6.2,w:4,d:4},pens:{chicken:{x:-9,z:7.8,w:6,d:5},cow:{x:-1,z:8.2,w:7,d:5.6},sheep:{x:7,z:8.2,w:7,d:5.6},pig:{x:15.2,z:3.8,w:5.2,d:4.8}},river:{z:18.8,halfWidth:3.4,harborXMin:6,harborXMax:17,harborHalfWidth:3.8},lake:{x:11.2,z:18.8,r:4.5},dock:{x:11.2,z:15.4},boat:{x:11.2,z:18.8},bridge:{x:-19,z:18.8,w:3.8,d:8.4},road:{x:-19,w:3},plots:{x0:-5.25,z0:-6.6,dx:2.1,dz:2.1,cols:6}};function as(i){let e=ee.plots;return{x:e.x0+i%e.cols*e.dx,z:e.z0+Math.floor(i/e.cols)*e.dz}}var Gc=4,Vc=2e4;function pi(i){let e=i.rng=i.rng+1831565813>>>0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gr(i,e,t){return e+Math.floor(pi(i)*(t-e+1))}function fa(i,e){return e[Math.floor(pi(i)*e.length)]}function gd(i=Date.now()){return{day:ls(i),progress:Object.fromEntries(qn.map(e=>[e.id,0])),completed:[],bonusClaimed:!1}}function Gs(i,e=Date.now()){let t=ls(e);(!i.dailyMissions||i.dailyMissions.day!==t)&&(i.dailyMissions=gd(e)),(!i.dailyMissions.progress||typeof i.dailyMissions.progress!="object")&&(i.dailyMissions.progress={}),Array.isArray(i.dailyMissions.completed)||(i.dailyMissions.completed=[]),i.dailyMissions.bonusClaimed=!!i.dailyMissions.bonusClaimed;for(let n of qn){let s=Number(i.dailyMissions.progress[n.id]);i.dailyMissions.progress[n.id]=Number.isFinite(s)?Math.min(n.target,Math.max(0,Math.floor(s))):0}return i.dailyMissions.completed=i.dailyMissions.completed.filter(n=>qn.some(s=>s.id===n)),i.dailyMissions}function Dm(i,e=Date.now()){let t=Gs(i,e);if(t.completed.length<qn.length)return pe("T\xFCm g\xFCnl\xFCk hedefler hen\xFCz tamamlanmad\u0131");if(t.bonusClaimed)return pe("G\xFCn\xFCn sand\u0131\u011F\u0131 zaten a\xE7\u0131ld\u0131");t.bonusClaimed=!0;let n=50,s=2;return i.coins+=n,i.gems=(i.gems||0)+s,{ok:!0,coins:n,gems:s,ups:[]}}function mi(i,e,t=1,n=Date.now()){let s=Gs(i,n),r=[];for(let o of qn)o.action!==e||s.completed.includes(o.id)||(s.progress[o.id]=Math.min(o.target,s.progress[o.id]+Math.max(0,Math.floor(t))),!(s.progress[o.id]<o.target)&&(s.completed.push(o.id),i.coins+=o.coins,r.push({...o,ups:It(i,o.xp)})));return r}function yd(i=Date.now(),e=(i^1540483477)>>>0){let t={v:Gc,createdAt:i,savedAt:i,rng:e>>>0,coins:100,gems:10,birthdayClaimed:!1,xp:0,level:1,items:{wheat:6,corn:2},cap:Bc,capLevel:0,plots:[],pens:{},buildings:{},orders:[],truck:{backAt:0},shop:{slots:[]},decor:[],orchard:on.map((n,s)=>s===0?{type:"apple",at:i-Gt.apple.time*1e3,harvestsLeft:Gt.apple.maxHarvests,withered:!1,revivedOnce:!1,spent:!1}:null),boat:{status:"docked",arrivesAt:i,departsAt:i+ua,crates:[],helpUsed:!1,helpNote:""},wheel:{lastFreeDay:""},newspaper:{refreshedAt:0,listings:[]},mysteryBox:{nextAt:i,spotIndex:0},nextId:1,daily:{last:"",streak:0},dailyMissions:gd(i),look:{...pd},settings:{music:.5,sfx:.8,season:"auto",shake:!0},stats:{harvests:0,orders:0,fish:0,sold:0,petted:0,boats:0,wheelSpins:0,mysteryBoxes:0,catPetted:0},tutorial:0};for(let n=0;n<Nc;n++)t.plots.push({crop:null,at:0});t.plots[0]={crop:"wheat",at:i-Bt.wheat.time*1e3},t.plots[1]={crop:"wheat",at:i-Bt.wheat.time*1e3};for(let n of rs)t.pens[n]={owned:n==="chicken",animals:[]};t.pens.chicken.animals.push({fedAt:0},{fedAt:0});for(let n of Object.keys(hn))t.buildings[n]={owned:n==="feedmill",queue:[]};for(let n=0;n<zc;n++)t.shop.slots.push(null);return t.decor.push({id:t.nextId++,type:"flowers",x:-8,z:-8,rot:0}),t.decor.push({id:t.nextId++,type:"bench",x:-7,z:-9,rot:0}),ma(t,i),wn(t,i),cs(t,i),t}function km(i,e=Date.now()){let t=yd(e);if(!i||typeof i!="object")return t;let n={...t,...i};n.v=Gc;let s=(a,l,c=0,h=1e12)=>Number.isFinite(a)?Math.min(h,Math.max(c,a)):l;n.coins=Math.floor(s(i.coins,t.coins)),n.gems=Math.floor(s(i.gems,t.gems)),n.birthdayClaimed=!!i.birthdayClaimed,n.xp=Math.floor(s(i.xp,0)),n.level=Math.floor(s(i.level,1,1,Dc)),n.cap=Math.floor(s(i.cap,Bc,Bc,1e5)),n.capLevel=Math.floor(s(i.capLevel,0,0,1e3)),n.rng=i.rng>>>0||t.rng,n.items={};let r=i.items&&typeof i.items=="object"?i.items:null,o=i.storage&&typeof i.storage=="object"?i.storage:null;for(let a of[r,o])if(a)for(let l of Object.keys(a)){if(!He[l]||a===o&&r&&Object.prototype.hasOwnProperty.call(r,l))continue;let c=Math.floor(s(a[l],0));c>0&&(n.items[l]=c)}if(n.plots=Array.isArray(i.plots)?i.plots.slice(0,os).map(a=>({crop:a&&Bt[a.crop]?a.crop:null,at:s(a&&a.at,0)})):t.plots,n.plots.length<Nc&&(n.plots=t.plots),n.pens={...t.pens},i.pens)for(let a of rs){let l=i.pens[a];l&&(n.pens[a]={owned:!!l.owned,animals:Array.isArray(l.animals)?l.animals.slice(0,Tt[a].max).map(c=>({fedAt:s(c&&c.fedAt,0)})):[]})}if(n.buildings={...t.buildings},i.buildings)for(let a of Object.keys(hn)){let l=i.buildings[a];l&&(n.buildings[a]={owned:!!l.owned,queue:Array.isArray(l.queue)?l.queue.filter(c=>c&&In[c.r]&&In[c.r].building===a).slice(0,hn[a].slots).map(c=>({r:c.r,start:s(c.start,e),end:s(c.end,e)})):[]})}n.orders=Array.isArray(i.orders)?i.orders.filter(a=>a&&(a.wait||Array.isArray(a.items)&&a.items.every(l=>He[l.k]))):[],n.truck={backAt:s(i.truck&&i.truck.backAt,0)},n.shop={slots:[]};for(let a=0;a<zc;a++){let l=i.shop&&i.shop.slots&&i.shop.slots[a];n.shop.slots.push(l&&He[l.k]?{k:l.k,q:Math.floor(s(l.q,1,1,99)),price:Math.floor(s(l.price,1,1,1e5)),sellAt:s(l.sellAt,e),buyer:String(l.buyer||"")}:null)}return n.decor=Array.isArray(i.decor)?i.decor.filter(a=>a&&$n[a.type]).map(a=>({id:a.id|0,type:a.type,x:Math.round(s(a.x,0,-un.half,un.half)),z:Math.round(s(a.z,0,-un.half,un.half)),rot:(a.rot|0)&3})):[],n.nextId=Math.max(s(i.nextId,1),...n.decor.map(a=>a.id+1),1),n.daily={last:String(i.daily&&i.daily.last||""),streak:Math.floor(s(i.daily&&i.daily.streak,0,0,1e4))},i.dailyMissions&&i.dailyMissions.day===ls(e)?(n.dailyMissions={day:i.dailyMissions.day,progress:{...i.dailyMissions.progress||{}},completed:Array.isArray(i.dailyMissions.completed)?[...i.dailyMissions.completed]:[],bonusClaimed:!!i.dailyMissions.bonusClaimed},Gs(n,e)):n.dailyMissions=gd(e),n.look={...pd,...i.look||{}},n.settings={...t.settings,...i.settings||{}},n.stats={...t.stats,...i.stats||{}},n.orchard=on.map((a,l)=>{let c=Array.isArray(i.orchard)?i.orchard[l]:t.orchard[l];if(!c||!Gt[c.type])return null;let h=Gt[c.type].maxHarvests;return{type:c.type,at:s(c.at,e),harvestsLeft:Math.floor(s(c.harvestsLeft,h,0,h)),withered:!!c.withered,revivedOnce:!!c.revivedOnce,spent:!!c.spent}}),n.boat=i.boat&&typeof i.boat=="object"?{status:i.boat.status==="away"?"away":"docked",arrivesAt:s(i.boat.arrivesAt,e),departsAt:s(i.boat.departsAt,e+ua),crates:Array.isArray(i.boat.crates)?i.boat.crates.filter(a=>a&&He[a.k]).slice(0,6).map(a=>({k:a.k,q:Math.floor(s(a.q,1,1,10)),filled:!!a.filled,helpedByErdem:!!a.helpedByErdem})):[],helpUsed:!!i.boat.helpUsed,helpNote:String(i.boat.helpNote||"")}:t.boat,n.wheel={lastFreeDay:String(i.wheel&&i.wheel.lastFreeDay||"")},n.newspaper=i.newspaper&&typeof i.newspaper=="object"?{refreshedAt:s(i.newspaper.refreshedAt,0),listings:Array.isArray(i.newspaper.listings)?i.newspaper.listings.filter(a=>a&&He[a.k]).slice(0,6).map(a=>({k:a.k,q:Math.floor(s(a.q,1,1,10)),price:Math.floor(s(a.price,1,1,1e4)),seller:String(a.seller||""),isDiscount:!!a.isDiscount,sold:!!a.sold})):[]}:t.newspaper,n.mysteryBox=i.mysteryBox&&typeof i.mysteryBox=="object"?{nextAt:s(i.mysteryBox.nextAt,e),spotIndex:Math.floor(s(i.mysteryBox.spotIndex,0,0,zr.length-1))}:t.mysteryBox,ma(n,e),wn(n,e),cs(n,e),n}function pa(i){let e=0;for(let t in i.items)e+=i.items[t];return e}function Nm(i){return i.cap-pa(i)}function Vt(i,e){return i.items[e]||0}function Um(i,e){for(let t in e)if(Vt(i,t)<e[t])return!1;return!0}function Pn(i,e){return Nm(i)>=e}function Tn(i,e,t){i.items[e]=(i.items[e]||0)+t}function gi(i,e){for(let t in e)i.items[t]-=e[t],i.items[t]<=0&&delete i.items[t]}function Wc(i,e,t){return t=Math.min(t,Vt(i,e)),t<=0?pe("Ambarda yok"):(gi(i,{[e]:t}),{ok:!0})}function Bm(i){let e=Oc(i.capLevel);return i.coins<e?pe("Yeterli alt\u0131n yok"):(i.coins-=e,i.capLevel++,i.cap+=wm,{ok:!0,price:e})}function pe(i){return{ok:!1,err:i}}function It(i,e){let t=[];for(i.xp+=e;i.level<Dc&&i.xp>=kc(i.level);){i.xp-=kc(i.level),i.level++;let n=Em(i.level);i.coins+=n,t.push({level:i.level,coins:n})}return i.level>=Dc&&(i.xp=Math.min(i.xp,kc(i.level))),t}function Om(i,e){return Bt[e]&&i.level>=Bt[e].level}function Fm(i,e){return In[e]&&i.level>=In[e].level}function Fb(i,e){return i.level>=Tt[e].level}function Hb(i,e){return i.level>=hn[e].level}function Hm(i){let e=[];for(let t of ha)Bt[t].level===i&&e.push(He[t].icon+" "+He[t].name);for(let t of Fr)Gt[t].level===i&&e.push(Gt[t].icon+" "+Gt[t].name);for(let t of rs)Tt[t].level===i&&i>1&&e.push(Tt[t].icon+" "+Tt[t].name);for(let t of Object.keys(hn))hn[t].level===i&&i>1&&e.push(hn[t].icon+" "+hn[t].name);for(let t of Object.keys(In))In[t].level===i&&i>1&&e.push(He[t].icon+" "+He[t].name);for(let t of Object.keys($n))$n[t].level===i&&i>1&&e.push($n[t].icon+" "+$n[t].name);return i===an&&e.push("\u26F5 Nehir Teknesi"),i===Fc&&e.push("\u{1F3A3} Bal\u0131k tutma"),i===Hc&&e.push("\u{1F3EA} Yol kenar\u0131 d\xFCkkan\u0131"),e}function Ln(i,e,t){let n=i.plots[e];if(!n||!n.crop)return{state:"empty",progress:0,remaining:0};let s=Bt[n.crop].time*1e3,r=t-n.at;return r>=s?{state:"ready",progress:1,remaining:0,crop:n.crop}:{state:"growing",progress:Math.max(0,r/s),remaining:s-r,crop:n.crop}}function zm(i,e,t,n){let s=i.plots[e];if(!s)return pe("Tarla yok");if(s.crop)return pe("Tarla dolu");if(!Om(i,t))return pe("Bu ekin hen\xFCz kilitli");let r=Bt[t].seed;return i.coins<r?pe("Tohum i\xE7in yeterli alt\u0131n yok"):(i.coins-=r,s.crop=t,s.at=n,{ok:!0,cost:r})}function Gm(i,e,t){let n=Ln(i,e,t);if(n.state!=="ready")return pe(n.state==="empty"?"Tarla bo\u015F":"Hen\xFCz olmad\u0131");let s=Bt[n.crop];if(!Pn(i,s.yield))return pe("Ambar dolu!");Tn(i,n.crop,s.yield),i.plots[e]={crop:null,at:0},i.stats.harvests++;let r=It(i,s.xp),o=mi(i,"harvest",1,t);return{ok:!0,item:n.crop,qty:s.yield,xp:s.xp,ups:[...r,...o.flatMap(a=>a.ups)],missions:o}}function Vm(i,e=Date.now()){let t=[],n=0,s=0,r=null;for(let l=0;l<i.plots.length;l++){let c=Ln(i,l,e);if(c.state!=="ready")continue;s++;let h=Bt[c.crop];if(!Pn(i,h.yield)){r="storage_full";break}Tn(i,c.crop,h.yield),i.plots[l]={crop:null,at:0},i.stats.harvests++,n+=h.xp,t.push({idx:l,item:c.crop,qty:h.yield})}if(!t.length)return pe(s===0?"Haz\u0131r ekin yok":"Ambar dolu!");let o=It(i,n),a=mi(i,"harvest",t.length,e);return{ok:!0,count:t.length,harvested:t,xp:n,ups:[...o,...a.flatMap(l=>l.ups)],missions:a,partialReason:r}}function Xc(i){if(i.plots.length>=os)return pe("T\xFCm tarlalar al\u0131nd\u0131");let e=Uc(i.plots.length);return i.coins<e?pe("Yeterli alt\u0131n yok"):(i.coins-=e,i.plots.push({crop:null,at:0}),{ok:!0,price:e,index:i.plots.length-1})}function yi(i,e,t,n){let s=i.pens[e]&&i.pens[e].animals[t];if(!s)return{state:"none"};if(!s.fedAt)return{state:"hungry",progress:0,remaining:0};let r=Tt[e].time*1e3,o=n-s.fedAt;return o>=r?{state:"ready",progress:1,remaining:0}:{state:"producing",progress:Math.max(0,o/r),remaining:r-o}}function Wm(i,e){let t=i.pens[e];return t.owned?pe("Zaten var"):Fb(i,e)?i.coins<Tt[e].penPrice?pe("Yeterli alt\u0131n yok"):(i.coins-=Tt[e].penPrice,t.owned=!0,{ok:!0}):pe(`Seviye ${Tt[e].level} gerekli`)}function Xm(i,e){let t=i.pens[e];if(!t.owned)return pe("\xD6nce bar\u0131nak gerekli");if(t.animals.length>=Tt[e].max)return pe("Bar\u0131nak dolu");let n=Tm(e,t.animals.length);return i.coins<n?pe("Yeterli alt\u0131n yok"):(i.coins-=n,t.animals.push({fedAt:0}),{ok:!0,price:n,index:t.animals.length-1})}function $m(i,e,t,n){let s=yi(i,e,t,n);if(s.state!=="hungry")return pe(s.state==="ready"?"\xD6nce \xFCr\xFCn\xFC topla":"\u015Eu an tok");let r=Tt[e].feed;return Vt(i,r)<1?pe(`${He[r].name} yok \u2014 Yem Fabrikas\u0131'nda \xFCret`):(gi(i,{[r]:1}),i.pens[e].animals[t].fedAt=n,{ok:!0,feed:r})}function qm(i,e,t,n){if(yi(i,e,t,n).state!=="ready")return pe("Hen\xFCz haz\u0131r de\u011Fil");if(!Pn(i,1))return pe("Ambar dolu!");let r=Tt[e].product;Tn(i,r,1),i.pens[e].animals[t].fedAt=0;let o=It(i,Tt[e].xp),a=mi(i,"animal",1,n);return{ok:!0,item:r,qty:1,xp:Tt[e].xp,ups:[...o,...a.flatMap(l=>l.ups)],missions:a}}function Ym(i,e,t=Date.now()){let n=i.pens[e];if(!n||!n.owned)return pe("\xD6nce bar\u0131nak gerekli");let s=Tt[e].feed,r=0,o=0,a=null;for(let l=0;l<n.animals.length;l++)if(yi(i,e,l,t).state==="hungry"){if(r++,Vt(i,s)<1){a="no_feed";continue}gi(i,{[s]:1}),n.animals[l].fedAt=t,o++}return o===0?pe(r===0?"A\xE7 hayvan yok":`${He[s].name} yok \u2014 Yem Fabrikas\u0131'nda \xFCret`):{ok:!0,fed:o,hungryRemaining:r-o,feed:s,partialReason:a}}function Zm(i,e,t=Date.now()){let n=i.pens[e];if(!n||!n.owned)return pe("\xD6nce bar\u0131nak gerekli");let s=Tt[e].product,r=0,o=0,a=0,l=null;for(let u=0;u<n.animals.length;u++)if(yi(i,e,u,t).state==="ready"){if(r++,!Pn(i,1)){l="storage_full";break}Tn(i,s,1),n.animals[u].fedAt=0,o++,a+=Tt[e].xp}if(o===0)return pe(r===0?"Haz\u0131r \xFCr\xFCn yok":"Ambar dolu!");let c=It(i,a),h=mi(i,"animal",o,t);return{ok:!0,collected:o,item:s,qty:o,xp:a,ups:[...c,...h.flatMap(u=>u.ups)],missions:h,partialReason:l}}function Km(i,e){let t=i.buildings[e];return t.owned?pe("Zaten var"):Hb(i,e)?i.coins<hn[e].price?pe("Yeterli alt\u0131n yok"):(i.coins-=hn[e].price,t.owned=!0,{ok:!0}):pe(`Seviye ${hn[e].level} gerekli`)}function Jm(i,e,t,n){let s=i.buildings[e],r=In[t];if(!s||!s.owned)return pe("Bina yok");if(!r||r.building!==e)return pe("Ge\xE7ersiz tarif");if(!Fm(i,t))return pe(`Seviye ${r.level} gerekli`);if(s.queue.length>=hn[e].slots)return pe("S\u0131ra dolu");if(!Um(i,r.in))return pe("Malzeme eksik");gi(i,r.in);let o=s.queue.length?s.queue[s.queue.length-1].end:n,a=Math.max(n,o);return s.queue.push({r:t,start:a,end:a+r.time*1e3}),{ok:!0}}function $c(i,e,t){let n=i.buildings[e],s=n.queue.filter(o=>o.end<=t).length,r=n.queue.find(o=>o.end>t);return{done:s,queued:n.queue.length,current:r?{r:r.r,progress:Math.min(1,Math.max(0,(t-r.start)/(r.end-r.start))),remaining:r.end-t,started:t>=r.start}:null}}function jm(i,e,t){let n=i.buildings[e],s=[],r=0,o=!1;for(;n.queue.length&&n.queue[0].end<=t;){let h=n.queue[0],u=In[h.r];if(!Pn(i,u.out)){o=!0;break}Tn(i,h.r,u.out),n.queue.shift(),s.push({item:h.r,qty:u.out}),r+=u.xp}if(!s.length)return pe(o?"Ambar dolu!":"Haz\u0131r \xFCr\xFCn yok");let a=It(i,r),l=s.reduce((h,u)=>h+u.qty,0),c=mi(i,"produce",l,t);return{ok:!0,got:s,xp:r,ups:[...a,...c.flatMap(h=>h.ups)],missions:c,blocked:o}}function xd(i){let e=[];for(let t of ha)Om(i,t)&&e.push(t);for(let t of Fr){let n=Array.isArray(i.orchard)&&i.orchard.some(s=>s&&s.type===t);(i.level>=Gt[t].level||n)&&e.push(Gt[t].product)}for(let t of rs)i.pens[t].owned&&i.pens[t].animals.length&&e.push(Tt[t].product);for(let t of Object.keys(In)){let n=In[t];He[t].kind==="goods"&&i.buildings[n.building].owned&&Fm(i,t)&&e.push(t)}return e}function Cm(i){let e=xd(i),t=Math.min(e.length,Gr(i,1,i.level>=4?3:2)),n=new Set;for(;n.size<t;){let o=e.map(l=>n.has(l)?0:1/Math.sqrt(He[l].value)),a=pi(i)*o.reduce((l,c)=>l+c,0);for(let l=0;l<e.length;l++)if(a-=o[l],a<=0&&o[l]>0){n.add(e[l]);break}a>0&&n.add(e.find(l=>!n.has(l)))}let s=[...n].map(o=>{let a=He[o].value,l=a<=10?6:a<=25?4:a<=60?2:1;return{k:o,q:Gr(i,1,Math.max(1,Math.min(l,1+Math.floor(i.level/2))))}}),r=s.reduce((o,a)=>o+He[a.k].value*a.q,0);return{items:s,coins:Math.round(r*1.35+4),xp:Math.max(1,Math.round(r/5))}}function ma(i,e){let t=Am(i.level);for(let n=0;n<i.orders.length;n++){let s=i.orders[n];s.wait&&s.wait<=e&&(i.orders[n]=Cm(i))}for(;i.orders.length<t;)i.orders.push(Cm(i))}function Qm(i,e,t){let n=i.orders[e];return!n||n.wait||t<i.truck.backAt?!1:n.items.every(s=>Vt(i,s.k)>=s.q)}function eg(i,e,t){let n=i.orders[e];if(!n||n.wait)return pe("Sipari\u015F yok");if(t<i.truck.backAt)return pe("Kamyon yolda, birazdan d\xF6ner");let s={};for(let a of n.items)s[a.k]=a.q;if(!Um(i,s))return pe("\xDCr\xFCnler eksik");gi(i,s),i.coins+=n.coins;let r=It(i,n.xp);i.truck.backAt=t+Vc,i.orders[e]={wait:t+md*1e3/3},i.stats.orders++;let o=mi(i,"delivery",1,t);return{ok:!0,coins:n.coins,xp:n.xp,ups:[...r,...o.flatMap(a=>a.ups)],missions:o}}function tg(i,e,t){return!i.orders[e]||i.orders[e].wait?pe("Sipari\u015F yok"):(i.orders[e]={wait:t+md*1e3},{ok:!0})}function ng(i,e,t=Date.now()){if(!e||!He[e.item]||!(e.qty>0))return pe("Ge\xE7ersiz ziyaret\xE7i iste\u011Fi");if(Vt(i,e.item)<e.qty)return pe(`${He[e.item].name} eksik`);gi(i,{[e.item]:e.qty});let n=Math.max(0,Math.round(e.coins||0)),s=Math.max(0,Math.round(e.xp||0));i.coins+=n,i.stats.visitors=(i.stats.visitors||0)+1;let r=It(i,s),o=mi(i,"delivery",1,t);return{ok:!0,coins:n,xp:s,item:e.item,qty:e.qty,ups:[...r,...o.flatMap(a=>a.ups)],missions:o}}function Im(i,e){return Math.max(1,Math.round(He[i].value*e*1.5))}function ig(i,e,t,n,s,r){if(i.level<Hc)return pe(`Seviye ${Hc} gerekli`);if(e<0||e>=zc)return pe("Ge\xE7ersiz raf");if(i.shop.slots[e])return pe("Raf dolu");if(n=Math.floor(n),s=Math.floor(s),!He[t]||n<1||n>10)return pe("Ge\xE7ersiz miktar");if(Vt(i,t)<n)return pe("Ambarda yeterli yok");if(s<1||s>Im(t,n))return pe("Ge\xE7ersiz fiyat");gi(i,{[t]:n});let a=(15+s/Im(t,n)*75+pi(i)*30)*1e3;return i.shop.slots[e]={k:t,q:n,price:s,sellAt:r+a,buyer:fa(i,Rm)},{ok:!0,sellAt:r+a}}function Vr(i,e,t){let n=i.shop.slots[e];return n?n.sellAt<=t?{state:"sold",...n}:{state:"listed",remaining:n.sellAt-t,...n}:{state:"empty"}}function sg(i,e,t){let n=Vr(i,e,t);return n.state!=="sold"?pe("Hen\xFCz sat\u0131lmad\u0131"):(i.coins+=n.price,i.shop.slots[e]=null,i.stats.sold++,{ok:!0,coins:n.price,buyer:n.buyer})}function qc(i,e,t){let n=Vr(i,e,t);return n.state!=="listed"?pe("\u0130ptal edilemez"):Pn(i,n.q)?(Tn(i,n.k,n.q),i.shop.slots[e]=null,{ok:!0}):pe("Ambar dolu!")}function rg(i,e,t){if(i.level<Fc)return pe(`Seviye ${Fc} gerekli`);if(!(e>=.15))return{ok:!0,escaped:!0};if(!Pn(i,1))return pe("Ambar dolu!");let n=pi(i)*.6+e*.5,s=n>.95?"levrek":n>.7?"sazan":n>.4?"cipura":"hamsi";Tn(i,s,1),i.stats.fish++;let r=Math.max(1,Math.round(He[s].value/8)),o=It(i,r);return{ok:!0,item:s,qty:1,xp:r,ups:o}}function ls(i){let e=new Date(i);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function ga(i,e){return i.daily.last!==ls(e)}function vd(i,e){let t=ls(new Date(e).setDate(new Date(e).getDate()-1)),n=i.daily.last===t?i.daily.streak+1:1;return{streak:n,index:(n-1)%zs.length}}function Yc(i,e){if(!ga(i,e))return pe("Bug\xFCn\xFCn hediyesi al\u0131nd\u0131");let{streak:t,index:n}=vd(i,e),s=zs[n];i.coins+=s.coins;let r=[];if(s.items)for(let o in s.items){let a=Math.min(s.items[o],Math.max(0,Nm(i)));a>0&&(Tn(i,o,a),r.push({item:o,qty:a}))}return i.daily={last:ls(e),streak:t},{ok:!0,coins:s.coins,got:r,streak:t,day:n+1}}function Pm(i,e,t,n=0){return Math.abs(e-i.x)<i.w/2+n&&Math.abs(t-i.z)<i.d/2+n}function zb(){let i=ee,e=[i.house,i.feedmill,i.bakery,i.dairy,i.candy,i.storage,...Object.values(i.pens)];return e.push({x:i.board.x,z:i.board.z,w:2,d:1}),e.push({x:i.shop.x,z:i.shop.z,w:3,d:2}),e.push({x:i.mailbox.x,z:i.mailbox.z,w:2,d:2}),e.push({x:i.wheelStand.x,z:i.wheelStand.z,w:2.5,d:2.5}),e.push({x:9.8,z:-1.9,w:6.4,d:4.8}),e.push({x:i.dock.x,z:i.dock.z,w:5.2,d:3.6}),e.push({x:i.boat.x,z:i.boat.z,w:6.4,d:3}),e.push({x:i.road.x,z:0,w:i.road.w,d:un.half*2+4}),e}function Gb(i){let e=Math.ceil(os/ee.plots.cols),t=ee.plots;return{x:t.x0+(t.cols-1)*t.dx/2,z:t.z0+(e-1)*t.dz/2,w:t.cols*t.dx,d:e*t.dz}}function Vb(i,e,t=0){let n=Xt(i);return e>=n-3.6-t&&e<=n+3.6+t}function Wb(i,e,t,n=-1){let s=un.half-1;if(Math.abs(e)>s||Math.abs(t)>s)return!1;for(let r of zb())if(Pm(r,e,t,.5))return!1;if(Pm(Gb(i),e,t,.5)||Vb(e,t,1))return!1;for(let r of i.decor)if(r.id!==n&&r.x===e&&r.z===t)return!1;return!0}function og(i,e,t,n,s=0){let r=$n[e];if(!r)return pe("Ge\xE7ersiz");if(i.level<r.level)return pe(`Seviye ${r.level} gerekli`);if(i.coins<r.price)return pe("Yeterli alt\u0131n yok");if(t=Math.round(t),n=Math.round(n),!Wb(i,t,n))return pe("Buraya yerle\u015Ftirilemez");i.coins-=r.price;let o={id:i.nextId++,type:e,x:t,z:n,rot:s&3};return i.decor.push(o),{ok:!0,item:o}}function zi(i,e,t=Date.now()){let n=Array.isArray(i.orchard)?i.orchard[e]:null;if(!n||!Gt[n.type])return{state:"empty",progress:0,remaining:0};if(n.spent)return{state:"spent",type:n.type,progress:1,remaining:0};if(n.withered)return{state:"withered",type:n.type,progress:1,remaining:0,revivedOnce:!!n.revivedOnce};let s=Gt[n.type].time*1e3,r=t-n.at;return r>=s?{state:"ready",type:n.type,progress:1,remaining:0,harvestsLeft:n.harvestsLeft,revivedOnce:!!n.revivedOnce}:{state:"growing",type:n.type,progress:Math.max(0,r/s),remaining:s-r,harvestsLeft:n.harvestsLeft,revivedOnce:!!n.revivedOnce}}function ag(i,e,t,n=Date.now()){if(!Array.isArray(i.orchard)||e<0||e>=on.length)return pe("Ge\xE7ersiz bah\xE7e alan\u0131");if(i.orchard[e])return pe("Bu alanda zaten a\u011Fa\xE7 var");let s=Gt[t];return s?i.level<s.level?pe(`Seviye ${s.level} gerekli`):i.coins<s.price?pe("Yeterli alt\u0131n yok"):(i.coins-=s.price,i.orchard[e]={type:t,at:n,harvestsLeft:s.maxHarvests,withered:!1,revivedOnce:!1,spent:!1},{ok:!0,type:t,price:s.price}):pe("Ge\xE7ersiz a\u011Fa\xE7 t\xFCr\xFC")}function lg(i,e,t=Date.now()){let n=zi(i,e,t);if(n.state!=="ready")return pe(n.state==="withered"?"A\u011Fa\xE7 kurumu\u015F \u2014 canland\u0131r!":"Hen\xFCz olgunla\u015Fmad\u0131");let s=i.orchard[e],r=Gt[s.type];if(!Pn(i,r.harvestQty))return pe("Ambar dolu!");Tn(i,r.product,r.harvestQty),s.harvestsLeft=Math.max(0,(s.harvestsLeft||1)-1),s.harvestsLeft<=0?s.revivedOnce?s.spent=!0:s.withered=!0:s.at=t,i.stats.harvests++;let o=It(i,r.xp),a=mi(i,"harvest",1,t);return{ok:!0,item:r.product,qty:r.harvestQty,xp:r.xp,withered:s.withered,spent:s.spent,ups:[...o,...a.flatMap(l=>l.ups)],missions:a}}function cg(i,e=Date.now()){if(!Array.isArray(i.orchard))return pe("Haz\u0131r meyve yok");let t=[],n=0,s=0,r=null;for(let l=0;l<i.orchard.length;l++){if(zi(i,l,e).state!=="ready")continue;s++;let h=i.orchard[l],u=Gt[h.type];if(!Pn(i,u.harvestQty)){r="storage_full";break}Tn(i,u.product,u.harvestQty),h.harvestsLeft=Math.max(0,(h.harvestsLeft||1)-1),h.harvestsLeft<=0?h.revivedOnce?h.spent=!0:h.withered=!0:h.at=e,i.stats.harvests++,n+=u.xp,t.push({idx:l,item:u.product,qty:u.harvestQty,withered:h.withered,spent:h.spent})}if(!t.length)return pe(s===0?"Haz\u0131r meyve yok":"Ambar dolu!");let o=It(i,n),a=mi(i,"harvest",t.length,e);return{ok:!0,count:t.length,harvested:t,xp:n,ups:[...o,...a.flatMap(l=>l.ups)],missions:a,partialReason:r}}function hg(i,e,t=Date.now()){let n=Array.isArray(i.orchard)?i.orchard[e]:null;return!n||!n.withered?pe("Canland\u0131r\u0131lacak a\u011Fa\xE7 yok"):n.revivedOnce?pe("Bu a\u011Fa\xE7 zaten bir kez canland\u0131r\u0131ld\u0131"):(n.withered=!1,n.revivedOnce=!0,n.harvestsLeft=2,n.at=t,{ok:!0,type:n.type,harvestsLeft:2})}function ug(i,e){let t=Array.isArray(i.orchard)?i.orchard[e]:null;return!t||!t.spent&&!t.withered?pe("Yaln\u0131zca kuruyan veya verimi biten a\u011Fa\xE7 kesilebilir"):(i.orchard[e]=null,{ok:!0,xp:10,ups:It(i,10)})}function Lm(i){let e=xd(i),t=e.length>0?e:["wheat","egg"],n=i.level>=7?6:i.level>=4?5:4,s=[];for(let r=0;r<n;r++){let o=fa(i,t),a=He[o].value,l=a<=10?4:a<=25?3:2,c=Gr(i,1,l);s.push({k:o,q:c,filled:!1,helpedByErdem:!1})}return s}function wn(i,e=Date.now()){return(!i.boat||typeof i.boat!="object")&&(i.boat={status:"docked",arrivesAt:e,departsAt:e+ua,crates:[],helpUsed:!1,helpNote:""}),i.boat.status==="docked"&&e>=i.boat.departsAt&&(i.boat.status="away",i.boat.arrivesAt=e+da),i.boat.status==="away"&&e>=i.boat.arrivesAt&&(i.boat={status:"docked",arrivesAt:e,departsAt:e+ua,crates:Lm(i),helpUsed:!1,helpNote:""}),i.boat.status==="docked"&&(!Array.isArray(i.boat.crates)||i.boat.crates.length===0)&&(i.boat.crates=Lm(i)),i.boat}function dg(i,e,t=Date.now()){if(i.level<an)return pe(`Tekne Seviye ${an}'de a\xE7\u0131l\u0131r`);let n=wn(i,t);if(n.status!=="docked")return pe("Tekne \u015Fu an nehirde");let s=n.crates[e];if(!s)return pe("Sand\u0131k bulunamad\u0131");if(s.filled)return pe("Bu sand\u0131k zaten dolu");if(Vt(i,s.k)<s.q)return pe(`${He[s.k].name} eksik`);gi(i,{[s.k]:s.q}),s.filled=!0;let r=Math.max(5,Math.round(He[s.k].value*s.q*1.4)),o=Math.max(2,Math.round(He[s.k].value*s.q/6));i.coins+=r;let a=It(i,o);return{ok:!0,coins:r,xp:o,ups:a,allFilled:n.crates.every(l=>l.filled)}}function fg(i,e,t=Date.now()){if(i.level<an)return pe(`Tekne Seviye ${an}'de a\xE7\u0131l\u0131r`);let n=wn(i,t);if(n.status!=="docked")return pe("Tekne \u015Fu an iskelede de\u011Fil");if(n.helpUsed)return pe("Bu teknede Erdem\u2019in yard\u0131m hakk\u0131 kullan\u0131ld\u0131");let s=e!=null&&n.crates[e]&&!n.crates[e].filled?e:n.crates.findIndex(o=>!o.filled);if(s<0)return pe("Doldurulacak bo\u015F sand\u0131k yok");n.crates[s].filled=!0,n.crates[s].helpedByErdem=!0,n.helpUsed=!0,n.helpNote=fa(i,bm);let r=It(i,8);return{ok:!0,crateIndex:s,note:n.helpNote,xp:8,ups:r,allFilled:n.crates.every(o=>o.filled)}}function pg(i,e=Date.now()){if(i.level<an)return pe(`Tekne Seviye ${an}'de a\xE7\u0131l\u0131r`);let t=wn(i,e);if(t.status!=="docked")return pe("Tekne zaten yolda");if(!t.crates.every(l=>l.filled))return pe("T\xFCm sand\u0131klar\u0131 doldurmal\u0131s\u0131n");let n=80+i.level*15,s=2,r=30;i.coins+=n,i.gems=(i.gems||0)+s,i.stats.boats=(i.stats.boats||0)+1;let o=It(i,r);i.boat={status:"away",arrivesAt:e+da,departsAt:e,crates:[],helpUsed:!1,helpNote:""};let a=mi(i,"delivery",1,e);return{ok:!0,coins:n,gems:s,xp:r,ups:[...o,...a.flatMap(l=>l.ups)],missions:a}}function mg(i,e=Date.now()){return i.level<an?pe(`Tekne Seviye ${an}'de a\xE7\u0131l\u0131r`):wn(i,e).status==="docked"?pe("Tekne zaten iskelede"):(i.gems||0)<2?pe("2 M\xFCcevher gerekli"):(i.gems-=2,i.boat.arrivesAt=e,wn(i,e),{ok:!0})}function Wr(i,e=Date.now()){return(i.wheel&&i.wheel.lastFreeDay)!==ls(e)}function gg(i,e=Date.now()){let t=Wr(i,e),n=t?0:2;if(!t&&(i.gems||0)<2)return pe("Ekstra \xE7evirme i\xE7in 2 \u{1F48E} gerekli");t?i.wheel={lastFreeDay:ls(e)}:i.gems-=2;let s=Math.floor(pi(i)*Hs.length),r=Hs[s],o=0;r.kind==="coins"?i.coins+=r.qty:r.kind==="gems"?i.gems=(i.gems||0)+r.qty:r.kind==="item"&&(Pn(i,r.qty)?Tn(i,r.key,r.qty):(o=(He[r.key]?.value||25)*r.qty,i.coins+=o)),i.stats.wheelSpins=(i.stats.wheelSpins||0)+1;let a=It(i,5);return{ok:!0,prizeIndex:s,prize:r,isFree:t,usedGems:n,convertedCoins:o,ups:a}}function cs(i,e=Date.now()){if((!i.newspaper||typeof i.newspaper!="object")&&(i.newspaper={refreshedAt:0,listings:[]}),!i.newspaper.refreshedAt||e-i.newspaper.refreshedAt>=Hr||!Array.isArray(i.newspaper.listings)||i.newspaper.listings.length===0){let n=xd(i),s=Fr.map(l=>Gt[l].product),r=[...new Set([...n,...s,"bread","cheese","egg","milk"])].filter(l=>He[l]),o=[];if(i.level>=an&&i.boat&&i.boat.status==="docked"&&Array.isArray(i.boat.crates))for(let l of i.boat.crates)!l.filled&&He[l.k]&&Vt(i,l.k)<l.q&&!o.includes(l.k)&&o.push(l.k);if(Array.isArray(i.orders)){for(let l of i.orders)if(!(!l||l.wait||!Array.isArray(l.items)))for(let c of l.items)He[c.k]&&Vt(i,c.k)<c.q&&!o.includes(c.k)&&o.push(c.k)}let a=[];for(let l=0;l<6;l++){let c;l===0&&o.length>0?c=o[0]:l===2&&o.length>1?c=o[1]:c=fa(i,r);let h=Gr(i,1,He[c].value<=15?4:2),u=l===0,d=He[c].value*h,f=Math.max(2,Math.round(u?d*.5:d*(.85+pi(i)*.3))),p=u?Lc[0]:Lc[1+(l+Math.floor(pi(i)*5))%(Lc.length-1)];a.push({k:c,q:h,price:f,seller:p,isDiscount:u,sold:!1})}i.newspaper={refreshedAt:e,listings:a}}return i.newspaper}function yg(i,e,t=Date.now()){let s=cs(i,t).listings[e];if(!s)return pe("\u0130lan bulunamad\u0131");if(s.sold)return pe("Bu \xFCr\xFCn sat\u0131ld\u0131");if(i.coins<s.price)return pe("Yeterli alt\u0131n yok");if(!Pn(i,s.q))return pe("Ambar dolu!");i.coins-=s.price,Tn(i,s.k,s.q),s.sold=!0;let r=It(i,2);return{ok:!0,k:s.k,q:s.q,price:s.price,seller:s.seller,ups:r}}function _d(i,e=Date.now()){return!i.mysteryBox||e>=(i.mysteryBox.nextAt||0)}function xg(i,e=Date.now()){if(!_d(i,e))return pe("Gizemli kutu hen\xFCz haz\u0131rlan\u0131yor");let t=pi(i),n;if(t<.3){let o=Gr(i,1,3);i.gems=(i.gems||0)+o,n={kind:"gems",qty:o,label:`${o} \u{1F48E} M\xFCcevher`}}else if(t<.72){let o=Gr(i,40,95);i.coins+=o,n={kind:"coins",qty:o,label:`${o} \u{1FA99} Alt\u0131n`}}else{let o=fa(i,["apple","cherry","egg","milk","bread"]);Pn(i,2)?(Tn(i,o,2),n={kind:"item",key:o,qty:2,label:`2\xD7 ${He[o].icon} ${He[o].name}`}):(i.coins+=55,n={kind:"coins",qty:55,label:"55 \u{1FA99} Alt\u0131n"})}let s=i.mysteryBox?.spotIndex||0;i.mysteryBox={nextAt:e+180*1e3,spotIndex:(s+1)%zr.length},i.stats.mysteryBoxes=(i.stats.mysteryBoxes||0)+1;let r=It(i,6);return{ok:!0,reward:n,xp:6,ups:r}}function vg(i){i.stats.catPetted=(i.stats.catPetted||0)+1;let e=pi(i)<.3?3:0;e&&(i.coins+=e);let t=It(i,2);return{ok:!0,xp:2,coins:e,ups:t}}function _g(i){i.stats.petted=(i.stats.petted||0)+1;let e=2,t=Math.random()<.35?5:0;t&&(i.coins+=t);let n=It(i,e);return{ok:!0,xp:e,coins:t,ups:n}}function Mg(i){return i.birthdayClaimed?pe("Do\u011Fum g\xFCn\xFC hediyesi zaten al\u0131nd\u0131!"):(i.birthdayClaimed=!0,i.coins+=2711,i.gems=(i.gems||0)+27,{ok:!0,coins:2711,gems:27,xp:50,ups:It(i,50)})}function ln(i){let e=Math.max(0,Math.ceil(i/1e3)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),s=e%60;return t?`${t}sa ${n}dk`:n?`${n}:${String(s).padStart(2,"0")}`:`${s}sn`}function bg(i,e,t){let n=0,s=0,r=0,o=0;i.plots.forEach((a,l)=>{a.crop&&a.at+Bt[a.crop].time*1e3>e&&Ln(i,l,t).state==="ready"&&n++});for(let a of rs)i.pens[a].animals.forEach((l,c)=>{l.fedAt&&l.fedAt+Tt[a].time*1e3>e&&yi(i,a,c,t).state==="ready"&&s++});for(let a in i.buildings)r+=i.buildings[a].queue.filter(l=>l.end>e&&l.end<=t).length;return i.shop.slots.forEach(a=>{a&&a.sellAt>e&&a.sellAt<=t&&o++}),{crops:n,animals:s,goods:r,sold:o,away:t-e}}var Xr={},Md={};function ya(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Zc(i,e,t,n,s,r){if(Md[i])return Md[i];let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d");r(a,e,t);let l=new Mr(o);return l.colorSpace=Ft,l.wrapS=Qn,l.wrapT=Qn,l.repeat.set(n,s),l.anisotropy=4,l.needsUpdate=!0,Md[i]=l,l}function Sg(){return Zc("meadow",512,512,11,11,(i,e,t)=>{let n=ya(24517);i.fillStyle="#97c95d",i.fillRect(0,0,e,t);let s=["rgba(172,216,112,0.42)","rgba(135,190,78,0.34)","rgba(186,225,126,0.28)"];for(let r=0;r<90;r++){let o=n()*e,a=n()*t,l=24+n()*44;i.fillStyle=s[r%s.length];for(let c of[-e,0,e])for(let h of[-t,0,t])i.beginPath(),i.arc(o+c,a+h,l,0,Math.PI*2),i.fill()}for(let r=0;r<2400;r++){let o=n()*e,a=n()*t,l=3+n()*5;i.strokeStyle=n()>.45?"rgba(98,154,48,0.26)":"rgba(218,242,162,0.24)",i.lineWidth=1.4,i.beginPath(),i.moveTo(o,a),i.lineTo(o+(n()-.5)*2.5,a-l),i.stroke()}for(let r=0;r<55;r++){let o=n()*e,a=n()*t;i.fillStyle=r%3===0?"rgba(255,244,168,0.75)":"rgba(255,255,255,0.68)",i.beginPath(),i.arc(o,a,1.5+n()*1.4,0,Math.PI*2),i.fill()}})}function Eg(){return Zc("dirtRoad",256,512,1,8,(i,e,t)=>{let n=ya(51923);i.fillStyle="#d8aa72",i.fillRect(0,0,e,t);let s=i.createLinearGradient(0,0,e,0);s.addColorStop(0,"#96c65c"),s.addColorStop(.08,"#c69960"),s.addColorStop(.24,"#c29058"),s.addColorStop(.36,"#dfb47e"),s.addColorStop(.5,"#e4be8b"),s.addColorStop(.64,"#dfb47e"),s.addColorStop(.76,"#c29058"),s.addColorStop(.92,"#c69960"),s.addColorStop(1,"#96c65c"),i.fillStyle=s,i.fillRect(0,0,e,t);for(let r=0;r<1400;r++){let o=18+n()*(e-36),a=n()*t,l=1+n()*2.4;i.fillStyle=n()>.5?"rgba(150,104,58,0.22)":"rgba(250,230,198,0.24)",i.fillRect(o,a,l,l*1.2)}for(let r=0;r<140;r++){let o=r%2===0?n()*20:e-n()*20,a=n()*t;i.fillStyle=n()>.4?"rgba(128,184,72,0.55)":"rgba(166,208,104,0.5)";for(let l of[-t,0,t])i.beginPath(),i.arc(o,a+l,4+n()*6,0,Math.PI*2),i.fill()}})}function $b(){return Zc("tilledSoil",256,256,1,1,(i,e,t)=>{let n=ya(88411);i.fillStyle="#5b3a29",i.fillRect(0,0,e,t);let s=8,r=t/s;for(let o=0;o<s;o++){let a=o*r,l=i.createLinearGradient(0,a,0,a+r);l.addColorStop(0,"#43291c"),l.addColorStop(.28,"#5b3a29"),l.addColorStop(.55,"#704934"),l.addColorStop(.82,"#533424"),l.addColorStop(1,"#43291c"),i.fillStyle=l,i.fillRect(0,a,e,r+1)}for(let o=0;o<1200;o++){let a=n()*e,l=n()*t;i.fillStyle=n()>.5?"rgba(42,24,15,0.32)":"rgba(136,92,66,0.28)",i.fillRect(a,l,2+n()*2,1.5+n()*1.5)}})}function qb(){return Zc("waterRiver",512,256,7,1,(i,e,t)=>{let n=ya(33709),s=i.createLinearGradient(0,0,0,t);s.addColorStop(0,"#5ad0ee"),s.addColorStop(.18,"#38b2e2"),s.addColorStop(.5,"#2590d2"),s.addColorStop(.82,"#38b2e2"),s.addColorStop(1,"#5ad0ee"),i.fillStyle=s,i.fillRect(0,0,e,t);for(let r=0;r<85;r++){let o=n()*e,a=16+n()*(t-32),l=36+n()*78,c=2+n()*4;i.fillStyle=r%3===0?"rgba(255,255,255,0.22)":"rgba(165,243,252,0.24)";for(let h of[-e,0,e])i.beginPath(),i.ellipse(o+h,a,l*.5,c*.5,0,0,Math.PI*2),i.fill()}})}var bd={};function Sd(i="ready"){let e={ready:{icon:"\u2713",bg:"#fffbeb",border:"#f59e0b",fg:"#15803d"},feed:{icon:"\u{1F33E}",bg:"#fff7ed",border:"#f97316",fg:"#c2410c"},boat:{icon:"\u26F5",bg:"#f0f9ff",border:"#0ea5e9",fg:"#0369a1"},mail:{icon:"\u{1F4F0}",bg:"#fef2f2",border:"#ef4444",fg:"#b91c1c"},wheel:{icon:"\u{1F3A1}",bg:"#faf5ff",border:"#a855f7",fg:"#7e22ce"}},t=e[i]||e.ready,n=e[i]?i:"ready";if(!bd[n]){let o=document.createElement("canvas");o.width=128,o.height=128;let a=o.getContext("2d");a.fillStyle="rgba(15, 23, 42, 0.22)",a.beginPath(),a.arc(64,68,46,0,Math.PI*2),a.fill(),a.fillStyle=t.bg,a.beginPath(),a.arc(64,60,44,0,Math.PI*2),a.fill(),a.lineWidth=8,a.strokeStyle=t.border,a.stroke(),a.fillStyle=t.border,a.beginPath(),a.moveTo(52,100),a.lineTo(76,100),a.lineTo(64,118),a.closePath(),a.fill(),a.fillStyle=t.fg,a.font='bold 54px "Segoe UI Emoji", "Apple Color Emoji", sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(t.icon,64,62);let l=new Mr(o);l.colorSpace=Ft,l.anisotropy=4,bd[n]=new gr({map:l,transparent:!0,depthTest:!0,depthWrite:!1})}let s=new Re;s.name=`StatusBadge_${n}`;let r=new _o(bd[n]);return r.scale.set(1.15,1.15,1),s.add(r),s.userData={kind:n,sprite:r,time:Math.random()*6,update(o){this.time+=o,r.position.y=Math.sin(this.time*3.4)*.12;let a=1.15+Math.sin(this.time*4.2)*.06;r.scale.set(a,a,1)}},s}function q(i,e={}){let t=`${i}_${e.roughness??.7}_${e.metalness??.1}_${e.emissive??0}`;return Xr[t]||(Xr[t]=new rn({color:new Ve(i),roughness:e.roughness??.7,metalness:e.metalness??.1,emissive:e.emissive?new Ve(e.emissive):new Ve(0),flatShading:e.flatShading??!0})),Xr[t]}function Ed(i){let e=new Re;e.name="Ezgi";let t=q(i.skin||"#f5d5be",{roughness:.6}),n=q(i.hair||"#3a2016",{roughness:.8}),s=q(i.eyes||"#3d2516",{roughness:.2}),r=q(i.lips||"#d86272",{roughness:.4}),o=q(i.blush||"#f6a4a4",{roughness:.9}),a=q(i.shirtA||"#e86aa8",{roughness:.8}),l=q(i.denim||"#355c96",{roughness:.75}),c=q(i.boots||"#6a3d1c",{roughness:.7}),h=q("#e5c276",{roughness:.85}),u=q(i.hatBand||"#d96677",{roughness:.6}),d=new Re;d.position.y=1.6;let f=new Qe(.32,16,14);f.scale(1,1.1,.95);let p=new N(f,t);p.castShadow=!0,d.add(p);let y=new Qe(.045,8,8);y.scale(.8,1.2,.5);let m=new N(y,s);m.position.set(-.11,.04,.29);let g=m.clone();g.position.x=.11,d.add(m,g);let _=new Qe(.015,6,6),S=q("#ffffff",{roughness:.1}),v=new N(_,S);v.position.set(-.1,.06,.31);let T=v.clone();T.position.x=.12,d.add(v,T);let E=new es(.055,8),x=new N(E,o);x.position.set(-.16,-.05,.28),x.rotation.y=-.3;let M=x.clone();M.position.x=.16,M.rotation.y=.3,d.add(x,M);let L=new On(.05,.015,6,8,Math.PI),A=new N(L,r);A.position.set(0,-.12,.28),A.rotation.z=Math.PI,d.add(A);let C=new Re,k=new Qe(.35,12,10);k.scale(1.05,1.15,1.1);let O=new N(k,n);O.position.set(0,.06,-.06),C.add(O);let I=new Fe(.04,.02,.42,8);I.rotateZ(.2);let F=new N(I,n);F.position.set(-.25,-.12,.15);let W=F.clone();W.position.x=.25,W.rotation.z=-.4,C.add(F,W);let H=new Qe(.18,10,10);H.scale(1.1,.9,.9);let te=new N(H,n);te.position.set(0,.12,-.32),C.add(te),d.add(C);let z=q("#ffffff",{roughness:.5}),Z=new On(.24,.05,8,16);Z.rotateX(Math.PI/2);let Q=new N(Z,z);Q.position.set(0,-.28,.02),d.add(Q);let Ce=new Fe(.06,.09,.45,8);Ce.rotateZ(-.25),Ce.rotateX(.15);let Pe=new N(Ce,z);Pe.position.set(-.22,-.46,-.05),d.add(Pe);let $=new Re;$.position.set(0,.26,.02),$.rotation.x=-.1;let he=new Fe(.55,.58,.04,16),Te=new N(he,h);$.add(Te);let ze=new Fe(.32,.35,.24,16),ge=new N(ze,h);ge.position.y=.12,$.add(ge);let ie=new Fe(.355,.355,.07,16),Ie=new N(ie,u);Ie.position.y=.05,$.add(Ie),d.add($),e.add(d);let ve=new Re;ve.position.y=1.05;let Je=new Fe(.22,.26,.55,10),Ke=new N(Je,a);Ke.castShadow=!0,ve.add(Ke);let K=new ke(.32,.34,.34),le=new N(K,l);le.position.set(0,-.08,.02),ve.add(le);let se=new ke(.16,.12,.03),me=new N(se,q("#2b4c7e",{roughness:.8}));me.position.set(0,-.08,.19),ve.add(me);let ue=new Fe(.025,.025,.015,8);ue.rotateX(Math.PI/2);let nt=q("#f1c40f",{metalness:.8,roughness:.3}),Ge=new N(ue,nt);Ge.position.set(-.1,.06,.18);let ot=Ge.clone();ot.position.x=.1,ve.add(Ge,ot),e.add(ve);let at=new Fe(.06,.055,.45,8);at.translate(0,-.2,0);let lt=new Re;lt.position.set(-.28,1.25,0);let B=new N(at,a);B.castShadow=!0,lt.add(B);let Ot=new Qe(.055,8,8),st=new N(Ot,t);st.position.set(0,-.42,0),lt.add(st);let yt=new Re;yt.position.set(.28,1.25,0);let _e=new N(at,a);_e.castShadow=!0,yt.add(_e);let Pt=st.clone();yt.add(Pt),e.add(lt,yt);let $e=new Fe(.08,.075,.52,8);$e.translate(0,-.24,0);let Ye=new Re;Ye.position.set(-.12,.72,0);let R=new N($e,l);R.castShadow=!0,Ye.add(R);let b=new ke(.14,.16,.22);b.translate(0,-.06,.04);let G=new N(b,c);G.position.set(0,-.48,0),Ye.add(G);let ce=new Re;ce.position.set(.12,.72,0);let oe=new N($e,l);oe.castShadow=!0,ce.add(oe);let xe=G.clone();return ce.add(xe),e.add(Ye,ce),e.userData={head:d,leftArm:lt,rightArm:yt,leftLeg:Ye,rightLeg:ce,walkTime:0,isWalking:!1,update(Me){if(this.isWalking){this.walkTime+=Me*9;let j=Math.sin(this.walkTime)*.55;Ye.rotation.x=j,ce.rotation.x=-j,lt.rotation.x=-j*.7,yt.rotation.x=j*.7,d.position.y=1.6+Math.abs(Math.sin(this.walkTime*2))*.04}else this.walkTime+=Me*2.5,Ye.rotation.x=0,ce.rotation.x=0,lt.rotation.x=Math.sin(this.walkTime)*.05,yt.rotation.x=-Math.sin(this.walkTime)*.05,d.position.y=1.6+Math.sin(this.walkTime)*.015}},e}function wg(){let i=new Re;i.name="Gofrik";let e=_m,t=q(e.furColor,{roughness:.9}),n=q(e.bellyColor,{roughness:.95}),s=q(e.earColor,{roughness:.95}),r=q(e.noseColor,{roughness:.3}),o=q("#15100c",{roughness:.1}),a=q(e.bowColor,{roughness:.5}),l=new Qe(.32,12,10);l.scale(1.2,.95,.85);let c=new N(l,t);c.position.set(0,.42,0),c.castShadow=!0,i.add(c);let h=new Qe(.2,8,8),u=new N(h,n);u.position.set(0,.45,.22),i.add(u);let d=new Re;d.position.set(0,.65,.28);let f=new Qe(.24,12,10);f.scale(1.05,1,1.1);let p=new N(f,t);p.castShadow=!0,d.add(p);let y=new Qe(.12,10,8);y.scale(1.1,.85,1.3);let m=new N(y,n);m.position.set(0,-.04,.18),d.add(m);let g=new Qe(.04,8,8),_=new N(g,r);_.position.set(0,.02,.3),d.add(_);let S=new Qe(.035,8,8),v=new N(S,o);v.position.set(-.09,.08,.22);let T=v.clone();T.position.x=.09,d.add(v,T);let E=new Fe(.04,.08,.22,8);E.rotateZ(.4);let x=new N(E,s);x.position.set(-.2,.04,.02);let M=x.clone();M.position.x=.2,M.rotation.z=-.4,d.add(x,M);let L=new Qe(.09,8,8);L.scale(1.2,.8,1);let A=new N(L,t);A.position.set(-.16,-.06,.12);let C=A.clone();C.position.x=.16;let k=new N(new Qe(.1,8,8),t);k.position.set(0,.22,.04),d.add(A,C,k),i.add(d);let O=new Re;O.position.set(0,.52,.32);let I=new Qe(.035,8,8),F=new N(I,a);O.add(F);let W=new zt(.08,.12,6);W.rotateZ(Math.PI/2);let H=new N(W,a);H.position.set(-.08,0,0);let te=H.clone();te.rotation.z=-Math.PI/2,te.position.x=.08,O.add(H,te),i.add(O);let z=new Re;z.position.set(0,.48,-.32);let Z=new Fe(.03,.06,.26,8);Z.translate(0,.12,0),Z.rotateX(-.5);let Q=new N(Z,t);z.add(Q),i.add(z);let Ce=new Fe(.05,.045,.28,8);Ce.translate(0,-.12,0);let Pe=new N(Ce,t);Pe.position.set(-.14,.26,.18),Pe.castShadow=!0;let $=Pe.clone();$.position.x=.14;let he=Pe.clone();he.position.set(-.14,.26,-.18);let Te=Pe.clone();return Te.position.set(.14,.26,-.18),i.add(Pe,$,he,Te),i.userData={head:d,tail:z,flLeg:Pe,frLeg:$,blLeg:he,brLeg:Te,trotTime:0,isMoving:!1,update(ze){let ge=performance.now()<(this.petUntil||0);if(z.rotation.y=Math.sin(Date.now()*(ge?.035:.012))*(ge?.9:.45),d.rotation.x=ge?Math.sin(Date.now()*.018)*.18:0,this.isMoving){this.trotTime+=ze*14;let ie=Math.sin(this.trotTime)*.6;Pe.rotation.x=ie,Te.rotation.x=ie,$.rotation.x=-ie,he.rotation.x=-ie,d.position.y=.65+Math.sin(this.trotTime*2)*.03}else Pe.rotation.x=0,$.rotation.x=0,he.rotation.x=0,Te.rotation.x=0,d.position.y=.65+Math.sin(Date.now()*.003)*.01}},i}function Tg(){let i=new Re;i.name="BirthdayGift";let e=new ke(.8,.7,.8),t=q("#e84393",{roughness:.4,metalness:.2}),n=new N(e,t);n.position.y=.35,n.castShadow=!0,i.add(n);let s=new ke(.86,.16,.86),r=new N(s,t);r.position.y=.74,i.add(r);let o=q("#f1c40f",{metalness:.8,roughness:.25}),a=new ke(.88,.72,.15),l=new N(a,o);l.position.y=.36;let c=new ke(.15,.72,.88),h=new N(c,o);h.position.y=.36,i.add(l,h);let u=new On(.16,.05,8,12),d=new N(u,o);d.position.set(-.12,.9,0),d.rotation.y=.5;let f=d.clone();f.position.x=.12,f.rotation.y=-.5,i.add(d,f);let p=["#ff7675","#74b9ff","#55efc4","#ffeaa7","#a29bfe"];return p.forEach((y,m)=>{let g=m/p.length*Math.PI*2,_=new Re;_.position.set(Math.cos(g)*.45,1.8+m*.18,Math.sin(g)*.45);let S=new Qe(.22,12,12);S.scale(1,1.25,1);let v=new N(S,q(y,{roughness:.3,metalness:.1}));_.add(v);let T=new Fe(.005,.005,1,4),E=new N(T,q("#ffffff"));E.position.y=-.6,_.add(E),i.add(_)}),i}function Ag(){let i=new Re;i.name="House";let e=q("#d35400",{roughness:.8}),t=q("#c0392b",{roughness:.6}),n=q("#f5e6ca",{roughness:.85}),s=new ke(4.2,3.2,3.6),r=new N(s,n);r.position.y=1.6,r.castShadow=!0,r.receiveShadow=!0,i.add(r);let o=new zt(3.3,1.8,4);o.rotateY(Math.PI/4),o.scale(1.3,1,1.1);let a=new N(o,t);a.position.y=4,a.castShadow=!0,i.add(a);let l=new ke(.6,1.6,.6),c=new N(l,q("#7f8c8d"));c.position.set(1.2,4.4,.5),i.add(c);let h=new ke(3.6,.2,1.4),u=new N(h,e);u.position.set(0,.1,2.2),i.add(u);let d=new ke(.9,1.6,.05),f=new N(d,e);f.position.set(0,.9,1.82),i.add(f);let p=q("#f1c40f",{emissive:"#f39c12",roughness:.2}),y=new ke(.8,.8,.05),m=new N(y,p);m.position.set(-1.2,1.8,1.82);let g=m.clone();return g.position.x=1.2,i.add(m,g),i}function Rg(){let i=new Re;i.name="Feedmill";let e=new Fe(1.4,1.6,3.4,14),t=new N(e,q("#8d6e63"));t.position.y=1.7,t.castShadow=!0,i.add(t);let n=new zt(1.8,1.4,14),s=new N(n,q("#5d4037"));s.position.y=4.1,i.add(s);let r=new Re;r.position.set(0,3.2,1.55);let o=new Fe(.2,.2,.2,8);o.rotateX(Math.PI/2);let a=new N(o,q("#f39c12"));r.add(a);let l=q("#efebe9");for(let c=0;c<4;c++){let h=new ke(.35,1.8,.04);h.translate(0,.9,0);let u=new N(h,l);u.rotation.z=c*Math.PI/2,r.add(u)}return i.add(r),i.userData={blades:r,update(c){r.rotation.z+=c*1.5}},i}function xi(){let i=[];function e(n,s,r,o,a,l,c,h,u=0,d=0){let f=n.index?n.toNonIndexed():n.clone();f.scale(l,c,h),f.rotateZ(u),f.rotateX(d),f.translate(r,o,a);let p=new Ve(s),y=new Float32Array(f.attributes.position.count*3);for(let m=0;m<y.length;m+=3)p.toArray(y,m);f.setAttribute("color",new Nt(y,3)),i.push(f)}function t(){let n=dm(i),s=new N(n,new rn({vertexColors:!0,roughness:.88}));return s.castShadow=s.receiveShadow=!0,i.forEach(r=>r.dispose()),s}return{piece:e,build:t}}function Cg(){let i=new Re;i.name="Bakery";let{piece:e,build:t}=xi(),n=new ke,s=new Qe(1,16,10),r=new Qe(1,24,10,0,Math.PI*2,0,Math.PI/2),o="#ad5741",a="#efca91",l="#69472e";e(n,"#a39582",0,.12,0,3.7,.24,3.15),e(n,a,-.63,.66,-.2,2.25,.95,2.3),e(r,o,-.63,1.12,-.2,1.17,1.32,1.18),e(n,a,-.63,1.18,.92,1.72,.96,.43),e(s,"#342721",-.63,1.36,1.15,.65,.65,.06),e(n,"#342721",-.63,1.18,1.16,1.29,.4,.08);for(let d=0;d<11;d++){let f=Math.PI*(d+.5)/11;e(n,d%2?"#d58a61":"#bc6d4f",-.63+.73*Math.cos(f),1.36+.73*Math.sin(f),1.2,.23,.19,.25,f-Math.PI/2)}for(let d of[-1.36,.1])e(n,o,d,1.17,1.2,.19,.37,.25);e(n,"#988572",-.63,.94,1.16,1.93,.15,.68),e(n,"#403129",-.63,.54,.98,1.28,.53,.1);for(let d=0;d<7;d++)e(s,d%2?"#a7764c":"#8f613e",-1.12+d%4*.31+(d>3?.13:0),.39+(d>3?.23:0),1.06,.15,.13,.3);e(n,o,-.77,2.47,-.61,.48,1.62,.48);for(let d of[2.55,2.83,3.12])e(n,"#dc986e",-.77,d,-.61,.49,.045,.49);e(n,"#894433",-.77,3.29,-.61,.63,.17,.63),e(n,"#3d3028",-.77,3.38,-.61,.37,.02,.37);let c=new Et;c.position.set(-.77,3.41,-.61),i.add(c);for(let d of[.48,1.66])e(n,l,d,1.17,.97,.1,1.94,.1),e(n,l,d,1.42,-.83,.12,2.42,.12);for(let d=0;d<7;d++){let f=.37+d*.235,p=d%2?"#f8e2b8":"#518579";e(n,p,f,2.34,.03,.237,.085,2.23,0,.24),e(n,p,f,1.99,1.1,.237,.2,.07)}e(n,l,1.07,.58,.53,1.48,.7,.84),e(n,"#cf9b63",1.07,.99,.55,1.58,.16,.99);for(let d=0;d<3;d++){let f=.61+d*.45;e(s,"#d99342",f,1.19,.59,.19,.16,.39);for(let p of[.43,.61,.79])e(s,"#f6ce83",f,1.32,p,.12,.027,.034,.22)}i.add(t()),[n,s,r].forEach(d=>d.dispose());let h=new Re;h.position.set(-.63,1.04,1.24);for(let d=0;d<3;d++){let f=new N(new zt(.13,.34+d%2*.12,7),q(d%2?"#ffd36a":"#ff8840",{emissive:"#c35018"}));f.position.set((d-1)*.21,.16,0),h.add(f)}i.add(h);let u=0;return i.userData.chimneyOutlet=c,i.userData.update=d=>{u+=d,h.scale.y=1+.12*Math.sin(u*7)+.06*Math.sin(u*11)},i}function Ig(){let i=new Re;i.name="Dairy";let{piece:e,build:t}=xi(),n=new ke,s=new Fe(1,1,1,16),r=new Fe(.66,1,1,16),o=new Qe(1,16,10),a=new Fe(1,1,1,3,1,!1,Math.PI);a.rotateX(Math.PI/2);let l="#f6ebcf",c="#47768b",h="#304f60",u="#b9cbd0",d="#718c99";e(n,"#afa89b",0,.11,0,3.78,.22,3.26),e(n,l,-.52,1.19,-.19,2.36,1.96,2.46),e(n,"#b4c4bf",-.52,.4,-.19,2.4,.36,2.49),e(a,l,-.52,2.42,-.19,1.37,.56,2.46);for(let y of[-1,1]){let m=-.52+y*.65;e(n,c,m,2.58,-.19,1.57,.13,2.76,-y*.59);for(let g=0;g<7;g++)e(n,"#6791a1",m,2.65,-1.45+g*.42,1.57,.035,.045,-y*.59)}e(n,h,-.52,3.03,-.19,.17,.14,2.81),e(n,h,-.91,1.1,1.065,.84,1.65,.1),e(n,c,-.91,1.08,1.13,.7,1.49,.05),e(n,"#b0d7da",-.91,1.45,1.17,.49,.51,.025),e(n,"#ecd5a2",-.66,1.01,1.18,.07,.06,.04),e(n,c,-.51,1.99,1.25,2.25,.1,.57,0,.14);for(let y of[-.27,.23])e(s,u,y,.53,1.29,.19,.58,.19),e(r,d,y,.87,1.29,.2,.12,.2),e(s,u,y,.96,1.29,.14,.11,.14),e(s,h,y,1.03,1.29,.16,.035,.16);let f=1.27,p=1.08;for(let y of[-.81,.52])e(n,h,f,.43,y,.76,.43,.19),e(s,d,f,p,y,.55,.09,.55,0,Math.PI/2);e(s,u,f,p,-.16,.53,1.84,.53,0,Math.PI/2);for(let y of[-1.08,.76])e(o,u,f,p,y,.53,.53,.19);return e(s,d,f,1.66,-.15,.23,.14,.23),e(s,h,f,1.75,-.15,.26,.05,.26),e(n,d,.87,1.22,-.64,.6,.095,.095),e(o,c,-.52,2.46,1.07,.29,.29,.052),e(n,l,-.52,2.44,1.127,.14,.22,.026),e(n,l,-.52,2.57,1.127,.085,.09,.026),i.add(t()),[n,s,r,o,a].forEach(y=>y.dispose()),i}function Pg(){let i=new Re;i.name="CandyShop";let{piece:e,build:t}=xi(),n=new ke,s=new Fe(1,1,1,16),r=new Fe(.82,1,1,4);r.rotateY(Math.PI/4);let o="#fff0cb",a="#b7425a",l="#65394c",c="#80bbae",h="#507982";e(n,"#a68d77",0,.12,0,3.62,.24,3.04),e(n,o,0,1.24,-.15,3.16,2.04,2.44),e(n,a,0,.46,-.15,3.2,.34,2.48),e(n,l,0,2.23,-.15,3.52,.14,2.79),e(r,c,0,2.59,-.15,2.49,.62,1.98),e(n,"#57938b",0,2.92,-.15,2.92,.08,2.33),e(n,l,-.96,1.06,1.09,.72,1.64,.12),e(n,h,-.96,1.34,1.16,.49,.77,.04),e(n,"#ebbd69",-.73,.93,1.18,.07,.07,.06),e(n,l,.55,1.37,1.1,1.76,1,.12),e(n,h,.55,1.39,1.17,1.62,.82,.04),e(n,a,.55,.8,1.27,1.91,.18,.43),e(n,o,.55,.92,1.28,1.98,.09,.49);for(let d=0;d<9;d++){let f=(d-4)*.38,p=d%2?o:a;e(n,p,f,2.06,1.25,.38,.08,.65,0,.26),e(s,p,f,1.99,1.54,.19,.08,.16,0,Math.PI/2)}["#d94c58","#efb04f","#a86088"].forEach((d,f)=>{let p=-.02+f*.53;e(s,d,p,1.14,1.32,.16,.32,.16),e(s,"#f8d789",p,1.32,1.32,.17,.07,.17),e(n,o,p,1.14,1.47,.17,.11,.02)});for(let d of[-1,1]){let f=d*1.6;e(n,l,f,1.39,-.25,.08,1.06,1.29),e(n,h,f*1.025,1.39,-.25,.04,.89,1.12),e(n,o,f*1.045,1.39,-.25,.04,.89,.08),e(n,c,f,.84,-.25,.23,.12,1.42)}e(s,l,0,3.17,0,.075,.56,.075);for(let d=0;d<10;d++){let f=new Qe(1,4,20,d*Math.PI/5,Math.PI/5);for(let p of[f.attributes.position,f.attributes.normal])for(let y=0;y<p.count;y++){let m=p.getX(y),g=p.getZ(y),_=p.getY(y)*1.85;p.setXYZ(y,m*Math.cos(_)-g*Math.sin(_),p.getY(y),m*Math.sin(_)+g*Math.cos(_))}f.rotateX(Math.PI/2),e(f,d%2?o:a,0,3.83,0,.66,.66,.27),f.dispose()}return i.add(t()),[n,s,r].forEach(d=>d.dispose()),i}function Lg(){let i=new Re;i.name="Storage";let e=new ke(3.6,2.8,3.4),t=new N(e,q("#c0392b"));t.position.y=1.4,t.castShadow=!0,i.add(t);let n=new Fe(1.9,1.9,3.6,10,1,!1,0,Math.PI);n.rotateZ(Math.PI/2);let s=new N(n,q("#7f8c8d"));s.position.y=2.8,i.add(s);let r=new Fe(.8,.8,3.8,12),o=new N(r,q("#bdc3c7",{metalness:.6}));o.position.set(2.4,1.9,0),i.add(o);let a=new Qe(.82,10,8,0,Math.PI*2,0,Math.PI/2),l=new N(a,q("#95a5a6"));return l.position.set(2.4,3.8,0),i.add(l),i}function Dg(){let i=new Re;i.name="OrderBoard";let e=new Fe(.08,.08,2,6),t=q("#795548"),n=new N(e,t);n.position.set(-.9,1,0);let s=n.clone();s.position.x=.9,i.add(n,s);let r=new ke(2,1.3,.1),o=new N(r,q("#d7ccc8"));o.position.set(0,1.4,0),o.castShadow=!0,i.add(o);let a=q("#fff9c4");for(let l=0;l<4;l++){let c=new ke(.38,.45,.02),h=new N(c,a);h.position.set(-.55+l%2*1.1,1.55-Math.floor(l/2)*.55,.06),i.add(h)}return i}function kg(){let i=new Re;i.name="DeliveryTruck";let e=q("#e74c3c"),t=q("#2c3e50"),n=new ke(1.4,1.2,1.2),s=new N(n,e);s.position.set(0,.9,.6),s.castShadow=!0,i.add(s);let r=new ke(1.2,.55,.1),o=new N(r,q("#74b9ff",{roughness:.2}));o.position.set(0,1.1,1.21),i.add(o);let a=new ke(1.4,.7,1.8),l=new N(a,q("#d35400"));l.position.set(0,.65,-.8),l.castShadow=!0,i.add(l);let c=new Fe(.32,.32,.25,12);c.rotateZ(Math.PI/2);let h=[];return[[-.75,.32,.6],[.75,.32,.6],[-.75,.32,-.9],[.75,.32,-.9]].forEach(u=>{let d=new N(c,t);d.position.set(...u),i.add(d),h.push(d)}),i.userData={wheels:h,spin(u){h.forEach(d=>d.rotation.x+=u)}},i}function Yn(i){let e=ee.river?.halfWidth??3.4,t=ee.river?.harborHalfWidth??3.8;if(i<=4||i>=19)return e;if(i>=6&&i<=17)return t;let n=i<6?(i-4)/2:(19-i)/2,s=n*n*(3-2*n);return e+(t-e)*s}function Gi(i,e,t,n=1){let s=i.length,r=new Float32Array(s*2*3),o=new Float32Array(s*2*3),a=new Float32Array(s*2*2),l=[];for(let h=0;h<s;h++){let u=i[h],[d,f]=e(u),[p,y]=t(u,d,f),m=h*2;r[m*3]=u,r[m*3+1]=p,r[m*3+2]=d,r[(m+1)*3]=u,r[(m+1)*3+1]=y,r[(m+1)*3+2]=f,o[m*3+1]=1,o[(m+1)*3+1]=1;let g=(u-i[0])/(i[s-1]-i[0])*n;if(a[m*2]=g,a[m*2+1]=0,a[(m+1)*2]=g,a[(m+1)*2+1]=1,h<s-1){let _=m,S=m+1,v=m+2,T=m+3;l.push(_,S,v,S,T,v)}}let c=new Rt;return c.setAttribute("position",new Nt(r,3)),c.setAttribute("normal",new Nt(o,3)),c.setAttribute("uv",new Nt(a,2)),c.setIndex(l),c.computeVertexNormals(),c}function Ng(){let i=new Re;i.name="River";let e=[];for(let ie=-34;ie<=34;ie+=1)e.push(ie);let t=Gi(e,ie=>{let Ie=Xt(ie),ve=Yn(ie)-.12;return[Ie-ve,Ie+ve]},()=>[.015,.015]),n=new N(t,q("#195e78",{roughness:.92,metalness:.05}));n.receiveShadow=!0,i.add(n);let s=q("#d7be91",{roughness:.95,metalness:.02}),r=Gi(e,ie=>{let Ie=Xt(ie),ve=Yn(ie);return[Ie-ve-.65,Ie-ve+.18]},()=>[.028,.02]),o=Gi(e,ie=>{let Ie=Xt(ie),ve=Yn(ie);return[Ie+ve-.18,Ie+ve+.65]},()=>[.02,.028]),a=new N(r,s),l=new N(o,s);a.receiveShadow=l.receiveShadow=!0,i.add(a,l);let c=q("#7eb84b",{roughness:.92,metalness:0});[[-34,-21],[-17,6],[14,34]].forEach(([ie,Ie])=>{let ve=e.filter(se=>se>=ie&&se<=Ie),Je=Gi(ve,se=>{let me=Xt(se),ue=Yn(se);return[me-ue-1.55,me-ue-.55]},se=>[0,.21*Math.min(1,(se-ie)/1.2,(Ie-se)/1.2)]),Ke=Gi(ve,se=>{let me=Xt(se),ue=Yn(se);return[me-ue-.55,me-ue+.02]},se=>[.21*Math.min(1,(se-ie)/1.2,(Ie-se)/1.2),.01]),K=new N(Je,c),le=new N(Ke,c);K.receiveShadow=le.receiveShadow=!0,i.add(K,le)}),[[-34,-21],[-17,34]].forEach(([ie,Ie])=>{let ve=e.filter(se=>se>=ie&&se<=Ie),Je=Gi(ve,se=>{let me=Xt(se),ue=Yn(se);return[me+ue-.02,me+ue+.55]},se=>[.01,.21*Math.min(1,(se-ie)/1.2,(Ie-se)/1.2)]),Ke=Gi(ve,se=>{let me=Xt(se),ue=Yn(se);return[me+ue+.55,me+ue+1.55]},se=>[.21*Math.min(1,(se-ie)/1.2,(Ie-se)/1.2),0]),K=new N(Je,c),le=new N(Ke,c);K.receiveShadow=le.receiveShadow=!0,i.add(K,le)});let d=qb(),f=Gi(e,ie=>{let Ie=Xt(ie),ve=Yn(ie);return[Ie-ve,Ie+ve]},()=>[.055,.055],1),p=new rn({map:d,roughness:.14,metalness:.25,transparent:!0,opacity:.88}),y=new N(f,p);y.receiveShadow=!0,i.add(y);let m=d.clone();m.repeat.set(9,1),m.needsUpdate=!0;let g=Gi(e,ie=>{let Ie=Xt(ie),ve=Yn(ie)-.22;return[Ie-ve,Ie+ve]},()=>[.064,.064],1),_=new Ht({map:m,transparent:!0,opacity:.22,depthWrite:!1}),S=new N(g,_);i.add(S);let{piece:v,build:T}=xi(),E=new Li(1,0),x=new Fe(.6,1,1,5),M=ya(71249),L=["#9e9b93","#8c8982","#b5b0a6","#7b7870"];for(let ie=0;ie<42;ie++){let Ie=-30+M()*60;if(Ie>-21.5&&Ie<-16.5||Ie>6.3&&Ie<14.2)continue;let ve=ie%2===0,Je=Xt(Ie),Ke=Yn(Ie),K=Je+(ve?-Ke-.15-M()*.45:Ke+.15+M()*.45),le=.14+M()*.22;v(E,L[ie%L.length],Ie,.06+le*.2,K,le*1.2,le*.72,le,M()*Math.PI)}[-13.5,-10.8,-4.4,-1.6,2.2,4.6,17.8,21.4,-24.5].forEach((ie,Ie)=>{let ve=Ie%2===0,Je=Xt(ie),Ke=Yn(ie),K=Je+(ve?-Ke+.32:Ke-.32);for(let le=0;le<5;le++){let se=(M()-.5)*.7,me=(M()-.5)*.45,ue=.55+M()*.4;v(x,"#4c8c3a",ie+se,ue*.5,K+me,.035,ue,.035,(M()-.5)*.18),le%2===0&&v(x,"#6d4c3d",ie+se,ue+.06,K+me,.055,.18,.055,(M()-.5)*.15)}}),i.add(T()),E.dispose(),x.dispose();let C=[{x:-12,side:-1},{x:-8.6,side:1},{x:-5.2,side:-1},{x:-2.4,side:1},{x:1.8,side:-1},{x:4.5,side:1},{x:17.9,side:-1},{x:20.8,side:1}],k=new es(.36,10);k.rotateX(-Math.PI/2);let O=new Qe(.11,7,6),I=q("#27ae60",{roughness:.75}),F=q("#fd79a8",{roughness:.4}),W=q("#fff3cd",{roughness:.4}),H=C.map((ie,Ie)=>{let ve=Xt(ie.x),Je=Yn(ie.x),Ke=ve+ie.side*(Je*.56),K=new Re;K.position.set(ie.x,.068,Ke);let le=new N(k,I);K.add(le);let se=new N(O,Ie%3===0?W:F);return se.position.y=.07,se.scale.y=.85,K.add(se),i.add(K),{group:K,phase:Ie*1.1}}),te=new Re;te.name="CargoPier",te.position.set(ee.dock.x,0,ee.dock.z);let z=xi(),Z=new ke,Q=new Fe(1,1,1,10);for(let ie of[-2.15,0,2.15])for(let Ie of[-1.35,.1,1.38])z.piece(Q,"#5c3c24",ie,.1,Ie,.14,.65,.14);z.piece(Z,"#6d4727",0,.19,0,4.75,.1,3.15);for(let ie=0;ie<9;ie++){let Ie=-1.42+ie*.355;z.piece(Z,ie%2===0?"#9c6b3f":"#8d5e34",0,.255,Ie,4.8,.055,.31)}for(let ie of[-2.1,2.1])z.piece(Q,"#4a301c",ie,.46,1.32,.12,.42,.12),z.piece(Q,"#e0c088",ie,.34,1.32,.16,.08,.16);z.piece(Z,"#c68b45",-1.55,.51,-.85,.64,.48,.64),z.piece(Z,"#b57b38",-.85,.45,-.95,.52,.36,.52),z.piece(Q,"#4a301c",2.05,1,-1.15,.08,1.55,.08),z.piece(Z,"#2c3e50",2.05,1.82,-1.15,.24,.08,.24),te.add(z.build());let Ce=new N(new Qe(.11,8,8),q("#ffe082",{emissive:"#f59e0b",roughness:.2}));Ce.position.set(2.05,1.68,-1.15),te.add(Ce);let Pe=new N(new ke(5,2.2,3.6),new Ht({visible:!1}));Pe.position.y=.8,te.add(Pe),i.add(te);let $=new Re;$.name="FishingWing",$.position.set(ee.dock.x-3.4,0,ee.dock.z);let he=xi();for(let ie of[-.82,.82])for(let Ie of[-.82,.82])he.piece(Q,"#5c3c24",ie,.08,Ie,.12,.6,.12);for(let ie=0;ie<6;ie++){let Ie=-.83+ie*.33;he.piece(Z,ie%2===0?"#a47148":"#94633a",0,.23,Ie,2,.055,.29)}he.piece(Q,"#7f5539",.25,.42,.15,.24,.34,.24),he.piece(Q,"#d62828",-.55,.39,.35,.18,.28,.18),he.piece(Q,"#6d4c3d",-.25,.9,1.15,.035,1.85,.035,0,.85),$.add(he.build());let Te=new N(new Qe(.08,8,8),q("#ef4444",{emissive:"#b91c1c",roughness:.3}));Te.position.set(-.25,.07,1.92),$.add(Te);let ze=new N(new ke(2.3,2.2,2.6),new Ht({visible:!1}));ze.position.y=.8,$.add(ze),i.add($),Z.dispose(),Q.dispose();let ge=0;return i.userData={dockGroup:te,fishingGroup:$,waterTex:d,update(ie){ge+=ie,d.offset.x=(d.offset.x+ie*.16)%1,m.offset.x=(m.offset.x+ie*.24)%1;for(let Ie of H)Ie.group.position.y=.068+Math.sin(ge*2.1+Ie.phase)*.015,Ie.group.rotation.z=Math.sin(ge*1.4+Ie.phase)*.04;Te.position.y=.07+Math.sin(ge*3.1)*.025}},i}function Ug(){let i=new Re;i.name="StoneBridge";let e=ee.bridge?.x??-19,t=ee.bridge?.z??18.8;i.position.set(e,0,t);let{piece:n,build:s}=xi(),r=new ke,o=new Fe(1,1,1,8),a=f=>{let p=Math.min(1,Math.abs(f)/4.2);return .04+.41*Math.cos(p*(Math.PI/2))},l=14,c=8.4/l;for(let f=0;f<l;f++){let p=-4.2+(f+.5)*c,y=a(p),m=p+c*.4,g=Math.atan2(a(m)-y,c*.4);n(r,f%2===0?"#a89f94":"#9b9286",0,y,p,3.55,.16,c+.05,0,-g);for(let _ of[-1.72,1.72])n(r,"#8a8177",_,y*.5,p,.34,Math.max(.18,y+.14),c+.04),n(r,"#b8afa4",_,y+.3,p,.28,.46,c+.04,0,-g)}let h=[-3.6,0,3.6];for(let f of[-1.72,1.72])for(let p of h){let y=a(p);n(r,"#7d746a",f,y+.44,p,.42,.78,.42),n(r,"#bdb5aa",f,y+.86,p,.48,.1,.48),p!==0&&(n(o,"#2c3e50",f,y+1.02,p,.08,.24,.08),n(r,"#1f2937",f,y+1.32,p,.24,.07,.24))}i.add(s()),r.dispose(),o.dispose();let u=new Qe(.11,8,8),d=q("#ffe082",{emissive:"#f59e0b",roughness:.2});for(let f of[-1.72,1.72])for(let p of[-3.6,3.6]){let y=a(p),m=new N(u,d);m.position.set(f,y+1.2,p),i.add(m)}return i.userData.archHeightAt=f=>{let p=f-t;return Math.abs(p)>4.2?.02:a(p)},i}function Bg(i=6,e=5){let t=new Re;t.name="PenFence";let{piece:n,build:s}=xi(),r=new ke,o=i/2,a=e/2,l="#6d4420",c="#9c6b3f",h="#b57e4c",u=Math.min(.75,o*.28),d=(T,E,x,M)=>{let L=x-T,A=M-E,C=Math.hypot(L,A);if(C<.15)return;let k=Math.max(1,Math.round(C/1.25));for(let W=0;W<=k;W++){let H=W/k,te=T+L*H,z=E+A*H;n(r,l,te,.39,z,.13,.78,.13)}let O=(T+x)/2,I=(E+M)/2,F=Math.abs(L)>=Math.abs(A);for(let W of[.27,.56])n(r,c,O,W,I,F?C:.06,.08,F?.06:C)};d(-o,-a,o,-a),d(-o,-a,-o,a),d(o,-a,o,a),d(-o,a,-u,a),d(u,a,o,a),n(r,l,-u,.47,a,.16,.94,.16),n(r,l,u,.47,a,.16,.94,.16);let f=u*1.65,p=-.55,y=-u+Math.cos(p)*(f*.5),m=a-Math.sin(p)*(f*.5),g=new ke(f,.08,.06);g.rotateY(p);for(let T of[.28,.56])n(g,h,y,T,m,1,1,1);let _=new ke(.08,.42,.07);_.rotateY(p),n(_,l,y+Math.cos(p)*(f*.42),.42,m-Math.sin(p)*(f*.42),1,1,1);let S=-o*.58,v=a*.72;return n(r,l,S,.16,v,1.25,.28,.48),n(r,"#f4d35e",S,.28,v,1.08,.1,.34),t.add(s()),r.dispose(),g.dispose(),_.dispose(),t}function Og(){let i=new Re;i.name="Plot";let e=new ke(1.9,.12,1.9);Xr._tilledSoil||(Xr._tilledSoil=new rn({map:$b(),roughness:.92,metalness:.02}));let t=new N(e,Xr._tilledSoil);t.position.y=.06,t.receiveShadow=!0,i.add(t);let n=new ke(2,.15,2),s=q("#8b5e3c",{roughness:.82}),r=new N(n,s);r.position.y=.035,r.receiveShadow=!0,i.add(r);let o=new ke(2.1,2.2,2.1),a=new Ht({visible:!1}),l=new N(o,a);return l.position.y=1,i.add(l),i}function wd(){let i=new Re;i.name="HarvestBadge";let e=new On(.24,.05,8,12,Math.PI*.9),t=q("#f1c40f",{metalness:.85,roughness:.2,emissive:"#e67e22"}),n=new N(e,t);n.rotation.z=Math.PI/4,i.add(n);let s=new Fe(.03,.03,.28,6),r=q("#795548"),o=new N(s,r);o.position.set(.14,-.16,0),o.rotation.z=-Math.PI/6,i.add(o);let a=new Rs(.32,.38,16),l=q("#ffffff",{emissive:"#f39c12",roughness:.2}),c=new N(a,l);return c.position.z=-.02,i.add(c),i.position.y=1.8,i.userData={time:Math.random()*5,update(h){this.time+=h*3.5,i.position.y=1.8+Math.sin(this.time)*.12,i.rotation.y+=h*2}},i}function Fg(i,e){let t=new Re,n=Bt[i]||Bt.wheat,s=Math.max(.2,e);switch(i){case"wheat":{let r=new Fe(.02,.02,.8*s,5),o=new zt(.07*s,.3*s,6),a=q(e>=1?n.color:n.stem);for(let l=-.5;l<=.5;l+=.5)for(let c=-.5;c<=.5;c+=.5){let h=new N(r,a);h.position.set(l,.4*s,c);let u=new N(o,a);u.position.set(l,.85*s,c),t.add(h,u)}break}case"corn":{let r=new Fe(.04,.06,1.4*s,6),o=new N(r,q(n.stem));if(o.position.y=.7*s,t.add(o),e>=.7){let a=new Fe(.08,.08,.35,6),l=new N(a,q(n.color));l.position.set(.12,.8*s,0),l.rotation.z=.4,t.add(l)}break}case"sunflower":{let r=new Fe(.04,.05,1.5*s,6),o=new N(r,q(n.stem));o.position.y=.75*s,t.add(o);let a=new Fe(.35*s,.35*s,.08,12);a.rotateX(Math.PI/4);let l=new N(a,q(n.color));l.position.set(0,1.5*s,.1);let c=new Fe(.18*s,.18*s,.09,10);c.rotateX(Math.PI/4);let h=new N(c,q("#3e2723"));h.position.copy(l.position),t.add(l,h);break}case"carrot":{let r=new zt(.18*s,.5*s,5),o=new N(r,q(n.stem));if(o.position.y=.3*s,t.add(o),e>=.8){let a=new zt(.12,.25,6);a.rotateX(Math.PI);let l=new N(a,q(n.color));l.position.y=.08,t.add(l)}break}default:{let r=new Qe(.4*s,8,8),o=new N(r,q(n.stem));if(o.position.y=.35*s,t.add(o),e>=.75)for(let a=0;a<4;a++){let l=new Qe(.09,6,6),c=new N(l,q(n.color)),h=a*1.5;c.position.set(Math.cos(h)*.3*s,.35*s,Math.sin(h)*.3*s),t.add(c)}break}}return t.userData={update(r){t.rotation.z=Math.sin(Date.now()*.003+t.position.x)*.05}},t}function Hg(i){let e=new Re;switch(e.name=`Animal_${i}`,i){case"chicken":{let t=new Qe(.24,8,8);t.scale(1,1.1,1.3);let n=new N(t,q("#ffffff"));n.position.y=.32,n.castShadow=!0,e.add(n);let s=new ke(.05,.12,.16),r=new N(s,q("#e74c3c"));r.position.set(0,.52,.1);let o=new zt(.05,.1,4);o.rotateX(Math.PI/2);let a=new N(o,q("#f1c40f"));a.position.set(0,.36,.35),e.add(r,a);break}case"cow":{let t=new ke(.9,.85,1.4),n=new N(t,q("#ffffff"));n.position.y=.85,n.castShadow=!0,e.add(n);let s=new ke(.92,.45,.55),r=new N(s,q("#2c3e50"));r.position.set(0,.85,.1),e.add(r);let o=new ke(.5,.5,.6),a=new N(o,q("#ffffff"));a.position.set(0,1.25,.8);let l=new ke(.45,.28,.25),c=new N(l,q("#ffb8b8"));c.position.set(0,1.15,1.12),e.add(a,c);break}case"sheep":{let t=new Qe(.55,10,8);t.scale(1.1,1,1.3);let n=new N(t,q("#f5f6fa",{roughness:.9}));n.position.y=.65,n.castShadow=!0,e.add(n);let s=new Qe(.2,8,8),r=new N(s,q("#2d3436"));r.position.set(0,.75,.65),e.add(r);break}case"pig":{let t=new Qe(.5,10,8);t.scale(1,.95,1.3);let n=new N(t,q("#ff7675"));n.position.y=.55,n.castShadow=!0,e.add(n);let s=new Fe(.12,.12,.1,8);s.rotateX(Math.PI/2);let r=new N(s,q("#d63031"));r.position.set(0,.55,.66),e.add(r);break}}return e.userData={peckTime:Math.random()*5,update(t){this.peckTime+=t,e.rotation.y=Math.sin(this.peckTime*.8)*.25,e.position.y=Math.abs(Math.sin(this.peckTime*2.5))*.04}},e}function zg(){let i=new Re;i.name="Shop";let{piece:e,build:t}=xi(),n=new ke,s=new Qe(1,10,8),r=new On(.41,.075,6,18),o=new On(.36,.035,5,18),a=new zt(.13,.24,7);a.rotateZ(Math.PI);let l="#775038",c="#365d50",h="#eab34f";e(n,l,0,.86,0,3.28,.25,1.65);for(let d of[-1.07,1.07]){e(n,l,d,.49,0,.14,.14,1.99);for(let f of[-.94,.94]){e(r,"#4d423a",d,.49,f,1,1,1),e(o,h,d,.49,f,1,1,1);for(let p=0;p<5;p++)e(n,"#b38556",d,.49,f,.047,.71,.065,p*Math.PI/5);e(s,c,d,.49,f,.12,.12,.1)}}for(let d of[-1.52,1.52])for(let f of[-.69,.48])e(n,c,d,1.65,f,.11,1.58,.11);let u=new Fe(1,1,1,12,1,!1,0,Math.PI);u.rotateZ(Math.PI/2);for(let d=0;d<11;d++){let f=d%2?"#f8e8bd":"#dc9b35",p=(d-5)*.32;e(u,f,p,2.4,-.16,.32,.46,.88);for(let y of[-1.04,.72])e(n,f,p,2.32,y,.32,.19,.045)}for(let d=0;d<3;d++){let f=(d-1)*.96;e(n,"#ba8955",f,1.02,.57,.92,.09,.83);for(let p of[-1,1])e(n,l,f+p*.44,1.13,.57,.055,.21,.83),e(n,"#ce9d68",f,1.12,.57+p*.38,.91,.13,.06);for(let p=0;p<2;p++)for(let y=0;y<3;y++){let m=f+(y-1)*.255,g=.41+p*.32;d===0?(e(s,h,m,1.22,g,.095,.19,.1,-.42,.5),e(s,"#689154",m-.065,1.19,g,.06,.15,.065,.35)):d===1?(e(a,"#bd4147",m,1.21,g,1,1,1),e(s,"#537541",m,1.34,g,.078,.029,.078)):e(s,"#f9ebd3",m,1.22,g,.1,.14,.1,.16)}}e(n,c,-.92,2.98,-.16,.09,.63,.09);for(let d=0;d<10;d++){let f=d*Math.PI/5;e(s,"#f3bd3c",-.92-Math.sin(f)*.23,3.26+Math.cos(f)*.23,-.16,.105,.18,.055,f)}return e(s,"#70492f",-.92,3.26,-.16,.19,.19,.09),i.add(t()),[n,s,r,o,a,u].forEach(d=>d.dispose()),i}function Gg(i="apple"){let e=new Re,t=new Fe(.18,.28,1.8,6),n=new N(t,q("#5d4037"));n.position.y=.9,n.castShadow=!0,e.add(n);let s=q(i==="pine"?"#1b5e20":"#43a047");if(i==="pine")for(let r=0;r<3;r++){let o=new zt(1.4-r*.35,1.4,7),a=new N(o,s);a.position.y=1.8+r*.8,a.castShadow=!0,e.add(a)}else{let r=new Qe(1.1,8,7);r.scale(1.2,1,1.2);let o=new N(r,s);o.position.y=2.4,o.castShadow=!0,e.add(o);for(let a=0;a<5;a++){let l=new Qe(.1,6,6),c=new N(l,q("#e74c3c")),h=a*1.3;c.position.set(Math.cos(h)*.9,2.2+a%2*.4,Math.sin(h)*.9),e.add(c)}}return e}function Td(i){let e=new Re;switch(e.name=`Decor_${i}`,i){case"fence":{let t=new ke(1,.08,.04),n=new Fe(.06,.06,.8,6),s=q("#8d6e63"),r=new N(n,s);r.position.set(-.45,.4,0);let o=r.clone();o.position.x=.45;let a=new N(t,s);a.position.set(0,.3,0);let l=a.clone();l.position.y=.6,e.add(r,o,a,l);break}case"flowers":{let t=["#e84393","#fdcb6e","#0984e3","#e17055"];for(let n=0;n<4;n++){let s=new Fe(.015,.015,.3,4),r=new N(s,q("#27ae60"));r.position.set(-.2+n%2*.4,.15,-.2+Math.floor(n/2)*.4);let o=new Qe(.09,6,6),a=new N(o,q(t[n%t.length]));a.position.set(r.position.x,.3,r.position.z),e.add(r,a)}break}case"lamp":{let t=new Fe(.05,.07,1.8,6),n=new N(t,q("#2c3e50"));n.position.y=.9,e.add(n);let s=new ke(.3,.4,.3),r=q("#f1c40f",{emissive:"#f39c12",roughness:.2}),o=new N(s,r);o.position.y=1.9,e.add(o);break}case"bench":{let t=new ke(1.2,.08,.5),n=new ke(1.2,.4,.06),s=new ke(.08,.4,.4),r=q("#d35400"),o=new N(t,r);o.position.y=.4;let a=new N(n,r);a.position.set(0,.65,-.22);let l=new N(s,q("#2c3e50"));l.position.set(-.45,.2,0);let c=l.clone();c.position.x=.45,e.add(o,a,l,c);break}case"windmill":{let t=new Fe(.6,.9,2.8,8),n=new N(t,q("#ffffff"));n.position.y=1.4;let s=new zt(.8,.8,8),r=new N(s,q("#c0392b"));r.position.y=3.2;let o=new Re;o.position.set(0,2.7,.7);for(let a=0;a<4;a++){let l=new ke(.2,1.4,.02);l.translate(0,.7,0);let c=new N(l,q("#ecf0f1"));c.rotation.z=a*Math.PI/2,o.add(c)}e.add(n,r,o),e.userData={update(a){o.rotation.z+=a*1.8}};break}default:{let t=new ke(.8,.04,.8),n=new N(t,q("#95a5a6"));n.position.y=.02,e.add(n);break}}return e}function Vg(){let i=new Re;i.name="DogHouse";let e=new ke(1.6,1.3,1.8),t=q("#d7ccc8",{roughness:.8}),n=new N(e,t);n.position.y=.65,n.castShadow=!0,i.add(n);let s=new zt(1.4,.8,4);s.rotateY(Math.PI/4),s.scale(1.15,1,1.3);let r=q("#d96677",{roughness:.6}),o=new N(s,r);o.position.y=1.65,o.castShadow=!0,i.add(o);let a=new ke(.7,.9,.1),l=q("#3e2723"),c=new N(a,l);c.position.set(0,.5,.91),i.add(c);let h=new ke(.65,.18,.04),u=q("#ffffff"),d=new N(h,u);return d.position.set(0,1.15,.93),i.add(d),i}function Wg(i="Ay\u015Fe Teyze"){let e=new Re;e.name=`Visitor_${i}`;let t=i.includes("Teyze")||i.includes("Amca")||i.includes("Dede"),n=t?"#81ecec":"#fab1a0",s=t?"#2d3436":"#0984e3",r=new Qe(.28,12,10),o=new N(r,q("#f5d5be"));o.position.y=1.45,o.castShadow=!0,e.add(o);let a=new zt(.35,.25,8),l=new N(a,q("#fdcb6e"));l.position.set(0,1.65,0),e.add(l);let c=new Fe(.2,.24,.55,8),h=new N(c,q(n));h.position.y=.98,h.castShadow=!0,e.add(h);let u=new Fe(.07,.06,.5,6);u.translate(0,-.25,0);let d=new N(u,q(s));d.position.set(-.1,.65,0);let f=d.clone();f.position.x=.1,e.add(d,f);let p=new Fe(.05,.045,.4,6);p.translate(0,-.2,0);let y=new N(p,q(n));return y.position.set(.25,1.15,0),e.add(y),e.userData={lLeg:d,rLeg:f,rArm:y,walkTime:0,isWalking:!0,update(m){if(this.isWalking){this.walkTime+=m*8;let g=Math.sin(this.walkTime)*.45;d.rotation.x=g,f.rotation.x=-g,y.rotation.x=-g*.6}else this.walkTime+=m*5,d.rotation.x=0,f.rotation.x=0,y.rotation.z=.8+Math.sin(this.walkTime)*.35}},e}function Xg(){let i=new Re;i.name="DragSickle";let e=new On(.35,.06,8,14,Math.PI*.9),t=q("#f1c40f",{metalness:.9,roughness:.15,emissive:"#e67e22"}),n=new N(e,t);n.rotation.z=Math.PI/4,i.add(n);let s=new Fe(.04,.04,.4,6),r=new N(s,q("#5d4037"));return r.position.set(.2,-.22,0),r.rotation.z=-Math.PI/6,i.add(r),i.scale.setScalar(1.2),i}function xa(i){let e=new Re,n=(Bt[i]||Bt.wheat).color||"#f1c40f",s=new zt(.16,.45,6),r=new N(s,q(n,{emissive:"#d35400",roughness:.3}));return r.rotation.x=Math.PI,e.add(r),e.userData={t:0,update(o){this.t+=o,e.rotation.y+=o*8,e.rotation.z+=o*6}},e}function $g(){let i=new Re;i.name="JumpingFish";let e=new zt(.14,.46,7);e.rotateZ(Math.PI/2);let t=q("#e67e22",{roughness:.3,metalness:.2}),n=new N(e,t);i.add(n);let s=new zt(.1,.22,4);s.rotateZ(-Math.PI/2);let r=new N(s,q("#d35400"));return r.position.x=-.28,i.add(r),i.scale.setScalar(.9),i}function qg(){let i=new Rs(.12,.24,16);i.rotateX(-Math.PI/2);let e=new Ht({color:16777215,transparent:!0,opacity:.85,side:En}),t=new N(i,e);return t.position.y=.03,t}function Yg(){let i=new Li(.2,0),e=new rn({color:16119546,transparent:!0,opacity:.6,roughness:1,flatShading:!0});return new N(i,e)}function Zg(){let i=new Qe(.16,12,10),e=q("#c8e632",{roughness:.7}),t=new N(i,e);return t.castShadow=!0,t}function Kg(){let i=new Re;i.name="FluffyCloud";let e=new rn({color:16777215,roughness:.85,metalness:.05,flatShading:!0});return[{r:1.8,x:0,y:0,z:0},{r:1.3,x:-1.6,y:-.2,z:.3},{r:1.4,x:1.5,y:-.1,z:-.2},{r:1.1,x:.4,y:.8,z:.2},{r:.9,x:-.8,y:.7,z:-.3}].forEach(n=>{let s=new Qe(n.r,8,7),r=new N(s,e);r.position.set(n.x,n.y,n.z),i.add(r)}),i}function Jg(){let i=new Re;i.name="CobblestonePaths";let{piece:e,build:t}=xi(),n=["#d7ccc8","#bcaaa4","#c7b299"],s=new Fe(1,1.1,1,7),r=[];for(let o=-7.4;o<=9.2;o+=.9)r.push([o,-8.6]);for(let o=-7.7;o<=3;o+=.9)r.push([-7.4,o]);for(let o=-4.2;o<=12.6;o+=.9)r.push([-13.4,o]);for(let o=-12.5;o<=11.6;o+=.9)r.push([o,3]);for(let o=-12.5;o<=11.2;o+=.9)r.push([o,12.6]);r.push([11.2,13.25],[11.2,13.75]);for(let o=9.2;o<=12;o+=.9)r.push([o,-5.4]);return r.forEach(([o,a],l)=>{let c=.34+l%3*.06,h=.28+(l+1)%3*.06,u=(l*37%7-3)*.02,d=(l*53%7-3)*.02;e(s,n[l%n.length],o+u,.03,a+d,c,.05,h,l*.7)}),i.add(t()),s.dispose(),i}function jg(i="daisy"){let e=new Re;e.name=`FlowerPatch_${i}`;let t=q("#4caf50",{roughness:.8}),n=q("#fbc02d",{roughness:.5}),s=i==="poppy"?q("#e53935",{roughness:.6}):q("#ffffff",{roughness:.5});return[[-.3,-.2],[.2,-.25],[-.1,.2],[.35,.15],[-.35,.3]].forEach(([o,a],l)=>{let c=new Re;c.position.set(o,0,a);let h=new Fe(.015,.02,.22+l%3*.05,5),u=new N(h,t);u.position.y=.11,c.add(u);let d=new es(.08,6);d.rotateX(-Math.PI/2);let f=new N(d,s);f.position.y=u.position.y*2,c.add(f);let p=new Qe(.035,6,6),y=new N(p,n);y.position.y=f.position.y+.01,c.add(y),e.add(c)}),e}function Ad(i=3){let e=new Re;e.name="FarmFence";let t=q("#fdfbf7",{roughness:.7}),n=1.2,s=Math.max(2,Math.round(i/n));for(let r=0;r<s;r++){let o=new ke(.12,.7,.12),a=new N(o,t);if(a.position.set(r*n,.35,0),a.castShadow=!0,e.add(a),r<s-1){let l=new ke(n,.08,.04),c=new N(l,t);c.position.set(r*n+n/2,.52,0);let h=c.clone();h.position.y=.26,e.add(c,h)}}return e}function Qg(i="#ffeaa7"){let e=new Re;e.name="Butterfly";let t=new br(.02,.1,4,6),n=q("#2d3436"),s=new N(t,n);s.rotation.x=Math.PI/2,e.add(s);let r=new rn({color:new Ve(i),roughness:.4,side:En}),o=new es(.12,5);o.scale(1.2,.8,1);let a=new N(o,r);a.position.set(-.1,.02,0),e.add(a);let l=new N(o,r);return l.position.set(.1,.02,0),e.add(l),e.userData={leftWing:a,rightWing:l,time:Math.random()*10,basePos:new P,update(c){this.time+=c;let h=Math.sin(this.time*22)*.9;a.rotation.y=h,l.rotation.y=-h,e.position.x=this.basePos.x+Math.sin(this.time*.8)*1.6,e.position.z=this.basePos.z+Math.cos(this.time*.7)*1.4,e.position.y=this.basePos.y+.8+Math.sin(this.time*2.5)*.25,e.rotation.y=Math.atan2(Math.cos(this.time*.8),-Math.sin(this.time*.7))}},e}function e0(){let i=new Fo(.14,0);i.scale(.7,1.4,.7);let e=new Ht({color:16771584});return new N(i,e)}function t0(){let i=new Re;i.name="RiverBoat";let e=(v,T)=>{let E=new Er;return E.moveTo(-v+.55,-T*.84),E.lineTo(v*.28,-T),E.quadraticCurveTo(v*.78,-T*.72,v,0),E.quadraticCurveTo(v*.78,T*.72,v*.28,T),E.lineTo(-v+.55,T*.84),E.quadraticCurveTo(-v,T*.55,-v,0),E.quadraticCurveTo(-v,-T*.55,-v+.55,-T*.84),E},t=new As(e(2.9,1.175),{depth:.78,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:2});t.rotateX(-Math.PI/2);let n=new N(t,q("#8d4e2a",{roughness:.82}));n.position.y=.06,n.castShadow=!0,n.receiveShadow=!0;let s=new As(e(2.96,1.22),{depth:.16,bevelEnabled:!1});s.rotateX(-Math.PI/2);let r=new N(s,q("#e74c3c",{roughness:.55}));r.position.y=.76;let o=new As(e(2.68,1.04),{depth:.1,bevelEnabled:!1});o.rotateX(-Math.PI/2);let a=new N(o,q("#d9a86c",{roughness:.88}));a.position.y=.88,a.receiveShadow=!0;let l=new N(new ke(1.75,1.32,1.56),q("#f8fafc",{roughness:.68}));l.position.set(-1.25,1.62,0),l.castShadow=!0;let c=new N(new ke(1.95,.16,1.74),q("#2c3e50",{roughness:.6}));c.position.set(-1.25,2.34,0);let h=new N(new ke(.08,.45,1.15),q("#74b9ff",{roughness:.2}));h.position.set(-.36,1.82,0);let u=new N(new Fe(.22,.27,.92,12),q("#e74c3c",{roughness:.5}));u.position.set(-1.42,2.86,0),u.castShadow=!0;let d=new N(new Fe(.24,.24,.18,12),q("#1f2937"));d.position.set(-1.42,3.34,0);let f=new Et;f.position.set(-1.42,3.45,0);let p=["#c68b45","#d99b4e","#b57b38","#cf9348"];for(let v=0;v<4;v++){let T=new N(new ke(.68,.58,.68),q(p[v],{roughness:.85}));T.position.set(.25+Math.floor(v/2)*.88,1.26,v%2===0?-.44:.44),T.castShadow=!0,i.add(T)}let y=new On(.19,.06,6,12),m=q("#ef4444",{roughness:.45});for(let v of[-.82,.82]){let T=new N(y,m);T.position.set(-1.2,1.45,v),i.add(T)}let g=new N(new Fe(.038,.038,1.15,6),q("#f1c40f"));g.position.set(2.35,1.52,0);let _=new N(new ke(.62,.36,.05),q("#ec4899",{roughness:.4}));_.position.set(2.04,1.9,0);let S=new N(new ke(6,3.2,2.6),new Ht({visible:!1}));return S.position.y=1.4,i.add(n,r,a,l,c,h,u,d,f,g,_,S),i.userData.chimneyOutlet=f,i}function n0(i="apple",e={state:"empty"}){let t=new Re;t.name="OrchardSlot";let n=new N(new Fe(.85,.92,.14,14),q(e.state==="empty"?"#6d4c30":"#523821",{roughness:.95}));n.position.y=.07,n.receiveShadow=!0,t.add(n);let s=new N(new Fe(.95,.95,2.5,8),new Ht({visible:!1}));if(s.position.y=1.25,t.add(s),e.state==="empty"){let y=new N(new Rs(.45,.6,16),q("#9ccc65"));return y.rotation.x=-Math.PI/2,y.position.y=.16,t.add(y),t}let r={apple:{fruit:"#e53935",leaf:"#43a047"},cherry:{fruit:"#d81b60",leaf:"#2e7d32"},blackberry:{fruit:"#7e57c2",leaf:"#1b5e20"}}[i]||{fruit:"#e53935",leaf:"#43a047"},o=e.state==="growing"?.55+(e.progress||0)*.45:1,l=e.state==="withered"||e.state==="spent"?e.state==="spent"?"#8d6e63":"#d4a338":r.leaf,c=new Re;c.scale.setScalar(o);let h=new N(new Fe(.18,.25,1.35,8),q("#6d4c3d",{roughness:.9}));h.position.y=.72,h.castShadow=!0,c.add(h);let u=q(l,{roughness:.8}),d=new N(new Li(.85,1),u);d.position.y=1.85,d.castShadow=!0;let f=new N(new Li(.62,1),u);f.position.set(.38,2.15,.25);let p=new N(new Li(.58,1),u);if(p.position.set(-.36,2.05,-.22),c.add(d,f,p),e.state==="ready"){let y=q(r.fruit,{roughness:.35,emissive:r.fruit}),m=[[.52,1.78,.55],[-.48,1.92,.52],[.08,2.38,.45],[.55,2.05,-.35],[-.52,1.72,-.45],[.18,1.68,.65]];for(let[g,_,S]of m){let v=new N(new Qe(.14,8,8),y);v.position.set(g,_,S),c.add(v)}}return t.add(c),t}function i0(){let i=new Re;i.name="NewspaperMailbox";let e=new N(new ke(.16,1.15,.16),q("#7f5539",{roughness:.9}));e.position.y=.58,e.castShadow=!0;let t=new N(new ke(.6,.42,.85),q("#d62828",{roughness:.55}));t.position.y=1.25,t.castShadow=!0;let n=new N(new Fe(.3,.3,.85,10,1,!1,0,Math.PI),q("#d62828",{roughness:.55}));n.rotation.z=Math.PI/2,n.rotation.y=Math.PI/2,n.position.y=1.46;let s=new N(new Fe(.1,.1,.35,8),q("#fef3c7",{roughness:.8}));s.rotation.x=Math.PI/2,s.position.set(0,1.25,.46);let r=new N(new ke(.05,.38,.18),q("#facc15",{emissive:"#facc15"}));return r.position.set(.34,1.55,.1),i.add(e,t,n,s,r),i}function s0(){let i=new Re;i.name="WheelOfFortuneStand";let e=new N(new ke(1.4,.25,.9),q("#6d4c3d",{roughness:.85}));e.position.y=.125;let t=new N(new ke(.14,1.9,.14),q("#8d5b3a"));t.position.set(-.48,1,0);let n=t.clone();n.position.x=.48;let s=new Re;s.position.set(0,1.85,.12);let r=["#ef4444","#f59e0b","#10b981","#38bdf8","#a855f7","#ec4899"];for(let l=0;l<6;l++){let c=new N(new Fe(.88,.88,.14,8,1,!1,l*Math.PI/3,Math.PI/3),q(r[l],{roughness:.45}));c.rotation.x=Math.PI/2,s.add(c)}let o=new N(new Fe(.22,.22,.22,12),q("#fde047",{roughness:.3}));o.rotation.x=Math.PI/2,s.add(o);let a=new N(new zt(.14,.32,4),q("#fde047",{emissive:"#f59e0b"}));return a.rotation.x=Math.PI,a.position.set(0,2.86,.18),i.add(e,t,n,s,a),i.userData={wheel:s,update(l){s.rotation.z+=l*.55}},i}function r0(){let i=new Re;i.name="MysteryToolbox";let e=new N(new ke(.75,.48,.5),q("#e11d48",{roughness:.45}));e.position.y=.26,e.castShadow=!0;let t=new N(new ke(.8,.14,.54),q("#be123c",{roughness:.45}));t.position.y=.54;let n=new N(new ke(.18,.14,.08),q("#fde047",{emissive:"#f59e0b",roughness:.25}));n.position.set(0,.48,.27);let s=new N(new ke(.32,.08,.08),q("#fde047"));return s.position.y=.65,i.add(e,t,n,s),i}function o0(){let i=new Re;i.name="PamukCat";let e=q("#fef3c7",{roughness:.75}),t=q("#f59e0b",{roughness:.75}),n=q("#f472b6",{roughness:.7}),s=new N(new br(.2,.32,6,8),e);s.position.y=.32,s.castShadow=!0;let r=new N(new Qe(.22,12,10),e);r.position.set(0,.64,.08),r.castShadow=!0;let o=new N(new zt(.08,.16,4),t);o.position.set(-.12,.85,.08);let a=o.clone();a.position.x=.12;let l=new N(new Qe(.05,6,6),n);l.position.set(0,.61,.29);let c=new N(new On(.15,.03,6,12),q("#ec4899"));c.rotation.x=Math.PI/2,c.position.set(0,.49,.05);let h=new N(new Fe(.04,.05,.42,6),t);h.position.set(0,.38,-.26),h.rotation.x=-.55,i.add(s,r,o,a,l,c,h);let u=0;return i.userData={update(d){u+=d,h.rotation.z=Math.sin(u*3.5)*.32,r.rotation.y=Math.sin(u*1.4)*.2}},i}var $r=null;function Rd(){if(!$r){let i=window.AudioContext||window.webkitAudioContext;i&&($r=new i)}return $r&&$r.state==="suspended"&&$r.resume().catch(()=>{}),$r}function en(...i){let e=Rd();if(e)try{let[t=1,n=.05,s=220,r=0,o=0,a=.1,l=0,c=1,h=0,u=0,d=0,f=0,p=0,y=0,m=0,g=0,_=0,S=1,v=0,T=0]=i,E=e.sampleRate,x=h*500*Math.PI/E/E,M=u*2e5*Math.PI/E**3,L=x,A=s*(1+n*(Math.random()*2-1))*2*Math.PI/E,C=r*E|0,k=v*E|0,O=o*E|0,I=a*E|0,F=_*E|0,W=C+k+O+I+F,H=e.createBuffer(1,Math.max(1,W),E),te=H.getChannelData(0),z=0,Z=0,Q=0;for(let Pe=0;Pe<W;Pe++){if(Pe<F){te[Pe]=0;continue}let $=Pe-F,he=1;$<C?he=$/C:$<C+k?he=1-(1-S)*(($-C)/k):$<C+k+O?he=S:he=S*(1-($-C-k-O)/I),d&&++Q>f*E&&(A+=d*2*Math.PI/E,Q=0),L+=M,A+=L,z+=A;let Te=l===0?Math.sin(z):l===1?z%(2*Math.PI)<Math.PI?1:-1:l===2?1-2*Math.abs(z/(2*Math.PI)%1-.5):Math.random()*2-1;y&&(Te=Te*(1-y)+(Math.random()*2-1)*y);let ze=ae.enabled?Math.max(0,Math.min(1,ae.sfxVolume)):0;te[Pe]=Te*he*t*.4*ze}let Ce=e.createBufferSource();Ce.buffer=H,Ce.connect(e.destination),Ce.start()}catch{}}var a0={};function va(i,e=.7){try{let t=a0[i];t||(t=new Audio(`sfx/${i}.mp3`),a0[i]=t);let n=e*(ae.enabled?ae.sfxVolume:0);t.volume=Math.max(0,Math.min(1,n)),t.currentTime=0,t.play().catch(()=>{})}catch{}}var ae={enabled:!0,musicEnabled:!0,sfxVolume:.8,musicVolume:.5,bgmNode:null,_voiceCache:{},_activeVoice:null,_lastVoiceAt:0,_welcomed:!1,_unlocked:!1,syncSettings(i={}){typeof i.sfx=="number"?(this.sfxVolume=Math.max(0,Math.min(1,i.sfx)),this.enabled=this.sfxVolume>0):typeof i.sfx=="boolean"&&(this.enabled=i.sfx,this.enabled&&this.sfxVolume<=0&&(this.sfxVolume=.8)),typeof i.music=="number"?(this.musicVolume=Math.max(0,Math.min(1,i.music)),this.musicEnabled=this.musicVolume>0):typeof i.music=="boolean"&&(this.musicEnabled=i.music,this.musicEnabled&&this.musicVolume<=0&&(this.musicVolume=.5)),this.musicEnabled&&this.musicVolume>0&&this._unlocked?this.startBgm():(!this.musicEnabled||this.musicVolume<=0)&&this.stopBgm()},playVoice(i,e=.85){if(!this.enabled||this.sfxVolume<=0)return;let t=Date.now();if(!(t-this._lastVoiceAt<5e3)){this._lastVoiceAt=t;try{this._activeVoice&&(this._activeVoice.pause(),this._activeVoice.currentTime=0);let n=this._voiceCache[i];n||(n=new Audio(`sfx/${i}.wav`),this._voiceCache[i]=n),n.volume=Math.max(0,Math.min(1,e*this.sfxVolume)),n.currentTime=0,this._activeVoice=n,n.play().catch(()=>{})}catch{}}},unlock(){this._unlocked=!0,Rd(),this.musicEnabled&&this.musicVolume>0&&this.startBgm(),this._welcomed||(this._welcomed=!0,setTimeout(()=>this.playVoice("voice_ezgi_welcome",.85),600))},vibrate(i=15){try{typeof navigator<"u"&&navigator.vibrate&&navigator.userActivation?.hasBeenActive&&navigator.vibrate(i)}catch{}},click(){this.enabled&&(this.vibrate(10),en(.4,.02,480,.01,.03,.06,0,1.2,8,0))},plant(i=0){if(!this.enabled)return;this.vibrate(12);let e=Math.pow(2,Math.min(12,Math.max(0,i))/12);en(.5,.04,320*e,.02,.04,.09,0,1.5,5,-2,0,0,0,.1)},playPlant(i=0){this.plant(i)},harvest(i=0){if(!this.enabled)return;this.vibrate(18);let e=Math.pow(2,Math.min(12,Math.max(0,i))/12);en(.6,.02,520*e,.01,.08,.15,0,2,4,-5,120*e,.04),Math.random()<.14&&this.playVoice("voice_ezgi_harvest",.78)},playHarvest(i=0){this.harvest(i)},collectAnimal(){this.enabled&&(this.vibrate(16),en(.55,.02,660,.01,.06,.14,0,1.8,6,0,240,.03))},coin(){this.enabled&&(this.vibrate([15,30,20]),en(.5,.01,950,.01,.05,.12,0,2,2,0,300,.03))},gofrikBark(){this.enabled&&(this.vibrate([20,40,20]),en(.6,.08,540,.01,.08,.14,1,1.5,-8,2,80,.02,0,.15),setTimeout(()=>{en(.5,.08,620,.01,.06,.12,1,1.5,-9,2,60,.02,0,.12)},110),Math.random()<.35&&setTimeout(()=>this.playVoice("voice_ezgi_gofrik",.82),350))},fetchPlay(){this.enabled&&(this.vibrate(25),en(.5,.02,440,.02,.1,.18,0,1.5,12,-4))},visitorChime(){this.enabled&&(en(.45,.01,659.25,.01,.08,.25,0,1.5,0,0),setTimeout(()=>{en(.45,.01,880,.01,.12,.35,0,1.5,0,0)},120))},truckHonk(){this.enabled&&(en(.5,.05,220,.02,.18,.22,1,1.2,0,0,-40,.08),setTimeout(()=>this.playVoice("voice_ezgi_order",.85),320))},splash(){this.enabled&&en(.6,.15,280,.02,.09,.25,3,1.8,-4,0,0,0,0,.4)},fanfare(){if(!this.enabled)return;[523.25,659.25,783.99,1046.5].forEach((e,t)=>{setTimeout(()=>{en(.6,.01,e,.02,.12,.35,0,1.5,0,0)},t*100)}),setTimeout(()=>this.playVoice("voice_ezgi_levelup",.88),480)},levelUp(){if(!this.enabled)return;this.vibrate([25,40,30,50]),[523.25,659.25,783.99,1046.5,1318.51].forEach((e,t)=>{setTimeout(()=>{en(.62,.01,e,.02,.12,.32,0,1.5,0,0)},t*85)}),setTimeout(()=>this.playVoice("voice_ezgi_levelup",.88),460)},missionComplete(){if(!this.enabled)return;this.vibrate([20,30,25]),[587.33,739.99,880,1174.66].forEach((e,t)=>{setTimeout(()=>{en(.54,.01,e,.015,.1,.28,0,1.6,0,0)},t*90)})},boatHorn(){this.enabled&&(this.vibrate([25,40,25]),en(.55,.03,145,.05,.25,.3,1,1.4,-2,0),setTimeout(()=>en(.45,.03,195,.04,.2,.28,1,1.3,0,0),180))},wheelTick(){this.enabled&&en(.32,.03,760,.005,.015,.035,2,1.2,6,0)},mysteryPop(){this.enabled&&(this.vibrate([15,30,35]),en(.55,.02,587.33,.01,.06,.16,0,1.6,8,0,220,.04))},animal(i){if(this.enabled)switch(i){case"chicken":va("hen",.65);break;case"cow":va("cow",.7);break;case"sheep":va("sheep",.65);break;case"pig":va("pig",.6);break;case"cat":va("cat",.6);break;default:break}},startBgm(){if(!this.musicEnabled||this.musicVolume<=0||this.bgmTimer)return;let i=Rd();if(!i)return;let e=[{f:261.63,d:.4},{f:329.63,d:.4},{f:392,d:.6},{f:523.25,d:.6},{f:440,d:.4},{f:392,d:.8},{f:329.63,d:.4},{f:349.23,d:.4},{f:392,d:.6},{f:329.63,d:.6},{f:293.66,d:.4},{f:261.63,d:.8}],t=0,n=()=>{if(!this.musicEnabled||this.musicVolume<=0){this.bgmTimer=null;return}let s=e[t];t=(t+1)%e.length;try{let r=i.createOscillator(),o=i.createGain();r.type="triangle",r.frequency.setValueAtTime(s.f,i.currentTime);let a=Math.max(.002,.09*this.musicVolume);o.gain.setValueAtTime(.001,i.currentTime),o.gain.linearRampToValueAtTime(a,i.currentTime+.03),o.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+s.d*1.8),r.connect(o),o.connect(i.destination),r.start(),r.stop(i.currentTime+s.d*1.8)}catch{}this.bgmTimer=setTimeout(n,s.d*1e3)};n()},stopBgm(){this.bgmTimer&&(clearTimeout(this.bgmTimer),this.bgmTimer=null)},toggleMusic(){return this.musicEnabled=!this.musicEnabled,this.musicEnabled?(this.musicVolume<=0&&(this.musicVolume=.5),this.startBgm()):this.stopBgm(),typeof window<"u"&&window.farmGame?.state?.settings&&(window.farmGame.state.settings.music=this.musicEnabled?this.musicVolume:0,window.farmGame.saveState?.()),this.musicEnabled},toggleSfx(){return this.enabled=!this.enabled,this.enabled&&this.sfxVolume<=0&&(this.sfxVolume=.8),typeof window<"u"&&window.farmGame?.state?.settings&&(window.farmGame.state.settings.sfx=this.enabled?this.sfxVolume:0,window.farmGame.saveState?.()),this.enabled}};function Ct(i=16){return`<svg class="inline-svg coin-svg" width="${i}" height="${i}" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" fill="#f59e0b" stroke="#b45309" stroke-width="1.8"/>
    <circle cx="12" cy="12" r="7.5" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.2"/>
    <path d="M12 7.2v9.6M9.6 9.6c0-1.1 1.1-1.9 2.4-1.9s2.4.7 2.4 1.8c0 1.2-1.1 1.7-2.4 2-1.3.3-2.4.8-2.4 2s1.1 1.9 2.4 1.9 2.4-.8 2.4-1.9" fill="none" stroke="#92400e" stroke-width="1.7" stroke-linecap="round"/>
  </svg>`}function Kc(i=18){return`<svg class="inline-svg berry-svg" width="${i}" height="${i}" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3c2 0 4 1.4 4.5 3.2-1.9.3-3.6-.3-4.5-1.6-.9 1.3-2.6 1.9-4.5 1.6C8 4.4 10 3 12 3z" fill="#2e7d32"/>
    <circle cx="9.2" cy="10.2" r="3" fill="#4c1d95"/>
    <circle cx="14.8" cy="10.2" r="3" fill="#5b21b6"/>
    <circle cx="12" cy="12.5" r="3.2" fill="#6d28d9"/>
    <circle cx="9.5" cy="15.5" r="2.9" fill="#4c1d95"/>
    <circle cx="14.5" cy="15.5" r="2.9" fill="#5b21b6"/>
    <circle cx="12" cy="18.2" r="2.8" fill="#3b0764"/>
    <circle cx="11" cy="11.5" r="0.9" fill="#ddd6fe" opacity="0.7"/>
  </svg>`}function l0(i,e=14){if(typeof i!="string")return String(i??"");let t=i;return t.includes("\u{1FAD0}")&&(t=t.replaceAll("\u{1FAD0}",`<span class="svg-icon-wrap">${Kc(e)}</span>`)),t.includes("\u{1FA99}")&&(t=t.replaceAll("\u{1FA99}",`<span class="svg-icon-wrap">${Ct(e)}</span>`)),t}function Lt(i,e=18){if(!i)return"\u{1F4E6}";if(typeof i=="string"){let n=He[i];return n?i==="blackberry"||n.icon==="\u{1FAD0}"?`<span class="svg-icon-wrap">${Kc(e)}</span>`:n.icon==="\u{1FA99}"?`<span class="svg-icon-wrap">${Ct(e)}</span>`:n.icon:i==="\u{1FA99}"?`<span class="svg-icon-wrap">${Ct(e)}</span>`:i==="\u{1FAD0}"?`<span class="svg-icon-wrap">${Kc(e)}</span>`:l0(i,e)}let t=i.icon||"";return i.product==="blackberry"||t==="\u{1FAD0}"?`<span class="svg-icon-wrap">${Kc(e)}</span>`:t==="\u{1FA99}"?`<span class="svg-icon-wrap">${Ct(e)}</span>`:t||"\u{1F4E6}"}var Jc=class{constructor(e){this.game=e,this.container=document.getElementById("ui-root"),this.activeModal=null,this.seedWheelTarget=null,this.levelUpQueue=[],this.isShowingLevelUp=!1,this.init()}init(){this.renderHUD(),this.bindGlobalEvents()}renderHUD(){let e=this.game.state,t=Date.now(),n=pa(e),s=e.xp,r=Math.floor(15*Math.pow(e.level,1.7)),o=Math.min(100,Math.round(s/r*100)),a=Gs(e,t),l=qn.length,c=a.completed.length,h=Math.round(c/l*100),u=ga(e,t),d=this._countReadyPlots(e,t);this.container.innerHTML=`
      <!-- Bant 1: \xDCst Bar -->
      <header class="hud-top">
        <div class="hud-top-row1">
          <button id="btn-avatar" class="avatar-card" title="Ezgi'nin G\xF6r\xFCn\xFC\u015F\xFC">
            <div class="avatar-circle">
              <span class="avatar-emoji">\u{1F469}\u200D\u{1F33E}</span>
              <span class="lvl-badge">${e.level}</span>
            </div>
            <div class="xp-container">
              <div class="xp-name">Ezgi</div>
              <div class="xp-bar-bg">
                <div class="xp-bar-fill" style="width: ${o}%"></div>
              </div>
            </div>
          </button>

          <div class="hud-top-actions">
            <button id="btn-daily-gift" class="daily-gift-pill ${u?"pulse":"hidden"}" title="G\xFCnl\xFCk Hediye">
              <span>\u{1F381}</span><span class="daily-gift-txt">G\xFCnl\xFCk</span>
            </button>
            <button id="btn-bday" class="bday-pill ${e.birthdayClaimed?"claimed":"pulse"}">
              <span class="bday-icon">\u{1F382}</span>
              <span class="bday-text">27 Kas\u0131m</span>
            </button>
            <button id="btn-settings" class="icon-btn" title="Ayarlar" aria-label="Ayarlar">\u2699\uFE0F</button>
          </div>
        </div>

        <div class="hud-top-row2">
          <div class="currency-chip coin-chip" title="Alt\u0131n">
            <span class="curr-icon">${Ct(16)}</span>
            <span id="hud-coins" class="curr-val">${e.coins.toLocaleString("tr-TR")}</span>
          </div>

          <div class="currency-chip gem-chip" title="M\xFCcevher">
            <span class="curr-icon">\u{1F48E}</span>
            <span id="hud-gems" class="curr-val">${(e.gems||0).toLocaleString("tr-TR")}</span>
          </div>

          <button id="btn-storage" class="storage-chip ${n>=e.cap?"storage-full":""}" title="\xC7iftlik Ambar\u0131">
            <span class="curr-icon">\u{1F33E}</span>
            <span class="curr-val">${n}/${e.cap}</span>
          </button>
        </div>
      </header>

      <!-- Bant 2: Orta Sahne (H\u0131zl\u0131 Ray, Kamera Kontrolleri, \xDCst Bildirimler) -->
      <div class="hud-stage">
        <nav class="hayday-rail" aria-label="\xC7iftlik k\u0131sayollar\u0131">
          <button id="btn-rail-boat" class="rail-btn" title="Nehir Teknesi">
            <span class="rail-ico">\u26F5</span>
            <span class="rail-lbl">Tekne</span>
            <span id="dot-boat" class="rail-dot hidden"></span>
          </button>
          <button id="btn-rail-paper" class="rail-btn" title="\xC7iftlik Postas\u0131 Gazetesi">
            <span class="rail-ico">\u{1F4F0}</span>
            <span class="rail-lbl">Posta</span>
          </button>
          <button id="btn-rail-wheel" class="rail-btn" title="\u015Eans \xC7ark\u0131">
            <span class="rail-ico">\u{1F3A1}</span>
            <span class="rail-lbl">\xC7ark</span>
            <span id="dot-wheel" class="rail-dot hidden"></span>
          </button>
          <button id="btn-rail-orchard" class="rail-btn" title="Meyve Bah\xE7esi">
            <span class="rail-ico">\u{1F34E}</span>
            <span class="rail-lbl">Bah\xE7e</span>
            <span id="dot-orchard" class="rail-dot hidden"></span>
          </button>
        </nav>

        <div class="hud-cam-controls">
          <button id="btn-cam-rot-left" class="cam-btn" title="Sola 45\xB0 D\xF6nd\xFCr">\u27F2</button>
          <button id="btn-cam-center" class="cam-btn" title="\xC7iftli\u011Fi Ortala">\u{1F3AF}</button>
          <button id="btn-cam-rot-right" class="cam-btn" title="Sa\u011Fa 45\xB0 D\xF6nd\xFCr">\u27F3</button>
        </div>

        <div id="toast-container" class="toast-container"></div>
      </div>

      <!-- Bant 3: Alt Y\u0131\u011F\u0131n (Ekim Arac\u0131, G\xF6revler, Alt Bar) -->
      <div class="hud-footer-stack">
        <div class="footer-widgets-row">
          <button id="btn-daily-missions" class="mission-widget" aria-label="G\xFCnl\xFCk \xE7iftlik hedeflerini a\xE7">
            <span class="mission-widget-badge">\u{1F3C6}</span>
            <span class="mission-widget-copy">
              <span class="mission-widget-kicker">BUG\xDCN \xC7\u0130FTL\u0130KTE</span>
              <span class="mission-widget-title"><strong id="mission-count">${c}/${l}</strong> hedef tamamland\u0131</span>
              <span class="mission-widget-track"><span id="mission-progress" style="width:${h}%"></span></span>
            </span>
            <span class="mission-widget-arrow">\u203A</span>
          </button>

          <button id="btn-harvest-all-crops" class="harvest-all-pill ${d>0?"":"hidden"}" title="Haz\u0131r ekinleri toplu hasat et">
            <span>\u{1F33E}</span>
            <span id="harvest-all-label">Hepsini Topla (${d})</span>
          </button>
        </div>

        <footer class="hud-bottom">
          <div class="hud-bottom-left">
            <button id="btn-pet-gofrik" class="bottom-action-btn gofrik-btn">
              <span class="btn-icon">\u{1F436}</span>
              <span class="btn-label">Gofrik'i Sev</span>
            </button>
          </div>

          <div class="hud-bottom-right">
            <button id="btn-construction" class="bottom-action-btn">
              <span class="btn-icon">\u{1F3D7}\uFE0F</span>
              <span class="btn-label">\u0130n\u015Faat</span>
            </button>
            <button id="btn-decor-shop" class="bottom-action-btn">
              <span class="btn-icon">\u{1F338}</span>
              <span class="btn-label">Dekor</span>
            </button>
            <button id="btn-orders-quick" class="bottom-action-btn">
              <span class="btn-icon">\u{1F4CB}</span>
              <span class="btn-label">Sipari\u015Fler</span>
            </button>
          </div>
        </footer>
      </div>

      <!-- Tohum Se\xE7im Halkas\u0131 / Paneli -->
      <div id="seed-wheel" class="seed-wheel hidden"></div>

      <!-- Genel Modal Penceresi -->
      <div id="modal-backdrop" class="modal-backdrop hidden">
        <div id="modal-dialog" class="modal-dialog"></div>
      </div>

      <!-- Y\xFCzen \xD6d\xFCl Efekt Katman\u0131 -->
      <div id="floating-fx-layer" class="floating-fx-layer" aria-hidden="true"></div>
    `,this.bindHUDEvents(),this.updateHUD()}_countReadyPlots(e,t){if(!Array.isArray(e.plots))return 0;let n=0;for(let s=0;s<e.plots.length;s++)Ln(e,s,t).state==="ready"&&n++;return n}updateHUD(){let e=this.game.state,t=Date.now(),n=pa(e),s=document.getElementById("hud-coins"),r=document.getElementById("hud-gems"),o=document.getElementById("btn-storage"),a=document.querySelector("#btn-storage .curr-val"),l=document.querySelector(".lvl-badge"),c=document.querySelector(".xp-bar-fill"),h=document.getElementById("btn-bday"),u=document.getElementById("btn-daily-gift"),d=document.getElementById("btn-harvest-all-crops"),f=document.getElementById("harvest-all-label"),p=Gs(e,t),y=qn.length,m=p.completed.length,g=document.getElementById("mission-count"),_=document.getElementById("mission-progress");s&&(s.textContent=e.coins.toLocaleString("tr-TR")),r&&(r.textContent=(e.gems||0).toLocaleString("tr-TR")),a&&(a.textContent=`${n}/${e.cap}`),o&&o.classList.toggle("storage-full",n>=e.cap),l&&(l.textContent=e.level),g&&(g.textContent=`${m}/${y}`),_&&(_.style.width=`${Math.round(m/y*100)}%`);let S=Math.floor(15*Math.pow(e.level,1.7));if(c&&(c.style.width=`${Math.min(100,Math.round(e.xp/S*100))}%`),h&&(h.classList.toggle("pulse",!e.birthdayClaimed),h.classList.toggle("claimed",!!e.birthdayClaimed)),u){let M=ga(e,t);u.classList.toggle("hidden",!M),u.classList.toggle("pulse",M)}let v=this._countReadyPlots(e,t);d&&f&&(d.classList.toggle("hidden",v===0),f.textContent=`Hepsini Topla (${v})`);let T=document.getElementById("dot-boat");if(T){let M=wn(e,t),L=e.level>=an&&M.status==="docked"&&M.crates.some(A=>!A.filled&&Vt(e,A.k)>=A.q);T.classList.toggle("hidden",!L)}let E=document.getElementById("dot-wheel");E&&E.classList.toggle("hidden",!Wr(e,t));let x=document.getElementById("dot-orchard");if(x){let M=on.some((L,A)=>{let C=zi(e,A,t).state;return C==="ready"||C==="withered"});x.classList.toggle("hidden",!M)}}bindHUDEvents(){document.getElementById("btn-avatar")?.addEventListener("click",()=>{ae.click(),this.openCharacterCustomizer()}),document.getElementById("btn-daily-gift")?.addEventListener("click",()=>{ae.click(),this.openDailyRewardModal()}),document.getElementById("btn-bday")?.addEventListener("click",()=>{ae.click(),this.openBirthdayModal()}),document.getElementById("btn-storage")?.addEventListener("click",()=>{ae.click(),this.openStorageModal()}),document.getElementById("btn-settings")?.addEventListener("click",()=>{ae.click(),this.openSettingsModal()}),document.getElementById("btn-cam-rot-left")?.addEventListener("click",()=>{ae.click(),this.game.rotateCamera(-Math.PI/4)}),document.getElementById("btn-cam-rot-right")?.addEventListener("click",()=>{ae.click(),this.game.rotateCamera(Math.PI/4)}),document.getElementById("btn-cam-center")?.addEventListener("click",()=>{ae.click(),this.game.centerCamera()}),document.getElementById("btn-daily-missions")?.addEventListener("click",()=>{ae.click(),this.openDailyMissionsModal()}),document.getElementById("btn-harvest-all-crops")?.addEventListener("click",e=>{let t=this._elementCenter(e.currentTarget);if(typeof this.game.harvestAllReadyPlots=="function"){let n=this.game.harvestAllReadyPlots();n?.ok?this.spawnFloatingReward(t.x,t.y,[{icon:"\u{1F33E}",label:`+${n.count||1} Hasat`,tone:"item"},...n.xp?[{icon:"\u2B50",label:`+${n.xp} XP`,tone:"xp"}]:[]]):n?.err&&this.showToast(n.err,"\u26A0\uFE0F",!0)}else{let n=this.game.state,s=Date.now(),r=0;for(let o=0;o<n.plots.length;o++)Ln(n,o,s).state==="ready"&&(this.game.harvestPlot(o),r++);r>0&&this.spawnFloatingReward(t.x,t.y,[{icon:"\u{1F33E}",label:`+${r} Tarla`,tone:"item"}])}this.updateHUD()}),document.getElementById("btn-pet-gofrik")?.addEventListener("click",()=>{this.game.gofrik?.position&&this.game.focusCameraOn?.(this.game.gofrik.position.x,this.game.gofrik.position.z,.82),this.game.interactWithGofrik()}),document.getElementById("btn-decor-shop")?.addEventListener("click",()=>{ae.click(),this.openDecorModal()}),document.getElementById("btn-construction")?.addEventListener("click",()=>{ae.click(),this.openConstructionModal()}),document.getElementById("btn-orders-quick")?.addEventListener("click",()=>{ae.click(),ee?.board&&this.game.focusCameraOn?.(ee.board.x,ee.board.z,.88),this.openOrderBoardModal()}),document.getElementById("btn-rail-boat")?.addEventListener("click",()=>{ae.click(),ee?.boat&&this.game.focusCameraOn?.(ee.boat.x,ee.boat.z,.88),this.openBoatModal()}),document.getElementById("btn-rail-paper")?.addEventListener("click",()=>{ae.click(),ee?.mailbox&&this.game.focusCameraOn?.(ee.mailbox.x,ee.mailbox.z,.88),this.openNewspaperModal()}),document.getElementById("btn-rail-wheel")?.addEventListener("click",()=>{ae.click(),ee?.wheelStand&&this.game.focusCameraOn?.(ee.wheelStand.x,ee.wheelStand.z,.88),this.openWheelModal()}),document.getElementById("btn-rail-orchard")?.addEventListener("click",()=>{if(ae.click(),on.length){let e=on.reduce((n,s)=>n+s.x,0)/on.length,t=on.reduce((n,s)=>n+s.z,0)/on.length;this.game.focusCameraOn?.(e,t,.88)}this.openOrchardModal(0)}),document.getElementById("modal-backdrop")?.addEventListener("click",e=>{e.target.id==="modal-backdrop"&&this.closeModal()})}bindGlobalEvents(){window.addEventListener("keydown",e=>{e.key==="Escape"&&(this.closeModal(),this.hideSeedWheel())})}_elementCenter(e){if(!e||typeof e.getBoundingClientRect!="function")return{x:window.innerWidth*.5,y:window.innerHeight*.45};let t=e.getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}spawnFloatingReward(e,t,n=[]){let s=document.getElementById("floating-fx-layer");if(!s)return;let r=Array.isArray(n)?n:n?[n]:[];if(!r.length)return;let o=window.innerWidth||390,a=window.innerHeight||844,l=Number.isFinite(e)?e:o*.5,c=Number.isFinite(t)?t:a*.42,h=Math.max(54,Math.min(o-54,l)),u=Math.max(92,Math.min(a-110,c)),d=document.createElement("div");d.className="floating-reward-stack",d.style.left=`${h}px`,d.style.top=`${u}px`,r.forEach((y,m)=>{if(!y)return;let g=document.createElement("div"),_=y.tone||"item";g.className=`floating-reward-pill tone-${_}`,g.style.animationDelay=`${m*75}ms`;let S=y.icon?Lt(y.icon,14):"",v=y.label??y.text??"";g.innerHTML=`${S}<span>${v}</span>`,d.appendChild(g)}),s.appendChild(d);let f=()=>{d.parentNode&&d.remove()},p=d.lastElementChild;p&&p.addEventListener("animationend",f,{once:!0}),setTimeout(f,1300)}showToast(e,t="\u2728",n=!1){let s=document.getElementById("toast-container");if(!s)return;let r=document.createElement("div");r.className=`toast ${n?"toast-error":"toast-success"}`,r.innerHTML=`<span class="toast-icon">${Lt(t,15)}</span><span class="toast-msg">${l0(e,14)}</span>`,s.appendChild(r),setTimeout(()=>{r.classList.add("fade-out"),setTimeout(()=>r.remove(),350)},2400)}queueLevelUpModal(e){let t=Array.isArray(e)?e:e?[e]:[];for(let n of t)!n||!n.level||this.levelUpQueue.some(s=>s.level===n.level)||this.levelUpQueue.push(n);if(!this.isShowingLevelUp&&this.levelUpQueue.length>0){let n=this.levelUpQueue.shift();this.showLevelUpModal(n)}}showLevelUpModal(e){if(!e)return;this.isShowingLevelUp=!0,ae.fanfare();let t=Hm(e.level)||[],n=t.length?t.map(a=>`<div class="levelup-unlock-badge">${Lt(a,16)}</div>`).join(""):'<div class="levelup-unlock-badge">\u{1F31F} Yeni \xE7iftlik deneyimi!</div>',s=["#f59e0b","#ec4899","#10b981","#3b82f6","#8b5cf6","#ef4444"],r=Array.from({length:12},(a,l)=>{let c=6+l*8,h=l%4*.25,u=s[l%s.length];return`<span class="confetti-sparkle" style="left:${c}%;background:${u};animation-delay:${h}s;"></span>`}).join("");this.showModal(`
      <div class="modal-header levelup-header">
        <h2>\u{1F31F} Tebrikler Ezgi! Seviye Atlad\u0131n!</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body levelup-body">
        <div class="levelup-confetti" aria-hidden="true">${r}</div>
        <div class="levelup-crest">
          <span class="levelup-crest-label">SEV\u0130YE</span>
          <span class="levelup-crest-num">${e.level}</span>
        </div>
        <p class="levelup-subtitle">\xC7iftli\u011Fin b\xFCy\xFCyor! Harika gidiyorsun Ezgi \u2728</p>
        <div class="levelup-reward-pill">
          ${Ct(18)} <span>+${e.coins} Alt\u0131n \xD6d\xFCl</span>
        </div>
        <div class="levelup-unlocks-title">Yeni A\xE7\u0131lanlar</div>
        <div class="levelup-unlocks-grid">${n}</div>
        <div class="modal-actions">
          <button id="btn-levelup-continue" class="primary-btn pulse">Harika! Devam Et \u2728</button>
        </div>
      </div>
    `);let o=document.getElementById("modal-dialog");o&&this.game.state.settings?.shake!==!1&&(o.classList.remove("levelup-shake"),o.offsetWidth,o.classList.add("levelup-shake")),document.getElementById("btn-levelup-continue")?.addEventListener("click",()=>{ae.click(),this.closeModal()})}showLevelUpToast(e){e&&this.queueLevelUpModal([e])}announceMissionRewards(e=[]){if(!Array.isArray(e)||!e.length)return;let t=[];e.forEach(n=>{ae.fanfare(),this.showToast(`${n.icon} ${n.title} tamamland\u0131! +${n.coins} ${Ct(14)} \xB7 +${n.xp} XP`,"\u{1F3C6}"),Array.isArray(n.ups)&&n.ups.length&&t.push(...n.ups)}),t.length&&this.queueLevelUpModal(t)}openDailyMissionsModal(){let e=this.game.state,t=Gs(e,Date.now()),n=t.completed.length===qn.length,s=!!t.bonusClaimed,r=qn.map(a=>{let l=t.progress[a.id]||0,c=t.completed.includes(a.id),h=Math.min(100,Math.round(l/a.target*100));return`
        <article class="daily-mission-card ${c?"is-complete":""}">
          <div class="daily-mission-icon">${c?"\u2713":a.icon}</div>
          <div class="daily-mission-main">
            <div class="daily-mission-heading"><strong>${a.title}</strong><span>${l}/${a.target}</span></div>
            <p>${a.description}</p>
            <div class="daily-mission-track"><span style="width:${h}%"></span></div>
            <div class="daily-mission-reward">
              <span class="rew-coin">${Ct(13)} +${a.coins}</span>
              <span>\u2B50 +${a.xp} XP</span>
              <b>${c?"\xD6D\xDCL ALINDI":"TAMAMLA"}</b>
            </div>
          </div>
        </article>
      `}).join(""),o=n?`<div class="modal-actions">
          ${s?'<button class="primary-btn claimed-btn" disabled>\u{1F381} G\xFCn\xFCn Sand\u0131\u011F\u0131 Al\u0131nd\u0131 \u2713</button>':`<button id="btn-claim-mission-bonus" class="primary-btn pulse">\u{1F381} G\xFCn\xFCn Sand\u0131\u011F\u0131 (+2 \u{1F48E}, +50 ${Ct(15)})</button>`}
        </div>`:"";this.showModal(`
      <div class="modal-header daily-missions-header">
        <div><span class="daily-missions-eyebrow">EZG\u0130'N\u0130N \xC7\u0130FTL\u0130\u011E\u0130</span><h2>Bug\xFCn\xFCn hedefleri \u2728</h2></div>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body daily-missions-body">
        <div class="daily-missions-intro"><span>\u{1F33B}</span><p>\xC7iftli\u011Fine biraz zaman ay\u0131r; her hedefin \xF6d\xFCl\xFCn\xFC tamamlay\u0131nca kazan!</p></div>
        <div class="daily-mission-list">${r}</div>
        ${o}
        <div class="daily-missions-footer">${n?"Harika i\u015F \xE7\u0131kard\u0131n, Ezgi! Bug\xFCnl\xFCk t\xFCm hedefler tamamland\u0131. \u{1F49B}":`${qn.length-t.completed.length} hedef daha seni bekliyor.`}</div>
      </div>
    `),document.getElementById("btn-claim-mission-bonus")?.addEventListener("click",a=>{let l=this._elementCenter(a.currentTarget),c;typeof this.game.claimDailyMissionBonus=="function"?c=this.game.claimDailyMissionBonus():!t.bonusClaimed&&n?(t.bonusClaimed=!0,e.gems=(e.gems||0)+2,e.coins+=50,this.game.saveState?.(),c={ok:!0,gems:2,coins:50}):c={ok:!1,err:"\xD6d\xFCl zaten al\u0131nd\u0131"},c?.ok?(ae.fanfare(),this.showToast("G\xFCn\xFCn Sand\u0131\u011F\u0131 a\xE7\u0131ld\u0131! +2 \u{1F48E} ve +50 Alt\u0131n \u{1F389}","\u{1F381}"),this.spawnFloatingReward(l.x,l.y,[{icon:"\u{1F48E}",label:"+2",tone:"gem"},{icon:"\u{1FA99}",label:"+50",tone:"coin"}]),this.updateHUD(),this.openDailyMissionsModal(),c.ups?.length&&this.queueLevelUpModal(c.ups)):this.showToast(c?.err||"Sand\u0131k a\xE7\u0131lamad\u0131","\u26A0\uFE0F",!0)})}openDailyRewardModal(){let e=this.game.state,t=Date.now(),n=ga(e,t),{streak:s,index:r}=vd(e,t),o=zs.map((a,l)=>{let c=n?l===r:l===(Math.max(1,e.daily?.streak||1)-1)%zs.length,h=n?l<r:l<=(Math.max(1,e.daily?.streak||1)-1)%zs.length,u=a.items?Object.entries(a.items).map(([d,f])=>`${Lt(d,14)} ${f}\xD7 ${He[d]?.name||d}`).join(", "):"";return`
        <div class="daily-reward-card ${c?"is-today":h?"is-past":""}">
          <strong>${l+1}. G\xFCn</strong>
          <span>${Ct(14)} +${a.coins}</span>
          ${u?`<small>${u}</small>`:""}
        </div>
      `}).join("");this.showModal(`
      <div class="modal-header">
        <h2>\u{1F381} G\xFCnl\xFCk \xC7iftlik Hediyesi</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body">
        <p class="shop-desc">Her g\xFCn u\u011Fra, art arda gelen hediyeleri topla! Mevcut seri: <strong>${n?s:e.daily?.streak||0} g\xFCn</strong></p>
        <div class="daily-reward-grid">${o}</div>
        <div class="modal-actions">
          ${n?'<button id="btn-claim-daily-reward" class="primary-btn pulse">\u{1F381} Bug\xFCn\xFCn Hediyesini Al!</button>':'<button class="primary-btn claimed-btn" disabled>Bug\xFCn\xFCn Hediyesi Al\u0131nd\u0131 \u2713</button>'}
        </div>
      </div>
    `),document.getElementById("btn-claim-daily-reward")?.addEventListener("click",a=>{let l=this._elementCenter(a.currentTarget),c=typeof this.game.claimDailyReward=="function"?this.game.claimDailyReward():Yc(e,Date.now());if(c?.ok){this.game.saveState?.(),ae.fanfare(),this.showToast(`${c.day}. G\xFCn hediyesi al\u0131nd\u0131! +${c.coins} Alt\u0131n \u{1F389}`,"\u{1F381}");let h=[{icon:"\u{1FA99}",label:`+${c.coins}`,tone:"coin"}];Array.isArray(c.got)&&c.got.forEach(u=>h.push({icon:u.item,label:`+${u.qty}`,tone:"item"})),this.spawnFloatingReward(l.x,l.y,h),this.updateHUD(),this.openDailyRewardModal()}else this.showToast(c?.err||"Bug\xFCn\xFCn hediyesi al\u0131nd\u0131","\u26A0\uFE0F",!0)})}openBirthdayModal(){let t=this.game.state.birthdayClaimed;this.showModal(`
      <div class="modal-header bday-header">
        <h2>\u{1F382} \u0130yi ki Do\u011Fdun Ezgi! \u{1F388}</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body bday-body">
        <div class="bday-splash">
          <div class="bday-cake">\u{1F382}</div>
          <div class="bday-hearts">\u{1F496} \u{1F436} \u{1F33E} \u{1F48E} \u2728</div>
        </div>
        <p class="bday-msg">${Or.message}</p>

        <div class="bday-gift-box">
          <div class="gift-row">
            <span class="gift-icon">${Ct(18)}</span>
            <span class="gift-val">+${Or.giftCoins} Alt\u0131n</span>
          </div>
          <div class="gift-row">
            <span class="gift-icon">\u{1F48E}</span>
            <span class="gift-val">+${Or.giftGems} M\xFCcevher</span>
          </div>
          <div class="gift-row">
            <span class="gift-icon">\u{1F436}</span>
            <span class="gift-val">Gofrik'in Sonsuz Sevgisi & Sadakati</span>
          </div>
        </div>

        <div class="modal-actions">
          ${t?'<button class="primary-btn claimed-btn" disabled>Hediye Al\u0131nd\u0131 \u{1F496}</button>':'<button id="btn-claim-bday" class="primary-btn pulse">Hediyemi Al! \u{1F381}</button>'}
        </div>
      </div>
    `),document.getElementById("btn-claim-bday")?.addEventListener("click",n=>{let s=this._elementCenter(n.currentTarget),r=this.game.claimBirthday();r.ok&&(ae.fanfare(),this.showToast("Do\u011Fum g\xFCn\xFC hediyen ambara eklendi! \u{1F382}\u2728","\u{1F381}"),this.spawnFloatingReward(s.x,s.y,[{icon:"\u{1FA99}",label:`+${Or.giftCoins}`,tone:"coin"},{icon:"\u{1F48E}",label:`+${Or.giftGems}`,tone:"gem"}]),this.updateHUD(),this.openBirthdayModal(),r.ups?.length&&this.queueLevelUpModal(r.ups))})}showSeedWheel(e){let t=this.game.state,n=document.getElementById("seed-wheel");if(!n)return;this.seedWheelTarget=e;let s=`
      <div class="seed-wheel-card">
        <div class="seed-wheel-title">\u{1F33E} Ekin Se\xE7:</div>
        <div class="seed-grid">
    `;ha.forEach(r=>{let o=Bt[r],a=He[r],l=t.level>=o.level,c=t.coins>=o.seed;s+=`
        <button class="seed-item ${l?"":"locked"} ${c?"":"disabled"}" data-crop="${r}">
          <span class="seed-icon">${Lt(r,24)}</span>
          <span class="seed-name">${a.name}</span>
          <div class="seed-meta">
            ${l?`<span>${Ct(11)} ${o.seed}</span> <span>\u23F1\uFE0F${ln(o.time*1e3)}</span>`:`<span>\u{1F512} Lv ${o.level}</span>`}
          </div>
        </button>
      `}),s+=`
        </div>
        <button id="btn-close-seed" class="seed-close-btn">Vazge\xE7 \u2715</button>
      </div>
    `,n.innerHTML=s,n.classList.remove("hidden"),n.querySelectorAll(".seed-item").forEach(r=>{r.addEventListener("click",()=>{let o=r.dataset.crop;if(o){let a=this.game.plantCrop(this.seedWheelTarget,o);a.ok?(ae.plant(),this.showToast(`${He[o].name} ekildi!`,He[o].icon),this.startPlantingMode(o)):this.showToast(a.err||"Ekilemedi","\u26A0\uFE0F",!0)}this.hideSeedWheel()})}),document.getElementById("btn-close-seed")?.addEventListener("click",()=>{this.hideSeedWheel()})}startPlantingMode(e){this.game.activeSeedTool=e;let t=document.getElementById("seed-tool-banner");if(!t){t=document.createElement("div"),t.id="seed-tool-banner",t.className="seed-tool-banner";let s=this.container.querySelector(".hud-footer-stack");s?s.insertBefore(t,s.firstChild):this.container.appendChild(t)}let n=He[e]||{name:e,icon:"\u{1F33E}"};t.innerHTML=`
      <span class="seed-tool-icon">${Lt(n,22)}</span>
      <span class="seed-tool-text">${n.name} Ekiliyor \u2014 Bo\u015F tarlalara dokun/s\xFCr\xFCkle!</span>
      <button id="btn-cancel-seed-tool" class="seed-tool-cancel">Tamamla \u2713</button>
    `,t.classList.remove("hidden"),document.getElementById("btn-cancel-seed-tool")?.addEventListener("click",()=>{this.stopPlantingMode()})}stopPlantingMode(){this.game.activeSeedTool=null;let e=document.getElementById("seed-tool-banner");e&&e.remove()}hideSeedWheel(){let e=document.getElementById("seed-wheel");e&&e.classList.add("hidden"),this.seedWheelTarget=null}showCropProgressModal(e){let t=this.game.state,n=t.plots[e];if(!n||!n.crop)return;let s=Ln(t,e,Date.now()),r=Bt[n.crop],o=He[n.crop],a=Math.round(s.progress*100);this.showModal(`
      <div class="modal-header">
        <h2>${Lt(n.crop,18)} ${o.name} Tarlas\u0131</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body crop-progress-body">
        <div class="crop-status-icon">${Lt(n.crop,44)}</div>
        <div class="crop-status-title">${s.state==="ready"?"Ekin Olgunla\u015Ft\u0131! \u2728":"Ekin B\xFCy\xFCyor..."}</div>

        <div class="crop-progress-bar-bg">
          <div class="crop-progress-bar-fill" style="width: ${a}%"></div>
        </div>
        <div class="crop-timer-text">
          ${s.state==="ready"?"T\u0131rpan ile hasat edilmeye haz\u0131r!":`Kalan S\xFCre: \u23F1\uFE0F ${ln(s.remaining)} (%${a})`}
        </div>

        <div class="modal-actions crop-actions">
          ${s.state==="ready"?`
            <button id="btn-modal-harvest" class="primary-btn pulse">\u{1F33E} Ekini Hasat Et!</button>
          `:`
            <button id="btn-modal-speedup" class="primary-btn ${t.gems>=1?"":"disabled"}">
              \u26A1 1 \u{1F48E} ile Hemen Bitir
            </button>
          `}
          <button class="secondary-btn" onclick="window.ui.closeModal()">Kapat</button>
        </div>
      </div>
    `),document.getElementById("btn-modal-harvest")?.addEventListener("click",()=>{this.closeModal(),this.game.harvestPlot(e)}),document.getElementById("btn-modal-speedup")?.addEventListener("click",()=>{(t.gems||0)>=1?(t.gems-=1,n.at=Date.now()-r.time*1e3,ae.fanfare(),this.showToast(`${o.name} h\u0131zland\u0131r\u0131ld\u0131 ve haz\u0131r! \u{1F33E}`,"\u26A1"),this.closeModal(),this.game.rebuildPlots(),this.updateHUD()):this.showToast("Yeterli m\xFCcevher yok!","\u{1F48E}",!0)})}openOrderBoardModal(){let e=Date.now();this.game.ensureOrders(e);let t=this.game.state,n=e<t.truck.backAt,s=Math.max(0,t.truck.backAt-e),r=`
      <div class="modal-header">
        <h2>\u{1F4CB} Kasaba Sipari\u015Fleri</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body">
        <div class="truck-status-bar ${n?"truck-away":"truck-ready"}">
          <span class="truck-icon">\u{1F69A}</span>
          <span>${n?`Kamyon yolda... (<span data-truck-timer>${ln(s)}</span> kald\u0131)`:"Kamyon \xE7iftlikte y\xFCk bekliyor!"}</span>
        </div>

        <div class="orders-grid">
    `;t.orders.forEach((o,a)=>{if(o.wait){let h=Math.max(0,o.wait-Date.now());r+=`
          <div class="order-card order-waiting">
            <div class="order-waiting-text">Yeni sipari\u015F haz\u0131rlan\u0131yor...</div>
            <div class="order-timer" data-order-wait="${o.wait}">\u23F1\uFE0F ${ln(h)}</div>
          </div>
        `;return}let l=!0,c="";o.items.forEach(h=>{let u=Vt(t,h.k),d=u>=h.q;d||(l=!1),c+=`
          <div class="order-req-item ${d?"item-ok":"item-missing"}">
            <span>${Lt(h.k,15)} ${He[h.k].name}</span>
            <span class="req-count">${u}/${h.q}</span>
          </div>
        `}),r+=`
        <div class="order-card">
          <div class="order-items-list">${c}</div>
          <div class="order-rewards">
            <span class="rew-coin">${Ct(13)} +${o.coins}</span>
            <span class="rew-xp">\u2B50 +${o.xp} XP</span>
          </div>
          <div class="order-actions">
            <button class="order-deliver-btn ${l&&!n?"active":"disabled"}" data-idx="${a}">
              ${n?"Yolda":l?"Teslim Et \u{1F69A}":"Eksik"}
            </button>
            <button class="order-discard-btn" data-idx="${a}" title="Sipari\u015Fi \u0130ptal Et" aria-label="Sipari\u015Fi \u0130ptal Et">\u{1F5D1}\uFE0F</button>
          </div>
        </div>
      `}),r+=`
        </div>
      </div>
    `,this.showModal(r),this.container.querySelectorAll(".order-deliver-btn").forEach(o=>{o.addEventListener("click",()=>{let a=this._elementCenter(o),l=parseInt(o.dataset.idx,10),c=this.game.deliverOrder(l);c.ok?(ae.truckHonk(),ae.coin(),this.showToast(`Sipari\u015F teslim edildi! +${c.coins} Alt\u0131n \xB7 +${c.xp} XP`,"\u{1F69A}"),this.spawnFloatingReward(a.x,a.y,[{icon:"\u{1FA99}",label:`+${c.coins}`,tone:"coin"},{icon:"\u2B50",label:`+${c.xp} XP`,tone:"xp"}]),this.updateHUD(),this.openOrderBoardModal(),this.announceMissionRewards(c.missions),c.ups?.length&&this.queueLevelUpModal(c.ups)):this.showToast(c.err||"Teslim edilemedi","\u26A0\uFE0F",!0)})}),this.container.querySelectorAll(".order-discard-btn").forEach(o=>{o.addEventListener("click",()=>{let a=parseInt(o.dataset.idx,10);this.game.discardOrder(a),ae.click(),this.showToast("Yeni sipari\u015F aran\u0131yor...","\u{1F4CB}"),this.openOrderBoardModal()})})}openConstructionModal(){let e=this.game.state,t=[...Object.entries(hn).map(([r,o])=>({key:r,cfg:o,kind:"building"})),...rs.map(r=>({key:r,cfg:Tt[r],kind:"pen"}))],n=e.plots.length<os?(()=>{let r=Uc(e.plots.length),o=e.coins>=r;return`<article class="construction-card">
            <span class="construction-icon">\u{1F33E}</span>
            <div class="construction-copy">
              <strong>Yeni Tarla Alan\u0131 (${e.plots.length}/${os})</strong>
              <small>Ekstra ekin ekme alan\u0131 a\xE7</small>
            </div>
            <button id="btn-buy-plot" class="construction-buy ${o?"active":"disabled"}" ${o?"":"disabled"}>A\xE7 \xB7 ${Ct(12)} ${r}</button>
          </article>`})():"",s=t.map(({key:r,cfg:o,kind:a})=>{let l=a==="building"?e.buildings[r].owned:e.pens[r].owned,c=a==="building"?o.price:o.penPrice,h=o.level,u=e.level>=h,d={chicken:"K\xFCmesi",cow:"Ah\u0131r\u0131",sheep:"A\u011F\u0131l\u0131",pig:"A\u011F\u0131l\u0131"}[r],f=a==="building"?o.name:`${o.name} ${d}`,p=l?"\xC7iftlikte var":u?`Kur \xB7 ${Ct(12)} ${c}`:`\u{1F512} ${h}. seviye`;return`<article class="construction-card ${l?"construction-owned":""}">
        <span class="construction-icon">${o.icon}</span><div class="construction-copy"><strong>${f}</strong><small>${a==="building"?"\xDCretim binas\u0131":"Hayvan bar\u0131na\u011F\u0131"} \xB7 ${h}. seviye</small></div>
        <button class="construction-buy ${l||!u||e.coins<c?"disabled":"active"}" data-kind="${a}" data-key="${r}" ${l||!u||e.coins<c?"disabled":""}>${p}</button>
      </article>`}).join("");this.showModal(`<div class="modal-header"><h2>\u{1F3D7}\uFE0F \xC7iftlik \u0130n\u015Faat\u0131</h2><button class="modal-close" onclick="window.ui.closeModal()">\u2715</button></div>
      <div class="modal-body construction-body"><p class="construction-intro">Yeni tarla, \xFCretim binas\u0131 ve hayvan bar\u0131na\u011F\u0131 kurarak \xE7iftli\u011Fini b\xFCy\xFCt.</p><div class="construction-list">${n}${s}</div></div>`),document.getElementById("btn-buy-plot")?.addEventListener("click",()=>{let r=typeof this.game.buyPlot=="function"?this.game.buyPlot():Xc(e);r?.ok?(ae.plant(),this.game.rebuildPlots?.(),this.game.saveState?.(),this.showToast(`Yeni tarla a\xE7\u0131ld\u0131! (${e.plots.length}/${os})`,"\u{1F33E}"),this.updateHUD(),this.openConstructionModal()):this.showToast(r?.err||"Tarla a\xE7\u0131lamad\u0131","\u26A0\uFE0F",!0)}),this.container.querySelectorAll(".construction-buy[data-kind]").forEach(r=>r.addEventListener("click",()=>{let{key:o,kind:a}=r.dataset,l=a==="building"?this.game.buyBuilding(o):this.game.buyPen(o);l.ok?(this.showToast(`${a==="building"?hn[o].name:Tt[o].name+" bar\u0131na\u011F\u0131"} kuruldu!`,"\u{1F3D7}\uFE0F"),this.updateHUD(),this.openConstructionModal()):this.showToast(l.err||"\u0130n\u015Faat yap\u0131lamad\u0131","\u26A0\uFE0F",!0)}))}openBuildingModal(e){let t=this.game.state,n=hn[e],s=t.buildings[e];if(!s||!s.owned){["bakery","dairy","candy"].includes(e)&&this.openConstructionModal(),this.showToast(`${n.name} hen\xFCz in\u015Fa edilmedi`,"\u{1F512}",!0);return}let r=$c(t,e,Date.now()),o=`
      <div class="modal-header">
        <h2>${n.icon} ${n.name}</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body">
        <div class="queue-status-bar">
          <span>Kuyruk: ${r.queued}/${n.slots}</span>
          ${r.done>0?`<button id="btn-collect-bld" class="primary-btn">Haz\u0131r \xDCr\xFCnleri Topla (${r.done}) \u2728</button>`:""}
        </div>

        <div class="recipes-list">
    `;Object.keys(In).forEach(a=>{let l=In[a];if(l.building!==e)return;let c=He[a],h=t.level>=l.level,u="",d=h;for(let f in l.in){let p=l.in[f],y=Vt(t,f);y<p&&(d=!1),u+=`
          <span class="ingr-pill ${y>=p?"ok":"missing"}">
            ${Lt(f,13)} ${y}/${p}
          </span>
        `}o+=`
        <div class="recipe-card ${h?"":"locked"}">
          <div class="recipe-left">
            <span class="recipe-icon">${Lt(a,28)}</span>
            <div class="recipe-info">
              <span class="recipe-name">${c.name} (x${l.out})</span>
              <div class="recipe-meta">\u23F1\uFE0F ${ln(l.time*1e3)} \u2022 \u2B50 ${l.xp} XP</div>
              <div class="recipe-ingrs">${u}</div>
            </div>
          </div>
          <div class="recipe-right">
            ${h?`<button class="craft-btn ${d&&r.queued<n.slots?"active":"disabled"}" data-recipe="${a}">\xDCret</button>`:`<span class="lock-label">\u{1F512} Lv ${l.level}</span>`}
          </div>
        </div>
      `}),o+=`
        </div>
      </div>
    `,this.showModal(o),document.getElementById("btn-collect-bld")?.addEventListener("click",a=>{let l=this._elementCenter(a.currentTarget),c=this.game.collectBuilding(e);if(c.ok){ae.harvest();let h=c.got.map(u=>({icon:u.item,label:`+${u.qty}`,tone:"item"}));c.xp&&h.push({icon:"\u2B50",label:`+${c.xp} XP`,tone:"xp"}),this.spawnFloatingReward(l.x,l.y,h),c.got.forEach(u=>this.showToast(`${He[u.item].name} topland\u0131 (x${u.qty})!`,He[u.item].icon)),this.updateHUD(),this.openBuildingModal(e),this.announceMissionRewards(c.missions),c.ups?.length&&this.queueLevelUpModal(c.ups)}else this.showToast(c.err||"Toplanamad\u0131","\u26A0\uFE0F",!0)}),this.container.querySelectorAll(".craft-btn").forEach(a=>{a.addEventListener("click",()=>{let l=a.dataset.recipe,c=this.game.queueRecipe(e,l);c.ok?(ae.plant(),this.showToast(`${He[l].name} \xFCretime al\u0131nd\u0131!`,He[l].icon),this.updateHUD(),this.openBuildingModal(e)):this.showToast(c.err||"\xDCretilemedi","\u26A0\uFE0F",!0)})})}openPenModal(e){let t=this.game.state,n=t.pens[e],s=Tt[e];if(!n||!n.owned){this.openConstructionModal();return}let r=Date.now(),o=He[s.feed],a=He[s.product],l=Vt(t,s.feed),c=0,h=0,u=n.animals.map((f,p)=>{let y=yi(t,e,p,r);return y.state==="hungry"&&c++,y.state==="ready"&&h++,y}),d=`
      <div class="modal-header">
        <h2>${s.icon} ${s.name} \xC7iftli\u011Fi (${n.animals.length}/${s.max})</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body">
        <div class="pen-top-bar">
          <span>Yem Sto\u011Fu: ${o.icon} ${l}</span>
          ${n.animals.length<s.max?`<button id="btn-buy-animal" class="secondary-btn">+ Hayvan Al (${Ct(12)} ${s.price})</button>`:""}
        </div>

        <div class="pen-batch-bar">
          <button id="btn-feed-all" class="secondary-btn ${c>0&&l>0?"":"disabled"}" ${c>0&&l>0?"":"disabled"}>
            \u{1F33E} T\xFCm\xFCn\xFC Besle (${c})
          </button>
          <button id="btn-collect-all" class="primary-btn ${h>0?"":"disabled"}" ${h>0?"":"disabled"}>
            \u{1F9FA} T\xFCm\xFCn\xFC Topla (${h})
          </button>
        </div>

        <div class="animals-grid">
    `;n.animals.forEach((f,p)=>{let y=u[p];d+=`
        <div class="animal-card">
          <div class="animal-icon">${s.icon}</div>
          <div class="animal-state-label">
            ${y.state==="ready"?`<span class="ready-text">\u2728 ${a.name} Haz\u0131r!</span>`:y.state==="producing"?`<span>\u23F1\uFE0F ${ln(y.remaining)}</span>`:'<span class="hungry-text">A\xE7 (Yem Ver)</span>'}
          </div>
          <div class="animal-card-action">
            ${y.state==="ready"?`<button class="collect-animal-btn primary-btn" data-idx="${p}">Topla ${a.icon}</button>`:y.state==="hungry"?`<button class="feed-animal-btn ${l>0?"active":"disabled"}" data-idx="${p}">Yemle ${o.icon}</button>`:'<button class="disabled-btn" disabled>B\xFCy\xFCyor...</button>'}
          </div>
        </div>
      `}),d+=`
        </div>
      </div>
    `,this.showModal(d),document.getElementById("btn-buy-animal")?.addEventListener("click",()=>{let f=this.game.buyAnimal(e);f.ok?(ae.animal(e),this.showToast(`Yeni ${s.name} \xE7iftli\u011Fe kat\u0131ld\u0131!`,s.icon),this.updateHUD(),this.openPenModal(e)):this.showToast(f.err||"Al\u0131namad\u0131","\u26A0\uFE0F",!0)}),document.getElementById("btn-feed-all")?.addEventListener("click",f=>{let p=this._elementCenter(f.currentTarget),y;if(typeof this.game.feedAllAnimals=="function")y=this.game.feedAllAnimals(e);else{let m=0;for(let g=0;g<n.animals.length;g++)this.game.feedAnimal(e,g).ok&&m++;y=m>0?{ok:!0,fed:m}:{ok:!1,err:"Yemlenemedi"}}if(y?.ok){ae.animal(e);let m=y.fed??y.count??1;this.showToast(`${m} ${s.name} beslendi!`,o.icon),this.spawnFloatingReward(p.x,p.y,[{icon:o.icon,label:`-${m} Yem`,tone:"item"}]),this.updateHUD(),this.openPenModal(e)}else this.showToast(y?.err||"Yemlenemedi","\u26A0\uFE0F",!0)}),document.getElementById("btn-collect-all")?.addEventListener("click",f=>{let p=this._elementCenter(f.currentTarget),y;if(typeof this.game.collectAllAnimals=="function")y=this.game.collectAllAnimals(e);else{let m=0,g=0,_=[],S=[];for(let v=0;v<n.animals.length;v++){let T=this.game.collectAnimal(e,v);T.ok&&(m++,g+=T.xp||0,T.missions?.length&&_.push(...T.missions),T.ups?.length&&S.push(...T.ups))}y=m>0?{ok:!0,collected:m,xp:g,missions:_,ups:S}:{ok:!1,err:"Toplanamad\u0131"}}if(y?.ok){ae.harvest();let m=y.collected??y.qty??1;this.showToast(`${m}\xD7 ${a.name} topland\u0131!`,a.icon);let g=[{icon:s.product,label:`+${m}`,tone:"item"}];y.xp&&g.push({icon:"\u2B50",label:`+${y.xp} XP`,tone:"xp"}),this.spawnFloatingReward(p.x,p.y,g),this.updateHUD(),this.openPenModal(e),this.announceMissionRewards(y.missions),y.ups?.length&&this.queueLevelUpModal(y.ups)}else this.showToast(y?.err||"Toplanamad\u0131","\u26A0\uFE0F",!0)}),this.container.querySelectorAll(".collect-animal-btn").forEach(f=>{f.addEventListener("click",()=>{let p=this._elementCenter(f),y=parseInt(f.dataset.idx,10),m=this.game.collectAnimal(e,y);m.ok?(ae.harvest(),this.showToast(`${a.name} topland\u0131!`,a.icon),this.spawnFloatingReward(p.x,p.y,[{icon:s.product,label:`+${m.qty||1}`,tone:"item"},...m.xp?[{icon:"\u2B50",label:`+${m.xp} XP`,tone:"xp"}]:[]]),this.updateHUD(),this.openPenModal(e),this.announceMissionRewards(m.missions),m.ups?.length&&this.queueLevelUpModal(m.ups)):this.showToast(m.err||"Toplanamad\u0131","\u26A0\uFE0F",!0)})}),this.container.querySelectorAll(".feed-animal-btn").forEach(f=>{f.addEventListener("click",()=>{let p=parseInt(f.dataset.idx,10),y=this.game.feedAnimal(e,p);y.ok?(ae.animal(e),this.showToast(`${s.name} beslendi!`,o.icon),this.updateHUD(),this.openPenModal(e)):this.showToast(y.err||"Yemlenemedi","\u26A0\uFE0F",!0)})})}openShopModal(){let e=this.game.state,t=`
      <div class="modal-header">
        <h2>\u{1F3EA} Ezgi'nin Yol Kenar\u0131 D\xFCkkan\u0131</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body">
        <p class="shop-desc">\xC7iftlikte \xFCretti\u011Fin \xFCr\xFCnleri tezgaha koy, kom\u015Fular sat\u0131n als\u0131n!</p>
        <div class="shop-slots-grid">
    `;for(let n=0;n<e.shop.slots.length;n++){let s=Vr(e,n,Date.now());s.state==="empty"?t+=`
          <button type="button" class="shop-slot empty-slot" data-slot="${n}">
            <span class="slot-add-icon">\u2795</span>
            <span class="slot-label">\xDCr\xFCn Koy</span>
          </button>
        `:s.state==="sold"?t+=`
          <div class="shop-slot sold-slot" data-slot="${n}">
            <span class="sold-badge">SATILDI! \u{1F389}</span>
            <span class="sold-item">${Lt(s.k,16)} x${s.q}</span>
            <span class="sold-buyer">${s.buyer} sat\u0131n ald\u0131</span>
            <button class="collect-shop-btn primary-btn" data-slot="${n}">${Ct(14)} ${s.price} Al</button>
          </div>
        `:t+=`
          <div class="shop-slot listed-slot">
            <span class="slot-item">${Lt(s.k,16)} ${He[s.k].name} (x${s.q})</span>
            <span class="slot-price">Fiyat: ${Ct(13)} ${s.price}</span>
            <span class="slot-time">Bekleniyor (${ln(s.remaining)})</span>
            <button class="cancel-shop-btn secondary-btn" data-slot="${n}">\u0130ptal Et</button>
          </div>
        `}t+=`
        </div>
      </div>
    `,this.showModal(t),this.container.querySelectorAll(".collect-shop-btn").forEach(n=>{n.addEventListener("click",()=>{let s=this._elementCenter(n),r=parseInt(n.dataset.slot,10),o=this.game.collectShop(r);o.ok&&(ae.coin(),this.showToast(`+${o.coins} alt\u0131n al\u0131nd\u0131! (${o.buyer})`,"\u{1F3EA}"),this.spawnFloatingReward(s.x,s.y,[{icon:"\u{1FA99}",label:`+${o.coins}`,tone:"coin"}]),this.updateHUD(),this.openShopModal())})}),this.container.querySelectorAll(".cancel-shop-btn").forEach(n=>{n.addEventListener("click",()=>{let s=parseInt(n.dataset.slot,10),r=typeof this.game.cancelShop=="function"?this.game.cancelShop(s):qc(e,s,Date.now());r?.ok?(this.game.saveState?.(),ae.click(),this.showToast("\xDCr\xFCn ambara geri al\u0131nd\u0131.","\u{1F3EA}"),this.updateHUD(),this.openShopModal()):this.showToast(r?.err||"\u0130ptal edilemedi","\u26A0\uFE0F",!0)})}),this.container.querySelectorAll(".empty-slot").forEach(n=>{n.addEventListener("click",()=>{let s=parseInt(n.dataset.slot,10);this.openPutInShopPicker(s)})})}openPutInShopPicker(e){let t=this.game.state,n=`
      <div class="modal-header">
        <h2>Sat\u0131\u015Fa \xDCr\xFCn Se\xE7 (Tezgah #${e+1})</h2>
        <button class="modal-close" onclick="window.ui.openShopModal()">\u2190</button>
      </div>
      <div class="modal-body">
        <div class="picker-grid">
    `,s=!1;for(let r in t.items)if(t.items[r]>0){s=!0;let o=He[r];n+=`
          <button class="picker-item-btn" data-key="${r}">
            <span class="picker-icon">${Lt(r,24)}</span>
            <span class="picker-name">${o.name}</span>
            <span class="picker-count">x${t.items[r]}</span>
          </button>
        `}s||(n+='<div class="empty-msg">Ambarda sat\u0131lacak \xFCr\xFCn yok!</div>'),n+=`
        </div>
      </div>
    `,this.showModal(n),this.container.querySelectorAll(".picker-item-btn").forEach(r=>{r.addEventListener("click",()=>{let o=r.dataset.key,a=Math.min(3,t.items[o]),l=Math.round(He[o].value*a*1.3),c=this.game.listInShop(e,o,a,l);c.ok?(ae.plant(),this.showToast(`${He[o].name} tezgaha koyuldu!`,"\u{1F3EA}"),this.updateHUD(),this.openShopModal()):this.showToast(c.err||"Eklenemedi","\u26A0\uFE0F",!0)})})}openFishingModal(){this.showModal(`
      <div class="modal-header">
        <h2>\u{1F3A3} G\xF6let Bal\u0131k\xE7\u0131l\u0131\u011F\u0131</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body fishing-body">
        <p>Nehrin berrak sular\u0131nda bal\u0131k yakala!</p>
        <div class="fishing-pond">
          <div id="fish-bobber" class="fish-bobber">\u{1F388}</div>
          <div id="fish-ripples" class="fish-ripples"></div>
        </div>
        <div id="fish-prompt" class="fish-prompt">Oltay\u0131 Suya At!</div>
        <button id="btn-cast-rod" class="primary-btn pulse">Oltay\u0131 At \u{1F3A3}</button>
      </div>
    `);let e=document.getElementById("btn-cast-rod"),t=document.getElementById("fish-prompt"),n=document.getElementById("fish-bobber"),s="ready",r=null;e?.addEventListener("click",()=>{if(s==="ready"){s="waiting",ae.splash(),e.textContent="Bekle...",e.className="disabled-btn",t.textContent="Bal\u0131k yemi inceliyor... Sakin ol...",n.classList.add("floating");let o=1500+Math.random()*2e3;r=setTimeout(()=>{s="bite",n.classList.add("bobbing-active"),t.textContent="\u015E\u0130MD\u0130 \xC7EK! \u{1F41F}\u{1F4A8}",e.textContent="\xC7EK! \u{1F3A3}",e.className="primary-btn pulse",ae.click()},o)}else if(s==="bite"){clearTimeout(r);let o=this._elementCenter(e),a=this.game.catchFish(.85);a.ok&&a.item?(ae.harvest(),this.showToast(`${He[a.item].icon} ${He[a.item].name} yakalad\u0131n! \u2B50 +${a.xp} XP`,"\u{1F3A3}"),this.spawnFloatingReward(o.x,o.y,[{icon:a.item,label:"+1",tone:"item"},{icon:"\u2B50",label:`+${a.xp} XP`,tone:"xp"}]),this.closeModal(),this.updateHUD(),a.ups?.length&&this.queueLevelUpModal(a.ups)):(this.showToast(a.err||"Ambar dolu!","\u26A0\uFE0F",!0),this.closeModal())}else s==="waiting"&&(clearTimeout(r),this.showToast("Erken \xE7ektin, bal\u0131k ka\xE7t\u0131!","\u{1F30A}",!0),this.closeModal())})}openStorageModal(){let e=this.game.state,t=pa(e),n=Oc(e.capLevel),s=`
      <div class="modal-header">
        <h2>\u{1F33E} \xC7iftlik Ambar\u0131 (${t}/${e.cap})</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body">
        <div class="storage-upgrade-bar">
          <span>Kapasiteyi Art\u0131r (+25 Kapasite)</span>
          <button id="btn-upgrade-storage" class="secondary-btn ${e.coins>=n?"":"disabled"}">Y\xFCkselt (${Ct(13)} ${n})</button>
        </div>

        <div class="storage-items-grid">
    `,r=!1;for(let o in e.items)if(e.items[o]>0){r=!0;let a=He[o];s+=`
          <div class="storage-card">
            <span class="storage-card-icon">${Lt(o,24)}</span>
            <span class="storage-card-name">${a.name}</span>
            <span class="storage-card-qty">x${e.items[o]}</span>
            <button class="storage-discard-btn" data-key="${o}" title="1 adet bo\u015Falt">\u{1F5D1}\uFE0F -1</button>
          </div>
        `}r||(s+='<div class="empty-msg">Ambar \u015Fu anda bo\u015F! Ekin hasat ederek doldurabilirsin.</div>'),s+=`
        </div>
      </div>
    `,this.showModal(s),document.getElementById("btn-upgrade-storage")?.addEventListener("click",()=>{let o=this.game.upgradeStorage();o.ok?(ae.fanfare(),this.showToast(`Ambar kapasitesi ${this.game.state.cap}'e y\xFCkseltildi!`,"\u{1F33E}"),this.updateHUD(),this.openStorageModal()):this.showToast(o.err||"Y\xFCkseltilemedi","\u26A0\uFE0F",!0)}),this.container.querySelectorAll(".storage-discard-btn").forEach(o=>{o.addEventListener("click",()=>{let a=o.dataset.key,l=typeof this.game.discardItem=="function"?this.game.discardItem(a,1):Wc(e,a,1);l?.ok?(this.game.saveState?.(),ae.click(),this.updateHUD(),this.openStorageModal()):this.showToast(l?.err||"\xC7\u0131kar\u0131lamad\u0131","\u26A0\uFE0F",!0)})})}openDecorModal(){let e=this.game.state,t=`
      <div class="modal-header">
        <h2>\u{1F338} \xC7iftlik Dekorasyonlar\u0131</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body">
        <div class="decor-grid">
    `;Sm.forEach(n=>{let s=$n[n],r=e.level>=s.level,o=e.coins>=s.price;t+=`
        <div class="decor-card ${r?"":"locked"}">
          <span class="decor-card-icon">${s.icon}</span>
          <span class="decor-card-name">${s.name}</span>
          <div class="decor-card-meta">
            ${r?`${Ct(13)} <span>${s.price}</span>`:`<span>\u{1F512} Lv ${s.level}</span>`}
          </div>
          ${r?`<button class="buy-decor-btn ${o?"active":"disabled"}" data-type="${n}">Sat\u0131n Al</button>`:'<button class="disabled-btn" disabled>Kilitli</button>'}
        </div>
      `}),t+=`
        </div>
      </div>
    `,this.showModal(t),this.container.querySelectorAll(".buy-decor-btn").forEach(n=>{n.addEventListener("click",()=>{let s=n.dataset.type,r=this.game.buyDecor(s);r.ok?(ae.plant(),this.showToast(`${$n[s].name} \xE7iftli\u011Fe yerle\u015Ftirildi!`,$n[s].icon),this.closeModal(),this.updateHUD()):this.showToast(r.err||"Yerle\u015Ftirilemedi","\u26A0\uFE0F",!0)})})}openCharacterCustomizer(){let e=this.game.state.look;this.showModal(`
      <div class="modal-header">
        <h2>\u{1F469}\u200D\u{1F33E} Ezgi'nin G\xF6r\xFCn\xFC\u015F\xFC</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body">
        <p class="customizer-desc">Ezgi'nin \xE7iftlik tarz\u0131n\u0131 ve Gofrik ile uyumlu renklerini se\xE7:</p>

        <div class="custom-row">
          <label>Sa\xE7 Modeli:</label>
          <div class="opts-row">
            ${Pc.hairStyle.map(t=>`
              <button class="opt-chip ${e.hairStyle===t?"active":""}" data-type="hairStyle" data-val="${t}">
                ${Mm[t]||t}
              </button>
            `).join("")}
          </div>
        </div>

        <div class="custom-row">
          <label>\u015Eapka Kurdelesi (Gofrik'in Papyonu ile Tak\u0131m):</label>
          <div class="opts-colors">
            ${Pc.hatBand.map(t=>`
              <button class="color-dot ${e.hatBand===t?"active":""}" style="background: ${t}" data-type="hatBand" data-val="${t}" aria-label="Kurdele rengi"></button>
            `).join("")}
          </div>
        </div>

        <div class="custom-row">
          <label>Sa\xE7 Rengi:</label>
          <div class="opts-colors">
            ${Pc.hair.map(t=>`
              <button class="color-dot ${e.hair===t?"active":""}" style="background: ${t}" data-type="hair" data-val="${t}" aria-label="Sa\xE7 rengi"></button>
            `).join("")}
          </div>
        </div>

        <div class="modal-actions">
          <button class="primary-btn" onclick="window.ui.closeModal()">Kaydet ve Kapat \u2728</button>
        </div>
      </div>
    `),this.container.querySelectorAll(".opt-chip, .color-dot").forEach(t=>{t.addEventListener("click",()=>{let n=t.dataset.type,s=t.dataset.val;this.game.updateLook(n,s),ae.click(),this.openCharacterCustomizer()})})}openSettingsModal(){let e=this.game.state,t=e.settings||(e.settings={music:.5,sfx:.8,season:"auto",shake:!0}),n=t.music!==void 0?t.music>0&&ae.musicEnabled:ae.musicEnabled,s=t.sfx!==void 0?t.sfx>0&&ae.enabled:ae.enabled,r=t.shake!==!1;this.showModal(`
      <div class="modal-header">
        <h2>\u2699\uFE0F \xC7iftlik Ayarlar\u0131</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body settings-body">
        <div class="settings-row">
          <span>\u{1F3B5} Fon M\xFCzi\u011Fi</span>
          <button id="btn-toggle-music" class="secondary-btn">${n?"A\xE7\u0131k \u{1F50A}":"Kapal\u0131 \u{1F507}"}</button>
        </div>

        <div class="settings-row">
          <span>\u{1F50A} Ses Efektleri</span>
          <button id="btn-toggle-sfx" class="secondary-btn">${s?"A\xE7\u0131k \u{1F514}":"Kapal\u0131 \u{1F515}"}</button>
        </div>

        <div class="settings-row">
          <span>\u{1F4F3} Kamera Sars\u0131nt\u0131s\u0131</span>
          <button id="btn-toggle-shake" class="secondary-btn">${r?"A\xE7\u0131k \u2728":"Kapal\u0131"}</button>
        </div>

        <div class="settings-row">
          <span>\u{1F305} G\xFCn / Gece Modu</span>
          <button id="btn-toggle-daynight" class="secondary-btn">De\u011Fi\u015Ftir \u{1F319}</button>
        </div>

        <div class="settings-row">
          <span>\u{1F381} G\xFCnl\xFCk Giri\u015F Hediyesi</span>
          <button id="btn-open-daily-from-settings" class="secondary-btn">G\xF6r\xFCnt\xFCle \u{1F381}</button>
        </div>

        <div class="settings-info">
          <p>\u2764\uFE0F <strong>Ezgi'nin \xC7iftli\u011Fi</strong> \u2014 Do\u011Fum G\xFCn\xFC \xD6zel S\xFCr\xFCm\xFC</p>
          <p>Karakterler: Ezgi & K\xF6p\xFC\u015F Gofrik (Pembe Papyonlu!)</p>
          <p>Versiyon 2.0 \u2022 \xC7evrimd\u0131\u015F\u0131 otomatik kay\u0131t destekli</p>
        </div>
      </div>
    `),document.getElementById("btn-toggle-music")?.addEventListener("click",()=>{let o=ae.toggleMusic();t.music=o?.5:0,this.game.syncAudioSettings?.(),this.game.saveState?.(),document.getElementById("btn-toggle-music").textContent=o?"A\xE7\u0131k \u{1F50A}":"Kapal\u0131 \u{1F507}"}),document.getElementById("btn-toggle-sfx")?.addEventListener("click",()=>{let o=ae.toggleSfx();t.sfx=o?.8:0,this.game.syncAudioSettings?.(),this.game.saveState?.(),document.getElementById("btn-toggle-sfx").textContent=o?"A\xE7\u0131k \u{1F514}":"Kapal\u0131 \u{1F515}"}),document.getElementById("btn-toggle-shake")?.addEventListener("click",()=>{t.shake=t.shake===!1,this.game.saveState?.(),document.getElementById("btn-toggle-shake").textContent=t.shake?"A\xE7\u0131k \u2728":"Kapal\u0131"}),document.getElementById("btn-toggle-daynight")?.addEventListener("click",()=>{this.game.toggleDayNight()}),document.getElementById("btn-open-daily-from-settings")?.addEventListener("click",()=>{this.openDailyRewardModal()})}openVisitorModal(e){if(!e)return;let t=this.game.state,n=He[e.item]||{name:e.item,icon:"\u{1F33E}"},s=Vt(t,e.item),r=s>=e.qty;this.showModal(`
      <div class="modal-header">
        <h2>${e.avatar||"\u{1F3E1}"} ${e.name}</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body visitor-dialog-body">
        <div class="visitor-header">
          <div class="visitor-avatar">${e.avatar||"\u{1F475}"}</div>
          <div class="visitor-info">
            <div class="visitor-name">${e.name}</div>
            <div class="visitor-bubble">"${e.quote}"</div>
          </div>
        </div>

        <div class="visitor-req-card">
          <div class="visitor-item">
            <span class="visitor-item-icon">${Lt(e.item,26)}</span>
            <div class="visitor-item-name">${n.name}</div>
          </div>
          <div class="visitor-count-badge ${r?"ok":"missing"}">
            ${r?`Ambarda Var: ${s} / ${e.qty} \u2713`:`Eksik: ${s} / ${e.qty} \u2715`}
          </div>
        </div>

        <div class="visitor-rewards">
          <span>${Ct(15)} +${e.coins} Alt\u0131n</span>
          <span>\u2B50 +${e.xp} XP</span>
        </div>

        <div class="modal-actions">
          <button id="btn-visitor-sell" class="primary-btn ${r?"pulse":"disabled"}" ${r?"":"disabled"}>
            ${r?"\u{1F33E} \xDCr\xFCnleri Ver":"Yetersiz \xDCr\xFCn"}
          </button>
          <button id="btn-visitor-decline" class="secondary-btn">Ba\u015Fka Zaman \u2715</button>
        </div>
      </div>
    `),document.getElementById("btn-visitor-sell")?.addEventListener("click",o=>{if(!r)return;let a=this._elementCenter(o.currentTarget),l;if(typeof this.game.fulfillVisitor=="function")l=this.game.fulfillVisitor(e);else{gi(t,{[e.item]:e.qty}),t.coins+=e.coins;let c=It(t,e.xp);l={ok:!0,coins:e.coins,xp:e.xp,ups:c,missions:[]},this.game.saveState?.()}if(!l?.ok){this.showToast(l?.err||"\u0130\u015Flem yap\u0131lamad\u0131","\u26A0\uFE0F",!0);return}ae.coin(),ae.fanfare(),this.showToast(`${e.name} te\u015Fekk\xFCr etti! (+${l.coins} Alt\u0131n, +${l.xp} \u2B50)`,"\u{1F496}"),this.spawnFloatingReward(a.x,a.y,[{icon:"\u{1FA99}",label:`+${l.coins}`,tone:"coin"},{icon:"\u2B50",label:`+${l.xp} XP`,tone:"xp"}]),this.closeModal(),this.updateHUD(),this.game.onVisitorCompleted?.(),this.announceMissionRewards(l.missions),l.ups?.length&&this.queueLevelUpModal(l.ups)}),document.getElementById("btn-visitor-decline")?.addEventListener("click",()=>{this.closeModal(),this.game.onVisitorDeclined()})}openGofrikModal(){this.showModal(`
      <div class="modal-header">
        <h2>\u{1F436}\u{1F380} Gofrik'in Kul\xFCbesi</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body gofrik-modal-body">
        <div class="gofrik-hero-card">
          <div class="gofrik-hero-icon">\u{1F436}</div>
          <div class="gofrik-hero-text">
            <div class="gofrik-hero-title">Gofrik (Pembe Papyonlu!)</div>
            <div class="gofrik-hero-desc">Ezgi'nin can dostu, \xE7iftli\u011Fin ne\u015Fesi! Top oynamaya ve hazine bulmaya bay\u0131l\u0131r.</div>
          </div>
        </div>

        <div class="gofrik-actions-grid">
          <button id="btn-gofrik-fetch" class="gofrik-act-btn">
            <span class="act-icon">\u{1F3BE}</span>
            <div>
              <div class="act-title">Top F\u0131rlat (Fetch Oyunu)</div>
              <div class="act-sub">Gofrik topun pe\u015Finden ko\u015Far ve topraktan s\xFCrpriz hazine \xE7\u0131kar\u0131r! \u{1F48E}</div>
            </div>
          </button>

          <button id="btn-gofrik-treat" class="gofrik-act-btn">
            <span class="act-icon">\u{1F9B4}</span>
            <div>
              <div class="act-title">\xD6d\xFCl Bisk\xFCvisi Ver</div>
              <div class="act-sub">Gofrik ne\u015Feyle takla atar ve sevin\xE7ten havlar (+25 XP).</div>
            </div>
          </button>

          <button id="btn-gofrik-pet" class="gofrik-act-btn">
            <span class="act-icon">\u{1F496}</span>
            <div>
              <div class="act-title">Gofrik'i Sev & Ok\u015Fa</div>
              <div class="act-sub">Kuyruk sallar, kalpler sa\xE7ar ve sana \u015Fans getirir.</div>
            </div>
          </button>
        </div>

        <div class="modal-actions">
          <button class="secondary-btn" onclick="window.ui.closeModal()">Kapat</button>
        </div>
      </div>
    `),document.getElementById("btn-gofrik-fetch")?.addEventListener("click",()=>{this.closeModal(),this.game.playFetchWithGofrik()}),document.getElementById("btn-gofrik-treat")?.addEventListener("click",()=>{this.closeModal(),this.game.feedGofrikTreat()}),document.getElementById("btn-gofrik-pet")?.addEventListener("click",()=>{this.closeModal(),this.game.interactWithGofrik()})}openBoatModal(){let e=this.game.state,t=Date.now(),n=wn(e,t),s=e.level<an,r=n.status==="docked"?Math.max(0,n.departsAt-t):Math.max(0,n.arrivesAt-t),o=n.status==="docked"&&n.crates.length>0&&n.crates.every(l=>l.filled),a=n.status==="docked"?n.crates.map((l,c)=>{let h=He[l.k]||{icon:"\u{1F4E6}",name:l.k,value:10},u=Vt(e,l.k),d=!s&&!l.filled&&u>=l.q,f=Math.max(5,Math.round(h.value*l.q*1.4));return`
            <div class="crate-card ${l.filled?"is-filled":""}">
              <div class="crate-top">${Lt(l.k,16)} <strong>${h.name}</strong></div>
              <div class="crate-qty">${u}/${l.q} adet</div>
              <div class="crate-pay">${Ct(13)} +${f}</div>
              ${l.filled?`<span class="crate-done-badge">${l.helpedByErdem?"\u{1F496} Erdem Doldurdu":"\u2713 Haz\u0131r"}</span>`:`<button class="crate-fill-btn ${d?"active":"disabled"}" data-idx="${c}" ${d?"":"disabled"}>Sand\u0131\u011F\u0131 Doldur</button>`}
            </div>
          `}).join(""):`<div class="boat-away-box">\u26F5 Tekne nehirde yol al\u0131yor! Yeni kargo <strong data-boat-timer>${ln(r)}</strong> i\xE7inde yana\u015Facak.</div>`;this.showModal(`
      <div class="modal-header boat-header">
        <h2>\u26F5 Nehir Teknesi Kargosu</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body boat-body">
        <div class="boat-status-bar">
          <span>${s?`\u{1F512} Seviye ${an}'de a\xE7\u0131l\u0131r`:n.status==="docked"?`\u2693 \u0130skelede \xB7 Ayr\u0131l\u0131\u015F: <strong data-boat-timer>${ln(r)}</strong>`:`\u{1F30A} D\xF6n\xFC\u015F: <strong data-boat-timer>${ln(r)}</strong>`}</span>
          <span>\u{1F381} \xD6d\xFCl: ${Ct(13)} ${80+e.level*15} + \u{1F48E} 2</span>
        </div>
        ${n.helpNote?`<div class="erdem-note-banner">${n.helpNote}</div>`:""}
        <div class="boat-crates-grid">${a}</div>
        <div class="modal-actions boat-actions">
          ${!s&&n.status==="docked"&&!n.helpUsed&&!o?`<button id="btn-boat-erdem" class="secondary-btn">\u{1F496} Erdem'den Yard\u0131m \u0130ste (1 \xDCcretsiz)</button>`:""}
          ${!s&&o?'<button id="btn-boat-send" class="primary-btn pulse">\u26F5 Tekneyi U\u011Furla (+Bonus!)</button>':""}
          ${!s&&n.status==="away"?`<button id="btn-boat-summon" class="primary-btn ${(e.gems||0)>=2?"":"disabled"}" ${(e.gems||0)>=2?"":"disabled"}>Tekneyi Hemen \xC7a\u011F\u0131r (\u{1F48E} 2)</button>`:""}
        </div>
      </div>
    `),document.querySelectorAll(".crate-fill-btn").forEach(l=>{l.addEventListener("click",()=>{let c=this._elementCenter(l),h=this.game.fillBoatCrate(Number(l.dataset.idx));h.ok?(this.showToast(`Sand\u0131k dolduruldu! (+${h.coins} Alt\u0131n)`,"\u{1F4E6}"),this.spawnFloatingReward(c.x,c.y,[{icon:"\u{1FA99}",label:`+${h.coins}`,tone:"coin"},...h.xp?[{icon:"\u2B50",label:`+${h.xp} XP`,tone:"xp"}]:[]]),this.updateHUD(),this.openBoatModal(),this.announceMissionRewards(h.missions),h.ups?.length&&this.queueLevelUpModal(h.ups)):this.showToast(h.err,"\u26A0\uFE0F",!0)})}),document.getElementById("btn-boat-erdem")?.addEventListener("click",l=>{let c=this._elementCenter(l.currentTarget),h=this.game.requestErdemBoatHelp();h.ok?(this.showToast("Erdem bir sand\u0131\u011F\u0131 senin i\xE7in doldurdu! \u{1F496}","\u26F5"),h.xp&&this.spawnFloatingReward(c.x,c.y,[{icon:"\u2B50",label:`+${h.xp} XP`,tone:"xp"}]),this.updateHUD(),this.openBoatModal(),this.announceMissionRewards(h.missions),h.ups?.length&&this.queueLevelUpModal(h.ups)):this.showToast(h.err,"\u26A0\uFE0F",!0)}),document.getElementById("btn-boat-send")?.addEventListener("click",l=>{let c=this._elementCenter(l.currentTarget),h=this.game.sendBoat();h.ok?(this.showToast(`Tekne u\u011Furland\u0131! +${h.coins} Alt\u0131n ve +${h.gems} \u{1F48E}`,"\u26F5\u{1F389}"),this.spawnFloatingReward(c.x,c.y,[{icon:"\u{1FA99}",label:`+${h.coins}`,tone:"coin"},{icon:"\u{1F48E}",label:`+${h.gems}`,tone:"gem"}]),this.updateHUD(),this.openBoatModal(),this.announceMissionRewards(h.missions),h.ups?.length&&this.queueLevelUpModal(h.ups)):this.showToast(h.err,"\u26A0\uFE0F",!0)}),document.getElementById("btn-boat-summon")?.addEventListener("click",()=>{let l=this.game.summonBoatNow();l.ok?(this.showToast("Nehir teknesi iskeleye yana\u015Ft\u0131! \u26F5","\u2693"),this.updateHUD(),this.openBoatModal()):this.showToast(l.err,"\u26A0\uFE0F",!0)})}openWheelModal(){let e=this.game.state,t=Wr(e,Date.now()),s=360/Hs.length,r=Hs.map((a,l)=>`${a.color} ${l*s}deg ${(l+1)*s}deg`).join(", "),o=Hs.map((a,l)=>`<div class="wheel-slice-label" style="transform:rotate(${l*s+s/2}deg) translateY(-78px)">${Lt(a.icon,22)}</div>`).join("");this.showModal(`
      <div class="modal-header wheel-header">
        <h2>\u{1F3A1} \u015Eans \xC7ark\u0131</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body wheel-body">
        <div class="wheel-stage">
          <div class="wheel-pointer">\u25BC</div>
          <div id="fortune-wheel-disc" class="wheel-disc" style="background:conic-gradient(${r});">
            ${o}
            <div class="wheel-hub">\u2728</div>
          </div>
        </div>
        <div id="wheel-result-banner" class="wheel-result-banner">${t?"G\xFCn\xFCn ilk \xE7evirmesi tamamen \xDCCRETS\u0130Z!":"Bug\xFCnk\xFC \xFCcretsiz hakk\u0131n kullan\u0131ld\u0131."}</div>
        <div class="modal-actions">
          <button id="btn-spin-wheel" class="primary-btn ${!t&&(e.gems||0)<2?"disabled":"pulse"}" ${!t&&(e.gems||0)<2?"disabled":""}>
            ${t?"\u{1F3A1} \xDCcretsiz \xC7evir!":"\u{1F48E} 2 ile Tekrar \xC7evir"}
          </button>
        </div>
      </div>
    `),document.getElementById("btn-spin-wheel")?.addEventListener("click",()=>{let a=document.getElementById("btn-spin-wheel"),l=document.getElementById("fortune-wheel-disc"),c=document.getElementById("wheel-result-banner");if(!l||a.disabled)return;let h=this.game.spinWheel();if(!h.ok){this.showToast(h.err,"\u26A0\uFE0F",!0);return}a.disabled=!0;let d=1800+(360-(h.prizeIndex*s+s/2));l.style.transform=`rotate(${d}deg)`;let f=0,p=setInterval(()=>{ae.wheelTick(),f++,f>=12&&clearInterval(p)},240);setTimeout(()=>{ae.fanfare();let y=h.convertedCoins?` (Ambar dolu, +${h.convertedCoins} ${Ct(13)})`:"",m=Lt(h.prize.icon,16);c&&(c.innerHTML=`\u{1F389} Kazand\u0131n: <strong>${m} ${h.prize.label}</strong>${y}!`),this.showToast(`\u015Eans \xC7ark\u0131ndan ${h.prize.label} kazand\u0131n!`,"\u{1F3A1}\u2728"),this.updateHUD(),a.disabled=(this.game.state.gems||0)<2,a.classList.toggle("disabled",a.disabled),a.textContent="\u{1F48E} 2 ile Tekrar \xC7evir",a.classList.remove("pulse"),this.announceMissionRewards(h.missions),h.ups?.length&&this.queueLevelUpModal(h.ups)},3900)})}openNewspaperModal(){let e=this.game.state,t=Date.now(),n=cs(e,t),s=Math.max(0,Hr-(t-n.refreshedAt)),r=wn(e,t),o=new Set(e.level>=an&&r.status==="docked"?r.crates.filter(c=>!c.filled&&Vt(e,c.k)<c.q).map(c=>c.k):[]),a=new Set;(e.orders||[]).forEach(c=>{!c||c.wait||!Array.isArray(c.items)||c.items.forEach(h=>{Vt(e,h.k)<h.q&&a.add(h.k)})});let l=n.listings.map((c,h)=>{let u=He[c.k]||{icon:"\u{1F4E6}",name:c.k},d=!c.sold&&e.coins>=c.price,f=o.has(c.k),p=a.has(c.k),y=f&&p?'<span class="paper-need-tag">\u26F5 Tekne / \u{1F4CB} Sipari\u015F</span>':f?'<span class="paper-need-tag">\u26F5 Tekne</span>':p?'<span class="paper-need-tag">\u{1F4CB} Sipari\u015F</span>':"";return`
        <div class="paper-card ${c.isDiscount?"is-erdem":""} ${c.sold?"is-sold":""}">
          <div class="paper-seller">${c.seller}</div>
          <div class="paper-item">${Lt(c.k,16)} <strong>${c.q}\xD7 ${u.name}</strong></div>
          <div class="paper-tags">
            ${c.isDiscount?'<span class="paper-tag">%50 \u0130ND\u0130R\u0130M</span>':""}
            ${y}
          </div>
          <button class="paper-buy-btn ${d?"active":"disabled"}" data-idx="${h}" ${d?"":"disabled"}>
            ${c.sold?"Sat\u0131ld\u0131 \u2713":`${Ct(13)} ${c.price} Sat\u0131n Al`}
          </button>
        </div>
      `}).join("");this.showModal(`
      <div class="modal-header paper-header">
        <h2>\u{1F4F0} \xC7iftlik Postas\u0131 (G\xFCnl\xFCk \u0130lanlar)</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body paper-body">
        <div class="paper-meta">Kom\u015Fu \xE7iftliklerden taze f\u0131rsatlar \xB7 Yeni bask\u0131: <strong data-paper-timer>${ln(s)}</strong></div>
        <div class="newspaper-grid">${l}</div>
      </div>
    `),document.querySelectorAll(".paper-buy-btn").forEach(c=>{c.addEventListener("click",()=>{let h=this._elementCenter(c),u=this.game.buyNewspaper(Number(c.dataset.idx));u.ok?(this.showToast(`${u.q}\xD7 ${He[u.k].name} al\u0131nd\u0131!`,"\u{1F4F0}"),this.spawnFloatingReward(h.x,h.y,[{icon:u.k,label:`+${u.q}`,tone:"item"}]),this.updateHUD(),this.openNewspaperModal(),this.announceMissionRewards(u.missions),u.ups?.length&&this.queueLevelUpModal(u.ups)):this.showToast(u.err,"\u26A0\uFE0F",!0)})})}openOrchardModal(e=0){let t=this.game.state,n=Date.now(),s=zi(t,e,n),r=[],o=on.map((c,h)=>{let u=zi(t,h,n);u.state==="ready"&&r.push(h);let d=u.type?Gt[u.type]:null,f=u.state==="empty"?"\u{1F331}":u.state==="withered"?"\u{1F940}":u.state==="spent"?"\u{1FAB5}":Lt(d,15);return`<button class="orchard-tab ${h===e?"active":""}" data-slot="${h}">${f} #${h+1}</button>`}).join(""),a=r.length>0?`<div class="orchard-batch-bar">
          <button id="btn-orchard-harvest-all" class="primary-btn pulse">\u{1F9FA} Hepsini Topla (${r.length})</button>
        </div>`:"",l="";if(s.state==="empty")l=`
        <p class="orchard-hint">Bu bo\u015F bah\xE7e alan\u0131na meyve a\u011Fac\u0131 dikebilirsin (her a\u011Fa\xE7 3 + Erdem deste\u011Fiyle +2 kez hasat verir):</p>
        <div class="orchard-plant-grid">
          ${Fr.map(c=>{let h=Gt[c],u=t.level>=h.level,d=t.coins>=h.price;return`
              <button class="orchard-plant-btn ${u&&d?"active":"disabled"}" data-type="${c}" ${u&&d?"":"disabled"}>
                <span class="op-ico">${Lt(h,24)}</span>
                <strong>${h.name}</strong>
                <small>${u?`${Ct(11)} ${h.price} \xB7 \u23F1\uFE0F ${ln(h.time*1e3)}`:`\u{1F512} Lv ${h.level}`}</small>
              </button>
            `}).join("")}
        </div>
      `;else{let c=Gt[s.type],h=Math.min(100,Math.round((s.progress||0)*100));l=`
        <div class="orchard-detail-card">
          <div class="od-icon">${Lt(c,34)}</div>
          <div class="od-copy">
            <strong>${c.name}</strong>
            <div>${s.state==="ready"?`Meyveler olgunla\u015Ft\u0131! (+${c.harvestQty}\xD7 ${He[c.product].name}) \xB7 Kalan hasat: ${s.harvestsLeft}`:s.state==="growing"?`Olgunla\u015F\u0131yor (%${h}) \xB7 Kalan: ${ln(s.remaining)}`:s.state==="withered"?"A\u011Fa\xE7 sulanmay\u0131 bekliyor! Erdem\u2019in yard\u0131m\u0131yla 1 kez \xFCcretsiz canland\u0131rabilirsin.":"A\u011Fac\u0131n verim \xF6mr\xFC tamamland\u0131. Temizleyerek +10 XP kazan ve yeni fidan dik!"}</div>
          </div>
        </div>
        <div class="modal-actions orchard-actions">
          ${s.state==="ready"?`<button id="btn-orchard-harvest" class="primary-btn pulse">\u{1F9FA} Hasat Et (+${c.harvestQty} ${Lt(c,16)})</button>`:""}
          ${s.state==="withered"?`<button id="btn-orchard-revive" class="primary-btn pulse">\u{1F4A7} Erdem'in Yard\u0131m\u0131yla Canland\u0131r (\xDCcretsiz)</button>`:""}
          ${s.state==="spent"||s.state==="withered"?'<button id="btn-orchard-clear" class="secondary-btn">\u{1FA93} Alan\u0131 Temizle (+10 XP)</button>':""}
        </div>
      `}this.showModal(`
      <div class="modal-header orchard-header">
        <h2>\u{1F333} Meyve Bah\xE7esi (Yuva #${e+1})</h2>
        <button class="modal-close" onclick="window.ui.closeModal()">\u2715</button>
      </div>
      <div class="modal-body orchard-body">
        <div class="orchard-tabs">${o}</div>
        ${a}
        ${l}
      </div>
    `),document.querySelectorAll(".orchard-tab").forEach(c=>{c.addEventListener("click",()=>this.openOrchardModal(Number(c.dataset.slot)))}),document.getElementById("btn-orchard-harvest-all")?.addEventListener("click",c=>{let h=this._elementCenter(c.currentTarget),u;if(typeof this.game.harvestAllOrchard=="function")u=this.game.harvestAllOrchard();else{let d=0,f=0,p=[],y=[];for(let m of r){let g=this.game.harvestOrchard(m);g.ok&&(d+=g.qty||1,f+=g.xp||0,g.missions?.length&&p.push(...g.missions),g.ups?.length&&y.push(...g.ups))}u=d>0?{ok:!0,totalQty:d,xp:f,missions:p,ups:y}:{ok:!1,err:"Hasat edilemedi"}}if(u?.ok){ae.harvest();let d=u.totalQty??u.qty??r.length;this.showToast(`Bah\xE7eden +${d} meyve topland\u0131!`,"\u{1F333}\u2728");let f=[{icon:"\u{1F34E}",label:`+${d} Meyve`,tone:"item"}];u.xp&&f.push({icon:"\u2B50",label:`+${u.xp} XP`,tone:"xp"}),this.spawnFloatingReward(h.x,h.y,f),this.updateHUD(),this.openOrchardModal(e),this.announceMissionRewards(u.missions),u.ups?.length&&this.queueLevelUpModal(u.ups)}else this.showToast(u?.err||"Hasat edilemedi","\u26A0\uFE0F",!0)}),document.querySelectorAll(".orchard-plant-btn").forEach(c=>{c.addEventListener("click",()=>{let h=this.game.plantOrchard(e,c.dataset.type);h.ok?(this.showToast(`${Gt[h.type].name} dikildi! \u{1F331}`,Gt[h.type].icon),this.updateHUD(),this.openOrchardModal(e)):this.showToast(h.err,"\u26A0\uFE0F",!0)})}),document.getElementById("btn-orchard-harvest")?.addEventListener("click",c=>{let h=this._elementCenter(c.currentTarget),u=this.game.harvestOrchard(e);u.ok?(this.showToast(`+${u.qty} ${He[u.item].name} topland\u0131!`,He[u.item].icon),this.spawnFloatingReward(h.x,h.y,[{icon:u.item,label:`+${u.qty}`,tone:"item"},...u.xp?[{icon:"\u2B50",label:`+${u.xp} XP`,tone:"xp"}]:[]]),this.updateHUD(),this.openOrchardModal(e),this.announceMissionRewards(u.missions),u.ups?.length&&this.queueLevelUpModal(u.ups)):this.showToast(u.err,"\u26A0\uFE0F",!0)}),document.getElementById("btn-orchard-revive")?.addEventListener("click",()=>{let c=this.game.reviveOrchard(e);c.ok?(this.showToast("Erdem a\u011Fac\u0131 sulay\u0131p canland\u0131rd\u0131! (+2 ekstra hasat \u{1F496})","\u{1F4A7}\u{1F333}"),this.updateHUD(),this.openOrchardModal(e)):this.showToast(c.err,"\u26A0\uFE0F",!0)}),document.getElementById("btn-orchard-clear")?.addEventListener("click",c=>{let h=this._elementCenter(c.currentTarget),u=this.game.clearOrchard(e);u.ok?(this.showToast("Bah\xE7e alan\u0131 temizlendi (+10 XP)","\u{1FA93}"),this.spawnFloatingReward(h.x,h.y,[{icon:"\u2B50",label:"+10 XP",tone:"xp"}]),this.updateHUD(),this.openOrchardModal(e),u.ups?.length&&this.queueLevelUpModal(u.ups)):this.showToast(u.err,"\u26A0\uFE0F",!0)})}showModal(e){let t=document.getElementById("modal-dialog"),n=document.getElementById("modal-backdrop");!t||!n||(t.innerHTML=e,n.classList.remove("hidden"),this.activeModal=t)}closeModal(){let e=document.getElementById("modal-backdrop");if(e&&e.classList.add("hidden"),this.activeModal=null,this.isShowingLevelUp&&(this.isShowingLevelUp=!1,this.levelUpQueue.length>0)){let t=this.levelUpQueue.shift();this.showLevelUpModal(t)}}};var Cd=class{constructor(){this.canvas=document.getElementById("game-canvas"),this.state=this.loadState(),ae.syncSettings(this.state.settings),this.ui=new Jc(this),window.ui=this.ui,this.scene=null,this.camera=null,this.renderer=null,this.dirLight=null,this.hemiLight=null,this.groundMesh=null,this.ezgi=null,this.gofrik=null,this.truck=null,this.feedmill=null,this.bakery=null,this.buildingsMap={},this.boardMesh=null,this.shopMesh=null,this.storageMesh=null,this.riverModel=null,this.bridgeModel=null,this.dogHouse=null,this.visitor=null,this.visitorData=null,this.visitorTimer=22,this.plotMeshes=[],this.cropMeshes=[],this.harvestBadges=[],this.cropMeshByPlot=new Map,this.badgeByPlot=new Map,this.penGroups={},this.orchardMeshes=[],this.lastOrchardStates=[],this.statusBadges=new Map,this.boatModel=null,this.mailbox=null,this.wheelStand=null,this.mysteryBoxMesh=null,this.farmCat=null,this.interactables=[],this.animalMeshes=[],this.animalAnimationMixers=[],this.assetLoader=new Rc,this.lastSeenPaperAt=this.state.newspaper?.refreshedAt||0,this.smokeParticles=[],this.smokeTimer=0,this.lakeFish=null,this.fishTimer=4,this.waterRipples=[],this.fireflies=[],this.flyingItems=[],this.swipeSparkles=[],this.swipeSickle=null,this.swipeComboCount=0,this.clouds=[],this.butterflies=[],this.activeSeedTool=null,this.isHarvestSwiping=!1,this.isPlantSwiping=!1,this.harvestedPlotsThisDrag=new Set,this.plantedPlotsThisDrag=new Set,this.fetchBall=null,this.fetchState=null,this.isNight=!1,this.lastTime=performance.now(),this.lastPlotCheck=0,this.camTarget=new P(-3.5,0,5.5),this.camAngle=Math.PI/4,this.targetCamAngle=Math.PI/4,this.camPitch=.82,this.camDistance=window.innerWidth/window.innerHeight<.72?39:36.5,this.zoomLevel=1,this.camGlide=null,this.isDragging=!1,this.isRotating=!1,this.dragStart={x:0,y:0},this.lastTouchDist=0,this.lastTouchAngle=0,this.initThree(),this.buildWorld(),this.bindInput(),this.startLoop(),setInterval(()=>this.saveState(),3e3),setInterval(()=>{let e=Date.now(),t=this.state.boat?.status,n=this.state.newspaper?.refreshedAt;ma(this.state,e);let s=wn(this.state,e),r=cs(this.state,e);this.updateOpenModalTimers(e,s,r),t!==s.status&&this.ui.activeModal?.querySelector(".boat-status-bar")?this.ui.openBoatModal():n!==r.refreshedAt&&this.ui.activeModal?.querySelector(".newspaper-grid")&&this.ui.openNewspaperModal(),this.refreshMysteryBoxPosition(),this.ui.updateHUD?.()},1e3),this.checkOfflineProgress()}updateOpenModalTimers(e,t,n){let s=this.ui.activeModal;if(!s)return;let r=s.querySelector("[data-boat-timer]");if(r&&t){let l=t.status==="docked"?Math.max(0,t.departsAt-e):Math.max(0,t.arrivesAt-e);r.textContent=ln(l)}let o=s.querySelector("[data-paper-timer]");if(o&&n){let l=Math.max(0,Hr-(e-n.refreshedAt));o.textContent=ln(l)}let a=s.querySelector("[data-truck-timer]");if(a){let l=Math.max(0,(this.state.truck?.backAt||0)-e);a.textContent=l>0?ln(l):"Haz\u0131r!"}}initThree(){this.scene=new yo,this.scene.background=new Ve("#a8dff2"),this.scene.fog=new go("#a8dff2",52,105);let e=window.innerWidth/window.innerHeight;this.camera=new Yt(40,e,.1,140),this.updateCameraTransform(),this.renderer=new wc({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});let t=Math.min(2.25,window.devicePixelRatio||1);this.renderer.setPixelRatio(t),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ll,this.renderer.toneMapping=Jo,this.renderer.toneMappingExposure=1.15,this.hemiLight=new Vo("#ffffff","#557733",.95),this.scene.add(this.hemiLight),this.dirLight=new Ls("#fff5da",1.35),this.dirLight.position.set(25,40,20),this.dirLight.castShadow=!0,this.dirLight.shadow.bias=-3e-4,this.dirLight.shadow.normalBias=.025,this.dirLight.shadow.mapSize.width=2048,this.dirLight.shadow.mapSize.height=2048,this.dirLight.shadow.camera.near=10,this.dirLight.shadow.camera.far=85;let n=25;this.dirLight.shadow.camera.left=-n,this.dirLight.shadow.camera.right=n,this.dirLight.shadow.camera.top=n,this.dirLight.shadow.camera.bottom=-n,this.scene.add(this.dirLight),window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(2.25,window.devicePixelRatio||1)),this.renderer.setSize(window.innerWidth,window.innerHeight)})}updateCameraTransform(){let e=this.camDistance*this.zoomLevel,t=Math.cos(this.camPitch),n=Math.sin(this.camPitch),s=this.camTarget.x+e*t*Math.sin(this.camAngle),r=this.camTarget.y+e*n,o=this.camTarget.z+e*t*Math.cos(this.camAngle);this.camera.position.set(s,r,o),this.camera.lookAt(this.camTarget)}rotateCamera(e){this.camGlide=null,this.targetCamAngle+=e}focusCameraOn(e,t,n=.88,s=null){this.camGlide={target:new P(Math.max(-un.half+2,Math.min(un.half-2,e)),0,Math.max(-un.half+2,Math.min(un.half-2,t))),zoom:typeof n=="number"?Math.max(.55,Math.min(1.85,n)):null,angle:typeof s=="number"?s:null}}centerCamera(){this.focusCameraOn(-3.5,5.5,1,Math.PI/4)}worldToScreen(e){if(!e||!this.camera)return{x:window.innerWidth*.5,y:window.innerHeight*.35};let t=e.clone().project(this.camera);return{x:(t.x*.5+.5)*window.innerWidth,y:(-t.y*.5+.5)*window.innerHeight}}buildWorld(){let e=un.half*2+24,t=new ts(e,e);t.rotateX(-Math.PI/2);let n=Sg(),s=new rn({map:n,color:"#ffffff",roughness:.96}),r=new N(t,s);r.name="FarmGround",r.receiveShadow=!0,this.scene.add(r),this.groundMesh=r;let o=new ts(ee.road.w,e);o.rotateX(-Math.PI/2);let a=Eg(),l=new rn({map:a,color:"#ffffff",roughness:.95}),c=new N(o,l);c.position.set(ee.road.x,.02,0),c.receiveShadow=!0,this.scene.add(c),this.scene.add(Jg());let h=Ad(5.2);h.position.set(-7.6,0,-4.5),h.rotation.y=Math.PI/2,this.scene.add(h);let u=Ad(5.2);u.position.set(-7.6,0,1.8),u.rotation.y=Math.PI/2,this.scene.add(u),[[-7.2,-.5,"daisy"],[6.8,1.8,"poppy"],[1.5,3.8,"daisy"],[5.5,4.2,"poppy"],[-12.5,3.5,"daisy"],[13.5,11.8,"poppy"]].forEach(([C,k,O])=>{let I=jg(O);I.position.set(C,0,k),this.scene.add(I)});let f=Ag(),p=new Re;p.name="FarmHouse",p.add(f),p.position.set(ee.house.x,0,ee.house.z),this.scene.add(p),this.installBuildingModel("farm-house.glb",p,f,6.2,4.4);let y=ee.bdayGift||{x:ee.house.x+3.9,z:ee.house.z+1.8},m=Tg();m.position.set(y.x,0,y.z),this.scene.add(m),this.registerInteractable(m,()=>{this.focusCameraOn(y.x,y.z,.88),this.ui.openBirthdayModal()});let g=Rg();this.feedmill=new Re,this.feedmill.name="FeedmillBuilding",this.feedmill.add(g),this.feedmill.position.set(ee.feedmill.x,0,ee.feedmill.z),this.feedmill.userData.update=C=>{g.userData.update?.(C),this.feedmillBlades&&(this.feedmillBlades.rotation.z+=C*1.25)},this.scene.add(this.feedmill),this.installBuildingModel("tower-windmill.glb",this.feedmill,g,4.8,6.8).then(C=>{C&&C.traverse(k=>{!this.feedmillBlades&&/blade/i.test(k.name)&&(this.feedmillBlades=k)})}),this.buildingsMap.feedmill=this.feedmill,this.registerInteractable(this.feedmill,()=>{this.focusCameraOn(ee.feedmill.x,ee.feedmill.z,.9),this.ui.openBuildingModal("feedmill")}),this.bakery=Cg(),this.bakery.position.set(ee.bakery.x,0,ee.bakery.z),this.scene.add(this.bakery),this.buildingsMap.bakery=this.bakery,this.registerInteractable(this.bakery,()=>{this.focusCameraOn(ee.bakery.x,ee.bakery.z,.9),this.ui.openBuildingModal("bakery")});let _=Ig(),S=new Re;S.name="DairyBuilding",S.add(_),S.position.set(ee.dairy.x,0,ee.dairy.z),this.scene.add(S),this.installBuildingModel("dairy-house.glb",S,_,4.2,5.2),this.buildingsMap.dairy=S,this.registerInteractable(S,()=>{this.focusCameraOn(ee.dairy.x,ee.dairy.z,.9),this.ui.openBuildingModal("dairy")});let v=Pg();v.position.set(ee.candy.x,0,ee.candy.z),this.scene.add(v),this.buildingsMap.candy=v,this.registerInteractable(v,()=>{this.focusCameraOn(ee.candy.x,ee.candy.z,.9),this.ui.openBuildingModal("candy")});let T=Lg(),E=new Re;E.name="StorageBuilding",E.add(T),E.position.set(ee.storage.x,0,ee.storage.z),this.scene.add(E),this.storageMesh=E,Promise.all([this.loadFarmModel("big-barn.glb"),this.loadFarmModel("storage-silo.glb")]).then(([C,k])=>{let O=!1;if(C){let I=this.fitFarmModel(C.scene,3.6,3.8);I.position.x-=.45,E.add(I),O=!0}if(k){let I=this.fitFarmModel(k.scene,2.2,5.2);I.position.x+=1.55,I.position.z-=.55,E.add(I),O=!0}O&&(T.visible=!1)}),this.registerInteractable(E,()=>{this.focusCameraOn(ee.storage.x,ee.storage.z,.9),this.ui.openStorageModal()});let x=Dg();x.position.set(ee.board.x,0,ee.board.z),this.scene.add(x),this.boardMesh=x,this.registerInteractable(x,()=>{this.focusCameraOn(ee.board.x,ee.board.z,.9),this.ui.openOrderBoardModal()});let M=kg();this.truck=new Re,this.truck.name="DeliveryTruck",this.truck.add(M),this.truckFallback=M,this.truckWheels=[],this.truck.position.set(ee.truck.x,0,ee.truck.z),this.scene.add(this.truck),this.loadFarmModel("delivery-truck.glb").then(C=>{if(!C)return;let k=this.fitFarmModel(C.scene,4);k.updateMatrixWorld(!0);let O=[];k.traverse(I=>{/wheel/i.test(I.name)&&!O.some(F=>F===I.parent)&&O.push(I)}),O.forEach(I=>{let F=new Jt().setFromObject(I);if(F.isEmpty())return;let W=F.getCenter(new P),H=k.worldToLocal(W.clone()),te=new Re;te.position.copy(H),k.add(te),te.updateMatrixWorld(!0),te.attach(I),this.truckWheels.push(te)}),this.truck.add(k),M.visible=!1,this.truckModel=k}),this.registerInteractable(this.truck,()=>{this.focusCameraOn(ee.board.x,ee.board.z,.9),this.ui.openOrderBoardModal()});let L=zg();L.position.set(ee.shop.x,0,ee.shop.z),this.scene.add(L),this.shopMesh=L,this.registerInteractable(L,()=>{this.focusCameraOn(ee.shop.x,ee.shop.z,.9),this.ui.openShopModal()}),this.riverModel=Ng(),this.scene.add(this.riverModel),this.riverModel.userData?.fishingGroup&&this.registerInteractable(this.riverModel.userData.fishingGroup,()=>{this.focusCameraOn(ee.dock.x-3,ee.dock.z,.88),this.ui.openFishingModal()}),this.riverModel.userData?.dockGroup&&this.registerInteractable(this.riverModel.userData.dockGroup,()=>{this.focusCameraOn(ee.boat.x,ee.boat.z-1.5,.88),this.ui.openBoatModal()}),this.registerInteractable(this.riverModel,()=>{this.focusCameraOn(ee.dock.x-2,ee.dock.z+1,.92),this.ui.openFishingModal()}),this.bridgeModel=Ug(),this.scene.add(this.bridgeModel),Object.keys(ee.pens).forEach(C=>{let k=ee.pens[C],O=new Re;O.position.set(k.x,0,k.z),O.visible=!0,this.penGroups[C]=O,O.add(Bg(k.w,k.d));let I=new ke(k.w,1.4,k.d),F=new N(I,new Ht({visible:!1}));F.position.y=.7,O.add(F);let W=Hg(C),te={chicken:{x:-.4,z:1.15,r:.3},cow:{x:.3,z:1.7,r:.55},sheep:{x:.1,z:1.65,r:-.45},pig:{x:0,z:.7,r:.4}}[C]||{x:0,z:.8,r:0};W.position.set(te.x,0,te.z),W.rotation.y=te.r,O.add(W),this.animalMeshes.push(W),this.loadFarmModel(C==="pig"?"pig-v2.glb":`${C}.glb`).then(Q=>this.installAnimalModel(C,O,W,Q)),this.scene.add(O);let Z={chicken:{file:"chicken-coop.glb",footprint:2.4,maxH:2.1,offsetZ:-1.25},cow:{file:"cow-barn.glb",footprint:3.1,maxH:2.8,offsetZ:-1.35},sheep:{file:"sheep-shelter.glb",footprint:3,maxH:2.6,offsetZ:-1.3}}[C];Z&&this.installBuildingModel(Z.file,O,null,Z.footprint,Z.maxH).then(Q=>{Q&&(Q.position.z+=Z.offsetZ)}),this.registerInteractable(O,()=>{this.focusCameraOn(k.x,k.z,.88),this.ui.openPenModal(C)})}),this.rebuildPlots(),this.buildNature(),this.spawnCharacters(),this.dogHouse=Vg();let A=ee.dogHouse||{x:ee.house.x-4.3,z:ee.house.z+1};this.dogHouse.position.set(A.x,0,A.z),this.scene.add(this.dogHouse),this.registerInteractable(this.dogHouse,()=>{this.focusCameraOn(A.x,A.z,.85),this.ui.openGofrikModal()}),this.boatModel=t0(),this.boatModel.position.set(ee.boat.x,0,Xt(ee.boat.x)),this.scene.add(this.boatModel),this.registerInteractable(this.boatModel,()=>{this.focusCameraOn(ee.boat.x,ee.boat.z-1.5,.88),this.ui.openBoatModal()}),this.mailbox=i0(),this.mailbox.position.set(ee.mailbox.x,0,ee.mailbox.z),this.scene.add(this.mailbox),this.registerInteractable(this.mailbox,()=>{this.lastSeenPaperAt=this.state.newspaper?.refreshedAt||Date.now(),this.updateStatusBadges(),this.focusCameraOn(ee.mailbox.x,ee.mailbox.z,.88),this.ui.openNewspaperModal()}),this.wheelStand=s0(),this.wheelStand.position.set(ee.wheelStand.x,0,ee.wheelStand.z),this.wheelStand.rotation.y=Math.PI/5,this.scene.add(this.wheelStand),this.registerInteractable(this.wheelStand,()=>{this.focusCameraOn(ee.wheelStand.x,ee.wheelStand.z,.88),this.ui.openWheelModal()}),this.mysteryBoxMesh=r0(),this.scene.add(this.mysteryBoxMesh),this.registerInteractable(this.mysteryBoxMesh,()=>this.collectMysteryBox()),this.refreshMysteryBoxPosition(),this.farmCat=o0(),this.farmCat.position.set(ee.catSpot.x,0,ee.catSpot.z),this.scene.add(this.farmCat),this.registerInteractable(this.farmCat,()=>this.interactWithCat()),this.rebuildOrchard(),this.initStatusBadges(),this.initPolishVisuals()}initPolishVisuals(){this.lakeFish=$g(),this.lakeFish.visible=!1,this.scene.add(this.lakeFish);let e=new Qe(.07,6,6),t=new Ht({color:13041408});for(let r=0;r<18;r++){let o=new N(e,t);o.position.set((Math.random()-.5)*36,.8+Math.random()*2.2,(Math.random()-.5)*36),o.visible=this.isNight,o.userData={baseX:o.position.x,baseY:o.position.y,baseZ:o.position.z,phase:Math.random()*Math.PI*2,speed:.9+Math.random()*1.1},this.scene.add(o),this.fireflies.push(o)}[{x:-26,y:19,z:-16,s:1.15,spd:.75},{x:-9,y:22,z:9,s:.95,spd:.6},{x:14,y:20,z:-10,s:1.3,spd:.8},{x:29,y:23,z:12,s:.85,spd:.9}].forEach(r=>{let o=Kg();o.position.set(r.x,r.y,r.z),o.scale.setScalar(r.s),o.userData={speed:r.spd},this.scene.add(o),this.clouds.push(o)}),[{x:-2,y:.2,z:1.5,color:"#ffeaa7"},{x:2.2,y:.2,z:2.8,color:"#74b9ff"},{x:-5.5,y:.2,z:-1.2,color:"#fd79a8"},{x:-.5,y:.2,z:-4.5,color:"#a29bfe"}].forEach(r=>{let o=Qg(r.color);o.position.set(r.x,r.y,r.z),o.userData.basePos.set(r.x,r.y,r.z),this.scene.add(o),this.butterflies.push(o)})}buildNature(){[[-21,-21],[-16,-21],[-10,-21],[-4,-21],[3,-21],[10,-21],[17,-21],[23,-19],[22,-13],[22,-6],[22,1],[22,8],[22,13],[-24,24.4],[-14,24.2],[-7,24.8],[0,24.2],[7,24.8],[15,24.2],[21,24.5],[-24,-15],[-24,-8],[-24,-1],[-24,6],[-24,13]].forEach(([t,n],s)=>{let r=s%3===0?"pine":"apple",o=Gg(r);o.position.set(t,0,n),o.rotation.y=s*.7,this.scene.add(o)}),this.state.decor.forEach(t=>{let n=Td(t.type);n.position.set(t.x,0,t.z),n.rotation.y=t.rot*(Math.PI/2),this.scene.add(n)})}rebuildPlots(){let e=new Set([...this.plotMeshes,...this.cropMeshes.map(n=>n.mesh),...this.harvestBadges]);e.forEach(n=>this.scene.remove(n)),this.interactables=this.interactables.filter(n=>!e.has(n)),this.plotMeshes=[],this.cropMeshes=[],this.harvestBadges=[],this.cropMeshByPlot.clear(),this.badgeByPlot.clear();let t=Date.now();this.state.plots.forEach((n,s)=>{let r=as(s),o=Og();o.position.set(r.x,0,r.z),o.userData.plotIndex=s,this.scene.add(o),this.plotMeshes.push(o),this.registerInteractable(o,()=>this.onPlotClick(s)),n.crop&&this._attachPlotCropVisual(s,n.crop,Ln(this.state,s,t))})}_attachPlotCropVisual(e,t,n){let s=as(e),r=Fg(t,n.progress);r.position.set(s.x,.12,s.z),r.userData.plotIndex=e,this.scene.add(r);let o={idx:e,mesh:r,crop:t};if(this.cropMeshes.push(o),this.cropMeshByPlot.set(e,o),this.registerInteractable(r,()=>this.onPlotClick(e)),n.state==="ready"){let a=wd();a.position.set(s.x,1.6,s.z),a.userData.plotIndex=e,this.scene.add(a),this.harvestBadges.push(a),this.badgeByPlot.set(e,a),this.registerInteractable(a,()=>this.onPlotClick(e))}}updatePlotVisual(e){let t=this.cropMeshByPlot.get(e);t&&(this.scene.remove(t.mesh),this.interactables=this.interactables.filter(r=>r!==t.mesh),this.cropMeshes=this.cropMeshes.filter(r=>r!==t),this.cropMeshByPlot.delete(e));let n=this.badgeByPlot.get(e);n&&(this.scene.remove(n),this.interactables=this.interactables.filter(r=>r!==n),this.harvestBadges=this.harvestBadges.filter(r=>r!==n),this.badgeByPlot.delete(e));let s=this.state.plots[e];if(s&&s.crop){let r=Ln(this.state,e,Date.now());this._attachPlotCropVisual(e,s.crop,r)}}spawnCharacters(){this.ezgi=Ed(this.state.look),this.ezgi.position.set(-6,0,-2),this.scene.add(this.ezgi),this.gofrik=wg(),this.gofrik.position.set(-4.5,0,-1.8),this.scene.add(this.gofrik),this.registerInteractable(this.gofrik,()=>this.ui.openGofrikModal())}bindInput(){let e=this.canvas,t=new Zo,n=new de,s=new Nn(new P(0,1,0),-.65),r=new P,o=f=>{let p=f.touches?f.touches[0]:f;return{x:p.clientX,y:p.clientY}},a=(f,p)=>Math.atan2(p.clientY-f.clientY,p.clientX-f.clientX),l=f=>{this.isHarvestSwiping&&(this.swipeSickle||(this.swipeSickle=Xg(),this.scene.add(this.swipeSickle)),n.x=f.x/window.innerWidth*2-1,n.y=-(f.y/window.innerHeight)*2+1,t.setFromCamera(n,this.camera),t.ray.intersectPlane(s,r)&&(this.swipeSickle.visible=!0,this.swipeSickle.position.copy(r),this.swipeSickle.rotation.y=this.camAngle+Math.sin(performance.now()*.025)*.45))},c=f=>{n.x=f.x/window.innerWidth*2-1,n.y=-(f.y/window.innerHeight)*2+1,t.setFromCamera(n,this.camera);let p=[...this.plotMeshes,...this.cropMeshes.map(m=>m.mesh),...this.harvestBadges],y=t.intersectObjects(p,!0);if(y.length>0){let m=y[0].object;for(;m&&m.userData.plotIndex===void 0&&m.parent;)m=m.parent;if(m&&m.userData.plotIndex!==void 0)return m.userData.plotIndex}return null},h=f=>{if(ae.unlock(),this.camGlide=null,f.touches&&f.touches.length===2){let m=f.touches[0],g=f.touches[1];this.lastTouchDist=Math.hypot(m.clientX-g.clientX,m.clientY-g.clientY),this.lastTouchAngle=a(m,g),this.isDragging=!1,this.isRotating=!0,this.isHarvestSwiping=!1,this.isPlantSwiping=!1,this.swipeSickle&&(this.swipeSickle.visible=!1),f.cancelable&&f.preventDefault();return}if(f.button===2){this.isRotating=!0,this.isDragging=!1;let m=o(f);this.dragStart=m;return}let p=o(f),y=c(p);if(y!==null){let m=this.state,g=m.plots[y],_=Date.now();if(Ln(m,y,_).state==="ready"){this.isHarvestSwiping=!0,this.isDragging=!1,this.swipeComboCount=0,this.harvestedPlotsThisDrag.clear(),this.harvestedPlotsThisDrag.add(y),l(p),this.harvestPlot(y),f.cancelable&&f.preventDefault();return}else if(this.activeSeedTool&&!g.crop){this.isPlantSwiping=!0,this.isDragging=!1,this.swipeComboCount=0,this.plantedPlotsThisDrag.clear(),this.plantedPlotsThisDrag.add(y),this.plantCrop(y,this.activeSeedTool),f.cancelable&&f.preventDefault();return}}this.isDragging=!0,this.isRotating=!1,this.dragStart=p,this.pointerDownPos={...p}},u=f=>{if(f.touches&&f.touches.length===2){let E=f.touches[0],x=f.touches[1],M=Math.hypot(E.clientX-x.clientX,E.clientY-x.clientY),L=a(E,x);if(this.lastTouchDist>0){let C=M/this.lastTouchDist;this.adjustZoom(C>1?-.035:.035)}let A=L-this.lastTouchAngle;Math.abs(A)<1&&(this.targetCamAngle+=A*1.5),this.lastTouchDist=M,this.lastTouchAngle=L,f.cancelable&&f.preventDefault();return}if(this.isRotating){let E=o(f),x=E.x-this.dragStart.x;this.targetCamAngle+=x*.01,this.dragStart=E,f.cancelable&&f.preventDefault();return}let p=o(f);if(this.isHarvestSwiping){l(p);let E=c(p);E!==null&&!this.harvestedPlotsThisDrag.has(E)&&Ln(this.state,E,Date.now()).state==="ready"&&(this.harvestedPlotsThisDrag.add(E),this.harvestPlot(E)),f.cancelable&&f.preventDefault();return}if(this.isPlantSwiping&&this.activeSeedTool){let E=c(p);E!==null&&!this.plantedPlotsThisDrag.has(E)&&(this.state.plots[E].crop||(this.plantedPlotsThisDrag.add(E),this.plantCrop(E,this.activeSeedTool))),f.cancelable&&f.preventDefault();return}if(!this.isDragging)return;let y=p.x-this.dragStart.x,m=p.y-this.dragStart.y,g=Math.cos(this.camAngle),_=-Math.sin(this.camAngle),S=-Math.sin(this.camAngle),v=-Math.cos(this.camAngle),T=.035*this.zoomLevel;this.camTarget.x+=(-y*g+m*S)*T,this.camTarget.z+=(-y*_+m*v)*T,this.camTarget.x=Math.max(-un.half+2,Math.min(un.half-2,this.camTarget.x)),this.camTarget.z=Math.max(-un.half+2,Math.min(un.half-2,this.camTarget.z)),this.dragStart=p,f.cancelable&&f.preventDefault()},d=f=>{if(this.isHarvestSwiping=!1,this.isPlantSwiping=!1,this.swipeComboCount=0,this.swipeSickle&&(this.swipeSickle.visible=!1),this.harvestedPlotsThisDrag.clear(),this.plantedPlotsThisDrag.clear(),this.isDragging&&this.pointerDownPos){let p=o(f.changedTouches?f.changedTouches[0]:f);if(Math.hypot(p.x-this.pointerDownPos.x,p.y-this.pointerDownPos.y)<10){n.x=p.x/window.innerWidth*2-1,n.y=-(p.y/window.innerHeight)*2+1,t.setFromCamera(n,this.camera);let m=t.intersectObjects(this.interactables,!0);if(m.length>0){let g=m[0].object;for(;g&&!g.userData.onClick&&g.parent;)g=g.parent;g&&g.userData.onClick&&g.userData.onClick()}else if(this.groundMesh){let g=t.intersectObjects([this.groundMesh]);if(g.length>0){let _=g[0].point;this.moveEzgiTo(_.x,_.z)}}}}this.isDragging=!1,this.isRotating=!1,this.lastTouchDist=0};e.addEventListener("mousedown",h),window.addEventListener("mousemove",u),window.addEventListener("mouseup",d),e.addEventListener("contextmenu",f=>f.preventDefault()),e.addEventListener("touchstart",h,{passive:!1}),window.addEventListener("touchmove",u,{passive:!1}),window.addEventListener("touchend",d),e.addEventListener("wheel",f=>{this.camGlide=null,this.adjustZoom(f.deltaY>0?.08:-.08)},{passive:!0})}adjustZoom(e){this.zoomLevel=Math.max(.55,Math.min(1.85,this.zoomLevel+e))}registerInteractable(e,t){e.userData.onClick=t,this.interactables.includes(e)||this.interactables.push(e)}startLoop(){let e=t=>{requestAnimationFrame(e);let n=Math.min(.1,(t-this.lastTime)/1e3);if(this.lastTime=t,this.camGlide){let s=1-Math.exp(-8*n);this.camTarget.lerp(this.camGlide.target,s),typeof this.camGlide.zoom=="number"&&(this.zoomLevel=Hi.lerp(this.zoomLevel,this.camGlide.zoom,s)),typeof this.camGlide.angle=="number"&&(this.targetCamAngle=Hi.lerp(this.targetCamAngle,this.camGlide.angle,s));let r=this.camTarget.distanceTo(this.camGlide.target),o=typeof this.camGlide.zoom!="number"||Math.abs(this.zoomLevel-this.camGlide.zoom)<.01;r<.05&&o&&(this.camTarget.copy(this.camGlide.target),typeof this.camGlide.zoom=="number"&&(this.zoomLevel=this.camGlide.zoom),this.camGlide=null)}if(this.camAngle=Hi.lerp(this.camAngle,this.targetCamAngle,.14),this.updateCameraTransform(),t-this.lastPlotCheck>500&&(this.lastPlotCheck=t,this.checkWorldTimers()),this.harvestBadges.forEach(s=>s.userData.update?.(n)),this.statusBadges.forEach(s=>{s.badge.visible&&s.badge.userData.update?.(n)}),this.updateSwipeSparkles(n),this.riverModel?.userData?.update?.(n),this.ezgiTarget){let s=this.ezgiTarget.x-this.ezgi.position.x,r=this.ezgiTarget.z-this.ezgi.position.z,o=Math.hypot(s,r);if(o>.15){let a=4.2*n;this.ezgi.position.x+=s/o*a,this.ezgi.position.z+=r/o*a,this.ezgi.rotation.y=Math.atan2(s,r),this.ezgi.userData.isWalking=!0}else this.ezgiTarget=null,this.ezgi.userData.isWalking=!1}if(this.ezgi?.userData.update?.(n),this.ezgi&&this.gofrik&&!this.fetchState){let s=this.ezgi.position.x-Math.sin(this.ezgi.rotation.y)*1.2,r=this.ezgi.position.z-Math.cos(this.ezgi.rotation.y)*1.2,o=Math.hypot(s-this.gofrik.position.x,r-this.gofrik.position.z);if(o>.4){let a=4*n;this.gofrik.position.x+=(s-this.gofrik.position.x)/o*a,this.gofrik.position.z+=(r-this.gofrik.position.z)/o*a,this.gofrik.rotation.y=Math.atan2(s-this.gofrik.position.x,r-this.gofrik.position.z),this.gofrik.userData.isMoving=!0}else this.gofrik.userData.isMoving=!1}this.gofrik?.userData.update?.(n),this.feedmill?.userData.update?.(n),this.bakery?.userData.update?.(n),this.animalMeshes.forEach(s=>s.userData.update?.(n)),this.animalAnimationMixers.forEach(s=>s.update(n)),this.cropMeshes.forEach(s=>s.mesh.userData.update?.(n)),this.clouds.forEach(s=>{s.position.x+=s.userData.speed*n,s.position.x>38&&(s.position.x=-38)}),this.butterflies.forEach(s=>s.userData.update?.(n)),this.updateSmoke(n),this.updateLakeFish(n),this.updateFireflies(n),this.updateFlyingItems(n),this.updateTownVisitor(n),this.updateDeliveryTruck(n),this.updateHayDayWorld(n),this.updateFetchGame(n),this.renderer.render(this.scene,this.camera)};requestAnimationFrame(e)}_bridgeHeightAt(e,t){if(Math.abs(e-ee.road.x)<2.2&&t>=14.6&&t<=23){if(this.bridgeModel?.userData?.archHeightAt)return this.bridgeModel.userData.archHeightAt(t);let n=(t-14.6)/(23-14.6);return Math.sin(n*Math.PI)*.45}return 0}updateDeliveryTruck(e=0){if(!this.truck)return;let t=Date.now(),n=this.state.truck.backAt-Vc;if(!(this.state.truck.backAt>t)){this.truck.visible=!0,this.truck.position.set(ee.truck.x,0,ee.truck.z);return}this.truck.visible=!0;let r=Hi.clamp((t-n)/Vc,0,1),o=r<.5?r*2:(1-r)*2,a=o*o*(3-2*o),l=ee.truck.z+a*19,c=this._bridgeHeightAt(ee.truck.x,l),h=r<.5?1:-1;this.truckWheels?.forEach(u=>{u.rotation.x+=h*e*7}),this.truck.position.set(ee.truck.x,c,l)}loadFarmModel(e){let t=new URL(`./assets/${e}`,window.location.href).href;return new Promise(n=>{this.assetLoader.load(t,n,void 0,s=>{console.warn(`\xC7iftlik modeli y\xFCklenemedi (${e}); varsay\u0131lan model kullan\u0131lacak.`,s),n(null)})})}installBuildingModel(e,t,n,s,r=s*1.15){return this.loadFarmModel(e).then(o=>{if(!o)return null;let a=this.fitFarmModel(o.scene,s,r);return t.add(a),n&&(n.visible=!1),a})}fitFarmModel(e,t,n=t*1.15){e.updateMatrixWorld(!0);let r=new Jt().setFromObject(e).getSize(new P),o=Math.max(r.x,r.z,.001),a=t/o,l=n/Math.max(r.y,.001);e.scale.setScalar(Math.min(a,l)),e.updateMatrixWorld(!0);let c=new Jt().setFromObject(e),h=c.getCenter(new P);return e.position.x-=h.x,e.position.z-=h.z,e.position.y-=c.min.y,e.traverse(u=>{if(!u.isMesh)return;u.castShadow=!0,u.receiveShadow=!0,(Array.isArray(u.material)?u.material:[u.material]).forEach(f=>{"roughness"in f&&(f.roughness=Math.max(f.roughness??0,.62)),"metalness"in f&&(f.metalness=0)})}),e}installAnimalModel(e,t,n,s){if(!s)return;let o={chicken:{targetHeight:.72,footprintLimit:1.05,x:-.35,z:1.15,rotY:.35},cow:{targetHeight:1.55,footprintLimit:2,x:.45,z:1.55,rotY:.85},sheep:{targetHeight:1.05,footprintLimit:1.4,x:.15,z:1.55,rotY:-.65},pig:{targetHeight:.92,footprintLimit:1.35,x:0,z:.75,rotY:.45}}[e]||{targetHeight:1.2,footprintLimit:1.8,x:0,z:.8,rotY:0},a=s.scene;a.updateMatrixWorld(!0);let l=new Jt().setFromObject(a).getSize(new P),c=Math.max(l.x,l.z,.001),h=o.targetHeight/Math.max(l.y,.001),u=o.footprintLimit/c;a.scale.setScalar(Math.min(h,u)),a.updateMatrixWorld(!0);let d=new Jt().setFromObject(a),f=d.getCenter(new P);a.position.set(-f.x,-d.min.y,-f.z),a.traverse(m=>{if(!m.isMesh)return;m.castShadow=!0,m.receiveShadow=!0,(Array.isArray(m.material)?m.material:[m.material]).forEach(_=>{"roughness"in _&&(_.roughness=Math.max(_.roughness??0,.6)),"metalness"in _&&(_.metalness=0)})});let p=s.animations?.find(m=>/(^|\|)idle(?:_\d+)?$/i.test(m.name));if(p){let m=new Yo(a);m.clipAction(p).play(),this.animalAnimationMixers.push(m)}let y=new Re;y.add(a),y.position.set(o.x,0,o.z),y.rotation.y=o.rotY,n.visible=!1,t.add(y)}initStatusBadges(){let e=(t,n,s,r=3.2)=>{if(!n)return;let o=Sd(s);o.position.set(0,r,0),o.visible=!1,n.add(o),this.statusBadges.set(t,{badge:o,kind:s,target:n})};e("feedmill",this.buildingsMap.feedmill,"ready",6.4),e("bakery",this.buildingsMap.bakery,"ready",4.3),e("dairy",this.buildingsMap.dairy,"ready",4.8),e("candy",this.buildingsMap.candy,"ready",4.3),e("board",this.boardMesh,"ready",2.8),e("shop",this.shopMesh,"ready",3.4),e("boat",this.boatModel,"boat",3.4),e("mailbox",this.mailbox,"mail",2),e("wheel",this.wheelStand,"wheel",3.1);for(let t of Object.keys(this.penGroups))e(`pen_${t}_ready`,this.penGroups[t],"ready",3.1),e(`pen_${t}_feed`,this.penGroups[t],"feed",2.9);this.updateStatusBadges()}updateStatusBadges(){let e=this.state,t=Date.now(),n=(u,d)=>{let f=this.statusBadges.get(u);f&&(f.badge.visible=!!d)};for(let u of["feedmill","bakery","dairy","candy"]){let d=e.buildings[u]?.owned;n(u,d&&$c(e,u,t).done>0)}for(let u of Object.keys(this.penGroups)){let d=e.pens[u];if(!d?.owned){n(`pen_${u}_ready`,!1),n(`pen_${u}_feed`,!1);continue}let f=d.animals.some((m,g)=>yi(e,u,g,t).state==="ready"),p=d.animals.some((m,g)=>yi(e,u,g,t).state==="hungry"),y=Vt(e,Tt[u].feed)>0;n(`pen_${u}_ready`,f),n(`pen_${u}_feed`,!f&&p&&y)}let s=wn(e,t),r=e.level>=an&&s.status==="docked"&&(s.crates.every(u=>u.filled)||s.crates.some(u=>!u.filled&&Vt(e,u.k)>=u.q));n("boat",r);let o=cs(e,t),a=Array.isArray(o.listings)&&o.listings[0]&&!o.listings[0].sold,l=o.refreshedAt>this.lastSeenPaperAt;n("mailbox",a||l),n("wheel",Wr(e,t));let c=Array.isArray(e.orders)&&e.orders.some((u,d)=>Qm(e,d,t));n("board",c);let h=Array.isArray(e.shop?.slots)&&e.shop.slots.some((u,d)=>Vr(e,d,t).state==="sold");n("shop",h)}checkWorldTimers(){let e=Date.now();this.state.plots.forEach((n,s)=>{n.crop&&Ln(this.state,s,e).state==="ready"&&!this.badgeByPlot.has(s)&&this.updatePlotVisual(s)});let t=!1;on.forEach((n,s)=>{let r=zi(this.state,s,e);this.lastOrchardStates[s]!==r.state&&(t=!0)}),t&&this.rebuildOrchard(),this.updateStatusBadges()}checkCropsGrowth(){this.checkWorldTimers()}spawnSwipeSparkles(e,t,n=5){for(let s=0;s<n;s++){let r=e0();r.position.set(e+(Math.random()-.5)*.8,.35+Math.random()*.4,t+(Math.random()-.5)*.8),this.scene.add(r),this.swipeSparkles.push({mesh:r,vx:(Math.random()-.5)*1.6,vy:1.4+Math.random()*1.4,vz:(Math.random()-.5)*1.6,t:0,life:.55+Math.random()*.25})}}updateSwipeSparkles(e){for(let t=this.swipeSparkles.length-1;t>=0;t--){let n=this.swipeSparkles[t];n.t+=e;let s=n.t/n.life;s>=1?(this.scene.remove(n.mesh),this.swipeSparkles.splice(t,1)):(n.mesh.position.x+=n.vx*e,n.mesh.position.y+=n.vy*e,n.mesh.position.z+=n.vz*e,n.vy-=3.2*e,n.mesh.rotation.y+=e*8,n.mesh.scale.setScalar(Math.max(.01,1-s)))}}syncAudioSettings(){ae.syncSettings(this.state.settings)}handleActionFeedback(e,t=null,{uiHandled:n=!1,skipFloat:s=!1}={}){if(!(!e||!e.ok)){if(!n&&!s){let r=t?this.worldToScreen(t):null,o=[];e.coins&&o.push({icon:"\u{1FA99}",label:`+${e.coins}`,tone:"coin"}),e.gems&&o.push({icon:"\u{1F48E}",label:`+${e.gems}`,tone:"gem"}),e.xp&&o.push({icon:"\u2B50",label:`+${e.xp} XP`,tone:"xp"}),e.item&&e.qty&&o.push({icon:e.item,label:`+${e.qty}`,tone:"item"}),Array.isArray(e.got)&&e.got.forEach(a=>o.push({icon:a.item,label:`+${a.qty}`,tone:"item"})),o.length&&this.ui.spawnFloatingReward?.(r?.x,r?.y,o)}e.missions?.length&&(ae.missionComplete?.(),n||this.ui.announceMissionRewards?.(e.missions)),e.ups?.length&&(ae.levelUp?.(),n||(typeof this.ui.queueLevelUpModal=="function"?this.ui.queueLevelUpModal(e.ups):e.ups.forEach(r=>this.ui.showLevelUpToast?.(r))),this.state.settings?.shake!==!1&&(this.camTarget.y=.25,setTimeout(()=>{this.camTarget.y=0},160)))}}onPlotClick(e){let t=this.state,n=t.plots[e],s=Date.now(),r=as(e);if(this.moveEzgiTo(r.x+.8,r.z+.8),n.crop)Ln(t,e,s).state==="ready"?this.harvestPlot(e):(ae.click(),this.ui.showCropProgressModal(e));else{if(this.activeSeedTool){this.plantCrop(e,this.activeSeedTool);return}ae.click(),this.ui.showSeedWheel(e,r)}}harvestPlot(e){let t=this.state,n=t.plots[e];if(!n||!n.crop)return;let s=Gm(t,e,Date.now());if(s.ok){ae.harvest(this.swipeComboCount),this.swipeComboCount++;let r=as(e),o=xa(s.item);o.position.set(r.x,.4,r.z),this.scene.add(o),this.flyingItems.push({mesh:o,startX:r.x,startY:.4,startZ:r.z,peakY:2.5+Math.random()*.4,t:0,life:.9}),this.spawnSwipeSparkles(r.x,r.z,5),this.ui.showToast(`${Bt[s.item].name||s.item} topland\u0131! (+${s.qty}) \u{1F33E}\u2728`,"\u{1F9FA}"),this.updatePlotVisual(e),this.ui.updateHUD(),this.handleActionFeedback(s,new P(r.x,1.2,r.z)),this.updateStatusBadges()}else this.ui.showToast(s.err||"Ambar dolu olabilir!","\u26A0\uFE0F",!0)}plantCrop(e,t){let n=zm(this.state,e,t,Date.now());if(n.ok){ae.plant(this.swipeComboCount),this.swipeComboCount++;let s=as(e);if(this.spawnSwipeSparkles(s.x,s.z,3),this.updatePlotVisual(e),this.ui.updateHUD(),this.activeSeedTool){let r=Bt[this.activeSeedTool]?.seed||0;(!this.state.plots.some(a=>!a.crop)||this.state.coins<r)&&this.stopPlantingMode()}}else this.activeSeedTool&&(this.ui.showToast(n.err||"Ekilemedi","\u26A0\uFE0F",!0),this.stopPlantingMode());return n}stopPlantingMode(){this.activeSeedTool=null,this.isPlantSwiping=!1,this.ui?.stopPlantingMode?.()}harvestAllReadyPlots(){let e=Vm(this.state,Date.now());if(e.ok){ae.harvest(Math.min(6,e.count));let t=0,n=0;e.harvested.forEach(o=>{let a=as(o.idx);t+=a.x,n+=a.z;let l=xa(o.item);l.position.set(a.x,.4,a.z),this.scene.add(l),this.flyingItems.push({mesh:l,startX:a.x,startY:.4,startZ:a.z,peakY:2.5+Math.random()*.4,t:0,life:.9}),this.spawnSwipeSparkles(a.x,a.z,3),this.updatePlotVisual(o.idx)});let s=t/e.harvested.length,r=n/e.harvested.length;this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(e,new P(s,1.3,r),{skipFloat:!0}),this.updateStatusBadges()}else this.ui.showToast(e.err||"Haz\u0131r ekin yok","\u26A0\uFE0F",!0);return e}buyPlot(){let e=Xc(this.state);return e.ok&&(ae.fanfare(),this.rebuildPlots(),this.saveState(),this.ui.updateHUD()),e}deliverOrder(e){let t=eg(this.state,e,Date.now());return t.ok&&(this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(t,new P(ee.board.x,1.8,ee.board.z),{uiHandled:!0}),this.updateStatusBadges()),t}discardOrder(e){let t=tg(this.state,e,Date.now());return t.ok&&(this.saveState(),this.updateStatusBadges()),t}queueRecipe(e,t){let n=Jm(this.state,e,t,Date.now());return n.ok&&(this.saveState(),this.ui.updateHUD(),this.updateStatusBadges()),n}collectBuilding(e){let t=jm(this.state,e,Date.now());if(t.ok){let n=ee[e],s=n?new P(n.x,2,n.z):null;this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(t,s,{uiHandled:!0}),this.updateStatusBadges()}return t}buyAnimal(e){let t=Xm(this.state,e);return t.ok&&(this.saveState(),this.ui.updateHUD(),this.updateStatusBadges()),t}buyPen(e){let t=Wm(this.state,e);return t.ok&&(this.penGroups[e]&&(this.penGroups[e].visible=!0),this.saveState(),this.ui.updateHUD(),this.updateStatusBadges()),t}buyBuilding(e){let t=Km(this.state,e);return t.ok&&(this.saveState(),this.ui.updateHUD(),this.updateStatusBadges()),t}ensureOrders(e=Date.now()){return ma(this.state,e)}feedAnimal(e,t){let n=$m(this.state,e,t,Date.now());return n.ok&&(this.saveState(),this.ui.updateHUD(),this.updateStatusBadges()),n}collectAnimal(e,t){let n=qm(this.state,e,t,Date.now());if(n.ok){ae.collectAnimal();let s=ee.pens[e],r=s?new P(s.x,1.5,s.z):null;this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(n,r,{uiHandled:!0}),this.updateStatusBadges()}return n}feedAllAnimals(e){let t=Ym(this.state,e,Date.now());return t.ok&&(ae.animal(e),this.saveState(),this.ui.updateHUD(),this.updateStatusBadges()),t}collectAllAnimals(e){let t=Zm(this.state,e,Date.now());if(t.ok){ae.collectAnimal();let n=ee.pens[e],s=n?new P(n.x,1.5,n.z):null;this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(t,s,{uiHandled:!0}),this.updateStatusBadges()}return t}listInShop(e,t,n,s){let r=ig(this.state,e,t,n,s,Date.now());return r.ok&&(this.saveState(),this.ui.updateHUD(),this.updateStatusBadges()),r}collectShop(e){let t=sg(this.state,e,Date.now());return t.ok&&(this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(t,new P(ee.shop.x,1.8,ee.shop.z),{uiHandled:!0}),this.updateStatusBadges()),t}cancelShop(e){let t=qc(this.state,e,Date.now());return t.ok&&(ae.click(),this.saveState(),this.ui.updateHUD(),this.updateStatusBadges()),t}catchFish(e){let t=rg(this.state,e,Date.now());return t.ok&&t.item&&(this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(t,new P(ee.dock.x-3,1.2,ee.dock.z),{uiHandled:!0})),t}upgradeStorage(){let e=Bm(this.state);return e.ok&&(this.saveState(),this.ui.updateHUD()),e}discardItem(e,t){let n=Wc(this.state,e,t);return n.ok&&(ae.click(),this.saveState(),this.ui.updateHUD(),this.updateStatusBadges()),n}buyDecor(e){let t=og(this.state,e,this.camTarget.x,this.camTarget.z);if(t.ok){let n=Td(e);n.position.set(t.item.x,0,t.item.z),this.scene.add(n),this.saveState()}return t}claimBirthday(){let e=Mg(this.state);if(e.ok){let t=ee.bdayGift||ee.house;this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(e,new P(t.x,1.5,t.z),{uiHandled:!0})}return e}claimDailyReward(){let e=Yc(this.state,Date.now());return e.ok&&(ae.fanfare(),this.saveState(),this.ui.updateHUD(),this.handleActionFeedback({ok:!0,coins:e.coins},null,{uiHandled:!0})),e}claimDailyMissionBonus(){let e=Dm(this.state,Date.now());return e.ok&&(ae.missionComplete(),this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(e,null,{uiHandled:!0})),e}rebuildOrchard(){let e=new Set(this.orchardMeshes);e.forEach(n=>this.scene.remove(n)),this.interactables=this.interactables.filter(n=>!e.has(n)),this.orchardMeshes=[],this.lastOrchardStates=[];let t=Date.now();on.forEach((n,s)=>{let r=this.state.orchard?.[s],o=zi(this.state,s,t);this.lastOrchardStates[s]=o.state;let a=n0(r?.type||"apple",o);if(a.position.set(n.x,0,n.z),this.scene.add(a),this.orchardMeshes.push(a),this.registerInteractable(a,()=>{this.focusCameraOn(n.x,n.z,.88),this.ui.openOrchardModal(s)}),o.state==="ready"){let l=wd();l.position.set(n.x,2.85,n.z),this.scene.add(l),this.orchardMeshes.push(l),this.registerInteractable(l,()=>this.ui.openOrchardModal(s))}else if(o.state==="withered"||o.state==="spent"){let l=Sd("feed");l.position.set(n.x,2.65,n.z),this.scene.add(l),this.orchardMeshes.push(l),this.registerInteractable(l,()=>this.ui.openOrchardModal(s))}})}refreshMysteryBoxPosition(){if(!this.mysteryBoxMesh)return;let e=_d(this.state,Date.now());if(this.mysteryBoxMesh.visible=e,e){let t=zr[this.state.mysteryBox?.spotIndex||0]||zr[0];this.mysteryBoxMesh.position.x=t.x,this.mysteryBoxMesh.position.z=t.z}}updateHayDayWorld(e){let t=performance.now()*.001,n=Date.now();if(this.boatModel){let s=wn(this.state,n);if(s.status==="docked"){this.boatModel.visible=!0;let r=ee.boat.x;this.boatModel.position.set(r,Math.sin(t*1.8)*.06,Xt(r)),this.boatModel.rotation.y=0,this.boatModel.rotation.z=Math.sin(t*1.4)*.025}else{let r=s.departsAt||s.arrivesAt-da,o=n-r,a=s.arrivesAt-n,l=null;if(o>=0&&o<12e3?l=ee.boat.x+o/12e3*18.8:a>=0&&a<12e3&&(l=-28+(1-a/12e3)*39.2),l===null||Math.abs(l)>28)this.boatModel.visible=!1;else{this.boatModel.visible=!0;let c=Xt(l),h=Xt(l+.5)-c;this.boatModel.position.set(l,Math.sin(t*1.8)*.06,c),this.boatModel.rotation.y=-Math.atan2(h,.5),this.boatModel.rotation.z=Math.sin(t*1.4)*.03}}}if(this.wheelStand?.userData?.update?.(e),this.farmCat?.userData?.update?.(e),this.mailbox){let s=this.statusBadges.get("mailbox");this.mailbox.rotation.z=s?.badge?.visible?Math.sin(t*2.5)*.05:0}this.mysteryBoxMesh?.visible&&(this.mysteryBoxMesh.position.y=Math.abs(Math.sin(t*2.4))*.16,this.mysteryBoxMesh.rotation.y+=e*.9)}plantOrchard(e,t){let n=ag(this.state,e,t,Date.now());return n.ok&&(ae.plant(),this.rebuildOrchard(),this.saveState(),this.ui.updateHUD(),this.updateStatusBadges()),n}harvestOrchard(e){let t=lg(this.state,e,Date.now());if(t.ok){ae.harvest();let n=on[e];if(n){let s=xa(t.item);s.position.set(n.x,1.4,n.z),this.scene.add(s),this.flyingItems.push({mesh:s,startX:n.x,startY:1.4,startZ:n.z,peakY:3.1,t:0,life:.9}),this.spawnSwipeSparkles(n.x,n.z,5)}this.rebuildOrchard(),this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(t,n?new P(n.x,2,n.z):null,{uiHandled:!0}),this.updateStatusBadges()}return t}harvestAllOrchard(){let e=cg(this.state,Date.now());if(e.ok){ae.harvest(Math.min(5,e.count));let t=0,n=0;e.harvested.forEach(o=>{let a=on[o.idx];if(!a)return;t+=a.x,n+=a.z;let l=xa(o.item);l.position.set(a.x,1.4,a.z),this.scene.add(l),this.flyingItems.push({mesh:l,startX:a.x,startY:1.4,startZ:a.z,peakY:3.1,t:0,life:.9}),this.spawnSwipeSparkles(a.x,a.z,4)});let s=t/e.harvested.length,r=n/e.harvested.length;this.rebuildOrchard(),this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(e,new P(s,2,r),{uiHandled:!0}),this.updateStatusBadges()}else this.ui.showToast(e.err||"Haz\u0131r meyve yok","\u26A0\uFE0F",!0);return e}reviveOrchard(e){let t=hg(this.state,e,Date.now());return t.ok&&(ae.fanfare(),this.rebuildOrchard(),this.saveState(),this.ui.updateHUD(),this.updateStatusBadges()),t}clearOrchard(e){let t=ug(this.state,e);if(t.ok){ae.click();let n=on[e];this.rebuildOrchard(),this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(t,n?new P(n.x,1.5,n.z):null,{uiHandled:!0}),this.updateStatusBadges()}return t}fillBoatCrate(e){let t=dg(this.state,e,Date.now());return t.ok&&(ae.coin(),this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(t,new P(ee.boat.x,2,ee.boat.z),{uiHandled:!0}),this.updateStatusBadges()),t}requestErdemBoatHelp(e){let t=fg(this.state,e,Date.now());return t.ok&&(ae.fanfare(),this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(t,new P(ee.boat.x,2,ee.boat.z),{uiHandled:!0}),this.updateStatusBadges()),t}sendBoat(){let e=pg(this.state,Date.now());return e.ok&&(ae.boatHorn(),this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(e,new P(ee.boat.x,2,ee.boat.z),{uiHandled:!0}),this.updateStatusBadges()),e}summonBoatNow(){let e=mg(this.state,Date.now());return e.ok&&(ae.boatHorn(),this.saveState(),this.ui.updateHUD(),this.updateStatusBadges()),e}spinWheel(){let e=gg(this.state,Date.now());return e.ok&&(this.saveState(),this.ui.updateHUD(),this.updateStatusBadges()),e}buyNewspaper(e){let t=yg(this.state,e,Date.now());return t.ok&&(ae.coin(),this.lastSeenPaperAt=this.state.newspaper?.refreshedAt||Date.now(),this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(t,new P(ee.mailbox.x,1.5,ee.mailbox.z),{uiHandled:!0}),this.updateStatusBadges()),t}collectMysteryBox(){let e=this.mysteryBoxMesh?this.mysteryBoxMesh.position.clone():null,t=xg(this.state,Date.now());if(!t.ok)return this.ui.showToast(t.err,"\u{1F381}",!0),t;ae.mysteryPop(),ae.fanfare(),this.refreshMysteryBoxPosition(),this.saveState(),this.ui.updateHUD(),this.ui.showToast(`Gizemli Kutudan ${t.reward.label} \xE7\u0131kt\u0131! (+${t.xp} XP)`,"\u{1F9F0}\u2728");let n={ok:!0,xp:t.xp,coins:t.reward.kind==="coins"?t.reward.qty:0,gems:t.reward.kind==="gems"?t.reward.qty:0,item:t.reward.kind==="item"?t.reward.key:void 0,qty:t.reward.kind==="item"?t.reward.qty:void 0,ups:t.ups};return this.handleActionFeedback(n,e),t}interactWithCat(){let e=vg(this.state);ae.animal("cat"),this.saveState(),this.ui.updateHUD();let t=e.coins?`Pamuk m\u0131r\u0131ldand\u0131 ve ${e.coins} \u{1FA99} buldu! (+2 XP)`:"Pamuk m\u0131r\u0131ldanarak ayaklar\u0131na doland\u0131! \u{1F431}\u{1F496} (+2 XP)";return this.ui.showToast(t,"\u{1F431}"),this.handleActionFeedback(e,this.farmCat?.position),e}updateLook(e,t){this.state.look[e]=t;let n=this.ezgi.position.clone(),s=this.ezgi.rotation.y;this.scene.remove(this.ezgi),this.ezgi=Ed(this.state.look),this.ezgi.position.copy(n),this.ezgi.rotation.y=s,this.scene.add(this.ezgi),this.saveState()}toggleDayNight(){this.isNight=!this.isNight,this.fireflies.forEach(e=>{e.visible=this.isNight}),this.isNight?(this.scene.background=new Ve("#1a2639"),this.scene.fog&&this.scene.fog.color.set("#1a2639"),this.hemiLight.color.set("#3a4b68"),this.hemiLight.groundColor.set("#1a2412"),this.hemiLight.intensity=.7,this.dirLight.color.set("#88a0cc"),this.dirLight.intensity=.55,this.ui.showToast("\u0130yi geceler Ezgi! \xC7iftlikte ate\u015F b\xF6cekleri par\u0131ld\u0131yor \u{1F319}\u2728","\u2B50")):(this.scene.background=new Ve("#a8dff2"),this.scene.fog&&this.scene.fog.color.set("#a8dff2"),this.hemiLight.color.set("#ffffff"),this.hemiLight.groundColor.set("#557733"),this.hemiLight.intensity=.95,this.dirLight.color.set("#fff5da"),this.dirLight.intensity=1.35,this.ui.showToast("G\xFCnayd\u0131n! G\xFCne\u015F \xE7iftli\u011Fi \u0131s\u0131t\u0131yor \u2600\uFE0F\u{1F33E}","\u2600\uFE0F"))}moveEzgiTo(e,t,n=null){this.ezgiTarget={x:e,z:t,onArrived:n}}updateSmoke(e){if(this.smokeTimer+=e,this.smokeTimer>.45){this.smokeTimer=0;let t=(n,s,r,o,a)=>{let l=Yg();l.position.set(n,s,r),this.scene.add(l),this.smokeParticles.push({mesh:l,life:0,maxLife:o,vy:a,driftX:(Math.random()-.5)*.3})};if(t(ee.house.x-.9,4.1,ee.house.z-.8,2.2,1.1+Math.random()*.4),this.bakery?.userData?.chimneyOutlet){let n=new P;this.bakery.userData.chimneyOutlet.getWorldPosition(n),t(n.x,n.y,n.z,2,1+Math.random()*.3)}if(this.boatModel?.visible&&this.boatModel?.userData?.chimneyOutlet){let n=new P;this.boatModel.userData.chimneyOutlet.getWorldPosition(n),t(n.x,n.y,n.z,1.8,.9+Math.random()*.3)}}for(let t=this.smokeParticles.length-1;t>=0;t--){let n=this.smokeParticles[t];n.life+=e;let s=n.life/n.maxLife;if(s>=1)this.scene.remove(n.mesh),this.smokeParticles.splice(t,1);else{n.mesh.position.y+=n.vy*e,n.mesh.position.x+=n.driftX*e;let r=1+s*2.2;n.mesh.scale.setScalar(r),n.mesh.material&&(n.mesh.material.opacity=(1-s)*.6)}}}updateLakeFish(e){if(this.lakeFish){if(this.fishJumpState){let t=this.fishJumpState;t.t+=e;let n=Math.min(1,t.t/t.duration);if(this.lakeFish.position.x=t.startX+(t.targetX-t.startX)*n,this.lakeFish.position.z=t.startZ+(t.targetZ-t.startZ)*n,this.lakeFish.position.y=Math.sin(n*Math.PI)*1.5,this.lakeFish.rotation.z=(n-.5)*1.8,n>=1){this.lakeFish.visible=!1,ae.splash();let s=qg();s.position.set(this.lakeFish.position.x,.07,this.lakeFish.position.z),this.scene.add(s),this.waterRipples.push({mesh:s,t:0,life:1}),this.fishJumpState=null,this.fishTimer=4+Math.random()*4}}else if(this.fishTimer-=e,this.fishTimer<=0){let t=-14+Math.random()*32;t>7.5&&t<14.5&&(t=t<11?-4-Math.random()*6:16+Math.random()*3);let n=Xt(t)+(Math.random()-.5)*2.4;this.lakeFish.position.set(t,0,n),this.lakeFish.visible=!0,this.fishJumpState={startX:t,startZ:n,targetX:t+(Math.random()-.5)*1.5,targetZ:n+(Math.random()-.5)*1.2,t:0,duration:1}}for(let t=this.waterRipples.length-1;t>=0;t--){let n=this.waterRipples[t];n.t+=e;let s=n.t/n.life;if(s>=1)this.scene.remove(n.mesh),this.waterRipples.splice(t,1);else{let r=1+s*3.5;n.mesh.scale.set(r,r,1),n.mesh.material.opacity=(1-s)*.8}}}}updateFireflies(e){if(!this.isNight)return;let t=performance.now()*.001;this.fireflies.forEach(n=>{let s=n.userData;n.position.x=s.baseX+Math.sin(t*s.speed+s.phase)*1.2,n.position.y=s.baseY+Math.sin(t*s.speed*1.5+s.phase)*.6,n.position.z=s.baseZ+Math.cos(t*s.speed+s.phase)*1.2})}updateFlyingItems(e){for(let t=this.flyingItems.length-1;t>=0;t--){let n=this.flyingItems[t];n.t+=e;let s=Math.min(1,n.t/n.life);n.mesh.position.y=n.startY+Math.sin(s*Math.PI)*n.peakY,n.mesh.userData.update?.(e);let r=1-s*.3;n.mesh.scale.setScalar(r),s>=1&&(this.scene.remove(n.mesh),this.flyingItems.splice(t,1))}}updateTownVisitor(e){if(!this.visitor){this.visitorTimer-=e,this.visitorTimer<=0&&this.spawnTownVisitor();return}let t=this.visitor;t.userData.update?.(e);let n=s=>{s.position.y=this._bridgeHeightAt(s.position.x,s.position.z)};if(t.userData.isDeparting){let r=ee.road.x-t.position.x,o=25.5-t.position.z;Math.abs(r)>.2?(t.position.x+=Math.sign(r)*e*2.8,t.rotation.y=r>0?Math.PI/2:-Math.PI/2,n(t)):Math.abs(o)>.2?(t.position.z+=Math.sign(o)*e*2.8,t.rotation.y=o>0?0:Math.PI,n(t)):(this.scene.remove(t),this.interactables=this.interactables.filter(a=>a!==t),this.visitor=null,this.visitorData=null,this.visitorTimer=60+Math.random()*30);return}if(t.userData.isArriving){let s=t.userData.waypoints[t.userData.currentWp];if(s){let r=s.x-t.position.x,o=s.z-t.position.z,a=Math.hypot(r,o);if(a>.2){let l=2.8*e;t.position.x+=r/a*l,t.position.z+=o/a*l,t.rotation.y=Math.atan2(r,o),n(t)}else t.userData.currentWp++,t.userData.currentWp>=t.userData.waypoints.length&&(t.userData.isArriving=!1,t.userData.isWalking=!1,t.position.y=0,t.rotation.y=Math.PI/2,ae.visitorChime(),this.ui.showToast(`${this.visitorData.name} kap\u0131ya geldi! \u{1F3E1}\u{1F44B}`,"\u{1F4AC}"))}}}spawnTownVisitor(){let e=[{name:"Ay\u015Fe Teyze",avatar:"\u{1F475}",quote:"Ezgi k\u0131z\u0131m iyi ki vars\u0131n! Torunuma taze bu\u011Fday ekme\u011Fi yapaca\u011F\u0131m, bana 3 Bu\u011Fday verir misin?",item:"wheat",qty:3,coins:50,xp:20},{name:"Mehmet Amca",avatar:"\u{1F468}\u200D\u{1F33E}",quote:"Selam Ezgi! Bizim tavuklar i\xE7in 3 M\u0131s\u0131r laz\u0131m oldu, kom\u015Fuluk hatr\u0131na satar m\u0131s\u0131n?",item:"corn",qty:3,coins:80,xp:30},{name:"Bakkal Hasan",avatar:"\u{1F956}",quote:"Ezgi han\u0131m \xE7iftli\u011Fin bereketi kasabaya yay\u0131ld\u0131! D\xFCkkan i\xE7in 2 Havu\xE7 alabilir miyim?",item:"carrot",qty:2,coins:95,xp:35},{name:"\xC7i\xE7ek\xE7i Elif",avatar:"\u{1F338}",quote:"Ezgi abla do\u011Fum g\xFCn\xFCn \u015Fimdiden kutlu olsun! Kutlama i\xE7in 2 \xC7ilek rica edebilir miyim?",item:"strawberry",qty:2,coins:160,xp:55},{name:"De\u011Firmenci Dede",avatar:"\u{1F474}",quote:"Merhaba Ezgi k\u0131z\u0131m! F\u0131r\u0131na un yapmaya 4 Bu\u011Fday laz\u0131m, bana verebilir misin?",item:"wheat",qty:4,coins:70,xp:25}],t=e[Math.floor(Math.random()*e.length)];this.visitorData=t,this.visitor=Wg(t.name),this.visitor.position.set(ee.road.x,0,25),this.visitor.userData.isArriving=!0,this.visitor.userData.isDeparting=!1,this.visitor.userData.isWalking=!0,this.visitor.userData.currentWp=0,this.visitor.userData.waypoints=[{x:ee.road.x,z:13.5},{x:ee.road.x,z:ee.house.z+2.5},{x:ee.house.x+.6,z:ee.house.z+2.5}],this.scene.add(this.visitor),this.registerInteractable(this.visitor,()=>this.ui.openVisitorModal(this.visitorData))}fulfillVisitor(e=this.visitorData){let t=ng(this.state,e,Date.now());return t.ok?(ae.coin(),this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(t,this.visitor?.position,{uiHandled:!0}),this.onVisitorCompleted()):this.ui.showToast(t.err||"\xDCr\xFCnler eksik","\u26A0\uFE0F",!0),t}onVisitorCompleted(){this.visitor&&(this.visitor.userData.isDeparting=!0,this.visitor.userData.isWalking=!0)}onVisitorDeclined(){this.visitor&&(this.visitor.userData.isDeparting=!0,this.visitor.userData.isWalking=!0,this.ui.showToast(`${this.visitorData.name}: "Sa\u011Fl\u0131k olsun Ezgi k\u0131z\u0131m, sonra g\xF6r\xFC\u015F\xFCr\xFCz!"`,"\u{1F44B}"))}interactWithGofrik(){let e=_g(this.state);ae.gofrikBark(),this.gofrik?.userData&&(this.gofrik.userData.petUntil=performance.now()+1400);let t=e.coins?` (+${e.coins} \u{1FA99})`:"";this.ui.showToast(`Gofrik'i sevip ok\u015Fad\u0131n! (+${e.xp} XP)${t} \u{1F496}`,"\u{1F436}"),this.saveState(),this.ui.updateHUD(),this.handleActionFeedback(e,this.gofrik?.position)}feedGofrikTreat(){if(ae.gofrikBark(),this.gofrik){let t=0,n=()=>{t+=.12,this.gofrik.position.y=Math.sin(t*Math.PI)*.8,this.gofrik.rotation.y+=.6,t<1?requestAnimationFrame(n):this.gofrik.position.y=0};n()}let e=It(this.state,25);this.saveState(),this.ui.showToast("Gofrik \xF6d\xFCl mamas\u0131n\u0131 afiyetle yedi! (+25 XP)","\u{1F9B4}\u{1F496}"),this.ui.updateHUD(),this.handleActionFeedback({ok:!0,xp:25,ups:e},this.gofrik?.position)}playFetchWithGofrik(){if(this.fetchState||!this.gofrik)return;ae.fetchPlay(),this.fetchBall=Zg();let e=this.ezgi.position.x,t=this.ezgi.position.z,n=e+5.2,s=t+1.8;this.fetchBall.position.set(e,1.2,t),this.scene.add(this.fetchBall),this.fetchState={phase:"throwing",t:0,startX:e,startZ:t,targetX:n,targetZ:s}}updateFetchGame(e){if(!this.fetchState)return;let t=this.fetchState;if(t.t+=e,t.phase==="throwing"){let n=Math.min(1,t.t/.8);this.fetchBall.position.x=t.startX+(t.targetX-t.startX)*n,this.fetchBall.position.z=t.startZ+(t.targetZ-t.startZ)*n,this.fetchBall.position.y=Math.sin(n*Math.PI)*2.2,this.fetchBall.rotation.x+=e*10,n>=1&&(this.fetchBall.position.y=.15,t.phase="chasing",t.t=0)}else if(t.phase==="chasing"){let n=t.targetX-this.gofrik.position.x,s=t.targetZ-this.gofrik.position.z,r=Math.hypot(n,s);if(r>.3){let o=5.5*e;this.gofrik.position.x+=n/r*o,this.gofrik.position.z+=s/r*o,this.gofrik.rotation.y=Math.atan2(n,s),this.gofrik.userData.isMoving=!0}else this.fetchBall.visible=!1,ae.gofrikBark(),t.phase="returning",t.t=0}else if(t.phase==="returning"){let n=this.ezgi.position.x+1,s=this.ezgi.position.z+.8,r=n-this.gofrik.position.x,o=s-this.gofrik.position.z,a=Math.hypot(r,o);if(a>.4){let l=5.2*e;this.gofrik.position.x+=r/a*l,this.gofrik.position.z+=o/a*l,this.gofrik.rotation.y=Math.atan2(r,o),this.gofrik.userData.isMoving=!0}else this.gofrik.userData.isMoving=!1,t.phase="digging",t.t=0}else if(t.phase==="digging"&&(this.gofrik.rotation.y+=Math.sin(t.t*20)*.1,this.gofrik.position.y=Math.abs(Math.sin(t.t*12))*.2,t.t>1.2)){this.gofrik.position.y=0;let n=Math.random();n<.4?(this.state.gems=(this.state.gems||0)+1,ae.fanfare(),this.ui.showToast("Gofrik topra\u011F\u0131 kazd\u0131 ve 1 \u{1F48E} Parlayan Elmas buldu!","\u{1F48E}\u2728")):n<.8?(this.state.coins+=75,ae.coin(),this.ui.showToast("Gofrik topra\u011F\u0131 kazd\u0131 ve g\xF6m\xFCl\xFC alt\u0131n buldu! (+75 \u{1FA99})","\u{1FA99}\u{1F389}")):Pn(this.state,3)?(Tn(this.state,"strawberry",3),ae.fanfare(),this.ui.showToast("Gofrik sana 3x \xC7ilek buldu! \u{1F353}\u2728","\u{1F353}")):(this.state.coins+=75,ae.coin(),this.ui.showToast("Ambar dolu! Gofrik 75 alt\u0131n buldu. \u{1FA99}","\u{1FA99}")),this.fetchBall&&(this.scene.remove(this.fetchBall),this.fetchBall=null),this.fetchState=null,this.ui.updateHUD()}}loadState(){try{let e=localStorage.getItem("ezgi_ciftlik_save");if(e){let t=JSON.parse(e),n=km(t);return(Number(t.v)||0)<Gc&&!localStorage.getItem("ezgi_ciftlik_save_backup_v1")&&localStorage.setItem("ezgi_ciftlik_save_backup_v1",e),n}}catch{}return yd()}saveState(){try{this.state.savedAt=Date.now(),localStorage.setItem("ezgi_ciftlik_save",JSON.stringify(this.state))}catch{}}checkOfflineProgress(){let e=Date.now();if(e-(this.state.savedAt||e)>3e4){let n=bg(this.state,this.state.savedAt,e);(n.crops>0||n.animals>0||n.goods>0||n.sold>0)&&setTimeout(()=>{this.ui.showToast(`Tekrar ho\u015F geldin Ezgi! Sen yokken:
\u{1F33E} ${n.crops} ekin olgunla\u015Ft\u0131, \u{1F95B} ${n.animals} hayvan \xFCr\xFCn\xFC haz\u0131r!`,"\u{1F3E1}")},1200)}}};window.addEventListener("DOMContentLoaded",()=>{window.farmGame=new Cd});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
