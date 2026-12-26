/* three.js, Copyright 2010-2025 three.js authors, MIT licence; earcut, Copyright Mapbox, ISC licence */
(()=>{var Af=0,Dh=1,Rf=2;var Vo=1,Cf=2,Ti=3,Fi=0,un=1,we=2,Hi=0,ws=1,ui=2,Uh=3,Fh=4,If=5,is=100,Pf=101,Lf=102,Nf=103,Df=104,Uf=200,Ff=201,Bf=202,Of=203,Va=204,Ga=205,zf=206,kf=207,Hf=208,Vf=209,Gf=210,Wf=211,Xf=212,qf=213,Yf=214,gl=0,xl=1,vl=2,Ts=3,_l=4,yl=5,Ml=6,bl=7,Sl=0,Zf=1,$f=2,fi=0,Jf=1,Kf=2,jf=3,Qf=4,td=5,ed=6,nd=7;var Bh=300,Ds=301,Us=302,El=303,wl=304,Go=306,ss=1e3,ns=1001,Wa=1002,Un=1003,id=1004;var Wo=1005;var pn=1006,Tl=1007;var di=1008;var Yn=1009,Oh=1010,zh=1011,Lr=1012,Al=1013,hs=1014,pi=1015,us=1016,Rl=1017,Cl=1018,Nr=1020,kh=35902,Hh=35899,Vh=1021,Gh=1022,mn=1023,yr=1026,Dr=1027,Il=1028,Pl=1029,Xo=1030,Ll=1031;var Nl=1033,qo=33776,Yo=33777,Zo=33778,$o=33779,Dl=35840,Ul=35841,Fl=35842,Bl=35843,Ol=36196,zl=37492,kl=37496,Hl=37808,Vl=37809,Gl=37810,Wl=37811,Xl=37812,ql=37813,Yl=37814,Zl=37815,$l=37816,Jl=37817,Kl=37818,jl=37819,Ql=37820,tc=37821,ec=36492,nc=36494,ic=36495,sc=36283,rc=36284,oc=36285,ac=36286;var ho=2300,Xa=2301,Ha=2302,bh=2400,Sh=2401,Eh=2402;var sd=3200,lc=3201;var cc=0,rd=1,mi="",Xe="srgb",Bi="srgb-linear",uo="linear",Ee="srgb";var Es=7680;var wh=519,od=512,ad=513,ld=514,Wh=515,cd=516,hd=517,ud=518,fd=519,Th=35044,Jo=35048;var Xh="300 es",oi=2e3,fo=2001;var Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ku=1234567,oo=Math.PI/180,Mr=180/Math.PI;function Fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function qh(n,t){return(n%t+t)%t}function vm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function _m(n,t,e){return n!==t?(e-n)/(t-n):0}function ao(n,t,e){return(1-e)*n+e*t}function ym(n,t,e,i){return ao(n,t,1-Math.exp(-e*i))}function Mm(n,t=1){return t-Math.abs(qh(n,t*2)-t)}function bm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Sm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Em(n,t){return n+Math.floor(Math.random()*(t-n+1))}function wm(n,t){return n+Math.random()*(t-n)}function Tm(n){return n*(.5-Math.random())}function Am(n){n!==void 0&&(Ku=n);let t=Ku+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rm(n){return n*oo}function Cm(n){return n*Mr}function Im(n){return(n&n-1)===0&&n!==0}function Pm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Lm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Nm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Rn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var hc={DEG2RAD:oo,RAD2DEG:Mr,generateUUID:Fs,clamp:he,euclideanModulo:qh,mapLinear:vm,inverseLerp:_m,lerp:ao,damp:ym,pingpong:Mm,smoothstep:bm,smootherstep:Sm,randInt:Em,randFloat:wm,randFloatSpread:Tm,seededRandom:Am,degToRad:Rm,radToDeg:Cm,isPowerOfTwo:Im,ceilPowerOfTwo:Pm,floorPowerOfTwo:Lm,setQuaternionFromProperEuler:Nm,normalize:Rn,denormalize:vr},xt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let A=Math.sqrt(M),E=Math.atan2(A,p*b);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let y=a*b;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+_*y,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jc.copy(this).projectOnVector(t),this.sub(Jc)}reflect(t){return this.sub(Jc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jc=new D,ju=new Wn,ce=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],M=s[4],y=s[7],A=s[2],E=s[5],R=s[8];return r[0]=o*_+a*b+l*A,r[3]=o*m+a*M+l*E,r[6]=o*p+a*y+l*R,r[1]=c*_+h*b+u*A,r[4]=c*m+h*M+u*E,r[7]=c*p+h*y+u*R,r[2]=f*_+d*b+g*A,r[5]=f*m+d*M+g*E,r[8]=f*p+d*y+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kc.makeScale(t,e)),this}rotate(t){return this.premultiply(Kc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new ce;function Yh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dd(){let n=po("canvas");return n.style.display="block",n}var Qu={};function br(n){n in Qu||(Qu[n]=!0,console.warn(n))}function pd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var tf=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dm(){let n={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bi]:{primaries:t,whitePoint:i,transfer:uo,toXYZ:tf,fromXYZ:ef,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:tf,fromXYZ:ef,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var _e=Dm();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{rr===void 0&&(rr=po("canvas")),rr.width=t.width,rr.height=t.height;let s=rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=rr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=po("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ui(e[i]/255)*255):e[i]=Ui(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Um=0,Sr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jc(s[o].image)):r.push(jc(s[o]))}else r=jc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function jc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fm=0,Qc=new D,Qe=class n extends Oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ns,s=ns,r=pn,o=di,a=mn,l=Yn,c=n.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Fs(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qc).x}get height(){return this.source.getSize(Qc).y}get depth(){return this.source.getSize(Qc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ss:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ss:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Bh;Qe.DEFAULT_ANISOTROPY=1;var Se=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,A=(p+1)/2,E=(h+f)/4,R=(u+_)/4,I=(g+m)/4;return M>y&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=E/i,r=R/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=I/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=R/r,s=I/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends Oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Qe(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Ya{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},As=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jr),va.subVectors(this.max,jr),or.subVectors(t.a,jr),ar.subVectors(t.b,jr),lr.subVectors(t.c,jr),$i.subVectors(ar,or),Ji.subVectors(lr,ar),ys.subVectors(or,lr);let e=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-ys.z,ys.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,ys.z,0,-ys.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-ys.y,ys.x,0];return!th(e,or,ar,lr,va)||(e=[1,0,0,0,1,0,0,0,1],!th(e,or,ar,lr,va))?!1:(_a.crossVectors($i,Ji),e=[_a.x,_a.y,_a.z],th(e,or,ar,lr,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new D,new D,new D,new D,new D,new D,new D,new D],ii=new D,xa=new Si,or=new D,ar=new D,lr=new D,$i=new D,Ji=new D,ys=new D,jr=new D,va=new D,_a=new D,Ms=new D;function th(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ms.fromArray(n,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Bm=new Si,Qr=new D,eh=new D,ai=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Bm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(eh)),this.expandByPoint(Qr.copy(t.center).sub(eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pi=new D,nh=new D,ya=new D,Ki=new D,ih=new D,Ma=new D,sh=new D,mo=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){nh.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(nh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ya),a=Ki.dot(this.direction),l=-Ki.dot(ya),c=Ki.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nh).addScaledVector(ya,f),d}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);let i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,s,r){ih.subVectors(e,t),Ma.subVectors(i,t),sh.crossVectors(ih,Ma);let o=this.direction.dot(sh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,t);let l=a*this.direction.dot(Ma.crossVectors(Ki,Ma));if(l<0)return null;let c=a*this.direction.dot(ih.cross(Ki));if(c<0||l+c>o)return null;let h=-a*Ki.dot(sh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),o=1/cr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Om,t,zm)}lookAt(t,e,i){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ji.crossVectors(i,Vn),ji.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ji.crossVectors(i,Vn)),ji.normalize(),ba.crossVectors(Vn,ji),s[0]=ji.x,s[4]=ba.x,s[8]=Vn.x,s[1]=ji.y,s[5]=ba.y,s[9]=Vn.y,s[2]=ji.z,s[6]=ba.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],M=i[7],y=i[11],A=i[15],E=s[0],R=s[4],I=s[8],v=s[12],x=s[1],L=s[5],F=s[9],U=s[13],N=s[2],B=s[6],O=s[10],J=s[14],W=s[3],ot=s[7],at=s[11],bt=s[15];return r[0]=o*E+a*x+l*N+c*W,r[4]=o*R+a*L+l*B+c*ot,r[8]=o*I+a*F+l*O+c*at,r[12]=o*v+a*U+l*J+c*bt,r[1]=h*E+u*x+f*N+d*W,r[5]=h*R+u*L+f*B+d*ot,r[9]=h*I+u*F+f*O+d*at,r[13]=h*v+u*U+f*J+d*bt,r[2]=g*E+_*x+m*N+p*W,r[6]=g*R+_*L+m*B+p*ot,r[10]=g*I+_*F+m*O+p*at,r[14]=g*v+_*U+m*J+p*bt,r[3]=b*E+M*x+y*N+A*W,r[7]=b*R+M*L+y*B+A*ot,r[11]=b*I+M*F+y*O+A*at,r[15]=b*v+M*U+y*J+A*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,M=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,y=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,A=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,E=e*b+i*M+s*y+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=b*R,t[1]=(_*f*r-u*m*r-_*s*d+i*m*d+u*s*p-i*f*p)*R,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*R,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*R,t[4]=M*R,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*R,t[8]=y*R,t[9]=(g*u*r-h*_*r-g*i*d+e*_*d+h*i*p-e*u*p)*R,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*R,t[12]=A*R,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*R,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,b=l*c,M=l*h,y=l*u,A=i.x,E=i.y,R=i.z;return s[0]=(1-(_+p))*A,s[1]=(d+y)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+p))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+M)*R,s[9]=(m-b)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),a=cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],si.copy(this);let c=1/r,h=1/o,u=1/a;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,e.setFromRotationMatrix(si),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===oi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===fo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=oi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===oi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===fo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},cr=new D,si=new ve,Om=new D(0,0,0),zm=new D(1,1,1),ji=new D,ba=new D,Vn=new D,nf=new ve,sf=new Wn,Fn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sf.setFromEuler(this),this.setFromQuaternion(sf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},km=0,rf=new D,hr=new Wn,Li=new ve,Sa=new D,to=new D,Hm=new D,Vm=new Wn,of=new D(1,0,0),af=new D(0,1,0),lf=new D(0,0,1),cf={type:"added"},Gm={type:"removed"},ur={type:"childadded",child:null},rh={type:"childremoved",child:null},hn=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Fn,i=new Wn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ce}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(of,t)}rotateY(t){return this.rotateOnAxis(af,t)}rotateZ(t){return this.rotateOnAxis(lf,t)}translateOnAxis(t,e){return rf.copy(t).applyQuaternion(this.quaternion),this.position.add(rf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(of,t)}translateY(t){return this.translateOnAxis(af,t)}translateZ(t){return this.translateOnAxis(lf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sa.copy(t):Sa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(to,Sa,this.up):Li.lookAt(Sa,to,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Li),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cf),ur.child=t,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gm),rh.child=t,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cf),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,t,Hm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,Vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new D(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new D,Ni=new D,oh=new D,Di=new D,fr=new D,dr=new D,hf=new D,ah=new D,lh=new D,ch=new D,hh=new Se,uh=new Se,fh=new Se,es=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ri.subVectors(s,e),Ni.subVectors(i,e),oh.subVectors(t,e);let o=ri.dot(ri),a=ri.dot(Ni),l=ri.dot(oh),c=Ni.dot(Ni),h=Ni.dot(oh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return hh.setScalar(0),uh.setScalar(0),fh.setScalar(0),hh.fromBufferAttribute(t,e),uh.fromBufferAttribute(t,i),fh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hh,r.x),o.addScaledVector(uh,r.y),o.addScaledVector(fh,r.z),o}static isFrontFacing(t,e,i,s){return ri.subVectors(i,e),Ni.subVectors(t,e),ri.cross(Ni).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ri.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,i),dr.subVectors(r,i),ah.subVectors(t,i);let l=fr.dot(ah),c=dr.dot(ah);if(l<=0&&c<=0)return e.copy(i);lh.subVectors(t,s);let h=fr.dot(lh),u=dr.dot(lh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(fr,o);ch.subVectors(t,r);let d=fr.dot(ch),g=dr.dot(ch);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(dr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return hf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(hf,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(fr,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function dh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=qh(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=dh(o,r,t+1/3),this.g=dh(o,r,t),this.b=dh(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=md[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return _e.workingToColorSpace(dn.copy(this),t),Math.round(he(dn.r*255,0,255))*65536+Math.round(he(dn.g*255,0,255))*256+Math.round(he(dn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(dn.copy(this),e);let i=dn.r,s=dn.g,r=dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Xe){_e.workingToColorSpace(dn.copy(this),t);let e=dn.r,i=dn.g,s=dn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(Ea);let i=ao(Qi.h,Ea.h,e),s=ao(Qi.s,Ea.s,e),r=ao(Qi.l,Ea.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new ee;ee.NAMES=md;var Wm=0,Ei=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=ws,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ga,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Va&&(i.blendSrc=this.blendSrc),this.blendDst!==Ga&&(i.blendDst=this.blendDst),this.blendEquation!==is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wi=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new D,wa=new xt,Xm=0,ue=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Th,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Rn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),i=Rn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),i=Rn(i,this.array),s=Rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),i=Rn(i,this.array),s=Rn(s,this.array),r=Rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Th&&(t.usage=this.usage),t}};var xo=class extends ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vo=class extends ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},qm=0,Qn=new ve,ph=new hn,pr=new D,Gn=new Si,eo=new Si,an=new D,ge=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yh(t)?vo:xo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,i){return Qn.makeTranslation(t,e,i),this.applyMatrix4(Qn),this}scale(t,e,i){return Qn.makeScale(t,e,i),this.applyMatrix4(Qn),this}lookAt(t){return ph.lookAt(t),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Gn.min,eo.min),Gn.expandByPoint(an),an.addVectors(Gn.max,eo.max),Gn.expandByPoint(an)):(Gn.expandByPoint(eo.min),Gn.expandByPoint(eo.max))}Gn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(t,c),an.add(pr)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new D,l[I]=new D;let c=new D,h=new D,u=new D,f=new xt,d=new xt,g=new xt,_=new D,m=new D;function p(I,v,x){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,x),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,v),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),a[I].add(_),a[v].add(_),a[x].add(_),l[I].add(m),l[v].add(m),l[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,v=b.length;I<v;++I){let x=b[I],L=x.start,F=x.count;for(let U=L,N=L+F;U<N;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new D,y=new D,A=new D,E=new D;function R(I){A.fromBufferAttribute(s,I),E.copy(A);let v=a[I];M.copy(v),M.sub(A.multiplyScalar(A.dot(v))).normalize(),y.crossVectors(E,v);let L=y.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,L)}for(let I=0,v=b.length;I<v;++I){let x=b[I],L=x.start,F=x.count;for(let U=L,N=L+F;U<N;U+=3)R(t.getX(U+0)),R(t.getX(U+1)),R(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ue(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uf=new ve,bs=new mo,Ta=new ai,ff=new D,Aa=new D,Ra=new D,Ca=new D,mh=new D,Ia=new D,df=new D,Pa=new D,Kt=class extends hn{constructor(t=new ge,e=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(mh.fromBufferAttribute(u,t),o?Ia.addScaledVector(mh,h):Ia.addScaledVector(mh.sub(e),h))}e.add(Ia)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Ta.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Ta,ff)===null||bs.origin.distanceToSquared(ff)>(t.far-t.near)**2))&&(uf.copy(r).invert(),bs.copy(t.ray).applyMatrix4(uf),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,A=M;y<A;y+=3){let E=a.getX(y),R=a.getX(y+1),I=a.getX(y+2);s=La(this,p,t,i,c,h,u,E,R,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let b=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=La(this,o,t,i,c,h,u,b,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,A=M;y<A;y+=3){let E=y,R=y+1,I=y+2;s=La(this,p,t,i,c,h,u,E,R,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let b=m,M=m+1,y=m+2;s=La(this,o,t,i,c,h,u,b,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ym(n,t,e,i,s,r,o,a){let l;if(t.side===un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Fi,a),l===null)return null;Pa.copy(a),Pa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Pa);return c<e.near||c>e.far?null:{distance:c,point:Pa.clone(),object:n}}function La(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Aa),n.getVertexPosition(l,Ra),n.getVertexPosition(c,Ca);let h=Ym(n,t,e,i,Aa,Ra,Ca,df);if(h){let u=new D;es.getBarycoord(df,Aa,Ra,Ca,u),s&&(h.uv=es.getInterpolatedAttribute(s,a,l,c,u,new xt)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,l,c,u,new xt)),o&&(h.normal=es.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};es.getNormal(Aa,Ra,Ca,f.normal),h.face=f,h.barycoord=u}return h}var ei=class n extends ge{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function g(_,m,p,b,M,y,A,E,R,I,v){let x=y/R,L=A/I,F=y/2,U=A/2,N=E/2,B=R+1,O=I+1,J=0,W=0,ot=new D;for(let at=0;at<O;at++){let bt=at*L-U;for(let et=0;et<B;et++){let At=et*x-F;ot[_]=At*b,ot[m]=bt*M,ot[p]=N,c.push(ot.x,ot.y,ot.z),ot[_]=0,ot[m]=0,ot[p]=E>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(et/R),u.push(1-at/I),J+=1}}for(let at=0;at<I;at++)for(let bt=0;bt<R;bt++){let et=f+bt+B*at,At=f+bt+B*(at+1),Lt=f+(bt+1)+B*(at+1),Ct=f+(bt+1)+B*at;l.push(et,At,Ct),l.push(At,Lt,Ct),W+=6}a.addGroup(d,W,v),d+=W,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function gn(n){let t={};for(let e=0;e<n.length;e++){let i=Bs(n[e]);for(let s in i)t[s]=i[s]}return t}function Zm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var gd={clone:Bs,merge:gn},$m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Zm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},_o=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new D,pf=new xt,mf=new xt,cn=class extends _o{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,pf,mf),e.subVectors(mf,pf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mr=-90,gr=1,$a=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(mr,gr,t,e);s.layers=this.layers,this.add(s);let r=new cn(mr,gr,t,e);r.layers=this.layers,this.add(r);let o=new cn(mr,gr,t,e);o.layers=this.layers,this.add(o);let a=new cn(mr,gr,t,e);a.layers=this.layers,this.add(a);let l=new cn(mr,gr,t,e);l.layers=this.layers,this.add(l);let c=new cn(mr,gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},yo=class extends Qe{constructor(t=[],e=Ds,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ja=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new yo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Hi});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===di&&(e.minFilter=pn),new $a(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ue=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Km={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Mo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rs=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ka=class extends Qe{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Un,h=Un,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class extends ue{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new ve,gf=new ve,Na=[],xf=new Si,jm=new ve,no=new Kt,io=new ai,zi=class extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xr),xf.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(xf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xr),io.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),t.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),gf.multiplyMatrices(i,xr),no.matrixWorld=gf,no.raycast(t,Na);for(let o=0,a=Na.length;o<a;o++){let l=Na[o];l.instanceId=r,l.object=this,e.push(l)}Na.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(s*this.count),s,this.count,Il,pi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gh=new D,Qm=new D,t0=new ce,Mi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=gh.subVectors(i,e).cross(Qm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(gh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||t0.getNormalMatrix(t),s=this.coplanarPoint(gh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new ai,e0=new xt(.5,.5),Da=new D,wr=class{constructor(t=new Mi,e=new Mi,i=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=oi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],b=r[12],M=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,p-g,A-b).normalize(),s[1].setComponents(c+o,d+h,p+g,A+b).normalize(),s[2].setComponents(c+a,d+u,p+_,A+M).normalize(),s[3].setComponents(c-a,d-u,p-_,A-M).normalize(),i)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,A-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,A-y).normalize(),e===oi)s[5].setComponents(c+l,d+f,p+m,A+y).normalize();else if(e===fo)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=e0.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Tr=class extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vf=new ve,Ah=new mo,Ua=new ai,Fa=new D,rs=class extends hn{constructor(t=new ge,e=new Tr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;vf.copy(s).invert(),Ah.copy(t.ray).applyMatrix4(vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);Fa.fromBufferAttribute(u,m),_f(Fa,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)Fa.fromBufferAttribute(u,g),_f(Fa,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _f(n,t,e,i,s,r,o){let a=Ah.distanceSqToPoint(n);if(a<e){let l=new D;Ah.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var os=class extends Qe{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bo=class extends Qe{constructor(t,e,i=hs,s,r,o,a=Un,l=Un,c,h=yr,u=1){if(h!==yr&&h!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},So=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ar=class n extends ge{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=i*2+r,_=s+1,m=new D,p=new D;for(let b=0;b<=g;b++){let M=0,y=0,A=0,E=0;if(b<=i){let v=b/i,x=v*Math.PI/2;y=-h-t*Math.cos(x),A=t*Math.sin(x),E=-t*Math.cos(x),M=v*u}else if(b<=i+r){let v=(b-i)/r;y=-h+v*e,A=t,E=0,M=u+v*f}else{let v=(b-i-r)/i,x=v*Math.PI/2;y=h+t*Math.sin(x),A=t*Math.cos(x),E=t*Math.sin(x),M=u+f+v*u}let R=Math.max(0,Math.min(1,M/d)),I=0;b===0?I=.5/s:b===g&&(I=-.5/s);for(let v=0;v<=s;v++){let x=v/s,L=x*Math.PI*2,F=Math.sin(L),U=Math.cos(L);p.x=-A*U,p.y=y,p.z=A*F,a.push(p.x,p.y,p.z),m.set(-A*U,E,A*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(x+I,R)}if(b>0){let v=(b-1)*_;for(let x=0;x<s;x++){let L=v+x,F=v+x+1,U=b*_+x,N=b*_+x+1;o.push(L,F,U),o.push(F,N,U)}}}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Fe=class n extends ge{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=i/2,p=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function b(){let y=new D,A=new D,E=0,R=(e-t)/i;for(let I=0;I<=r;I++){let v=[],x=I/r,L=x*(e-t)+t;for(let F=0;F<=s;F++){let U=F/s,N=U*l+a,B=Math.sin(N),O=Math.cos(N);A.x=L*B,A.y=-x*i+m,A.z=L*O,u.push(A.x,A.y,A.z),y.set(B,R,O).normalize(),f.push(y.x,y.y,y.z),d.push(U,1-x),v.push(g++)}_.push(v)}for(let I=0;I<s;I++)for(let v=0;v<r;v++){let x=_[v][I],L=_[v+1][I],F=_[v+1][I+1],U=_[v][I+1];(t>0||v!==0)&&(h.push(x,L,U),E+=3),(e>0||v!==r-1)&&(h.push(L,F,U),E+=3)}c.addGroup(p,E,0),p+=E}function M(y){let A=g,E=new xt,R=new D,I=0,v=y===!0?t:e,x=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;let L=g;for(let F=0;F<=s;F++){let N=F/s*l+a,B=Math.cos(N),O=Math.sin(N);R.x=v*O,R.y=m*x,R.z=v*B,u.push(R.x,R.y,R.z),f.push(0,x,0),E.x=B*.5+.5,E.y=O*.5*x+.5,d.push(E.x,E.y),g++}for(let F=0;F<s;F++){let U=A+F,N=L+F;y===!0?h.push(N,N+1,U):h.push(N+1,N,U),I+=3}c.addGroup(p,I,y===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cs=class n extends Fe{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class n extends ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new D,y=new D,A=new D;for(let E=0;E<e.length;E+=3)d(e[E+0],M),d(e[E+1],y),d(e[E+2],A),l(M,y,A,b)}function l(b,M,y,A){let E=A+1,R=[];for(let I=0;I<=E;I++){R[I]=[];let v=b.clone().lerp(y,I/E),x=M.clone().lerp(y,I/E),L=E-I;for(let F=0;F<=L;F++)F===0&&I===E?R[I][F]=v:R[I][F]=v.clone().lerp(x,F/L)}for(let I=0;I<E;I++)for(let v=0;v<2*(E-I)-1;v++){let x=Math.floor(v/2);v%2===0?(f(R[I][x+1]),f(R[I+1][x]),f(R[I][x])):(f(R[I][x+1]),f(R[I+1][x+1]),f(R[I+1][x]))}}function c(b){let M=new D;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(b),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let b=new D;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let y=m(b)/2/Math.PI+.5,A=p(b)/Math.PI+.5;o.push(y,1-A)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let M=o[b+0],y=o[b+2],A=o[b+4],E=Math.max(M,y,A),R=Math.min(M,y,A);E>.9&&R<.1&&(M<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,M){let y=b*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){let b=new D,M=new D,y=new D,A=new D,E=new xt,R=new xt,I=new xt;for(let v=0,x=0;v<r.length;v+=9,x+=6){b.set(r[v+0],r[v+1],r[v+2]),M.set(r[v+3],r[v+4],r[v+5]),y.set(r[v+6],r[v+7],r[v+8]),E.set(o[x+0],o[x+1]),R.set(o[x+2],o[x+3]),I.set(o[x+4],o[x+5]),A.copy(b).add(M).add(y).divideScalar(3);let L=m(A);_(E,x+0,b,L),_(R,x+2,M,L),_(I,x+4,y,L)}}function _(b,M,y,A){A<0&&b.x===1&&(o[M]=b.x-1),y.x===0&&y.z===0&&(o[M]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new xt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],o=[],a=new D,l=new ve;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(he(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(he(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Rr=class extends Xn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qa=class extends Rr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ba=new D,xh=new $h,vh=new $h,_h=new $h,as=class extends Xn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ba.subVectors(s[0],s[1]).add(s[0]),c=Ba);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ba.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ba),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),xh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),vh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),_h.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(xh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),vh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),_h.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(xh.calc(l),vh.calc(l),_h.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function n0(n,t){let e=1-n;return e*e*t}function i0(n,t){return 2*(1-n)*n*t}function s0(n,t){return n*n*t}function lo(n,t,e,i){return n0(n,t)+i0(n,e)+s0(n,i)}function r0(n,t){let e=1-n;return e*e*e*t}function o0(n,t){let e=1-n;return 3*e*e*n*t}function a0(n,t){return 3*(1-n)*n*n*t}function l0(n,t){return n*n*n*t}function co(n,t,e,i,s){return r0(n,t)+o0(n,e)+a0(n,i)+l0(n,s)}var Eo=class extends Xn{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(co(t,s.x,r.x,o.x,a.x),co(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends Xn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(co(t,s.x,r.x,o.x,a.x),co(t,s.y,r.y,o.y,a.y),co(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends Xn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Xn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends Xn{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(lo(t,s.x,r.x,o.x),lo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Xn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(lo(t,s.x,r.x,o.x),lo(t,s.y,r.y,o.y),lo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(yf(a,l.x,c.x,h.x,u.x),yf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:as,CubicBezierCurve:Eo,CubicBezierCurve3:tl,EllipseCurve:Rr,LineCurve:wo,LineCurve3:el,QuadraticBezierCurve:To,QuadraticBezierCurve3:Ao,SplineCurve:Ro}),il=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new nl[s.type]().fromJSON(s))}return this}},Co=class extends il{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wo(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new To(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Eo(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ro(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Rr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ki=class extends Co{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Co().fromJSON(s))}return this}};function c0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=xd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=p0(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=n[f],g=n[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Io(r,o,e,a,l,c,0),o}function xd(n,t,e,i,s){let r;if(s===w0(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Mf(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Mf(o/i|0,n[o],n[o+1],r);return r&&Cr(r,r.next)&&(Lo(r),r=r.next),r}function Is(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Cr(e,e.next)||ke(e.prev,e,e.next)===0)){if(Lo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Io(n,t,e,i,s,r,o){if(!n)return;!o&&r&&_0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?u0(n,i,s,r):h0(n)){t.push(l.i,n.i,c.i),Lo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=f0(Is(n),t),Io(n,t,e,i,s,r,2)):o===2&&d0(n,t,e,i,s,r):Io(Is(n),t,e,i,s,r,1);break}}}function h0(n){let t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ro(s,a,r,l,o,c,g.x,g.y)&&ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function u0(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),p=Rh(d,g,t,e,i),b=Rh(_,m,t,e,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=p&&y&&y.z<=b;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&ro(a,h,l,u,c,f,M.x,M.y)&&ke(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ro(a,h,l,u,c,f,y.x,y.y)&&ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&ro(a,h,l,u,c,f,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ro(a,h,l,u,c,f,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function f0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Cr(i,s)&&_d(i,e,e.next,s)&&Po(i,s)&&Po(s,i)&&(t.push(i.i,e.i,s.i),Lo(e),Lo(e.next),e=n=s),e=e.next}while(e!==n);return Is(e)}function d0(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&b0(o,a)){let l=yd(o,a);o=Is(o,o.next),l=Is(l,l.next),Io(o,t,e,i,s,r,0),Io(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function p0(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=xd(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(M0(c))}s.sort(m0);for(let r=0;r<s.length;r++)e=g0(s[r],e);return e}function m0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function g0(n,t){let e=x0(n,t);if(!e)return t;let i=yd(e,n);return Is(i,i.next),Is(e,e.next)}function x0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Cr(n,e))return e;do{if(Cr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&vd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Po(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&v0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function v0(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function _0(n,t,e,i){let s=n;do s.z===0&&(s.z=Rh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,y0(s)}function y0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Rh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function M0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function vd(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ro(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&vd(n,t,e,i,s,r,o,a)}function b0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!S0(n,t)&&(Po(n,t)&&Po(t,n)&&E0(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||Cr(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Cr(n,t){return n.x===t.x&&n.y===t.y}function _d(n,t,e,i){let s=za(ke(n,t,e)),r=za(ke(n,t,i)),o=za(ke(e,i,n)),a=za(ke(e,i,t));return!!(s!==r&&o!==a||s===0&&Oa(n,e,t)||r===0&&Oa(n,i,t)||o===0&&Oa(e,n,i)||a===0&&Oa(e,t,i))}function Oa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function za(n){return n>0?1:n<0?-1:0}function S0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&_d(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Po(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function E0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function yd(n,t){let e=Ch(n.i,n.x,n.y),i=Ch(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Mf(n,t,e,i){let s=Ch(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Lo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ch(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w0(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ih=class{static triangulate(t,e,i=2){return c0(t,e,i)}},bi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];bf(t),Sf(i,t);let o=t.length;e.forEach(bf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Sf(i,e[l]);let a=Ih.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function bf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Sf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var No=class n extends ge{constructor(t=new ki([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:T0,M,y=!1,A,E,R,I;p&&(M=p.getSpacedPoints(h),y=!0,f=!1,A=p.computeFrenetFrames(h,!1),E=new D,R=new D,I=new D),f||(m=0,d=0,g=0,_=0);let v=a.extractPoints(c),x=v.shape,L=v.holes;if(!bi.isClockWise(x)){x=x.reverse();for(let q=0,Z=L.length;q<Z;q++){let K=L[q];bi.isClockWise(K)&&(L[q]=K.reverse())}}function U(q){let K=10000000000000001e-36,X=q[0];for(let lt=1;lt<=q.length;lt++){let ht=lt%q.length,vt=q[ht],Gt=vt.x-X.x,Wt=vt.y-X.y,P=Gt*Gt+Wt*Wt,S=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(X.x),Math.abs(X.y)),V=K*S*S;if(P<=V){q.splice(ht,1),lt--;continue}X=vt}}U(x),L.forEach(U);let N=L.length,B=x;for(let q=0;q<N;q++){let Z=L[q];x=x.concat(Z)}function O(q,Z,K){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(Z,K)}let J=x.length;function W(q,Z,K){let X,lt,ht,vt=q.x-Z.x,Gt=q.y-Z.y,Wt=K.x-q.x,P=K.y-q.y,S=vt*vt+Gt*Gt,V=vt*P-Gt*Wt;if(Math.abs(V)>Number.EPSILON){let Q=Math.sqrt(S),ft=Math.sqrt(Wt*Wt+P*P),nt=Z.x-Gt/Q,Ft=Z.y+vt/Q,dt=K.x-P/ft,Rt=K.y+Wt/ft,_t=((dt-nt)*P-(Rt-Ft)*Wt)/(vt*P-Gt*Wt);X=nt+vt*_t-q.x,lt=Ft+Gt*_t-q.y;let rt=X*X+lt*lt;if(rt<=2)return new xt(X,lt);ht=Math.sqrt(rt/2)}else{let Q=!1;vt>Number.EPSILON?Wt>Number.EPSILON&&(Q=!0):vt<-Number.EPSILON?Wt<-Number.EPSILON&&(Q=!0):Math.sign(Gt)===Math.sign(P)&&(Q=!0),Q?(X=-Gt,lt=vt,ht=Math.sqrt(S)):(X=vt,lt=Gt,ht=Math.sqrt(S/2))}return new xt(X/ht,lt/ht)}let ot=[];for(let q=0,Z=B.length,K=Z-1,X=q+1;q<Z;q++,K++,X++)K===Z&&(K=0),X===Z&&(X=0),ot[q]=W(B[q],B[K],B[X]);let at=[],bt,et=ot.concat();for(let q=0,Z=N;q<Z;q++){let K=L[q];bt=[];for(let X=0,lt=K.length,ht=lt-1,vt=X+1;X<lt;X++,ht++,vt++)ht===lt&&(ht=0),vt===lt&&(vt=0),bt[X]=W(K[X],K[ht],K[vt]);at.push(bt),et=et.concat(bt)}let At;if(m===0)At=bi.triangulateShape(B,L);else{let q=[],Z=[];for(let K=0;K<m;K++){let X=K/m,lt=d*Math.cos(X*Math.PI/2),ht=g*Math.sin(X*Math.PI/2)+_;for(let vt=0,Gt=B.length;vt<Gt;vt++){let Wt=O(B[vt],ot[vt],ht);tt(Wt.x,Wt.y,-lt),X===0&&q.push(Wt)}for(let vt=0,Gt=N;vt<Gt;vt++){let Wt=L[vt];bt=at[vt];let P=[];for(let S=0,V=Wt.length;S<V;S++){let Q=O(Wt[S],bt[S],ht);tt(Q.x,Q.y,-lt),X===0&&P.push(Q)}X===0&&Z.push(P)}}At=bi.triangulateShape(q,Z)}let Lt=At.length,Ct=g+_;for(let q=0;q<J;q++){let Z=f?O(x[q],et[q],Ct):x[q];y?(R.copy(A.normals[0]).multiplyScalar(Z.x),E.copy(A.binormals[0]).multiplyScalar(Z.y),I.copy(M[0]).add(R).add(E),tt(I.x,I.y,I.z)):tt(Z.x,Z.y,0)}for(let q=1;q<=h;q++)for(let Z=0;Z<J;Z++){let K=f?O(x[Z],et[Z],Ct):x[Z];y?(R.copy(A.normals[q]).multiplyScalar(K.x),E.copy(A.binormals[q]).multiplyScalar(K.y),I.copy(M[q]).add(R).add(E),tt(I.x,I.y,I.z)):tt(K.x,K.y,u/h*q)}for(let q=m-1;q>=0;q--){let Z=q/m,K=d*Math.cos(Z*Math.PI/2),X=g*Math.sin(Z*Math.PI/2)+_;for(let lt=0,ht=B.length;lt<ht;lt++){let vt=O(B[lt],ot[lt],X);tt(vt.x,vt.y,u+K)}for(let lt=0,ht=L.length;lt<ht;lt++){let vt=L[lt];bt=at[lt];for(let Gt=0,Wt=vt.length;Gt<Wt;Gt++){let P=O(vt[Gt],bt[Gt],X);y?tt(P.x,P.y+M[h-1].y,M[h-1].x+K):tt(P.x,P.y,u+K)}}}j(),st();function j(){let q=s.length/3;if(f){let Z=0,K=J*Z;for(let X=0;X<Lt;X++){let lt=At[X];St(lt[2]+K,lt[1]+K,lt[0]+K)}Z=h+m*2,K=J*Z;for(let X=0;X<Lt;X++){let lt=At[X];St(lt[0]+K,lt[1]+K,lt[2]+K)}}else{for(let Z=0;Z<Lt;Z++){let K=At[Z];St(K[2],K[1],K[0])}for(let Z=0;Z<Lt;Z++){let K=At[Z];St(K[0]+J*h,K[1]+J*h,K[2]+J*h)}}i.addGroup(q,s.length/3-q,0)}function st(){let q=s.length/3,Z=0;k(B,Z),Z+=B.length;for(let K=0,X=L.length;K<X;K++){let lt=L[K];k(lt,Z),Z+=lt.length}i.addGroup(q,s.length/3-q,1)}function k(q,Z){let K=q.length;for(;--K>=0;){let X=K,lt=K-1;lt<0&&(lt=q.length-1);for(let ht=0,vt=h+m*2;ht<vt;ht++){let Gt=J*ht,Wt=J*(ht+1),P=Z+X+Gt,S=Z+lt+Gt,V=Z+lt+Wt,Q=Z+X+Wt;Nt(P,S,V,Q)}}}function tt(q,Z,K){l.push(q),l.push(Z),l.push(K)}function St(q,Z,K){ct(q),ct(Z),ct(K);let X=s.length/3,lt=b.generateTopUV(i,s,X-3,X-2,X-1);C(lt[0]),C(lt[1]),C(lt[2])}function Nt(q,Z,K,X){ct(q),ct(Z),ct(X),ct(Z),ct(K),ct(X);let lt=s.length/3,ht=b.generateSideWallUV(i,s,lt-6,lt-3,lt-2,lt-1);C(ht[0]),C(ht[1]),C(ht[3]),C(ht[1]),C(ht[2]),C(ht[3])}function ct(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function C(q){r.push(q.x),r.push(q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return A0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nl[s.type]().fromJSON(s)),new n(i,t.options)}},T0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,o),new xt(a,l),new xt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xt(o,1-l),new xt(c,1-u),new xt(f,1-g),new xt(_,1-p)]:[new xt(a,1-l),new xt(h,1-u),new xt(d,1-g),new xt(m,1-p)]}};function A0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Do=class n extends ge{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new D,f=new xt,d=new D,g=new D,_=new D,m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let b=0;b<=e;b++){let M=i+b*h*s,y=Math.sin(M),A=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*y,u.y=t[E].y,u.z=t[E].x*A,o.push(u.x,u.y,u.z),f.x=b/e,f.y=E/(t.length-1),a.push(f.x,f.y);let R=l[3*E+0]*y,I=l[3*E+1],v=l[3*E+0]*A;c.push(R,I,v)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){let y=M+b*t.length,A=y,E=y+t.length,R=y+t.length+1,I=y+1;r.push(A,E,I),r.push(R,I,E)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Uo=class n extends ja{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Cn=class n extends ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*f-o;for(let M=0;M<c;M++){let y=M*u-r;g.push(y,-b,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let M=b+c*p,y=b+c*(p+1),A=b+1+c*(p+1),E=b+1+c*p;d.push(M,y,E),d.push(y,A,E)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Fo=class n extends ge{constructor(t=new ki([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;bi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];bi.isClockWise(b)===!0&&(g[m]=b.reverse())}let _=bi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){let b=d[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=_.length;m<p;m++){let b=_[m],M=b[0]+u,y=b[1]+u,A=b[2]+u;i.push(M,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return R0(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function R0(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ci=class n extends ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let b=[],M=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){let E=A/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(E+y,1-M),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let M=h[p][b+1],y=h[p][b],A=h[p+1][b],E=h[p+1][b+1];(p!==0||o>0)&&d.push(M,y,E),(p!==i-1||l<Math.PI)&&d.push(y,A,E)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hi=class n extends ge{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Bo=class n extends ge{constructor(t=new Ao(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new xt,h=new D,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),b(),p()}function m(M){h=t.getPointAt(M/e,h);let y=o.normals[M],A=o.binormals[M];for(let E=0;E<=s;E++){let R=E/s*Math.PI*2,I=Math.sin(R),v=-Math.cos(R);l.x=v*y.x+I*A.x,l.y=v*y.y+I*A.y,l.z=v*y.z+I*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let A=(s+1)*(M-1)+(y-1),E=(s+1)*M+(y-1),R=(s+1)*M+y,I=(s+1)*(M-1)+y;g.push(A,E,I),g.push(E,R,I)}}function b(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)c.x=M/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new nl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ps=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ve=class extends Ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ir=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sl=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ka(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function C0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ls=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rl=class extends Ls{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sh:r=t,a=2*e-i;break;case Eh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sh:o=t,l=2*i-e;break;case Eh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,b=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*_+.5*g,y=d*m-d*_;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+b*o[c+A]+M*o[l+A]+y*o[u+A];return r}},ol=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},al=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ka(e,this.TimeBufferType),this.values=ka(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ka(t.times,Array),values:ka(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ho:e=this.InterpolantFactoryMethodDiscrete;break;case Xa:e=this.InterpolantFactoryMethodLinear;break;case Ha:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Ha}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&C0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ha,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Xa;var ls=class extends qn{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=ho;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};ll.prototype.ValueTypeName="color";var cl=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};cl.prototype.ValueTypeName="number";var hl=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Oo=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends qn{constructor(t,e,i){super(t,e,i)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=ho;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};ul.prototype.ValueTypeName="vector";var fl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Md=new fl,dl=class{constructor(t){this.manager=t!==void 0?t:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},zo=class extends Pr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},yh=new ve,Ef=new D,wf=new D,pl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ef),wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wf),e.updateMatrixWorld(),yh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Tf=new ve,so=new D,Mh=new D,Ph=class extends pl{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),so.setFromMatrixPosition(t.matrixWorld),i.position.copy(so),Mh.copy(i.position),Mh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Mh),i.updateMatrixWorld(),s.makeTranslation(-so.x,-so.y,-so.z),Tf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tf,i.coordinateSystem,i.reversedDepth)}},ko=class extends Pr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ph}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ns=class extends _o{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lh=class extends pl{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ho=class extends Pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Lh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ml=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Jh="\\[\\]\\.:\\/",I0=new RegExp("["+Jh+"]","g"),Kh="[^"+Jh+"]",P0="[^"+Jh.replace("\\.","")+"]",L0=/((?:WC+[\/:])*)/.source.replace("WC",Kh),N0=/(WCOD+)?/.source.replace("WCOD",P0),D0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),U0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),F0=new RegExp("^"+L0+N0+D0+U0+"$"),B0=["material","materials","bones","map"],Nh=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I0,"")}static parseTrackName(t){let e=F0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);B0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Nh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r1=new Float32Array(1);function jh(n,t,e,i){let s=O0(i);switch(e){case Vh:return n*t;case Il:return n*t/s.components*s.byteLength;case Pl:return n*t/s.components*s.byteLength;case Xo:return n*t*2/s.components*s.byteLength;case Ll:return n*t*2/s.components*s.byteLength;case Gh:return n*t*3/s.components*s.byteLength;case mn:return n*t*4/s.components*s.byteLength;case Nl:return n*t*4/s.components*s.byteLength;case qo:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zo:case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ul:case Bl:return Math.max(n,16)*Math.max(t,8)/4;case Dl:case Fl:return Math.max(n,8)*Math.max(t,8)/2;case Ol:case zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ec:case nc:case ic:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sc:case rc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case oc:case ac:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O0(n){switch(n){case Yn:case Oh:return{byteLength:1,components:1};case Lr:case zh:case us:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case hs:case Al:case pi:return{byteLength:4,components:1};case kh:case Hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function X0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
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
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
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
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rg=`#ifdef USE_IRIDESCENCE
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
#endif`,og=`#ifdef USE_BUMPMAP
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mg=`#define PI 3.141592653589793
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
} // validated`,gg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xg=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bg=`uniform bool receiveShadow;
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
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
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
#endif`,Wg=`struct PhysicalMaterial {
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
}`,Xg=`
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ex=`#if defined( USE_POINTS_UV )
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
#endif`,nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,px=`#ifdef USE_NORMALMAP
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
#endif`,mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ix=`float getShadowMask() {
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
}`,Px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lx=`#ifdef USE_SKINNING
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
#endif`,Nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,jx=`#if DEPTH_PACKING == 3200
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
}`,Qx=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`uniform float scale;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#define LAMBERT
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define MATCAP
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
}`,hv=`#define MATCAP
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
}`,uv=`#define NORMAL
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
}`,fv=`#define NORMAL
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
}`,dv=`#define PHONG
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
}`,pv=`#define PHONG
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
}`,mv=`#define STANDARD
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
}`,gv=`#define STANDARD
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
}`,xv=`#define TOON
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
}`,vv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,yv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,bv=`uniform vec3 color;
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
}`,Sv=`uniform float rotation;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:q0,alphahash_pars_fragment:Y0,alphamap_fragment:Z0,alphamap_pars_fragment:$0,alphatest_fragment:J0,alphatest_pars_fragment:K0,aomap_fragment:j0,aomap_pars_fragment:Q0,batching_pars_vertex:tg,batching_vertex:eg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:sg,iridescence_fragment:rg,bumpmap_pars_fragment:og,clipping_planes_fragment:ag,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:cg,clipping_planes_vertex:hg,color_fragment:ug,color_pars_fragment:fg,color_pars_vertex:dg,color_vertex:pg,common:mg,cube_uv_reflection_fragment:gg,defaultnormal_vertex:xg,displacementmap_pars_vertex:vg,displacementmap_vertex:_g,emissivemap_fragment:yg,emissivemap_pars_fragment:Mg,colorspace_fragment:bg,colorspace_pars_fragment:Sg,envmap_fragment:Eg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Tg,envmap_pars_vertex:Ag,envmap_physical_pars_fragment:Og,envmap_vertex:Rg,fog_vertex:Cg,fog_pars_vertex:Ig,fog_fragment:Pg,fog_pars_fragment:Lg,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:Fg,lights_pars_begin:Bg,lights_toon_fragment:zg,lights_toon_pars_fragment:kg,lights_phong_fragment:Hg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Wg,lights_fragment_begin:Xg,lights_fragment_maps:qg,lights_fragment_end:Yg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:$g,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:Kg,map_fragment:jg,map_pars_fragment:Qg,map_particle_fragment:tx,map_particle_pars_fragment:ex,metalnessmap_fragment:nx,metalnessmap_pars_fragment:ix,morphinstance_vertex:sx,morphcolor_vertex:rx,morphnormal_vertex:ox,morphtarget_pars_vertex:ax,morphtarget_vertex:lx,normal_fragment_begin:cx,normal_fragment_maps:hx,normal_pars_fragment:ux,normal_pars_vertex:fx,normal_vertex:dx,normalmap_pars_fragment:px,clearcoat_normal_fragment_begin:mx,clearcoat_normal_fragment_maps:gx,clearcoat_pars_fragment:xx,iridescence_pars_fragment:vx,opaque_fragment:_x,packing:yx,premultiplied_alpha_fragment:Mx,project_vertex:bx,dithering_fragment:Sx,dithering_pars_fragment:Ex,roughnessmap_fragment:wx,roughnessmap_pars_fragment:Tx,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Rx,shadowmap_vertex:Cx,shadowmask_pars_fragment:Ix,skinbase_vertex:Px,skinning_pars_vertex:Lx,skinning_vertex:Nx,skinnormal_vertex:Dx,specularmap_fragment:Ux,specularmap_pars_fragment:Fx,tonemapping_fragment:Bx,tonemapping_pars_fragment:Ox,transmission_fragment:zx,transmission_pars_fragment:kx,uv_pars_fragment:Hx,uv_pars_vertex:Vx,uv_vertex:Gx,worldpos_vertex:Wx,background_vert:Xx,background_frag:qx,backgroundCube_vert:Yx,backgroundCube_frag:Zx,cube_vert:$x,cube_frag:Jx,depth_vert:Kx,depth_frag:jx,distanceRGBA_vert:Qx,distanceRGBA_frag:tv,equirect_vert:ev,equirect_frag:nv,linedashed_vert:iv,linedashed_frag:sv,meshbasic_vert:rv,meshbasic_frag:ov,meshlambert_vert:av,meshlambert_frag:lv,meshmatcap_vert:cv,meshmatcap_frag:hv,meshnormal_vert:uv,meshnormal_frag:fv,meshphong_vert:dv,meshphong_frag:pv,meshphysical_vert:mv,meshphysical_frag:gv,meshtoon_vert:xv,meshtoon_frag:vv,points_vert:_v,points_frag:yv,shadow_vert:Mv,shadow_frag:bv,sprite_vert:Sv,sprite_frag:Ev},Pt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Ai={basic:{uniforms:gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:gn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:gn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:gn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:gn([Pt.points,Pt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:gn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:gn([Pt.common,Pt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:gn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:gn([Pt.sprite,Pt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:gn([Pt.common,Pt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:gn([Pt.lights,Pt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Ai.physical={uniforms:gn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var uc={r:0,b:0,g:0},Os=new Fn,wv=new ve;function Tv(n,t,e,i,s,r,o){let a=new ee(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function _(M){let y=!1,A=g(M);A===null?p(a,l):A&&A.isColor&&(p(A,1),y=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,y){let A=g(y);A&&(A.isCubeTexture||A.mapping===Go)?(h===void 0&&(h=new Kt(new ei(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Bs(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Os.copy(y.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(Os)),h.material.toneMapped=_e.getTransfer(A.colorSpace)!==Ee,(u!==A||f!==A.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Kt(new Cn(2,2),new He({name:"BackgroundMaterial",uniforms:Bs(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=_e.getTransfer(A.colorSpace)!==Ee,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(uc,Zh(n)),i.buffers.color.setClear(uc.r,uc.g,uc.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:m,dispose:b}}function Av(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(x,L,F,U,N){let B=!1,O=u(U,F,L);r!==O&&(r=O,c(r.object)),B=d(x,U,F,N),B&&g(x,U,F,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(x,L,F,U),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function u(x,L,F){let U=F.wireframe===!0,N=i[x.id];N===void 0&&(N={},i[x.id]=N);let B=N[L.id];B===void 0&&(B={},N[L.id]=B);let O=B[U];return O===void 0&&(O=f(l()),B[U]=O),O}function f(x){let L=[],F=[],U=[];for(let N=0;N<e;N++)L[N]=0,F[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:U,object:x,attributes:{},index:null}}function d(x,L,F,U){let N=r.attributes,B=L.attributes,O=0,J=F.getAttributes();for(let W in J)if(J[W].location>=0){let at=N[W],bt=B[W];if(bt===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(bt=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(bt=x.instanceColor)),at===void 0||at.attribute!==bt||bt&&at.data!==bt.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function g(x,L,F,U){let N={},B=L.attributes,O=0,J=F.getAttributes();for(let W in J)if(J[W].location>=0){let at=B[W];at===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(at=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(at=x.instanceColor));let bt={};bt.attribute=at,at&&at.data&&(bt.data=at.data),N[W]=bt,O++}r.attributes=N,r.attributesNum=O,r.index=U}function _(){let x=r.newAttributes;for(let L=0,F=x.length;L<F;L++)x[L]=0}function m(x){p(x,0)}function p(x,L){let F=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;F[x]=1,U[x]===0&&(n.enableVertexAttribArray(x),U[x]=1),N[x]!==L&&(n.vertexAttribDivisor(x,L),N[x]=L)}function b(){let x=r.newAttributes,L=r.enabledAttributes;for(let F=0,U=L.length;F<U;F++)L[F]!==x[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function M(x,L,F,U,N,B,O){O===!0?n.vertexAttribIPointer(x,L,F,N,B):n.vertexAttribPointer(x,L,F,U,N,B)}function y(x,L,F,U){_();let N=U.attributes,B=F.getAttributes(),O=L.defaultAttributeValues;for(let J in B){let W=B[J];if(W.location>=0){let ot=N[J];if(ot===void 0&&(J==="instanceMatrix"&&x.instanceMatrix&&(ot=x.instanceMatrix),J==="instanceColor"&&x.instanceColor&&(ot=x.instanceColor)),ot!==void 0){let at=ot.normalized,bt=ot.itemSize,et=t.get(ot);if(et===void 0)continue;let At=et.buffer,Lt=et.type,Ct=et.bytesPerElement,j=Lt===n.INT||Lt===n.UNSIGNED_INT||ot.gpuType===Al;if(ot.isInterleavedBufferAttribute){let st=ot.data,k=st.stride,tt=ot.offset;if(st.isInstancedInterleavedBuffer){for(let St=0;St<W.locationSize;St++)p(W.location+St,st.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let St=0;St<W.locationSize;St++)m(W.location+St);n.bindBuffer(n.ARRAY_BUFFER,At);for(let St=0;St<W.locationSize;St++)M(W.location+St,bt/W.locationSize,Lt,at,k*Ct,(tt+bt/W.locationSize*St)*Ct,j)}else{if(ot.isInstancedBufferAttribute){for(let st=0;st<W.locationSize;st++)p(W.location+st,ot.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let st=0;st<W.locationSize;st++)m(W.location+st);n.bindBuffer(n.ARRAY_BUFFER,At);for(let st=0;st<W.locationSize;st++)M(W.location+st,bt/W.locationSize,Lt,at,bt*Ct,bt/W.locationSize*st*Ct,j)}}else if(O!==void 0){let at=O[J];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(W.location,at);break;case 3:n.vertexAttrib3fv(W.location,at);break;case 4:n.vertexAttrib4fv(W.location,at);break;default:n.vertexAttrib1fv(W.location,at)}}}}b()}function A(){I();for(let x in i){let L=i[x];for(let F in L){let U=L[F];for(let N in U)h(U[N].object),delete U[N];delete L[F]}delete i[x]}}function E(x){if(i[x.id]===void 0)return;let L=i[x.id];for(let F in L){let U=L[F];for(let N in U)h(U[N].object),delete U[N];delete L[F]}delete i[x.id]}function R(x){for(let L in i){let F=i[L];if(F[x.id]===void 0)continue;let U=F[x.id];for(let N in U)h(U[N].object),delete U[N];delete F[x.id]}}function I(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Rv(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Cv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==mn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Yn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==pi&&!I)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:A,maxSamples:E}}function Iv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Mi,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,M=b*4,y=p.clippingState||null;l.value=y,y=h(g,f,M,d);for(let A=0;A!==M;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=d;M!==_;++M,y+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Pv(n){let t=new WeakMap;function e(o,a){return a===El?o.mapping=Ds:a===wl&&(o.mapping=Us),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===El||a===wl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ja(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Fr=4,bd=[.125,.215,.35,.446,.526,.582],Hs=20,Qh=new Ns,Sd=new ee,tu=null,eu=0,nu=0,iu=!1,ks=(1+Math.sqrt(5))/2,Ur=1/ks,Ed=[new D(-ks,Ur,0),new D(ks,Ur,0),new D(-Ur,0,ks),new D(Ur,0,ks),new D(0,ks,-Ur),new D(0,ks,Ur),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Lv=new D,pc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Lv}=r;tu=this._renderer.getRenderTarget(),eu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tu,eu,nu),this._renderer.xr.enabled=iu,t.scissorTest=!1,fc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tu=this._renderer.getRenderTarget(),eu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:us,format:mn,colorSpace:Bi,depthBuffer:!1},s=wd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nv(r)),this._blurMaterial=Dv(r,t,e)}return s}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,Qh)}_sceneToCubeUV(t,e,i,s,r){let l=new cn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Sd),u.toneMapping=fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new wi({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new Kt(new ei,_),p=!1,b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,p=!0):(_.color.copy(Sd),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let A=this._cubeSize;fc(s,y*A,M>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ds||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Td());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;fc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Qh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ed[(s-r-1)%Ed.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Kt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Hs;m>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hs}`);let p=[],b=0;for(let R=0;R<Hs;++R){let I=R/_,v=Math.exp(-I*I/2);p.push(v),R===0?b+=v:R<m&&(b+=2*v)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let y=this._sizeLods[s],A=3*y*(s>M-Fr?s-M+Fr:0),E=4*(this._cubeSize-y);fc(e,A,E,3*y,2*y),l.setRenderTarget(e),l.render(u,Qh)}};function Nv(n){let t=[],e=[],i=[],s=n,r=n-Fr+1+bd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Fr?l=bd[o-n+Fr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),M=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let E=0;E<d;E++){let R=E%3*2/3-1,I=E>2?0:-1,v=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];b.set(v,_*g*E),M.set(f,m*g*E);let x=[E,E,E,E,E,E];y.set(x,p*g*E)}let A=new ge;A.setAttribute("position",new ue(b,_)),A.setAttribute("uv",new ue(M,m)),A.setAttribute("faceIndex",new ue(y,p)),t.push(A),s>Fr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function wd(n,t,e){let i=new ti(n,t,e);return i.texture.mapping=Go,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Dv(n,t,e){let i=new Float32Array(Hs),s=new D(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:du(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Td(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:du(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Ad(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function du(){return`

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
	`}function Uv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===El||l===wl,h=l===Ds||l===Us;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new pc(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new pc(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Fv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&br("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Bv(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let M=0,y=b.length;M<y;M+=3){let A=b[M+0],E=b[M+1],R=b[M+2];f.push(A,E,E,R,R,A)}}else if(g!==void 0){let b=g.array;_=g.version;for(let M=0,y=b.length/3-1;M<y;M+=3){let A=M+0,E=M+1,R=M+2;f.push(A,E,E,R,R,A)}}else return;let m=new(Yh(f)?vo:xo)(f,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ov(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*_[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function kv(n,t,e){let i=new WeakMap,s=new Se;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let v=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*A*4*u),R=new As(E,y,A,u);R.type=pi,R.needsUpdate=!0;let I=M*4;for(let x=0;x<u;x++){let L=m[x],F=p[x],U=b[x],N=y*A*4*x;for(let B=0;B<L.count;B++){let O=B*I;d===!0&&(s.fromBufferAttribute(L,B),E[N+O+0]=s.x,E[N+O+1]=s.y,E[N+O+2]=s.z,E[N+O+3]=0),g===!0&&(s.fromBufferAttribute(F,B),E[N+O+4]=s.x,E[N+O+5]=s.y,E[N+O+6]=s.z,E[N+O+7]=0),_===!0&&(s.fromBufferAttribute(U,B),E[N+O+8]=s.x,E[N+O+9]=s.y,E[N+O+10]=s.z,E[N+O+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new xt(y,A)},i.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Hv(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var qd=new Qe,Rd=new bo(1,1),Yd=new As,Zd=new Za,$d=new yo,Cd=[],Id=[],Pd=new Float32Array(16),Ld=new Float32Array(9),Nd=new Float32Array(4);function Or(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Cd[s];if(r===void 0&&(r=new Float32Array(s),Cd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function en(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gc(n,t){let e=Id[t];e===void 0&&(e=new Int32Array(t),Id[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Vv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2fv(this.addr,t),en(e,t)}}function Wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;n.uniform3fv(this.addr,t),en(e,t)}}function Xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4fv(this.addr,t),en(e,t)}}function qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Nd.set(i),n.uniformMatrix2fv(this.addr,!1,Nd),en(e,i)}}function Yv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Ld.set(i),n.uniformMatrix3fv(this.addr,!1,Ld),en(e,i)}}function Zv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Pd.set(i),n.uniformMatrix4fv(this.addr,!1,Pd),en(e,i)}}function $v(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2iv(this.addr,t),en(e,t)}}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3iv(this.addr,t),en(e,t)}}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4iv(this.addr,t),en(e,t)}}function Qv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2uiv(this.addr,t),en(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3uiv(this.addr,t),en(e,t)}}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4uiv(this.addr,t),en(e,t)}}function i_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Rd.compareFunction=Wh,r=Rd):r=qd,e.setTexture2D(t||r,s)}function s_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zd,s)}function r_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||$d,s)}function o_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Yd,s)}function a_(n){switch(n){case 5126:return Vv;case 35664:return Gv;case 35665:return Wv;case 35666:return Xv;case 35674:return qv;case 35675:return Yv;case 35676:return Zv;case 5124:case 35670:return $v;case 35667:case 35671:return Jv;case 35668:case 35672:return Kv;case 35669:case 35673:return jv;case 5125:return Qv;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}function l_(n,t){n.uniform1fv(this.addr,t)}function c_(n,t){let e=Or(t,this.size,2);n.uniform2fv(this.addr,e)}function h_(n,t){let e=Or(t,this.size,3);n.uniform3fv(this.addr,e)}function u_(n,t){let e=Or(t,this.size,4);n.uniform4fv(this.addr,e)}function f_(n,t){let e=Or(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function d_(n,t){let e=Or(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function p_(n,t){let e=Or(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function m_(n,t){n.uniform1iv(this.addr,t)}function g_(n,t){n.uniform2iv(this.addr,t)}function x_(n,t){n.uniform3iv(this.addr,t)}function v_(n,t){n.uniform4iv(this.addr,t)}function __(n,t){n.uniform1uiv(this.addr,t)}function y_(n,t){n.uniform2uiv(this.addr,t)}function M_(n,t){n.uniform3uiv(this.addr,t)}function b_(n,t){n.uniform4uiv(this.addr,t)}function S_(n,t,e){let i=this.cache,s=t.length,r=gc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qd,r[o])}function E_(n,t,e){let i=this.cache,s=t.length,r=gc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zd,r[o])}function w_(n,t,e){let i=this.cache,s=t.length,r=gc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$d,r[o])}function T_(n,t,e){let i=this.cache,s=t.length,r=gc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yd,r[o])}function A_(n){switch(n){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return f_;case 35675:return d_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return v_;case 5125:return __;case 36294:return y_;case 36295:return M_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}var ru=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=a_(e.type)}},ou=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A_(e.type)}},au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},su=/(\w+)(\])?(\[|\.)?/g;function Dd(n,t){n.seq.push(t),n.map[t.id]=t}function R_(n,t,e){let i=n.name,s=i.length;for(su.lastIndex=0;;){let r=su.exec(i),o=su.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dd(e,c===void 0?new ru(a,n,t):new ou(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new au(a),Dd(e,u)),e=u}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);R_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ud(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var C_=37297,I_=0;function P_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Fd=new ce;function L_(n){_e._getMatrix(Fd,_e.workingColorSpace,n);let t=`mat3( ${Fd.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case uo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Bd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+P_(n.getShaderSource(t),a)}else return r}function N_(n,t){let e=L_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function D_(n,t){let e;switch(t){case Jf:e="Linear";break;case Kf:e="Reinhard";break;case jf:e="Cineon";break;case Qf:e="ACESFilmic";break;case ed:e="AgX";break;case nd:e="Neutral";break;case td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dc=new D;function U_(){_e.getLuminanceCoefficients(dc);let n=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function B_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function O_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ko(n){return n!==""}function Od(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(n){return n.replace(z_,H_)}var k_=new Map;function H_(n,t){let e=oe[t];if(e===void 0){let i=k_.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return lu(e)}var V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(n){return n.replace(V_,G_)}function G_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function W_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vo?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function X_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Us:t="ENVMAP_TYPE_CUBE";break;case Go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function q_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Us&&(t="ENVMAP_MODE_REFRACTION"),t}function Y_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sl:t="ENVMAP_BLENDING_MULTIPLY";break;case Zf:t="ENVMAP_BLENDING_MIX";break;case $f:t="ENVMAP_BLENDING_ADD";break}return t}function Z_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function $_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=W_(e),c=X_(e),h=q_(e),u=Y_(e),f=Z_(e),d=F_(e),g=B_(r),_=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ko).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ko).join(`
`),p.length>0&&(p+=`
`)):(m=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),p=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?oe.tonemapping_pars_fragment:"",e.toneMapping!==fi?D_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,N_("linearToOutputTexel",e.outputColorSpace),U_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ko).join(`
`)),o=lu(o),o=Od(o,e),o=zd(o,e),a=lu(a),a=Od(a,e),a=zd(a,e),o=kd(o),a=kd(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+m+o,y=b+p+a,A=Ud(s,s.VERTEX_SHADER,M),E=Ud(s,s.FRAGMENT_SHADER,y);s.attachShader(_,A),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(L){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(A)||"",N=s.getShaderInfoLog(E)||"",B=F.trim(),O=U.trim(),J=N.trim(),W=!0,ot=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,A,E);else{let at=Bd(s,A,"vertex"),bt=Bd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+at+`
`+bt)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||J==="")&&(ot=!1);ot&&(L.diagnostics={runnable:W,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(A),s.deleteShader(E),I=new Br(s,_),v=O_(s,_)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,C_)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}var J_=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new hu(t),e.set(t,i)),i}},hu=class{constructor(t){this.id=J_++,this.code=t,this.usedTimes=0}};function K_(n,t,e,i,s,r,o){let a=new go,l=new cu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,x,L,F,U){let N=F.fog,B=U.geometry,O=v.isMeshStandardMaterial?F.environment:null,J=(v.isMeshStandardMaterial?e:t).get(v.envMap||O),W=J&&J.mapping===Go?J.image.height:null,ot=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let at=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,bt=at!==void 0?at.length:0,et=0;B.morphAttributes.position!==void 0&&(et=1),B.morphAttributes.normal!==void 0&&(et=2),B.morphAttributes.color!==void 0&&(et=3);let At,Lt,Ct,j;if(ot){let xe=Ai[ot];At=xe.vertexShader,Lt=xe.fragmentShader}else At=v.vertexShader,Lt=v.fragmentShader,l.update(v),Ct=l.getVertexShaderID(v),j=l.getFragmentShaderID(v);let st=n.getRenderTarget(),k=n.state.buffers.depth.getReversed(),tt=U.isInstancedMesh===!0,St=U.isBatchedMesh===!0,Nt=!!v.map,ct=!!v.matcap,C=!!J,q=!!v.aoMap,Z=!!v.lightMap,K=!!v.bumpMap,X=!!v.normalMap,lt=!!v.displacementMap,ht=!!v.emissiveMap,vt=!!v.metalnessMap,Gt=!!v.roughnessMap,Wt=v.anisotropy>0,P=v.clearcoat>0,S=v.dispersion>0,V=v.iridescence>0,Q=v.sheen>0,ft=v.transmission>0,nt=Wt&&!!v.anisotropyMap,Ft=P&&!!v.clearcoatMap,dt=P&&!!v.clearcoatNormalMap,Rt=P&&!!v.clearcoatRoughnessMap,_t=V&&!!v.iridescenceMap,rt=V&&!!v.iridescenceThicknessMap,yt=Q&&!!v.sheenColorMap,zt=Q&&!!v.sheenRoughnessMap,Dt=!!v.specularMap,Tt=!!v.specularColorMap,Zt=!!v.specularIntensityMap,z=ft&&!!v.transmissionMap,pt=ft&&!!v.thicknessMap,Mt=!!v.gradientMap,Bt=!!v.alphaMap,mt=v.alphaTest>0,ut=!!v.alphaHash,Ht=!!v.extensions,se=fi;v.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(se=n.toneMapping);let be={shaderID:ot,shaderType:v.type,shaderName:v.name,vertexShader:At,fragmentShader:Lt,defines:v.defines,customVertexShaderID:Ct,customFragmentShaderID:j,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:St,batchingColor:St&&U._colorsTexture!==null,instancing:tt,instancingColor:tt&&U.instanceColor!==null,instancingMorph:tt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Bi,alphaToCoverage:!!v.alphaToCoverage,map:Nt,matcap:ct,envMap:C,envMapMode:C&&J.mapping,envMapCubeUVHeight:W,aoMap:q,lightMap:Z,bumpMap:K,normalMap:X,displacementMap:f&&lt,emissiveMap:ht,normalMapObjectSpace:X&&v.normalMapType===rd,normalMapTangentSpace:X&&v.normalMapType===cc,metalnessMap:vt,roughnessMap:Gt,anisotropy:Wt,anisotropyMap:nt,clearcoat:P,clearcoatMap:Ft,clearcoatNormalMap:dt,clearcoatRoughnessMap:Rt,dispersion:S,iridescence:V,iridescenceMap:_t,iridescenceThicknessMap:rt,sheen:Q,sheenColorMap:yt,sheenRoughnessMap:zt,specularMap:Dt,specularColorMap:Tt,specularIntensityMap:Zt,transmission:ft,transmissionMap:z,thicknessMap:pt,gradientMap:Mt,opaque:v.transparent===!1&&v.blending===ws&&v.alphaToCoverage===!1,alphaMap:Bt,alphaTest:mt,alphaHash:ut,combine:v.combine,mapUv:Nt&&_(v.map.channel),aoMapUv:q&&_(v.aoMap.channel),lightMapUv:Z&&_(v.lightMap.channel),bumpMapUv:K&&_(v.bumpMap.channel),normalMapUv:X&&_(v.normalMap.channel),displacementMapUv:lt&&_(v.displacementMap.channel),emissiveMapUv:ht&&_(v.emissiveMap.channel),metalnessMapUv:vt&&_(v.metalnessMap.channel),roughnessMapUv:Gt&&_(v.roughnessMap.channel),anisotropyMapUv:nt&&_(v.anisotropyMap.channel),clearcoatMapUv:Ft&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:dt&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:zt&&_(v.sheenRoughnessMap.channel),specularMapUv:Dt&&_(v.specularMap.channel),specularColorMapUv:Tt&&_(v.specularColorMap.channel),specularIntensityMapUv:Zt&&_(v.specularIntensityMap.channel),transmissionMapUv:z&&_(v.transmissionMap.channel),thicknessMapUv:pt&&_(v.thicknessMap.channel),alphaMapUv:Bt&&_(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(X||Wt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Nt||Bt),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:k,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:et,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Nt&&v.map.isVideoTexture===!0&&_e.getTransfer(v.map.colorSpace)===Ee,decodeVideoTextureEmissive:ht&&v.emissiveMap.isVideoTexture===!0&&_e.getTransfer(v.emissiveMap.colorSpace)===Ee,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===we,flipSided:v.side===un,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ht&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&v.extensions.multiDraw===!0||St)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function p(v){let x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)x.push(L),x.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(b(x,v),M(x,v),x.push(n.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function b(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function M(v,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let x=g[v.type],L;if(x){let F=Ai[x];L=gd.clone(F.uniforms)}else L=v.uniforms;return L}function A(v,x){let L;for(let F=0,U=h.length;F<U;F++){let N=h[F];if(N.cacheKey===x){L=N,++L.usedTimes;break}}return L===void 0&&(L=new $_(n,x,v,r),h.push(L)),L}function E(v){if(--v.usedTimes===0){let x=h.indexOf(v);h[x]=h[h.length-1],h.pop(),v.destroy()}}function R(v){l.remove(v)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:I}}function j_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Q_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Vd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Gd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Q_),i.length>1&&i.sort(f||Vd),s.length>1&&s.sort(f||Vd)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ty(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Gd,n.set(i,[o])):s>=r.length?(o=new Gd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ey(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ee};break;case"SpotLight":e={position:new D,direction:new D,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function ny(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var iy=0;function sy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ry(n){let t=new ey,e=ny(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new ve,o=new ve;function a(c){let h=0,u=0,f=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,b=0,M=0,y=0,A=0,E=0,R=0;c.sort(sy);for(let v=0,x=c.length;v<x;v++){let L=c[v],F=L.color,U=L.intensity,N=L.distance,B=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*U,u+=F.g*U,f+=F.b*U;else if(L.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(L.sh.coefficients[O],U);R++}else if(L.isDirectionalLight){let O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,W=e.get(L);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=L.shadow.matrix,b++}i.directional[d]=O,d++}else if(L.isSpotLight){let O=t.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(F).multiplyScalar(U),O.distance=N,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,i.spot[_]=O;let J=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,J.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[_]=J.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=B,y++}_++}else if(L.isRectAreaLight){let O=t.get(L);O.color.copy(F).multiplyScalar(U),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=O,m++}else if(L.isPointLight){let O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){let J=L.shadow,W=e.get(L);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=O,g++}else if(L.isHemisphereLight){let O=t.get(L);O.skyColor.copy(L.color).multiplyScalar(U),O.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[p]=O,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==M||I.numSpotShadows!==y||I.numSpotMaps!==A||I.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+A-E,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,I.directionalLength=d,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=M,I.numSpotShadows=y,I.numSpotMaps=A,I.numLightProbes=R,i.version=iy++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let M=c[p];if(M.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(M.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Wd(n){let t=new ry(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function oy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wd(n),t.set(s,[a])):r>=o.length?(a=new Wd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`;function cy(n,t,e){let i=new wr,s=new xt,r=new xt,o=new Se,a=new Ir({depthPacking:lc}),l=new sl,c={},h=e.maxTextureSize,u={[Fi]:un,[un]:Fi,[we]:we},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:ay,fragmentShader:ly}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ge;g.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Kt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vo;let p=this.type;this.render=function(E,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let v=n.getRenderTarget(),x=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Hi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=p!==Ti&&this.type===Ti,N=p===Ti&&this.type!==Ti;for(let B=0,O=E.length;B<O;B++){let J=E[B],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ot=W.getFrameExtents();if(s.multiply(ot),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,W.mapSize.y=r.y)),W.map===null||U===!0||N===!0){let bt=this.type!==Ti?{minFilter:Un,magFilter:Un}:{};W.map!==null&&W.map.dispose(),W.map=new ti(s.x,s.y,bt),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let at=W.getViewportCount();for(let bt=0;bt<at;bt++){let et=W.getViewport(bt);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),F.viewport(o),W.updateMatrices(J,bt),i=W.getFrustum(),y(R,I,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Ti&&b(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(v,x,L)};function b(E,R){let I=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ti(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,I,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,I,d,_,null)}function M(E,R,I,v){let x=null,L=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)x=L;else if(x=I.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=x.uuid,U=R.uuid,N=c[F];N===void 0&&(N={},c[F]=N);let B=N[U];B===void 0&&(B=x.clone(),N[U]=B,R.addEventListener("dispose",A)),x=B}if(x.visible=R.visible,x.wireframe=R.wireframe,v===Ti?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:u[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let F=n.properties.get(x);F.light=I}return x}function y(E,R,I,v,x){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Ti)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let U=t.update(E),N=E.material;if(Array.isArray(N)){let B=U.groups;for(let O=0,J=B.length;O<J;O++){let W=B[O],ot=N[W.materialIndex];if(ot&&ot.visible){let at=M(E,ot,v,x);E.onBeforeShadow(n,E,R,I,U,at,W),n.renderBufferDirect(I,null,U,at,E,W),E.onAfterShadow(n,E,R,I,U,at,W)}}}else if(N.visible){let B=M(E,N,v,x);E.onBeforeShadow(n,E,R,I,U,B,null),n.renderBufferDirect(I,null,U,B,E,null),E.onAfterShadow(n,E,R,I,U,B,null)}}let F=E.children;for(let U=0,N=F.length;U<N;U++)y(F[U],R,I,v,x)}function A(E){E.target.removeEventListener("dispose",A);for(let I in c){let v=c[I],x=E.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}var hy={[gl]:xl,[vl]:Ml,[_l]:bl,[Ts]:yl,[xl]:gl,[Ml]:vl,[bl]:_l,[yl]:Ts};function uy(n,t){function e(){let z=!1,pt=new Se,Mt=null,Bt=new Se(0,0,0,0);return{setMask:function(mt){Mt!==mt&&!z&&(n.colorMask(mt,mt,mt,mt),Mt=mt)},setLocked:function(mt){z=mt},setClear:function(mt,ut,Ht,se,be){be===!0&&(mt*=se,ut*=se,Ht*=se),pt.set(mt,ut,Ht,se),Bt.equals(pt)===!1&&(n.clearColor(mt,ut,Ht,se),Bt.copy(pt))},reset:function(){z=!1,Mt=null,Bt.set(-1,0,0,0)}}}function i(){let z=!1,pt=!1,Mt=null,Bt=null,mt=null;return{setReversed:function(ut){if(pt!==ut){let Ht=t.get("EXT_clip_control");ut?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),pt=ut;let se=mt;mt=null,this.setClear(se)}},getReversed:function(){return pt},setTest:function(ut){ut?st(n.DEPTH_TEST):k(n.DEPTH_TEST)},setMask:function(ut){Mt!==ut&&!z&&(n.depthMask(ut),Mt=ut)},setFunc:function(ut){if(pt&&(ut=hy[ut]),Bt!==ut){switch(ut){case gl:n.depthFunc(n.NEVER);break;case xl:n.depthFunc(n.ALWAYS);break;case vl:n.depthFunc(n.LESS);break;case Ts:n.depthFunc(n.LEQUAL);break;case _l:n.depthFunc(n.EQUAL);break;case yl:n.depthFunc(n.GEQUAL);break;case Ml:n.depthFunc(n.GREATER);break;case bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Bt=ut}},setLocked:function(ut){z=ut},setClear:function(ut){mt!==ut&&(pt&&(ut=1-ut),n.clearDepth(ut),mt=ut)},reset:function(){z=!1,Mt=null,Bt=null,mt=null,pt=!1}}}function s(){let z=!1,pt=null,Mt=null,Bt=null,mt=null,ut=null,Ht=null,se=null,be=null;return{setTest:function(xe){z||(xe?st(n.STENCIL_TEST):k(n.STENCIL_TEST))},setMask:function(xe){pt!==xe&&!z&&(n.stencilMask(xe),pt=xe)},setFunc:function(xe,ni,Sn){(Mt!==xe||Bt!==ni||mt!==Sn)&&(n.stencilFunc(xe,ni,Sn),Mt=xe,Bt=ni,mt=Sn)},setOp:function(xe,ni,Sn){(ut!==xe||Ht!==ni||se!==Sn)&&(n.stencilOp(xe,ni,Sn),ut=xe,Ht=ni,se=Sn)},setLocked:function(xe){z=xe},setClear:function(xe){be!==xe&&(n.clearStencil(xe),be=xe)},reset:function(){z=!1,pt=null,Mt=null,Bt=null,mt=null,ut=null,Ht=null,se=null,be=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,M=null,y=null,A=null,E=null,R=new ee(0,0,0),I=0,v=!1,x=null,L=null,F=null,U=null,N=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=J>=2);let ot=null,at={},bt=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),At=new Se().fromArray(bt),Lt=new Se().fromArray(et);function Ct(z,pt,Mt,Bt){let mt=new Uint8Array(4),ut=n.createTexture();n.bindTexture(z,ut),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<Mt;Ht++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,Bt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(pt+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return ut}let j={};j[n.TEXTURE_2D]=Ct(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=Ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=Ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=Ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(Ts),K(!1),X(Dh),st(n.CULL_FACE),q(Hi);function st(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function k(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function tt(z,pt){return u[z]!==pt?(n.bindFramebuffer(z,pt),u[z]=pt,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pt),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function St(z,pt){let Mt=d,Bt=!1;if(z){Mt=f.get(pt),Mt===void 0&&(Mt=[],f.set(pt,Mt));let mt=z.textures;if(Mt.length!==mt.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Ht=mt.length;ut<Ht;ut++)Mt[ut]=n.COLOR_ATTACHMENT0+ut;Mt.length=mt.length,Bt=!0}}else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,Bt=!0);Bt&&n.drawBuffers(Mt)}function Nt(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let ct={[is]:n.FUNC_ADD,[Pf]:n.FUNC_SUBTRACT,[Lf]:n.FUNC_REVERSE_SUBTRACT};ct[Nf]=n.MIN,ct[Df]=n.MAX;let C={[Uf]:n.ZERO,[Ff]:n.ONE,[Bf]:n.SRC_COLOR,[Va]:n.SRC_ALPHA,[Gf]:n.SRC_ALPHA_SATURATE,[Hf]:n.DST_COLOR,[zf]:n.DST_ALPHA,[Of]:n.ONE_MINUS_SRC_COLOR,[Ga]:n.ONE_MINUS_SRC_ALPHA,[Vf]:n.ONE_MINUS_DST_COLOR,[kf]:n.ONE_MINUS_DST_ALPHA,[Wf]:n.CONSTANT_COLOR,[Xf]:n.ONE_MINUS_CONSTANT_COLOR,[qf]:n.CONSTANT_ALPHA,[Yf]:n.ONE_MINUS_CONSTANT_ALPHA};function q(z,pt,Mt,Bt,mt,ut,Ht,se,be,xe){if(z===Hi){_===!0&&(k(n.BLEND),_=!1);return}if(_===!1&&(st(n.BLEND),_=!0),z!==If){if(z!==m||xe!==v){if((p!==is||y!==is)&&(n.blendEquation(n.FUNC_ADD),p=is,y=is),xe)switch(z){case ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ui:n.blendFunc(n.ONE,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ui:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Uh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,M=null,A=null,E=null,R.set(0,0,0),I=0,m=z,v=xe}return}mt=mt||pt,ut=ut||Mt,Ht=Ht||Bt,(pt!==p||mt!==y)&&(n.blendEquationSeparate(ct[pt],ct[mt]),p=pt,y=mt),(Mt!==b||Bt!==M||ut!==A||Ht!==E)&&(n.blendFuncSeparate(C[Mt],C[Bt],C[ut],C[Ht]),b=Mt,M=Bt,A=ut,E=Ht),(se.equals(R)===!1||be!==I)&&(n.blendColor(se.r,se.g,se.b,be),R.copy(se),I=be),m=z,v=!1}function Z(z,pt){z.side===we?k(n.CULL_FACE):st(n.CULL_FACE);let Mt=z.side===un;pt&&(Mt=!Mt),K(Mt),z.blending===ws&&z.transparent===!1?q(Hi):q(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Bt=z.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ht(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):k(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(z){x!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),x=z)}function X(z){z!==Af?(st(n.CULL_FACE),z!==L&&(z===Dh?n.cullFace(n.BACK):z===Rf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):k(n.CULL_FACE),L=z}function lt(z){z!==F&&(O&&n.lineWidth(z),F=z)}function ht(z,pt,Mt){z?(st(n.POLYGON_OFFSET_FILL),(U!==pt||N!==Mt)&&(n.polygonOffset(pt,Mt),U=pt,N=Mt)):k(n.POLYGON_OFFSET_FILL)}function vt(z){z?st(n.SCISSOR_TEST):k(n.SCISSOR_TEST)}function Gt(z){z===void 0&&(z=n.TEXTURE0+B-1),ot!==z&&(n.activeTexture(z),ot=z)}function Wt(z,pt,Mt){Mt===void 0&&(ot===null?Mt=n.TEXTURE0+B-1:Mt=ot);let Bt=at[Mt];Bt===void 0&&(Bt={type:void 0,texture:void 0},at[Mt]=Bt),(Bt.type!==z||Bt.texture!==pt)&&(ot!==Mt&&(n.activeTexture(Mt),ot=Mt),n.bindTexture(z,pt||j[z]),Bt.type=z,Bt.texture=pt)}function P(){let z=at[ot];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(z){At.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),At.copy(z))}function zt(z){Lt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Lt.copy(z))}function Dt(z,pt){let Mt=c.get(pt);Mt===void 0&&(Mt=new WeakMap,c.set(pt,Mt));let Bt=Mt.get(z);Bt===void 0&&(Bt=n.getUniformBlockIndex(pt,z.name),Mt.set(z,Bt))}function Tt(z,pt){let Bt=c.get(pt).get(z);l.get(pt)!==Bt&&(n.uniformBlockBinding(pt,Bt,z.__bindingPointIndex),l.set(pt,Bt))}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ot=null,at={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,M=null,y=null,A=null,E=null,R=new ee(0,0,0),I=0,v=!1,x=null,L=null,F=null,U=null,N=null,At.set(0,0,n.canvas.width,n.canvas.height),Lt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:k,bindFramebuffer:tt,drawBuffers:St,useProgram:Nt,setBlending:q,setMaterial:Z,setFlipSided:K,setCullFace:X,setLineWidth:lt,setPolygonOffset:ht,setScissorTest:vt,activeTexture:Gt,bindTexture:Wt,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:V,texImage2D:_t,texImage3D:rt,updateUBOMapping:Dt,uniformBlockBinding:Tt,texStorage2D:dt,texStorage3D:Rt,texSubImage2D:Q,texSubImage3D:ft,compressedTexSubImage2D:nt,compressedTexSubImage3D:Ft,scissor:yt,viewport:zt,reset:Zt}}function fy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return d?new OffscreenCanvas(P,S):po("canvas")}function _(P,S,V){let Q=1,ft=Wt(P);if((ft.width>V||ft.height>V)&&(Q=V/Math.max(ft.width,ft.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let nt=Math.floor(Q*ft.width),Ft=Math.floor(Q*ft.height);u===void 0&&(u=g(nt,Ft));let dt=S?g(nt,Ft):u;return dt.width=nt,dt.height=Ft,dt.getContext("2d").drawImage(P,0,0,nt,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+nt+"x"+Ft+")."),dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,S,V,Q,ft=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let nt=S;if(S===n.RED&&(V===n.FLOAT&&(nt=n.R32F),V===n.HALF_FLOAT&&(nt=n.R16F),V===n.UNSIGNED_BYTE&&(nt=n.R8)),S===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(nt=n.R8UI),V===n.UNSIGNED_SHORT&&(nt=n.R16UI),V===n.UNSIGNED_INT&&(nt=n.R32UI),V===n.BYTE&&(nt=n.R8I),V===n.SHORT&&(nt=n.R16I),V===n.INT&&(nt=n.R32I)),S===n.RG&&(V===n.FLOAT&&(nt=n.RG32F),V===n.HALF_FLOAT&&(nt=n.RG16F),V===n.UNSIGNED_BYTE&&(nt=n.RG8)),S===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(nt=n.RG8UI),V===n.UNSIGNED_SHORT&&(nt=n.RG16UI),V===n.UNSIGNED_INT&&(nt=n.RG32UI),V===n.BYTE&&(nt=n.RG8I),V===n.SHORT&&(nt=n.RG16I),V===n.INT&&(nt=n.RG32I)),S===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),V===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),V===n.UNSIGNED_INT&&(nt=n.RGB32UI),V===n.BYTE&&(nt=n.RGB8I),V===n.SHORT&&(nt=n.RGB16I),V===n.INT&&(nt=n.RGB32I)),S===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),V===n.UNSIGNED_INT&&(nt=n.RGBA32UI),V===n.BYTE&&(nt=n.RGBA8I),V===n.SHORT&&(nt=n.RGBA16I),V===n.INT&&(nt=n.RGBA32I)),S===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),S===n.RGBA){let Ft=ft?uo:_e.getTransfer(Q);V===n.FLOAT&&(nt=n.RGBA32F),V===n.HALF_FLOAT&&(nt=n.RGBA16F),V===n.UNSIGNED_BYTE&&(nt=Ft===Ee?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(P,S){let V;return P?S===null||S===hs||S===Nr?V=n.DEPTH24_STENCIL8:S===pi?V=n.DEPTH32F_STENCIL8:S===Lr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===hs||S===Nr?V=n.DEPTH_COMPONENT24:S===pi?V=n.DEPTH_COMPONENT32F:S===Lr&&(V=n.DEPTH_COMPONENT16),V}function A(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Un&&P.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function E(P){let S=P.target;S.removeEventListener("dispose",E),I(S),S.isVideoTexture&&h.delete(S)}function R(P){let S=P.target;S.removeEventListener("dispose",R),x(S)}function I(P){let S=i.get(P);if(S.__webglInit===void 0)return;let V=P.source,Q=f.get(V);if(Q){let ft=Q[S.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&v(P),Object.keys(Q).length===0&&f.delete(V)}i.remove(P)}function v(P){let S=i.get(P);n.deleteTexture(S.__webglTexture);let V=P.source,Q=f.get(V);delete Q[S.__cacheKey],o.memory.textures--}function x(P){let S=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ft=0;ft<S.__webglFramebuffer[Q].length;ft++)n.deleteFramebuffer(S.__webglFramebuffer[Q][ft]);else n.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[Q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=P.textures;for(let Q=0,ft=V.length;Q<ft;Q++){let nt=i.get(V[Q]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(V[Q])}i.remove(P)}let L=0;function F(){L=0}function U(){let P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function N(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function B(P,S){let V=i.get(P);if(P.isVideoTexture&&vt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,P,S);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+S)}function O(P,S){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){j(V,P,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+S)}function J(P,S){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){j(V,P,S);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+S)}function W(P,S){let V=i.get(P);if(P.version>0&&V.__version!==P.version){st(V,P,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+S)}let ot={[ss]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[Wa]:n.MIRRORED_REPEAT},at={[Un]:n.NEAREST,[id]:n.NEAREST_MIPMAP_NEAREST,[Wo]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[Tl]:n.LINEAR_MIPMAP_NEAREST,[di]:n.LINEAR_MIPMAP_LINEAR},bt={[od]:n.NEVER,[fd]:n.ALWAYS,[ad]:n.LESS,[Wh]:n.LEQUAL,[ld]:n.EQUAL,[ud]:n.GEQUAL,[cd]:n.GREATER,[hd]:n.NOTEQUAL};function et(P,S){if(S.type===pi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===pn||S.magFilter===Tl||S.magFilter===Wo||S.magFilter===di||S.minFilter===pn||S.minFilter===Tl||S.minFilter===Wo||S.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ot[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ot[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ot[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,at[S.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,at[S.minFilter]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,bt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Un||S.minFilter!==Wo&&S.minFilter!==di||S.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function At(P,S){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",E));let Q=S.source,ft=f.get(Q);ft===void 0&&(ft={},f.set(Q,ft));let nt=N(S);if(nt!==P.__cacheKey){ft[nt]===void 0&&(ft[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ft[nt].usedTimes++;let Ft=ft[P.__cacheKey];Ft!==void 0&&(ft[P.__cacheKey].usedTimes--,Ft.usedTimes===0&&v(S)),P.__cacheKey=nt,P.__webglTexture=ft[nt].texture}return V}function Lt(P,S,V){return Math.floor(Math.floor(P/V)/S)}function Ct(P,S,V,Q){let nt=P.updateRanges;if(nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,V,Q,S.data);else{nt.sort((rt,yt)=>rt.start-yt.start);let Ft=0;for(let rt=1;rt<nt.length;rt++){let yt=nt[Ft],zt=nt[rt],Dt=yt.start+yt.count,Tt=Lt(zt.start,S.width,4),Zt=Lt(yt.start,S.width,4);zt.start<=Dt+1&&Tt===Zt&&Lt(zt.start+zt.count-1,S.width,4)===Tt?yt.count=Math.max(yt.count,zt.start+zt.count-yt.start):(++Ft,nt[Ft]=zt)}nt.length=Ft+1;let dt=n.getParameter(n.UNPACK_ROW_LENGTH),Rt=n.getParameter(n.UNPACK_SKIP_PIXELS),_t=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let rt=0,yt=nt.length;rt<yt;rt++){let zt=nt[rt],Dt=Math.floor(zt.start/4),Tt=Math.ceil(zt.count/4),Zt=Dt%S.width,z=Math.floor(Dt/S.width),pt=Tt,Mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,Zt,z,pt,Mt,V,Q,S.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,dt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function j(P,S,V){let Q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=n.TEXTURE_3D);let ft=At(P,S),nt=S.source;e.bindTexture(Q,P.__webglTexture,n.TEXTURE0+V);let Ft=i.get(nt);if(nt.version!==Ft.__version||ft===!0){e.activeTexture(n.TEXTURE0+V);let dt=_e.getPrimaries(_e.workingColorSpace),Rt=S.colorSpace===mi?null:_e.getPrimaries(S.colorSpace),_t=S.colorSpace===mi||dt===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let rt=_(S.image,!1,s.maxTextureSize);rt=Gt(S,rt);let yt=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),Dt=M(S.internalFormat,yt,zt,S.colorSpace,S.isVideoTexture);et(Q,S);let Tt,Zt=S.mipmaps,z=S.isVideoTexture!==!0,pt=Ft.__version===void 0||ft===!0,Mt=nt.dataReady,Bt=A(S,rt);if(S.isDepthTexture)Dt=y(S.format===Dr,S.type),pt&&(z?e.texStorage2D(n.TEXTURE_2D,1,Dt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Dt,rt.width,rt.height,0,yt,zt,null));else if(S.isDataTexture)if(Zt.length>0){z&&pt&&e.texStorage2D(n.TEXTURE_2D,Bt,Dt,Zt[0].width,Zt[0].height);for(let mt=0,ut=Zt.length;mt<ut;mt++)Tt=Zt[mt],z?Mt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Tt.width,Tt.height,yt,zt,Tt.data):e.texImage2D(n.TEXTURE_2D,mt,Dt,Tt.width,Tt.height,0,yt,zt,Tt.data);S.generateMipmaps=!1}else z?(pt&&e.texStorage2D(n.TEXTURE_2D,Bt,Dt,rt.width,rt.height),Mt&&Ct(S,rt,yt,zt)):e.texImage2D(n.TEXTURE_2D,0,Dt,rt.width,rt.height,0,yt,zt,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,Dt,Zt[0].width,Zt[0].height,rt.depth);for(let mt=0,ut=Zt.length;mt<ut;mt++)if(Tt=Zt[mt],S.format!==mn)if(yt!==null)if(z){if(Mt)if(S.layerUpdates.size>0){let Ht=jh(Tt.width,Tt.height,S.format,S.type);for(let se of S.layerUpdates){let be=Tt.data.subarray(se*Ht/Tt.data.BYTES_PER_ELEMENT,(se+1)*Ht/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,se,Tt.width,Tt.height,1,yt,be)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,Tt.width,Tt.height,rt.depth,yt,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,Dt,Tt.width,Tt.height,rt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,Tt.width,Tt.height,rt.depth,yt,zt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,Dt,Tt.width,Tt.height,rt.depth,0,yt,zt,Tt.data)}else{z&&pt&&e.texStorage2D(n.TEXTURE_2D,Bt,Dt,Zt[0].width,Zt[0].height);for(let mt=0,ut=Zt.length;mt<ut;mt++)Tt=Zt[mt],S.format!==mn?yt!==null?z?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,Tt.width,Tt.height,yt,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,Dt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Mt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Tt.width,Tt.height,yt,zt,Tt.data):e.texImage2D(n.TEXTURE_2D,mt,Dt,Tt.width,Tt.height,0,yt,zt,Tt.data)}else if(S.isDataArrayTexture)if(z){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,Dt,rt.width,rt.height,rt.depth),Mt)if(S.layerUpdates.size>0){let mt=jh(rt.width,rt.height,S.format,S.type);for(let ut of S.layerUpdates){let Ht=rt.data.subarray(ut*mt/rt.data.BYTES_PER_ELEMENT,(ut+1)*mt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,rt.width,rt.height,1,yt,zt,Ht)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,yt,zt,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,rt.width,rt.height,rt.depth,0,yt,zt,rt.data);else if(S.isData3DTexture)z?(pt&&e.texStorage3D(n.TEXTURE_3D,Bt,Dt,rt.width,rt.height,rt.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,yt,zt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,rt.width,rt.height,rt.depth,0,yt,zt,rt.data);else if(S.isFramebufferTexture){if(pt)if(z)e.texStorage2D(n.TEXTURE_2D,Bt,Dt,rt.width,rt.height);else{let mt=rt.width,ut=rt.height;for(let Ht=0;Ht<Bt;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,Dt,mt,ut,0,yt,zt,null),mt>>=1,ut>>=1}}else if(Zt.length>0){if(z&&pt){let mt=Wt(Zt[0]);e.texStorage2D(n.TEXTURE_2D,Bt,Dt,mt.width,mt.height)}for(let mt=0,ut=Zt.length;mt<ut;mt++)Tt=Zt[mt],z?Mt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,yt,zt,Tt):e.texImage2D(n.TEXTURE_2D,mt,Dt,yt,zt,Tt);S.generateMipmaps=!1}else if(z){if(pt){let mt=Wt(rt);e.texStorage2D(n.TEXTURE_2D,Bt,Dt,mt.width,mt.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,zt,rt)}else e.texImage2D(n.TEXTURE_2D,0,Dt,yt,zt,rt);m(S)&&p(Q),Ft.__version=nt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function st(P,S,V){if(S.image.length!==6)return;let Q=At(P,S),ft=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);let nt=i.get(ft);if(ft.version!==nt.__version||Q===!0){e.activeTexture(n.TEXTURE0+V);let Ft=_e.getPrimaries(_e.workingColorSpace),dt=S.colorSpace===mi?null:_e.getPrimaries(S.colorSpace),Rt=S.colorSpace===mi||Ft===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let _t=S.isCompressedTexture||S.image[0].isCompressedTexture,rt=S.image[0]&&S.image[0].isDataTexture,yt=[];for(let ut=0;ut<6;ut++)!_t&&!rt?yt[ut]=_(S.image[ut],!0,s.maxCubemapSize):yt[ut]=rt?S.image[ut].image:S.image[ut],yt[ut]=Gt(S,yt[ut]);let zt=yt[0],Dt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),Zt=M(S.internalFormat,Dt,Tt,S.colorSpace),z=S.isVideoTexture!==!0,pt=nt.__version===void 0||Q===!0,Mt=ft.dataReady,Bt=A(S,zt);et(n.TEXTURE_CUBE_MAP,S);let mt;if(_t){z&&pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,Zt,zt.width,zt.height);for(let ut=0;ut<6;ut++){mt=yt[ut].mipmaps;for(let Ht=0;Ht<mt.length;Ht++){let se=mt[Ht];S.format!==mn?Dt!==null?z?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht,0,0,se.width,se.height,Dt,se.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht,Zt,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht,0,0,se.width,se.height,Dt,Tt,se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht,Zt,se.width,se.height,0,Dt,Tt,se.data)}}}else{if(mt=S.mipmaps,z&&pt){mt.length>0&&Bt++;let ut=Wt(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,Zt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(rt){z?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,yt[ut].width,yt[ut].height,Dt,Tt,yt[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Zt,yt[ut].width,yt[ut].height,0,Dt,Tt,yt[ut].data);for(let Ht=0;Ht<mt.length;Ht++){let be=mt[Ht].image[ut].image;z?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht+1,0,0,be.width,be.height,Dt,Tt,be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht+1,Zt,be.width,be.height,0,Dt,Tt,be.data)}}else{z?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Dt,Tt,yt[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Zt,Dt,Tt,yt[ut]);for(let Ht=0;Ht<mt.length;Ht++){let se=mt[Ht];z?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht+1,0,0,Dt,Tt,se.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht+1,Zt,Dt,Tt,se.image[ut])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),nt.__version=ft.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function k(P,S,V,Q,ft,nt){let Ft=r.convert(V.format,V.colorSpace),dt=r.convert(V.type),Rt=M(V.internalFormat,Ft,dt,V.colorSpace),_t=i.get(S),rt=i.get(V);if(rt.__renderTarget=S,!_t.__hasExternalTextures){let yt=Math.max(1,S.width>>nt),zt=Math.max(1,S.height>>nt);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,nt,Rt,yt,zt,S.depth,0,Ft,dt,null):e.texImage2D(ft,nt,Rt,yt,zt,0,Ft,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),ht(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ft,rt.__webglTexture,0,lt(S)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ft,rt.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(P,S,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){let Q=S.depthTexture,ft=Q&&Q.isDepthTexture?Q.type:null,nt=y(S.stencilBuffer,ft),Ft=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=lt(S);ht(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,nt,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,nt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,P)}else{let Q=S.textures;for(let ft=0;ft<Q.length;ft++){let nt=Q[ft],Ft=r.convert(nt.format,nt.colorSpace),dt=r.convert(nt.type),Rt=M(nt.internalFormat,Ft,dt,nt.colorSpace),_t=lt(S);V&&ht(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,Rt,S.width,S.height):ht(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,Rt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let ft=Q.__webglTexture,nt=lt(S);if(S.depthTexture.format===yr)ht(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(S.depthTexture.format===Dr)ht(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Nt(P){let S=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let Q=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){let ft=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",ft)};Q.addEventListener("dispose",ft),S.__depthDisposeCallback=ft}S.__boundDepthTexture=Q}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Q=P.texture.mipmaps;Q&&Q.length>0?St(S.__webglFramebuffer[0],P):St(S.__webglFramebuffer,P)}else if(V){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=n.createRenderbuffer(),tt(S.__webglDepthbuffer[Q],P,!1);else{let ft=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,nt)}}else{let Q=P.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),tt(S.__webglDepthbuffer,P,!1);else{let ft=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,nt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(P,S,V){let Q=i.get(P);S!==void 0&&k(Q.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Nt(P)}function C(P){let S=P.texture,V=i.get(P),Q=i.get(S);P.addEventListener("dispose",R);let ft=P.textures,nt=P.isWebGLCubeRenderTarget===!0,Ft=ft.length>1;if(Ft||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=S.version,o.memory.textures++),nt){V.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[dt]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)V.__webglFramebuffer[dt][Rt]=n.createFramebuffer()}else V.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)V.__webglFramebuffer[dt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let dt=0,Rt=ft.length;dt<Rt;dt++){let _t=i.get(ft[dt]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ht(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<ft.length;dt++){let Rt=ft[dt];V.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);let _t=r.convert(Rt.format,Rt.colorSpace),rt=r.convert(Rt.type),yt=M(Rt.internalFormat,_t,rt,Rt.colorSpace,P.isXRRenderTarget===!0),zt=lt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,yt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),et(n.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)k(V.__webglFramebuffer[dt][Rt],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Rt);else k(V.__webglFramebuffer[dt],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let dt=0,Rt=ft.length;dt<Rt;dt++){let _t=ft[dt],rt=i.get(_t),yt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(yt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,rt.__webglTexture),et(yt,_t),k(V.__webglFramebuffer,P,_t,n.COLOR_ATTACHMENT0+dt,yt,0),m(_t)&&p(yt)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,Q.__webglTexture),et(dt,S),S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)k(V.__webglFramebuffer[Rt],P,S,n.COLOR_ATTACHMENT0,dt,Rt);else k(V.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,dt,0);m(S)&&p(dt),e.unbindTexture()}P.depthBuffer&&Nt(P)}function q(P){let S=P.textures;for(let V=0,Q=S.length;V<Q;V++){let ft=S[V];if(m(ft)){let nt=b(P),Ft=i.get(ft).__webglTexture;e.bindTexture(nt,Ft),p(nt),e.unbindTexture()}}}let Z=[],K=[];function X(P){if(P.samples>0){if(ht(P)===!1){let S=P.textures,V=P.width,Q=P.height,ft=n.COLOR_BUFFER_BIT,nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(P),dt=S.length>1;if(dt)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);let Rt=P.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[_t]);let rt=i.get(S[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,V,Q,0,0,V,Q,ft,n.NEAREST),l===!0&&(Z.length=0,K.length=0,Z.push(n.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Z.push(nt),K.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[_t]);let rt=i.get(S[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function lt(P){return Math.min(s.maxSamples,P.samples)}function ht(P){let S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Gt(P,S){let V=P.colorSpace,Q=P.format,ft=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Bi&&V!==mi&&(_e.getTransfer(V)===Ee?(Q!==mn||ft!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function Wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=B,this.setTexture2DArray=O,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=ct,this.setupRenderTarget=C,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=k,this.useMultisampledRTT=ht}function dy(n,t){function e(i,s=mi){let r,o=_e.getTransfer(s);if(i===Yn)return n.UNSIGNED_BYTE;if(i===Rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Oh)return n.BYTE;if(i===zh)return n.SHORT;if(i===Lr)return n.UNSIGNED_SHORT;if(i===Al)return n.INT;if(i===hs)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===us)return n.HALF_FLOAT;if(i===Vh)return n.ALPHA;if(i===Gh)return n.RGB;if(i===mn)return n.RGBA;if(i===yr)return n.DEPTH_COMPONENT;if(i===Dr)return n.DEPTH_STENCIL;if(i===Il)return n.RED;if(i===Pl)return n.RED_INTEGER;if(i===Xo)return n.RG;if(i===Ll)return n.RG_INTEGER;if(i===Nl)return n.RGBA_INTEGER;if(i===qo||i===Yo||i===Zo||i===$o)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dl||i===Ul||i===Fl||i===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ol||i===zl||i===kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ol||i===zl)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hl||i===Vl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===$l||i===Jl||i===Kl||i===jl||i===Ql||i===tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ql)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$l)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ql)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ec||i===nc||i===ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ec)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sc||i===rc||i===oc||i===ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new So(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new He({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new Cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends Oi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new uu,p={},b=e.getContextAttributes(),M=null,y=null,A=[],E=[],R=new xt,I=null,v=new cn;v.viewport=new Se;let x=new cn;x.viewport=new Se;let L=[v,x],F=new ml,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=A[j];return st===void 0&&(st=new Er,A[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=A[j];return st===void 0&&(st=new Er,A[j]=st),st.getGripSpace()},this.getHand=function(j){let st=A[j];return st===void 0&&(st=new Er,A[j]=st),st.getHandSpace()};function B(j){let st=E.indexOf(j.inputSource);if(st===-1)return;let k=A[st];k!==void 0&&(k.update(j.inputSource,j.frame,c||o),k.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",J);for(let j=0;j<A.length;j++){let st=E[j];st!==null&&(E[j]=null,A[j].disconnect(st))}U=null,N=null,m.reset();for(let j in p)delete p[j];t.setRenderTarget(M),d=null,f=null,u=null,s=null,y=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",J),b.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,tt=null,St=null;b.depth&&(St=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=b.stencil?Dr:yr,tt=b.stencil?Nr:hs);let Nt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new ti(f.textureWidth,f.textureHeight,{format:mn,type:Yn,depthTexture:new bo(f.textureWidth,f.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let k={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,k),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ti(d.framebufferWidth,d.framebufferHeight,{format:mn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(j){for(let st=0;st<j.removed.length;st++){let k=j.removed[st],tt=E.indexOf(k);tt>=0&&(E[tt]=null,A[tt].disconnect(k))}for(let st=0;st<j.added.length;st++){let k=j.added[st],tt=E.indexOf(k);if(tt===-1){for(let Nt=0;Nt<A.length;Nt++)if(Nt>=E.length){E.push(k),tt=Nt;break}else if(E[Nt]===null){E[Nt]=k,tt=Nt;break}if(tt===-1)break}let St=A[tt];St&&St.connect(k)}}let W=new D,ot=new D;function at(j,st,k){W.setFromMatrixPosition(st.matrixWorld),ot.setFromMatrixPosition(k.matrixWorld);let tt=W.distanceTo(ot),St=st.projectionMatrix.elements,Nt=k.projectionMatrix.elements,ct=St[14]/(St[10]-1),C=St[14]/(St[10]+1),q=(St[9]+1)/St[5],Z=(St[9]-1)/St[5],K=(St[8]-1)/St[0],X=(Nt[8]+1)/Nt[0],lt=ct*K,ht=ct*X,vt=tt/(-K+X),Gt=vt*-K;if(st.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Gt),j.translateZ(vt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),St[10]===-1)j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Wt=ct+vt,P=C+vt,S=lt-Gt,V=ht+(tt-Gt),Q=q*C/P*Wt,ft=Z*C/P*Wt;j.projectionMatrix.makePerspective(S,V,Q,ft,Wt,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function bt(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let st=j.near,k=j.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(k=m.depthFar)),F.near=x.near=v.near=st,F.far=x.far=v.far=k,(U!==F.near||N!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,N=F.far),F.layers.mask=j.layers.mask|6,v.layers.mask=F.layers.mask&3,x.layers.mask=F.layers.mask&5;let tt=j.parent,St=F.cameras;bt(F,tt);for(let Nt=0;Nt<St.length;Nt++)bt(St[Nt],tt);St.length===2?at(F,v,x):F.projectionMatrix.copy(v.projectionMatrix),et(j,F,tt)};function et(j,st,k){k===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(k.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Mr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(j){return p[j]};let At=null;function Lt(j,st){if(h=st.getViewerPose(c||o),g=st,h!==null){let k=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let tt=!1;k.length!==F.cameras.length&&(F.cameras.length=0,tt=!0);for(let C=0;C<k.length;C++){let q=k[C],Z=null;if(d!==null)Z=d.getViewport(q);else{let X=u.getViewSubImage(f,q);Z=X.viewport,C===0&&(t.setRenderTargetTextures(y,X.colorTexture,X.depthStencilTexture),t.setRenderTarget(y))}let K=L[C];K===void 0&&(K=new cn,K.layers.enable(C),K.viewport=new Se,L[C]=K),K.matrix.fromArray(q.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(q.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Z.x,Z.y,Z.width,Z.height),C===0&&(F.matrix.copy(K.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),tt===!0&&F.cameras.push(K)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let C=u.getDepthInformation(k[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let C=0;C<k.length;C++){let q=k[C].camera;if(q){let Z=p[q];Z||(Z=new So,p[q]=Z);let K=u.getCameraImage(q);Z.sourceTexture=K}}}}for(let k=0;k<A.length;k++){let tt=E[k],St=A[k];tt!==null&&St!==void 0&&St.update(tt,st,c||o)}At&&At(j,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),g=null}let Ct=new Xd;Ct.setAnimationLoop(Lt),this.setAnimationLoop=function(j){At=j},this.dispose=function(){}}},zs=new Fn,gy=new ve;function xy(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Zh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),M=b.envMap,y=b.envMapRotation;M&&(m.envMap.value=M,zs.copy(y),zs.x*=-1,zs.y*=-1,zs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),m.envMapRotation.value.setFromMatrix4(gy.makeRotationFromEuler(zs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let y=M.program;i.uniformBlockBinding(b,y)}function c(b,M){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));let A=M.program;i.updateUBOMapping(b,A);let E=t.render.frame;r[b.id]!==E&&(f(b),r[b.id]=E)}function h(b){let M=u();b.__bindingPointIndex=M;let y=n.createBuffer(),A=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=s[b.id],y=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,R=y.length;E<R;E++){let I=Array.isArray(y[E])?y[E]:[y[E]];for(let v=0,x=I.length;v<x;v++){let L=I[v];if(d(L,E,v,A)===!0){let F=L.__offset,U=Array.isArray(L.value)?L.value:[L.value],N=0;for(let B=0;B<U.length;B++){let O=U[B],J=_(O);typeof O=="number"||typeof O=="boolean"?(L.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,F+N,L.__data)):O.isMatrix3?(L.__data[0]=O.elements[0],L.__data[1]=O.elements[1],L.__data[2]=O.elements[2],L.__data[3]=0,L.__data[4]=O.elements[3],L.__data[5]=O.elements[4],L.__data[6]=O.elements[5],L.__data[7]=0,L.__data[8]=O.elements[6],L.__data[9]=O.elements[7],L.__data[10]=O.elements[8],L.__data[11]=0):(O.toArray(L.__data,N),N+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,M,y,A){let E=b.value,R=M+"_"+y;if(A[R]===void 0)return typeof E=="number"||typeof E=="boolean"?A[R]=E:A[R]=E.clone(),!0;{let I=A[R];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return A[R]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(b){let M=b.uniforms,y=0,A=16;for(let R=0,I=M.length;R<I;R++){let v=Array.isArray(M[R])?M[R]:[M[R]];for(let x=0,L=v.length;x<L;x++){let F=v[x],U=Array.isArray(F.value)?F.value:[F.value];for(let N=0,B=U.length;N<B;N++){let O=U[N],J=_(O),W=y%A,ot=W%J.boundary,at=W+ot;y+=ot,at!==0&&A-at<J.storage&&(y+=A-at),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=J.storage}}}let E=y%A;return E>0&&(y+=A-E),b.__size=y,b.__cache={},this}function _(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var mc=class{constructor(t={}){let{canvas:e=dd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=Xe;let E=0,R=0,I=null,v=-1,x=null,L=new Se,F=new Se,U=null,N=new ee(0),B=0,O=e.width,J=e.height,W=1,ot=null,at=null,bt=new Se(0,0,O,J),et=new Se(0,0,O,J),At=!1,Lt=new wr,Ct=!1,j=!1,st=new ve,k=new D,tt=new Se,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function ct(){return I===null?W:1}let C=i;function q(T,H){return e.getContext(T,H)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),C===null){let H="webgl2";if(C=q(H,T),C===null)throw q(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Z,K,X,lt,ht,vt,Gt,Wt,P,S,V,Q,ft,nt,Ft,dt,Rt,_t,rt,yt,zt,Dt,Tt,Zt;function z(){Z=new Fv(C),Z.init(),Dt=new dy(C,Z),K=new Cv(C,Z,t,Dt),X=new uy(C,Z),K.reversedDepthBuffer&&f&&X.buffers.depth.setReversed(!0),lt=new zv(C),ht=new j_,vt=new fy(C,Z,X,ht,K,Dt,lt),Gt=new Pv(y),Wt=new Uv(y),P=new X0(C),Tt=new Av(C,P),S=new Bv(C,P,lt,Tt),V=new Hv(C,S,P,lt),rt=new kv(C,K,vt),dt=new Iv(ht),Q=new K_(y,Gt,Wt,Z,K,Tt,dt),ft=new xy(y,ht),nt=new ty,Ft=new oy(Z),_t=new Tv(y,Gt,Wt,X,V,d,l),Rt=new cy(y,V,K),Zt=new vy(C,lt,K,X),yt=new Rv(C,Z,lt),zt=new Ov(C,Z,lt),lt.programs=Q.programs,y.capabilities=K,y.extensions=Z,y.properties=ht,y.renderLists=nt,y.shadowMap=Rt,y.state=X,y.info=lt}z();let pt=new fu(y,C);this.xr=pt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let T=Z.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Z.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(O,J,!1))},this.getSize=function(T){return T.set(O,J)},this.setSize=function(T,H,Y=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,J=H,e.width=Math.floor(T*W),e.height=Math.floor(H*W),Y===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(O*W,J*W).floor()},this.setDrawingBufferSize=function(T,H,Y){O=T,J=H,W=Y,e.width=Math.floor(T*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(bt)},this.setViewport=function(T,H,Y,$){T.isVector4?bt.set(T.x,T.y,T.z,T.w):bt.set(T,H,Y,$),X.viewport(L.copy(bt).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,H,Y,$){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,H,Y,$),X.scissor(F.copy(et).multiplyScalar(W).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(T){X.setScissorTest(At=T)},this.setOpaqueSort=function(T){ot=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,Y=!0){let $=0;if(T){let G=!1;if(I!==null){let gt=I.texture.format;G=gt===Nl||gt===Ll||gt===Pl}if(G){let gt=I.texture.type,Ut=gt===Yn||gt===hs||gt===Lr||gt===Nr||gt===Rl||gt===Cl,Vt=_t.getClearColor(),kt=_t.getClearAlpha(),Qt=Vt.r,ne=Vt.g,$t=Vt.b;Ut?(g[0]=Qt,g[1]=ne,g[2]=$t,g[3]=kt,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Qt,_[1]=ne,_[2]=$t,_[3]=kt,C.clearBufferiv(C.COLOR,0,_))}else $|=C.COLOR_BUFFER_BIT}H&&($|=C.DEPTH_BUFFER_BIT),Y&&($|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),_t.dispose(),nt.dispose(),Ft.dispose(),ht.dispose(),Gt.dispose(),Wt.dispose(),V.dispose(),Tt.dispose(),Zt.dispose(),Q.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Sn),pt.removeEventListener("sessionend",ir),_i.stop()};function Mt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=lt.autoReset,H=Rt.enabled,Y=Rt.autoUpdate,$=Rt.needsUpdate,G=Rt.type;z(),lt.autoReset=T,Rt.enabled=H,Rt.autoUpdate=Y,Rt.needsUpdate=$,Rt.type=G}function mt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ut(T){let H=T.target;H.removeEventListener("dispose",ut),Ht(H)}function Ht(T){se(T),ht.remove(T)}function se(T){let H=ht.get(T).programs;H!==void 0&&(H.forEach(function(Y){Q.releaseProgram(Y)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,Y,$,G,gt){H===null&&(H=St);let Ut=G.isMesh&&G.matrixWorld.determinant()<0,Vt=ln(T,H,Y,$,G);X.setMaterial($,Ut);let kt=Y.index,Qt=1;if($.wireframe===!0){if(kt=S.getWireframeAttribute(Y),kt===void 0)return;Qt=2}let ne=Y.drawRange,$t=Y.attributes.position,pe=ne.start*Qt,Te=(ne.start+ne.count)*Qt;gt!==null&&(pe=Math.max(pe,gt.start*Qt),Te=Math.min(Te,(gt.start+gt.count)*Qt)),kt!==null?(pe=Math.max(pe,0),Te=Math.min(Te,kt.count)):$t!=null&&(pe=Math.max(pe,0),Te=Math.min(Te,$t.count));let We=Te-pe;if(We<0||We===1/0)return;Tt.setup(G,$,Vt,Y,kt);let Le,Ce=yt;if(kt!==null&&(Le=P.get(kt),Ce=zt,Ce.setIndex(Le)),G.isMesh)$.wireframe===!0?(X.setLineWidth($.wireframeLinewidth*ct()),Ce.setMode(C.LINES)):Ce.setMode(C.TRIANGLES);else if(G.isLine){let Jt=$.linewidth;Jt===void 0&&(Jt=1),X.setLineWidth(Jt*ct()),G.isLineSegments?Ce.setMode(C.LINES):G.isLineLoop?Ce.setMode(C.LINE_LOOP):Ce.setMode(C.LINE_STRIP)}else G.isPoints?Ce.setMode(C.POINTS):G.isSprite&&Ce.setMode(C.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Ce.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Jt=G._multiDrawStarts,Oe=G._multiDrawCounts,ye=G._multiDrawCount,kn=kt?P.get(kt).bytesPerElement:1,sr=ht.get($).currentProgram.getUniforms();for(let Hn=0;Hn<ye;Hn++)sr.setValue(C,"_gl_DrawID",Hn),Ce.render(Jt[Hn]/kn,Oe[Hn])}else if(G.isInstancedMesh)Ce.renderInstances(pe,We,G.count);else if(Y.isInstancedBufferGeometry){let Jt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Oe=Math.min(Y.instanceCount,Jt);Ce.renderInstances(pe,We,Oe)}else Ce.render(pe,We)};function be(T,H,Y){T.transparent===!0&&T.side===we&&T.forceSinglePass===!1?(T.side=un,T.needsUpdate=!0,de(T,H,Y),T.side=Fi,T.needsUpdate=!0,de(T,H,Y),T.side=we):de(T,H,Y)}this.compile=function(T,H,Y=null){Y===null&&(Y=T),p=Ft.get(Y),p.init(H),M.push(p),Y.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),T!==Y&&T.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let $=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let gt=G.material;if(gt)if(Array.isArray(gt))for(let Ut=0;Ut<gt.length;Ut++){let Vt=gt[Ut];be(Vt,Y,G),$.add(Vt)}else be(gt,Y,G),$.add(gt)}),p=M.pop(),$},this.compileAsync=function(T,H,Y=null){let $=this.compile(T,H,Y);return new Promise(G=>{function gt(){if($.forEach(function(Ut){ht.get(Ut).currentProgram.isReady()&&$.delete(Ut)}),$.size===0){G(T);return}setTimeout(gt,10)}Z.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let xe=null;function ni(T){xe&&xe(T)}function Sn(){_i.stop()}function ir(){_i.start()}let _i=new Xd;_i.setAnimationLoop(ni),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(T){xe=T,pt.setAnimationLoop(T),T===null?_i.stop():_i.start()},pt.addEventListener("sessionstart",Sn),pt.addEventListener("sessionend",ir),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(H),H=pt.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,H,I),p=Ft.get(T,M.length),p.init(H),M.push(p),st.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Lt.setFromProjectionMatrix(st,oi,H.reversedDepth),j=this.localClippingEnabled,Ct=dt.init(this.clippingPlanes,j),m=nt.get(T,b.length),m.init(),b.push(m),pt.enabled===!0&&pt.isPresenting===!0){let gt=y.xr.getDepthSensingMesh();gt!==null&&Jr(gt,H,-1/0,y.sortObjects)}Jr(T,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ot,at),Nt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Nt&&_t.addToRenderList(m,T),this.info.render.frame++,Ct===!0&&dt.beginShadows();let Y=p.state.shadowsArray;Rt.render(Y,T,H),Ct===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,G=m.transmissive;if(p.setupLights(),H.isArrayCamera){let gt=H.cameras;if(G.length>0)for(let Ut=0,Vt=gt.length;Ut<Vt;Ut++){let kt=gt[Ut];it($,G,T,kt)}Nt&&_t.render(T);for(let Ut=0,Vt=gt.length;Ut<Vt;Ut++){let kt=gt[Ut];ga(m,T,kt,kt.viewport)}}else G.length>0&&it($,G,T,H),Nt&&_t.render(T),ga(m,T,H);I!==null&&R===0&&(vt.updateMultisampleRenderTarget(I),vt.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(y,T,H),Tt.resetDefaultState(),v=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],Ct===!0&&dt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Jr(T,H,Y,$){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Lt.intersectsSprite(T)){$&&tt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(st);let Ut=V.update(T),Vt=T.material;Vt.visible&&m.push(T,Ut,Vt,Y,tt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Lt.intersectsObject(T))){let Ut=V.update(T),Vt=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),tt.copy(T.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),tt.copy(Ut.boundingSphere.center)),tt.applyMatrix4(T.matrixWorld).applyMatrix4(st)),Array.isArray(Vt)){let kt=Ut.groups;for(let Qt=0,ne=kt.length;Qt<ne;Qt++){let $t=kt[Qt],pe=Vt[$t.materialIndex];pe&&pe.visible&&m.push(T,Ut,pe,Y,tt.z,$t)}}else Vt.visible&&m.push(T,Ut,Vt,Y,tt.z,null)}}let gt=T.children;for(let Ut=0,Vt=gt.length;Ut<Vt;Ut++)Jr(gt[Ut],H,Y,$)}function ga(T,H,Y,$){let G=T.opaque,gt=T.transmissive,Ut=T.transparent;p.setupLightsView(Y),Ct===!0&&dt.setGlobalState(y.clippingPlanes,Y),$&&X.viewport(L.copy($)),G.length>0&&It(G,H,Y),gt.length>0&&It(gt,H,Y),Ut.length>0&&It(Ut,H,Y),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function it(T,H,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ti(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?us:Yn,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let gt=p.state.transmissionRenderTarget[$.id],Ut=$.viewport||L;gt.setSize(Ut.z*y.transmissionResolutionScale,Ut.w*y.transmissionResolutionScale);let Vt=y.getRenderTarget(),kt=y.getActiveCubeFace(),Qt=y.getActiveMipmapLevel();y.setRenderTarget(gt),y.getClearColor(N),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),Nt&&_t.render(Y);let ne=y.toneMapping;y.toneMapping=fi;let $t=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Ct===!0&&dt.setGlobalState(y.clippingPlanes,$),It(T,Y,$),vt.updateMultisampleRenderTarget(gt),vt.updateRenderTargetMipmap(gt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Te=0,We=H.length;Te<We;Te++){let Le=H[Te],Ce=Le.object,Jt=Le.geometry,Oe=Le.material,ye=Le.group;if(Oe.side===we&&Ce.layers.test($.layers)){let kn=Oe.side;Oe.side=un,Oe.needsUpdate=!0,le(Ce,Y,$,Jt,Oe,ye),Oe.side=kn,Oe.needsUpdate=!0,pe=!0}}pe===!0&&(vt.updateMultisampleRenderTarget(gt),vt.updateRenderTargetMipmap(gt))}y.setRenderTarget(Vt,kt,Qt),y.setClearColor(N,B),$t!==void 0&&($.viewport=$t),y.toneMapping=ne}function It(T,H,Y){let $=H.isScene===!0?H.overrideMaterial:null;for(let G=0,gt=T.length;G<gt;G++){let Ut=T[G],Vt=Ut.object,kt=Ut.geometry,Qt=Ut.group,ne=Ut.material;ne.allowOverride===!0&&$!==null&&(ne=$),Vt.layers.test(Y.layers)&&le(Vt,H,Y,kt,ne,Qt)}}function le(T,H,Y,$,G,gt){T.onBeforeRender(y,H,Y,$,G,gt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(y,H,Y,$,T,gt),G.transparent===!0&&G.side===we&&G.forceSinglePass===!1?(G.side=un,G.needsUpdate=!0,y.renderBufferDirect(Y,H,$,G,T,gt),G.side=Fi,G.needsUpdate=!0,y.renderBufferDirect(Y,H,$,G,T,gt),G.side=we):y.renderBufferDirect(Y,H,$,G,T,gt),T.onAfterRender(y,H,Y,$,G,gt)}function de(T,H,Y){H.isScene!==!0&&(H=St);let $=ht.get(T),G=p.state.lights,gt=p.state.shadowsArray,Ut=G.state.version,Vt=Q.getParameters(T,G.state,gt,H,Y),kt=Q.getProgramCacheKey(Vt),Qt=$.programs;$.environment=T.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(T.isMeshStandardMaterial?Wt:Gt).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Qt===void 0&&(T.addEventListener("dispose",ut),Qt=new Map,$.programs=Qt);let ne=Qt.get(kt);if(ne!==void 0){if($.currentProgram===ne&&$.lightsStateVersion===Ut)return En(T,Vt),ne}else Vt.uniforms=Q.getUniforms(T),T.onBeforeCompile(Vt,y),ne=Q.acquireProgram(Vt,kt),Qt.set(kt,ne),$.uniforms=Vt.uniforms;let $t=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&($t.clippingPlanes=dt.uniform),En(T,Vt),$.needsLights=wn(T),$.lightsStateVersion=Ut,$.needsLights&&($t.ambientLightColor.value=G.state.ambient,$t.lightProbe.value=G.state.probe,$t.directionalLights.value=G.state.directional,$t.directionalLightShadows.value=G.state.directionalShadow,$t.spotLights.value=G.state.spot,$t.spotLightShadows.value=G.state.spotShadow,$t.rectAreaLights.value=G.state.rectArea,$t.ltc_1.value=G.state.rectAreaLTC1,$t.ltc_2.value=G.state.rectAreaLTC2,$t.pointLights.value=G.state.point,$t.pointLightShadows.value=G.state.pointShadow,$t.hemisphereLights.value=G.state.hemi,$t.directionalShadowMap.value=G.state.directionalShadowMap,$t.directionalShadowMatrix.value=G.state.directionalShadowMatrix,$t.spotShadowMap.value=G.state.spotShadowMap,$t.spotLightMatrix.value=G.state.spotLightMatrix,$t.spotLightMap.value=G.state.spotLightMap,$t.pointShadowMap.value=G.state.pointShadowMap,$t.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=ne,$.uniformsList=null,ne}function Re(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=Br.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function En(T,H){let Y=ht.get(T);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function ln(T,H,Y,$,G){H.isScene!==!0&&(H=St),vt.resetTextureUnits();let gt=H.fog,Ut=$.isMeshStandardMaterial?H.environment:null,Vt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Bi,kt=($.isMeshStandardMaterial?Wt:Gt).get($.envMap||Ut),Qt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ne=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),$t=!!Y.morphAttributes.position,pe=!!Y.morphAttributes.normal,Te=!!Y.morphAttributes.color,We=fi;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(We=y.toneMapping);let Le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ce=Le!==void 0?Le.length:0,Jt=ht.get($),Oe=p.state.lights;if(Ct===!0&&(j===!0||T!==x)){let An=T===x&&$.id===v;dt.setState($,T,An)}let ye=!1;$.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Oe.state.version||Jt.outputColorSpace!==Vt||G.isBatchedMesh&&Jt.batching===!1||!G.isBatchedMesh&&Jt.batching===!0||G.isBatchedMesh&&Jt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Jt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Jt.instancing===!1||!G.isInstancedMesh&&Jt.instancing===!0||G.isSkinnedMesh&&Jt.skinning===!1||!G.isSkinnedMesh&&Jt.skinning===!0||G.isInstancedMesh&&Jt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Jt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Jt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Jt.instancingMorph===!1&&G.morphTexture!==null||Jt.envMap!==kt||$.fog===!0&&Jt.fog!==gt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==dt.numPlanes||Jt.numIntersection!==dt.numIntersection)||Jt.vertexAlphas!==Qt||Jt.vertexTangents!==ne||Jt.morphTargets!==$t||Jt.morphNormals!==pe||Jt.morphColors!==Te||Jt.toneMapping!==We||Jt.morphTargetsCount!==Ce)&&(ye=!0):(ye=!0,Jt.__version=$.version);let kn=Jt.currentProgram;ye===!0&&(kn=de($,H,G));let sr=!1,Hn=!1,Kr=!1,ze=kn.getUniforms(),Kn=Jt.uniforms;if(X.useProgram(kn.program)&&(sr=!0,Hn=!0,Kr=!0),$.id!==v&&(v=$.id,Hn=!0),sr||x!==T){X.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ze.setValue(C,"projectionMatrix",T.projectionMatrix),ze.setValue(C,"viewMatrix",T.matrixWorldInverse);let Dn=ze.map.cameraPosition;Dn!==void 0&&Dn.setValue(C,k.setFromMatrixPosition(T.matrixWorld)),K.logarithmicDepthBuffer&&ze.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ze.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,Hn=!0,Kr=!0)}if(G.isSkinnedMesh){ze.setOptional(C,G,"bindMatrix"),ze.setOptional(C,G,"bindMatrixInverse");let An=G.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),ze.setValue(C,"boneTexture",An.boneTexture,vt))}G.isBatchedMesh&&(ze.setOptional(C,G,"batchingTexture"),ze.setValue(C,"batchingTexture",G._matricesTexture,vt),ze.setOptional(C,G,"batchingIdTexture"),ze.setValue(C,"batchingIdTexture",G._indirectTexture,vt),ze.setOptional(C,G,"batchingColorTexture"),G._colorsTexture!==null&&ze.setValue(C,"batchingColorTexture",G._colorsTexture,vt));let jn=Y.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&rt.update(G,Y,kn),(Hn||Jt.receiveShadow!==G.receiveShadow)&&(Jt.receiveShadow=G.receiveShadow,ze.setValue(C,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Kn.envMap.value=kt,Kn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Kn.envMapIntensity.value=H.environmentIntensity),Hn&&(ze.setValue(C,"toneMappingExposure",y.toneMappingExposure),Jt.needsLights&&on(Kn,Kr),gt&&$.fog===!0&&ft.refreshFogUniforms(Kn,gt),ft.refreshMaterialUniforms(Kn,$,W,J,p.state.transmissionRenderTarget[T.id]),Br.upload(C,Re(Jt),Kn,vt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Br.upload(C,Re(Jt),Kn,vt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ze.setValue(C,"center",G.center),ze.setValue(C,"modelViewMatrix",G.modelViewMatrix),ze.setValue(C,"normalMatrix",G.normalMatrix),ze.setValue(C,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let An=$.uniformsGroups;for(let Dn=0,$c=An.length;Dn<$c;Dn++){let _s=An[Dn];Zt.update(_s,kn),Zt.bind(_s,kn)}}return kn}function on(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function wn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,H,Y){let $=ht.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ht.get(T.texture).__webglTexture=H,ht.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let Y=ht.get(T);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};let Ye=C.createFramebuffer();this.setRenderTarget=function(T,H=0,Y=0){I=T,E=H,R=Y;let $=!0,G=null,gt=!1,Ut=!1;if(T){let kt=ht.get(T);if(kt.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(C.FRAMEBUFFER,null),$=!1;else if(kt.__webglFramebuffer===void 0)vt.setupRenderTarget(T);else if(kt.__hasExternalTextures)vt.rebindTextures(T,ht.get(T.texture).__webglTexture,ht.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $t=T.depthTexture;if(kt.__boundDepthTexture!==$t){if($t!==null&&ht.has($t)&&(T.width!==$t.image.width||T.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(T)}}let Qt=T.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Ut=!0);let ne=ht.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ne[H])?G=ne[H][Y]:G=ne[H],gt=!0):T.samples>0&&vt.useMultisampledRTT(T)===!1?G=ht.get(T).__webglMultisampledFramebuffer:Array.isArray(ne)?G=ne[Y]:G=ne,L.copy(T.viewport),F.copy(T.scissor),U=T.scissorTest}else L.copy(bt).multiplyScalar(W).floor(),F.copy(et).multiplyScalar(W).floor(),U=At;if(Y!==0&&(G=Ye),X.bindFramebuffer(C.FRAMEBUFFER,G)&&$&&X.drawBuffers(T,G),X.viewport(L),X.scissor(F),X.setScissorTest(U),gt){let kt=ht.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+H,kt.__webglTexture,Y)}else if(Ut){let kt=H;for(let Qt=0;Qt<T.textures.length;Qt++){let ne=ht.get(T.textures[Qt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Qt,ne.__webglTexture,Y,kt)}}else if(T!==null&&Y!==0){let kt=ht.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,kt.__webglTexture,Y)}v=-1},this.readRenderTargetPixels=function(T,H,Y,$,G,gt,Ut,Vt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(kt=kt[Ut]),kt){X.bindFramebuffer(C.FRAMEBUFFER,kt);try{let Qt=T.textures[Vt],ne=Qt.format,$t=Qt.type;if(!K.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-$&&Y>=0&&Y<=T.height-G&&(T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Vt),C.readPixels(H,Y,$,G,Dt.convert(ne),Dt.convert($t),gt))}finally{let Qt=I!==null?ht.get(I).__webglFramebuffer:null;X.bindFramebuffer(C.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(T,H,Y,$,G,gt,Ut,Vt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(kt=kt[Ut]),kt)if(H>=0&&H<=T.width-$&&Y>=0&&Y<=T.height-G){X.bindFramebuffer(C.FRAMEBUFFER,kt);let Qt=T.textures[Vt],ne=Qt.format,$t=Qt.type;if(!K.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,pe),C.bufferData(C.PIXEL_PACK_BUFFER,gt.byteLength,C.STREAM_READ),T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Vt),C.readPixels(H,Y,$,G,Dt.convert(ne),Dt.convert($t),0);let Te=I!==null?ht.get(I).__webglFramebuffer:null;X.bindFramebuffer(C.FRAMEBUFFER,Te);let We=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await pd(C,We,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,pe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,gt),C.deleteBuffer(pe),C.deleteSync(We),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,Y=0){let $=Math.pow(2,-Y),G=Math.floor(T.image.width*$),gt=Math.floor(T.image.height*$),Ut=H!==null?H.x:0,Vt=H!==null?H.y:0;vt.setTexture2D(T,0),C.copyTexSubImage2D(C.TEXTURE_2D,Y,0,0,Ut,Vt,G,gt),X.unbindTexture()};let yi=C.createFramebuffer(),Tn=C.createFramebuffer();this.copyTextureToTexture=function(T,H,Y=null,$=null,G=0,gt=null){gt===null&&(G!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=G,G=0):gt=0);let Ut,Vt,kt,Qt,ne,$t,pe,Te,We,Le=T.isCompressedTexture?T.mipmaps[gt]:T.image;if(Y!==null)Ut=Y.max.x-Y.min.x,Vt=Y.max.y-Y.min.y,kt=Y.isBox3?Y.max.z-Y.min.z:1,Qt=Y.min.x,ne=Y.min.y,$t=Y.isBox3?Y.min.z:0;else{let jn=Math.pow(2,-G);Ut=Math.floor(Le.width*jn),Vt=Math.floor(Le.height*jn),T.isDataArrayTexture?kt=Le.depth:T.isData3DTexture?kt=Math.floor(Le.depth*jn):kt=1,Qt=0,ne=0,$t=0}$!==null?(pe=$.x,Te=$.y,We=$.z):(pe=0,Te=0,We=0);let Ce=Dt.convert(H.format),Jt=Dt.convert(H.type),Oe;H.isData3DTexture?(vt.setTexture3D(H,0),Oe=C.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(vt.setTexture2DArray(H,0),Oe=C.TEXTURE_2D_ARRAY):(vt.setTexture2D(H,0),Oe=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,H.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,H.unpackAlignment);let ye=C.getParameter(C.UNPACK_ROW_LENGTH),kn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),sr=C.getParameter(C.UNPACK_SKIP_PIXELS),Hn=C.getParameter(C.UNPACK_SKIP_ROWS),Kr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Le.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Le.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Qt),C.pixelStorei(C.UNPACK_SKIP_ROWS,ne),C.pixelStorei(C.UNPACK_SKIP_IMAGES,$t);let ze=T.isDataArrayTexture||T.isData3DTexture,Kn=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let jn=ht.get(T),An=ht.get(H),Dn=ht.get(jn.__renderTarget),$c=ht.get(An.__renderTarget);X.bindFramebuffer(C.READ_FRAMEBUFFER,Dn.__webglFramebuffer),X.bindFramebuffer(C.DRAW_FRAMEBUFFER,$c.__webglFramebuffer);for(let _s=0;_s<kt;_s++)ze&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ht.get(T).__webglTexture,G,$t+_s),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ht.get(H).__webglTexture,gt,We+_s)),C.blitFramebuffer(Qt,ne,Ut,Vt,pe,Te,Ut,Vt,C.DEPTH_BUFFER_BIT,C.NEAREST);X.bindFramebuffer(C.READ_FRAMEBUFFER,null),X.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||ht.has(T)){let jn=ht.get(T),An=ht.get(H);X.bindFramebuffer(C.READ_FRAMEBUFFER,yi),X.bindFramebuffer(C.DRAW_FRAMEBUFFER,Tn);for(let Dn=0;Dn<kt;Dn++)ze?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,jn.__webglTexture,G,$t+Dn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,jn.__webglTexture,G),Kn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,An.__webglTexture,gt,We+Dn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,An.__webglTexture,gt),G!==0?C.blitFramebuffer(Qt,ne,Ut,Vt,pe,Te,Ut,Vt,C.COLOR_BUFFER_BIT,C.NEAREST):Kn?C.copyTexSubImage3D(Oe,gt,pe,Te,We+Dn,Qt,ne,Ut,Vt):C.copyTexSubImage2D(Oe,gt,pe,Te,Qt,ne,Ut,Vt);X.bindFramebuffer(C.READ_FRAMEBUFFER,null),X.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Kn?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(Oe,gt,pe,Te,We,Ut,Vt,kt,Ce,Jt,Le.data):H.isCompressedArrayTexture?C.compressedTexSubImage3D(Oe,gt,pe,Te,We,Ut,Vt,kt,Ce,Le.data):C.texSubImage3D(Oe,gt,pe,Te,We,Ut,Vt,kt,Ce,Jt,Le):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,gt,pe,Te,Ut,Vt,Ce,Jt,Le.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,gt,pe,Te,Le.width,Le.height,Ce,Le.data):C.texSubImage2D(C.TEXTURE_2D,gt,pe,Te,Ut,Vt,Ce,Jt,Le);C.pixelStorei(C.UNPACK_ROW_LENGTH,ye),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,kn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,sr),C.pixelStorei(C.UNPACK_SKIP_ROWS,Hn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Kr),gt===0&&H.generateMipmaps&&C.generateMipmap(Oe),X.unbindTexture()},this.initRenderTarget=function(T){ht.get(T).__webglFramebuffer===void 0&&vt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?vt.setTextureCube(T,0):T.isData3DTexture?vt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?vt.setTexture2DArray(T,0):vt.setTexture2D(T,0),X.unbindTexture()},this.resetState=function(){E=0,R=0,I=null,X.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var jt={},Vi=(n,t)=>{let e=Math.sin(n*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)};function gi(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Jd({a:n,W:t,H:e,ox:i,oz:s,S:r}){jt.H=(o,a)=>{let l=(o-i)/r,c=(a-s)/r;l=Math.min(t-1.001,Math.max(0,l)),c=Math.min(e-1.001,Math.max(0,c));let h=l|0,u=c|0,f=l-h,d=c-u,g=u*t+h;return(n[g]*(1-f)+n[g+1]*f)*(1-d)+(n[g+t]*(1-f)+n[g+t+1]*f)*d}}var Kd=n=>{jt.b=n.b,jt.pj=(t,e)=>[(e-n.lo)*n.kx,-(t-n.la)*n.kz]};var zr=new Map,pu=class{constructor(t){Object.assign(this,t)}cell(t,e,i){if(t-=this.x0,e-=this.z0,t<0||e<0||t>=this.W||e>=this.H)return;let s=e*this.W+t,r=this.r,o=this.n,a=this.ix;for(let l=this.c[s],c=this.c[s+1];l<c;l++)i(r,a[l]*o,this.T)}box(t,e,i,s,r){let o=this.s,a=Math.min(this.x0+this.W-1,Math.floor(i/o)),l=Math.min(this.z0+this.H-1,Math.floor(s/o));for(let c=Math.max(this.x0,Math.floor(t/o));c<=a;c++)for(let h=Math.max(this.z0,Math.floor(e/o));h<=l;h++)this.cell(c,h,r)}};function mu(n,t){let e={names:t.names,pts:t.pts};for(let i of["segs","posts","trees","lamps","fronts","things","lines","roads"])t[i]&&(e[i]=new pu(t[i]),e[i].T=e);zr.set(n,e)}var kr=(n,t,e,i)=>{for(let s of zr.values()){let r=s[n];r&&r.cell(Math.floor(t/r.s),Math.floor(e/r.s),i)}},fs=(n,t,e,i,s,r)=>{for(let o of zr.values())o[n]?.box(t,e,i,s,r)};function gu(n,t,e,i){let s=[];if(kr("lines",t,e,(l,c,h)=>{l[c+4]===n&&s.push([l,c,h])}),!s.length)return null;let[r,o,a]=s[Math.floor(i()*s.length)];return{p:a.pts,s:r[o+5],n:r[o+6],L:r[o+7],w:r[o+8],one:r[o+9]}}function Hr(n,t){let e=n.p;for(let i=1;i<n.n;i++){let s=(n.s+i-1)*2,r=s+2,o=e[r]-e[s],a=e[r+1]-e[s+1],l=Math.hypot(o,a)||1e-6;if(t<=l||i===n.n-1){let c=Math.min(1,t/l);return[e[s]+o*c,e[s+1]+a*c,o/l,a/l]}t-=l}return[0,0,0,1]}var Gi={Color:ee,Vector3:D,ShaderMaterial:He,Mesh:Kt,SphereGeometry:ci,BackSide:un},ds=n=>new Gi.Color(n),ie={uSun:{value:new Gi.Vector3(-.88,.15,-.43)},uZen:{value:ds(3890068)},uMid:{value:ds(12166056)},uHorS:{value:ds(16756838)},uHorA:{value:ds(13216180)},uGlow:{value:ds(16752720)},uSunC:{value:ds(16760960)},uNight:{value:0},uTime:{value:0},uFog:{value:31e-5},uCam:{value:new Gi.Vector3},uDisc:{value:1},uCloud:{value:ds(16756880)},uCloudD:{value:ds(9206936)},uSpark:{value:0},uRid:{value:4}},vc=`
uniform vec3 uSun,uZen,uMid,uHorS,uHorA,uGlow,uSunC;uniform float uNight,uTime,uFog;
vec3 skyBase(vec3 d){float h=max(d.y,0.);float s=max(dot(d,uSun),0.);float a=.5+.5*dot(normalize(d.xz+1e-5),normalize(uSun.xz));
 vec3 hor=mix(uHorA,uHorS,a*a*a);vec3 c=mix(hor,uMid,smoothstep(0.,.30,h));c=mix(c,uZen,smoothstep(.12,.85,h));
 c+=uGlow*(pow(s,6.)*.22+pow(s,40.)*.45);return c;}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
`;oe.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogP;
#endif`;oe.fog_vertex=`#ifdef USE_FOG
vFogP=transpose(mat3(viewMatrix))*mvPosition.xyz;
#endif`;oe.fog_pars_fragment=`#ifdef USE_FOG
varying vec3 vFogP;
`+vc+`
#endif`;oe.fog_fragment=`#ifdef USE_FOG
{float d=length(vFogP);vec3 dir=vFogP/d;float hy=clamp((vFogP.y+cameraPosition.y-30.)/260.,0.,1.);
float f=1.-exp(-pow(d*uFog*(1.-.55*hy),1.25));dir.y=max(dir.y,.015);
gl_FragColor.rgb=mix(gl_FragColor.rgb,skyBase(normalize(dir))*.93,f);}
#endif`;function De(n,{see:t=!1,pars:e="",vpars:i="",v:s="",map:r="",emi:o="",end:a="",nrm:l="",uni:c={},key:h="",attrs:u}={}){return n.onBeforeCompile=f=>{Object.assign(f.uniforms,ie,c),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
`+i),s&&(f.vertexShader=f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+s));let d=f.fragmentShader.replace("void main() {",e+`
void main() {`);r&&(d=d.replace("#include <map_fragment>",r)),o&&(d=d.replace("#include <emissivemap_fragment>",o)),l&&(d=d.replace("#include <normal_fragment_maps>",l)),a&&(d=d.replace("#include <opaque_fragment>",a+`
#include <opaque_fragment>`)),t&&(d=d.replace("void main() {",`uniform float uRid;
void main() {
{float d=length(vFogP);float c=dot(vFogP/d,-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]));float k=max(1.-smoothstep(`+(/walk|cyc/.test(h)?"2.6,4.2":"1.4,2.6")+",d),(1.-smoothstep(uRid-1.6,uRid-.7,d))*smoothstep(.94,.985,c));if(k>.02&&fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))<k*.93)discard;}")),f.fragmentShader=d},n.customProgramCacheKey=()=>h+(t?"s":"")+e.length+"_"+s.length+"_"+r.length+"_"+o.length+"_"+a.length,n}var xc=[[14,4880568,11844811,16767392,14205885,16761466,16768171,3.6,12633822,12098168,2.3,16770764,11052216,0,1.28],[8,4417951,13086384,16760692,14069934,16754002,16760956,3.7,12762326,12097136,2.3,16764832,10129064,.08,1.32],[4,4020882,13802130,16752464,13606052,16745526,16751954,3.4,12562640,11568744,2.25,16755576,9140376,.25,1.4],[1,3426687,13205382,16744504,11895968,16737318,16742968,2.3,11574476,9990252,2.2,16747110,7692168,.5,1.46],[-1.5,2636400,10708618,16739644,9071256,16076844,16736304,.55,9537996,6047328,2.4,15755878,5786232,.78,1.5],[-5,1582672,5720704,14246463,4999808,10236966,16732192,0,8028360,3945552,2.4,10112874,3683420,1,1.6]],_y=new Gi.Color,yy=new Gi.Color;function _c(n,t,e,i){let s=0;for(;s<xc.length-2&&n<xc[s+1][0];)s++;let r=xc[s],o=xc[s+1],a=Math.min(1,Math.max(0,(r[0]-n)/(r[0]-o[0]))),l=(f,d)=>d.copy(_y.set(r[f])).lerp(yy.set(o[f]),a),c=f=>r[f]+(o[f]-r[f])*a;l(1,ie.uZen.value),l(2,ie.uMid.value),l(3,ie.uHorS.value),l(4,ie.uHorA.value),l(5,ie.uGlow.value),l(6,ie.uSunC.value),l(11,ie.uCloud.value),l(12,ie.uCloudD.value);let h=296*Math.PI/180,u=n*Math.PI/180;ie.uSun.value.set(Math.sin(h)*Math.cos(u),Math.sin(u),-Math.cos(h)*Math.cos(u)),l(6,t.color),t.intensity=c(7),l(8,e.color),l(9,e.groundColor),e.intensity=c(10),ie.uNight.value=c(13),i.expo=c(14),ie.uDisc.value=n>-1.2?1:0}function jd(n){let t=new Gi.ShaderMaterial({side:Gi.BackSide,depthWrite:!1,uniforms:ie,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:(n?`#define OCT 3
`:`#define OCT 5
`)+`varying vec3 vD;uniform vec3 uCloud,uCloudD;uniform float uDisc;${vc}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<OCT;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
void main(){vec3 d=normalize(vD);vec3 c=skyBase(d);float sd=dot(d,uSun);
if(d.y>.005){vec2 p=d.xz/(d.y+.10);vec2 w=vec2(uTime*.004,uTime*.002);vec2 q=mat2(.90,.44,-.44,.90)*p;q*=vec2(.55,1.5);
float n=fbm(q+w+fbm(q*.7)*.7);float cv=smoothstep(.50,.80,n)*smoothstep(.01,.14,d.y);float n2=fbm(q+w+uSun.xz*.22+fbm(q*.7)*.7);float lit=clamp((n-n2)*3.+.55,0.,1.);
vec3 cc=mix(uCloudD,uCloud*1.15,lit);cc+=uGlow*pow(max(sd,0.),10.)*.9;cc=mix(cc,skyBase(d),.25);c=mix(c,cc,cv*.8);
float st=step(.9988,h21(floor(d.xz/(d.y+.3)*420.)));c+=st*smoothstep(.85,1.,uNight)*.22*(1.-cv)*smoothstep(.1,.5,d.y);}
float disc=smoothstep(.99985,.99993,sd)*uDisc*smoothstep(-.004,.004,d.y);c+=uSunC*disc*14.;c+=uSunC*pow(max(sd,0.),900.)*1.4*uDisc;
gl_FragColor=vec4(clamp(c,0.,30.),1.);}`}),e=new Gi.Mesh(new Gi.SphereGeometry(10,48,32),t);return e.frustumCulled=!1,e.renderOrder=5,e}var Vs={uTex:{value:null},uNrm:{value:null},uCut:{value:null},uGr:{value:null},uRain:{value:.55}};function ip(n,t){let e=(i,s,r,o,a)=>{let l=new As(i,s,s,r);return l.format=o,l.colorSpace=a?Xe:mi,l.wrapS=l.wrapT=ss,l.minFilter=di,l.magFilter=pn,l.generateMipmaps=!0,l.anisotropy=t,l.unpackAlignment=1,l.needsUpdate=!0,l.onUpdate=()=>{l.image.data=null,l.onUpdate=null},l};Vs.uTex.value=e(n.f.data,n.f.N,n.f.L,mn,!0),Vs.uNrm.value=e(n.f.nrm,n.f.N,n.f.L,Xo),Vs.uCut.value=e(n.c.data,n.c.N,n.c.L,mn,!0),Vs.uGr.value=e(n.g.data,n.g.N,n.g.L,mn)}var Qd="attribute vec4 tint;attribute vec4 aux;attribute vec2 uvq;varying vec2 vUv2;varying vec3 vTint;flat varying vec3 vAux;varying vec3 vNw;",tp="vUv2=uvq/256.;vTint=tint.rgb/255.;vAux=vec3(tint.a,aux.xy);vNw=normal;",Gs,xu,ep;function sp(n,t){ep=t.map(i=>`vec3(${i.map(s=>((s/255)**2.2).toFixed(3)).join(",")})`);let e=t.length;Gs=De(new Ve({color:16777215}),{key:"city"+(n?1:0),uni:Vs,vpars:Qd,v:tp,pars:`uniform highp sampler2DArray uTex;uniform mediump sampler2DArray uNrm;varying vec2 vUv2;varying vec3 vTint;flat varying vec3 vAux;varying vec3 vNw;float gGlass,gLit;vec3 gWarm;vec3 gN;
 const vec3 SC[${e}]=vec3[${e}](${ep.join(",")});`,map:`gGlass=0.;gLit=0.;gN=vec3(0.);gWarm=vec3(1.,.62,.28);{float k=floor(vAux.x+.5),n=vAux.y,sd=vAux.z;float fl=floor(vUv2.y+.002),bay=floor(vUv2.x);vec2 id=vec2(bay+sd*7.,fl+sd);float r=h21(id*.137+.31);
 float grp=h21(vec2(floor(bay/3.)+sd*3.,sd*.77));float L=5.;vec3 t=vTint;float lamp=step(1.-(.13+.40*uNight),r)*smoothstep(.10,.6,uNight);bool shop=false;float dd=length(vFogP);float hs=fract(sd*.377);
 if(k<.5){if(fl<.5){if(grp>.34){L=14.+floor(grp*17.)-floor(grp*17./3.)*3.;shop=true;t=SC[int(fract(grp*17.3)*${e}.)];lamp=smoothstep(.05,.45,uNight)*step(.25,fract(grp*5.7));}else L=3.;}else if(fl==2.||fl==n-1.)L=dd<110.?12.:1.;else L=hs<.42?13.:0.;}
 else if(k<1.5){L=hs<.42?13.:0.;if(fl<.5)L=r<.26?3.:r<.7?L:9.;}
 else if(k<2.5)L=7.;else if(k<3.5)L=fl<.5?(mod(bay,2.)<.5?3.:9.):8.;else if(k<4.5)L=4.;else if(k<5.5)L=6.;else if(k<6.5)L=5.;else if(k<7.5){L=10.;lamp=smoothstep(.2,.9,uNight)*.4;gWarm=vec3(1.,.72,.42);}else if(k<8.5)L=9.;else if(k<9.5)L=11.;else if(k<10.5)L=-1.;
 else if(k<11.5){shop=true;t=SC[int(min(n,${e-1}.))];L=(n<1.5||n==18.)?14.:(n==13.||n==14.||n==9.||n==15.||n==12.)?16.:15.;lamp=smoothstep(.02,.4,uNight)*1.15;}
 else if(k<12.5){L=fract(r*7.)<.55?13.:0.;if(fl<.5)L=9.;}
 else L=-2.;
 if(L<0.){diffuseColor.rgb=t*t;if(L<-1.5){gLit=.25+1.1*smoothstep(.05,.5,uNight);gWarm=t*t;}}
 else{vec2 gx=dFdx(vUv2),gy=dFdy(vUv2);vec4 x=textureGrad(uTex,vec3(vUv2,L),gx,gy);gGlass=x.a;gLit=lamp*x.a*(.55+.45*fract(r*31.));
  if(shop){diffuseColor.rgb=mix(x.rgb*t,x.rgb,x.a);gGlass*=.62;gWarm=mix(vec3(1.,.66,.32),x.rgb*vec3(4.6,3.3,2.),.8);}else{vec3 tt=t*t;diffuseColor.rgb=mix(x.rgb*tt,x.rgb,x.a);gWarm=mix(gWarm,x.rgb*vec3(4.6,3.,1.5),.55);}
  if(k<3.5||k>7.5){float f=1.-smoothstep(${n?"40.,90.":"70.,170."},dd);if(f>0.){vec2 q=textureGrad(uNrm,vec3(vUv2,L),gx,gy).rg*2.-1.;gN=(vec3(vNw.z,0.,-vNw.x)*q.x+vec3(0.,1.,0.)*q.y)*f*1.15;}}}
 if((k<3.5||k==12.)&&fl<=0.)diffuseColor.rgb*=mix(.72,1.,smoothstep(-.1,.55,vUv2.y));}`,nrm:"if(dot(gN,gN)>1e-5)normal=normalize(normal+mat3(viewMatrix)*gN);",end:`{vec3 V=normalize(vFogP);vec3 N=normalize(vNw);if(gGlass>.02){vec3 jj=N+.035*(vec3(h21(floor(vUv2)*.71),h21(floor(vUv2)*1.31),h21(floor(vUv2)*2.17))-.5);vec3 R=reflect(V,normalize(jj));float fr=.22+.6*pow(1.-abs(dot(V,N)),3.);float up=smoothstep(-.02,.25,R.y);vec3 sk=skyBase(vec3(R.x,abs(R.y)+.02,R.z))*mix(.28,1.,up);float sg=pow(max(dot(R,uSun),0.),220.);outgoingLight=mix(outgoingLight,sk,fr*gGlass*(1.-gLit*.6))+uSunC*sg*gGlass*5.*(1.-uNight*uNight);}
 outgoingLight+=gWarm*gLit*1.25;}`}),xu=De(new Ve({color:16777215,side:we}),{key:"cut",uni:Vs,vpars:Qd,v:tp,pars:"uniform highp sampler2DArray uCut;varying vec2 vUv2;varying vec3 vTint;flat varying vec3 vAux;varying vec3 vNw;",map:"{float k=floor(vAux.x+.5);vec2 q=vUv2;vec4 x=texture(uCut,vec3(q,k));float a=x.a;if(k==2.){float top=vAux.y/8.;a*=step(q.y+ .35*vn(q*vec2(3.,1.)+vAux.z)*top*.5, top*(.62+.38*vn(vec2(q.x*2.3+vAux.z,2.))));}if(a<.45)discard;diffuseColor.rgb=x.rgb*(k==2.?vTint*vTint*1.3:vec3(1.));}",end:"if(vAux.x>2.5)outgoingLight+=diffuseColor.rgb*vec3(1.,.8,.5)*(.10+1.0*smoothstep(.05,.5,uNight));"})}function Ws(n,t){let e=new ge,i=n.fine,r={position:new ue(n.P,i?3:4),normal:new ue(n.N,4,!0),uvq:new ue(n.U,2),tint:new ue(n.C,4),aux:new ue(n.A,4)};for(let l in r)r[l].onUpload(np),e.setAttribute(l,r[l]);let o=new ue(n.I,1);o.onUpload(np),e.setIndex(o),e.boundingSphere=new ai(new D(n.S[0],n.S[1],n.S[2]),n.S[3]);let a=new Kt(e,t);return a.position.set(...n.o),i||a.scale.setScalar(.02),a.updateMatrix(),a.updateMatrixWorld(!0),a.matrixAutoUpdate=!1,a.bytes=n.P.byteLength+n.N.byteLength*3+n.U.byteLength+n.I.byteLength,a}function np(){this.array=new this.array.constructor(0)}function My(n,t,e){let i="gr"+(e?1:0),s=new Ve({map:n,alphaTest:.5,polygonOffset:t>0,polygonOffsetFactor:t,polygonOffsetUnits:t*4});return De(s,{key:i,uni:Vs,pars:e?"uniform mediump sampler2DArray uGr;vec3 gN;float gWet,gHi;":"",map:`#include <map_fragment>
 {vec3 wp=vFogP+cameraPosition;float gn=vn(wp.xz*.11)*.6+vn(wp.xz*.031)*.4;diffuseColor.rgb*=.86+.28*gn;${e?`gN=vec3(0.);gWet=0.;gHi=.5;float dd=length(vFogP);float fa=1.-smoothstep(14.,70.,dd);vec3 c=diffuseColor.rgb;float mx=max(c.r,max(c.g,c.b)),sat=(mx-min(c.r,min(c.g,c.b)))/max(mx,.01);float grn=smoothstep(.0,.05,c.g-max(c.r,c.b));float line=smoothstep(.36,.6,mx)*(1.-smoothstep(.14,.26,sat));
 float blue=(c.b-c.r)/max(mx,.01);float L=grn>.4?3.:blue>.06?1.:sat<.10?0.:sat>.42?3.:2.;float road=step(L,1.5);
 vec2 uv=wp.xz/(L==0.?1.7:L==1.?1.28:L==2.?2.9:1.5);vec4 x=textureGrad(uGr,vec3(uv,L),dFdx(wp.xz)*.6,dFdy(wp.xz)*.6);if(fa>0.&&line<1.){float ff=fa*(1.-line);diffuseColor.rgb*=mix(1.,.42+1.12*x.b,ff*(L==1.?.95:L==2.?.62:.75));gN=vec3(x.r*2.-1.,0.,x.g*2.-1.)*ff*(L==1.?1.:L==2.?.45:.5)*(1.-grn*.4);}
 float pud=vn(wp.xz*.19+7.)*.62+vn(wp.xz*.63)*.38;gWet=(L==1.?.62:L==0.?.5:L==2.?.42:0.)*(.45+.75*smoothstep(.42,.72,pud));gHi=x.b;{vec2 lp=wp.xz*2.3,li=floor(lp);float lh=fract(sin(dot(li,vec2(12.98,78.23)))*43758.5);float dn=smoothstep(.40,.78,vn(wp.xz*.085+3.));if(lh<.05+.42*dn*(1.-.5*road)&&grn<.4){float a=lh*97.;vec2 q=fract(lp)-.5-vec2(sin(a),cos(a*1.7))*.26;q=mat2(cos(a),-sin(a),sin(a),cos(a))*q;q.y*=1.9;q.x+=q.y*q.y*2.;float aa=fwidth(lp.x)*1.2+fwidth(lp.y)*.6;float lf=(1.-smoothstep(.10-aa*.3,.10+aa,length(q)))*(1.-smoothstep(9.,26.,dd));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.50,.25,.05),vec3(.62,.42,.10),fract(a)),lf*.85);gN*=1.-lf;}}gWet*=1.-.5*line;`:""}}`,nrm:e?"normal=normalize(normal+mat3(viewMatrix)*gN);":"",end:e?`{vec3 V=normalize(vFogP);vec3 N=normalize(vec3(0.,1.,0.)+gN*.35);vec3 R=reflect(V,N);R.y=abs(R.y);float g=1.-clamp(-V.y,0.,1.);float fr=.02+.75*g*g*g*g*g*g;
 float sunlit=clamp(dot(reflectedLight.directDiffuse,vec3(.8))/max(dot(diffuseColor.rgb,vec3(.34)),.03),0.,1.4);
 vec3 sk=skyBase(normalize(R+vec3(0.,.02,0.)));outgoingLight+=sk*fr*gWet*(.32+.35*gHi);
 float s1=max(dot(normalize(R),uSun),0.);outgoingLight+=uSunC*sunlit*gWet*(pow(s1,26.)*.42+pow(s1,180.)*1.1)*(.35+gHi)*(1.-uNight*.6);}`:""})}function vu(n,t,e,i){let s=new Qe(n.c);s.flipY=!1,s.colorSpace=Xe,s.anisotropy=i,s.generateMipmaps=!0,s.minFilter=di,s.needsUpdate=!0;let r=n.n==="f";s.onUpdate=()=>{s.onUpdate=null,r||n.c.close?.(),s.image=s.source.data=r?s.image:{width:n.c.width||2,height:n.c.height||2}};let o=new ge,a=Math.sqrt(n.g.P.length/3),l=new Float32Array(n.g.P.length/3*2);for(let h=0,u=0;h<a;h++)for(let f=0;f<a;f++,u+=2)l[u]=f/(a-1),l[u+1]=h/(a-1);o.setAttribute("position",new ue(n.g.P,3)),o.setAttribute("normal",new ue(n.g.N,4,!0)),o.setAttribute("uv",new ue(l,2)),o.setIndex(new ue(n.g.I,1)),o.computeBoundingSphere();let c=new Kt(o,My(s,t,e));return c.position.set(n.x,0,n.z),c.receiveShadow=e,c.free=()=>{s.dispose(),o.dispose(),c.material.dispose()},c}function rp(n){return new He({uniforms:ie,vertexShader:"varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vP;${vc}
 float hw(vec2 p){float t=uTime;return vn(p*.22+vec2(t*.25,t*.1))*1.1+vn(p*.6+vec2(-t*.4,t*.3))*.5+vn(p*1.7+vec2(t*.7,-t*.5))*.22${n?"":"+vn(p*4.5+vec2(-t*1.1,t*.9))*.07"};}
 void main(){vec3 V=vP-cameraPosition;float d=length(V);V/=d;vec2 p=vP.xz;float e=.12;float h0=hw(p);float k=.30/(1.+d*.006);vec3 N=normalize(vec3(-(hw(p+vec2(e,0.))-h0)/e*k,1.,-(hw(p+vec2(0.,e))-h0)/e*k));
 vec3 R=reflect(V,N);R.y=abs(R.y)+.01;R=normalize(R);float fr=.03+.97*pow(1.-max(dot(-V,N),0.),5.);vec3 deep=mix(vec3(.075,.095,.075),vec3(.02,.03,.055),uNight)*(1.-.4*uNight);
 vec3 sk=skyBase(R);float bank=smoothstep(.02,.22,R.y);sk*=mix(.42,1.,bank);vec3 c=mix(deep+uHorA*.05,sk,clamp(fr*1.05+.05,0.,1.));
 float g=pow(max(dot(R,uSun),0.),160.);c+=uSunC*g*3.2*(1.-smoothstep(.5,.85,uNight));float ln=smoothstep(.3,.9,uNight);float an=atan(V.x,V.z);float sk2=vn(vec2(an*46.+N.x*1.4,N.z*5.));c+=vec3(1.,.55,.2)*ln*smoothstep(.55,.95,sk2)*fr*.75*smoothstep(900.,60.,d);
 float f=1.-exp(-pow(d*uFog,1.25));c=mix(c,skyBase(normalize(vec3(V.x,.015,V.z)))*.93,f);gl_FragColor=vec4(c,1.);}`})}function op(n){let[t,e,i,s]=jt.b,r=new Cn(i-t+3e3,s-e+3e3);r.rotateX(-Math.PI/2);let o=new Kt(r,n);return o.position.set((t+i)/2,27.2,(e+s)/2),o.frustumCulled=!1,o}function lp(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ge,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ap(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let g=ap(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function ap(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ue(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var In=(n,t,e,i,s)=>{let r=new zi(t,e,i);return r.count=0,r.visible=!1,r.frustumCulled=!1,r.castShadow=s,r.receiveShadow=!0,r.instanceMatrix.setUsage(Jo),n.add(r),r},vn=(n,t)=>{n=n.index?n.toNonIndexed():n;let e=new ee(t),i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s.set([e.r,e.g,e.b],r*3);return n.setAttribute("color",new ue(s,3)),n.deleteAttribute("uv"),n},Je=(n,t,e,i,s,r,o,a)=>{let l=new Fe(n,t,e,i);return l.translate(s,r,o),vn(l,a)},Ie=(n,t,e,i,s,r,o,a=0)=>{let l=new ei(n,t,e);return a&&l.rotateY(a),l.translate(i,s,r),vn(l,o)},Ke=n=>lp(n),xn=(n,t,e,i,s,r,o=1,a=o)=>{let l=n.instanceMatrix.array,c=t*16,h=Math.cos(r),u=Math.sin(r);l[c]=h*o,l[c+1]=0,l[c+2]=-u*o,l[c+3]=0,l[c+4]=0,l[c+5]=a,l[c+6]=0,l[c+7]=0,l[c+8]=u*o,l[c+9]=0,l[c+10]=h*o,l[c+11]=0,l[c+12]=e,l[c+13]=i,l[c+14]=s,l[c+15]=1},Xs=(n,t,e)=>{n.instanceColor||(n.instanceColor=new li(new Float32Array(n.instanceMatrix.count*3),3),n.instanceColor.setUsage(Jo));let i=n.instanceColor.array;i[t*3]=e.r,i[t*3+1]=e.g,i[t*3+2]=e.b},Pn=(n,t)=>{n.count=t,n.visible=t>0;let e=(i,s)=>{i.clearUpdateRanges(),i.addUpdateRange(0,t*s),i.needsUpdate=!0};e(n.instanceMatrix,16),n.instanceColor&&e(n.instanceColor,3)};function by(){let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=gi(11);for(let s=0;s<230;s++){let r=e()*6.28,o=Math.sqrt(e())*100,a=128+Math.cos(r)*o,l=128+Math.sin(r)*o,c=9+e()*9,h=.62+e()*.38;t.fillStyle=`rgb(${h*235|0},${h*245|0},${h*190|0})`,t.save(),t.translate(a,l),t.rotate(e()*6.28),t.beginPath(),t.moveTo(0,-c),t.quadraticCurveTo(c*.75,0,0,c),t.quadraticCurveTo(-c*.75,0,0,-c),t.fill(),t.restore()}let i=new os(n);return i.colorSpace=Xe,i}function cp(n,t,e,i=5.6,s=3.1,r=7.4){let o=gi(n),a=[],l=[],c=[],h=[],u=[],f=[];for(let g=0;g<7;g++){let _=g/7*6.28+o(),m=g<6?.55:0;f.push([Math.cos(_)*s*m,r+(o()-.5)*i*.45+(g===6?i*.22:0),Math.sin(_)*s*m,s*(.52+o()*.18)])}for(let g=0;g<t;g++){let _=f[g%7],m=o()*2-1,p=o()*6.28,b=Math.sqrt(1-m*m),M=new D(Math.cos(p)*b,m,Math.sin(p)*b),y=new D(_[0],_[1],_[2]).addScaledVector(M,_[3]*(.75+o()*.3)),A=y.clone().sub(new D(0,r-1.2,0)).normalize(),E=new D(o()-.5,o()-.5,o()-.5).cross(M).normalize(),R=new D().crossVectors(M,E).normalize();E.addScaledVector(M,(o()-.5)*.7),R.addScaledVector(M,(o()-.5)*.7);let I=a.length/3,v=.5+.5*hc.smoothstep(y.y,r-i*.55,r+i*.4),x=e*(.8+o()*.5);for(let[L,F]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.push(y.x+(E.x*L+R.x*F)*x,y.y+(E.y*L+R.y*F)*x,y.z+(E.z*L+R.z*F)*x),l.push(A.x,A.y,A.z),c.push((L+1)/2,(F+1)/2),h.push(v,v,v);u.push(I,I+1,I+2,I,I+2,I+3)}let d=new ge;return d.setAttribute("position",new qt(a,3)),d.setAttribute("normal",new qt(l,3)),d.setAttribute("uv",new qt(c,2)),d.setAttribute("color",new qt(h,3)),d.setIndex(u),d}function Sy(n){let t=[Je(.13,.24,5.4,n,0,2.7,0,7035468)];for(let e=0;e<4;e++){let i=new Fe(.05,.1,3.4,n>5?5:3);i.translate(0,1.7,0),i.rotateZ(.55),i.rotateY(e*1.57+.4),i.translate(0,4.6,0),t.push(vn(i,6706762))}return Ke(t)}function hp(n,t){let e=by(),i="vec3 iw=vec3(instanceMatrix[3]);float sw=sin(uTime*1.3+iw.x*.3+iw.z*.2+position.y*.7)*.05*max(0.,position.y-3.);transformed.x+=sw;transformed.z+=sw*.6;",s=new Ve({map:e,alphaTest:.45,side:we,vertexColors:!0});De(s,{see:!0,key:"leaf",vpars:"uniform float uTime;",v:i,end:"{vec3 V=normalize(vFogP);/* a leaf seen from its edge would be a long spike */if(abs(dot(normalize(cross(dFdx(vFogP),dFdy(vFogP))),V))<.2)discard;float b=pow(max(dot(V,uSun),0.),3.);outgoingLight+=diffuseColor.rgb*uSunC*b*.9*(1.-smoothstep(.3,.8,uNight));}"});let o=s.onBeforeCompile;s.onBeforeCompile=p=>{o(p),p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};let a=De(new Ve({vertexColors:!0}),{see:!0,key:"tr"}),l=t.treeN,c=t.trees,h=[1,2,5].map(p=>In(n,cp(p,l[0],l[1]),s,c,!0)),u=In(n,Sy(l[0]>100?7:5),a,c*3,!0),f=In(n,cp(3,l[2],l[3]),s,t.treesFar,!1),d=In(n,Je(.2,.26,5.4,3,0,2.7,0,7035468),a,Math.round(t.treesFar/2),!1);f.receiveShadow=!1;let g=[9414216,10464846,8231492,11774284,9215040].map(p=>new ee(p));for(let p of[...h,f])Xs(p,0,g[0]);let _=1e9,m=1e9;return{update(p,b,M){if(!M&&Math.hypot(p-_,b-m)<14)return;_=p,m=b;let y=t.treeR,A=t.treeFar,E=[0,0,0],R=0,I=0,v=0;fs("trees",p-A,b-A,p+A,b+A,(x,L)=>{let F=x[L],U=x[L+1],N=x[L+4],B=x[L+5],O=x[L+6],J=Math.hypot(F-p,U-b);if(J>A)return;let W=g[O*5|0],ot=B*(.95+O*.2);if(J<y){let at=(O*97|0)%3;if(E[at]<c&&R<c*3){xn(h[at],E[at],F,N,U,O*6.28,B,ot),Xs(h[at],E[at]++,W),xn(u,R++,F,N,U,O*6.28,B,ot);return}}I<t.treesFar&&(xn(f,I,F,N,U,O*6.28,B,ot),Xs(f,I++,W),J<A*.5&&v<t.treesFar/2&&xn(d,v++,F,N,U,0,B,ot))}),h.forEach((x,L)=>Pn(x,E[L])),Pn(u,R),Pn(f,I),Pn(d,v)}}}function Ey(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.12,"rgba(255,255,255,.55)"),e.addColorStop(.4,"rgba(255,255,255,.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new os(n)}var Mc=Ey(),Qo=(n,t,e,i,s=5,r=14)=>{let o=new hi(n,t,s,r);return o.rotateY(Math.PI/2),o.translate(0,.34,e),vn(o,i)};function up(n,t){let e="#1f2b27",i=t.hi?8:5,s=De(new Ve({vertexColors:!0}),{see:!0,key:"st"}),r=Ke([Je(.16,.22,.5,i,0,.25,0,e),Je(.055,.085,3.2,i,0,2,0,e),Je(.12,.07,.18,i,0,3.62,0,e),Ie(.62,.05,.05,0,3.3,0,e),Je(.24,.04,.12,6,0,4.38,0,e),Je(.03,.03,.2,4,0,4.5,0,e)]),o=new Fe(.21,.13,.56,6);o.translate(0,4,0);let a=new wi({color:16777215});De(a,{key:"lg",end:"outgoingLight=mix(vec3(.55,.5,.45),vec3(3.2,1.9,.85),smoothstep(.12,.45,uNight));"});let l=t.lampR,c=In(n,r,s,500,!0),h=In(n,o,a,500,!1),u=new Cn(17,17);u.rotateX(-Math.PI/2);let f=new wi({map:Mc,color:16751170,transparent:!0,blending:ui,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-12,fog:!1}),d=In(n,u,f,900,!1);d.renderOrder=3;let g=6e3,_=new ge,m=new Float32Array(g*3);_.setAttribute("position",new ue(m,3).setUsage(Jo));let p=new Tr({map:Mc,color:16754768,size:3.4,transparent:!0,blending:ui,depthWrite:!1,fog:!1}),b=new rs(_,p);b.frustumCulled=!1,b.renderOrder=6,n.add(b);let M=(ct,C,q,Z)=>{let K=Ke([Ie(.4,.04,.4,0,.45,0,Z),Ie(.4,.42,.04,0,.7,-.2,Z),Ie(.34,.45,.03,0,.22,.16,5916210),Ie(.34,.45,.03,0,.22,-.16,5916210)]);return K.rotateY(q),K.translate(ct,0,C),K},y=(ct,C,q,Z,K,X=[1,1,1])=>{let lt=new ci(ct,t.hi?9:6,t.hi?7:5);return lt.scale(...X),lt.translate(C,q,Z),vn(lt,K)},A=(ct,C,q,Z,K,X)=>{let lt=Ke([Je(.17,.15,.5,8,0,.76,-.02,Z),y(.17,0,1,-.02,Z,[1.05,.5,.72]),Ie(.3,.13,.42,0,.52,.16,3422280),Ie(.27,.44,.1,0,.24,.36,3422280),y(.1,0,1.23,.02,14198149,[.9,1.12,1]),y(.112,0,1.27,-.025,K),Ie(.07,.07,.34,.2,.84,.16,Z),Ie(.07,.07,.34,-.2,X?1:.84,.16,Z)]);return lt.rotateY(q),lt.translate(ct,0,C),lt},E=ct=>[Je(.32,.32,.04,10,ct,.72,1.35,15327954),Je(.03,.03,.7,4,ct,.36,1.35,2763310),Je(.2,.22,.03,8,ct,.02,1.35,2763310),Je(.045,.05,.14,5,ct+.1,.81,1.3,16767120),Je(.035,.02,.12,5,ct-.12,.8,1.42,10235706)],R=[],I=[];for(let ct of[-2,0,2])for(let C of[R,I])C.push(...E(ct),M(ct-.55,1.35,Math.PI/2,11880506),M(ct+.55,1.35,-Math.PI/2,15129016));R.push(A(-2.5,1.35,Math.PI/2,3100538,3810844,1),A(-1.5,1.35,-Math.PI/2,11680314,5912096),A(.5,1.35,-Math.PI/2,15260870,2892576)),I.push(A(1.5,1.35,Math.PI/2,4482634,6965804),A(2.5,1.35,-Math.PI/2,14263361,2892576,1),A(-.5,1.35,Math.PI/2,8014442,3810844));let v=new ge;{let ct=[],C=[],q=[];for(let X=0;X<12;X++){let lt=-3.2+6.4*X/12,ht=lt+6.4/12,vt=(Gt,Wt,P,S,V)=>{for(let Q of[Gt,Wt,P,Gt,P,S])ct.push(...Q),C.push(...V),q.push(...X%2?[1,.98,.92]:[0,0,0])};vt([lt,2.65,1.9],[ht,2.65,1.9],[ht,3.25,.05],[lt,3.25,.05],[0,.95,.3]),vt([lt,2.35,1.92],[ht,2.35,1.92],[ht,2.65,1.9],[lt,2.65,1.9],[0,0,1])}v.setAttribute("position",new qt(ct,3)),v.setAttribute("normal",new qt(C,3)),v.setAttribute("color",new qt(q,3))}let x=new Ve({vertexColors:!0,side:we});De(x,{key:"aw",end:"outgoingLight+=diffuseColor.rgb*vec3(1.,.6,.3)*.35*smoothstep(.1,.6,uNight);"});let L=x.onBeforeCompile;x.onBeforeCompile=ct=>{L(ct),ct.fragmentShader=ct.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=vColor;"),ct.vertexShader=ct.vertexShader.replace("#include <color_vertex>",`vColor=color;
#ifdef USE_INSTANCING_COLOR
if(color.r<.5)vColor=instanceColor;
#endif`)};let F=In(n,Ke(R),s,60,!0),U=In(n,Ke(I),s,60,!0),N=In(n,v,x,260,!0),B=[];for(let ct=0;ct<=12;ct++){let C=ct/12,q=new Uo(.045);q.translate(-3.1+C*6.2,2.32-Math.sin(C*Math.PI*3%Math.PI)*.16,1.98),B.push(q)}let O=In(n,Ke(B),a,120,!1),J=[9315107,2050616,1913687,9056028,5970732,2575191].map(ct=>new ee(ct)),W=Ke([Je(.62,.66,.5,12,0,.25,0,2111534),Je(.6,.6,2.5,12,0,1.7,0,14272928),Je(.8,.66,.3,12,0,3.05,0,2111534),Je(.3,.78,.55,12,0,3.45,0,2111534),Je(.02,.16,.5,6,0,3.95,0,2111534),...[11745068,14721072,3104138,3963478].map((ct,C)=>{let q=new Fe(.612,.612,1.7,6,1,!0,C*1.57,1.2);return q.translate(0,1.75,0),vn(q,ct)})]),ot=Ke([Ie(1.7,.06,.42,0,.45,0,4020796),Ie(1.7,.4,.05,0,.75,-.2,4020796),Ie(.07,.45,.4,.7,.22,0,e),Ie(.07,.45,.4,-.7,.22,0,e)]),at=Ke([ot.clone(),A(-.35,-.02,.15,13073240,5912096),A(.3,-.02,-.25,3100538,2892576,1)]),bt=Ke([Qo(.33,.02,-.52,1842208),Qo(.33,.02,.54,1842208),...[[0,.62,.1,.035,.04,.62],[0,.62,-.2,.03,.62,.03],[0,.68,.42,.03,.7,.03]].map(ct=>Ie(ct[3],ct[4],ct[5],ct[0],ct[1],ct[2],16777215)),Ie(.5,.03,.03,0,1.02,.42,3355450),Ie(.13,.06,.25,0,.94,-.24,3811874),Ie(.3,.2,.24,0,.88,.62,9071172)]),et=new Ve({vertexColors:!0});De(et,{see:!0,key:"pb"});let At=et.onBeforeCompile;et.onBeforeCompile=ct=>{At(ct),ct.vertexShader=ct.vertexShader.replace("#include <color_vertex>",`vColor=color;
#ifdef USE_INSTANCING_COLOR
if(color.r>.98&&color.g>.98)vColor=instanceColor;
#endif`)};let Lt=[8368714,4886712,8368714,11680314,15260870,3108710].map(ct=>new ee(ct)),Ct=In(n,W,s,30,!0),j=In(n,ot,s,160,!0),st=In(n,at,s,60,!0),k=In(n,bt,et,t.bikes,!0);Xs(k,0,Lt[0]),Xs(N,0,J[0]);let tt=1e9,St=1e9,Nt=hc.smoothstep;return{update(ct,C,q){let Z=ie.uNight.value;if(p.opacity=.62*Nt(Z,.12,.6),f.color.set(16751170).multiplyScalar(Nt(Z,.2,.95)*.42),b.visible=Z>.1,d.visible=Z>.1&&d.count>0,!q&&Math.hypot(ct-tt,C-St)<12)return;tt=ct,St=C;let K=0,X=0,lt=0,ht=0,vt=0,Gt=0,Wt=0,P=0,S=0,V=0,Q=0,ft=t.glowR;fs("lamps",ct-ft,C-ft,ct+ft,C+ft,(dt,Rt)=>{let _t=dt[Rt],rt=dt[Rt+1],yt=dt[Rt+4],zt=Math.hypot(_t-ct,rt-C);zt>ft||(X<g&&(m[X*3]=_t,m[X*3+1]=yt+4,m[X*3+2]=rt,X++),zt<l&&K<500&&(xn(c,K,_t,yt,rt,_t),xn(h,K,_t,yt,rt,_t),lt<900&&xn(d,lt++,_t,yt+.04,rt,0),K++,dt[Rt+5]!==1&&Vi(_t,rt)<.02&&ht<30&&xn(Ct,ht++,_t+1.6,yt,rt+1.2,_t)))}),_.setDrawRange(0,X),_.attributes.position.clearUpdateRanges(),_.attributes.position.addUpdateRange(0,X*3),_.attributes.position.needsUpdate=!0;let nt=t.cafeR;fs("fronts",ct-nt,C-nt,ct+nt,C+nt,(dt,Rt)=>{let _t=dt[Rt],rt=dt[Rt+1],yt=dt[Rt+4],zt=dt[Rt+5],Dt=dt[Rt+6],Tt=dt[Rt+7],Zt=Math.hypot(_t-ct,rt-C);if(Zt>nt)return;let z=Vi(_t,rt),pt=Dt===1||Dt===0||Dt===18;if((pt||z<.3)&&Wt<260){let Mt=(Tt+.5)/6.4;xn(N,Wt,_t,yt,rt,zt,1,1);let Bt=N.instanceMatrix.array,mt=Wt*16;Bt[mt]*=Mt,Bt[mt+2]*=Mt,Xs(N,Wt++,J[z*6|0])}Tt>4.4&&(Dt===1||pt&&z>.35)&&(Zt<nt*.8&&(z*7%1<.5?vt<60&&xn(F,vt++,_t,yt,rt,zt):Gt<60&&xn(U,Gt++,_t,yt,rt,zt)),P<120&&xn(O,P++,_t,yt,rt,zt)),(pt||z<.4)&&lt<900&&xn(d,lt++,_t+Math.sin(zt)*2,yt+.05,rt+Math.cos(zt)*2,0)});let Ft=t.cafeR*.8;fs("things",ct-Ft,C-Ft,ct+Ft,C+Ft,(dt,Rt)=>{let _t=dt[Rt],rt=dt[Rt+1],yt=dt[Rt+4],zt=dt[Rt+5],Dt=dt[Rt+6];if(!(Math.hypot(_t-ct,rt-C)>Ft))if(zt===7)Vi(_t,rt)<.33&&V<60?xn(st,V++,_t,yt,rt,Dt):S<160&&xn(j,S++,_t,yt,rt,Dt);else{let Tt=3+(Vi(_t,rt)*4|0),Zt=Math.sin(Dt),z=Math.cos(Dt);for(let pt=0;pt<Tt&&Q<t.bikes;pt++){let Mt=(pt-(Tt-1)/2)*.72;Vi(_t+pt,rt)<.15||(xn(k,Q,_t+z*Mt,yt,rt-Zt*Mt,Dt+(Vi(rt,_t+pt)-.5)*.16),Xs(k,Q++,Lt[Vi(_t,rt+pt*(Vi(rt,_t)>.5?1:0))*6|0]))}}}),Pn(c,K),Pn(h,K),Pn(d,lt),d.visible=Z>.1&&lt>0,Pn(F,vt),Pn(U,Gt),Pn(N,Wt),Pn(O,P),Pn(Ct,ht),Pn(j,S),Pn(st,V),Pn(k,Q)}}}function fp(n,t){let e=t.hi?260:110,i=gi(4),s=new Float32Array(e*3),r=new Float32Array(e);for(let _=0;_<e;_++)s[_*3]=i()*30,s[_*3+1]=i()*9,s[_*3+2]=i()*30,r[_]=i();let o=new ge;o.setAttribute("position",new ue(s,3)),o.setAttribute("k",new ue(r,1));let a=new He({uniforms:{...ie,uH:{value:800},uC:{value:new D}},transparent:!0,depthWrite:!1,vertexShader:"attribute float k;uniform float uTime,uH,uNight;uniform vec3 uC,uSun;varying float vA,vK,vR;void main(){vec3 b=vec3(30.,9.,30.);vec3 w=position+vec3(uTime*(.5+k*.6)+sin(uTime*.7+k*40.)*.5,-uTime*(k>.86?.55:.06)+sin(uTime*.9+k*30.)*.2,uTime*(.25+k*.3)+cos(uTime*.6+k*50.)*.5);vec3 q=mod(w-uC,b)-b*.5+uC;vec4 e=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*e;float leaf=step(.86,k);vK=leaf;vR=uTime*(1.+k*3.)+k*60.;float toward=max(dot(normalize(q-cameraPosition),uSun),0.);vA=(leaf>.5?.9:(.10+.75*toward*toward*toward)*(1.-smoothstep(.3,.8,uNight)))*smoothstep(.6,1.6,-e.z)*(1.-smoothstep(11.,15.,length(q-uC)));gl_PointSize=uH*(leaf>.5?.075:.016+k*.014)/max(.4,-e.z);}",fragmentShader:"uniform vec3 uSunC;uniform float uNight;varying float vA,vK,vR;void main(){vec2 q=gl_PointCoord-.5;if(vK>.5){float c=cos(vR),s=sin(vR);q=mat2(c,-s,s,c)*q;q.y*=1.4+1.2*abs(sin(vR*.7));q.x+=q.y*q.y*1.4;if(length(q)>.42)discard;gl_FragColor=vec4(mix(vec3(.62,.40,.10),vec3(.20,.13,.10),uNight*.8),vA);}else{float a=smoothstep(.5,.0,length(q));gl_FragColor=vec4(uSunC*1.6,a*vA);}}"}),l=new rs(o,a);l.frustumCulled=!1,l.renderOrder=8,n.add(l);let c=t.hi?26:16,h=[],u=[];for(let _=0;_<c;_++)for(let m of[[0,0,.22],[.62,0,-.12],[0,0,-.16],[0,0,.22],[0,0,-.16],[-.62,0,-.12],[0,0,-.1],[.09,0,-.5],[-.09,0,-.5]])h.push(...m),u.push(_);let f=new ge;f.setAttribute("position",new qt(h,3)),f.setAttribute("id",new qt(u,1));let d=new He({uniforms:{...ie,uC:a.uniforms.uC},side:we,vertexShader:`attribute float id;uniform float uTime;uniform vec3 uC;varying float vD;vec3 at(float t,float i){float s=fract(sin(i*12.98)*43758.5);float r=26.+s*34.;float a=t*(.30+s*.16)*(s>.3?1.:-1.)+i*1.7;return vec3(cos(a)*r+sin(t*.21+i)*16.,30.+s*20.+sin(t*.5+i*2.)*5.,sin(a*1.13)*r+cos(t*.17+i)*16.);}
 void main(){vec3 o=at(uTime,id),d=normalize(at(uTime+.12,id)-o);vec3 s=normalize(cross(vec3(0.,1.,0.),d));float gl=step(.2,sin(uTime*.8+id*3.));vec3 p=position;p.y+=abs(p.x)*sin(uTime*(16.+mod(id,5.))+id)*.7*gl;vec2 c=floor(uC.xz/140.+.5)*140.;vec3 w=vec3(c.x,uC.y,c.y)+o+s*p.x+vec3(0.,1.,0.)*p.y+d*p.z;vec4 e=viewMatrix*vec4(w,1.);vD=length(e.xyz);gl_Position=projectionMatrix*e;}`,fragmentShader:"uniform vec3 uZen;varying float vD;void main(){gl_FragColor=vec4(mix(vec3(.03,.025,.04),uZen,clamp(vD/420.,0.,.6)),1.);}"}),g=new Kt(f,d);return g.frustumCulled=!1,n.add(g),{update(_,m){a.uniforms.uC.value.copy(_),a.uniforms.uH.value=m}}}var bc=[[0,62.4,37.4],[14,54.6,32],[28,47.6,27.3],[42,41.4,22.9],[57.6,35.4,18.8],[72,30.4,17],[86,26.2,15.2],[100,22.8,13.2],[115.7,19.6,11],[135,15.6,6.6],[155,12.6,3.2],[175,10.2,0],[200,8,0],[225,6.4,0],[250,5.2,0],[276,4.3,0]],wy=n=>{let t=0;for(;t<bc.length-2&&bc[t+1][0]<n;)t++;let e=bc[t],i=bc[t+1],s=(n-e[0])/(i[0]-e[0]);return[e[1]+(i[1]-e[1])*s,e[2]+(i[2]-e[2])*s]};function dp(n,t,e){let[i,s]=jt.pj(48.85826,2.2945),r=jt.H(i,s),o=new Ue;o.position.set(i,r,s),o.rotation.y=Math.PI/4;let a=De(new Ve({color:10122064}),{key:"eif",vpars:"varying float vHy;",v:"vHy=position.y;",pars:"varying float vHy;",end:"{float nn=smoothstep(.45,.95,uNight);float g=.62+.38*sin(vHy*.11+1.);float nd=.45+.55*abs(normalize(vNormal).x);float dd=smoothstep(900.,120.,length(vFogP));outgoingLight+=vec3(1.,.50,.13)*nn*(.42+.45*g)*mix(1.15,nd,dd)*.85;}"}),l=[],c=(y,A,E,R=y)=>{let I={g:new ei(y,A,R),position:new D(0,E,0)};return l.push(I),I},h=(y,A,E,R)=>{for(let I of[-1,1]){let v=c(y,A,E,R);v.position.z=I*(y-R)/2,v=c(R,A,E,y-2*R),v.position.x=I*(y-R)/2}};h(72.5,3.2,56.6,9),h(75,1,59,12),h(70,3.2,61.2,.5),h(42,2.6,114.8,8),h(44,.8,116.8,10),h(40,3.4,119,.5),c(14,1,275.6),c(17,.7,277),c(12.5,4.2,279.4),c(9,4,283.5),c(5,5,288),l.push({g:new Fe(.5,1.4,40,8),position:new D(0,310,0)});{let y=[t.P],A=[t.N],E=[...t.I],R=t.P.length/3;for(let{g:L,position:F}of l){L.translate(F.x,F.y,F.z),y.push(L.attributes.position.array),A.push(L.attributes.normal.array);for(let U of L.index.array)E.push(U+R);R+=L.attributes.position.count}let I=L=>{let F=new Float32Array(R*3),U=0;for(let N of L)F.set(N,U),U+=N.length;return new ue(F,3)},v=new ge;v.setAttribute("position",I(y)),v.setAttribute("normal",I(A)),v.setIndex(E);let x=new Kt(v,a);x.castShadow=!0,x.receiveShadow=!0,o.add(x)}let u=gi(5),f=[],d=[];for(let y=0;y<2600;y++){let A=Math.pow(u(),1.25)*272,[E,R]=wy(A),I=u()<.5?-1:1,v=R>.5?(u()<.5?-1:1)*(R+(E-R)*u()):(u()*2-1)*E,x=I*(E+.4),L=u()<.5?[v,x]:[x,v];f.push(L[0],A,L[1]),d.push(u())}let g=new ge;g.setAttribute("position",new qt(f,3)),g.setAttribute("ph",new qt(d,1));let _=new He({uniforms:{...ie,uM:{value:Mc}},transparent:!0,depthWrite:!1,blending:ui,vertexShader:"attribute float ph;uniform float uTime,uSpark;varying float vA;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;float k=fract(ph*91.7+uTime*(1.1+ph*1.6));vA=step(.86,k)*uSpark;gl_PointSize=vA>0.?clamp(2600./-p.z,3.,34.):0.;}",fragmentShader:"uniform sampler2D uM;varying float vA;void main(){if(vA<=0.)discard;vec4 t=texture2D(uM,gl_PointCoord);gl_FragColor=vec4(vec3(1.,.95,.85)*2.6*t.a,t.a);}"}),m=new rs(g,_);m.frustumCulled=!1,m.renderOrder=7,o.add(m);let p=new Fe(20,1.2,900,16,1,!0);p.translate(0,450,0),p.rotateX(Math.PI/2);let b=new He({uniforms:ie,transparent:!0,depthWrite:!1,side:we,blending:ui,vertexShader:"varying float vL;varying vec3 vN,vV;void main(){vL=position.z/900.;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float uNight;varying float vL;varying vec3 vN,vV;void main(){float e=pow(clamp(abs(dot(vN,vV))/max(length(vN)*length(vV),1e-4),0.,1.),2.);gl_FragColor=vec4(vec3(1.,.93,.8)*.20*e*pow(clamp(1.-vL,0.,1.),1.6)*smoothstep(.75,1.,uNight),1.);}"}),M=new Ue;M.position.y=290;for(let y of[0,Math.PI]){let A=new Kt(p,b);A.rotation.y=y,A.frustumCulled=!1,A.renderOrder=7,M.add(A)}return o.add(M),n.add(o),{beams:M}}function pp(n,t,e){let[i,s]=jt.pj(48.85316,2.34915),[r,o]=jt.pj(48.85275,2.35083),a=Math.atan2(i-r,s-o),l=jt.H(i,s),c=new Qe(t);c.flipY=!1,c.colorSpace=Xe,c.anisotropy=e,c.needsUpdate=!0;let h=De(new Ve({map:c}),{key:"nd",end:"outgoingLight+=diffuseColor.rgb*vec3(1.,.6,.3)*.30*smoothstep(.4,.95,uNight);"}),u=new Cn(43,45),f=u.attributes.uv;for(let g=0;g<f.count;g++)f.setY(g,1-f.getY(g));let d=new Kt(u,h);d.position.set(i+.15*Math.sin(a),l+21.8,s+.15*Math.cos(a)),d.rotation.y=a,d.receiveShadow=!0,n.add(d)}function mp(n){let t=(i,s,r,o,a)=>{let[l,c]=jt.pj(i,s),h=new Cs(r/Math.SQRT2,o,4,1,!0).toNonIndexed(),u=h.attributes.uv,f=Math.round(r/1.75);for(let m=0;m<u.count;m++){let p=m%6,b=u.getY(m)>.5;u.setXY(m,b?f/2:u.getX(m)*4%1<.01&&p!==1?0:f,b?f:0)}h.computeVertexNormals();let d=h.attributes.position;for(let m=0;m<u.count/3;m++){let p=[];for(let b=0;b<3;b++)d.getY(m*3+b)<0&&p.push(m*3+b);p.length===2&&(u.setXY(p[0],0,0),u.setXY(p[1],f,0));for(let b=0;b<3;b++)d.getY(m*3+b)>0&&u.setXY(m*3+b,f/2,f)}let g=De(new Ve({color:8361894,transparent:!0,side:we,depthWrite:!1}),{key:"pyr",vpars:"varying vec2 vQ;varying vec3 vNw;",v:"vQ=uv;vNw=mat3(modelMatrix)*normal;",pars:"varying vec2 vQ;varying vec3 vNw;",end:"{vec2 a=vec2(vQ.x+vQ.y*.5,vQ.x-vQ.y*.5);vec2 f=abs(fract(a)-.5);vec2 w=fwidth(a);float l=max(smoothstep(.5-.035-w.x,.5-.035+w.x*.2,f.x),smoothstep(.5-.035-w.y,.5-.035+w.y*.2,f.y));vec3 V=normalize(vFogP);vec3 N=normalize(vNw);if(dot(N,V)>0.)N=-N;vec3 R=reflect(V,N);float fr=.16+.75*pow(1.-abs(dot(V,N)),3.);vec3 sk=skyBase(vec3(R.x,abs(R.y)+.02,R.z));float sg=pow(max(dot(R,uSun),0.),300.);outgoingLight=mix(sk,vec3(.55,.52,.5)*(.4+outgoingLight),l*.8)+uSunC*sg*6.*(1.-uNight)+vec3(1.,.66,.32)*smoothstep(.3,.95,uNight)*(.5-.22*l);diffuseColor.a=max(clamp(fr+.18+.25*uNight,0.,1.),l*.95);}"}),_=new Kt(h,g);_.position.set(l,jt.H(l,c)+o/2+.05,c),_.rotation.y=a,n.add(_)},e=Math.PI/4-.46;t(48.86101,2.33584,35.4,21.6,e),t(48.86124,2.33606,8,5,e),t(48.86082,2.33553,8,5,e),t(48.86088,2.3362,8,5,e)}function gp(n){let[t,e,i,s]=jt.b,r=De(new Ve({color:9406076}),{key:"og"}),o=[],a=[],l=6500,c=(f,d,g,_)=>{for(let p=0;p<16;p++)for(let b=0;b<16;b++){let M=o.length/3;for(let[y,A]of[[p,b],[p,b+1],[p+1,b+1],[p+1,b]]){let E=f+(g-f)*y/16,R=d+(_-d)*A/16;o.push(E,jt.H(E,R)-.4,R)}a.push(M,M+1,M+2,M,M+2,M+3)}};c(t-l,e-l,i+l,e+1),c(t-l,s-1,i+l,s+l),c(t-l,e,t+1,s),c(i-1,e,i+l,s);let h=new ge;h.setAttribute("position",new qt(o,3)),h.setIndex(a),h.computeVertexNormals();let u=new Kt(h,r);n.add(u)}var Et=(n,t,e)=>new D(n,t,e),xp={},Ze=(n,t={})=>{let e=n+JSON.stringify(t);return xp[e]||(xp[e]=De(new Ps({color:n,roughness:.55,metalness:0,...t}),{key:"bk"}))};function nn(n,t,e,i,s=e){let r=t.clone().sub(n),o=new Fe(s,e,r.length(),10),a=new Kt(o,i);return a.position.copy(n).addScaledVector(r,.5),a.quaternion.setFromUnitVectors(Et(0,1,0),r.normalize()),a.castShadow=!0,a}var qe=(n,t,e,i=[1,1,1])=>{let s=new Kt(new ci(t,16,12),e);return s.position.copy(n),s.scale.set(...i),s.castShadow=!0,s},ta=(n,t,e,i=20)=>{let s=new Kt(new Bo(new as(n),i,t,8),e);return s.castShadow=!0,s},Sc=class{constructor(t,e,i,s,r,o,a,l){this.l1=s,this.l2=r;let c=(h,u,f,d)=>{let g=new Ar(1,1,4,12),_=new Kt(new Fe(f,u,h,12),d);return _.castShadow=!0,t.add(_),_};this.a=c(s,o,a,e),this.b=c(r,a,l,i),this.k=qe(Et(0,0,0),a*1.02,e),t.add(this.k),this.s=qe(Et(0,0,0),o*1.02,e),t.add(this.s)}set(t,e,i){let s=e.clone().sub(t),r=Math.min(s.length(),(this.l1+this.l2)*.999);s.normalize();let o=(this.l1**2-this.l2**2+r*r)/(2*r),a=Math.sqrt(Math.max(0,this.l1**2-o*o)),l=i.clone().addScaledVector(s,-i.dot(s)).normalize(),c=t.clone().addScaledVector(s,o).addScaledVector(l,a),h=(u,f,d)=>{u.position.copy(f).add(d).multiplyScalar(.5),u.quaternion.setFromUnitVectors(Et(0,1,0),d.clone().sub(f).normalize())};h(this.a,t,c),h(this.b,c,e),this.k.position.copy(c),this.s.position.copy(t)}};function vp(n){let t=new Ue,e=new Ue;t.add(e);let i=Ze(3108710,{metalness:.35,roughness:.32}),s=Ze(14210252,{metalness:.9,roughness:.25}),r=Ze(1841950,{roughness:.8}),o=Ze(8013094,{roughness:.6}),a=Ze(12159566,{roughness:.9}),l=Ze(15260864,{roughness:.7}),c=.34,h=Et(0,c,-.52),u=Et(0,c,.56),f=Et(0,.29,-.08),d=Et(0,.8,-.24),g=Et(0,.86,.36),_=Et(0,.62,.43),m=new Ue;e.add(m),[[f,d,.017],[f,_,.02],[Et(0,.4,-.115),g,.016]].forEach(it=>m.add(nn(it[0],it[1],it[2],i))),m.add(nn(_,g,.022,i));for(let it of[-1,1])m.add(nn(f.clone().add(Et(it*.03,0,0)),h.clone().add(Et(it*.06,0,0)),.009,i),nn(d.clone().add(Et(it*.02,-.04,0)),h.clone().add(Et(it*.06,0,0)),.008,i));m.add(nn(d,Et(0,.94,-.28),.013,s));let p=qe(Et(0,.965,-.29),.12,o,[.72,.32,1.05]);m.add(p,qe(Et(0,.96,-.17),.05,o,[.7,.5,1.6]));let b=(it,It,le)=>{let de=[];for(let Re=0;Re<=10;Re++){let En=It+(le-It)*Re/10;de.push(Et(0,it.y+Math.sin(En)*(c+.035),it.z+Math.cos(En)*(c+.035)))}return ta(de,.018,l,20)};m.add(b(h,.5,3.5)),m.add(nn(Et(.07,.74,-.36),Et(.07,.74,-.74),.007,s),nn(Et(-.07,.74,-.36),Et(-.07,.74,-.74),.007,s),nn(Et(0,.74,-.74),Et(0,.74,-.36),.007,s));let M=qe(Et(0,.722,-.755),.028,Ze(16722456,{emissive:16719888,emissiveIntensity:2.2}));m.add(M);let y=nn(Et(-.075,.33,-.1),Et(-.075,.35,-.46),.045,l);y.scale.x=.4,m.add(y);let A=()=>{let it=new Ue,It=new Kt(new hi(c-.012,.019,10,48),r);It.rotation.y=Math.PI/2,It.castShadow=!0;let le=new Kt(new hi(c-.034,.011,8,48),l);le.rotation.y=Math.PI/2,it.add(It,le,nn(Et(-.05,0,0),Et(.05,0,0),.022,s));let de=[];for(let Re=0;Re<24;Re++){let En=Re/24*6.283,ln=new Fe(.0014,.0014,c-.04,3);ln.translate(0,(c-.04)/2,0),ln.rotateX(En),ln.translate(Re%2?.02:-.02,0,0),de.push(ln)}return it.add(new Kt(Ke(de),s)),it},E=A();E.position.copy(h),e.add(E);let R=new Ue,I=g.clone().sub(_).normalize();R.position.copy(g);let v=new Ue;R.add(v),e.add(R);let x=it=>it.clone().sub(g),L=A();L.position.copy(x(u)),v.add(L);for(let it of[-1,1])v.add(ta([x(_).add(Et(it*.05,0,0)),x(Et(it*.06,.5,.48)),x(u).add(Et(it*.055,0,0))],.011,i));v.add(nn(x(_).add(Et(-.055,0,0)),x(_).add(Et(.055,0,0)),.014,i)),v.add(nn(Et(0,0,0),Et(0,.19,-.055),.013,s));let F=Et(0,.19,-.055);v.add(ta([Et(-.27,.21,-.3),Et(-.27,.22,-.14),Et(-.17,.2,0),F,Et(.17,.2,0),Et(.27,.22,-.14),Et(.27,.21,-.3)],.011,s,40));for(let it of[-1,1])v.add(nn(Et(it*.27,.21,-.31),Et(it*.27,.217,-.19),.017,o));let U=qe(Et(.12,.235,-.02),.026,s,[1,.7,1]);v.add(U);let N=qe(Et(0,.03,.09),.045,s,[1,1,1.2]),B=qe(Et(0,.03,.125),.036,Ze(16773320,{emissive:16767120,emissiveIntensity:1.5}));v.add(N,B),v.add((()=>{let it=[],It=x(u);for(let le=0;le<=10;le++){let de=.1+2.7*le/10;it.push(Et(0,It.y+Math.sin(de)*(c+.035),It.z+Math.cos(de)*(c+.035)))}return ta(it,.018,l,20)})());let O=new Ue;O.position.set(0,.1,.23),v.add(O);for(let it=0;it<6;it++){let It=.105+it*.006,le=new Kt(new hi(1,.075,6,28),a);le.scale.set(It*1.45,It,It),le.rotation.x=Math.PI/2,le.scale.set(It*1.4,It*1.05,It*.95),le.position.y=it*.036,le.castShadow=!0,O.add(le)}for(let it=0;it<14;it++){let It=it/14*6.28;O.add(nn(Et(Math.cos(It)*.145,0,Math.sin(It)*.108),Et(Math.cos(It)*.19,.2,Math.sin(It)*.143),.0055,a))}let J=new Kt(new Fe(.14,.14,.01,20),a);J.scale.z=.78,O.add(J);let W=Ze(13733701,{roughness:.8});for(let[it,It,le,de]of[[.05,-.02,-.3,.2],[0,.03,-.12,.12]]){let Re=new Kt(new Ar(.03,.44,6,12),W);Re.position.set(it,.24,It),Re.rotation.set(de,0,le),Re.castShadow=!0,O.add(Re)}let ot=new Kt(new Cs(.075,.2,12,1,!0),Ze(15918799,{side:we}));ot.rotation.x=Math.PI,ot.position.set(-.09,.2,0),O.add(ot),[14832746,16171338,16773856,14248885,15761727,14832746,16773856].forEach((it,It)=>{let le=It/6*6.28,de=It<6?.05:0;O.add(qe(Et(-.09+Math.cos(le)*de,.315+(It===6?.025:0),Math.sin(le)*de),.026,Ze(it,{roughness:.9})))});let at=new Ue;at.position.copy(f),e.add(at);let bt=new Kt(new hi(.085,.008,6,28),s);bt.rotation.y=Math.PI/2,bt.position.x=-.055,at.add(bt,nn(Et(-.09,0,0),Et(.09,0,0),.012,s));let et=.165;at.add(nn(Et(-.09,0,0),Et(-.09,et,0),.009,s),nn(Et(.09,0,0),Et(.09,-et,0),.009,s));let At=[];for(let it of[-1,1]){let It=new Kt(new ei(.09,.018,.08),r);It.position.set(it*.14,it<0?et:-et,0),at.add(It),At.push(It)}let Lt=Ze(14262396,{roughness:.75}),Ct=(()=>{let it=document.createElement("canvas");it.width=8,it.height=256;let It=it.getContext("2d");It.fillStyle="#f3ecdd",It.fillRect(0,0,8,256),It.fillStyle="#2b3a63";for(let de=0;de<11;de++)It.fillRect(0,de*23+6,8,8);let le=new os(it);return le.colorSpace=Xe,le.wrapS=ss,Ze(16777215,{roughness:.9})&&De(new Ps({map:le,roughness:.9}),{key:"sh"})})(),j=Ze(3884384,{roughness:.92}),st=Ze(9194028,{roughness:.6}),k=Ze(4926492,{roughness:.85}),tt=Ze(12595758,{roughness:.85}),St=Ze(2433835,{roughness:.95}),Nt=new Ue;e.add(Nt);let ct=new Ue;Nt.add(ct);let C=[[0,-.04],[.125,-.03],[.15,.04],[.142,.12],[.132,.2],[.142,.3],[.16,.4],[.15,.46],[.1,.5],[.055,.525],[.05,.56]].map(it=>new xt(...it)),q=new Do(C,28),Z=new Kt(q,Ct);Z.scale.set(1.12,1,.74),Z.castShadow=!0,ct.add(Z);let K=qe(Et(0,1.04,-.27),.155,j,[1.08,.72,.98]);Nt.add(K);let X=new Ue;ct.add(X),X.position.set(0,.57,.015),X.add(nn(Et(0,-.05,0),Et(0,.06,.01),.045,Lt)),X.add(qe(Et(0,.15,.02),.098,Lt,[.9,1.12,1])),X.add(qe(Et(0,.135,.118),.016,Lt,[.8,1,1.1]));for(let it of[-1,1])X.add(qe(Et(it*.088,.14,.01),.02,Lt,[.5,1,.8]));X.add(qe(Et(0,.175,-.012),.106,k,[.96,1.02,.98]),qe(Et(0,.09,-.07),.07,k,[1.05,1.1,.7])),X.children.at(-2).position.z=-.022;let lt=new Ue;lt.position.set(0,.11,-.11);let ht=ta([Et(0,0,0),Et(0,-.05,-.07),Et(0,-.16,-.09),Et(0,-.25,-.07)],.03,k,10);lt.add(ht),X.add(lt);for(let it of[-1,1])X.add(qe(Et(it*.034,.166,.108),.0125,Ze(2759192),[1,1.25,.6]),qe(Et(it*.036,.192,.103),.013,k,[1.3,.28,.5]));X.add(qe(Et(0,.098,.103),.019,Ze(12077130),[1.15,.36,.5]));let vt=qe(Et(.015,.262,-.005),.135,St,[1.04,.34,1]);vt.rotation.z=-.16,X.add(vt,nn(Et(.02,.3,-.005),Et(.024,.335,-.005),.006,St));let Gt=new Kt(new hi(.066,.03,8,20),tt);Gt.rotation.x=Math.PI/2-.15,Gt.position.set(0,.535,.01),Gt.scale.set(1.1,1,1),ct.add(Gt);let Wt=12,P=new Cn(1,1,1,Wt),S=P.attributes.position,V=new Kt(P,Ze(12595758,{roughness:.9,side:we}));V.frustumCulled=!1,V.castShadow=!0,e.add(V);let Q=[-1,1].map(it=>new Sc(Nt,j,j,.45,.45,.082,.058,.042)),ft=[-1,1].map(it=>new Sc(Nt,Ct,Lt,.285,.27,.05,.041,.03)),nt=[-1,1].map(()=>{let it=new Ue;return it.add(qe(Et(0,-.02,.05),.05,st,[.85,.62,2.2]),qe(Et(0,.025,-.02),.045,st,[.85,1,1])),Nt.add(it),it}),Ft=[-1,1].map(()=>{let it=qe(Et(0,0,0),.038,Lt,[.85,.8,1.2]);return Nt.add(it),it}),dt=new Set([M,B,U,V,...nt.flatMap(it=>it.children),...Ft]);Q.concat(ft).forEach(it=>[it.a,it.b,it.k,it.s].forEach(It=>dt.add(It))),At.forEach(it=>dt.add(it)),dt.add(K);let Rt=(it,It)=>{it.updateMatrixWorld(!0);let le=it.matrixWorld.clone().invert(),de=new Map,Re=[],En=ln=>{for(let on of ln.children)if(!(It.includes(on)||dt.has(on))){if(on.isMesh){let wn=de.get(on.material);wn||de.set(on.material,wn=[]);let Ye=on.geometry.clone().applyMatrix4(le.clone().multiply(on.matrixWorld));Ye=Ye.index?Ye.toNonIndexed():Ye;for(let yi of Object.keys(Ye.attributes))["position","normal","uv"].includes(yi)||Ye.deleteAttribute(yi);wn.push(Ye),Re.push(on)}En(on)}};En(it),Re.forEach(ln=>ln.parent.remove(ln));for(let[ln,on]of de){let wn=new Kt(Ke(on),ln);wn.castShadow=!0,it.add(wn)}};t.updateMatrixWorld(!0);let _t=[E,R,at,Nt,ct,X,lt,v,L];for(let it of[lt,X,ct,L,v,E,at,e])Rt(it,_t.filter(It=>It!==it));let rt=0,yt=0,zt=0,Dt=0,Tt={root:t,lean:e,head:X,lampE:B,tl:M,ring(){yt=1},rider:Nt,update(it,It){E.rotation.x+=It.speed*it/c,L.rotation.x+=It.speed*it/c,rt+=it*It.pedal*Math.min(8.6,1.6+It.speed*.62),at.rotation.x=rt,At.forEach(Tn=>Tn.rotation.x=-rt),v.quaternion.setFromAxisAngle(I,It.steer),e.rotation.z=-It.lean,zt+=((It.sprint?1:0)-zt)*Math.min(1,it*5),yt=Math.max(0,yt-it*3),U.scale.setScalar(1+yt*.4);let le=Math.sin(rt)*.02*It.pedal,de=1.045+zt*.1+Math.abs(Math.cos(rt))*.008*It.pedal,Re=-.27+zt*.16,En=.36+zt*.2+Math.min(.14,It.speed*.011);K.position.set(le*.5,de,Re),ct.position.set(le*.5,de+.02,Re),ct.rotation.set(En,-It.steer*.35,le*1.2),Dt+=(It.look-Dt)*Math.min(1,it*4),X.rotation.set(-En*.82,Dt,-It.lean*.35);let ln=Math.sin(It.t*6)*.05*Math.min(1,It.speed/6);lt.rotation.set(-Math.min(1,It.speed*.09)+ln,0,ln),t.updateMatrixWorld(!0);let on=e.matrixWorld.clone().invert(),wn=(Tn,T)=>Tn.localToWorld(T).applyMatrix4(on);Q.forEach((Tn,T)=>{let H=T?1:-1,Y=rt+(T?Math.PI:0),$=Et(H*.135,f.y+Math.cos(Y)*et,f.z+Math.sin(Y)*et),G=.25+Math.sin(Y-.6)*.28,gt=Et(H*.13,$.y+.085,$.z-.07-.02*G);Tn.set(Et(H*.085,de-.01,Re+.01),gt,Et(H*.12,.3,1)),nt[T].position.set(H*.135,$.y+.055,$.z-.035),nt[T].rotation.x=G}),ft.forEach((Tn,T)=>{let H=T?1:-1,Y=wn(v,Et(H*.27,.235,-.25)),$=wn(ct,Et(H*.17,.435,0));Tn.set($,Y,Et(H*.75,-.6,-.35)),Ft[T].position.copy(Y)});let Ye=wn(ct,Et(.03,.53,-.06)),yi=Math.min(1,.12+It.speed/8);for(let Tn=0;Tn<=Wt;Tn++){let T=Tn/Wt,H=.62*T,Y=Ye.y-H*(1-yi)*.95-H*yi*.12+Math.sin(It.t*9-T*5)*.05*T*yi,$=Ye.z-H*(.12+yi*.85),G=Ye.x+Math.sin(It.t*7-T*4)*.07*T*yi,gt=.055+.02*T;S.setXYZ(Tn*2,G-gt*.5,Y+gt*.35,$),S.setXYZ(Tn*2+1,G+gt*.5,Y-gt*.35,$)}S.needsUpdate=!0,P.computeVertexNormals()}};t.updateMatrixWorld(!0);let Zt=[],z=[],pt=[];t.traverse(it=>{it.isMesh&&![V,M,B].includes(it)&&Zt.push(it)});let Mt=it=>{for(let It=it;It;It=It.parent)if(It===Nt)return!0;return!1};Zt.sort((it,It)=>Mt(it)-Mt(It));let Bt=Zt.findIndex(Mt);Zt.forEach((it,It)=>{let le=it.geometry.index?it.geometry.toNonIndexed():it.geometry.clone();for(let Ye of Object.keys(le.attributes))["position","normal","uv"].includes(Ye)||le.deleteAttribute(Ye);it!==U&&(le.scale(it.scale.x,it.scale.y,it.scale.z),it.scale.set(1,1,1));let de=le.attributes.position.count,Re=it.material.color,En=!!it.material.map,ln=it.material.side===we,on=new Float32Array(de*3),wn=new Uint8Array(de*4);for(let Ye=0;Ye<de;Ye++)on.set([Re.r,Re.g,Re.b],Ye*3),wn.set([It,it.material.roughness*255,it.material.metalness*255,En?255:0],Ye*4);le.setAttribute("color",new ue(on,3)),le.setAttribute("bk",new ue(wn,4)),z.push(le),it.layers.disableAll()});let mt=Zt.length,ut=new Float32Array(mt*16),Ht={value:0},se={uB:{value:ut},uHide:Ht},be="mat4 bM=uB[int(bk.x+.5)];if(bk.x>"+(Bt-.5)+")bM*=1.-uHide;",xe=De(new Ps({vertexColors:!0,roughness:1,metalness:1,side:we}),{key:"bk1",uni:se,vpars:"uniform mat4 uB["+mt+"];uniform float uHide;attribute vec4 bk;varying vec3 vBk;varying float vStr;",v:"transformed=(bM*vec4(position,1.)).xyz;vBk=bk.yzw/255.;vStr=uv.y;",pars:"varying vec3 vBk;varying float vStr;",map:"if(vBk.z>.5){float q=(1.-vStr)*256.;float w=fwidth(q);q=mod(q,23.);diffuseColor.rgb=mix(vec3(.896,.843,.723),vec3(.024,.042,.125),smoothstep(6.-w,6.+w,q)*(1.-smoothstep(14.-w,14.+w,q)));}"}),ni=xe.onBeforeCompile;xe.onBeforeCompile=it=>{ni(it),it.vertexShader=it.vertexShader.replace("#include <beginnormal_vertex>",be+"vec3 objectNormal=mat3(bM)*normal;"),it.fragmentShader=it.fragmentShader.replace("#include <color_fragment>","if(vBk.z<.5)diffuseColor.rgb*=vColor;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vBk.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vBk.y;")};let Sn=new Kt(Ke(z),xe);Sn.frustumCulled=!1,Sn.castShadow=!0;let ir=new Ir({depthPacking:lc,side:we});ir.onBeforeCompile=it=>{Object.assign(it.uniforms,se),it.vertexShader=it.vertexShader.replace("void main() {","uniform mat4 uB["+mt+`];uniform float uHide;attribute vec4 bk;
void main() {`).replace("#include <begin_vertex>",be+"vec3 transformed=(bM*vec4(position,1.)).xyz;")},ir.customProgramCacheKey=()=>"bkd",Sn.customDepthMaterial=ir,t.add(Sn);let _i=new ve,Jr=new ve,ga=Tt.update;return Tt.update=(it,It)=>{ga(it,It),t.updateMatrixWorld(!0),_i.copy(t.matrixWorld).invert(),Zt.forEach((le,de)=>Jr.multiplyMatrices(_i,le.matrixWorld).toArray(ut,de*16))},Tt.rider={get visible(){return!Ht.value},set visible(it){Ht.value=it?0:1,V.visible=it}},Tt}var yp=[8,6],Mp=1,Ec=(n,t,e,i,...s)=>Je(n,t,e,Math.max(4,Math.round(i*Mp)),...s),Bn=(n,t,e,i,s,r=[1,1,1])=>{let o=new ci(n,...n<.03?[4,3]:yp);return o.scale(...r),o.translate(t,e,i),vn(o,s)},je=(n,t)=>{let e=n.attributes.position.count,i=new Float32Array(e).fill(t);return n.setAttribute("part",new ue(i,1)),n};function _p(n){let e=[];for(let i of[-1,1])e.push(je(Ec(.075,.055,.82,7,i*.085,.45,0,n?3355452:3949656),i<0?1:2),je(Ie(.09,.07,.24,i*.085,.035,.04,2761252),i<0?1:2),je(Bn(.056,i*.172,1.4,0,16777215),5),je((()=>{let s=new Fe(.062,.042,.58,7);return s.rotateZ(i*.1),s.translate(i*.212,1.13,0),vn(s,16777215)})(),i<0?13:14),je(Bn(.045,i*.242,.82,0,14198149),i<0?3:4));return n&&e.push(je(Ec(.13,.25,.62,14,0,.88,0,16777215).scale(1,1,.78),5)),e.push(je(Ec(.18,.14,.58,14,0,1.17,0,16777215).scale(1,1,.68),5),je(Bn(.185,0,1.44,0,16777215,[1,.45,.7]),5),je(Ec(.045,.05,.12,6,0,1.52,0,14198149),0),je(Bn(.105,0,1.66,.01,14198149,[.9,1.12,1]),0),je(Bn(.018,0,1.645,.115,13209456,[.8,1.1,1]),0),je(Bn(.013,-.036,1.675,.102,2759706),0),je(Bn(.013,.036,1.675,.102,2759706),0),je(Bn(.02,0,1.6,.097,11556940,[1.2,.3,.5]),0),je(Bn(.115,0,1.7,-.025,n?5912096:2892576,[.98,1,1]),0)),n&&e.push(je(Bn(.09,0,1.56,-.07,5912096,[1,1.5,.6]),0)),Ke(e)}var Ty=()=>{let n=new Ve({vertexColors:!0});De(n,{see:!0,key:"walk",vpars:"attribute float part;attribute vec2 ph;",v:"{float p=part>12.?part-10.:part;float a=sin(ph.x)*ph.y;if(p==1.||p==2.){float s=(p==1.?a:-a);float d=.86-position.y;transformed.z+=d*s*.62;transformed.y+=d*abs(s)*.10;}if(p==3.||p==4.){float s=(p==3.?-a:a);float d=1.4-position.y;transformed.z+=d*s*.5;}transformed.y+=abs(cos(ph.x))*.025*ph.y;}"});let t=n.onBeforeCompile;return n.onBeforeCompile=e=>{t(e),e.vertexShader=e.vertexShader.replace("#include <color_vertex>",`vColor=color;
#ifdef USE_INSTANCING_COLOR
if(part>4.5)vColor*=instanceColor;
#endif`)},n};function bp(n,t){t.hi||(yp=[6,5],Mp=.55);let e=gi(99),i=new ve,s=new Wn,r=new D(0,1,0),o=new D,a=new D(1,1,1),l=new Fn,c=(et,At,Lt,Ct=!0)=>{let j=new zi(et,At,Lt);return j.frustumCulled=!1,j.castShadow=Ct,j.receiveShadow=!0,j.count=0,n.add(j),j},h=[11680314,3100538,15260870,4482634,14263361,8014442,10132126,2633792,13073240,15722975].map(et=>new ee(et)),u=t.people,f=Ty(),d=[c(_p(1),f,u),c(_p(0),f,u)];d.forEach(et=>et.geometry.setAttribute("ph",new li(new Float32Array(u*2),2)));let g=[];for(let et=0;et<u*2;et++)g.push({k:et%2,i:et>>1,o:null,t:0,d:1,s:1,ph:e()*6,off:0,dx:0,c:h[e()*h.length|0],x:1e9,z:1e9});let _=Ke([Qo(.33,.022,-.52,1842208,t.hi?6:4,t.hi?24:12),Qo(.33,.022,.54,1842208,t.hi?6:4,t.hi?24:12),Ie(.035,.04,.62,0,.62,.1,12104358),(()=>{let et=new Fe(.018,.018,.62,6);return et.rotateX(.5),et.translate(0,.58,-.18),vn(et,12104358)})(),Ie(.5,.03,.03,0,1.02,.4,3355450),Ie(.12,.06,.25,0,.92,-.28,3811874),...[-1,1].flatMap(et=>[(()=>{let At=new Fe(.075,.055,.46,7);return At.rotateX(-1.15),At.translate(et*.1,.86,-.08),vn(At,3752026)})(),(()=>{let At=new Fe(.05,.04,.46,7);return At.rotateX(.18),At.translate(et*.1,.54,.08),vn(At,3752026)})(),(()=>{let At=new Fe(.045,.035,.56,6);return At.rotateX(-1),At.translate(et*.2,1.2,.16),vn(At,16777215)})()]),(()=>{let et=new Fe(.18,.14,.56,10);return et.rotateX(.28),et.translate(0,1.2,-.17),vn(et,16777215)})(),Bn(.105,0,1.62,-.05,14198149,[.9,1.12,1]),Bn(.12,0,1.67,-.07,3810844)].map(et=>et)),m=new Ve({vertexColors:!0});De(m,{see:!0,key:"cyc"});let p=m.onBeforeCompile;m.onBeforeCompile=et=>{p(et),et.vertexShader=et.vertexShader.replace("#include <color_vertex>",`vColor=color;
#ifdef USE_INSTANCING_COLOR
if(color.r>.98&&color.g>.98)vColor=instanceColor;
#endif`)};let b=t.cyclists,M=c(_,m,b),y=[];for(let et=0;et<b;et++)y.push({o:null,dx:0,t:0,d:1,s:4+e()*2,x:1e9,z:1e9,c:h[e()*h.length|0]});let A=et=>{let At=new ge;return At.setAttribute("position",new qt([0,.12,.07,et*.26,.13,-.02,0,.12,-.08],3)),At.setAttribute("normal",new qt([0,1,0,0,1,0,0,1,0],3)),je(vn(At,9080992),et<0?1:2)},E=Ke([je(Bn(.07,0,.11,0,8225940,[.85,.8,1.5]),0),je(Bn(.034,0,.2,.09,5204586),0),je(Ie(.05,.012,.1,0,.11,-.13,6054514),0),A(-1),A(1)]),R=new Ve({vertexColors:!0,side:we});De(R,{key:"pig",vpars:"attribute float part;attribute float fl;",v:"if(part>.5){float a=fl>0.?sin(fl)*1.1:-1.35;float r=abs(position.x);transformed.y+=sin(a)*r;transformed.x*=cos(a);}"});let I=t.hi?140:56,v=c(E,R,I),x=new Float32Array(I);v.geometry.setAttribute("fl",new li(x,1));let L=[];for(let et=0;et<I;et++)L.push({x:1e9,y:0,z:0,fly:0,vx:0,vz:0,a:e()*6,g:et/14|0});let F=[];for(let et=0;et<I/14;et++)F.push({x:1e9,z:1e9});let U=(()=>{let et=[],At=new ki([[-3.6,-24],[3.6,-24],[3.6,16],[1.8,24],[0,27],[-1.8,24],[-3.6,16]].map(st=>new xt(...st))),Lt=new No(At,{depth:1.7,bevelEnabled:!1});Lt.rotateX(-Math.PI/2),Lt.scale(1,1,-1),Lt.index;let Ct=(Lt.toNonIndexed,Lt),j=Ct.attributes.position;for(let st=0;st<j.count;st+=3)for(let k of["x","y","z"]){let tt=j["get"+k.toUpperCase()](st+1);j["set"+k.toUpperCase()](st+1,j["get"+k.toUpperCase()](st+2)),j["set"+k.toUpperCase()](st+2,tt)}Ct.computeVertexNormals(),et.push(vn(Ct,15854560)),et.push(Ie(6.4,.18,34,0,4.2,-4,16052198),Ie(5.6,2.1,5,0,2.8,15,16052198));for(let st=0;st<9;st++)for(let k of[-1,1])et.push(Ie(.12,2.5,.12,k*3,2.95,-20+st*4,14209734));for(let st=0;st<14;st++)et.push(Ie(5,.5,.5,0,2,-19+st*2.3,12076335));return Ke(et)})(),N=De(new Ve({vertexColors:!0}),{key:"boat",vpars:"varying float vBy;",v:"vBy=position.y;",pars:"varying float vBy;",end:"outgoingLight+=diffuseColor.rgb*vec3(1.,.68,.35)*1.1*smoothstep(.15,.7,uNight)*smoothstep(1.6,2.2,vBy);"}),B=[[48.8492,2.2835],[48.853,2.2868],[48.8562,2.2895],[48.8592,2.2925],[48.8622,2.2966],[48.8636,2.302],[48.8637,2.308],[48.8637,2.3136],[48.8628,2.319],[48.861,2.325],[48.8595,2.33],[48.8584,2.3345],[48.858,2.3385]].map(et=>jt.pj(...et)),O=new as(B.map(et=>new D(et[0],27.2,et[1]))),J=O.getLength(),W=[.12,.38,.62,.86].map((et,At)=>{let Lt=new Kt(U,N);return Lt.castShadow=!0,n.add(Lt),{m:Lt,t:et*2,s:3.4+At*.35}}),ot=(et,At,Lt,Ct,j)=>{let st=e()*6.283,k=Ct+e()*(j-Ct);return gu(et,At+Math.cos(st)*k,Lt+Math.sin(st)*k,e)},at=!0,bt={again(){at=!0;for(let et of g)et.o=null,et.x=1e9;for(let et of y)et.o=null;for(let et of F)et.x=1e9},clear(et,At,Lt){for(let Ct of g)Math.hypot(Ct.x-et,Ct.z-At)<Lt&&(Ct.o=null,Ct.x=1e9,i.makeScale(0,0,0),d[Ct.k].setMatrixAt(Ct.i,i),d[Ct.k].instanceMatrix.needsUpdate=!0);for(let[Ct,j]of y.entries())Math.hypot(j.x-et,j.z-At)<Lt&&(j.o=null,j.x=1e9,i.makeScale(0,0,0),M.setMatrixAt(Ct,i),M.instanceMatrix.needsUpdate=!0)},onPigeons:null,near:[],update(et,At){let{x:Lt,z:Ct}=At;bt.near.length=0;let j=95;for(let k of g){if(!k.o||Math.hypot(k.x-Lt,k.z-Ct)>j+25){let q=null;for(let Z=0;Z<3&&!q;Z++)q=ot(1,Lt,Ct,at?14:55,j);if(k.o=q,!q){k.x=1e9;continue}k.t=e()*q.L,k.d=e()<.5?1:-1,k.s=1.05+e()*.5,k.off=(e()-.5)*2*q.w+k.d*.3,k.dx=0}k.t+=k.d*k.s*et,(k.t>k.o.L||k.t<0)&&(k.d=-k.d,k.t=Math.min(k.o.L,Math.max(0,k.t)));let tt=Hr(k.o,k.t),St=tt[0]-tt[3]*(k.off+k.dx),Nt=tt[1]+tt[2]*(k.off+k.dx),ct=Math.hypot(St-Lt,Nt-Ct);if(ct<8&&At.speed>.6){let q=Math.sin(At.h),Z=Math.cos(At.h),K=(St-Lt)*q+(Nt-Ct)*Z,X=(St-Lt)*Z-(Nt-Ct)*q;if(K>-7.5&&Math.abs(X)<(K<0?1.5:1.7)){let lt=Math.sign(X||1),ht=lt*(Z*-tt[3]-q*tt[2]);Math.abs(ht)>.3?k.dx+=Math.sign(ht)*et*(ct<4?4.2:2.4):k.t+=Math.sign(lt*(Z*tt[2]-q*tt[3]))*et*(ct<4?3.6:2)}}else if(ct<2.4&&At.speed<=.6){let q=(Lt-St)*-tt[3]+(Ct-Nt)*tt[2];k.dx-=Math.sign(q||1)*et*3.2}else k.dx*=1-et*.4;k.x=St,k.z=Nt,ct<3&&bt.near.push(k),k.ph+=et*k.s*4.4,s.setFromAxisAngle(r,Math.atan2(tt[2]*k.d,tt[3]*k.d));let C=.93+k.i%7*.022;i.compose(o.set(St,jt.H(St,Nt),Nt),s,a.set(C,C,C)),a.set(1,1,1),d[k.k].setMatrixAt(k.i,i),d[k.k].setColorAt(k.i,k.c),d[k.k].geometry.attributes.ph.setXY(k.i,k.ph,.62)}for(let k of d)k.count=u,k.instanceMatrix.needsUpdate=!0,k.instanceColor.needsUpdate=!0,k.geometry.attributes.ph.needsUpdate=!0;for(let[k,tt]of y.entries()){if(!tt.o||Math.hypot(tt.x-Lt,tt.z-Ct)>210||tt.t<0||tt.t>tt.o.L){let C=ot(2,Lt,Ct,at?15:90,185);if(tt.o=C,!C){tt.x=1e9,i.makeScale(0,0,0),M.setMatrixAt(k,i),M.setColorAt(k,tt.c);continue}tt.d=C.one||e()<.5?1:-1,tt.t=tt.d>0?0:C.L;{let X=e()*C.L,lt=Hr(C,X);(at||Math.hypot(lt[0]-Lt,lt[1]-Ct)>80)&&(tt.t=X)}let q=Hr(C,Math.min(C.L,Math.max(0,tt.t))),Z=0,K=!1;for(let X of y)X!==tt&&X.o&&(X.o===C&&Z++,Math.hypot(X.x-q[0],X.z-q[1])<16&&(K=!0));if(Z>2||K){tt.o=null,tt.x=1e9,i.makeScale(0,0,0),M.setMatrixAt(k,i),M.setColorAt(k,tt.c);continue}}let St=1;for(let C=0;C<k;C++){let q=y[C];if(Math.hypot(q.x-tt.x,q.z-tt.z)<3.4){St=.35;break}}{let C=Math.sin(At.h),q=Math.cos(At.h),Z=tt.x-Lt,K=tt.z-Ct,X=Z*C+K*q,lt=Z*q-K*C,ht=0;if(X>-8&&X<18&&Math.abs(lt)<2.1){let vt=Hr(tt.o,Math.min(tt.o.L,Math.max(0,tt.t))),Gt=q*-vt[3]-C*vt[2],Wt=Math.abs(lt)<.25?tt.sd||(tt.sd=Gt*tt.d>0?1:-1):Math.sign(lt);ht=Math.sign(Gt)*Wt,X<0&&X>-6&&C*vt[2]*tt.d+q*vt[3]*tt.d>.3&&(St=Math.min(St,Math.max(.15,At.speed/tt.s*.8))),Math.abs(Gt)<.3&&(ht=0)}else tt.sd=0;ht?tt.dx=Math.max(-3,Math.min(3,tt.dx+ht*et*2.6)):Math.hypot(Z,K)>12&&(tt.dx*=1-Math.min(1,et*.8))}tt.t+=tt.d*tt.s*et*St;let Nt=Hr(tt.o,Math.min(tt.o.L,Math.max(0,tt.t))),ct=tt.o.w*tt.d+tt.dx;tt.x=Nt[0]-Nt[3]*ct,tt.z=Nt[1]+Nt[2]*ct,s.setFromAxisAngle(r,Math.atan2(Nt[2]*tt.d,Nt[3]*tt.d)),i.compose(o.set(tt.x,jt.H(tt.x,tt.z),tt.z),s,a),M.setMatrixAt(k,i),M.setColorAt(k,tt.c)}M.count=b,M.instanceMatrix.needsUpdate=!0,M.instanceColor.needsUpdate=!0,F.forEach((k,tt)=>{if(Math.hypot(k.x-Lt,k.z-Ct)>170){let St=e()*6.283,Nt=at?12+e()*60:60+e()*90,ct=Lt+Math.cos(St)*Nt,C=Ct+Math.sin(St)*Nt;if(!gu(1,ct,C,e))return;k.x=ct,k.z=C;for(let q of L)q.g===tt&&(q.x=ct+(e()-.5)*7,q.z=C+(e()-.5)*7,q.y=0,q.fly=0,q.a=e()*6)}});let st=0;L.forEach((k,tt)=>{let St=k.x-Lt,Nt=k.z-Ct,ct=Math.hypot(St,Nt);if(!k.fly&&ct<(At.bell?14:5.5)&&At.speed>.8){k.fly=.01,st++;let Z=Math.atan2(St,Nt)+(e()-.5)*1.2,K=5+e()*3.5;k.vx=Math.sin(Z)*K,k.vz=Math.cos(Z)*K,k.a=Z}k.fly?(k.fly+=et,k.x+=k.vx*et,k.z+=k.vz*et,k.y+=et*(3.6-k.fly*.25),k.fly>9&&(k.x=1e9)):e()<et*.5&&(k.a+=(e()-.5)*2);let C=k.fly?-.25:Math.max(0,Math.sin(ie.uTime.value*3+tt*2.1))*.35;l.set(C,k.a,0,"YXZ"),s.setFromEuler(l);let q=k.x>1e8?-500:jt.H(k.x,k.z)+k.y;i.compose(o.set(k.x>1e8?0:k.x,q,k.x>1e8?0:k.z),s,a),v.setMatrixAt(tt,i),x[tt]=k.fly?k.fly*34+tt:0}),v.count=I,v.instanceMatrix.needsUpdate=!0,v.geometry.attributes.fl.needsUpdate=!0,st>2&&bt.onPigeons&&bt.onPigeons();for(let k of W){k.t+=k.s*et/J;let tt=k.t%2,St=tt<1?tt:2-tt,Nt=tt<1?1:-1,ct=O.getPointAt(Math.min(.9999,St)),C=O.getTangentAt(Math.min(.9999,St)).multiplyScalar(Nt);k.m.position.set(ct.x-C.z*11,27.2-.5+Math.sin(ie.uTime.value*.7+k.s)*.05,ct.z+C.x*11),k.m.rotation.y=Math.atan2(C.x,C.z)}at=!1}};return bt}function Sp(n,t){let e,i,s,r,o=!1,a,l,c,h,u,f,d,g,_=null,m=[],p=0,b={music:.75,fx:.8},M=0,y=null,A=gi(77),E=new Audio;E.preload="none",E.setAttribute("playsinline",""),E.onended=()=>R((p+1)%n.length);function R(U){p=U;let N=n[U];E.src=N.url,E.play().catch(()=>{}),y&&y(N)}let I={},v=(U,N)=>I[U+"_"+N]||(I[U+"_"+N]=(()=>{let B=new Float32Array(32e3*U),O=0;for(let J=0;J<B.length;J++){let W=Math.random()*2-1;B[J]=N?O=O*.985+W*.05:W}return B})()),x=(U,N)=>{let B=v(U,N),O=e.createBuffer(1,B.length,32e3);return O.getChannelData(0).set(B),O},L=(U,N,B,O,J)=>{let W=e.createBufferSource();W.buffer=U,W.loop=!0;let ot=e.createBiquadFilter();ot.type=N,ot.frequency.value=B,ot.Q.value=O;let at=e.createGain();return at.gain.value=J,W.connect(ot).connect(at).connect(r),W.start(),[at,ot]},F={prep(){[[3,0],[4,1],[1,0]].forEach((U,N)=>setTimeout(()=>v(...U),200+N*160))},vol:b,tracks:n,get track(){return p},onTrack(U){y=U},start(){if(o){e.resume(),E.paused&&E.play().catch(()=>{});return}o=!0;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}e=new(window.AudioContext||window.webkitAudioContext),i=e.createGain();let U=e.createDynamicsCompressor();if(i.connect(U).connect(e.destination),s=e.createGain(),r=e.createGain(),s.gain.value=b.music,r.gain.value=b.fx,s.connect(i),r.connect(i),F.an=e.createAnalyser(),F.an.fftSize=2048,U.connect(F.an),t)E.volume=b.music;else try{e.createMediaElementSource(E).connect(s)}catch{}let N=x(3,0),B=x(4,1);[l,c]=L(N,"bandpass",400,.6,0),[h,u]=L(N,"lowpass",500,.3,0),[f]=L(B,"lowpass",90,1,0),[d]=L(B,"lowpass",260,.4,.1),R(0)},setVol(U,N){b[U]=N,t&&U==="music"&&(E.volume=N),e&&(U==="music"?s:r).gain.setTargetAtTime(N,e.currentTime,.05)},next(){o&&R((p+1)%n.length)},pause(U){if(o)if(U)E.pause(),e.suspend();else{let N=()=>{e.resume(),E.play().catch(()=>{})};e.state==="interrupted"?e.suspend().then(N,N):N()}},wake(){o&&e.state!=="running"&&e.resume().catch(()=>{})},tone(U,N,B,O,J="sine",W=0){if(!e)return;let ot=e.createOscillator(),at=e.createGain();ot.type=J,ot.frequency.setValueAtTime(U,N),W&&ot.frequency.exponentialRampToValueAtTime(U*W,N+B),at.gain.setValueAtTime(0,N),at.gain.linearRampToValueAtTime(O,N+.004),at.gain.exponentialRampToValueAtTime(1e-4,N+B),ot.connect(at).connect(r),ot.start(N),ot.stop(N+B+.05)},bell(){if(!e)return;let U=e.currentTime;for(let N of[0,.13])for(let[B,O,J]of[[2093,.1,1.1],[4210,.05,.7],[5630,.03,.5],[2110,.05,1.2]])F.tone(B,U+N,J,O)},chime(){if(!e)return;let U=e.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((N,B)=>{F.tone(N,U+B*.085,1.8,.1,"sine"),F.tone(N*2,U+B*.085,1,.03,"sine")})},toll(){if(!e)return;let U=e.currentTime;for(let N=0;N<4;N++)for(let[B,O,J]of[[1,.14,5],[.5,.1,6],[1.19,.08,4],[1.5,.05,3],[2,.07,3],[2.74,.03,2]])F.tone(185*B,U+N*2.3,J,O*.8)},flap(){if(!e)return;let U=e.currentTime;for(let N=0;N<16;N++){let B=e.createBufferSource();B.buffer=a||(a=x(1,0));let O=e.createBiquadFilter();O.type="bandpass",O.frequency.value=700+A()*900;let J=e.createGain(),W=U+N*.055+A()*.03;J.gain.setValueAtTime(0,W),J.gain.linearRampToValueAtTime(.22*(1-N/18),W+.01),J.gain.exponentialRampToValueAtTime(1e-4,W+.06),B.connect(O).connect(J).connect(r),B.start(W,A()*.8),B.stop(W+.08)}},thud(U){e&&F.tone(95,e.currentTime,.18,Math.min(.4,.08*U),"sine",.5)},update(U,N){if(!e||e.state!=="running")return;let B=e.currentTime,O=Math.min(1.4,N.speed/10);if(l.gain.setTargetAtTime(O*O*.12,B,.15),c.frequency.setTargetAtTime(300+O*650,B,.2),h.gain.setTargetAtTime(O*(N.cob?.035:.05),B,.08),u.frequency.setTargetAtTime(300+O*600,B,.1),f.gain.setTargetAtTime(N.cob?Math.min(1,O*1.4)*.8:0,B,.06),N.speed>1&&N.pedal<.1&&B>M&&(M=B+Math.max(.028,.34/N.speed),F.tone(3100+A()*500,B,.012,.018,"square")),A()<U*.22&&N.night<.8){let J=3800+A()*1600,W=3+A()*5|0;for(let ot=0;ot<W;ot++)F.tone(J+A()*500,B+ot*(.05+A()*.02),.05,.01,"sine",.75)}}};return F}var Ay="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";function Ep(n,t){let e=n.extensions.has("EXT_color_buffer_float")||n.extensions.has("EXT_color_buffer_half_float"),i=new Ns(-1,1,1,-1,0,1),s=new Rs,r=new Kt(new Cn(2,2));r.frustumCulled=!1,s.add(r);let o=e?us:Yn,a=(E,R)=>new ti(4,4,{type:o,depthBuffer:!!E,samples:R||0,minFilter:pn,magFilter:pn}),l=a(!0,t.msaa),c=t.hi?6:5,h=[],u=[];for(let E=0;E<c;E++)h.push(a()),u.push(a());let f=[a(),a()],d=(E,R)=>new He({vertexShader:Ay,fragmentShader:"varying vec2 v;"+E,uniforms:R,depthTest:!1,depthWrite:!1}),g=d("uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.)*px;vec3 s=texture2D(t,v+o).rgb;s=(s.r>=0.&&s.g>=0.&&s.b>=0.)?min(s,vec3(24.)):vec3(0.);if(first>.5){float l=max(s.r,max(s.g,s.b));s*=smoothstep(.95,1.9,l);s/=1.+l*.12;}c+=s;}gl_FragColor=vec4(c*.25,1.);}",{t:{value:null},px:{value:new xt},first:{value:0}}),_=d("uniform sampler2D t,b;uniform vec2 px;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=(texture2D(t,v+vec2(px.x,0.)).rgb+texture2D(t,v-vec2(px.x,0.)).rgb+texture2D(t,v+vec2(0.,px.y)).rgb+texture2D(t,v-vec2(0.,px.y)).rgb)*2.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c/16.*.82+texture2D(b,v).rgb,1.);}",{t:{value:null},b:{value:null},px:{value:new xt}}),m=d("uniform sampler2D t;uniform vec2 s;uniform float len;void main(){vec2 d=(s-v)*len/12.;vec2 p=v;vec3 c=vec3(0.);float w=1.,a=0.;for(int i=0;i<12;i++){c+=texture2D(t,p).rgb*w;a+=w;w*=.93;p+=d;}gl_FragColor=vec4(c/a,1.);}",{t:{value:null},s:{value:new xt},len:{value:.4}}),p=d(`uniform sampler2D t,b,g;uniform float expo,ray,asp,night,fade;
 vec3 aces(vec3 x){const mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777);const mat3 O=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=A*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(O*x,0.,1.);}
 void main(){vec3 c=texture2D(t,v).rgb;c+=texture2D(b,v).rgb*.11;c+=texture2D(g,v).rgb*ray;c*=expo*.92;c=aces(c);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.20);c=mix(c,c*c*(3.-2.*c),.32);c*=mix(vec3(1.),vec3(1.06,1.,.93),smoothstep(.2,.7,l));c=mix(c,c*vec3(.98,.97,1.05)+vec3(.012,.008,.016),(1.-smoothstep(0.,.5,l))*.55);vec2 q=(v-.5)*vec2(min(asp,1.8)/1.6,1.);c*=1.-dot(q,q)*.55;
 c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)/255.*1.6;gl_FragColor=vec4(c*fade,1.);}`,{t:{value:null},b:{value:null},g:{value:null},expo:{value:1},ray:{value:0},asp:{value:1},night:{value:0},fade:{value:1}}),b=[];s.onAfterRender=()=>{for(let E=1;E<b.length;E++){let[R,I,v]=b[E];for(let x in v)R.uniforms[x].value=v[x];R.uniformsNeedUpdate=!0,r.material=R,n.setRenderTarget(I),n.clear(!0,!1,!1),n.renderBufferDirect(i,s,r.geometry,R,r,null)}};let M=(E,R)=>{let I={};for(let v in E.uniforms){let x=E.uniforms[v].value;I[v]=x&&x.isVector2?x.clone():x}b.push([E,R,I])},y=()=>{let[E,R,I]=b[0];for(let v in I)E.uniforms[v].value=I[v];r.material=E,n.setRenderTarget(R),n.render(s,i),b.length=0,n.setRenderTarget(null)},A=new D;return{fin:p,setSamples(E){if(l.samples!==E){let R=l.width,I=l.height;l.dispose(),l=a(!0,E),l.setSize(R,I)}},size(E,R){l.setSize(E,R);let I=E,v=R;for(let x=0;x<c;x++)I=Math.max(2,I>>1),v=Math.max(2,v>>1),h[x].setSize(I,v),u[x].setSize(I,v);for(let x of f)x.setSize(E>>2,R>>2);p.uniforms.asp.value=E/R},render(E,R,I){n.setRenderTarget(l),n.render(E,R);let v=l;for(let N=0;N<c;N++)g.uniforms.t.value=v.texture,g.uniforms.px.value.set(.5/v.width*1,.5/v.height),g.uniforms.first.value=N?0:1,M(g,h[N]),v=h[N];let x=h[c-1];for(let N=c-2;N>=0;N--)_.uniforms.t.value=x.texture,_.uniforms.b.value=h[N].texture,_.uniforms.px.value.set(1/x.width,1/x.height),M(_,u[N]),x=u[N];A.copy(ie.uSun.value).multiplyScalar(1e3).add(R.position).project(R);let L=R.getWorldDirection(new D).dot(ie.uSun.value),F=L>.15&&ie.uSun.value.y>-.04,U=0;F&&(U=.42*Math.min(1,(L-.15)*2.2)*(1-Math.min(1,ie.uNight.value*1.1)*.6),m.uniforms.s.value.set(A.x*.5+.5,A.y*.5+.5),m.uniforms.t.value=h[1].texture,m.uniforms.len.value=.75,M(m,f[0]),m.uniforms.t.value=f[0].texture,m.uniforms.len.value=.09,M(m,f[1])),p.uniforms.t.value=l.texture,p.uniforms.b.value=x.texture,p.uniforms.g.value=f[1].texture,p.uniforms.ray.value=U,p.uniforms.expo.value=I,M(p,null),y()}}}var Ry=["#5a1f22","#1f3b31","#6e3d1c","#2c3f63","#23402f","#3e5b46","#7a5a22","#20573c","#2a2730","#e6dfd0","#4c1a2c","#3f261c","#2f3b3a","#2a2a2e","#1d2c4a","#7f6a55","#35542f","#7c1d22","#6a2620","#4a3550"];var wp=n=>{let t=Ry[n%20];return[1,3,5].map(e=>parseInt(t.substr(e,2),16))};var _n=[{id:"nd",n:"Notre-Dame",at:[48.85335,2.34812],look:[48.853,2.3496,32],r:9,el:6.6,f:"Fire took its roof and spire in April 2019. The doors opened again in December 2024."},{id:"louvre",n:"The Louvre",at:[48.86128,2.3349],look:[48.86101,2.33584,9],r:22,el:5.8,f:"I. M. Pei\u2019s glass pyramid opened in 1989, in front of a palace that began as a fortress eight centuries ago."},{id:"opera",n:"Op\xE9ra Garnier",at:[48.87085,2.33215],look:[48.8716,2.3317,20],r:22,el:5,f:"Opened in 1875. Look up inside and there is a ceiling painted by Marc Chagall."},{id:"concorde",n:"Place de la Concorde",at:[48.86568,2.3218],look:[48.86547,2.32113,12],r:22,el:4.1,f:"The obelisk stood in Luxor for some three thousand years before it was raised here in 1836."},{id:"alex",n:"Pont Alexandre III",at:[48.86375,2.31349],look:[48.8629,2.31327,12],shot:[48.86358,2.31412,1.2,48.86417,2.3133,5.5,50,48.86368,2.3136,9],r:13,el:2.9,f:"Built for the World\u2019s Fair of 1900, and kept low so that it would not hide the view."},{id:"arc",via:[[48.86765,2.3137],[48.86935,2.3078],[48.8716,2.3015]],n:"Arc de Triomphe",at:[48.87317,2.2969],look:[48.87379,2.29504,28],r:24,el:.9,f:"Around 10 May and 1 August the sun sets right behind the arch, seen from the Champs-\xC9lys\xE9es."},{id:"troca",n:"Trocad\xE9ro",at:[48.86235,2.2883],look:[48.85826,2.2945,130],r:26,el:-2.2,f:"The terrace between the wings of the Palais de Chaillot was laid out for the World\u2019s Fair of 1937."},{id:"eiffel",n:"The Eiffel Tower",at:[48.8596,2.2927],look:[48.85826,2.2945,120],r:30,el:-5,f:"After dark it sparkles for five minutes on the hour, with twenty thousand lamps."}],_u=[{id:"neuf",n:"Pont Neuf",at:[48.8579,2.34185],look:[48.858,2.3419,3],shot:[48.85812,2.3414,4,48.858,2.34205,1,44,48.858,2.3419,1],r:22,f:"It is called the New Bridge, and it is the oldest one still standing in Paris: 1607."},{id:"arts",n:"Pont des Arts",at:[48.85835,2.3375],look:[48.8572,2.3371,14],shot:[48.85812,2.33785,3.4,48.85838,2.33735,1.4,42,48.85832,2.33755,3],r:16,f:"The first iron bridge in Paris stood here in 1804."},{id:"orsay",n:"Mus\xE9e d\u2019Orsay",at:[48.8605,2.326],look:[48.86,2.3264,14],r:45,f:"A railway station from 1900, now full of Monets and Van Goghs."},{id:"vendome",n:"Place Vend\xF4me",at:[48.86725,2.32935],look:[48.86749,2.32945,25],r:45,f:"Napoleon had the column covered in bronze, partly from cannons taken at Austerlitz."},{id:"madeleine",n:"La Madeleine",at:[48.869,2.3239],look:[48.87,2.3245,14],r:42,f:"A church that looks like a temple, with fifty-two columns around it."},{id:"invalides",n:"Les Invalides",at:[48.8539,2.31255],look:[48.8551,2.3126,45],r:70,f:"Napoleon lies under this dome. It took about twelve kilos of gold to cover it again in 1989."},{id:"gp",n:"Grand Palais",at:[48.8662,2.314],look:[48.8661,2.3125,18],r:42,f:"One of the largest glass roofs in Europe, raised for the World\u2019s Fair of 1900."},{id:"hdv",n:"H\xF4tel de Ville",at:[48.85655,2.3515],look:[48.8565,2.3525,14],r:42,f:"The city hall burned down in 1871 and was built up again in the same style."}],Zn=[..._n,..._u];var Tp=[48.85833,2.33752],Ap={nd:84,louvre:23,opera:52,concorde:27,arc:52,troca:330,eiffel:332,orsay:37,vendome:47,madeleine:35,invalides:107,gp:46,hdv:52},Vr={nd:[48.85347,2.34735],orsay:[48.86185,2.32465],eiffel:[48.86035,2.29125],invalides:[48.85325,2.31252],hdv:[48.85665,2.35095],gp:[48.86625,2.31455],madeleine:[48.86885,2.32375],opera:[48.87045,2.33235]};var wt=n=>document.querySelector(n),Me=(n,t,e)=>Math.min(e,Math.max(t,n)),Zs=(n,t,e)=>n+(t-n)*e,$s=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ge=window.__P,Xt=Ge.Q,Be=Xt.touch,Vu=Ge.w,re={cards:{},stage:0,light:"ride",music:.75,fx:.8};Object.assign(re,Ge.save);var Cy="paris-ride-web",$r=()=>{try{localStorage.setItem(Cy,JSON.stringify(re))}catch{}},Zi=wt("#c"),Nn=new mc({canvas:Zi,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1});Nn.debug.checkShaderErrors=!1;Nn.shadowMap.enabled=!0;Nn.shadowMap.type=Vo;Nn.toneMapping=fi;Nn.outputColorSpace=Bi;Nn.info.autoReset=!1;var YS=Nn.getContext(),yu=Math.min(Xt.aniso,Nn.capabilities.getMaxAnisotropy());Zi.addEventListener("webglcontextlost",n=>{n.preventDefault(),Yc();try{sessionStorage.setItem("paris-weak",1+(+sessionStorage.getItem("paris-weak")||0))}catch{}setTimeout(()=>location.reload(),400)});var Pe=new Rs;Pe.fog=new Mo(16777215,1,2);var Yt=new cn(60,1,.25,Xt.hi?9e3:7e3),Ae=new Ho(16777215,3),qc=new zo(16777215,16777215,1),Iu=new ko(16761994,0,26,1.3);Pe.add(Ae,Ae.target,qc,Iu);Ae.castShadow=!0;Ae.shadow.mapSize.set(Xt.shadow,Xt.shadow);var Gr=Xt.SR;Object.assign(Ae.shadow.camera,{left:-Gr,right:Gr,top:Gr,bottom:-Gr,near:10,far:1700});Ae.shadow.bias=-6e-4;Ae.shadow.normalBias=Xt.hi?.25:.35;Ae.shadow.autoUpdate=!1;var xs={expo:1},Jn=9.5,vs=Ep(Nn,Xt),ms=1,Uc=1,na=1,tr=1;function Js(){let n=wt("#stage").getBoundingClientRect();Uc=Math.max(2,n.width),na=Math.max(2,n.height),tr=Uc/na;let t=Math.min(devicePixelRatio||1,Xt.dpr)*ms;Nn.setPixelRatio(1),Nn.setSize(Math.max(2,Uc*t|0),Math.max(2,na*t|0),!1),vs.size(Zi.width,Zi.height),Yt.aspect=tr,Yt.updateProjectionMatrix(),Xt.hi&&(wt("#hud").style.zoom=Me(na/860,1,2.2))}var Rp=0,Xp=()=>{clearTimeout(Rp),Rp=setTimeout(Js,60)};addEventListener("resize",Xp);addEventListener("orientationchange",()=>setTimeout(Js,250));window.visualViewport?.addEventListener("resize",Xp);var Iy=n=>{let t=Math.atan(Math.tan(n*Math.PI/360)*Math.max(tr,.01)),e=.352;return t>=e?n:Math.min(80,Math.atan(Math.tan(e)/tr)*360/Math.PI)},ra=new Map,Fc=new Map;var Ys=null,Ks=[],qp=0,Pu=0,Yp=1,Zp=!1,$p,Jp,vi,Kp,rn,Bc=null,jp=0,Qp=n=>(n.matrixAutoUpdate=!1,n.updateMatrix(),n.matrixWorld.copy(n.matrix),n),qs=n=>(Pe.add(Qp(n)),jp+=n.bytes||0,n),Cp=n=>{n&&(Pe.remove(n),jp-=n.bytes||0,n.geometry.dispose())};function tm(n){let t=n.t;if(t==="base"){Kd(n.head),Jd(n.H),mu("base",n);for(let l of Zn){[l.x,l.z]=n.head.at[l.id];let c=jt.pj(l.look[0],l.look[1]);l.lx=c[0],l.lz=c[1],l.ly=jt.H(...c)+l.look[2]}jt.start=n.head.at.start;let[e,i,s,r]=jt.b;Ys=document.createElement("canvas");let o=Xt.map/768;Ys.width=Math.round((s-e)*o),Ys.height=Math.round((r-i)*o);let a=Ys.getContext("2d");Dy()}else if(t==="tex")ip(n,yu);else if(t==="tile")mu(n.k,n),Lu=!0;else if(t==="chunk"){let e=Ip(n),i=e.F||e.N;e.N=n.m.map((s,r)=>{if(!s)return null;let o=Ws(s,r===2?xu:Gs);return o.castShadow=r===0,o.receiveShadow=r<2,qs(o)}),i||Pp(e.N)}else if(t==="far"){let e=Ip(n);n.g&&(e.F=qs(Ws(n.g,Gs)),e.F.receiveShadow=!0,e.N||Pp([e.F]))}else if(t==="drop"){let e=ra.get(n.k);e&&(n.v&1&&e.N&&(e.N.forEach(Cp),e.N=null),n.v&2&&(Cp(e.F),e.F=null))}else if(t==="ground"){let e=vu(n,n.n==="c"?0:n.n==="n"?.5:n.n==="m"?1:2,n.n!=="f",yu);if(e.position.y=n.n==="c"?0:n.n==="n"?-.03:n.n==="m"?-.12:-.35,e.n=n.n,Pe.add(Qp(e)),Fc.set(n.k,e),n.n==="f"){let[i,s]=jt.b,r=Xt.map/768,o=Ys.getContext("2d");o.fillStyle="#6b86a0",o.fillRect((n.x-i)*r,(n.z-s)*r,Xt.map,Xt.map),o.drawImage(n.c,(n.x-i)*r,(n.z-s)*r),Ot==="map"&&mm()}}else if(t==="gdrop"){let e=Fc.get(n.k);e&&(Pe.remove(e),e.free(),Fc.delete(n.k))}else if(t==="land"){let e=qs(Ws(n.g,Gs));e.receiveShadow=!0,e.castShadow=n.n!=="far",n.n==="far"?e.frustumCulled=!1:/^(eif|arc|alex|concorde|vendome|nd)$/.test(n.n)||(e.visible=!1,em.push([e,n.x,n.z,n.n]))}else if(t==="bank"){let e=qs(Ws(n.g,Gs));e.castShadow=e.receiveShadow=!0}else if(t==="pond")n.w&&qs(Ws(n.w,Uu)),n.r&&(qs(Ws(n.r,Gs)).receiveShadow=!0);else if(t==="eiffel")Bc=dp(Pe,n.g,Xt);else if(t==="nd")pp(Pe,n.c,yu);else if(t==="settled")qp=n.id;else if(t==="progress")Pu=n.left;else if(t==="route"){let e=Du.get(n.id);Du.delete(n.id);let i=[];for(let s=0;s<n.p.length;s+=2)i.push([n.p[s],n.p[s+1]]);e&&e(i)}else t==="net"||t==="fail"?Ot==="load"&&(Ge.say("No connection. Tap to try again"),wt("#go").onclick=()=>location.reload()):t==="err"&&console.error(n.e)}var em=[],Lu=!1,Ip=n=>{let t=ra.get(n.k);return t||ra.set(n.k,t={x:n.x,z:n.z,N:null,F:null}),n.box&&(t.box=n.box),t},Wr=[];function Pp(n){if(Ot==="ride")for(let t of n)t&&(Wr.push([t,bn]),t.matrixWorld.elements[5]=t.matrix.elements[5]=4e-4)}var Nu=0,Lp=0;function nm(n){Ks.length&&(Nu=1);let t=performance.now();for(;Ks.length;){let e=Ks.shift();if(tm(e),performance.now()-t>n)break}}Vu.onmessage=n=>{let t=n.data;t.t==="route"||t.t==="settled"&&!Ks.length?tm(t):Ks.push(t)};Ks=Ge.q;Ge.q=null;var Du=new Map,Py=0,Ly=(n,t,e)=>new Promise(i=>{let s=++Py;Du.set(s,i),Vu.postMessage({t:"route",id:s,x:n,z:t,to:{x:e.x,z:e.z,r:e.r,via:e.via}})}),Np=1e9,Dp=1e9,Up="",kc=0,Ny=0,im=()=>{kc||(kc=1,Hc(!0))};function Hc(n){let t=null;fe&&Ri<260&&Vr[fe.id]&&(t=jt.pj(...Vr[fe.id]));let e=t?fe.id:"";if(!n&&Math.hypot(w.x-Np,w.z-Dp)<7&&e===Up)return;Np=w.x,Dp=w.z,Up=e;let i=Math.min(40,w.speed*4),s={t:"focus",cx:w.x+Math.sin(w.h)*7,cz:w.z+Math.cos(w.h)*7,x:w.x+Math.sin(w.h)*i,z:w.z+Math.cos(w.h)*i,all:kc!==0||Xt.hi&&Ot!=="load"&&Ot!=="title",reach:Ot!=="load"&&Ot!=="title"?1700:0};t&&(s.x2=t[0],s.z2=t[1],s.bias=30),n&&(s.id=++Yp),Vu.postMessage(s)}var sm=async n=>{let t=Yp,e=1;for(;qp<t||Ks.length;)e=Math.max(e,Pu),n&&n(1-Pu/e),await new Promise(i=>setTimeout(i,60)),(!Fu||window.__hold)&&nm(30)},Uu;function Dy(){Uu=rp(!Xt.hi),sp(!Xt.hi,Array.from({length:20},(n,t)=>wp(t))),Pe.add(op(Uu)),gp(Pe),mp(Pe),$p=hp(Pe,Xt),Jp=up(Pe,Xt),vi=bp(Pe,Xt),vi.onPigeons=()=>rn.flap(),Kp=fp(Pe,Xt)}var Ln=vp(Xt),w={x:0,z:0,y:0,h:0,v:0,steer:0,lean:0,pitch:0,pedal:0,sprint:!1,speed:0,bell:0,slopeV:0},Ot="load",me=[],sn=0,ia=1,Ri=0,bn=0,gs=Be,js=0,qi=0,Yi=0,oa=0,fe=null,Fp=0;async function Uy(){Js(),Pe.add(jd(!Xt.hi),Ln.root),By(),rn=Sp([["parisian","Parisian","Kevin MacLeod"],["gymnopedie-1","Satie, Gymnop\xE9die No. 1","Michael Laucke, guitar"],["gymnopedie-2","Satie, Gymnop\xE9die No. 2","Kevin MacLeod"],["gymnopedie-3","Satie, Gymnop\xE9die No. 3","Michael Laucke, guitar"]].map(([n,t,e])=>({title:t,by:e,url:"music/"+n+".mp3"})),Ge.local),rn.setVol("music",re.music),rn.setVol("fx",re.fx),rn.onTrack(n=>{let t=wt("#track");t.innerHTML="\u266A "+n.title+" <span>"+n.by+"</span>",t.classList.add("on"),clearTimeout(t._t),t._t=setTimeout(()=>t.classList.remove("on"),6e3)}),await sm(n=>{Ge.p=n*.9,Ge.go&&Ge.say("Getting the streets ready",Ge.p)}),Ge.go&&Ge.say("Getting the streets ready",.93),Xt.hi?([w.x,w.z]=jt.pj(...Tp),w.x-=2,w.z-=.9,w.h=2.72+Math.PI,Jn=5.2):rm(),w.y=jt.H(w.x,w.z),_c(Jn,Ae,qc,xs),er(!0),await Fy(),Xt.hi?Xr(0):(Mn=!1,Zc(.016)),Yr(.016),Ae.shadow.needsUpdate=!0,vs.render(Pe,Yt,xs.expo),Ge.ready=!0,Ge.say(""),Ot="title",rn.prep(),window.__ready=performance.now(),Xt.hi&&wt("#cover").classList.add("gone"),Zp=!Xt.hi,la=performance.now(),Fu||(Fu=!0,requestAnimationFrame(hm)),Ge.go&&ua(),setTimeout(()=>{try{sessionStorage.removeItem("paris-try")}catch{}},12e3)}var Fu=!1;async function Fy(){{let e=document.createElement("canvas");e.width=e.height=4;let i=qs(vu({n:"f",c:e,x:w.x,z:w.z,g:{P:new Float32Array(12),N:new Int8Array(16),I:new Uint16Array([0,1,2,1,3,2])}},2,!1,1));i.visible=!1}let n=[];ie.uNight.value=1;let t=e=>Pe.traverse(i=>{(i.isMesh||i.isPoints)&&e(i)});t(e=>{n.push([e,e.visible,e.frustumCulled,e.count]),e.visible=!0});try{await Promise.race([Nn.compileAsync(Pe,Yt),new Promise(e=>setTimeout(e,9e3))])}catch{}Xt.hi?Xr(0):(Mn=!1,Zc(.016)),Yr(0),Yu(),t(e=>{e.visible=!0,e.frustumCulled=!1,e.isInstancedMesh&&!e.count&&(e.count=0)}),Ae.shadow.needsUpdate=!0,vs.render(Pe,Yt,1);for(let[e,i,s]of n)e.visible=i,e.frustumCulled=s;_c(Jn,Ae,qc,xs),er(!0),await new Promise(e=>setTimeout(e,0))}function er(n){$p.update(w.x,w.z,n),Jp.update(w.x,w.z,n)}function rm(){let n=re.pos;if(fe=_n[re.stage]||null,n&&n.length>3)w.x=n[0],w.z=n[1],w.h=n[2],Jn=n[3],fe=Zn.find(t=>t.id===n[4])||fe;else{let t=re.stage?_n[re.stage-1]:null;[w.x,w.z]=t?[t.x,t.z]:jt.start,Jn=t?t.el:7.6,w.h=-1}w.v=0,w.steer=w.lean=0,w.y=jt.H(w.x,w.z)}var Oc=!1;async function ua(){if(Ot!=="title"||Oc)return;Oc=!0;try{rn.start()}catch(e){console.warn("no sound here",e)}rm();let n=!re.pos;Hc(!0),await fa(!0),n&&me.length>4&&(w.h=Math.atan2(me[4][0]-w.x,me[4][1]-w.z));let t=setTimeout(()=>Ge.say("Getting the streets ready",.95),150);await sm(),clearTimeout(t),Ge.say(""),vi.again(),er(!0),Mn=!1,Ot="ride",Oc=!1,Hc(!0),wt("#cover").classList.add("gone"),wt("#hud").classList.add("on"),document.body.classList.add("riding"),w.v=Be?3:0,am(0),fe&&!Be&&Ci((n?"First stop: ":"On the way to ")+fe.n)}async function fa(n){if(sn=0,!fe){me=[];return}let t=fe,e=await Ly(w.x,w.z,t);if(t!==fe)return;me=e,sn=0;let i=e.length*3;n!=="same"&&(Gu=Jn,ia=i),Ri=i,n==="same"&&(ia=Math.max(ia,i))}var Gu=9.5,$n;function By(){let n=new ki([[0,1.35],[1.25,.15],[1.25,-.65],[0,.55],[-1.25,-.65],[-1.25,.15]].map(e=>new xt(...e))),t=new Fo(n);t.rotateX(Math.PI/2),$n=new zi(t,new wi({color:16760929,transparent:!0,opacity:.8,blending:ui,depthWrite:!1,side:we,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-30,fog:!1}),16),$n.frustumCulled=!1,$n.renderOrder=4,$n.count=0,Pe.add($n)}var Bp=new ve,Op=new Wn,Oy=new D(0,1,0),zn=new D,zy=new D;function ky(){let n=0;if(fe&&Ot==="ride"){let t=bn*.55%1;for(let e=0;e<12;e++){let i=sn+1.6+(e+t)*1.7,s=Math.floor(i);if(s+2>=me.length)break;let r=me[s],o=me[s+1],a=i-s,l=r[0]+(o[0]-r[0])*a,c=r[1]+(o[1]-r[1])*a;Op.setFromAxisAngle(Oy,Math.atan2(me[s+2][0]-r[0],me[s+2][1]-r[1]));let h=e+t,u=Math.min(1,h*.6)*(1-Math.max(0,h-7)/5)*.62;Bp.compose(zn.set(l,jt.H(l,c)+.06,c),Op,zy.set(u,u,u)),$n.setMatrixAt(n++,Bp)}}$n.count=n,$n.visible=n>0,$n.instanceMatrix.needsUpdate=!0}var yn={},Hy=()=>{for(let n of navigator.getGamepads?.()||[])if(n&&n.connected)return n;return null},zp={},te={id:null,x0:0,y0:0,x:0,y:0,t0:0,moved:0,st:0,br:0,up:0,off:9},xi=null,Vc=1;var om=()=>Me(Math.min(Uc,na)*.17,54,84),nr=wt("#stage"),ZS=wt("#bar");nr.addEventListener("pointerdown",n=>{if(!n.target.closest("button,a,input,#mini")){try{nr.setPointerCapture(n.pointerId)}catch{}if(Be&&n.pointerType!=="mouse"&&Ot==="ride"&&te.id===null){Object.assign(te,{id:n.pointerId,x0:n.clientX,y0:n.clientY,x:n.clientX,y:n.clientY,t0:performance.now(),moved:0,st:0,br:0,up:0}),da(!0);return}xi={id:n.pointerId,x:n.clientX,y:n.clientY}}});nr.addEventListener("pointermove",n=>{if(n.pointerId===te.id){te.x=n.clientX,te.y=n.clientY;let t=om(),e=te.x-te.x0,i=te.y-te.y0;te.moved=Math.max(te.moved,Math.hypot(e,i)),Math.abs(e)>t*1.15&&(te.x0=te.x-Math.sign(e)*t*1.15,e=te.x-te.x0);let s=Me(e/t,-1,1),r=Math.abs(s);te.st=r<.07?0:-Math.sign(s)*((r-.07)/.93)**1.3,te.br=Me((i-t*.75)/(t*.6),0,1),te.up=i<-t*.85?1:0,te.moved>24&&am(1),da(!0);return}if(xi&&xi.id===n.pointerId){let t=n.clientX-xi.x,e=n.clientY-xi.y;xi.x=n.clientX,xi.y=n.clientY,qi-=t*(Be?.008:.005),Yi=Me(Yi+e*.004,-.5,1.1),oa=2}});var Vy=n=>{n.pointerId===te.id&&(te.moved<9&&performance.now()-te.t0<260&&Wu(),te.id=null,te.st=te.br=te.up=0,te.off=0,da(!1)),xi&&xi.id===n.pointerId&&(xi=null)};for(let n of["pointerup","pointercancel","lostpointercapture"])nr.addEventListener(n,Vy);nr.addEventListener("touchstart",n=>{!n.target.closest("button,a,input,#mini")&&n.cancelable&&n.preventDefault()},{passive:!1});nr.addEventListener("touchmove",n=>{n.cancelable&&n.preventDefault()},{passive:!1});for(let n of["gesturestart","dblclick","contextmenu"])addEventListener(n,t=>{t.target.closest?.("img,a")||t.preventDefault()});nr.addEventListener("wheel",n=>{Vc=Me(Vc*(1+n.deltaY*8e-4),.55,3.2)},{passive:!0});function da(n){let t=wt("#thumb");if(t.classList.toggle("on",n),n){let e=om(),i=Me(te.x-te.x0,-e,e),s=Me(te.y-te.y0,-e,e);t.style.transform=`translate(${te.x0}px,${te.y0}px)`,t.firstElementChild.style.transform=`translate(-50%,-50%) rotate(${i/e*32}deg)`,t.lastElementChild.style.transform=`translate(-50%,-50%) translate(${i}px,${s*.6}px)`,t.classList.toggle("brake",te.br>.2)}}var Tc=-1;function am(n){let t=wt("#hint");if(n===0){if(re.taught&&Be)return;Tc=0,setTimeout(()=>t.classList.add("on"),700),setTimeout(()=>{Tc===0&&t.classList.remove("on")},Be?8500:12e3)}else n===1&&Tc===0&&(Tc=1,t.classList.remove("on"),setTimeout(()=>{Ot==="ride"&&(wt("#hint .w").textContent="Let go and it rides by itself",t.classList.add("on","two"),setTimeout(()=>t.classList.remove("on"),4200))},1800),re.taught=1,$r())}function Bu(){let n=0,t=0,e=0,i=!1,s=!1;(yn.KeyW||yn.ArrowUp||yn.KeyZ)&&(n=1),(yn.KeyS||yn.ArrowDown)&&(t=1),(yn.KeyA||yn.ArrowLeft||yn.KeyQ)&&(e+=1),(yn.KeyD||yn.ArrowRight)&&(e-=1),i=!!(yn.ShiftLeft||yn.ShiftRight),te.id!==null&&(s=!0,e=te.st,t=te.br,n=t>0?0:w.v<(te.up?12.5:7.6)?1:0,i=!!te.up);let r=Hy();if(r){let o=r.axes[0]||0;Math.abs(o)>.12&&(e=-o*Math.abs(o)**.4),n=Math.max(n,r.buttons[7]?.value||0,r.buttons[0]?.pressed?1:0),t=Math.max(t,r.buttons[6]?.value||0,r.buttons[1]?.pressed?1:0),i=i||r.buttons[5]?.pressed;let a=r.axes[2]||0,l=r.axes[3]||0;Math.abs(a)>.15&&(qi-=a*.045,oa=1.2),Math.abs(l)>.15&&(Yi=Me(Yi+l*.02,-.5,.7),oa=1.2);let c=(h,u)=>{let f=r.buttons[h]?.pressed;f&&!zp[h]&&u(),zp[h]=f};c(2,()=>Wu()),c(3,()=>Xu()),c(9,()=>Ot==="ride"?pa():Ot==="pause"?ma():0),c(0,()=>{Ot==="card"?$u():Ot==="title"&&ua()}),c(8,()=>Zr())}return{th:n,br:t,st:e,sp:i,hand:s}}function Wu(){rn.bell(),Ln.ring(),w.bell=.6;for(let n of vi.near)n.dx+=Math.sign(n.dx||1)*.8}function Xu(){js=(js+1)%4,Mn=!1,Ci(["Camera: behind","Camera: close","Camera: from the saddle","Camera: film"][js])}addEventListener("click",()=>{let n=document.activeElement;n&&n!==document.body&&n.blur()});addEventListener("keydown",n=>{if(n.code==="Enter"&&Ot!=="load"&&n.preventDefault(),n.repeat&&!/Arrow/.test(n.code))return;/Arrow|Space|Tab/.test(n.code)&&Ot==="ride"&&n.preventDefault(),yn[n.code]=1;let t=n.code;if(wt("#credits").classList.contains("on")){t==="Escape"&&Ju(!1);return}Ot==="title"?(t==="Enter"||t==="Space")&&ua():Ot==="card"?(t==="Enter"||t==="Space"||t==="Escape")&&$u():Ot==="map"?(t==="KeyM"||t==="Escape")&&Zr():Ot==="photo"?((t==="KeyP"||t==="Escape")&&ha(!1),t==="Enter"&&pm()):Ot==="bag"?(t==="Escape"||t==="KeyB")&&xm():Ot==="pause"?t==="Escape"&&ma():Ot==="ride"&&(t==="Space"&&Wu(),t==="KeyC"&&Xu(),t==="KeyM"&&Zr(),t==="KeyP"&&ha(!0),t==="Escape"&&pa(),t==="KeyF"&&qu(!gs),t==="KeyR"&&lm(),t==="KeyN"&&rn.next(),t==="KeyB"&&gm(),t==="KeyH"&&wt("#hud").classList.toggle("hide"))});addEventListener("keyup",n=>{yn[n.code]=0});addEventListener("blur",()=>{for(let n in yn)yn[n]=0;Ot==="ride"&&!Be&&!window.__test&&pa()});document.addEventListener("visibilitychange",()=>{document.hidden?(Yc(),Ot==="ride"?pa():rn?.pause(!0)):Ot!=="pause"&&Ot!=="title"&&Ot!=="load"&&rn?.pause(!1)});function qu(n){if(gs=n,n&&!fe){gs=!1,Ci("Pick a place on the map and I will take you there");return}Ci(n?"The bike follows the way by itself. Steer any time.":"You have the handlebars"),wt("#auto").classList.toggle("on",gs)}async function lm(){let n=me[Math.min(me.length-1,sn+1)];n&&(w.x=n[0],w.z=n[1]),w.v=0,await fa("same"),me.length>4&&(w.h=Math.atan2(me[4][0]-w.x,me[4][1]-w.z)),Mn=!1,Be||Ci("Back on the road")}var Ac=0,Gc=!1,Mu=0,kp=0;function Gy(n){let{th:t,br:e,st:i,sp:s,hand:r}=Bu();if(te.off+=n,!Be&&gs&&(Math.abs(i)>.3||e>.3)&&qu(!1),gs&&!r&&!(Be&&(Math.abs(i)>.05||e>0||t>0)))if(me.length>2&&fe){let R=Me((te.off-.5)/2.2,0,1),I=Be?R*R*(3-2*R)*.999:1,v=Math.round(Me(1.6+w.v*.28,2,5)),x=me[Math.min(me.length-1,sn+v)],L=$s(Math.atan2(x[0]-w.x,x[1]-w.z)-w.h);i=Me(L*2.6,-1,1)*I;let F=me[Math.min(me.length-1,sn+8)],U=Math.abs($s(Math.atan2(F[0]-w.x,F[1]-w.z)-w.h)),N=Be?7.8:9.2,B=Me(N-U*6.5,Be&&te.off<7?4.8:2.6,N);t=w.v<B?1:0,e=w.v>B+1.2?.6:0,w.v<.4&&Ac>2.5&&(lm(),Ac=0),Ac=w.v<.4?Ac+n:0}else Be&&(t=0);Wy()||(t=0,e=1,(kp+=n)>1.2&&(kp=0,Ci("Waiting for the next streets")));let o=1.2,a=(jt.H(w.x+Math.sin(w.h)*o,w.z+Math.cos(w.h)*o)-jt.H(w.x-Math.sin(w.h)*o,w.z-Math.cos(w.h)*o))/(2*o);w.slopeV=Zs(w.slopeV,a,Math.min(1,n*5));let l=s?13.2:9.2;w.sprint=!!s&&t>0,t>0&&w.v<l&&(w.v+=t*n*(s?4.4:3.4)*(1-(Math.max(0,w.v)/l)**2*.93)),w.v-=n*(.22+.0052*w.v*w.v)*Math.sign(w.v)*(t>0?.35:1),w.v-=n*9.8*w.slopeV*.55,e>0?w.v>.15?w.v=Math.max(0,w.v-e*n*8):w.v=Be?0:Math.max(-1.6,w.v-n*2):w.v<0&&t===0&&(w.v=Math.min(0,w.v+n*2)),t===0&&e===0&&Math.abs(w.v)<.12&&(w.v=0),w.pedal=Zs(w.pedal,t>0||Be&&w.v>5&&e===0?1:0,Math.min(1,n*7));let c=Be?5.4:6.2,h=Math.max(Math.abs(w.v),.1),u=Math.min(.62,Math.atan(c*1.08/(h*h)));w.steer+=Me(i*u-w.steer,-n*3.2,n*3.2)*(Math.abs(i)>.05?1:1.1);let f=w.v*Math.tan(w.steer)/1.08;w.h+=f*n;let d=Math.atan(w.v*f/9.81);w.wob=(w.wob||0)*Math.exp(-n*3.2),w.shake=(w.shake||0)*Math.exp(-n*5),w.lean+=(d+w.wob*Math.cos(bn*13)-w.lean)*Math.min(1,n*8);let g=w.x+Math.sin(w.h)*w.v*n,_=w.z+Math.cos(w.h)*w.v*n,m=(R,I,v)=>{for(let x=0;x<3;x++){let L=g+R,F=_+I,U=v,N=null;if(kr("segs",L,F,(O,J)=>{let W=O[J+4],ot=O[J+5],at=O[J+6]-W,bt=O[J+7]-ot,et=Me(((L-W)*at+(F-ot)*bt)/(at*at+bt*bt||1),0,1),At=L-W-at*et,Lt=F-ot-bt*et,Ct=Math.hypot(At,Lt);Ct<U&&(U=Ct,N=[At/(Ct||1),Lt/(Ct||1),v-Ct])}),kr("posts",L,F,(O,J)=>{let W=L-O[J+4],ot=F-O[J+5],at=Math.hypot(W,ot),bt=O[J+6]+v-.12;at<bt&&bt-at>v-U&&(U=v-(bt-at),N=[W/(at||1),ot/(at||1),bt-at])}),!N)break;g+=N[0]*N[2],_+=N[1]*N[2];let B=-(Math.sin(w.h)*N[0]+Math.cos(w.h)*N[1])*Math.sign(w.v||1);if(B>0){let O=B*Math.abs(w.v);O>1.6&&(rn.thud(O),O>3&&navigator.vibrate?.(18),w.shake=Math.min(1,O/7),w.wob=Math.sign(Math.sin(w.h)*N[1]-Math.cos(w.h)*N[0]||1)*Math.min(.5,O*.07)),w.v*=Be?Math.exp(-n*B*B*8):1-Math.min(.9,B*B*.9);let J=Math.sin(w.h)*N[1]-Math.cos(w.h)*N[0];w.h-=Math.sign(J||1)*B*n*(Be?7:3.2)}}};m(Math.sin(w.h)*.5,Math.cos(w.h)*.5,.42),m(-Math.sin(w.h)*.4,-Math.cos(w.h)*.4,.38);let[p,b,M,y]=jt.b,A=Me(g,p+12,M-12),E=Me(_,b+12,y-12);if((A!==g||E!==_)&&(w.v*=.95,bn-Hp>8&&(Hp=bn,Ci("Paris goes on from here, but this ride turns back."))),w.x=A,w.z=E,w.y=jt.H(A,E),w.speed=Math.abs(w.v),w.bell=Math.max(0,w.bell-n),Mu-=n,Mu<0){Mu=.15,Gc=!1;let R="",I=6;kr("roads",w.x,w.z,(v,x,L)=>{let F=v[x+6]-v[x+4],U=v[x+7]-v[x+5],N=Me(((w.x-v[x+4])*F+(w.z-v[x+5])*U)/(F*F+U*U||1),0,1),B=Math.hypot(w.x-v[x+4]-F*N,w.z-v[x+5]-U*N)-v[x+8]/2;B<.3&&v[x+10]&&(Gc=!0),v[x+9]>=0&&B<I&&(I=B,R=L.names[v[x+9]])}),bu=R?0:bu+.15,(R&&R!==Su||bu>3&&Su)&&(Su=R,wt("#street").textContent=R.split(" - ")[0])}if(me.length){let R=sn,I=1e9;for(let x=Math.max(0,sn-4);x<Math.min(me.length,sn+22);x++){let L=Math.hypot(me[x][0]-w.x,me[x][1]-w.z);L<I&&(I=L,R=x)}sn=R,Ri=(me.length-sn)*3+I;let v=me[sn+3]&&!r&&Be&&Math.abs($s(Math.atan2(me[sn+3][0]-w.x,me[sn+3][1]-w.z)-w.h))>2.2;Rc=I>26||v&&I>7?Rc+n:0,Rc>1.2&&(Rc=-1,fa("same"))}for(let R of Zn)if(!(re.cards[R.id]&&R!==fe||_n.includes(R)&&R!==fe&&!re.done)&&Math.hypot(R.x-w.x,R.z-w.z)<R.r){e1(R);break}}var Wy=()=>{let n=Math.floor(w.x/768)+"_"+Math.floor(w.z/768);return zr.has(n)||zr.size>40||w.x<jt.b[0]+30};function Yc(){Ot==="load"||Ot==="title"||(re.pos=[+w.x.toFixed(1),+w.z.toFixed(1),+w.h.toFixed(2),+Jn.toFixed(2),fe?fe.id:""],$r())}addEventListener("pagehide",Yc);setInterval(Yc,4e3);var bu=0,Hp=-9,Su="",Rc=0;function Vp(n){let t;if(re.light==="golden")t=6;else if(re.light==="sunset")t=.8;else if(re.light==="dusk")t=-5;else{let i=re.stage,s=(_n[i]||_n[7]).el;if(i>=_n.length)t=-5;else{let r=fe===_n[i]?Me(1-Ri/ia,0,1):0;t=Math.min(Jn,Zs(Gu,s,r))}}let e=re.light==="ride"?.05:1.6;Jn+=Me(t-Jn,-e*n,e*n),_c(Jn,Ae,qc,xs)}var Mn=!1,ps=new D,Cc=new D,Eu=0,Wi=null,Xi=60,wu=0;function aa(n,t,e,i){let s=(o,a,l,c,h,u)=>(l-o)*(u-a)-(c-a)*(h-o),r=1;return fs("segs",Math.min(n,e),Math.min(t,i),Math.max(n,e),Math.max(t,i),(o,a)=>{let l=o[a+4],c=o[a+5],h=o[a+6],u=o[a+7],f=s(n,t,e,i,l,c),d=s(n,t,e,i,h,u);if(f*d>=0)return;let g=s(l,c,h,u,n,t),_=s(l,c,h,u,e,i);g*_<0&&(r=Math.min(r,g/(g-_)))}),r}var sa=n=>{Yt.fov=Iy(n),Yt.updateProjectionMatrix()},Ou=0,zu=0;function Zc(n){if(oa-=n,oa<0&&!xi&&Ot==="ride"){let p=Math.min(1,n*2.2);qi=$s(qi)*(1-p),Yi*=1-p}let t=w.speed,e=Math.sin(w.h),i=Math.cos(w.h),s=Me((1-tr)*1.8,0,1);if(js===3&&Ot==="ride"){if(Eu-=n,Eu<0||!Wi||Math.hypot(Wi.x-w.x,Wi.z-w.z)>34){let p=Wi?(Wi.k+1)%4:0,b=[{d:15,o:3.6,y:1},{d:13,o:-4.2,y:3.4},{d:18,o:2.2,y:.55},{d:14,o:-2.6,y:6}][p],M=w.x+e*b.d-i*b.o,y=w.z+i*b.d+e*b.o,A=aa(w.x,w.z,M,y);A<1&&(M=w.x+(M-w.x)*A*.85,y=w.z+(y-w.z)*A*.85),Wi={x:M,z:y,y:Math.max(jt.H(M,y)+b.y,w.y+b.y*.8),k:p},Eu=6.5}Yt.position.set(Wi.x,Wi.y,Wi.z),Cc.lerp(zn.set(w.x,w.y+1.25,w.z),Mn?Math.min(1,n*9):1),Mn=!0,Yt.lookAt(Cc),Xi=Zs(Xi,34,Math.min(1,n*3)),sa(Xi);return}if(js===2&&Ot==="ride"){let p=w.h+qi;Yt.position.set(w.x-e*.02+Math.cos(w.h)*w.lean*1.3,w.y+1.72+Math.sin(bn*7)*.0012*t,w.z-i*.02-Math.sin(w.h)*w.lean*1.3),zn.set(Math.sin(p),-.1-Yi+w.slopeV,Math.cos(p)).add(Yt.position),Yt.up.set(0,1,0),Yt.lookAt(zn),Yt.rotateZ(w.lean*.45),Xi=Zs(Xi,68,Math.min(1,n*4)),sa(Xi),Mn=!1;return}let r=js===1,o=(r?3:4.8+t*.1-s*.35)*Vc,a=(r?1.75:2.35-s*.5)+Yi*3.2,l=w.h+qi+zu+w.steer*.12,c=(r?.4:.6)*(1-s*.7),h=w.x-Math.sin(l)*o-Math.cos(l)*c,u=w.z-Math.cos(l)*o+Math.sin(l)*c,f=aa(w.x,w.z,h,u);f<1&&(h=w.x+(h-w.x)*Math.max(.25,f*.88),u=w.z+(u-w.z)*Math.max(.25,f*.88));let d=Math.max(jt.H(h,u)+.5,w.y+a),g=Mn?1-Math.exp(-n*(qi?14:7.5)):1;Mn||ps.set(h,d,u),ps.x+=(h-ps.x)*g,ps.z+=(u-ps.z)*g,ps.y+=(d-ps.y)*(Mn?1-Math.exp(-n*6):1);let _=1.4+t*.32,m=Me(1-Math.abs(qi)*.9,0,1);zn.set(w.x+Math.sin(w.h+w.steer*.8)*_*m-Math.cos(w.h)*c*.7*m,w.y+1.4+s*1+Ou*(tr>1.4?1.15:.35)-Yi*.6+w.slopeV*_*.6,w.z+Math.cos(w.h+w.steer*.8)*_*m+Math.sin(w.h)*c*.7*m),Cc.lerp(zn,Mn?1-Math.exp(-n*10):1),Mn=!0,Yt.position.copy(ps),wu=Zs(wu,Gc?t*7e-4:0,n*4),Yt.position.y+=Math.sin(bn*31)*wu+Math.sin(bn*47)*.1*(w.shake||0),Yt.position.x+=Math.sin(bn*39)*.08*(w.shake||0),Yt.lookAt(Cc),Yt.rotateZ(w.lean*.16),Xi=Zs(Xi,(r?52:57)+t*.95+(w.sprint?3:0),Math.min(1,n*3)),sa(Xi)}function Xr(n){(n-(Xr.c||-9)>.3||n<Xr.c)&&(Xr.c=n,vi.clear(w.x+3,w.z+3,17));let t=.86+Math.sin(n*.07)*.08;Yt.position.set(w.x+Math.sin(t)*5.4,w.y+1.35+Math.sin(n*.09)*.12,w.z+Math.cos(t)*5.4);let e=t+Math.PI+.42;zn.set(Yt.position.x+Math.sin(e)*9,Yt.position.y+.9,Yt.position.z+Math.cos(e)*9),Yt.lookAt(zn),Yt.fov=48,Yt.updateProjectionMatrix()}var Xy=0,Tu=new D,ea=new D,Au=new D;function cm(){let n=Yt.position.x,t=Yt.position.z;for(let e of ra.values()){let i=e.box,s=i?Math.hypot(Math.max(0,i[0]-n,n-i[2]),Math.max(0,i[1]-t,t-i[3])):Math.hypot(Math.max(0,Math.abs(n-e.x)-256/2),Math.max(0,Math.abs(t-e.z)-256/2)),r=e.N&&(s<Xt.near*(On?.72:1)||!e.F);e.N&&(e.N[0]&&(e.N[0].visible=r),e.N[1]&&(e.N[1].visible=r&&s<Xt.det*(On?.6:1)),e.N[2]&&(e.N[2].visible=r&&s<Xt.cut&&(Xt.hi||!On))),e.F&&(e.F.visible=!r&&s<Xt.far)}if(Xt.small)for(let e of Fc.values())e.n==="f"&&(e.visible=Math.hypot(e.position.x+768/2-n,e.position.z+768/2-t)<Xt.far+500);for(let[e,i,s]of em){let r=ra.get(Math.floor(i/256)+"_"+Math.floor(s/256));e.visible=!!r&&!!(r.F||r.N)&&Math.hypot(i-n,s-t)<Xt.far+60}for(let e=Wr.length-1;e>=0;e--){let[i,s]=Wr[e],r=Me((bn-s)/1.1,0,1),o=1-(1-r)**3;i.matrix.elements[5]=i.matrixWorld.elements[5]=.02*Math.max(.02,o),r>=1&&Wr.splice(e,1)}}Pe.matrixWorldAutoUpdate=!1;var Yu=()=>{for(let n of Pe.children)n.matrixAutoUpdate&&(n.isInstancedMesh||n.isPoints?(n.matrixAutoUpdate=!1,n.updateMatrix(),n.matrixWorld.copy(n.matrix)):n.updateMatrixWorld())},On=0;function Yr(n){ie.uTime.value=bn,Iu.position.set(w.x+Math.sin(w.h)*2.2,w.y+2.1,w.z+Math.cos(w.h)*2.2),Iu.intensity=Math.max(0,ie.uNight.value-.45)*14,Lu?(Lu=!1,er(!0)):er(),cm(),ie.uRid.value=Yt.position.distanceTo(Ln.root.position),vi.update(n,w),Kp.update(Yt.position,Zi.height),Bc&&(Bc.beams.visible=ie.uNight.value>.7,Bc.beams.rotation.y=bn*.35),Ln.lampE.material.emissiveIntensity=.4+ie.uNight.value*7,Ln.root.position.set(w.x,w.y,w.z),Ln.root.rotation.set(-Math.atan(w.slopeV),w.h,0,"YXZ"),Ot==="ride"&&!kc&&(Ny+=n)>45&&im();let t=null,e=230;for(let g of Zn){let _=Math.hypot(g.lx-w.x,g.lz-w.z);_<e&&_>8&&(e=_,t=g)}let i=t?$s(Math.atan2(t.lx-w.x,t.lz-w.z)-w.h):9,s=t&&t.ly-w.y>9&&e>30&&(e<Math.max(125,(t.ly-w.y)*1.9)-15||fe&&t.lx===fe.lx&&Ri<130)?1:0;t&&e>Math.max(125,(t.ly-w.y)*1.9)&&(t=null);let r=t?Math.max(125,(t.ly-w.y)*1.9):0;{let g=t&&Math.abs(i)<.75&&t.ly-w.y>9?Me((r-e)/60,0,1)*Math.min(1,(t.ly-w.y)/e*2):0;Ou+=(g-Ou)*Math.min(1,n*1.4);let _=tr<1&&Ot==="ride"&&s?Me(i,-.7,.7)*Me((1.8-Math.abs(i))/.4,0,1):0;zu+=(_-zu)*Math.min(1,n*2.6)}wt("#dest").classList.toggle("near",!!fe&&!!t&&t.lx===fe.lx&&Math.abs(i)<.6&&e<r*.85&&Ri<r+15),Fp=Me((Math.abs(i)<1.7?Me(i,-.9,.9)*.7:0)+w.steer*.8,-1,1),Ln.update(n,{speed:w.v,steer:w.steer,lean:w.lean,pedal:w.pedal,sprint:w.sprint,t:bn,look:Fp}),Ln.rider.visible=Ln.head.visible=!(js===2&&Ot==="ride");let o=Math.max(.045,ie.uSun.value.y),a=zn.copy(ie.uSun.value);a.y=o,a.normalize(),Yt.getWorldDirection(Tu);let l=Gr*.576;Ae.target.position.set(w.x+Tu.x*l,w.y,w.z+Tu.z*l),Ae.position.copy(Ae.target.position).addScaledVector(a,850);let c=Ae.shadow.camera;c.position.copy(Ae.position),c.lookAt(Ae.target.position),c.updateMatrixWorld();let h=2*Gr/Ae.shadow.mapSize.x;ea.setFromMatrixColumn(c.matrixWorld,0),Au.setFromMatrixColumn(c.matrixWorld,1);let u=Ae.target.position.dot(ea),f=Ae.target.position.dot(Au);ea.multiplyScalar(Math.round(u/h)*h-u).add(Au.multiplyScalar(Math.round(f/h)*h-f)),Ae.position.add(ea),Ae.target.position.add(ea),Ae.castShadow=Ae.intensity>.02,(Xt.hi&&!On||Xy++%(On>1?6:On&&!Xt.hi?4:2)===0)&&(Ae.shadow.needsUpdate=!0),Yu();let d=qr>0?1:0;ie.uSpark.value+=(d-ie.uSpark.value)*Math.min(1,n*2),qr>0&&(qr-=n)}var qr=0,la=0,Ic=[],Pc=0,Lc=0,qy=0,Yy=0,Ru=0,Nc=!1,Dc=0,ku=0;function Zy(n){if(Ic.push(n),Ic.length<50)return;let t=Ic.slice().sort((r,o)=>r-o),e=t[25],i=t[41];if(Ic=[],Yy=e,Dc){let r=Dc;Dc=0,e>30&&e<36&&r>30&&r<36&&(Xt.small&&!On?On=1:Nc=!0,ms=1,Js())}let s=Nc?39:18.5;if(e>s||i>s*1.4?(Pc++,Lc=0):(Lc++,Pc=0),Pc>=(On?2:1)&&bn>2.5){Pc=0;let r=ku>.55*e;(Xt.hi||Xt.small)&&!On?On=1:r&&Xt.small&&On<2?On=2:r&&Xt.small||(ms>Xt.min?(!Nc&&e>30&&e<36&&(Dc=e),ms=Math.max(Xt.min,ms*(e>s*1.6?.78:.88)),Js()):Xt.small&&!Nc&&(On=1)),Ru=performance.now()}else Lc>14&&performance.now()-Ru>25e3&&(Lc=0,ms<1&&(ms=Math.min(1,ms*1.1),Js()),Ru=performance.now())}function hm(n){requestAnimationFrame(hm);let t=n-la;la=n;let e=Math.min(.05,t/1e3);if(document.hidden||window.__hold)return;if(nm(Ot==="ride"?Xt.hi?6:4:14),Zp&&Ot==="title"){Nu&&n-Lp>300&&!Oc&&(Nu=0,Lp=n,Zc(.016),Yr(0),vs.render(Pe,Yt,xs.expo));return}t<200&&!window.__noq&&Ot==="ride"&&Zy(t);let i=performance.now();$y(e),ku+=(performance.now()-i-ku)*.05}function $y(n,t=!0){let e=Ot==="pause"||Ot==="map"||Ot==="bag";e&&(n=0);let i=Ot!=="photo";if(i&&(bn+=n),Ot==="title")Xt.hi&&Xr(bn);else if(Ot==="ride"){let s=n;for(;s>0;){let r=Math.min(s,.016666666666666666);if(Gy(r),Ot!=="ride")break;s-=r}Vp(n),Zc(n),Hc()}else Ot==="card"?(w.v*=1-Math.min(1,n*2.5),w.pedal=0,w.speed=Math.abs(w.v),Vp(n),n1(n)):Ot==="photo"&&(Bu(),i1());if(e&&Xt.small){Bu();return}(i||!t)&&Yr(n),rn?.update(n,{speed:Ot==="ride"||Ot==="card"?w.speed:0,pedal:w.pedal,cob:Gc,night:ie.uNight.value}),ky(),Ot==="ride"&&Jy(n),t&&(Nn.info.reset(),vs.render(Pe,Yt,xs.expo)),qy++}var um=wt("#mini"),ae=um.getContext("2d"),zc=0;function Jy(n){if(zc-=n,zc>0)return;zc=Xt.hi?.05:.1,wt("#kmh").textContent=Math.round(w.speed*3.6);let t=um.width,e=Ys,[i,s]=jt.b,r=Xt.map/768,o=(Xt.hi?1.25:t/300)*(1-w.speed*.022);ae.setTransform(1,0,0,1,0,0),ae.clearRect(0,0,t,t),ae.save(),ae.beginPath(),ae.arc(t/2,t/2,t/2-3,0,7),ae.clip(),ae.fillStyle="#a5978a",ae.fillRect(0,0,t,t),ae.translate(t/2,t*.62),ae.rotate(w.h+Math.PI),ae.scale(o,o);let a=230;if(ae.drawImage(e,(w.x-a-i)*r,(w.z-a-s)*r,2*a*r,2*a*r,-a,-a,2*a,2*a),me.length){ae.beginPath();for(let l=sn;l<me.length&&l<sn+110;l+=2){let c=me[l];l===sn?ae.moveTo(c[0]-w.x,c[1]-w.z):ae.lineTo(c[0]-w.x,c[1]-w.z)}ae.strokeStyle="rgba(60,20,10,.5)",ae.lineWidth=8/o,ae.lineJoin="round",ae.stroke(),ae.strokeStyle="#ffc45e",ae.lineWidth=5/o,ae.stroke()}for(let l of Zn){let c=l.x-w.x,h=l.z-w.z;Math.hypot(c,h)>240||(ae.beginPath(),ae.arc(c,h,6/o,0,7),ae.fillStyle=re.cards[l.id]?"#f5ead2":l===fe?"#ff6a3d":"#e7a93f",ae.fill(),ae.lineWidth=2/o,ae.strokeStyle="#3a2430",ae.stroke())}if(ae.restore(),ae.save(),ae.translate(t/2,t*.62),ae.fillStyle="#fff6e2",ae.strokeStyle="#3a2430",ae.lineWidth=3,ae.beginPath(),ae.moveTo(0,-13),ae.lineTo(10,10),ae.lineTo(0,5),ae.lineTo(-10,10),ae.closePath(),ae.stroke(),ae.fill(),ae.restore(),fe){wt("#dname").textContent=fe.n,wt("#ddist").textContent=Ri>950?(Ri/1e3).toFixed(1)+" km":Math.round(Ri/10)*10+" m";let l=me[Math.min(me.length-1,sn+9)];l&&(wt("#arrow").style.transform=`rotate(${-$s(Math.atan2(l[0]-w.x,l[1]-w.z)-w.h)}rad)`),wt("#dest").style.display=""}else wt("#dest").style.display="none"}var Zu=()=>{wt("#toast").classList.remove("on"),wt("#track").classList.remove("on")},Gp;function Ci(n){let t=wt("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(Gp),Gp=setTimeout(()=>t.classList.remove("on"),3200)}var Wc=null,Xc=0,Ky=Xt.hi?1200:960,jy=Xt.hi?800:640,fm=(n,t,e)=>new Promise(i=>n.toBlob?n.toBlob(i,t,e):i(null));function Qy(n,t=Ky,e=jy){for(let[A]of Wr)A.matrix.elements[5]=A.matrixWorld.elements[5]=.02;Wr.length=0;let i=[w.x,w.z,w.y,w.h];Vr[n.id]&&([w.x,w.z]=jt.pj(...Vr[n.id]),w.y=jt.H(w.x,w.z),w.h=Math.atan2(n.lx-w.x,n.lz-w.z)+1,er(!0)),Yr(0);let s=Yt.fov,r=Yt.position.clone(),o=Yt.quaternion.clone(),a=Math.atan2(n.lx-w.x,n.lz-w.z),l=null,c=(A,E)=>{let R=0;for(let[I,v]of[[w.x,w.z],[A+(n.lx-A)*.16,E+(n.lz-E)*.16]]){let x=Math.hypot(I-A,v-E);for(let L=0;L<x;L+=1){let F=A+(I-A)*L/x,U=E+(v-E)*L/x,N=!1;kr("posts",F,U,(B,O)=>{Math.hypot(B[O+4]-F,B[O+5]-U)<1.1&&(N=!0)}),N&&R++}}return Math.min(R,6)*.12};for(let A of[.34,-.34,.55,-.55,.2,-.2,.75,-.75,.95,-.95]){let R=w.x-Math.sin(a+A)*7,I=w.z-Math.cos(a+A)*7,v=aa(w.x,w.z,R,I),x=v-c(R,I);if((!l||x>l.c+.01)&&(l={x:w.x+(R-w.x)*(v<1?v*.85:1),z:w.z+(I-w.z)*(v<1?v*.85:1),c:x}),x===1)break}vi.clear(l.x,l.z,5.5),vi.clear((l.x+w.x)/2,(l.z+w.z)/2,4),vi.clear(w.x,w.z,4),vi.clear(w.x*1.6-l.x*.6,w.z*1.6-l.z*.6,3.5);let h=ie.uRid.value;ie.uRid.value=0;let u=Math.max(jt.H(l.x,l.z)+.7,w.y+1.35);Yt.position.set(l.x,u,l.z);let f=Math.hypot(n.lx-l.x,n.lz-l.z),d=Math.atan2(w.x-l.x,w.z-l.z),g=Math.atan2(n.lx-l.x,n.lz-l.z),_=d+$s(g-d)*.55,m=Math.atan2(n.ly-n.look[2]+(Ap[n.id]||20)-u,f)+.06,p=-.27,b=(m+p)/2;if(zn.set(Math.sin(_)*Math.cos(b),Math.sin(b),Math.cos(_)*Math.cos(b)).add(Yt.position),Yt.lookAt(zn),Yt.aspect=t/e,Yt.fov=Me((m-p)*180/Math.PI,44,82),n.shot){let A=n.shot,[E,R]=jt.pj(A[0],A[1]),[I,v]=jt.pj(A[3],A[4]);Yt.position.set(E,w.y+A[2],R),Yt.lookAt(I,w.y+A[5],v),Yt.fov=A[6];let[x,L]=jt.pj(A[7],A[8]),F=1e9,U=null;if(fs("roads",x-30,L-30,x+30,L+30,(N,B)=>{let O=N[B+6]-N[B+4],J=N[B+7]-N[B+5],W=Me(((x-N[B+4])*O+(L-N[B+5])*J)/(O*O+J*J||1),0,1),ot=N[B+4]+O*W,at=N[B+5]+J*W,bt=Math.hypot(ot-x,at-L);bt<F&&(F=bt,U=[ot,at,Math.atan2(O,J)])}),U){let B=Math.cos(U[2]),O=-Math.sin(U[2]),J=Math.sign((E-U[0])*B+(R-U[1])*O);U[0]+=B*J*A[9],U[1]+=O*J*A[9],vi.clear(U[0],U[1],3),Ln.root.position.set(U[0],jt.H(U[0],U[1]),U[1]),Ln.root.rotation.y=U[2],Yu()}}cm(),Yt.updateProjectionMatrix(),Nn.setSize(t,e,!1),vs.size(t,e);let M=[$n.visible,Ln.rider.visible];$n.visible=!1,Ln.rider.visible=Ln.head.visible=!0,Ae.shadow.needsUpdate=!0,Nn.info.reset(),vs.render(Pe,Yt,xs.expo);let y=document.createElement("canvas");return y.width=t,y.height=e,y.getContext("2d").drawImage(Zi,0,0),ie.uRid.value=h,$n.visible=M[0],Ln.rider.visible=M[1],Yt.fov=s,Yt.position.copy(r),Yt.quaternion.copy(o),Js(),Vr[n.id]&&([w.x,w.z,w.y,w.h]=i,er(!0),Yr(0)),y}var ca={},Hu={};try{for(let n of Zn){let t=localStorage.getItem("paris-web-card-"+n.id);t&&(ca[n.id]=t)}}catch{}var t1=()=>Object.keys(re.cards).length;function e1(n){let t=_n.includes(n);re.cards[n.id]=1;let e=n===fe;t&&e&&_n[re.stage]===n&&(re.stage++,re.stage>=_n.length&&(re.done=!0)),n.id==="eiffel"&&ie.uNight.value>.7&&(qr=60),qr>0&&(ie.uSpark.value=1),rn.chime(),n.id==="nd"&&rn.toll(),w.lean=w.steer=0,w.pedal=0;let i=n.id,s=Qy(n),r=wt("#cimg");r.getContext("2d").canvas.width=s.width,r.height=s.height,r.getContext("2d").drawImage(s,0,0),Hu[i]=null,fm(s,"image/jpeg",.9).then(a=>{a&&(Hu[i]=a)});{let a=document.createElement("canvas");a.width=480,a.height=320,a.getContext("2d").drawImage(s,0,0,480,320);let l=a.toDataURL("image/jpeg",.74);ca[i]=l;try{localStorage.setItem("paris-web-card-"+i,l)}catch{}}Wc=n,Xc=0,Ot="card",te.id=null,da(!1),wt("#cname").textContent=n.n,wt("#cfact").textContent=n.f+(n.id==="eiffel"&&qr>0?" Tonight it sparkles for you.":""),wt("#ccount").textContent=`Postcard ${t1()} of ${Zn.length}`,wt("#card").classList.add("on"),wt("#hud").classList.add("dim"),wt("#hint").classList.remove("on");let o=t&&e&&re.stage>=_n.length&&!re.told;o&&(re.told=1),wt("#cgo").textContent="Ride on",wt("#cend").style.display=o?"":"none",o&&(wt("#cend").textContent="That was the whole tour, from Notre-Dame to the tower. "+(Cu(n)?"The streets stay open: next, "+Cu(n).n+", or any place on the map.":"The streets stay open: pick any place on the map.")),e&&(fe=_n[re.stage]||Cu(n)),$r()}var Cu=n=>_u.filter(t=>!re.cards[t.id]).sort((t,e)=>Math.hypot(t.x-n.x,t.z-n.z)-Math.hypot(e.x-n.x,e.z-n.z))[0]||(Be?Zn.filter(t=>t!==n)[Math.random()*(Zn.length-1)|0]:null);function $u(){Xc<.35||(wt("#card").classList.remove("on"),wt("#hud").classList.remove("dim"),Ot="ride",Mn=!1,te.off=0,fe?fa():(me=[],Be||(gs=!1),wt("#auto").classList.remove("on")),zc=0,fe&&Ci("Next: "+fe.n))}function n1(n){Xc+=n;let t=Wc,e=Math.atan2(t.lx-w.x,t.lz-w.z)+.5+Xc*.05,i=7,s=w.x-Math.sin(e)*i,r=w.z-Math.cos(e)*i,o=aa(w.x,w.z,s,r),a=w.x+(s-w.x)*(o<1?o*.85:1),l=w.z+(r-w.z)*(o<1?o*.85:1);Yt.position.set(a,Math.max(w.y+1.5,jt.H(a,l)+.6),l),zn.set(w.x+(t.lx-w.x)*.05,w.y+2.6,w.z+(t.lz-w.z)*.05),Yt.lookAt(zn),sa(56)}function dm(n,t){if(!n)return;if(!Be){let r=URL.createObjectURL(n),o=document.createElement("a");o.href=r,o.download=t,o.click(),Ci("Saved to your Downloads folder");return}let e=new File([n],t,{type:n.type}),i=!1;try{i=!!navigator.canShare?.({files:[e]})}catch{}wt("#keepgo").hidden=!i,wt("#keepgo").onclick=()=>navigator.share({files:[e]}).catch(()=>{});let s=new FileReader;s.onload=()=>{wt("#keepimg").src=s.result,wt("#keep").classList.add("on")},s.readAsDataURL(n)}function ha(n){n?(Zu(),Ot="photo",wt("#hud").classList.add("hide2"),wt("#photo").classList.add("on"),$n.visible=!1):(Ot="ride",wt("#hud").classList.remove("hide2"),wt("#photo").classList.remove("on"),te.off=0)}function i1(){let n=w.h+qi,t=4.6*Vc,e=1.5+Yi*3.5,i=w.x-Math.sin(n)*t,s=w.z-Math.cos(n)*t,r=aa(w.x,w.z,i,s),o=r<1?r*.88:1,a=w.x+(i-w.x)*o,l=w.z+(s-w.z)*o;Yt.position.set(a,Math.max(jt.H(a,l)+.35,w.y+e),l),Yt.lookAt(zn.set(w.x,w.y+1.35,w.z)),sa(50)}function pm(){vs.render(Pe,Yt,xs.expo);let n=document.createElement("canvas");n.width=Zi.width,n.height=Zi.height,n.getContext("2d").drawImage(Zi,0,0),wt("#flash").classList.remove("go"),wt("#flash").offsetWidth,wt("#flash").classList.add("go"),fm(n,"image/jpeg",.93).then(t=>dm(t,"Paris at sunset.jpg"))}function mm(){let n=wt("#big"),t=Ys;n.width=Xt.hi?2e3:1300,n.height=Math.round(n.width*t.height/t.width);let e=n.width/2e3,i=n.getContext("2d");i.fillStyle="#b9a78e",i.fillRect(0,0,n.width,n.height),i.drawImage(t,0,0,n.width,n.height),i.globalCompositeOperation="multiply",i.fillStyle="#f3dcb4",i.fillRect(0,0,n.width,n.height),i.globalCompositeOperation="source-over";let[s,r,o]=jt.b,a=n.width/(o-s);return me.length&&(i.beginPath(),me.slice(sn).forEach((l,c)=>c?i.lineTo((l[0]-s)*a,(l[1]-r)*a):i.moveTo((l[0]-s)*a,(l[1]-r)*a)),i.strokeStyle="#d8442a",i.lineWidth=8*e,i.lineJoin="round",i.stroke()),i.save(),i.translate((w.x-s)*a,(w.z-r)*a),i.rotate(Math.PI-w.h),i.scale(e*1.2,e*1.2),i.fillStyle="#fff",i.strokeStyle="#3a2430",i.lineWidth=5,i.beginPath(),i.moveTo(0,-22),i.lineTo(15,16),i.lineTo(0,8),i.lineTo(-15,16),i.closePath(),i.stroke(),i.fill(),i.restore(),{c:n,k:a,X0:s,Z0:r}}function Zr(){if(Ot==="map"){wt("#map").classList.remove("on"),Ot="ride",Mn=!1,te.off=0,la=performance.now();return}if(Ot!=="ride")return;Ot="map",Zu(),wt("#map").classList.add("on"),im();let{c:n,k:t,X0:e,Z0:i}=mm(),s=wt("#pins");s.innerHTML="";for(let a of Zn){let l=document.createElement("button");l.className="pin"+(/^(vendome|neuf|gp|madeleine)$/.test(a.id)?" up":"")+(re.cards[a.id]?" got":"")+(a===fe?" cur":""),l.style.left=(a.x-e)*t/n.width*100+"%",l.style.top=(a.z-i)*t/n.height*100+"%",l.innerHTML="<b></b><span>"+a.n+"</span>",l.onclick=()=>{fe=a,re.cards[a.id]&&(a.again=1),fa(),Zr(),Ci("On the way to "+a.n)},s.append(l)}let r=wt("#mapv"),o=(a,l,c,h)=>{let u=a*h,f=fe?l*h:u,d=Math.max(-c*.62,Math.min(c*.62,f-u));return u+d/2-c/2};r.scrollLeft=o((w.x-e)*t/n.width,fe?(fe.x-e)*t/n.width:0,r.clientWidth,r.scrollWidth),r.scrollTop=o((w.z-i)*t/n.height,fe?(fe.z-i)*t/n.height:0,r.clientHeight,r.scrollHeight)}var Wp="ride";function gm(){Ot="bag";let n=wt("#cards");n.innerHTML="";for(let t of Zn){let e=document.createElement("figure"),i=re.cards[t.id];e.className=i?"got":"",e.innerHTML=i?(ca[t.id]?`<img alt="" src="${ca[t.id]}">`:'<div class="ph">'+t.n[0]+"</div>")+`<figcaption><b>${t.n}</b>${t.f}</figcaption>`:`<div class="ph no">?</div><figcaption><b>${t.n}</b>Not visited yet</figcaption>`,n.append(e)}wt("#bag").classList.add("on")}function xm(){wt("#bag").classList.remove("on"),Ot=Wp,Wp="ride",Mn=!1,te.off=0}function pa(){Ot==="ride"&&(Ot="pause",Zu(),te.id=null,da(!1),wt("#pause").classList.add("on"),rn.pause(!0))}function ma(){Ot="ride",wt("#pause").classList.remove("on"),rn.pause(!1),la=performance.now(),te.off=0}function Ju(n){wt("#credits").classList.toggle("on",n)}wt("#go").addEventListener("click",()=>{Ge.ready&&ua()});wt("#fresh").onclick=()=>{re.cards={},re.stage=0,re.done=!1,re.told=0,re.pos=null,delete re.pos;for(let n of Zn){delete ca[n.id];try{localStorage.removeItem("paris-web-card-"+n.id)}catch{}}$r(),Ge.ready?ua():(Ge.go=!0,Ge.say("Getting the streets ready",0))};wt("#cgo").onclick=$u;wt("#res").onclick=ma;wt("#mclose").onclick=Zr;wt("#bclose").onclick=xm;wt("#psnap").onclick=pm;wt("#pback").onclick=()=>ha(!1);wt("#pbag").onclick=()=>{wt("#pause").classList.remove("on"),rn.pause(!1),gm()};wt("#pcam").onclick=()=>{ma(),Xu()};wt("#pphoto").onclick=()=>{ma(),ha(!0)};var s1=document.fullscreenEnabled||document.webkitFullscreenEnabled;wt("#pfull").hidden=!s1;wt("#pfull").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});wt("#csave").onclick=()=>dm(Hu[Wc.id],"Postcard - "+Wc.n+".jpg");wt("#keepx").onclick=()=>wt("#keep").classList.remove("on");wt("#bpause").onclick=pa;wt("#mini").onclick=Zr;wt("#bphoto").onclick=()=>ha(!0);wt("#auto").onclick=()=>qu(!gs);for(let n of document.querySelectorAll("[data-credits]"))n.onclick=()=>Ju(!0);wt("#crx").onclick=()=>Ju(!1);for(let[n,t]of[["vm","music"],["vf","fx"]]){let e=wt("#"+n);e.value=re[t],e.oninput=()=>{re[t]=+e.value,rn.setVol(t,+e.value),$r()}}for(let n of document.querySelectorAll("#light button")){let t=()=>document.querySelectorAll("#light button").forEach(e=>e.classList.toggle("on",e.dataset.l===re.light));t(),n.onclick=()=>{re.light=n.dataset.l,re.light==="ride"&&(Jn=(_n[Math.max(0,re.stage-1)]||_n[0]).el,Gu=Jn,ia=Math.max(1,Ri)),t(),$r()}}Uy().catch(n=>{console.error(n),Ge.say(""),wt("#how").textContent="Something went wrong while starting. Please load the page again."});})();
