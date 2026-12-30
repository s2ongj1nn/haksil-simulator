(()=>{var Bi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},k_=0,dp=1,B_=2;var sc=1,V_=2,Ao=3,Fr=0,Un=1,ui=2,ps=0,Io=1,fp=2,pp=3,mp=4,z_=5;var ms=100,H_=101,G_=102,W_=103,q_=104,X_=200,$_=201,Y_=202,j_=203,gp=204,_p=205,K_=206,J_=207,Z_=208,Q_=209,ey=210,ty=211,ny=212,iy=213,ry=214,uu=0,hu=1,du=2,lo=3,fu=4,pu=5,mu=6,gu=7,yp=0,sy=1,oy=2,Qn=0,xp=1,vp=2,bp=3,Ro=4,Sp=5,Ep=6,Mp=7;var wp=300,lr=301,kr=302,oc=303,ac=304,Ir=1e3,oi=1001,_u=1002,Xt=1003,qu=1004;var Tp=1005;var _n=1006,ay=1007;var wi=1008;var zn=1009,Ap=1010,Ip=1011,Co=1012,Xu=1013,Ti=1014,Hn=1015,Fn=1016,$u=1017,Yu=1018,gs=1020,Rp=35902,Cp=35899,Pp=1021,Np=1022,ei=1023,ki=1026,zi=1027,Dp=1028,ju=1029,Br=1030,Ku=1031;var Ju=1033,cc=33776,lc=33777,uc=33778,hc=33779,Zu=35840,Qu=35841,eh=35842,th=35843,nh=36196,ih=37492,rh=37496,sh=37488,oh=37489,dc=37490,ah=37491,ch=37808,lh=37809,uh=37810,hh=37811,dh=37812,fh=37813,ph=37814,mh=37815,gh=37816,_h=37817,yh=37818,xh=37819,vh=37820,bh=37821,Sh=36492,Eh=36494,Mh=36495,wh=36283,Th=36284,fc=36285,Ah=36286;var Ia=2300,yu=2301,cu=2302,ep=2303,tp=2400,np=2401,ip=2402;var cy=3200;var Ih=0,ly=1,Ai="",nn="srgb",Ra="srgb-linear",Ca="linear",Et="srgb";var lu=7680;var uy=519,hy=512,dy=513,fy=514,Lp=515,py=516,my=517,Op=518,Up=519,gy=35044,Fp=35048;var kp="300 es",ai=2e3,uo=2001;function mE(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var gE={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gE.Float16Array=Float16Array);function _E(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _y(){let n=Pa("canvas");return n.style.display="block",n}var Qg={},ho=null;function Bp(...n){let e="THREE."+n.shift();ho?ho("log",e,...n):console.log(e,...n)}function yy(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=yy(n);let e="THREE."+n.shift();if(ho)ho("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ye(...n){n=yy(n);let e="THREE."+n.shift();if(ho)ho("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ci(...n){let e=n.join(" ");e in Qg||(Qg[e]=!0,qe(...n))}function xy(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var vy={[uu]:uu,[du]:mu,[fu]:fu,[lo]:pu,[hu]:hu,[mu]:du,[gu]:gu,[pu]:lo},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],e_=1234567,oo=Math.PI/180,fo=180/Math.PI;function _s(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Vp(n,e){return(n%e+e)%e}function yE(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function xE(n,e,t){return n!==e?(t-n)/(e-n):0}function wa(n,e,t){return(1-t)*n+t*e}function vE(n,e,t,i){return wa(n,e,1-Math.exp(-t*i))}function bE(n,e=1){return e-Math.abs(Vp(n,e*2)-e)}function SE(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function EE(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ME(n,e){return n+Math.floor(Math.random()*(e-n+1))}function wE(n,e){return n+Math.random()*(e-n)}function TE(n){return n*(.5-Math.random())}function AE(n){n!==void 0&&(e_=n);let e=e_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function IE(n){return n*oo}function RE(n){return n*fo}function CE(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function PE(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function pc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function NE(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),g=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*g,a*l);break;case"YXY":n.set(c*g,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*g,a*u,a*l);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function zp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function by(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=zp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Sy(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=zp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Rh={DEG2RAD:oo,RAD2DEG:fo,generateUUID:_s,clamp:rt,euclideanModulo:Vp,mapLinear:yE,inverseLerp:xE,lerp:wa,damp:vE,pingpong:bE,smoothstep:SE,smootherstep:EE,randInt:ME,randFloat:wE,randFloatSpread:TE,seededRandom:AE,degToRad:IE,radToDeg:RE,isPowerOfTwo:CE,ceilPowerOfTwo:PE,floorPowerOfTwo:pc,setQuaternionFromProperEuler:NE,normalize:Sy,denormalize:by},ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],g=s[o+1],m=s[o+2],x=s[o+3];if(h!==x||c!==d||l!==g||u!==m){let _=c*d+l*g+u*m+h*x;_<0&&(d=-d,g=-g,m=-m,x=-x,_=-_);let f=1-a;if(_<.9995){let S=Math.acos(_),R=Math.sin(S);f=Math.sin(f*S)/R,a=Math.sin(a*S)/R,c=c*f+d*a,l=l*f+g*a,u=u*f+m*a,h=h*f+x*a}else{c=c*f+d*a,l=l*f+g*a,u=u*f+m*a,h=h*f+x*a;let S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],d=s[o+1],g=s[o+2],m=s[o+3];return e[t]=a*m+u*h+c*g-l*d,e[t+1]=c*m+u*d+l*h-a*g,e[t+2]=l*m+u*g+a*d-c*h,e[t+3]=u*m-a*h-c*d-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),d=c(i/2),g=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*g*m,this._y=l*g*h-d*u*m,this._z=l*u*m+d*g*h,this._w=l*u*h-d*g*m;break;case"YXZ":this._x=d*u*h+l*g*m,this._y=l*g*h-d*u*m,this._z=l*u*m-d*g*h,this._w=l*u*h+d*g*m;break;case"ZXY":this._x=d*u*h-l*g*m,this._y=l*g*h+d*u*m,this._z=l*u*m+d*g*h,this._w=l*u*h-d*g*m;break;case"ZYX":this._x=d*u*h-l*g*m,this._y=l*g*h+d*u*m,this._z=l*u*m-d*g*h,this._w=l*u*h+d*g*m;break;case"YZX":this._x=d*u*h+l*g*m,this._y=l*g*h+d*u*m,this._z=l*u*m-d*g*h,this._w=l*u*h-d*g*m;break;case"XZY":this._x=d*u*h-l*g*m,this._y=l*g*h-d*u*m,this._z=l*u*m+d*g*h,this._w=l*u*h+d*g*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(u-c)*g,this._y=(s-l)*g,this._z=(o-r)*g}else if(i>a&&i>h){let g=2*Math.sqrt(1+i-a-h);this._w=(u-c)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+l)/g}else if(a>h){let g=2*Math.sqrt(1+a-i-h);this._w=(s-l)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+h-i-a);this._w=(o-r)/g,this._x=(s+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(t_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(t_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Af.copy(this).projectOnVector(e),this.sub(Af)}reflect(e){return this.sub(Af.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Af=new L,t_=new Nn,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],g=i[5],m=i[8],x=r[0],_=r[3],f=r[6],S=r[1],R=r[4],M=r[7],P=r[2],T=r[5],p=r[8];return s[0]=o*x+a*S+c*P,s[3]=o*_+a*R+c*T,s[6]=o*f+a*M+c*p,s[1]=l*x+u*S+h*P,s[4]=l*_+u*R+h*T,s[7]=l*f+u*M+h*p,s[2]=d*x+g*S+m*P,s[5]=d*_+g*R+m*T,s[8]=d*f+g*M+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,g=l*s-o*c,m=t*h+i*d+r*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=g*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(If.makeScale(e,t)),this}rotate(e){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(If.makeRotation(-e)),this}translate(e,t){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(If.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},If=new et,n_=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),i_=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function DE(){let n={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=ao(r.r),r.g=ao(r.g),r.b=ao(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ai?Ca:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ra]:{primaries:e,whitePoint:i,transfer:Ca,toXYZ:n_,fromXYZ:i_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:n_,fromXYZ:i_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}var dt=DE();function ir(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $s,xu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$s===void 0&&($s=Pa("canvas")),$s.width=e.width,$s.height=e.height;let r=$s.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=$s}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ir(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ir(t[i]/255)*255):t[i]=ir(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},LE=0,po=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:LE++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Rf(r[o].image)):s.push(Rf(r[o]))}else s=Rf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Rf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var OE=0,Cf=new L,Dn=class n extends Si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=oi,r=oi,s=_n,o=wi,a=ei,c=zn,l=n.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=_s(),this.name="",this.source=new po(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cf).x}get height(){return this.source.getSize(Cf).y}get depth(){return this.source.getSize(Cf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ir:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case _u:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ir:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case _u:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=wp;Dn.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],g=c[5],m=c[9],x=c[2],_=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-_)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+_)<.1&&Math.abs(l+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,M=(g+1)/2,P=(f+1)/2,T=(u+d)/4,p=(h+x)/4,y=(m+_)/4;return R>M&&R>P?R<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(R),r=T/i,s=p/i):M>P?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=T/r,s=y/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=p/s,r=y/s),this.set(i,r,s,t),this}let S=Math.sqrt((_-m)*(_-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(_-m)/S,this.y=(h-x)/S,this.z=(d-u)/S,this.w=Math.acos((l+g+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vu=class extends Si{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Dn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new po(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends vu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Na=class extends Dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bu=class extends Dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,c,l,u,h,d,g,m,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,d,g,m,x,_)}set(e,t,i,r,s,o,a,c,l,u,h,d,g,m,x,_){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=g,f[7]=m,f[11]=x,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Ys.setFromMatrixColumn(e,0).length(),s=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,g=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=g+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+g*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,g=c*h,m=l*u,x=l*h;t[0]=d+x*a,t[4]=m*a-g,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=g*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,g=c*h,m=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=m+g*a,t[1]=g+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,g=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=m*l-g,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=g*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,g=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=m*h+g,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=g*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,g=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=g*h-m,t[2]=m*h-g,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(UE,e,FE)}lookAt(e,t,i){let r=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Mr.crossVectors(i,Yn),Mr.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Mr.crossVectors(i,Yn)),Mr.normalize(),Cl.crossVectors(Yn,Mr),r[0]=Mr.x,r[4]=Cl.x,r[8]=Yn.x,r[1]=Mr.y,r[5]=Cl.y,r[9]=Yn.y,r[2]=Mr.z,r[6]=Cl.z,r[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],g=i[13],m=i[2],x=i[6],_=i[10],f=i[14],S=i[3],R=i[7],M=i[11],P=i[15],T=r[0],p=r[4],y=r[8],b=r[12],E=r[1],A=r[5],C=r[9],v=r[13],O=r[2],B=r[6],X=r[10],H=r[14],J=r[3],Y=r[7],Z=r[11],he=r[15];return s[0]=o*T+a*E+c*O+l*J,s[4]=o*p+a*A+c*B+l*Y,s[8]=o*y+a*C+c*X+l*Z,s[12]=o*b+a*v+c*H+l*he,s[1]=u*T+h*E+d*O+g*J,s[5]=u*p+h*A+d*B+g*Y,s[9]=u*y+h*C+d*X+g*Z,s[13]=u*b+h*v+d*H+g*he,s[2]=m*T+x*E+_*O+f*J,s[6]=m*p+x*A+_*B+f*Y,s[10]=m*y+x*C+_*X+f*Z,s[14]=m*b+x*v+_*H+f*he,s[3]=S*T+R*E+M*O+P*J,s[7]=S*p+R*A+M*B+P*Y,s[11]=S*y+R*C+M*X+P*Z,s[15]=S*b+R*v+M*H+P*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],g=e[14],m=e[3],x=e[7],_=e[11],f=e[15],S=c*g-l*d,R=a*g-l*h,M=a*d-c*h,P=o*g-l*u,T=o*d-c*u,p=o*h-a*u;return t*(x*S-_*R+f*M)-i*(m*S-_*P+f*T)+r*(m*R-x*P+f*p)-s*(m*M-x*T+_*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],g=e[11],m=e[12],x=e[13],_=e[14],f=e[15],S=t*a-i*o,R=t*c-r*o,M=t*l-s*o,P=i*c-r*a,T=i*l-s*a,p=r*l-s*c,y=u*x-h*m,b=u*_-d*m,E=u*f-g*m,A=h*_-d*x,C=h*f-g*x,v=d*f-g*_,O=S*v-R*C+M*A+P*E-T*b+p*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return e[0]=(a*v-c*C+l*A)*B,e[1]=(r*C-i*v-s*A)*B,e[2]=(x*p-_*T+f*P)*B,e[3]=(d*T-h*p-g*P)*B,e[4]=(c*E-o*v-l*b)*B,e[5]=(t*v-r*E+s*b)*B,e[6]=(_*M-m*p-f*R)*B,e[7]=(u*p-d*M+g*R)*B,e[8]=(o*C-a*E+l*y)*B,e[9]=(i*E-t*C-s*y)*B,e[10]=(m*T-x*M+f*S)*B,e[11]=(h*M-u*T-g*S)*B,e[12]=(a*b-o*A-c*y)*B,e[13]=(t*A-i*b+r*y)*B,e[14]=(x*R-m*P-_*S)*B,e[15]=(u*P-h*R+d*S)*B,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,g=s*u,m=s*h,x=o*u,_=o*h,f=a*h,S=c*l,R=c*u,M=c*h,P=i.x,T=i.y,p=i.z;return r[0]=(1-(x+f))*P,r[1]=(g+M)*P,r[2]=(m-R)*P,r[3]=0,r[4]=(g-M)*T,r[5]=(1-(d+f))*T,r[6]=(_+S)*T,r[7]=0,r[8]=(m+R)*p,r[9]=(_-S)*p,r[10]=(1-(d+x))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ys.set(r[0],r[1],r[2]).length(),a=Ys.set(r[4],r[5],r[6]).length(),c=Ys.set(r[8],r[9],r[10]).length();s<0&&(o=-o),yi.copy(this);let l=1/o,u=1/a,h=1/c;return yi.elements[0]*=l,yi.elements[1]*=l,yi.elements[2]*=l,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,t.setFromRotationMatrix(yi),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=ai,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),g=(i+r)/(i-r),m,x;if(c)m=s/(o-s),x=o*s/(o-s);else if(a===ai)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===uo)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ai,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),g=-(i+r)/(i-r),m,x;if(c)m=1/(o-s),x=o/(o-s);else if(a===ai)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===uo)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ys=new L,yi=new lt,UE=new L(0,0,0),FE=new L(1,1,1),Mr=new L,Cl=new L,Yn=new L,r_=new lt,s_=new Nn,Kn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return r_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(r_,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return s_.setFromEuler(this),this.setFromQuaternion(s_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kE=0,o_=new L,js=new Nn,Zi=new lt,Pl=new L,xa=new L,BE=new L,VE=new Nn,a_=new L(1,0,0),c_=new L(0,1,0),l_=new L(0,0,1),u_={type:"added"},zE={type:"removed"},Ks={type:"childadded",child:null},Pf={type:"childremoved",child:null},Nf=!0,Df=!0,On=class n extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kE++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Kn,i=new Nn,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new et}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Nf,this.matrixWorldAutoUpdate=Df,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(a_,e)}rotateY(e){return this.rotateOnAxis(c_,e)}rotateZ(e){return this.rotateOnAxis(l_,e)}translateOnAxis(e,t){return o_.copy(e).applyQuaternion(this.quaternion),this.position.add(o_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(a_,e)}translateY(e){return this.translateOnAxis(c_,e)}translateZ(e){return this.translateOnAxis(l_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pl.copy(e):Pl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(xa,Pl,this.up):Zi.lookAt(Pl,xa,this.up),this.quaternion.setFromRotationMatrix(Zi),r&&(Zi.extractRotation(r.matrixWorld),js.setFromRotationMatrix(Zi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(u_),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zE),Pf.child=e,this.dispatchEvent(Pf),Pf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(u_),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,BE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,VE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),g=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df=e}};On.DEFAULT_UP=new L(0,1,0);var hn=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},HE={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let _=t.getJointPose(x,i),f=this._getHandJoint(l,x);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),g=.02,m=.005;l.inputState.pinching&&d>g+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=g-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(HE)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ey={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},ss={h:0,s:0,l:0};function Lf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=Vp(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Lf(o,s,e+1/3),this.g=Lf(o,s,e),this.b=Lf(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=nn){function i(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let i=Ey[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return dt.workingToColorSpace(wn.copy(this),e),Math.round(rt(wn.r*255,0,255))*65536+Math.round(rt(wn.g*255,0,255))*256+Math.round(rt(wn.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(wn.copy(this),t);let i=wn.r,r=wn.g,s=wn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=nn){dt.workingToColorSpace(wn.copy(this),e);let t=wn.r,i=wn.g,r=wn.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(ss),xi.s===0&&(xi.h=ss.h),ss.s===0&&(ss.h=xi.h);let i=wa(xi.h,ss.h,t),r=wa(xi.s,ss.s,t),s=wa(xi.l,ss.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Ke;Ke.NAMES=Ey;var rr=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new L,Qi=new L,Of=new L,er=new L,Js=new L,Zs=new L,h_=new L,Uf=new L,Ff=new L,kf=new L,Bf=new Mt,Vf=new Mt,zf=new Mt,_o=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),vi.subVectors(e,t),r.cross(vi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){vi.subVectors(r,t),Qi.subVectors(i,t),Of.subVectors(e,t);let o=vi.dot(vi),a=vi.dot(Qi),c=vi.dot(Of),l=Qi.dot(Qi),u=Qi.dot(Of),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,g=(l*c-a*u)*d,m=(o*u-a*c)*d;return s.set(1-g-m,m,g)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,er)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,er.x),c.addScaledVector(o,er.y),c.addScaledVector(a,er.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Bf.setScalar(0),Vf.setScalar(0),zf.setScalar(0),Bf.fromBufferAttribute(e,t),Vf.fromBufferAttribute(e,i),zf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Bf,s.x),o.addScaledVector(Vf,s.y),o.addScaledVector(zf,s.z),o}static isFrontFacing(e,t,i,r){return vi.subVectors(i,t),Qi.subVectors(e,t),vi.cross(Qi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),vi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Js.subVectors(r,i),Zs.subVectors(s,i),Uf.subVectors(e,i);let c=Js.dot(Uf),l=Zs.dot(Uf);if(c<=0&&l<=0)return t.copy(i);Ff.subVectors(e,r);let u=Js.dot(Ff),h=Zs.dot(Ff);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(Js,o);kf.subVectors(e,s);let g=Js.dot(kf),m=Zs.dot(kf);if(m>=0&&g<=m)return t.copy(s);let x=g*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Zs,a);let _=u*m-g*h;if(_<=0&&h-u>=0&&g-m>=0)return h_.subVectors(s,r),a=(h-u)/(h-u+(g-m)),t.copy(r).addScaledVector(h_,a);let f=1/(_+x+d);return o=x*f,a=d*f,t.copy(i).addScaledVector(Js,o).addScaledVector(Zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rr=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(s,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nl.copy(i.boundingBox)),Nl.applyMatrix4(e.matrixWorld),this.union(Nl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(va),Dl.subVectors(this.max,va),Qs.subVectors(e.a,va),eo.subVectors(e.b,va),to.subVectors(e.c,va),!Hf(GE,Qs,eo,to,Dl)))return!1;wr.subVectors(eo,Qs),Tr.subVectors(to,eo),os.subVectors(Qs,to);let t=[0,-wr.z,wr.y,0,-Tr.z,Tr.y,0,-os.z,os.y,wr.z,0,-wr.x,Tr.z,0,-Tr.x,os.z,0,-os.x,-wr.y,wr.x,0,-Tr.y,Tr.x,0,-os.y,os.x,0];return Hf(t,Qs,eo,to,Dl)?(Ll.crossVectors(wr,Tr),t=[Ll.x,Ll.y,Ll.z],Hf(t,Qs,eo,to,Dl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tr=[new L,new L,new L,new L,new L,new L,new L,new L],bi=new L,Nl=new Rr,Qs=new L,eo=new L,to=new L,wr=new L,Tr=new L,os=new L,va=new L,Dl=new L,Ll=new L,as=new L,GE=[1,0,0,0,1,0,0,0,1];function Hf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){as.fromArray(n,s);let a=r.x*Math.abs(as.x)+r.y*Math.abs(as.y)+r.z*Math.abs(as.z),c=e.dot(as),l=t.dot(as),u=i.dot(as);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var en=new L,Ol=new ue,WE=0,gn=class extends Si{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:WE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gy,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?zp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):by(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sy(e,this.array)}};var yo=class extends gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xo=class extends gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends gn{constructor(e,t,i){super(new Float32Array(e),t,i)}},qE=new Rr,ba=new L,Gf=new L,us=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);let t=ba.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ba,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(Gf)),this.expandByPoint(ba.copy(e.center).sub(Gf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},XE=0,si=new lt,Wf=new On,no=new L,jn=new Rr,Sa=new Rr,Ui=new L,Ul=new L,Fl=new L,Ht=class n extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:XE++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mE(e)?xo:yo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return Wf.lookAt(e),Wf.updateMatrix(),this.applyMatrix4(Wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ul.addVectors(this.boundingBox.min,jn.min),Fl.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(Ul),this.boundingBox.expandByPoint(Fl)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(Ul.addVectors(jn.min,Sa.min),Fl.addVectors(jn.max,Sa.max),jn.expandByPoint(Ul),jn.expandByPoint(Fl)):(jn.expandByPoint(Sa.min),jn.expandByPoint(Sa.max))}jn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ui.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ui));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ui.fromBufferAttribute(a,l),c&&(no.fromBufferAttribute(e,l),Ui.add(no)),r=Math.max(r,i.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new gn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let b=0;b<i.count;b++)a[b]=new L,c[b]=new L;let u=new L,h=new L,d=new L,g=new ue,m=new ue,x=new ue,_=new L,f=new L;function S(b,E,A){l[b]=l[E]=l[A]=1,u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,A),g.fromBufferAttribute(s,b),m.fromBufferAttribute(s,E),x.fromBufferAttribute(s,A),h.sub(u),d.sub(u),m.sub(g),x.sub(g);let C=1/(m.x*x.y-x.x*m.y);isFinite(C)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(C),f.copy(d).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(C),a[b].add(_),a[E].add(_),a[A].add(_),c[b].add(f),c[E].add(f),c[A].add(f))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let b=0,E=R.length;b<E;++b){let A=R[b],C=A.start,v=A.count;for(let O=C,B=Math.min(e.count,C+v);O<B;O+=3)S(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new L,P=new L,T=new L,p=new L;function y(b){T.fromBufferAttribute(r,b),p.copy(T);let E=a[b];M.copy(E),M.sub(T.multiplyScalar(T.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),P.crossVectors(p,E);let C=P.dot(c[b])<0?-1:1;o.setXYZW(b,M.x,M.y,M.z,C)}for(let b=0,E=i.count;b<E;++b)l[b]&&y(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let r=new L,s=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let d=0,g=e.count;d<g;d+=3){let m=e.getX(d+0),x=e.getX(d+1),_=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,_),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,g=t.count;d<g;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ui.fromBufferAttribute(e,t),Ui.normalize(),e.setXYZ(t,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),g=0,m=0;for(let x=0,_=c.length;x<_;x++){a.isInterleavedBufferAttribute?g=c[x]*a.data.stride+a.offset:g=c[x]*u;for(let f=0;f<u;f++)d[m++]=l[g++]}return new gn(d,u,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],g=e(d,i);c.push(g)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let g=l[h];u.push(g.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,g=h.length;d<g;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qf=new L,$E=new L,YE=new et,mn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=qf.subVectors(i,t).cross($E.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(qf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||YE.getNormalMatrix(e),r=this.coplanarPoint(qf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jE=0,sr=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jE++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Io,this.side=Fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gp,this.blendDst=_p,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lu,this.stencilZFail=lu,this.stencilZPass=lu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var nr=new L,Xf=new L,kl=new L,Bl=new L,Cr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,t),nr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Xf.copy(e).add(t).multiplyScalar(.5),kl.copy(t).sub(e).normalize(),Bl.copy(this.origin).sub(Xf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(kl),a=Bl.dot(this.direction),c=-Bl.dot(kl),l=Bl.lengthSq(),u=Math.abs(1-o*o),h,d,g,m;if(u>0)if(h=o*c-a,d=o*a-c,m=s*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,g=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),g=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),g=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),g=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-s,-c),s),g=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),g=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),g=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Xf).addScaledVector(kl,d),g}intersectSphere(e,t){if(e.radius<0)return null;nr.subVectors(e.center,this.origin);let i=nr.dot(this.direction),r=nr.dot(nr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,g=e.z-o.z,m=t.x-o.x,x=t.y-o.y,_=t.z-o.z,f=i.x-o.x,S=i.y-o.y,R=i.z-o.z,M=Math.abs(c),P=Math.abs(l),T=Math.abs(u),p,y,b,E,A,C,v,O,B,X,H,J;if(M>=P&&M>=T?(b=c,C=h,B=m,J=f,c>=0?(p=l,y=u,E=d,A=g,v=x,O=_,X=S,H=R):(p=u,y=l,E=g,A=d,v=_,O=x,X=R,H=S)):P>=T?(b=l,C=d,B=x,J=S,l>=0?(p=u,y=c,E=g,A=h,v=_,O=m,X=R,H=f):(p=c,y=u,E=h,A=g,v=m,O=_,X=f,H=R)):(b=u,C=g,B=_,J=R,u>=0?(p=c,y=l,E=h,A=d,v=m,O=x,X=f,H=S):(p=l,y=c,E=d,A=h,v=x,O=m,X=S,H=f)),b===0)return null;let Y=p/b,Z=y/b,he=1/b,ve=E-Y*C,$e=A-Z*C,U=v-Y*B,ne=O-Z*B,pe=X-Y*J,se=H-Z*J,te=pe*ne-se*U,Q=ve*se-$e*pe,Te=U*$e-ne*ve;if(r){if(te<0||Q<0||Te<0)return null}else if((te<0||Q<0||Te<0)&&(te>0||Q>0||Te>0))return null;let Me=te+Q+Te;if(Me===0)return null;let Re=he*(te*C+Q*B+Te*J);return(Me>0?Re<0:Re>0)?null:this.at(Re/Me,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ei=class extends sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=yp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},d_=new lt,cs=new Cr,Vl=new us,f_=new L,zl=new L,Hl=new L,Gl=new L,p_=new L,m_=new L,g_=new L,Wl=new ue,ql=new ue,Xl=new ue,$f=new Mt,$l=new Mt,__=new L,Yl=new L,Nt=class extends On{constructor(e=new Ht,t=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){$l.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&($f.fromBufferAttribute(o[l],t),a?$l.addScaledVector($f,h):$l.addScaledVector($f.sub(i),h))}i.add($l)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vl.copy(i.boundingSphere),Vl.applyMatrix4(s),cs.copy(e.ray).recast(e.near),!(Vl.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Vl,f_)===null||cs.origin.distanceToSquared(f_)>(e.far-e.near)**2))&&(d_.copy(s).invert(),cs.copy(e.ray).applyMatrix4(d_),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let _=d[m],f=o[_.materialIndex],S=Math.max(_.start,g.start),R=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let M=S,P=R;M<P;M+=3){let T=a.getX(M),p=a.getX(M+1),y=a.getX(M+2);r=jl(this,f,e,i,l,u,h,T,p,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let m=Math.max(0,g.start),x=Math.min(a.count,g.start+g.count);for(let _=m,f=x;_<f;_+=3){let S=a.getX(_),R=a.getX(_+1),M=a.getX(_+2);r=jl(this,o,e,i,l,u,h,S,R,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let _=d[m],f=o[_.materialIndex],S=Math.max(_.start,g.start),R=Math.min(c.count,Math.min(_.start+_.count,g.start+g.count));for(let M=S,P=R;M<P;M+=3){let T=M,p=M+1,y=M+2;r=jl(this,f,e,i,l,u,h,T,p,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let m=Math.max(0,g.start),x=Math.min(c.count,g.start+g.count);for(let _=m,f=x;_<f;_+=3){let S=_,R=_+1,M=_+2;r=jl(this,o,e,i,l,u,h,S,R,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function KE(n,e,t,i,r,s,o,a){let c;if(e.side===Un?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Fr,a),c===null)return null;Yl.copy(a),Yl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Yl);return l<t.near||l>t.far?null:{distance:l,point:Yl.clone(),object:n}}function jl(n,e,t,i,r,s,o,a,c,l){n.getVertexAttribute("position",a,zl),n.getVertexAttribute("position",c,Hl),n.getVertexAttribute("position",l,Gl);let u=KE(n,e,t,i,zl,Hl,Gl,__);if(u){let h=new L;_o.getBarycoord(__,zl,Hl,Gl,h),r&&(n.getVertexAttribute("uv",a,Wl),n.getVertexAttribute("uv",c,ql),n.getVertexAttribute("uv",l,Xl),u.uv=new ue().addScaledVector(Wl,h.x).addScaledVector(ql,h.y).addScaledVector(Xl,h.z)),s&&(n.getVertexAttribute("uv1",a,Wl),n.getVertexAttribute("uv1",c,ql),n.getVertexAttribute("uv1",l,Xl),u.uv1=new ue().addScaledVector(Wl,h.x).addScaledVector(ql,h.y).addScaledVector(Xl,h.z)),o&&(n.getVertexAttribute("normal",a,p_),n.getVertexAttribute("normal",c,m_),n.getVertexAttribute("normal",l,g_),u.normal=new L().addScaledVector(p_,h.x).addScaledVector(m_,h.y).addScaledVector(g_,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};_o.getNormal(zl,Hl,Gl,d.normal),u.face=d,u.barycoord=h}return u}var vo=class extends Dn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Xt,u=Xt,h,d){super(null,o,a,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ls=new us,JE=new ue(.5,.5),Kl=new L,Pr=class{constructor(e=new mn,t=new mn,i=new mn,r=new mn,s=new mn,o=new mn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],g=s[7],m=s[8],x=s[9],_=s[10],f=s[11],S=s[12],R=s[13],M=s[14],P=s[15];if(r[0].setComponents(l-o,g-u,f-m,P-S).normalize(),r[1].setComponents(l+o,g+u,f+m,P+S).normalize(),r[2].setComponents(l+a,g+h,f+x,P+R).normalize(),r[3].setComponents(l-a,g-h,f-x,P-R).normalize(),i)r[4].setComponents(c,d,_,M).normalize(),r[5].setComponents(l-c,g-d,f-_,P-M).normalize();else if(r[4].setComponents(l-c,g-d,f-_,P-M).normalize(),t===ai)r[5].setComponents(l+c,g+d,f+_,P+M).normalize();else if(t===uo)r[5].setComponents(c,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=JE.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Kl.x=r.normal.x>0?e.max.x:e.min.x,Kl.y=r.normal.y>0?e.max.y:e.min.y,Kl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},y_=new lt,Su=class n{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];y_.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Pr),i[r].setFromProjectionMatrix(y_,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Pr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var or=class extends sr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eu=new L,Mu=new L,x_=new lt,Ea=new Cr,Jl=new us,Yf=new L,v_=new L,wu=class extends On{constructor(e=new Ht,t=new or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Eu.fromBufferAttribute(t,r-1),Mu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Eu.distanceTo(Mu);e.setAttribute("lineDistance",new ut(i,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jl.copy(i.boundingSphere),Jl.applyMatrix4(r),Jl.radius+=s,e.ray.intersectsSphere(Jl)===!1)return;x_.copy(r).invert(),Ea.copy(e.ray).applyMatrix4(x_);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let g=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=g,_=m-1;x<_;x+=l){let f=u.getX(x),S=u.getX(x+1),R=Zl(this,e,Ea,c,f,S,x);R&&t.push(R)}if(this.isLineLoop){let x=u.getX(m-1),_=u.getX(g),f=Zl(this,e,Ea,c,x,_,m-1);f&&t.push(f)}}else{let g=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=g,_=m-1;x<_;x+=l){let f=Zl(this,e,Ea,c,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=Zl(this,e,Ea,c,m-1,g,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Zl(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(Eu.fromBufferAttribute(a,r),Mu.fromBufferAttribute(a,s),t.distanceSqToSegment(Eu,Mu,Yf,v_)>i)return;Yf.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Yf);if(!(l<e.near||l>e.far))return{distance:l,point:v_.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var b_=new L,S_=new L,Nr=class extends wu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)b_.fromBufferAttribute(t,r),S_.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+b_.distanceTo(S_);e.setAttribute("lineDistance",new ut(i,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Da=class extends Dn{constructor(e=[],t=lr,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},La=class extends Dn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ar=class extends Dn{constructor(e,t,i=Ti,r,s,o,a=Xt,c=Xt,l,u=ki,h=1){if(u!==ki&&u!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new po(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oa=class extends ar{constructor(e,t=Ti,i=lr,r,s,o=Xt,a=Xt,c,l=ki){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ua=class extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mi=class n extends Ht{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,g=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2));function m(x,_,f,S,R,M,P,T,p,y,b){let E=M/p,A=P/y,C=M/2,v=P/2,O=T/2,B=p+1,X=y+1,H=0,J=0,Y=new L;for(let Z=0;Z<X;Z++){let he=Z*A-v;for(let ve=0;ve<B;ve++){let $e=ve*E-C;Y[x]=$e*S,Y[_]=he*R,Y[f]=O,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[_]=0,Y[f]=T>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(ve/p),h.push(1-Z/y),H+=1}}for(let Z=0;Z<y;Z++)for(let he=0;he<p;he++){let ve=d+he+B*Z,$e=d+he+B*(Z+1),U=d+(he+1)+B*(Z+1),ne=d+(he+1)+B*Z;c.push(ve,$e,ne),c.push($e,U,ne),J+=6}a.addGroup(g,J,b),g+=J,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var bo=class n extends Ht{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new L,u=new ue;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let g=i+h/t*r;l.x=e*Math.cos(g),l.y=e*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fa=class n extends Ht{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],g=[],m=0,x=[],_=i/2,f=0;S(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(g,2));function S(){let M=new L,P=new L,T=0,p=(t-e)/i;for(let y=0;y<=s;y++){let b=[],E=y/s,A=E*(t-e)+e;for(let C=0;C<=r;C++){let v=C/r,O=v*c+a,B=Math.sin(O),X=Math.cos(O);P.x=A*B,P.y=-E*i+_,P.z=A*X,h.push(P.x,P.y,P.z),M.set(B,p,X).normalize(),d.push(M.x,M.y,M.z),g.push(v,1-E),b.push(m++)}x.push(b)}for(let y=0;y<r;y++)for(let b=0;b<s;b++){let E=x[b][y],A=x[b+1][y],C=x[b+1][y+1],v=x[b][y+1];(e>0||b!==0)&&(u.push(E,A,v),T+=3),(t>0||b!==s-1)&&(u.push(A,C,v),T+=3)}l.addGroup(f,T,0),f+=T}function R(M){let P=m,T=new ue,p=new L,y=0,b=M===!0?e:t,E=M===!0?1:-1;for(let C=1;C<=r;C++)h.push(0,_*E,0),d.push(0,E,0),g.push(.5,.5),m++;let A=m;for(let C=0;C<=r;C++){let O=C/r*c+a,B=Math.cos(O),X=Math.sin(O);p.x=b*X,p.y=_*E,p.z=b*B,h.push(p.x,p.y,p.z),d.push(0,E,0),T.x=B*.5+.5,T.y=X*.5*E+.5,g.push(T.x,T.y),m++}for(let C=0;C<r;C++){let v=P+C,O=A+C;M===!0?u.push(O,O+1,v):u.push(O+1,O,v),y+=3}l.addGroup(f,y,M===!0?1:2),f+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ql=new L,eu=new L,jf=new L,tu=new _o,hs=class extends Ht{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(oo*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d=new Map,g=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:_,c:f}=tu;if(x.fromBufferAttribute(a,l[0]),_.fromBufferAttribute(a,l[1]),f.fromBufferAttribute(a,l[2]),tu.getNormal(jf),h[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,h[1]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){let R=(S+1)%3,M=h[S],P=h[R],T=tu[u[S]],p=tu[u[R]],y=`${M}_${P}`,b=`${P}_${M}`,E=d.get(b);E?(jf.dot(E.normal)<=s&&(g.push(T.x,T.y,T.z),g.push(p.x,p.y,p.z)),d.set(b,null)):d.has(y)||d.set(y,{index0:l[S],index1:l[R],normal:jf.clone()})}}for(let m of d.values())if(m){let{index0:x,index1:_}=m;Ql.fromBufferAttribute(a,x),eu.fromBufferAttribute(a,_),g.push(Ql.x,Ql.y,Ql.z),g.push(eu.x,eu.y,eu.z)}this.setAttribute("position",new ut(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,g=(o-u)/d;return(r+g)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ue:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,r=[],s=[],o=[],a=new L,c=new lt;for(let g=0;g<=e;g++){let m=g/e;r[g]=this.getTangentAt(m,new L)}s[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let g=1;g<=e;g++){if(s[g]=s[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(r[g-1],r[g]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(rt(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(c.makeRotationAxis(a,m))}o[g].crossVectors(r[g],s[g])}if(t===!0){let g=Math.acos(rt(s[0].dot(s[e]),-1,1));g/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(g=-g);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],g*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},So=class extends Jn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,g=l-this.aY;c=d*u-g*h+this.aX,l=d*h+g*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tu=class extends So{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hp(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,g=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,g*=u,r(o,a,d,g)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var E_=new L,M_=new L,Kf=new Hp,Jf=new Hp,Zf=new Hp,Eo=class extends Jn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(M_.subVectors(r[0],r[1]).add(r[0]),l=M_);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(E_.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=E_),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),g),x=Math.pow(h.distanceToSquared(d),g),_=Math.pow(d.distanceToSquared(u),g);x<1e-4&&(x=1),m<1e-4&&(m=x),_<1e-4&&(_=x),Kf.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,x,_),Jf.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,x,_),Zf.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,x,_)}else this.curveType==="catmullrom"&&(Kf.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Jf.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Zf.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(Kf.calc(c),Jf.calc(c),Zf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function w_(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function ZE(n,e){let t=1-n;return t*t*e}function QE(n,e){return 2*(1-n)*n*e}function eM(n,e){return n*n*e}function Ta(n,e,t,i){return ZE(n,e)+QE(n,t)+eM(n,i)}function tM(n,e){let t=1-n;return t*t*t*e}function nM(n,e){let t=1-n;return 3*t*t*n*e}function iM(n,e){return 3*(1-n)*n*n*e}function rM(n,e){return n*n*n*e}function Aa(n,e,t,i,r){return tM(n,e)+nM(n,t)+iM(n,i)+rM(n,r)}var ka=class extends Jn{constructor(e=new ue,t=new ue,i=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ue){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Aa(e,r.x,s.x,o.x,a.x),Aa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Au=class extends Jn{constructor(e=new L,t=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Aa(e,r.x,s.x,o.x,a.x),Aa(e,r.y,s.y,o.y,a.y),Aa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ba=class extends Jn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Iu=class extends Jn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends Jn{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ta(e,r.x,s.x,o.x),Ta(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Jn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ta(e,r.x,s.x,o.x),Ta(e,r.y,s.y,o.y),Ta(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(w_(a,c.x,l.x,u.x,h.x),w_(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ue().fromArray(r))}return this}},rp=Object.freeze({__proto__:null,ArcCurve:Tu,CatmullRomCurve3:Eo,CubicBezierCurve:ka,CubicBezierCurve3:Au,EllipseCurve:So,LineCurve:Ba,LineCurve3:Iu,QuadraticBezierCurve:Va,QuadraticBezierCurve3:za,SplineCurve:Ha}),Ru=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rp[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new rp[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ga=class extends Ru{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ba(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Va(this.currentPoint.clone(),new ue(e,t),new ue(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new ka(this.currentPoint.clone(),new ue(e,t),new ue(i,r),new ue(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ha(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new So(e,t,i,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mo=class extends Ga{constructor(e){super(e),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Ga().fromJSON(r))}return this}};function sM(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=My(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=uM(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let u=a,h=c;for(let d=t;d<r;d+=t){let g=n[d],m=n[d+1];g<a&&(a=g),m<c&&(c=m),g>u&&(u=g),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Wa(s,o,t,a,c,l,0),o}function My(n,e,t,i,r){let s;if(r===bM(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=T_(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=T_(o/i|0,n[o],n[o+1],s);return s&&wo(s,s.next)&&(Xa(s),s=s.next),s}function ds(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(wo(t,t.next)||qt(t.prev,t,t.next)===0)){if(Xa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Wa(n,e,t,i,r,s,o){if(!n)return;!o&&s&&mM(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?aM(n,i,r,s):oM(n)){e.push(c.i,n.i,l.i),Xa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=cM(ds(n),e),Wa(n,e,t,i,r,s,2)):o===2&&lM(n,e,t,i,r,s):Wa(ds(n),e,t,i,r,s,1);break}}}function oM(n){let e=n.prev,t=n,i=n.next;if(qt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),h=Math.min(a,c,l),d=Math.max(r,s,o),g=Math.max(a,c,l),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=g&&Ma(r,a,s,c,o,l,m.x,m.y)&&qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function aM(n,e,t,i){let r=n.prev,s=n,o=n.next;if(qt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,d=o.y,g=Math.min(a,c,l),m=Math.min(u,h,d),x=Math.max(a,c,l),_=Math.max(u,h,d),f=sp(g,m,e,t,i),S=sp(x,_,e,t,i),R=n.prevZ,M=n.nextZ;for(;R&&R.z>=f&&M&&M.z<=S;){if(R.x>=g&&R.x<=x&&R.y>=m&&R.y<=_&&R!==r&&R!==o&&Ma(a,u,c,h,l,d,R.x,R.y)&&qt(R.prev,R,R.next)>=0||(R=R.prevZ,M.x>=g&&M.x<=x&&M.y>=m&&M.y<=_&&M!==r&&M!==o&&Ma(a,u,c,h,l,d,M.x,M.y)&&qt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;R&&R.z>=f;){if(R.x>=g&&R.x<=x&&R.y>=m&&R.y<=_&&R!==r&&R!==o&&Ma(a,u,c,h,l,d,R.x,R.y)&&qt(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;M&&M.z<=S;){if(M.x>=g&&M.x<=x&&M.y>=m&&M.y<=_&&M!==r&&M!==o&&Ma(a,u,c,h,l,d,M.x,M.y)&&qt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function cM(n,e){let t=n;do{let i=t.prev,r=t.next.next;!wo(i,r)&&Ty(i,t,t.next,r)&&qa(i,r)&&qa(r,i)&&(e.push(i.i,t.i,r.i),Xa(t),Xa(t.next),t=n=r),t=t.next}while(t!==n);return ds(t)}function lM(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yM(o,a)){let c=Ay(o,a);o=ds(o,o.next),c=ds(c,c.next),Wa(o,e,t,i,r,s,0),Wa(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function uM(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=My(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(_M(l))}r.sort(hM);for(let s=0;s<r.length;s++)t=dM(r[s],t);return t}function hM(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function dM(n,e){let t=fM(n,e);if(!t)return e;let i=Ay(t,n);return ds(i,i.next),ds(t,t.next)}function fM(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(wo(n,t))return t;do{if(wo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&wy(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);qa(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&pM(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function pM(n,e){return qt(n.prev,n,e.prev)<0&&qt(e.next,n,n.next)<0}function mM(n,e,t,i){let r=n;do r.z===0&&(r.z=sp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,gM(r)}function gM(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function sp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function _M(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function wy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ma(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&wy(n,e,t,i,r,s,o,a)}function yM(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!xM(n,e)&&(qa(n,e)&&qa(e,n)&&vM(n,e)&&(qt(n.prev,n,e.prev)||qt(n,e.prev,e))||wo(n,e)&&qt(n.prev,n,n.next)>0&&qt(e.prev,e,e.next)>0)}function qt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function wo(n,e){return n.x===e.x&&n.y===e.y}function Ty(n,e,t,i){let r=iu(qt(n,e,t)),s=iu(qt(n,e,i)),o=iu(qt(t,i,n)),a=iu(qt(t,i,e));return!!(r!==s&&o!==a||r===0&&nu(n,t,e)||s===0&&nu(n,i,e)||o===0&&nu(t,n,i)||a===0&&nu(t,e,i))}function nu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function iu(n){return n>0?1:n<0?-1:0}function xM(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ty(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function qa(n,e){return qt(n.prev,n,n.next)<0?qt(n,e,n.next)>=0&&qt(n,n.prev,e)>=0:qt(n,e,n.prev)<0||qt(n,n.next,e)<0}function vM(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ay(n,e){let t=op(n.i,n.x,n.y),i=op(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function T_(n,e,t,i){let r=op(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Xa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function op(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bM(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var ap=class{static triangulate(e,t,i=2){return sM(e,t,i)}},co=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];A_(e),I_(i,e);let o=e.length;t.forEach(A_);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,I_(i,t[c]);let a=ap.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function A_(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function I_(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var $a=class n extends Ht{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=rt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new L,d=new ue,g=new L,m=new L,x=new L,_=0,f=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:_=e[S+1].x-e[S].x,f=e[S+1].y-e[S].y,g.x=f*1,g.y=-_,g.z=f*0,x.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:_=e[S+1].x-e[S].x,f=e[S+1].y-e[S].y,g.x=f*1,g.y=-_,g.z=f*0,m.copy(g),g.x+=x.x,g.y+=x.y,g.z+=x.z,g.normalize(),c.push(g.x,g.y,g.z),x.copy(m)}for(let S=0;S<=t;S++){let R=i+S*u*r,M=Math.sin(R),P=Math.cos(R);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*M,h.y=e[T].y,h.z=e[T].x*P,o.push(h.x,h.y,h.z),d.x=S/t,d.y=T/(e.length-1),a.push(d.x,d.y);let p=c[3*T+0]*M,y=c[3*T+1],b=c[3*T+0]*P;l.push(p,y,b)}}for(let S=0;S<t;S++)for(let R=0;R<e.length-1;R++){let M=R+S*e.length,P=M,T=M+e.length,p=M+e.length+1,y=M+1;s.push(P,T,y),s.push(p,y,T)}this.setIndex(s),this.setAttribute("position",new ut(o,3)),this.setAttribute("uv",new ut(a,2)),this.setAttribute("normal",new ut(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var yn=class n extends Ht{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,d=t/c,g=[],m=[],x=[],_=[];for(let f=0;f<u;f++){let S=f*d-o;for(let R=0;R<l;R++){let M=R*h-s;m.push(M,-S,0),x.push(0,0,1),_.push(R/a),_.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<a;S++){let R=S+l*f,M=S+l*(f+1),P=S+1+l*(f+1),T=S+1+l*f;g.push(R,M,T),g.push(M,P,T)}this.setIndex(g),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ya=class n extends Ht{constructor(e=new Mo([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(s,3)),this.setAttribute("uv",new ut(o,2));function l(u){let h=r.length/3,d=u.extractPoints(t),g=d.shape,m=d.holes;co.isClockWise(g)===!1&&(g=g.reverse());for(let _=0,f=m.length;_<f;_++){let S=m[_];co.isClockWise(S)===!0&&(m[_]=S.reverse())}let x=co.triangulateShape(g,m);for(let _=0,f=m.length;_<f;_++){let S=m[_];g=g.concat(S)}for(let _=0,f=g.length;_<f;_++){let S=g[_];r.push(S.x,S.y,0),s.push(0,0,1),o.push(S.x,S.y)}for(let _=0,f=x.length;_<f;_++){let S=x[_],R=S[0]+h,M=S[1]+h,P=S[2]+h;i.push(R,M,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return SM(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function SM(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var ja=class n extends Ht{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new L,d=new L,g=[],m=[],x=[],_=[];for(let f=0;f<=i;f++){let S=[],R=f/i,M=o+R*a,P=e*Math.cos(M),T=Math.sqrt(e*e-P*P),p=0;f===0&&o===0?p=.5/t:f===i&&c===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){let b=y/t,E=r+b*s;h.x=-T*Math.cos(E),h.y=P,h.z=T*Math.sin(E),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),_.push(b+p,1-R),S.push(l++)}u.push(S)}for(let f=0;f<i;f++)for(let S=0;S<t;S++){let R=u[f][S+1],M=u[f][S],P=u[f+1][S],T=u[f+1][S+1];(f!==0||o>0)&&g.push(R,M,T),(f!==i-1||c<Math.PI)&&g.push(M,P,T)}this.setIndex(g),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ka=class n extends Ht{constructor(e=new za(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new ue,u=new L,h=[],d=[],g=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(g,2));function x(){for(let R=0;R<t;R++)_(R);_(s===!1?t:0),S(),f()}function _(R){u=e.getPointAt(R/t,u);let M=o.normals[R],P=o.binormals[R];for(let T=0;T<=r;T++){let p=T/r*Math.PI*2,y=Math.sin(p),b=-Math.cos(p);c.x=b*M.x+y*P.x,c.y=b*M.y+y*P.y,c.z=b*M.z+y*P.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function f(){for(let R=1;R<=t;R++)for(let M=1;M<=r;M++){let P=(r+1)*(R-1)+(M-1),T=(r+1)*R+(M-1),p=(r+1)*R+M,y=(r+1)*(R-1)+M;m.push(P,T,y),m.push(T,p,y)}}function S(){for(let R=0;R<=t;R++)for(let M=0;M<=r;M++)l.x=R/t,l.y=M/r,g.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new rp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ys(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(R_(r))r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(R_(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Tn(n){let e={};for(let t=0;t<n.length;t++){let i=ys(n[t]);for(let r in i)e[r]=i[r]}return e}function R_(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function EM(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Ch={clone:ys,merge:Tn},MM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=MM,this.fragmentShader=wM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=EM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ke().setHex(r.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(r.value);break;case"v3":this.uniforms[i].value=new L().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Mt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new lt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cu=class extends li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dr=class extends sr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ja=class extends Dr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pu=class extends sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nu=class extends sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function io(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ru(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Lr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Du=class extends Lr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tp,endingEnd:tp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case np:s=e,a=2*t-i;break;case ip:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case np:o=e,c=2*i-t;break;case ip:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,g=this._weightNext,m=(i-t)/(r-t),x=m*m,_=x*m,f=-d*_+2*d*x-d*m,S=(1+d)*_+(-1.5-2*d)*x+(-.5+d)*m+1,R=(-1-g)*_+(1.5+g)*x+.5*m,M=g*_-g*x;for(let P=0;P!==a;++P)s[P]=f*o[u+P]+S*o[l+P]+R*o[c+P]+M*o[h+P];return s}},Lu=class extends Lr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[c+d]*u;return s}},Ou=class extends Lr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Uu=class extends Lr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-t)/(r-t),x=1-m;for(let _=0;_!==a;++_)s[_]=o[l+_]*x+o[c+_]*m;return s}let d=a*2,g=e-1;for(let m=0;m!==a;++m){let x=o[l+m],_=o[c+m],f=g*d+m*2,S=h[f],R=h[f+1],M=e*d+m*2,P=u[M],T=u[M+1],p=AM(i,t,S,P,r);s[m]=Iy(p,x,R,T,_)}return s}};function Iy(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function TM(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function AM(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=Iy(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=TM(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Zn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),ru(e.settings)&&(i.settings={inTangents:io(e.settings.inTangents,Array),outTangents:io(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Uu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case yu:t=this.InterpolantFactoryMethodLinear;break;case cu:t=this.InterpolantFactoryMethodSmooth;break;case ep:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return yu;case this.InterpolantFactoryMethodSmooth:return cu;case this.InterpolantFactoryMethodBezier:return ep}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;ru(this.settings)&&(C_(this.settings.inTangents,e),C_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;ru(this.settings)&&(P_(this.settings.inTangents,e),P_(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Ye("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ye("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&_E(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Ye("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===cu,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*i,d=h-i,g=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[g+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let g=0;g!==i;++g)t[d+g]=t[h+g]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,ru(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function C_(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function P_(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=yu;var Or=class extends Zn{constructor(e,t,i){super(e,t,i)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=Ia;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Fu=class extends Zn{constructor(e,t,i,r){super(e,t,i,r)}};Fu.prototype.ValueTypeName="color";var ku=class extends Zn{constructor(e,t,i,r){super(e,t,i,r)}};ku.prototype.ValueTypeName="number";var Bu=class extends Lr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Nn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Za=class extends Zn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Bu(this.times,this.values,this.getValueSize(),e)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends Zn{constructor(e,t,i){super(e,t,i)}};Ur.prototype.ValueTypeName="string";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=Ia;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Vu=class extends Zn{constructor(e,t,i,r){super(e,t,i,r)}};Vu.prototype.ValueTypeName="vector";var zu=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let g=l[h],m=l[h+1];if(g.global&&(g.lastIndex=0),g.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ry=new zu,Hu=class{constructor(e){this.manager=e!==void 0?e:Ry,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qa=class extends On{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ec=class extends Qa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qf=new lt,N_=new L,D_=new L,Gu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;N_.setFromMatrixPosition(e.matrixWorld),t.position.copy(N_),D_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(D_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Qf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Qf,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===uo||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Qf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},su=new L,ou=new Nn,Fi=new L,tc=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(su,ou,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ou,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(su,ou,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ou,Fi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ar=new L,L_=new ue,O_=new ue,Pn=class extends tc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,L_,O_),t.subVectors(O_,L_)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fs=class extends tc{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cp=class extends Gu{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nc=class extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new cp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ro=-90,so=1,cr=class extends On{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pn(ro,so,e,t);r.layers=this.layers,this.add(r);let s=new Pn(ro,so,e,t);s.layers=this.layers,this.add(s);let o=new Pn(ro,so,e,t);o.layers=this.layers,this.add(o);let a=new Pn(ro,so,e,t);a.layers=this.layers,this.add(a);let c=new Pn(ro,so,e,t);c.layers=this.layers,this.add(c);let l=new Pn(ro,so,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,g),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wu=class extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wp="\\[\\]\\.:\\/",IM=new RegExp("["+Wp+"]","g"),qp="[^"+Wp+"]",RM="[^"+Wp.replace("\\.","")+"]",CM=/((?:WC+[\/:])*)/.source.replace("WC",qp),PM=/(WCOD+)?/.source.replace("WCOD",RM),NM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qp),DM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qp),LM=new RegExp("^"+CM+PM+NM+DM+"$"),OM=["material","materials","bones","map"],au=["__proto__","constructor","prototype"],lp=class{constructor(e,t,i){let r=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(IM,"")}static parseTrackName(e){let t=LM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);OM.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(au.includes(i)||au.includes(t.objectIndex)||au.includes(r)||au.includes(s)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=lp;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c3=new Float32Array(1);var U_=new lt,ic=class{constructor(e,t,i=0,r=1/0){this.ray=new Cr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return U_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(U_),this}intersectObject(e,t=!0,i=[]){return up(e,this,i,t),i.sort(F_),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)up(e[r],this,i,t);return i.sort(F_),i}};function F_(n,e){return n.distance-e.distance}function up(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)up(s[o],e,t,!0)}}var To=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=rt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var hp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var rc=class extends Si{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Xp(n,e,t,i){let r=UM(i);switch(t){case Pp:return n*e;case Dp:return n*e/r.components*r.byteLength;case ju:return n*e/r.components*r.byteLength;case Br:return n*e*2/r.components*r.byteLength;case Ku:return n*e*2/r.components*r.byteLength;case Np:return n*e*3/r.components*r.byteLength;case ei:return n*e*4/r.components*r.byteLength;case Ju:return n*e*4/r.components*r.byteLength;case cc:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uc:case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qu:case th:return Math.max(n,16)*Math.max(e,8)/4;case Zu:case eh:return Math.max(n,8)*Math.max(e,8)/2;case nh:case ih:case sh:case oh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rh:case dc:case ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ph:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case mh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case yh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sh:case Eh:case Mh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wh:case Th:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fc:case Ah:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function UM(n){switch(n){case zn:case Ap:return{byteLength:1,components:1};case Co:case Ip:case Fn:return{byteLength:2,components:1};case $u:case Yu:return{byteLength:2,components:4};case Ti:case Xu:case Hn:return{byteLength:4,components:1};case Rp:case Cp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function WM(n){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,d=u.byteLength,g=n.createBuffer();n.bindBuffer(l,g),n.bufferData(l,u,h),c.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,u){let h=l.array,d=l.updateRanges;if(n.bindBuffer(u,c),d.length===0)n.bufferSubData(u,0,h);else{d.sort(r);let g=0;for(let m=1;m<d.length;m++){let x=d[g],_=d[m];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++g,d[g]=_)}d.length=g+1;for(let m=0,x=d.length;m<x;m++){let _=d[m];n.bufferSubData(u,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:s,remove:o,update:a}}var qM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,XM=`#ifdef USE_ALPHAHASH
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
#endif`,$M=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,YM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,KM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JM=`#ifdef USE_AOMAP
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
#endif`,ZM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,QM=`#ifdef USE_BATCHING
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
#endif`,ew=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rw=`#ifdef USE_IRIDESCENCE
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
#endif`,sw=`#ifdef USE_BUMPMAP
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
#endif`,ow=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,aw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pw=`#define PI 3.141592653589793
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
} // validated`,mw=`vec3 transformedNormal = objectNormal;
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
#endif`,gw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_w=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vw="gl_FragColor = linearToOutputTexel( gl_FragColor );",bw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sw=`#ifdef USE_ENVMAP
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
#endif`,Ew=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mw=`#ifdef USE_ENVMAP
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
#endif`,ww=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tw=`#ifdef USE_ENVMAP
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
#endif`,Aw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pw=`#ifdef USE_GRADIENTMAP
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
}`,Nw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ow=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Uw=`#ifdef USE_ANISOTROPY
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
#endif`,Fw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zw=`PhysicalMaterial material;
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
#endif`,Hw=`uniform sampler2D dfgLUT;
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
}`,Gw=`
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
#endif`,Ww=`#if defined( RE_IndirectDiffuse )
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
#endif`,qw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$w=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eT=`#if defined( USE_POINTS_UV )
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
#endif`,tT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rT=`#if defined( USE_MORPHCOLORS )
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
#endif`,sT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oT=`#ifdef USE_MORPHTARGETS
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
#endif`,aT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fT=`#ifdef USE_NORMALMAP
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
#endif`,pT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_T=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ST=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ET=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,MT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,RT=`float getShadowMask() {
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
}`,CT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PT=`#ifdef USE_SKINNING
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
#endif`,NT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DT=`#ifdef USE_SKINNING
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
#endif`,LT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,OT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,UT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kT=`#ifdef USE_TRANSMISSION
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
#endif`,BT=`#ifdef USE_TRANSMISSION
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
#endif`,VT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,WT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qT=`uniform sampler2D t2D;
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
}`,XT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$T=`uniform float backgroundBlurriness;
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
}`,YT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KT=`#include <common>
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
}`,JT=`#if DEPTH_PACKING == 3200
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
}`,ZT=`#define DISTANCE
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
}`,QT=`#define DISTANCE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,s1=`uniform vec3 diffuse;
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
}`,o1=`#define LAMBERT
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
}`,a1=`#define LAMBERT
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
}`,c1=`#define MATCAP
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
}`,l1=`#define MATCAP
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
}`,u1=`#define NORMAL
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
}`,h1=`#define NORMAL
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
}`,d1=`#define PHONG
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
}`,f1=`#define PHONG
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
}`,p1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,g1=`#define TOON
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
}`,_1=`#define TOON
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
}`,y1=`uniform float size;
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
}`,b1=`uniform vec3 color;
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
}`,S1=`uniform float rotation;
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
}`,E1=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:qM,alphahash_pars_fragment:XM,alphamap_fragment:$M,alphamap_pars_fragment:YM,alphatest_fragment:jM,alphatest_pars_fragment:KM,aomap_fragment:JM,aomap_pars_fragment:ZM,batching_pars_vertex:QM,batching_vertex:ew,begin_vertex:tw,beginnormal_vertex:nw,bsdfs:iw,iridescence_fragment:rw,bumpmap_pars_fragment:sw,clipping_planes_fragment:ow,clipping_planes_pars_fragment:aw,clipping_planes_pars_vertex:cw,clipping_planes_vertex:lw,color_fragment:uw,color_pars_fragment:hw,color_pars_vertex:dw,color_vertex:fw,common:pw,defaultnormal_vertex:mw,displacementmap_pars_vertex:gw,displacementmap_vertex:_w,emissivemap_fragment:yw,emissivemap_pars_fragment:xw,colorspace_fragment:vw,colorspace_pars_fragment:bw,envmap_fragment:Sw,envmap_common_pars_fragment:Ew,envmap_pars_fragment:Mw,envmap_pars_vertex:ww,envmap_physical_pars_fragment:Uw,envmap_vertex:Tw,fog_vertex:Aw,fog_pars_vertex:Iw,fog_fragment:Rw,fog_pars_fragment:Cw,gradientmap_pars_fragment:Pw,lightmap_pars_fragment:Nw,lights_lambert_fragment:Dw,lights_lambert_pars_fragment:Lw,lights_pars_begin:Ow,lights_toon_fragment:Fw,lights_toon_pars_fragment:kw,lights_phong_fragment:Bw,lights_phong_pars_fragment:Vw,lights_physical_fragment:zw,lights_physical_pars_fragment:Hw,lights_fragment_begin:Gw,lights_fragment_maps:Ww,lights_fragment_end:qw,lightprobes_pars_fragment:Xw,logdepthbuf_fragment:$w,logdepthbuf_pars_fragment:Yw,logdepthbuf_pars_vertex:jw,logdepthbuf_vertex:Kw,map_fragment:Jw,map_pars_fragment:Zw,map_particle_fragment:Qw,map_particle_pars_fragment:eT,metalnessmap_fragment:tT,metalnessmap_pars_fragment:nT,morphinstance_vertex:iT,morphcolor_vertex:rT,morphnormal_vertex:sT,morphtarget_pars_vertex:oT,morphtarget_vertex:aT,normal_fragment_begin:cT,normal_fragment_maps:lT,normal_pars_fragment:uT,normal_pars_vertex:hT,normal_vertex:dT,normalmap_pars_fragment:fT,clearcoat_normal_fragment_begin:pT,clearcoat_normal_fragment_maps:mT,clearcoat_pars_fragment:gT,iridescence_pars_fragment:_T,opaque_fragment:yT,packing:xT,premultiplied_alpha_fragment:vT,project_vertex:bT,dithering_fragment:ST,dithering_pars_fragment:ET,roughnessmap_fragment:MT,roughnessmap_pars_fragment:wT,shadowmap_pars_fragment:TT,shadowmap_pars_vertex:AT,shadowmap_vertex:IT,shadowmask_pars_fragment:RT,skinbase_vertex:CT,skinning_pars_vertex:PT,skinning_vertex:NT,skinnormal_vertex:DT,specularmap_fragment:LT,specularmap_pars_fragment:OT,tonemapping_fragment:UT,tonemapping_pars_fragment:FT,transmission_fragment:kT,transmission_pars_fragment:BT,uv_pars_fragment:VT,uv_pars_vertex:zT,uv_vertex:HT,worldpos_vertex:GT,background_vert:WT,background_frag:qT,backgroundCube_vert:XT,backgroundCube_frag:$T,cube_vert:YT,cube_frag:jT,depth_vert:KT,depth_frag:JT,distance_vert:ZT,distance_frag:QT,equirect_vert:e1,equirect_frag:t1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:r1,meshbasic_frag:s1,meshlambert_vert:o1,meshlambert_frag:a1,meshmatcap_vert:c1,meshmatcap_frag:l1,meshnormal_vert:u1,meshnormal_frag:h1,meshphong_vert:d1,meshphong_frag:f1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:_1,points_vert:y1,points_frag:x1,shadow_vert:v1,shadow_frag:b1,sprite_vert:S1,sprite_frag:E1},xs=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Da(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Mi(5,5,5),s=new li({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:ps});s.uniforms.tEquirect.value=t;let o=new Nt(r,s),a=t.minFilter;return t.minFilter===wi&&(t.minFilter=_n),new cr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Dh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cr(1,10,null),this._boxMesh=new Nt(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===lr||e.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Py(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cy(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Py(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lh(n,e,t){return new xs(n,{minFilter:wi,generateMipmaps:e,type:Fn,colorSpace:Ra,depthBuffer:t})}function Do(n,e,t){return new li({name:n,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:Un,blending:ps,depthTest:!1,depthWrite:!1})}function Cy(n){return Do(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Py(n){return Do(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var M1=256,Ny=256,w1=512,jp=class{constructor(e){this._cubeMapGenerator=new Dh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(pc(6/s),16),M1),a=Math.min(2*o,Ny),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Lh(o,!1,!1),i.texture.minFilter=_n);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=T1());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===lr||e.mapping===kr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(pc(r),Ny),w1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function T1(){return Do("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Gi={basic:{uniforms:Tn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Tn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Tn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Tn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Tn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Tn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Tn([Ae.points,Ae.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Tn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Tn([Ae.common,Ae.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Tn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Tn([Ae.sprite,Ae.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Tn([Ae.common,Ae.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Tn([Ae.lights,Ae.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Gi.physical={uniforms:Tn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Ph={r:0,b:0,g:0},A1=new lt,Zy=new et;Zy.set(-1,0,0,0,1,0,0,0,1);function I1(n,e,t,i,r,s){let o=new Ke(0),a=r===!0?0:1,c,l,u=null,h=0,d=null,g=new WeakMap,m=null;function x(P){let T=P.isScene===!0?P.background:null;if(T&&T.isTexture){let p=T.mapping;(p===lr||p===kr||p===oc||p===ac)&&P.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=_(P):T=e.get(T)}return T}function _(P){let T=P.background,p=g.get(P);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(P,p));let y=P.backgroundBlurriness;if(p.texture!==T||p.version!==T.pmremVersion||p.blurriness!==y){let b=T.image;if(!(b&&(T.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;m===null&&(m=new jp(n)),p.renderTarget=m.fromTexture(T,y,p.renderTarget),p.texture!==T&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),T.addEventListener("dispose",p.onTextureDispose),p.texture=T),p.version=T.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function f(P){let T=!1,p=x(P);p===null?R(o,a):p&&p.isColor&&(R(p,1),T=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(P,T){let p=x(T);p&&p.isCubeTexture?(l===void 0&&(l=new Nt(new Mi(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:ys(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(A1.makeRotationFromEuler(T.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Zy),l.material.toneMapped=dt.getTransfer(p.colorSpace)!==Et,(u!==p||h!==p.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=p,h=p.version,d=n.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new Nt(new yn(2,2),new li({name:"BackgroundMaterial",uniforms:ys(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=dt.getTransfer(p.colorSpace)!==Et,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||h!==p.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=p,h=p.version,d=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function R(P,T){P.getRGB(Ph,Gp(n)),t.buffers.color.setClear(Ph.r,Ph.g,Ph.b,T,s)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(P,T=1){o.set(P),a=T,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(P){a=P,R(o,a)},render:f,addToRenderList:S,dispose:M}}function R1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(A,C,v,O,B){let X=!1,H=h(A,O,v,C);s!==H&&(s=H,l(s.object)),X=g(A,O,v,B),X&&m(A,O,v,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(A,C,v,O),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(A){return n.bindVertexArray(A)}function u(A){return n.deleteVertexArray(A)}function h(A,C,v,O){let B=O.wireframe===!0,X=i[C.id];X===void 0&&(X={},i[C.id]=X);let H=A.isInstancedMesh===!0?A.id:0,J=X[H];J===void 0&&(J={},X[H]=J);let Y=J[v.id];Y===void 0&&(Y={},J[v.id]=Y);let Z=Y[B];return Z===void 0&&(Z=d(c()),Y[B]=Z),Z}function d(A){let C=[],v=[],O=[];for(let B=0;B<t;B++)C[B]=0,v[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:v,attributeDivisors:O,object:A,attributes:{},index:null}}function g(A,C,v,O){let B=s.attributes,X=C.attributes,H=0,J=v.getAttributes();for(let Y in J)if(J[Y].location>=0){let he=B[Y],ve=X[Y];if(ve===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(ve=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(ve=A.instanceColor)),he===void 0||he.attribute!==ve||ve&&he.data!==ve.data)return!0;H++}return s.attributesNum!==H||s.index!==O}function m(A,C,v,O){let B={},X=C.attributes,H=0,J=v.getAttributes();for(let Y in J)if(J[Y].location>=0){let he=X[Y];he===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(he=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(he=A.instanceColor));let ve={};ve.attribute=he,he&&he.data&&(ve.data=he.data),B[Y]=ve,H++}s.attributes=B,s.attributesNum=H,s.index=O}function x(){let A=s.newAttributes;for(let C=0,v=A.length;C<v;C++)A[C]=0}function _(A){f(A,0)}function f(A,C){let v=s.newAttributes,O=s.enabledAttributes,B=s.attributeDivisors;v[A]=1,O[A]===0&&(n.enableVertexAttribArray(A),O[A]=1),B[A]!==C&&(n.vertexAttribDivisor(A,C),B[A]=C)}function S(){let A=s.newAttributes,C=s.enabledAttributes;for(let v=0,O=C.length;v<O;v++)C[v]!==A[v]&&(n.disableVertexAttribArray(v),C[v]=0)}function R(A,C,v,O,B,X,H){H===!0?n.vertexAttribIPointer(A,C,v,B,X):n.vertexAttribPointer(A,C,v,O,B,X)}function M(A,C,v,O){x();let B=O.attributes,X=v.getAttributes(),H=C.defaultAttributeValues;for(let J in X){let Y=X[J];if(Y.location>=0){let Z=B[J];if(Z===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor)),Z!==void 0){let he=Z.normalized,ve=Z.itemSize,$e=e.get(Z);if($e===void 0)continue;let U=$e.buffer,ne=$e.type,pe=$e.bytesPerElement,se=ne===n.INT||ne===n.UNSIGNED_INT||Z.gpuType===Xu;if(Z.isInterleavedBufferAttribute){let te=Z.data,Q=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Te=Z.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let Me=0;Me<Y.locationSize;Me++)f(Y.location+Me,te.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Me=0;Me<Y.locationSize;Me++)_(Y.location+Me);n.bindBuffer(n.ARRAY_BUFFER,U);for(let Me=0;Me<Y.locationSize;Me++)R(Y.location+Me,ve/Y.locationSize,ne,he,Q*pe,(Te+ve/Y.locationSize*Me)*pe,se)}else{if(Z.isInstancedBufferAttribute){for(let te=0;te<Y.locationSize;te++)f(Y.location+te,Z.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let te=0;te<Y.locationSize;te++)_(Y.location+te);n.bindBuffer(n.ARRAY_BUFFER,U);for(let te=0;te<Y.locationSize;te++)R(Y.location+te,ve/Y.locationSize,ne,he,ve*pe,ve/Y.locationSize*te*pe,se)}}else if(H!==void 0){let he=H[J];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(Y.location,he);break;case 3:n.vertexAttrib3fv(Y.location,he);break;case 4:n.vertexAttrib4fv(Y.location,he);break;default:n.vertexAttrib1fv(Y.location,he)}}}}S()}function P(){b();for(let A in i){let C=i[A];for(let v in C){let O=C[v];for(let B in O){let X=O[B];for(let H in X)u(X[H].object),delete X[H];delete O[B]}}delete i[A]}}function T(A){if(i[A.id]===void 0)return;let C=i[A.id];for(let v in C){let O=C[v];for(let B in O){let X=O[B];for(let H in X)u(X[H].object),delete X[H];delete O[B]}}delete i[A.id]}function p(A){for(let C in i){let v=i[C];for(let O in v){let B=v[O];if(B[A.id]===void 0)continue;let X=B[A.id];for(let H in X)u(X[H].object),delete X[H];delete B[A.id]}}}function y(A){for(let C in i){let v=i[C],O=A.isInstancedMesh===!0?A.id:0,B=v[O];if(B!==void 0){for(let X in B){let H=B[X];for(let J in H)u(H[J].object),delete H[J];delete B[X]}delete v[O],Object.keys(v).length===0&&delete i[C]}}}function b(){E(),o=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:_,disableUnusedAttributes:S}}function C1(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let g=0;g<u;g++)d+=l[g];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function P1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(p){return!(p!==ei&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let y=p===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==zn&&p!==Hn&&!y&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:M,maxSamples:P,samples:T}}function N1(n){let e=this,t=null,i=0,r=!1,s=!1,o=new mn,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let g=h.length!==0||d||i!==0||r;return r=d,i=h.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,g){let m=h.clippingPlanes,x=h.clipIntersection,_=h.clipShadows,f=n.get(h);if(!r||m===null||m.length===0||s&&!_)s?u(null):l();else{let S=s?0:i,R=S*4,M=f.clippingState||null;c.value=M,M=u(m,d,R,g);for(let P=0;P!==R;++P)M[P]=t[P];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,g,m){let x=h!==null?h.length:0,_=null;if(x!==0){if(_=c.value,m!==!0||_===null){let f=g+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(_===null||_.length<f)&&(_=new Float32Array(f));for(let R=0,M=g;R!==x;++R,M+=4)o.copy(h[R]).applyMatrix4(S,a),o.normal.toArray(_,M),_[M+3]=o.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}var Dy=256,D1=3,L1=20,Qy=256,ex=16,O1=3,U1=new L,F1=new Ke,No=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=U1}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,g=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(F1));let _=new cr(i,r,u);return _.position.copy(a),_.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=g,c.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dy,pc(e))}_fromTexture(e,t){e.mapping===lr||e.mapping===kr?this._setSize(e.image.length===0?Dy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Lh(e,!1,!1),i=Math.log2(e)-D1;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=k1(),this._integrationMaterial=B1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ex);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-O1)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Qy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=V1());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function k1(){return Do("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qy}u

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
	`)}function B1(){return Do("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ex}},`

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
	`)}function V1(){return Do("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function z1(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,g=!1){return d==null?null:g?o(d):s(d)}function s(d){if(d&&d.isTexture){let g=d.mapping;if(g===oc||g===ac)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new xs(m.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,m=g===oc||g===ac,x=g===lr||g===kr;if(m||x){let _=t.get(d),f=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new No(n)),_=m?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{let S=d.image;return m&&S&&S.height>0||x&&S&&c(S)?(i===null&&(i=new No(n)),_=m?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",u),_.texture):null}}}return d}function a(d,g){return g===oc?d.mapping=lr:g===ac&&(d.mapping=kr),d}function c(d){let g=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&g++;return g===m}function l(d){let g=d.target;g.removeEventListener("dispose",l);let m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function u(d){let g=d.target;g.removeEventListener("dispose",u);let m=t.get(g);m!==void 0&&(t.delete(g),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function H1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ci("WebGLRenderer: "+i+" extension not supported."),r}}}function G1(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);let x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let _ in x)e.update(x[_],n.ARRAY_BUFFER)}function h(m){let x=m.index,_=m.attributes.position,f=0;if(_===void 0)return;let S=x!==null?x.count:_.count-1,R=_.count>=65535?xo:yo,M=new R(Math.ceil(S/3)*6,1),P=M.array;if(x!==null){let p=x.array;f=x.version;for(let y=0,b=0;y<S;y+=3){let E=p[y+0],A=p[y+1],C=p[y+2];P[b++]=E,P[b++]=A,P[b++]=A,P[b++]=C,P[b++]=C,P[b++]=E}}else{f=_.version;for(let p=0,y=0;p<S;p+=3){let b=p+0,E=p+1,A=p+2;P[y++]=b,P[y++]=E,P[y++]=E,P[y++]=A,P[y++]=A,P[y++]=b}}M.version=f;let T=s.get(m);T&&e.remove(T),s.set(m,M)}function d(m){let x=s.get(m);if(x){let _=m.index;_!==null&&x.version<_.version&&h(m)}else h(m);return s.get(m)}function g(){for(let m in r){let x=r[m].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:d,dispose:g}}function W1(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function l(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,h*o,g),t.update(d,i,g))}function u(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,g);let x=0;for(let _=0;_<g;_++)x+=d[_];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function q1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function X1(n,e,t){let i=new WeakMap,r=new Mt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let b=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],R=0;g===!0&&(R=1),m===!0&&(R=2),x===!0&&(R=3);let M=a.attributes.position.count*R,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*P*4*h),p=new Na(T,M,P,h);p.type=Hn,p.needsUpdate=!0;let y=R*4;for(let E=0;E<h;E++){let A=_[E],C=f[E],v=S[E],O=M*P*4*E;for(let B=0;B<A.count;B++){let X=B*y;g===!0&&(r.fromBufferAttribute(A,B),T[O+X+0]=r.x,T[O+X+1]=r.y,T[O+X+2]=r.z,T[O+X+3]=0),m===!0&&(r.fromBufferAttribute(C,B),T[O+X+4]=r.x,T[O+X+5]=r.y,T[O+X+6]=r.z,T[O+X+7]=0),x===!0&&(r.fromBufferAttribute(v,B),T[O+X+8]=r.x,T[O+X+9]=r.y,T[O+X+10]=r.z,T[O+X+11]=v.itemSize===4?r.w:1)}}d={count:h,texture:p,size:new ue(M,P)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let x=0;x<l.length;x++)g+=l[x];let m=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function $1(n,e,t,i,r){let s=new WeakMap;function o(l){let u=r.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let g=l.skeleton;s.get(g)!==u&&(g.update(),s.set(g,u))}return d}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Y1={[xp]:"LINEAR_TONE_MAPPING",[vp]:"REINHARD_TONE_MAPPING",[bp]:"CINEON_TONE_MAPPING",[Ro]:"ACES_FILMIC_TONE_MAPPING",[Ep]:"AGX_TONE_MAPPING",[Mp]:"NEUTRAL_TONE_MAPPING",[Sp]:"CUSTOM_TONE_MAPPING"};function j1(n,e,t,i,r,s){let o=new Ln(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Ht;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));let h=new Cu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Nt(u,h),g=new fs(-1,1,1,-1,0,1),m=null,x=null,_=!1,f,S=null,R=[],M=!1,P=performance.now();this.setSize=function(T,p){o.setSize(T,p),a!==null&&a.setSize(T,p),c!==null&&c.setSize(T,p);for(let y=0;y<R.length;y++){let b=R[y];b.setSize&&b.setSize(T,p)}},this.setEffects=function(T){R=T,M=R.length>0&&R[0].isRenderPass===!0;let p=o.width,y=o.height;R.length>0&&a===null&&(a=new Ln(p,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),c=new Ln(p,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&R.some(E=>E.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new ar(p,y),s===!0&&(l.format=zi,l.type=gs)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let E=0;E<R.length;E++){let A=R[E];A.setSize&&A.setSize(p,y),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(T,p){if(_||T.toneMapping===Qn&&R.length===0)return!1;if(S=p,p!==null){let y=p.width,b=p.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return M===!1&&T.setRenderTarget(o),f=T.toneMapping,T.toneMapping=Qn,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=f,_=!0;let p=performance.now(),y=(p-P)/1e3;P=p;let b=o,E=a;for(let A=0;A<R.length;A++){let C=R[A];C.enabled!==!1&&(C.render(T,E,b,y),C.needsSwap!==!1&&(b=E,E=E===a?c:a))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,h.defines={},dt.getTransfer(m)===Et&&(h.defines.SRGB_TRANSFER="");let A=Y1[x];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,T.setRenderTarget(S),T.render(d,g),S=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var tx=new Dn,nx=new ar(1,1),ix=new Oa(1),rx=new Na,sx=new bu,ox=new Da,Ly=[],Oy=[],Uy=new Float32Array(16),Fy=new Float32Array(9),ky=new Float32Array(4);function Lo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Ly[r];if(s===void 0&&(s=new Float32Array(r),Ly[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function rn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Uh(n,e){let t=Oy[e];t===void 0&&(t=new Int32Array(e),Oy[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function K1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function J1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function Z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function Q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function eA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,i))return;ky.set(i),n.uniformMatrix2fv(this.addr,!1,ky),sn(t,i)}}function tA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,i))return;Fy.set(i),n.uniformMatrix3fv(this.addr,!1,Fy),sn(t,i)}}function nA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,i))return;Uy.set(i),n.uniformMatrix4fv(this.addr,!1,Uy),sn(t,i)}}function iA(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function sA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function oA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function aA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function lA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function uA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function Fh(n){return n.version===0&&(n.compareFunction=Up,n.needsUpdate=!0),n}function hA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Fh(nx):s=tx,t.setTexture2D(e||s,r)}function dA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||sx,r)}function fA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Fh(ix):s=ox,t.setTextureCube(e||s,r)}function pA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||rx,r)}function mA(n){switch(n){case 5126:return K1;case 35664:return J1;case 35665:return Z1;case 35666:return Q1;case 35674:return eA;case 35675:return tA;case 35676:return nA;case 5124:case 35670:return iA;case 35667:case 35671:return rA;case 35668:case 35672:return sA;case 35669:case 35673:return oA;case 5125:return aA;case 36294:return cA;case 36295:return lA;case 36296:return uA;case 35678:case 36198:case 36298:case 36306:case 35682:return hA;case 35679:case 36299:case 36307:return dA;case 35680:case 36300:case 36308:case 36293:return fA;case 36289:case 36303:case 36311:case 36292:return pA}}function gA(n,e){n.uniform1fv(this.addr,e)}function _A(n,e){let t=Lo(e,this.size,2);n.uniform2fv(this.addr,t)}function yA(n,e){let t=Lo(e,this.size,3);n.uniform3fv(this.addr,t)}function xA(n,e){let t=Lo(e,this.size,4);n.uniform4fv(this.addr,t)}function vA(n,e){let t=Lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bA(n,e){let t=Lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function SA(n,e){let t=Lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function EA(n,e){n.uniform1iv(this.addr,e)}function MA(n,e){n.uniform2iv(this.addr,e)}function wA(n,e){n.uniform3iv(this.addr,e)}function TA(n,e){n.uniform4iv(this.addr,e)}function AA(n,e){n.uniform1uiv(this.addr,e)}function IA(n,e){n.uniform2uiv(this.addr,e)}function RA(n,e){n.uniform3uiv(this.addr,e)}function CA(n,e){n.uniform4uiv(this.addr,e)}function PA(n,e,t){let i=this.cache,r=e.length,s=Uh(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Fh(nx):o=tx;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function NA(n,e,t){let i=this.cache,r=e.length,s=Uh(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||sx,s[o])}function DA(n,e,t){let i=this.cache,r=e.length,s=Uh(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Fh(ix):o=ox;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function LA(n,e,t){let i=this.cache,r=e.length,s=Uh(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||rx,s[o])}function OA(n){switch(n){case 5126:return gA;case 35664:return _A;case 35665:return yA;case 35666:return xA;case 35674:return vA;case 35675:return bA;case 35676:return SA;case 5124:case 35670:return EA;case 35667:case 35671:return MA;case 35668:case 35672:return wA;case 35669:case 35673:return TA;case 5125:return AA;case 36294:return IA;case 36295:return RA;case 36296:return CA;case 35678:case 36198:case 36298:case 36306:case 35682:return PA;case 35679:case 36299:case 36307:return NA;case 35680:case 36300:case 36308:case 36293:return DA;case 36289:case 36303:case 36311:case 36292:return LA}}var Kp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mA(t.type)}},Jp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OA(t.type)}},Zp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},$p=/(\w+)(\])?(\[|\.)?/g;function By(n,e){n.seq.push(e),n.map[e.id]=e}function UA(n,e,t){let i=n.name,r=i.length;for($p.lastIndex=0;;){let s=$p.exec(i),o=$p.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){By(t,l===void 0?new Kp(a,n,e):new Jp(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Zp(a),By(t,h)),t=h}}}var Po=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);UA(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Vy(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var FA=37297,kA=0;function BA(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var zy=new et;function VA(n){dt._getMatrix(zy,dt.workingColorSpace,n);let e=`mat3( ${zy.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Ca:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hy(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+BA(n.getShaderSource(e),a)}else return s}function zA(n,e){let t=VA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var HA={[xp]:"Linear",[vp]:"Reinhard",[bp]:"Cineon",[Ro]:"ACESFilmic",[Ep]:"AgX",[Mp]:"Neutral",[Sp]:"Custom"};function GA(n,e){let t=HA[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nh=new L;function WA(){dt.getLuminanceCoefficients(Nh);let n=Nh.x.toFixed(4),e=Nh.y.toFixed(4),t=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gc).join(`
`)}function XA(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $A(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function gc(n){return n!==""}function Gy(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wy(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var YA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qp(n){return n.replace(YA,jA)}function jA(n,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qp(t)}var KA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qy(n){return n.replace(KA,JA)}function JA(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xy(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ZA={[sc]:"SHADOWMAP_TYPE_PCF",[Ao]:"SHADOWMAP_TYPE_VSM"};function QA(n){return ZA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eI={[kr]:"ENVMAP_MODE_REFRACTION"};function tI(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":eI[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nI={[yp]:"ENVMAP_BLENDING_MULTIPLY",[sy]:"ENVMAP_BLENDING_MIX",[oy]:"ENVMAP_BLENDING_ADD"};function iI(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":nI[n.combine]||"ENVMAP_BLENDING_NONE"}function rI(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=QA(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=tI(t),h=iI(t),d=qA(t),g=XA(s),m=r.createProgram(),x,_,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gc).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gc).join(`
`),_.length>0&&(_+=`
`)):(x=[Xy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gc).join(`
`),_=[Xy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?at.tonemapping_pars_fragment:"",t.toneMapping!==Qn?GA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,zA("linearToOutputTexel",t.outputColorSpace),WA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gc).join(`
`)),o=Qp(o),o=Gy(o,t),o=Wy(o,t),a=Qp(a),a=Gy(a,t),a=Wy(a,t),o=qy(o),a=qy(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",t.glslVersion===kp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let S=f+x+o,R=f+_+a,M=Vy(r,r.VERTEX_SHADER,S),P=Vy(r,r.FRAGMENT_SHADER,R);r.attachShader(m,M),r.attachShader(m,P),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(E){if(n.debug.checkShaderErrors){let A=r.getProgramInfoLog(m)||"",C=r.getShaderInfoLog(M)||"",v=r.getShaderInfoLog(P)||"",O=A.trim(),B=C.trim(),X=v.trim(),H=!0,J=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,M,P);else{let Y=Hy(r,M,"vertex"),Z=Hy(r,P,"fragment");Ye("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+Y+`
`+Z)}else O!==""?qe("WebGLProgram: Program Info Log:",O):(B===""||X==="")&&(J=!1);J&&(E.diagnostics={runnable:H,programLog:O,vertexShader:{log:B,prefix:x},fragmentShader:{log:X,prefix:_}})}r.deleteShader(M),r.deleteShader(P),p=new Po(r,m),y=$A(r,m)}let p;this.getUniforms=function(){return p===void 0&&T(this),p};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(m,FA)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=P,this}var sI=0,em=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new tm(e),t.set(e,i)),i}},tm=class{constructor(e){this.id=sI++,this.code=e,this.usedTimes=0}};function oI(n){return n===Br||n===dc||n===fc}function aI(n,e,t,i,r,s){let o=new mo,a=new em,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return c.add(p),p===0?"uv":`uv${p}`}function m(p,y,b,E,A,C){let v=E.fog,O=A.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=e.get(p.envMap||B,X),J=d[p.type],Y=i.precision;p.precision!==null&&(Y=i.getMaxPrecision(p.precision),Y!==p.precision&&qe("WebGLProgram.getParameters:",p.precision,"not supported, using",Y,"instead."));let Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,he=Z!==void 0?Z.length:0,ve=0;O.morphAttributes.position!==void 0&&(ve=1),O.morphAttributes.normal!==void 0&&(ve=2),O.morphAttributes.color!==void 0&&(ve=3);let $e,U,ne,pe;if(J){let Ee=Gi[J];$e=Ee.vertexShader,U=Ee.fragmentShader}else{$e=p.vertexShader,U=p.fragmentShader;let Ee=a.getVertexShaderStage(p),it=a.getFragmentShaderStage(p);a.update(p,Ee,it),ne=Ee.id,pe=it.id}let se=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),Q=A.isInstancedMesh===!0,Te=A.isBatchedMesh===!0,Me=!!p.map,Re=!!p.matcap,Qe=!!H,Pe=Qe&&H.isPMREMTexture===!0,St=!!p.aoMap,Ue=!!p.lightMap,xt=!!p.bumpMap&&p.wireframe===!1,Ve=!!p.normalMap,je=!!p.displacementMap,Ze=!!p.emissiveMap,wt=!!p.metalnessMap,We=!!p.roughnessMap,st=p.anisotropy>0,k=p.clearcoat>0,Vn=p.diffuseRoughness>0,Tt=p.dispersion>0,ie=p.retroreflectivity>0,K=p.iridescence>0,ze=p.sheen>0,de=p.transmission>0,_e=st&&!!p.anisotropyMap,N=k&&!!p.clearcoatMap,w=k&&!!p.clearcoatNormalMap,V=k&&!!p.clearcoatRoughnessMap,oe=Vn&&!!p.diffuseRoughnessMap,ee=K&&!!p.iridescenceMap,fe=K&&!!p.iridescenceThicknessMap,me=ze&&!!p.sheenColorMap,W=ze&&!!p.sheenRoughnessMap,q=!!p.specularMap,ce=!!p.specularColorMap,Se=!!p.specularIntensityMap,D=de&&!!p.transmissionMap,$=de&&!!p.thicknessMap,re=!!p.gradientMap,le=!!p.alphaMap,ge=p.alphaTest>0,we=!!p.alphaHash,He=!!p.extensions,ae=Qn;p.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ae=n.toneMapping);let nt=Pe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Oe={shaderID:J,shaderType:p.type,shaderName:p.name,vertexShader:$e,fragmentShader:U,defines:p.defines,customVertexShaderID:ne,customFragmentShaderID:pe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Y,batching:Te,batchingColor:Te&&A._colorsTexture!==null,instancing:Q,instancingColor:Q&&A.instanceColor!==null,instancingMorph:Q&&A.morphTexture!==null,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Me,matcap:Re,envMap:Qe,envMapMode:Qe&&H.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?nt.length-1:null,envMapSize:Pe?nt[0].width:null,aoMap:St,lightMap:Ue,bumpMap:xt,normalMap:Ve,displacementMap:je,emissiveMap:Ze,normalMapObjectSpace:Ve&&p.normalMapType===ly,normalMapTangentSpace:Ve&&p.normalMapType===Ih,packedNormalMap:Ve&&p.normalMapType===Ih&&oI(p.normalMap.format),metalnessMap:wt,roughnessMap:We,anisotropy:st,anisotropyMap:_e,clearcoat:k,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:Vn,diffuseRoughnessMap:oe,dispersion:Tt,retroreflection:ie,iridescence:K,iridescenceMap:ee,iridescenceThicknessMap:fe,sheen:ze,sheenColorMap:me,sheenRoughnessMap:W,specularMap:q,specularColorMap:ce,specularIntensityMap:Se,transmission:de,transmissionMap:D,thicknessMap:$,gradientMap:re,opaque:p.transparent===!1&&p.blending===Io&&p.alphaToCoverage===!1,alphaMap:le,alphaTest:ge,alphaHash:we,combine:p.combine,mapUv:Me&&g(p.map.channel),aoMapUv:St&&g(p.aoMap.channel),lightMapUv:Ue&&g(p.lightMap.channel),bumpMapUv:xt&&g(p.bumpMap.channel),normalMapUv:Ve&&g(p.normalMap.channel),displacementMapUv:je&&g(p.displacementMap.channel),emissiveMapUv:Ze&&g(p.emissiveMap.channel),metalnessMapUv:wt&&g(p.metalnessMap.channel),roughnessMapUv:We&&g(p.roughnessMap.channel),anisotropyMapUv:_e&&g(p.anisotropyMap.channel),clearcoatMapUv:N&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:w&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:me&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:W&&g(p.sheenRoughnessMap.channel),specularMapUv:q&&g(p.specularMap.channel),specularColorMapUv:ce&&g(p.specularColorMap.channel),specularIntensityMapUv:Se&&g(p.specularIntensityMap.channel),transmissionMapUv:D&&g(p.transmissionMap.channel),thicknessMapUv:$&&g(p.thicknessMap.channel),alphaMapUv:le&&g(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ve||st),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!O.attributes.uv&&(Me||le),fog:!!v,useFog:p.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&Ve===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:te,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ve,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Me&&p.map.isVideoTexture===!0&&dt.getTransfer(p.map.colorSpace)===Et,decodeVideoTextureEmissive:Ze&&p.emissiveMap.isVideoTexture===!0&&dt.getTransfer(p.emissiveMap.colorSpace)===Et,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ui,flipSided:p.side===Un,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:He&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&p.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function x(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let b in p.defines)y.push(b),y.push(p.defines[b]);return p.isRawShaderMaterial===!1&&(_(y,p),f(y,p)),y.push(p.customProgramCacheKey),y.join()}function _(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function f(p,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function S(p){let y=d[p.type],b;if(y){let E=Gi[y];b=Ch.clone(E.uniforms)}else b=p.uniforms;return b}function R(p,y){let b=u.get(y);return b!==void 0?++b.usedTimes:(b=new rI(n,y,p,r),l.push(b),u.set(y,b)),b}function M(p){if(--p.usedTimes===0){let y=l.indexOf(p);l[y]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function P(p){a.remove(p)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:S,acquireProgram:R,releaseProgram:M,releaseShaderCache:P,programs:l,dispose:T}}function cI(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function lI(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function $y(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yy(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function a(d,g,m,x,_,f){let S=n[e];return S===void 0?(S={id:d.id,object:d,geometry:g,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:_,group:f},n[e]=S):(S.id=d.id,S.object=d,S.geometry=g,S.material=m,S.materialVariant=o(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=_,S.group=f),e++,S}function c(d,g,m,x,_,f,S){S.reversedDepth===!0&&(_=-_);let R=a(d,g,m,x,_,f);m.transmission>0?i.push(R):m.transparent===!0?r.push(R):t.push(R)}function l(d,g,m,x,_,f){let S=a(d,g,m,x,_,f);m.transmission>0?i.unshift(S):m.transparent===!0?r.unshift(S):t.unshift(S)}function u(d,g){t.length>1&&t.sort(d||lI),i.length>1&&i.sort(g||$y),r.length>1&&r.sort(g||$y)}function h(){for(let d=e,g=n.length;d<g;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:h,sort:u}}function uI(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Yy,n.set(i,[o])):r>=s.length?(o=new Yy,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function hI(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ke};break;case"SpotLight":t={position:new L,direction:new L,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function dI(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var fI=0;function pI(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function mI(n){let e=new hI,t=dI(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new L,s=new lt,o=new lt;function a(l){let u=0,h=0,d=0,g=0,m=0,x=0,_=0,f=0,S=0,R=0,M=0,P=0,T=0,p=0,y=0,b=0;l.sort(pI);for(let A=0,C=l.length;A<C;A++){let v=l[A],O=v.color,B=v.intensity,X=v.distance,H=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===Br?H=v.shadow.map.texture:H=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)u+=O.r*B,h+=O.g*B,d+=O.b*B;else if(v.isSunLight){let J=e.get(v);if(J.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let Y=v.shadow,Z=t.get(v);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=Z,i.sunShadowMap[m]=H;let he=Y.getViewportCount();for(let ve=0;ve<he;ve++)i.sunShadowMatrix[x+ve]=Y.getMatrix(ve),i.sunShadowCascade[x+ve]=Y._cascadeData[ve];x+=he,m++}i.sun[g]=J,g++}else if(v.isDirectionalLight){let J=e.get(v);if(J.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let Y=v.shadow,Z=t.get(v);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,i.directionalShadow[_]=Z,i.directionalShadowMap[_]=H,i.directionalShadowMatrix[_]=v.shadow.matrix,P++}i.directional[_]=J,_++}else if(v.isSpotLight){let J=e.get(v);J.position.setFromMatrixPosition(v.matrixWorld),J.color.copy(O).multiplyScalar(B),J.distance=X,J.coneCos=Math.cos(v.angle),J.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),J.decay=v.decay,i.spot[S]=J;let Y=v.shadow;if(v.map&&(i.spotLightMap[y]=v.map,y++,Y.updateMatrices(v),v.castShadow&&b++),i.spotLightMatrix[S]=Y.matrix,v.castShadow){let Z=t.get(v);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,i.spotShadow[S]=Z,i.spotShadowMap[S]=H,p++}S++}else if(v.isRectAreaLight){let J=e.get(v);J.color.copy(O).multiplyScalar(B),J.halfWidth.set(v.width*.5,0,0),J.halfHeight.set(0,v.height*.5,0),i.rectArea[R]=J,R++}else if(v.isPointLight){let J=e.get(v);if(J.color.copy(v.color).multiplyScalar(v.intensity),J.distance=v.distance,J.decay=v.decay,v.castShadow){let Y=v.shadow,Z=t.get(v);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,Z.shadowCameraNear=Y.camera.near,Z.shadowCameraFar=Y.camera.far,i.pointShadow[f]=Z,i.pointShadowMap[f]=H,i.pointShadowMatrix[f]=v.shadow.matrix,T++}i.point[f]=J,f++}else if(v.isHemisphereLight){let J=e.get(v);J.skyColor.copy(v.color).multiplyScalar(B),J.groundColor.copy(v.groundColor).multiplyScalar(B),i.hemi[M]=J,M++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let E=i.hash;(E.sunLength!==g||E.directionalLength!==_||E.pointLength!==f||E.spotLength!==S||E.rectAreaLength!==R||E.hemiLength!==M||E.numSunShadows!==m||E.numDirectionalShadows!==P||E.numPointShadows!==T||E.numSpotShadows!==p||E.numSpotMaps!==y)&&(i.sun.length=g,i.directional.length=_,i.spot.length=S,i.rectArea.length=R,i.point.length=f,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+y-b,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=b,E.sunLength=g,E.directionalLength=_,E.pointLength=f,E.spotLength=S,E.rectAreaLength=R,E.hemiLength=M,E.numSunShadows=m,E.numDirectionalShadows=P,E.numPointShadows=T,E.numSpotShadows=p,E.numSpotMaps=y,i.version=fI++)}function c(l,u){let h=0,d=0,g=0,m=0,x=0,_=0,f=u.matrixWorldInverse;for(let S=0,R=l.length;S<R;S++){let M=l[S];if(M.isSunLight){let P=i.sun[h];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(f),h++}else if(M.isDirectionalLight){let P=i.directional[d];P.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(f),d++}else if(M.isSpotLight){let P=i.spot[m];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(f),P.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(f),m++}else if(M.isRectAreaLight){let P=i.rectArea[x];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(f),o.identity(),s.copy(M.matrixWorld),s.premultiply(f),o.extractRotation(s),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let P=i.point[g];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(f),g++}else if(M.isHemisphereLight){let P=i.hemi[_];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(f),_++}}}return{setup:a,setupView:c,state:i}}function jy(n){let e=new mI(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function c(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function gI(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new jy(n),e.set(r,[a])):s>=o.length?(a=new jy(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var _I=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yI=`uniform sampler2D shadow_pass;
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
}`,xI=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],vI=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Ky=new lt,mc=new L,Yp=new L;function bI(n,e,t){let i=new Pr,r=new ue,s=new ue,o=new Mt,a=new Pu,c=new Nu,l={},u=t.maxTextureSize,h={[Fr]:Un,[Un]:Fr,[ui]:ui},d=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:_I,fragmentShader:yI}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let m=new Ht;m.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Nt(m,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let f=this.type;this.render=function(T,p,y){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;this.type===V_&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sc);let b=n.getRenderTarget(),E=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(ps),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let v=f!==this.type;v&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=T.length;O<B;O++){let X=T[O],H=X.shadow;if(H===void 0){qe("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let J=H.getFrameExtents();r.multiply(J),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/J.x),r.x=s.x*J.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/J.y),r.y=s.y*J.y,H.mapSize.y=s.y));let Y=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||v===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ao){if(X.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ln(r.x,r.y,{format:Br,type:Fn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new ar(r.x,r.y,Hn),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=ki,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Xt,H.map.depthTexture.magFilter=Xt}else X.isPointLight?(H.map=new xs(r.x),H.map.depthTexture=new Oa(r.x,Ti)):(H.map=new Ln(r.x,r.y),H.map.depthTexture=new ar(r.x,r.y,Ti)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=ki,this.type===sc?(H.map.depthTexture.compareFunction=Y?Op:Lp,H.map.depthTexture.minFilter=_n,H.map.depthTexture.magFilter=_n):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Xt,H.map.depthTexture.magFilter=Xt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let Z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,y);let he=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let ve=0;ve<Z;ve++){let $e=H.getCamera(ve);if(X.isPointLight){let U=H.camera,ne=H.matrix,pe=X.distance||U.far;pe!==U.far&&(U.far=pe,U.updateProjectionMatrix()),mc.setFromMatrixPosition(X.matrixWorld),U.position.copy(mc),Yp.copy(U.position),Yp.add(xI[ve]),U.up.copy(vI[ve]),U.lookAt(Yp),U.updateMatrixWorld(),ne.makeTranslation(-mc.x,-mc.y,-mc.z),Ky.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ky,U.coordinateSystem,U.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ve),n.clear();else{ve===0&&(n.setRenderTarget(H.map),n.clear());let U=H.getViewport(ve);o.set(s.x*U.x,s.y*U.y,s.x*U.z,s.y*U.w),C.viewport(o)}i=H.getFrustum(ve),M(p,y,$e,X,he,this.type)}H.isPointLightShadow!==!0&&this.type===Ao&&S(H,y),H.needsUpdate=!1}f=this.type,_.needsUpdate=!1,n.setRenderTarget(b,E,A)};function S(T,p){let y=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ln(r.x,r.y,{format:Br,type:Fn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(p,null,y,d,x,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(p,null,y,g,x,null)}function R(T,p,y,b){let E=null,A=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)E=A;else if(E=y.isPointLight===!0?c:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let C=E.uuid,v=p.uuid,O=l[C];O===void 0&&(O={},l[C]=O);let B=O[v];B===void 0&&(B=E.clone(),O[v]=B,p.addEventListener("dispose",P)),E=B}if(E.visible=p.visible,E.wireframe=p.wireframe,b===Ao?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:h[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let C=n.properties.get(E);C.light=y}return E}function M(T,p,y,b,E,A){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===Ao)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let O=e.update(T),B=T.material;if(Array.isArray(B)){let X=O.groups;for(let H=0,J=X.length;H<J;H++){let Y=X[H],Z=B[Y.materialIndex];if(Z&&Z.visible){let he=R(T,Z,b,A);T.onBeforeShadow(n,T,p,y,O,he,Y),n.renderBufferDirect(y,null,O,he,T,Y),T.onAfterShadow(n,T,p,y,O,he,Y)}}}else if(B.visible){let X=R(T,B,b,A);T.onBeforeShadow(n,T,p,y,O,X,null),n.renderBufferDirect(y,null,O,X,T,null),T.onAfterShadow(n,T,p,y,O,X,null)}}let v=T.children;for(let O=0,B=v.length;O<B;O++)M(v[O],p,y,b,E,A)}function P(T){T.target.removeEventListener("dispose",P);for(let y in l){let b=l[y],E=T.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function SI(n,e){function t(){let D=!1,$=new Mt,re=null,le=new Mt(0,0,0,0);return{setMask:function(ge){re!==ge&&!D&&(n.colorMask(ge,ge,ge,ge),re=ge)},setLocked:function(ge){D=ge},setClear:function(ge,we,He,ae,nt){nt===!0&&(ge*=ae,we*=ae,He*=ae),$.set(ge,we,He,ae),le.equals($)===!1&&(n.clearColor(ge,we,He,ae),le.copy($))},reset:function(){D=!1,re=null,le.set(-1,0,0,0)}}}function i(){let D=!1,$=!1,re=null,le=null,ge=null;return{setReversed:function(we){if($!==we){let He=e.get("EXT_clip_control");we?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),$=we;let ae=ge;ge=null,this.setClear(ae)}},getReversed:function(){return $},setTest:function(we){we?te(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(we){re!==we&&!D&&(n.depthMask(we),re=we)},setFunc:function(we){if($&&(we=vy[we]),le!==we){switch(we){case uu:n.depthFunc(n.NEVER);break;case hu:n.depthFunc(n.ALWAYS);break;case du:n.depthFunc(n.LESS);break;case lo:n.depthFunc(n.LEQUAL);break;case fu:n.depthFunc(n.EQUAL);break;case pu:n.depthFunc(n.GEQUAL);break;case mu:n.depthFunc(n.GREATER);break;case gu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=we}},setLocked:function(we){D=we},setClear:function(we){ge!==we&&(ge=we,$&&(we=1-we),n.clearDepth(we))},reset:function(){D=!1,re=null,le=null,ge=null,$=!1}}}function r(){let D=!1,$=null,re=null,le=null,ge=null,we=null,He=null,ae=null,nt=null;return{setTest:function(Oe){D||(Oe?te(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(Oe){$!==Oe&&!D&&(n.stencilMask(Oe),$=Oe)},setFunc:function(Oe,Ee,it){(re!==Oe||le!==Ee||ge!==it)&&(n.stencilFunc(Oe,Ee,it),re=Oe,le=Ee,ge=it)},setOp:function(Oe,Ee,it){(we!==Oe||He!==Ee||ae!==it)&&(n.stencilOp(Oe,Ee,it),we=Oe,He=Ee,ae=it)},setLocked:function(Oe){D=Oe},setClear:function(Oe){nt!==Oe&&(n.clearStencil(Oe),nt=Oe)},reset:function(){D=!1,$=null,re=null,le=null,ge=null,we=null,He=null,ae=null,nt=null}}}let s=new t,o=new i,a=new r,c={},l=new WeakMap,u={},h={},d={},g=new WeakMap,m=[],x=null,_=!1,f=null,S=null,R=null,M=null,P=null,T=null,p=null,y=new Ke(0,0,0),b=0,E=!1,A=null,C=null,v=null,O=null,B=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=J>=2);let Z=null,he={},ve=n.getParameter(n.SCISSOR_BOX),$e=n.getParameter(n.VIEWPORT),U=new Mt().fromArray(ve),ne=new Mt().fromArray($e);function pe(D,$,re,le){let ge=new Uint8Array(4),we=n.createTexture();n.bindTexture(D,we),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<re;He++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D($+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return we}let se={};se[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),se[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),se[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(lo),Ve(!1),je(dp),te(n.CULL_FACE),Ue(ps);function te(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Q(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Te(D,$){return D===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===$&&d[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),d[n.DRAW_FRAMEBUFFER]=$,d[n.READ_FRAMEBUFFER]=$,!0):d[D]===$?!1:(n.bindFramebuffer(D,$),d[D]=$,!0)}function Me(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),d[D]||null}function Re(D,$){let re=m,le=!1;if(D){re=g.get($),re===void 0&&(re=[],g.set($,re));let ge=D.textures;if(re.length!==ge.length||re[0]!==n.COLOR_ATTACHMENT0){for(let we=0,He=ge.length;we<He;we++)re[we]=n.COLOR_ATTACHMENT0+we;re.length=ge.length,le=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,le=!0);le&&n.drawBuffers(re)}function Qe(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let Pe={[ms]:n.FUNC_ADD,[H_]:n.FUNC_SUBTRACT,[G_]:n.FUNC_REVERSE_SUBTRACT};Pe[W_]=n.MIN,Pe[q_]=n.MAX;let St={[X_]:n.ZERO,[$_]:n.ONE,[Y_]:n.SRC_COLOR,[gp]:n.SRC_ALPHA,[ey]:n.SRC_ALPHA_SATURATE,[Z_]:n.DST_COLOR,[K_]:n.DST_ALPHA,[j_]:n.ONE_MINUS_SRC_COLOR,[_p]:n.ONE_MINUS_SRC_ALPHA,[Q_]:n.ONE_MINUS_DST_COLOR,[J_]:n.ONE_MINUS_DST_ALPHA,[ty]:n.CONSTANT_COLOR,[ny]:n.ONE_MINUS_CONSTANT_COLOR,[iy]:n.CONSTANT_ALPHA,[ry]:n.ONE_MINUS_CONSTANT_ALPHA};function Ue(D,$,re,le,ge,we,He,ae,nt,Oe){if(D===ps){_===!0&&(Q(n.BLEND),_=!1);return}if(_===!1&&(te(n.BLEND),_=!0),D!==z_){if(D!==f||Oe!==E){if((S!==ms||P!==ms)&&(n.blendEquation(n.FUNC_ADD),S=ms,P=ms),Oe)switch(D){case Io:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fp:n.blendFunc(n.ONE,n.ONE);break;case pp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ye("WebGLState: Invalid blending: ",D);break}else switch(D){case Io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fp:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pp:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mp:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",D);break}R=null,M=null,T=null,p=null,y.set(0,0,0),b=0,f=D,E=Oe}return}ge=ge||$,we=we||re,He=He||le,($!==S||ge!==P)&&(n.blendEquationSeparate(Pe[$],Pe[ge]),S=$,P=ge),(re!==R||le!==M||we!==T||He!==p)&&(n.blendFuncSeparate(St[re],St[le],St[we],St[He]),R=re,M=le,T=we,p=He),(ae.equals(y)===!1||nt!==b)&&(n.blendColor(ae.r,ae.g,ae.b,nt),y.copy(ae),b=nt),f=D,E=!1}function xt(D,$){D.side===ui?Q(n.CULL_FACE):te(n.CULL_FACE);let re=D.side===Un;$&&(re=!re),Ve(re),D.blending===Io&&D.transparent===!1?Ue(ps):Ue(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let le=D.stencilWrite;a.setTest(le),le&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),wt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(D){A!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),A=D)}function je(D){D!==k_?(te(n.CULL_FACE),D!==C&&(D===dp?n.cullFace(n.BACK):D===B_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),C=D}function Ze(D){D!==v&&(H&&n.lineWidth(D),v=D)}function wt(D,$,re){D?(te(n.POLYGON_OFFSET_FILL),(O!==$||B!==re)&&(O=$,B=re,o.getReversed()&&($=-$,re=-re),n.polygonOffset($,re))):Q(n.POLYGON_OFFSET_FILL)}function We(D){D?te(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function st(D){D===void 0&&(D=n.TEXTURE0+X-1),Z!==D&&(n.activeTexture(D),Z=D)}function k(D,$,re){re===void 0&&(Z===null?re=n.TEXTURE0+X-1:re=Z);let le=he[re];le===void 0&&(le={type:void 0,texture:void 0},he[re]=le),(le.type!==D||le.texture!==$)&&(Z!==re&&(n.activeTexture(re),Z=re),n.bindTexture(D,$||se[D]),le.type=D,le.texture=$)}function Vn(){let D=he[Z];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Tt(){try{n.compressedTexImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function ie(){try{n.compressedTexImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function K(){try{n.texSubImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function ze(){try{n.texSubImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function de(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function N(){try{n.texStorage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function w(){try{n.texStorage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function V(){try{n.texImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function oe(){try{n.texImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function ee(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function fe(D,$){h[D]!==$&&(n.pixelStorei(D,$),h[D]=$)}function me(D){U.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),U.copy(D))}function W(D){ne.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ne.copy(D))}function q(D,$){let re=l.get($);re===void 0&&(re=new WeakMap,l.set($,re));let le=re.get(D);le===void 0&&(le=n.getUniformBlockIndex($,D.name),n.uniformBlockBinding($,le,le),re.set(D,le))}function ce(D,$,re){let ge=l.get($).get(D);c[ge]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,re),c[ge]=re)}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,he={},d={},c={},g=new WeakMap,m=[],x=null,_=!1,f=null,S=null,R=null,M=null,P=null,T=null,p=null,y=new Ke(0,0,0),b=0,E=!1,A=null,C=null,v=null,O=null,B=null,U.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:Q,bindFramebuffer:Te,getBoundFramebuffer:Me,drawBuffers:Re,useProgram:Qe,setBlending:Ue,setMaterial:xt,setFlipSided:Ve,setCullFace:je,setLineWidth:Ze,setPolygonOffset:wt,setScissorTest:We,activeTexture:st,bindTexture:k,unbindTexture:Vn,compressedTexImage2D:Tt,compressedTexImage3D:ie,texImage2D:V,texImage3D:oe,pixelStorei:fe,getParameter:ee,updateUBOMapping:q,uniformBlockBinding:ce,texStorage2D:N,texStorage3D:w,texSubImage2D:K,texSubImage3D:ze,compressedTexSubImage2D:de,compressedTexSubImage3D:_e,scissor:me,viewport:W,reset:Se}}function EI(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,u=new WeakMap,h=new Set,d,g=new WeakMap,m=new Set,x=new FinalizationRegistry(N=>m.delete(N)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(N,w){return _?new OffscreenCanvas(N,w):Pa("canvas")}function S(N,w,V){let oe=1,ee=_e(N);if((ee.width>V||ee.height>V)&&(oe=V/Math.max(ee.width,ee.height)),oe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let fe=Math.floor(oe*ee.width),me=Math.floor(oe*ee.height);d===void 0&&(d=f(fe,me));let W=w?f(fe,me):d;return W.width=fe,W.height=me,W.getContext("2d").drawImage(N,0,0,fe,me),qe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+fe+"x"+me+")."),W}else return"data"in N&&qe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),N;return N}function R(N){return N.type===Hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){n.generateMipmap(N)}function P(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(N,w,V,oe,ee,fe=!1){if(N!==null){if(n[N]!==void 0)return n[N];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let me;oe&&(me=e.get("EXT_texture_norm16"),me||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=w;if(w===n.RED&&(V===n.FLOAT&&(W=n.R32F),V===n.HALF_FLOAT&&(W=n.R16F),V===n.UNSIGNED_BYTE&&(W=n.R8),V===n.UNSIGNED_SHORT&&me&&(W=me.R16_EXT),V===n.SHORT&&me&&(W=me.R16_SNORM_EXT)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(W=n.R8UI),V===n.UNSIGNED_SHORT&&(W=n.R16UI),V===n.UNSIGNED_INT&&(W=n.R32UI),V===n.BYTE&&(W=n.R8I),V===n.SHORT&&(W=n.R16I),V===n.INT&&(W=n.R32I)),w===n.RG&&(V===n.FLOAT&&(W=n.RG32F),V===n.HALF_FLOAT&&(W=n.RG16F),V===n.UNSIGNED_BYTE&&(W=n.RG8),V===n.UNSIGNED_SHORT&&me&&(W=me.RG16_EXT),V===n.SHORT&&me&&(W=me.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(W=n.RG8UI),V===n.UNSIGNED_SHORT&&(W=n.RG16UI),V===n.UNSIGNED_INT&&(W=n.RG32UI),V===n.BYTE&&(W=n.RG8I),V===n.SHORT&&(W=n.RG16I),V===n.INT&&(W=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(W=n.RGB8UI),V===n.UNSIGNED_SHORT&&(W=n.RGB16UI),V===n.UNSIGNED_INT&&(W=n.RGB32UI),V===n.BYTE&&(W=n.RGB8I),V===n.SHORT&&(W=n.RGB16I),V===n.INT&&(W=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),V===n.UNSIGNED_INT&&(W=n.RGBA32UI),V===n.BYTE&&(W=n.RGBA8I),V===n.SHORT&&(W=n.RGBA16I),V===n.INT&&(W=n.RGBA32I)),w===n.RGB&&(V===n.UNSIGNED_SHORT&&me&&(W=me.RGB16_EXT),V===n.SHORT&&me&&(W=me.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(W=n.R11F_G11F_B10F)),w===n.RGBA){let q=fe?Ca:dt.getTransfer(ee);V===n.FLOAT&&(W=n.RGBA32F),V===n.HALF_FLOAT&&(W=n.RGBA16F),V===n.UNSIGNED_BYTE&&(W=q===Et?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&me&&(W=me.RGBA16_EXT),V===n.SHORT&&me&&(W=me.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function p(N,w){let V;return N?w===null||w===Ti||w===gs?V=n.DEPTH24_STENCIL8:w===Hn?V=n.DEPTH32F_STENCIL8:w===Co&&(V=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ti||w===gs?V=n.DEPTH_COMPONENT24:w===Hn?V=n.DEPTH_COMPONENT32F:w===Co&&(V=n.DEPTH_COMPONENT16),V}function y(N,w){return R(N)===!0||N.isFramebufferTexture&&N.minFilter!==Xt&&N.minFilter!==_n?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function b(N){let w=new WeakRef(N);i.get(N).__ref=w,m.add(w),x.register(N,w,w)}function E(N){let w=i.get(N).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function A(N){v(N.target)}function C(N){O(N.target)}function v(N){N.removeEventListener("dispose",A),E(N),X(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function O(N){N.removeEventListener("dispose",C),E(N),J(N)}function B(){for(let N of m){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):v(w))}m.clear(),h.clear()}function X(N){let w=i.get(N);if(w.__webglInit===void 0)return;let V=N.source,oe=g.get(V);if(oe){let ee=oe[w.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&H(N),Object.keys(oe).length===0&&g.delete(V)}i.remove(N)}function H(N){let w=i.get(N);n.deleteTexture(w.__webglTexture);let V=N.source,oe=g.get(V);delete oe[w.__cacheKey],o.memory.textures--}function J(N){let w=i.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=N.depthTexture;if(V&&V.renderTarget===N&&v(V),N.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let fe=0;fe<w.__webglFramebuffer[ee].length;fe++)n.deleteFramebuffer(w.__webglFramebuffer[ee][fe]);else n.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)n.deleteFramebuffer(w.__webglFramebuffer[ee]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let oe=N.textures;for(let ee=0,fe=oe.length;ee<fe;ee++){let me=i.get(oe[ee]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),o.memory.textures--),i.remove(oe[ee])}i.remove(N)}let Y=0;function Z(){Y=0}function he(){return Y}function ve(N){Y=N}function $e(){let N=Y;return N>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),Y+=1,N}function U(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function ne(N,w){let V=i.get(N);if(N.isVideoTexture&&ze(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&V.__version!==N.version){let oe=N.image;if(oe===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(V,N,w);return}}else N.isExternalTexture&&(V.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}function pe(N,w){let V=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){Ue(V,N,w);return}else N.isExternalTexture&&(V.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)}function se(N,w){let V=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){Ue(V,N,w);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)}function te(N,w){let V=i.get(N);if(N.version>0&&V.__version!==N.version){xt(V,N,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)}let Q={[Ir]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[_u]:n.MIRRORED_REPEAT},Te={[Xt]:n.NEAREST,[qu]:n.NEAREST_MIPMAP_NEAREST,[Tp]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[ay]:n.LINEAR_MIPMAP_NEAREST,[wi]:n.LINEAR_MIPMAP_LINEAR},Me={[hy]:n.NEVER,[Up]:n.ALWAYS,[dy]:n.LESS,[Lp]:n.LEQUAL,[fy]:n.EQUAL,[Op]:n.GEQUAL,[py]:n.GREATER,[my]:n.NOTEQUAL};function Re(N,w){let V=w.magFilter,oe=w.minFilter;if(w.type===Hn&&w.format!==ki&&w.format!==zi&&e.has("OES_texture_float_linear")===!1&&((V!==Xt||oe!==Xt&&oe!==qu)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Xt,oe=oe!==Xt&&oe!==_n&&w.mipmaps.length>0?qu:Xt),n.texParameteri(N,n.TEXTURE_WRAP_S,Q[w.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Q[w.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Q[w.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Te[V]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Te[oe]),w.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Me[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Xt||w.minFilter!==Tp&&w.minFilter!==wi||w.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Qe(N,w){let V=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",A),b(w));let oe=w.source,ee=g.get(oe);ee===void 0&&(ee={},g.set(oe,ee));let fe=U(w);if(fe!==N.__cacheKey){ee[fe]===void 0&&(ee[fe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ee[fe].usedTimes++;let me=ee[N.__cacheKey];me!==void 0&&(ee[N.__cacheKey].usedTimes--,me.usedTimes===0&&H(w)),N.__cacheKey=fe,N.__webglTexture=ee[fe].texture}return V}function Pe(N,w,V){return Math.floor(Math.floor(N/V)/w)}function St(N,w,V,oe){let fe=N.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,V,oe,w.data);else{fe.sort((Se,D)=>Se.start-D.start);let me=0;for(let Se=1;Se<fe.length;Se++){let D=fe[me],$=fe[Se],re=D.start+D.count,le=Pe($.start,w.width,4),ge=Pe(D.start,w.width,4);$.start<=re+1&&le===ge&&Pe($.start+$.count-1,w.width,4)===le?D.count=Math.max(D.count,$.start+$.count-D.start):(++me,fe[me]=$)}fe.length=me+1;let W=t.getParameter(n.UNPACK_ROW_LENGTH),q=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Se=0,D=fe.length;Se<D;Se++){let $=fe[Se],re=Math.floor($.start/4),le=Math.ceil($.count/4),ge=re%w.width,we=Math.floor(re/w.width),He=le,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,we),t.texSubImage2D(n.TEXTURE_2D,0,ge,we,He,ae,V,oe,w.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,W),t.pixelStorei(n.UNPACK_SKIP_PIXELS,q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function Ue(N,w,V){let oe=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=n.TEXTURE_3D);let ee=Qe(N,w),fe=w.source;t.bindTexture(oe,N.__webglTexture,n.TEXTURE0+V);let me=i.get(fe);if(fe.version!==me.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ae=dt.getPrimaries(dt.workingColorSpace),nt=w.colorSpace===Ai?null:dt.getPrimaries(w.colorSpace),Oe=w.colorSpace===Ai||ae===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let q=S(w.image,!1,r.maxTextureSize);q=de(w,q);let ce=s.convert(w.format,w.colorSpace),Se=s.convert(w.type),D=T(w.internalFormat,ce,Se,w.normalized,w.colorSpace,w.isVideoTexture);Re(oe,w);let $,re=w.mipmaps,le=w.isVideoTexture!==!0,ge=me.__version===void 0||ee===!0,we=fe.dataReady,He=y(w,q);if(w.isDepthTexture)D=p(w.format===zi,w.type),ge&&(le?t.texStorage2D(n.TEXTURE_2D,1,D,q.width,q.height):t.texImage2D(n.TEXTURE_2D,0,D,q.width,q.height,0,ce,Se,null));else if(w.isDataTexture)if(re.length>0){le&&ge&&t.texStorage2D(n.TEXTURE_2D,He,D,re[0].width,re[0].height);for(let ae=0,nt=re.length;ae<nt;ae++)$=re[ae],le?we&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,$.width,$.height,ce,Se,$.data):t.texImage2D(n.TEXTURE_2D,ae,D,$.width,$.height,0,ce,Se,$.data);w.generateMipmaps=!1}else le?(ge&&t.texStorage2D(n.TEXTURE_2D,He,D,q.width,q.height),we&&St(w,q,ce,Se)):t.texImage2D(n.TEXTURE_2D,0,D,q.width,q.height,0,ce,Se,q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,D,re[0].width,re[0].height,q.depth);for(let ae=0,nt=re.length;ae<nt;ae++)if($=re[ae],w.format!==ei)if(ce!==null)if(le){if(we)if(w.layerUpdates.size>0){let Oe=Xp($.width,$.height,w.format,w.type);for(let Ee of w.layerUpdates){let it=$.data.subarray(Ee*Oe/$.data.BYTES_PER_ELEMENT,(Ee+1)*Oe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Ee,$.width,$.height,1,ce,it)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,q.depth,ce,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,D,$.width,$.height,q.depth,0,$.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,q.depth,ce,Se,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,D,$.width,$.height,q.depth,0,ce,Se,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{le&&ge&&t.texStorage2D(n.TEXTURE_2D,He,D,re[0].width,re[0].height);for(let ae=0,nt=re.length;ae<nt;ae++)$=re[ae],w.format!==ei?ce!==null?le?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,$.width,$.height,ce,$.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,D,$.width,$.height,0,$.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?we&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,$.width,$.height,ce,Se,$.data):t.texImage2D(n.TEXTURE_2D,ae,D,$.width,$.height,0,ce,Se,$.data)}else if(w.isDataArrayTexture)if(le){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,D,q.width,q.height,q.depth),we)if(w.layerUpdates.size>0){let ae=Xp(q.width,q.height,w.format,w.type);for(let nt of w.layerUpdates){let Oe=q.data.subarray(nt*ae/q.data.BYTES_PER_ELEMENT,(nt+1)*ae/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,q.width,q.height,1,ce,Se,Oe)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ce,Se,q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,q.width,q.height,q.depth,0,ce,Se,q.data);else if(w.isData3DTexture)le?(ge&&t.texStorage3D(n.TEXTURE_3D,He,D,q.width,q.height,q.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ce,Se,q.data)):t.texImage3D(n.TEXTURE_3D,0,D,q.width,q.height,q.depth,0,ce,Se,q.data);else if(w.isFramebufferTexture){if(ge)if(le)t.texStorage2D(n.TEXTURE_2D,He,D,q.width,q.height);else{let ae=q.width,nt=q.height;for(let Oe=0;Oe<He;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,D,ae,nt,0,ce,Se,null),ae>>=1,nt>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ae=n.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==ae){ae.appendChild(q),h.add(w),ae.onpaint=it=>{let Qt=it.changedElements;for(let gi of h)Qt.includes(gi.image)&&(gi.needsUpdate=!0)},ae.requestPaint();return}let nt;try{nt=ae.getElementImageDefaultSize(q)}catch(it){if(it.name!=="InvalidStateError")throw it;ae.requestPaint();return}let Oe=Math.ceil(nt.width),Ee=Math.ceil(nt.height);if(Oe===0||Ee===0)return;(ge||N.__width!==Oe||N.__height!==Ee)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Oe,Ee,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=Oe,N.__height=Ee),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,q,{width:Oe,height:Ee}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(le&&ge){let ae=_e(re[0]);t.texStorage2D(n.TEXTURE_2D,He,D,ae.width,ae.height)}for(let ae=0,nt=re.length;ae<nt;ae++)$=re[ae],le?we&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ce,Se,$):t.texImage2D(n.TEXTURE_2D,ae,D,ce,Se,$);w.generateMipmaps=!1}else if(le){if(ge){let ae=_e(q);t.texStorage2D(n.TEXTURE_2D,He,D,ae.width,ae.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,Se,q)}else t.texImage2D(n.TEXTURE_2D,0,D,ce,Se,q);R(w)&&w.mipmapsAutoUpdate===!0&&M(oe),me.__version=fe.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function xt(N,w,V){if(w.image.length!==6)return;let oe=Qe(N,w),ee=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+V);let fe=i.get(ee);if(ee.version!==fe.__version||oe===!0){t.activeTexture(n.TEXTURE0+V);let me=dt.getPrimaries(dt.workingColorSpace),W=w.colorSpace===Ai?null:dt.getPrimaries(w.colorSpace),q=w.colorSpace===Ai||me===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let ce=w.isCompressedTexture||w.image[0].isCompressedTexture,Se=w.image[0]&&w.image[0].isDataTexture,D=[];for(let Ee=0;Ee<6;Ee++)!ce&&!Se?D[Ee]=S(w.image[Ee],!0,r.maxCubemapSize):D[Ee]=Se?w.image[Ee].image:w.image[Ee],D[Ee]=de(w,D[Ee]);let $=D[0],re=s.convert(w.format,w.colorSpace),le=s.convert(w.type),ge=T(w.internalFormat,re,le,w.normalized,w.colorSpace),we=w.isVideoTexture!==!0,He=fe.__version===void 0||oe===!0,ae=ee.dataReady,nt=y(w,$);Re(n.TEXTURE_CUBE_MAP,w);let Oe;if(w.isDepthTexture){if(ge=p(w.format===zi,w.type),He)if(we)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,$.width,$.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ge,$.width,$.height,0,re,le,null)}else if(ce){we&&He&&t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,ge,$.width,$.height);for(let Ee=0;Ee<6;Ee++){Oe=D[Ee].mipmaps;for(let it=0;it<Oe.length;it++){let Qt=Oe[it];w.format!==ei?re!==null?we?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it,0,0,Qt.width,Qt.height,re,Qt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it,ge,Qt.width,Qt.height,0,Qt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it,0,0,Qt.width,Qt.height,re,le,Qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it,ge,Qt.width,Qt.height,0,re,le,Qt.data)}}}else{if(Oe=w.mipmaps,we&&He){Oe.length>0&&nt++;let Ee=_e(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,ge,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Se){we?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,D[Ee].width,D[Ee].height,re,le,D[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ge,D[Ee].width,D[Ee].height,0,re,le,D[Ee].data);for(let it=0;it<Oe.length;it++){let gi=Oe[it].image[Ee].image;we?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it+1,0,0,gi.width,gi.height,re,le,gi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it+1,ge,gi.width,gi.height,0,re,le,gi.data)}}else{we?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,re,le,D[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ge,re,le,D[Ee]);for(let it=0;it<Oe.length;it++){let Qt=Oe[it];we?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it+1,0,0,re,le,Qt.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it+1,ge,re,le,Qt.image[Ee])}}}R(w)&&w.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),fe.__version=ee.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Ve(N,w,V,oe,ee,fe){let me=s.convert(V.format,V.colorSpace),W=s.convert(V.type),q=T(V.internalFormat,me,W,V.normalized,V.colorSpace),ce=i.get(w),Se=i.get(V);if(Se.__renderTarget=w,!ce.__hasExternalTextures){let D=Math.max(1,w.width>>fe),$=Math.max(1,w.height>>fe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,fe,q,D,$,w.depth,0,me,W,null):t.texImage2D(ee,fe,q,D,$,0,me,W,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),K(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ee,Se.__webglTexture,0,ie(w)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ee,Se.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(N,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,N),w.depthBuffer){let oe=w.depthTexture,ee=oe&&oe.isDepthTexture?oe.type:null,fe=p(w.stencilBuffer,ee),me=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;K(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie(w),fe,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie(w),fe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,fe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,N)}else{let oe=w.textures;for(let ee=0;ee<oe.length;ee++){let fe=oe[ee],me=s.convert(fe.format,fe.colorSpace),W=s.convert(fe.type),q=T(fe.internalFormat,me,W,fe.normalized,fe.colorSpace);K(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie(w),q,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie(w),q,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,q,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ze(N,w,V){let oe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(w.depthTexture);ee.__renderTarget=w;let fe=oe?w.depthTexture.image[0]:w.depthTexture.image;(!ee.__webglTexture||fe.width!==w.width||fe.height!==w.height)&&(fe.width=w.width,fe.height=w.height,w.depthTexture.needsUpdate=!0),oe?te(w.depthTexture,0):ne(w.depthTexture,0);let me=ee.__webglTexture,W=ie(w),q=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ce=w.depthTexture.format===zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ki)K(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,q,me,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,ce,q,me,0);else if(w.depthTexture.format===zi)K(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,q,me,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,ce,q,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(N){let w=i.get(N),V=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let oe=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){let ee=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",ee)};oe.addEventListener("dispose",ee),w.__depthDisposeCallback=ee}w.__boundDepthTexture=oe}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let oe=0;oe<6;oe++)Ze(w.__webglFramebuffer[oe],N,oe);else N.texture.mipmaps.length>0?Ze(w.__webglFramebuffer[0],N,0):Ze(w.__webglFramebuffer,N,0);else if(V){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=n.createRenderbuffer(),je(w.__webglDepthbuffer[oe],N,!1);else{let ee=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,fe)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),je(w.__webglDepthbuffer,N,!1);else{let ee=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(N,w,V){let oe=i.get(N);w!==void 0&&Ve(oe.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&wt(N)}function st(N){let w=N.texture,V=i.get(N),oe=i.get(w);N.addEventListener("dispose",C),b(N);let ee=N.textures,fe=N.isWebGLCubeRenderTarget===!0,me=ee.length>1;if(me||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=w.version,o.memory.textures++),fe){V.__webglFramebuffer=[];for(let W=0;W<6;W++)if(w.mipmaps.length>0){V.__webglFramebuffer[W]=[];for(let q=0;q<w.mipmaps.length;q++)V.__webglFramebuffer[W][q]=n.createFramebuffer()}else V.__webglFramebuffer[W]=n.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let W=0;W<w.mipmaps.length;W++)V.__webglFramebuffer[W]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(me)for(let W=0,q=ee.length;W<q;W++){let ce=i.get(ee[W]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&K(N)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let W=0;W<ee.length;W++){let q=ee[W];V.__webglColorRenderbuffer[W]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[W]);let ce=s.convert(q.format,q.colorSpace),Se=s.convert(q.type),D=T(q.internalFormat,ce,Se,q.normalized,q.colorSpace,N.isXRRenderTarget===!0),$=ie(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,D,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,V.__webglColorRenderbuffer[W])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),je(V.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),Re(n.TEXTURE_CUBE_MAP,w);for(let W=0;W<6;W++)if(w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)Ve(V.__webglFramebuffer[W][q],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,q);else Ve(V.__webglFramebuffer[W],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);R(w)?M(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(me){for(let W=0,q=ee.length;W<q;W++){let ce=ee[W],Se=i.get(ce),D=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(D=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,Se.__webglTexture),Re(D,ce),Ve(V.__webglFramebuffer,N,ce,n.COLOR_ATTACHMENT0+W,D,0),R(ce)&&M(D)}t.unbindTexture()}else{let W=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(W=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(W,oe.__webglTexture),Re(W,w),w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)Ve(V.__webglFramebuffer[q],N,w,n.COLOR_ATTACHMENT0,W,q);else Ve(V.__webglFramebuffer,N,w,n.COLOR_ATTACHMENT0,W,0);R(w)?M(W):w.mipmaps.length>0&&n.texParameteri(W,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&wt(N)}function k(N){let w=N.textures;for(let V=0,oe=w.length;V<oe;V++){let ee=w[V];if(R(ee)&&ee.mipmapsAutoUpdate===!0){let fe=P(N),me=i.get(ee).__webglTexture;t.bindTexture(fe,me),M(fe),t.unbindTexture()}}}let Vn=[];function Tt(N){if(N.samples>0){if(K(N)===!1){let w=N.textures,V=N.width,oe=N.height,ee=n.COLOR_BUFFER_BIT,fe=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(N),W=w.length>1;if(W)for(let ce=0;ce<w.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ce=0;ce<w.length;ce++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),W){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[ce]);let Se=i.get(w[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Se,0)}n.blitFramebuffer(0,0,V,oe,0,0,V,oe,ee,n.NEAREST),c===!0&&(Vn.length=0,Vn.push(n.COLOR_ATTACHMENT0+ce),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Vn.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Vn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),W)for(let ce=0;ce<w.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,me.__webglColorRenderbuffer[ce]);let Se=i.get(w[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,Se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let w=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ie(N){return Math.min(r.maxSamples,N.samples)}function K(N){let w=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ze(N){let w=o.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function de(N,w){let V=N.colorSpace,oe=N.format,ee=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||V!==Ra&&V!==Ai&&(dt.getTransfer(V)===Et?(oe!==ei||ee!==zn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",V)),w}function _e(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=$e,this.resetTextureUnits=Z,this.getTextureUnits=he,this.setTextureUnits=ve,this.setTexture2D=ne,this.setTexture2DArray=pe,this.setTexture3D=se,this.setTextureCube=te,this.rebindTextures=We,this.setupRenderTarget=st,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=K,this.dispose=B}function MI(n,e){function t(i,r=Ai){let s,o=dt.getTransfer(r);if(i===zn)return n.UNSIGNED_BYTE;if(i===$u)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ap)return n.BYTE;if(i===Ip)return n.SHORT;if(i===Co)return n.UNSIGNED_SHORT;if(i===Xu)return n.INT;if(i===Ti)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===Pp)return n.ALPHA;if(i===Np)return n.RGB;if(i===ei)return n.RGBA;if(i===ki)return n.DEPTH_COMPONENT;if(i===zi)return n.DEPTH_STENCIL;if(i===Dp)return n.RED;if(i===ju)return n.RED_INTEGER;if(i===Br)return n.RG;if(i===Ku)return n.RG_INTEGER;if(i===Ju)return n.RGBA_INTEGER;if(i===cc||i===lc||i===uc||i===hc)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===cc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===cc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zu||i===Qu||i===eh||i===th)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Zu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===th)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nh||i===ih||i===rh||i===sh||i===oh||i===dc||i===ah)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===nh||i===ih)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===rh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===sh)return s.COMPRESSED_R11_EAC;if(i===oh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===dc)return s.COMPRESSED_RG11_EAC;if(i===ah)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ch||i===lh||i===uh||i===hh||i===dh||i===fh||i===ph||i===mh||i===gh||i===_h||i===yh||i===xh||i===vh||i===bh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ch)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ph)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_h)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sh||i===Eh||i===Mh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Sh)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wh||i===Th||i===fc||i===Ah)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===wh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Th)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ah)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var wI=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TI=`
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

}`,nm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new li({vertexShader:wI,fragmentShader:TI,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},im=class extends Si{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,g=null,m=null,x=typeof XRWebGLBinding<"u",_=new nm,f={},S=t.getContextAttributes(),R=null,M=null,P=[],T=[],p=new ue,y=null,b=null,E=new Pn;E.viewport=new Mt;let A=new Pn;A.viewport=new Mt;let C=[E,A],v=new Wu,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let ne=P[U];return ne===void 0&&(ne=new go,P[U]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(U){let ne=P[U];return ne===void 0&&(ne=new go,P[U]=ne),ne.getGripSpace()},this.getHand=function(U){let ne=P[U];return ne===void 0&&(ne=new go,P[U]=ne),ne.getHandSpace()};function X(U){let ne=T.indexOf(U.inputSource);if(ne===-1)return;let pe=P[ne];pe!==void 0&&(pe.update(U.inputSource,U.frame,l||o),pe.dispatchEvent({type:U.type,data:U.inputSource}))}function H(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",J);for(let U=0;U<P.length;U++){let ne=T[U];ne!==null&&(T[U]=null,P[U].disconnect(ne))}O=null,B=null,_.reset();for(let U in f)delete f[U];if(e.setRenderTarget(R),g=null,d=null,h=null,r=null,M=null,$e.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),b!==null){let U=b.camera;U.fov=b.fov,U.zoom=b.zoom,U.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(R=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",H),r.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,se=null,te=null;S.depth&&(te=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=S.stencil?zi:ki,se=S.stencil?gs:Ti);let Q={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Q),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ln(d.textureWidth,d.textureHeight,{format:ei,type:zn,depthTexture:new ar(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Ln(g.framebufferWidth,g.framebufferHeight,{format:ei,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),$e.setContext(r),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J(U){for(let ne=0;ne<U.removed.length;ne++){let pe=U.removed[ne],se=T.indexOf(pe);se>=0&&(T[se]=null,P[se].disconnect(pe))}for(let ne=0;ne<U.added.length;ne++){let pe=U.added[ne],se=T.indexOf(pe);if(se===-1){for(let Q=0;Q<P.length;Q++)if(Q>=T.length){T.push(pe),se=Q;break}else if(T[Q]===null){T[Q]=pe,se=Q;break}if(se===-1)break}let te=P[se];te&&te.connect(pe)}}function Y(U,ne){ne===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(ne.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let ne=U.near,pe=U.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(pe=_.depthFar)),v.near=A.near=E.near=ne,v.far=A.far=E.far=pe,(O!==v.near||B!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),O=v.near,B=v.far),v.layers.mask=U.layers.mask|6,E.layers.mask=v.layers.mask&-5,A.layers.mask=v.layers.mask&-3;let se=U.parent,te=v.cameras;Y(v,se);for(let Q=0;Q<te.length;Q++)Y(te[Q],se);v.projectionMatrix.copy(E.projectionMatrix),v.projectionMatrixInverse.copy(E.projectionMatrixInverse),b===null&&U.isPerspectiveCamera&&(b={camera:U,fov:U.fov,zoom:U.zoom}),Z(U,v,se)};function Z(U,ne,pe){pe===null?U.matrix.copy(ne.matrixWorld):(U.matrix.copy(pe.matrixWorld),U.matrix.invert(),U.matrix.multiply(ne.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(ne.projectionMatrix),U.projectionMatrixInverse.copy(ne.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=fo*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&g===null))return c},this.setFoveation=function(U){c=U,d!==null&&(d.fixedFoveation=U),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=U)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)},this.getCameraTexture=function(U){return f[U]};let he=null;function ve(U,ne){if(u=ne.getViewerPose(l||o),m=ne,u!==null){let pe=u.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let se=!1;pe.length!==v.cameras.length&&(v.cameras.length=0,se=!0);for(let Me=0;Me<pe.length;Me++){let Re=pe[Me],Qe=null;if(g!==null)Qe=g.getViewport(Re);else{let St=h.getViewSubImage(d,Re);Qe=St.viewport,Me===0&&(e.setRenderTargetTextures(M,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(M))}let Pe=C[Me];Pe===void 0&&(Pe=new Pn,Pe.layers.enable(Me),Pe.viewport=new Mt,C[Me]=Pe),Pe.matrix.fromArray(Re.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Re.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Me===0&&(v.matrix.copy(Pe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),se===!0&&v.cameras.push(Pe)}let te=r.enabledFeatures;if(te&&te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Me=h.getDepthInformation(pe[0]);Me&&Me.isValid&&Me.texture&&_.init(Me,r.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Me=0;Me<pe.length;Me++){let Re=pe[Me].camera;if(Re){let Qe=f[Re];Qe||(Qe=new Ua,f[Re]=Qe);let Pe=h.getCameraImage(Re);Qe.sourceTexture=Pe}}}}for(let pe=0;pe<P.length;pe++){let se=T[pe],te=P[pe];se!==null&&te!==void 0&&te.update(se,ne,l||o)}he&&he(U,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}let $e=new Jy;$e.setAnimationLoop(ve),this.setAnimationLoop=function(U){he=U},this.dispose=function(){}}},AI=new lt,ax=new et;ax.set(-1,0,0,0,1,0,0,0,1);function II(n,e){function t(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,Gp(n)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function r(_,f,S,R,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(_,f):f.isMeshLambertMaterial?(s(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(_,f),h(_,f)):f.isMeshPhongMaterial?(s(_,f),u(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(_,f),d(_,f),f.isMeshPhysicalMaterial&&g(_,f,M)):f.isMeshMatcapMaterial?(s(_,f),m(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),x(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(o(_,f),f.isLineDashedMaterial&&a(_,f)):f.isPointsMaterial?c(_,f,S,R):f.isSpriteMaterial?l(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,t(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===Un&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,t(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===Un&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,t(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,t(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);let S=e.get(f),R=S.envMap,M=S.envMapRotation;R&&(_.envMap.value=R,_.envMapRotation.value.setFromMatrix4(AI.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(ax),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,_.aoMapTransform))}function o(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform))}function a(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function c(_,f,S,R){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*S,_.scale.value=R*.5,f.map&&(_.map.value=f.map,t(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function l(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function u(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function h(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function d(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function g(_,f,S){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Un&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=S.texture,_.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,f){f.matcap&&(_.matcap.value=f.matcap)}function x(_,f){let S=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(S.matrixWorld),_.nearDistance.value=S.shadow.camera.near,_.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function RI(n,e,t,i){let r={},s={};function o(S,R){let M=R.program;i.uniformBlockBinding(S,M,r[S.id])}function a(S,R){let M=r[S.id];M===void 0&&(m(S),M=c(S),r[S.id]=M,S.addEventListener("dispose",_));let P=R.program;i.updateUBOMapping(S,P);let T=e.render.frame;s[S.id]!==T&&(l(S),s[S.id]=T)}function c(S){let R=n.createBuffer(),M=S.__size,P=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,M,P),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function l(S){let R=r[S.id],M=S.uniforms,P=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let T=0,p=M.length;T<p;T++){let y=M[T];if(Array.isArray(y))for(let b=0,E=y.length;b<E;b++)u(y[b],T,b,P);else u(y,T,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,R,M,P){if(d(S,R,M,P)===!0){let T=S.__offset,p=S.value;if(Array.isArray(p)){let y=0;for(let b=0;b<p.length;b++){let E=p[b],A=x(E,!0);h(E,S.__data,y),y+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,S.__data)}}function h(S,R,M){typeof S=="number"||typeof S=="boolean"?R[M]=S:S.isMatrix3?(R[M]=S.elements[0],R[M+1]=S.elements[1],R[M+2]=S.elements[2],R[M+3]=0,R[M+4]=S.elements[3],R[M+5]=S.elements[4],R[M+6]=S.elements[5],R[M+7]=0,R[M+8]=S.elements[6],R[M+9]=S.elements[7],R[M+10]=S.elements[8],R[M+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-M),M):S.toArray(R,M)}function d(S,R,M,P){let T=S.value,p=R+"_"+M;if(Array.isArray(T)){P[p]===void 0&&(P[p]=[]);let y=P[p],b=!1;for(let E=0;E<T.length;E++)g(T[E],y,E)===!0&&(b=!0);return b}return g(T,P,p)}function g(S,R,M){if(R[M]===void 0)return typeof S=="number"||typeof S=="boolean"?R[M]=S:ArrayBuffer.isView(S)?R[M]=S.slice():R[M]=S.clone(),!0;{let P=R[M];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return R[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(P.equals(S)===!1)return P.copy(S),!0}}return!1}function m(S){let R=S.uniforms,M=0,P=16;for(let p=0,y=R.length;p<y;p++){let b=Array.isArray(R[p])?R[p]:[R[p]];for(let E=0,A=b.length;E<A;E++){let C=b[E],v=Array.isArray(C.value)?C.value:[C.value],O=Array.isArray(R[p])||Array.isArray(C.value),B=M;for(let H=0,J=v.length;H<J;H++){let Y=v[H],Z=x(Y,O),he=M%P,ve=he%Z.boundary,$e=he+ve;M+=ve,$e!==0&&P-$e<Z.storage&&(M+=P-$e),H===0&&(B=M),M+=Z.storage}let X=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new X((M-B)/Float32Array.BYTES_PER_ELEMENT),C.__offset=B}}let T=M%P;return T>0&&(M+=P-T),S.__size=M,S.__cache={},this}function x(S,R){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(S){let R=S.target;R.removeEventListener("dispose",_),n.deleteBuffer(r[R.id]),delete r[R.id],delete s[R.id]}function f(){for(let S in r)n.deleteBuffer(r[S]);r={},s={}}return{bind:o,update:a,dispose:f}}var CI=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function PI(){return Hi===null&&(Hi=new vo(CI,16,16,Br,Fn),Hi.name="DFG_LUT",Hi.minFilter=_n,Hi.magFilter=_n,Hi.wrapS=oi,Hi.wrapT=oi,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Oh=class{constructor(e={}){let{canvas:t=_y(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:g=zn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=g,_=new Set([Ju,Ku,ju]),f=new Set([zn,Ti,Co,gs,$u,Yu]),S=new Uint32Array(4),R=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,T=null,p=[],y=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,A=!1,C=null,v=null,O=null,B=null;this._outputColorSpace=nn;let X=0,H=0,J=null,Y=-1,Z=null,he=new Mt,ve=new Mt,$e=null,U=new Ke(0),ne=0,pe=t.width,se=t.height,te=1,Q=null,Te=null,Me=new Mt(0,0,pe,se),Re=new Mt(0,0,pe,se),Qe=!1,Pe=new Pr,St=new Su,Ue=!1,xt=!1,Ve=new lt,je=new L,Ze=new Mt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function st(){return J===null?te:1}let k=i;function Vn(I,F){return t.getContext(I,F)}let Tt,ie,K,ze,de,_e,N,w,V,oe,ee,fe,me,W,q,ce,Se,D,$,re,le,ge,we;try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),k===null){let F="webgl2";if(k=Vn(F,I),k===null)throw Vn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(I){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ye("WebGLRenderer: "+I.message),I}function He(){Tt=new H1(k),Tt.init(),le=new MI(k,Tt),ie=new P1(k,Tt,e,le),K=new SI(k,Tt),ie.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),v=k.createFramebuffer(),O=k.createFramebuffer(),B=k.createFramebuffer(),ze=new q1(k),de=new cI,_e=new EI(k,Tt,K,de,ie,le,ze),N=new z1(E),w=new WM(k),ge=new R1(k,w),V=new G1(k,w,ze,ge),oe=new $1(k,V,w,ge,ze),D=new X1(k,ie,_e),q=new N1(de),ee=new aI(E,N,Tt,ie,ge,q),fe=new II(E,de),me=new uI,W=new gI(Tt),Se=new I1(E,N,K,oe,m,c),ce=new bI(E,oe,ie),we=new RI(k,ze,ie,K),$=new C1(k,Tt,ze),re=new W1(k,Tt,ze),ze.programs=ee.programs,E.capabilities=ie,E.extensions=Tt,E.properties=de,E.renderLists=me,E.shadowMap=ce,E.state=K,E.info=ze}x!==zn&&(b=new j1(x,t.width,t.height,a,r,s));let ae=new im(E,k);this.xr=ae,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=Tt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Tt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(I){I===void 0||I===te||(te=I,this.setSize(pe,se,!1))},this.getSize=function(I){return I.set(pe,se)},this.setSize=function(I,F,j=!0){if(ae.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=I,se=F,t.width=Math.floor(I*te),t.height=Math.floor(F*te),j===!0&&(t.style.width=I+"px",t.style.height=F+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,I,F)},this.getDrawingBufferSize=function(I){return I.set(pe*te,se*te).floor()},this.setDrawingBufferSize=function(I,F,j){pe=I,se=F,te=j,t.width=Math.floor(I*j),t.height=Math.floor(F*j),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,I,F)},this.setEffects=function(I){if(x===zn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let F=0;F<I.length;F++)if(I[F].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(he)},this.getViewport=function(I){return I.copy(Me)},this.setViewport=function(I,F,j,z){I.isVector4?Me.set(I.x,I.y,I.z,I.w):Me.set(I,F,j,z),K.viewport(he.copy(Me).multiplyScalar(st()).round())},this.getScissor=function(I){return I.copy(Re)},this.setScissor=function(I,F,j,z){I.isVector4?Re.set(I.x,I.y,I.z,I.w):Re.set(I,F,j,z),K.scissor(ve.copy(Re).multiplyScalar(st()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(I){K.setScissorTest(Qe=I)},this.setOpaqueSort=function(I){Q=I},this.setTransparentSort=function(I){Te=I},this.getClearColor=function(I){return I.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(I=!0,F=!0,j=!0){let z=0;if(I){let G=!1;if(J!==null){let ye=J.texture.format;G=_.has(ye)}if(G){let ye=J.texture.type,De=f.has(ye),xe=Se.getClearColor(),Ie=Se.getClearAlpha(),Ge=xe.r,Je=xe.g,ht=xe.b;De?(S[0]=Ge,S[1]=Je,S[2]=ht,S[3]=Ie,k.clearBufferuiv(k.COLOR,0,S)):(R[0]=Ge,R[1]=Je,R[2]=ht,R[3]=Ie,k.clearBufferiv(k.COLOR,0,R))}else z|=k.COLOR_BUFFER_BIT}F&&(z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&k.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),b!==null&&b.dispose(),Se.dispose(),me.dispose(),W.dispose(),_e.dispose(),de.dispose(),N.dispose(),oe.dispose(),V.dispose(),ge.dispose(),we.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Gg),ae.removeEventListener("sessionend",Wg),ns.stop()};function nt(I){I.preventDefault(),Bp("WebGLRenderer: Context Lost."),A=!0}function Oe(){Bp("WebGLRenderer: Context Restored."),A=!1;let I=ze.autoReset,F=ce.enabled,j=ce.autoUpdate,z=ce.needsUpdate,G=ce.type;He(),ze.autoReset=I,ce.enabled=F,ce.autoUpdate=j,ce.needsUpdate=z,ce.type=G}function Ee(I){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function it(I){let F=I.target;F.removeEventListener("dispose",it),Qt(F)}function Qt(I){gi(I),de.remove(I)}function gi(I){let F=de.get(I).programs;F!==void 0&&(F.forEach(function(j){ee.releaseProgram(j)}),(I.isShaderMaterial||I.isNodeMaterial)&&ee.releaseShaderCache(I))}this.renderBufferDirect=function(I,F,j,z,G,ye){F===null&&(F=wt);let De=G.isMesh&&G.matrixWorld.determinantAffine()<0,xe=dE(I,F,j,z,G);K.setMaterial(z,De);let Ie=j.index,Ge=1;if(z.wireframe===!0){if(Ie=V.getWireframeAttribute(j),Ie===void 0)return;Ge=2}let Je=j.drawRange,ht=j.attributes.position,ke=Je.start*Ge,ct=(Je.start+Je.count)*Ge;ye!==null&&(ke=Math.max(ke,ye.start*Ge),ct=Math.min(ct,(ye.start+ye.count)*Ge)),Ie!==null?(ke=Math.max(ke,0),ct=Math.min(ct,Ie.count)):ht!=null&&(ke=Math.max(ke,0),ct=Math.min(ct,ht.count));let Kt=ct-ke;if(Kt<0||Kt===1/0)return;ge.setup(G,z,xe,j,Ie);let Lt,Pt=$;if(Ie!==null&&(Lt=w.get(Ie),Pt=re,Pt.setIndex(Lt)),G.isMesh)z.wireframe===!0?(K.setLineWidth(z.wireframeLinewidth*st()),Pt.setMode(k.LINES)):Pt.setMode(k.TRIANGLES);else if(G.isLine){let Sn=z.linewidth;Sn===void 0&&(Sn=1),K.setLineWidth(Sn*st()),G.isLineSegments?Pt.setMode(k.LINES):G.isLineLoop?Pt.setMode(k.LINE_LOOP):Pt.setMode(k.LINE_STRIP)}else G.isPoints?Pt.setMode(k.POINTS):G.isSprite&&Pt.setMode(k.TRIANGLES);if(G.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Sn=G._multiDrawStarts,Le=G._multiDrawCounts,Cn=G._multiDrawCount,vt=Ie?w.get(Ie).bytesPerElement:1,is=de.get(z).currentProgram.getUniforms();for(let En=0;En<Cn;En++)is.setValue(k,"_gl_DrawID",En),Pt.render(Sn[En]/vt,Le[En])}else if(G.isInstancedMesh)Pt.renderInstances(ke,Kt,G.count);else if(j.isInstancedBufferGeometry){let Sn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Le=Math.min(j.instanceCount,Sn);Pt.renderInstances(ke,Kt,Le)}else Pt.render(ke,Kt)};function Hg(I,F,j,z){C!==null&&I.isNodeMaterial&&C.setObject(z,I),Ue===!0&&q.setState(I,j,!1),I.transparent===!0&&I.side===ui&&I.forceSinglePass===!1?(I.side=Un,I.needsUpdate=!0,ya(I,F,z),I.side=Fr,I.needsUpdate=!0,ya(I,F,z),I.side=ui):ya(I,F,z)}this.compile=function(I,F,j=null){j===null&&(j=I),C!==null&&C.renderStart(I,F,j),T=W.get(j),T.init(F),y.push(T),j.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),I!==j&&I.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),C!==null&&C.updateLights(T.state.lightsArray),xt=this.localClippingEnabled,Ue=q.init(this.clippingPlanes,xt),Ue===!0&&q.setGlobalState(this.clippingPlanes,F),C!==null&&ce.render(T.state.shadowsArray,j,F);let z=new Set;return I.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ye=G.material;if(ye)if(Array.isArray(ye))for(let De=0;De<ye.length;De++){let xe=ye[De];Hg(xe,j,F,G),z.add(xe)}else Hg(ye,j,F,G),z.add(ye)}),T=y.pop(),C!==null&&C.renderEnd(),z},this.compileAsync=function(I,F,j=null){let z=this.compile(I,F,j);return new Promise(G=>{function ye(){if(z.forEach(function(De){let Ie=de.get(De).currentProgram;(Ie===void 0||Ie.isReady())&&z.delete(De)}),z.size===0){G(I);return}setTimeout(ye,10)}Tt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let wf=null;function uE(I){wf&&wf(I)}function Gg(){ns.stop()}function Wg(){ns.start()}let ns=new Jy;ns.setAnimationLoop(uE),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(I){wf=I,ae.setAnimationLoop(I),I===null?ns.stop():ns.start()},ae.addEventListener("sessionstart",Gg),ae.addEventListener("sessionend",Wg),this.render=function(I,F){if(F!==void 0&&F.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(I,F);let j=ae.enabled===!0&&ae.isPresenting===!0,z=b!==null&&(J===null||j)&&b.begin(E,J);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(F),F=ae.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,F,J),T=W.get(I,y.length),T.init(F),T.state.textureUnits=_e.getTextureUnits(),y.push(T),Ve.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?St.setFromArrayCamera(F):Pe.setFromProjectionMatrix(Ve,ai,F.reversedDepth),xt=this.localClippingEnabled,Ue=q.init(this.clippingPlanes,xt),P=me.get(I,p.length),P.init(),p.push(P),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let De=E.xr.getDepthSensingMesh();De!==null&&Tf(De,F,-1/0,E.sortObjects)}Tf(I,F,0,E.sortObjects),P.finish(),C!==null&&C.updateLights(T.state.lightsArray),E.sortObjects===!0&&P.sort(Q,Te),We=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,We&&Se.addToRenderList(P,I),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&q.beginShadows();let G=T.state.shadowsArray;if(ce.render(G,I,F),Ue===!0&&q.endShadows(),(z&&b.hasRenderPass())===!1){let De=P.opaque,xe=P.transmissive;if(T.setupLights(),F.isArrayCamera){let Ie=F.cameras;if(xe.length>0)for(let Ge=0,Je=Ie.length;Ge<Je;Ge++){let ht=Ie[Ge];Xg(De,xe,I,ht)}We&&Se.render(I);for(let Ge=0,Je=Ie.length;Ge<Je;Ge++){let ht=Ie[Ge];qg(P,I,ht,ht.viewport)}}else xe.length>0&&Xg(De,xe,I,F),We&&Se.render(I),qg(P,I,F)}J!==null&&H===0&&(_e.updateMultisampleRenderTarget(J),_e.updateRenderTargetMipmap(J)),z&&b.end(E),I.isScene===!0&&I.onAfterRender(E,I,F),ge.resetDefaultState(),Y=-1,Z=null,y.pop(),y.length>0?(T=y[y.length-1],_e.setTextureUnits(T.state.textureUnits),Ue===!0&&q.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,p.pop(),p.length>0?P=p[p.length-1]:P=null,C!==null&&C.renderEnd()};function Tf(I,F,j,z){if(I.visible===!1)return;if(I.layers.test(F.layers)){if(I.isGroup)j=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(F);else if(I.isLight)T.pushLight(I),I.castShadow&&T.pushShadow(I);else if(I.isSprite){let De=F.isArrayCamera?St:Pe;if(!I.frustumCulled||I.intersectsFrustum(De)){z&&Ze.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ve);let xe=oe.update(I),Ie=I.material;Ie.visible&&P.push(I,xe,Ie,j,Ze.z,null,F)}}else if(I.isMesh||I.isLine||I.isPoints){let De=F.isArrayCamera?St:Pe;if(!I.frustumCulled||I.intersectsFrustum(De)){let xe=oe.update(I),Ie=I.material;if(z&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ze.copy(I.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ze.copy(xe.boundingSphere.center)),Ze.applyMatrix4(I.matrixWorld).applyMatrix4(Ve)),Array.isArray(Ie)){let Ge=xe.groups;for(let Je=0,ht=Ge.length;Je<ht;Je++){let ke=Ge[Je],ct=Ie[ke.materialIndex];ct&&ct.visible&&P.push(I,xe,ct,j,Ze.z,ke,F)}}else Ie.visible&&P.push(I,xe,Ie,j,Ze.z,null,F)}}}let ye=I.children;for(let De=0,xe=ye.length;De<xe;De++)Tf(ye[De],F,j,z)}function qg(I,F,j,z){let{opaque:G,transmissive:ye,transparent:De}=I;T.setupLightsView(j),Ue===!0&&q.setGlobalState(E.clippingPlanes,j),z&&K.viewport(he.copy(z)),G.length>0&&Il(G,F,j),ye.length>0&&Il(ye,F,j),De.length>0&&Il(De,F,j),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Xg(I,F,j,z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let ke=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new Ln(1,1,{generateMipmaps:!0,type:ke?Fn:zn,minFilter:wi,samples:Math.max(4,ie.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let ye=T.state.transmissionRenderTarget[z.id],De=z.viewport||he;ye.setSize(De.z*E.transmissionResolutionScale,De.w*E.transmissionResolutionScale);let xe=E.getRenderTarget(),Ie=E.getActiveCubeFace(),Ge=E.getActiveMipmapLevel();E.setRenderTarget(ye),E.getClearColor(U),ne=E.getClearAlpha(),ne<1&&E.setClearColor(16777215,.5),E.clear(),We&&Se.render(j);let Je=E.toneMapping;E.toneMapping=Qn;let ht=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),Ue===!0&&q.setGlobalState(E.clippingPlanes,z),Il(I,j,z),_e.updateMultisampleRenderTarget(ye),_e.updateRenderTargetMipmap(ye),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ct=0,Kt=F.length;ct<Kt;ct++){let Lt=F[ct],{object:Pt,geometry:Sn,material:Le,group:Cn}=Lt;if(Le.side===ui&&Pt.layers.test(z.layers)){let vt=Le.side;Le.side=Un,Le.needsUpdate=!0,$g(Pt,j,z,Sn,Le,Cn),Le.side=vt,Le.needsUpdate=!0,ke=!0}}ke===!0&&(_e.updateMultisampleRenderTarget(ye),_e.updateRenderTargetMipmap(ye))}E.setRenderTarget(xe,Ie,Ge),E.setClearColor(U,ne),ht!==void 0&&(z.viewport=ht),E.toneMapping=Je}function Il(I,F,j){let z=F.isScene===!0?F.overrideMaterial:null;for(let G=0,ye=I.length;G<ye;G++){let De=I[G],{object:xe,geometry:Ie,group:Ge}=De,Je=De.material;Je.allowOverride===!0&&z!==null&&(Je=z),xe.layers.test(j.layers)&&$g(xe,F,j,Ie,Je,Ge)}}function $g(I,F,j,z,G,ye){C!==null&&G.isNodeMaterial&&C.setObject(I,G),I.onBeforeRender(E,F,j,z,G,ye),I.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),G.onBeforeRender(E,F,j,z,I,ye),G.transparent===!0&&G.side===ui&&G.forceSinglePass===!1?(G.side=Un,G.needsUpdate=!0,E.renderBufferDirect(j,F,z,G,I,ye),G.side=Fr,G.needsUpdate=!0,E.renderBufferDirect(j,F,z,G,I,ye),G.side=ui):E.renderBufferDirect(j,F,z,G,I,ye),I.onAfterRender(E,F,j,z,G,ye)}function Yg(I){let F=0;for(let j of I)j.texture!==null&&F++;return F}function ya(I,F,j){F.isScene!==!0&&(F=wt);let z=de.get(I),G=T.state.lights,ye=T.state.shadowsArray,De=G.state.version,xe=ee.getParameters(I,G.state,ye,F,j,T.state.lightProbeGridArray),Ie=ee.getProgramCacheKey(xe),Ge=z.programs;z.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let Je=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;z.envMap=N.get(I.envMap||z.environment,Je),z.envMapRotation=z.environment!==null&&I.envMap===null?F.environmentRotation:I.envMapRotation,Ge===void 0&&(I.addEventListener("dispose",it),Ge=new Map,z.programs=Ge,z.programVariants=new Map);let ht=Ge.get(Ie);if(ht!==void 0){if(z.currentProgram===ht&&z.lightsStateVersion===De)return Kg(I,xe),ht}else xe.uniforms=ee.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,j,xe),I.onBeforeCompile(xe,E),ht=ee.acquireProgram(xe,Ie),Ge.set(Ie,ht),z.uniforms=xe.uniforms;let ke=z.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ke.clippingPlanes=q.uniform),Kg(I,xe),z.needsLights=pE(I),z.lightsStateVersion=De,z.needsLights&&(ke.ambientLightColor.value=G.state.ambient,ke.sunLights.value=G.state.sun,ke.sunLightShadows.value=G.state.sunShadow,ke.directionalLights.value=G.state.directional,ke.directionalLightShadows.value=G.state.directionalShadow,ke.spotLights.value=G.state.spot,ke.spotLightShadows.value=G.state.spotShadow,ke.rectAreaLights.value=G.state.rectArea,ke.ltc_1.value=G.state.rectAreaLTC1,ke.ltc_2.value=G.state.rectAreaLTC2,ke.pointLights.value=G.state.point,ke.pointLightShadows.value=G.state.pointShadow,ke.hemisphereLights.value=G.state.hemi,ke.sunShadowMatrix.value=G.state.sunShadowMatrix,ke.sunShadowCascade.value=G.state.sunShadowCascade,ke.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ke.spotLightMatrix.value=G.state.spotLightMatrix,ke.spotLightMap.value=G.state.spotLightMap,ke.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Yg(T.state.lightProbeGridArray),z.currentProgram=ht,z.uniformsList=null,ht}function hE(I,F,j,z,G){let ye=de.get(I),De=ye.currentProgram.id+","+z+","+G,xe=ye.programVariants.get(De);return xe===void 0?(xe=ya(I,F,j),ye.programVariants.set(De,xe)):(ye.currentProgram=xe,ye.uniformsList=null,ye.outputColorSpace=z,ye.toneMapping=G),xe}function jg(I){if(I.uniformsList===null){let F=I.currentProgram.getUniforms();I.uniformsList=Po.seqWithValue(F.seq,I.uniforms)}return I.uniformsList}function Kg(I,F){let j=de.get(I);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function dE(I,F,j,z,G){F.isScene!==!0&&(F=wt),_e.resetTextureUnits();let ye=F.fog,De=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,xe=J===null?E.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:dt.workingColorSpace,Ie=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ge=N.get(z.envMap||De,Ie),Je=z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ht=!!j.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ke=!!j.morphAttributes.position,ct=!!j.morphAttributes.normal,Kt=!!j.morphAttributes.color,Lt=Qn;z.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Lt=E.toneMapping);let Pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Sn=Pt!==void 0?Pt.length:0,Le=de.get(z),Cn=T.state.lights;if(Ue===!0&&(xt===!0||I!==Z)){let Bt=I===Z&&z.id===Y;q.setState(z,I,Bt)}let vt=!1,is=!1;z.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Cn.state.version||G.isBatchedMesh&&Le.batching===!1||!G.isBatchedMesh&&Le.batching===!0||G.isBatchedMesh&&Le.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Le.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Le.instancing===!1||!G.isInstancedMesh&&Le.instancing===!0||G.isSkinnedMesh&&Le.skinning===!1||!G.isSkinnedMesh&&Le.skinning===!0||G.isInstancedMesh&&Le.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Le.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Le.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Le.instancingMorph===!1&&G.morphTexture!==null||Le.envMap!==Ge||z.fog===!0&&Le.fog!==ye||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==q.numPlanes||Le.numIntersection!==q.numIntersection)||Le.vertexAlphas!==Je||Le.vertexTangents!==ht||Le.morphTargets!==ke||Le.morphNormals!==ct||Le.morphColors!==Kt||Le.morphTargetsCount!==Sn||Le.numLightProbeGrids!==Yg(T.state.lightProbeGridArray)?vt=!0:(Le.outputColorSpace!==xe||Le.toneMapping!==Lt)&&(is=!0):(vt=!0,Le.__version=z.version);let En=Le.currentProgram;(vt===!0||is===!0)&&(En=is===!0?hE(z,F,G,xe,Lt):ya(z,F,G),C&&z.isNodeMaterial&&C.onUpdateProgram(z,En,Le));let Rl=!1,Er=!1,rs=!1,_t=En.getUniforms(),un=Le.uniforms;if(K.useProgram(En.program)&&(Rl=!0,Er=!0,rs=!0),z.id!==Y&&(Y=z.id,Er=!0),Rl||Z!==I){K.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),_t.setValue(k,"projectionMatrix",I.projectionMatrix),_t.setValue(k,"viewMatrix",I.matrixWorldInverse);let tn=_t.map.cameraPosition;tn!==void 0&&tn.setValue(k,je.setFromMatrixPosition(I.matrixWorld)),ie.logarithmicDepthBuffer&&_t.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&_t.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),Z!==I&&(Z=I,Er=!0,rs=!0)}if(Le.needsLights&&(Cn.state.sunShadowMap.length>0&&_t.setValue(k,"sunShadowMap",Cn.state.sunShadowMap,_e),Cn.state.directionalShadowMap.length>0&&_t.setValue(k,"directionalShadowMap",Cn.state.directionalShadowMap,_e),Cn.state.spotShadowMap.length>0&&_t.setValue(k,"spotShadowMap",Cn.state.spotShadowMap,_e),Cn.state.pointShadowMap.length>0&&_t.setValue(k,"pointShadowMap",Cn.state.pointShadowMap,_e)),G.isSkinnedMesh){_t.setOptional(k,G,"bindMatrix"),_t.setOptional(k,G,"bindMatrixInverse");let Bt=G.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),_t.setValue(k,"boneTexture",Bt.boneTexture,_e))}G.isBatchedMesh&&(_t.setOptional(k,G,"batchingTexture"),_t.setValue(k,"batchingTexture",G._matricesTexture,_e),_t.setOptional(k,G,"batchingIdTexture"),_t.setValue(k,"batchingIdTexture",G._indirectTexture,_e),_t.setOptional(k,G,"batchingColorTexture"),G._colorsTexture!==null&&_t.setValue(k,"batchingColorTexture",G._colorsTexture,_e));let _i=j.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&D.update(G,j,En),(Er||Le.receiveShadow!==G.receiveShadow)&&(Le.receiveShadow=G.receiveShadow,_t.setValue(k,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(un.envMapIntensity.value=F.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=PI()),Er){if(_t.setValue(k,"toneMappingExposure",E.toneMappingExposure),Le.needsLights&&fE(un,rs),ye&&z.fog===!0&&fe.refreshFogUniforms(un,ye),fe.refreshMaterialUniforms(un,z,te,se,T.state.transmissionRenderTarget[I.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Bt=M,tn=0;for(let Oi of T.state.lightProbeGridArray)Oi.texture!==null&&(Bt.textures[tn]=Oi.texture,Bt.min[tn]=Oi.boundingBox.min,Bt.max[tn]=Oi.boundingBox.max,Bt.resolution[tn]=Oi.resolution,Bt.intensity[tn]=Oi.intensity,tn++);for(let Oi in Bt)Bt[Oi].length=tn;un.probesSH.value=Bt.textures,un.probesMin.value=Bt.min,un.probesMax.value=Bt.max,un.probesResolution.value=Bt.resolution,un.probesIntensity.value=Bt.intensity}Po.upload(k,jg(Le),un,_e)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Po.upload(k,jg(Le),un,_e),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&_t.setValue(k,"center",G.center),_t.setValue(k,"modelViewMatrix",G.modelViewMatrix),_t.setValue(k,"normalMatrix",G.normalMatrix),_t.setValue(k,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Bt=z.uniformsGroups;for(let tn=0,Oi=Bt.length;tn<Oi;tn++){let Zg=Bt[tn];we.update(Zg,En),we.bind(Zg,En)}}return En}function fE(I,F){I.ambientLightColor.needsUpdate=F,I.sunLights.needsUpdate=F,I.sunLightShadows.needsUpdate=F,I.directionalLights.needsUpdate=F,I.directionalLightShadows.needsUpdate=F,I.pointLights.needsUpdate=F,I.pointLightShadows.needsUpdate=F,I.spotLights.needsUpdate=F,I.spotLightShadows.needsUpdate=F,I.rectAreaLights.needsUpdate=F,I.hemisphereLights.needsUpdate=F}function pE(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(I,F,j){let z=de.get(I);z.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),de.get(I.texture).__webglTexture=F,de.get(I.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:j,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,F){let j=de.get(I);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(I,F=0,j=0){J=I,X=F,H=j;let z=null,G=!1,ye=!1;if(I){let xe=de.get(I);if(xe.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(k.FRAMEBUFFER,xe.__webglFramebuffer),he.copy(I.viewport),ve.copy(I.scissor),$e=I.scissorTest,K.viewport(he),K.scissor(ve),K.setScissorTest($e),Y=-1;return}else if(xe.__webglFramebuffer===void 0)_e.setupRenderTarget(I);else if(xe.__hasExternalTextures)_e.rebindTextures(I,de.get(I.texture).__webglTexture,de.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Je=I.depthTexture;if(xe.__boundDepthTexture!==Je){if(Je!==null&&de.has(Je)&&(I.width!==Je.image.width||I.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(I)}}let Ie=I.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ye=!0);let Ge=de.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ge[F])?z=Ge[F][j]:z=Ge[F],G=!0):I.samples>0&&_e.useMultisampledRTT(I)===!1?z=de.get(I).__webglMultisampledFramebuffer:Array.isArray(Ge)?z=Ge[j]:z=Ge,he.copy(I.viewport),ve.copy(I.scissor),$e=I.scissorTest}else he.copy(Me).multiplyScalar(te).round(),ve.copy(Re).multiplyScalar(te).round(),$e=Qe;if(j!==0&&(z=v),K.bindFramebuffer(k.FRAMEBUFFER,z)&&K.drawBuffers(I,z),K.viewport(he),K.scissor(ve),K.setScissorTest($e),G){let xe=de.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,xe.__webglTexture,j)}else if(ye){let xe=F;for(let Ie=0;Ie<I.textures.length;Ie++){let Ge=de.get(I.textures[Ie]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ie,Ge.__webglTexture,j,xe)}}else if(I!==null&&j!==0){let xe=de.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xe.__webglTexture,j)}Y=-1};function Jg(I){let F=de.get(I);return(F.__readFormat!==I.format||F.__readType!==I.type)&&(F.__readFormat=I.format,F.__readType=I.type,F.__formatReadable=ie.textureFormatReadable(I.format),F.__typeReadable=ie.textureTypeReadable(I.type)),F}this.readRenderTargetPixels=function(I,F,j,z,G,ye,De,xe=0){if(!(I&&I.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=de.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&De!==void 0&&(Ie=Ie[De]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Ge=K.getBoundFramebuffer(k.READ_FRAMEBUFFER);K.bindFramebuffer(k.READ_FRAMEBUFFER,Ie);try{let Je=I.textures[xe],ht=Je.format,ke=Je.type;I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+xe);let ct=Jg(Je);if(ct.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=I.width-z&&j>=0&&j<=I.height-G&&k.readPixels(F,j,z,G,le.convert(ht),le.convert(ke),ye)}finally{K.bindFramebuffer(k.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(I,F,j,z,G,ye,De,xe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=de.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&De!==void 0&&(Ie=Ie[De]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(F>=0&&F<=I.width-z&&j>=0&&j<=I.height-G){let Ge=K.getBoundFramebuffer(k.READ_FRAMEBUFFER);K.bindFramebuffer(k.READ_FRAMEBUFFER,Ie);let Je=I.textures[xe],ht=Je.format,ke=Je.type;I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+xe);let ct=Jg(Je);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Kt),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(F,j,z,G,le.convert(ht),le.convert(ke),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),K.bindFramebuffer(k.READ_FRAMEBUFFER,Ge);let Lt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await xy(k,Lt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Kt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Kt),k.deleteSync(Lt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,F=null,j=0){let z=Math.pow(2,-j),G=Math.floor(I.image.width*z),ye=Math.floor(I.image.height*z),De=F!==null?F.x:0,xe=F!==null?F.y:0;_e.setTexture2D(I,0),K.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,De,xe,G,ye),K.unbindTexture()},this.copyTextureToTexture=function(I,F,j=null,z=null,G=0,ye=0){let De,xe,Ie,Ge,Je,ht,ke,ct,Kt,Lt=I.isCompressedTexture?I.mipmaps[ye]:I.image;if(j!==null)De=j.max.x-j.min.x,xe=j.max.y-j.min.y,Ie=j.isBox3?j.max.z-j.min.z:1,Ge=j.min.x,Je=j.min.y,ht=j.isBox3?j.min.z:0;else{let _t=Math.pow(2,-G);De=Math.floor(I.width*_t),xe=Math.floor(I.height*_t),I.isDataArrayTexture?Ie=Lt.depth:I.isData3DTexture?Ie=Math.floor(Lt.depth*_t):Ie=1,Ge=0,Je=0,ht=0}z!==null?(ke=z.x,ct=z.y,Kt=z.z):(ke=0,ct=0,Kt=0);let Pt=le.convert(F.format),Sn=le.convert(F.type),Le;F.isData3DTexture?(_e.setTexture3D(F,0),Le=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(_e.setTexture2DArray(F,0),Le=k.TEXTURE_2D_ARRAY):(_e.setTexture2D(F,0),Le=k.TEXTURE_2D),K.activeTexture(k.TEXTURE0),K.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),K.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),K.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let Cn=K.getParameter(k.UNPACK_ROW_LENGTH),vt=K.getParameter(k.UNPACK_IMAGE_HEIGHT),is=K.getParameter(k.UNPACK_SKIP_PIXELS),En=K.getParameter(k.UNPACK_SKIP_ROWS),Rl=K.getParameter(k.UNPACK_SKIP_IMAGES);K.pixelStorei(k.UNPACK_ROW_LENGTH,Lt.width),K.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt.height),K.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),K.pixelStorei(k.UNPACK_SKIP_ROWS,Je),K.pixelStorei(k.UNPACK_SKIP_IMAGES,ht);let Er=I.isDataArrayTexture||I.isData3DTexture,rs=F.isDataArrayTexture||F.isData3DTexture;if(I.isDepthTexture){let _t=de.get(I),un=de.get(F),_i=de.get(_t.__renderTarget),Bt=de.get(un.__renderTarget);K.bindFramebuffer(k.READ_FRAMEBUFFER,_i.__webglFramebuffer),K.bindFramebuffer(k.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let tn=0;tn<Ie;tn++)Er&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,de.get(I).__webglTexture,G,ht+tn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,de.get(F).__webglTexture,ye,Kt+tn)),k.blitFramebuffer(Ge,Je,Ge+De,Je+xe,ke,ct,ke+De,ct+xe,k.DEPTH_BUFFER_BIT,k.NEAREST);K.bindFramebuffer(k.READ_FRAMEBUFFER,null),K.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(G!==0||I.isRenderTargetTexture||de.has(I)){let _t=de.get(I),un=de.get(F);K.bindFramebuffer(k.READ_FRAMEBUFFER,O),K.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let _i=0;_i<Ie;_i++)Er?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_t.__webglTexture,G,ht+_i):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_t.__webglTexture,G),rs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,un.__webglTexture,ye,Kt+_i):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,un.__webglTexture,ye),G!==0?k.blitFramebuffer(Ge,Je,Ge+De,Je+xe,ke,ct,ke+De,ct+xe,k.COLOR_BUFFER_BIT,k.NEAREST):rs?k.copyTexSubImage3D(Le,ye,ke,ct,Kt+_i,Ge,Je,De,xe):k.copyTexSubImage2D(Le,ye,ke,ct,Ge,Je,De,xe);K.bindFramebuffer(k.READ_FRAMEBUFFER,null),K.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else rs?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(Le,ye,ke,ct,Kt,De,xe,Ie,Pt,Sn,Lt.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Le,ye,ke,ct,Kt,Lt.width,Lt.height,Ie,Pt,Lt.data):k.texSubImage3D(Le,ye,ke,ct,Kt,De,xe,Ie,Pt,Sn,Lt):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,ke,ct,De,xe,Pt,Sn,Lt.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,ke,ct,Lt.width,Lt.height,Pt,Lt.data):k.texSubImage2D(k.TEXTURE_2D,ye,ke,ct,De,xe,Pt,Sn,Lt);K.pixelStorei(k.UNPACK_ROW_LENGTH,Cn),K.pixelStorei(k.UNPACK_IMAGE_HEIGHT,vt),K.pixelStorei(k.UNPACK_SKIP_PIXELS,is),K.pixelStorei(k.UNPACK_SKIP_ROWS,En),K.pixelStorei(k.UNPACK_SKIP_IMAGES,Rl),ye===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Le),K.unbindTexture()},this.initRenderTarget=function(I){de.get(I).__webglFramebuffer===void 0&&_e.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?_e.setTextureCube(I,0):I.isData3DTexture?_e.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?_e.setTexture2DArray(I,0):_e.setTexture2D(I,0),K.unbindTexture()},this.resetState=function(){X=0,H=0,J=null,K.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var cx={type:"change"},sm={type:"start"},ux={type:"end"},kh=new Cr,lx=new mn,NI=Math.cos(70*Rh.DEG2RAD),on=new L,Gn=2*Math.PI,bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rm=1e-6,yc=class extends rc{constructor(e,t=null){super(e,t),this.state=bt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bi.ROTATE,MIDDLE:Bi.DOLLY,RIGHT:Bi.PAN},this.touches={ONE:Vi.ROTATE,TWO:Vi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Nn,this._lastTargetPosition=new L,this._quat=new Nn().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new To,this._sphericalDelta=new To,this._scale=1,this._panOffset=new L,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new L,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=LI.bind(this),this._onPointerDown=DI.bind(this),this._onPointerUp=OI.bind(this),this._onContextMenu=HI.bind(this),this._onMouseWheel=kI.bind(this),this._onKeyDown=BI.bind(this),this._onTouchStart=VI.bind(this),this._onTouchMove=zI.bind(this),this._onMouseDown=UI.bind(this),this._onMouseMove=FI.bind(this),this._interceptControlDown=GI.bind(this),this._interceptControlUp=WI.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=bt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(cx),this.update(),this.state=bt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;on.copy(t).sub(this.target),on.applyQuaternion(this._quat),this._spherical.setFromVector3(on),this.autoRotate&&this.state===bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Gn:i>Math.PI&&(i-=Gn),r<-Math.PI?r+=Gn:r>Math.PI&&(r-=Gn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(on.setFromSpherical(this._spherical),on.applyQuaternion(this._quatInverse),t.copy(this.target).add(on),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=on.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=on.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(kh.origin.copy(this.object.position),kh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(kh.direction))<NI?this.object.lookAt(this.target):(lx.setFromNormalAndCoplanarPoint(this.object.up,this.target),kh.intersectPlane(lx,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>rm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rm||this._lastTargetPosition.distanceToSquared(this.target)>rm?(this.dispatchEvent(cx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gn/60*this.autoRotateSpeed*e:Gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){on.setFromMatrixColumn(t,0),on.multiplyScalar(-e),this._panOffset.add(on)}_panUp(e,t){this.screenSpacePanning===!0?on.setFromMatrixColumn(t,1):(on.setFromMatrixColumn(t,0),on.crossVectors(this.object.up,on)),on.multiplyScalar(e),this._panOffset.add(on)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;on.copy(r).sub(this.target);let s=on.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function DI(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function LI(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function OI(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ux),this.state=bt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function UI(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=bt.DOLLY;break;case Bi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=bt.ROTATE}break;case Bi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=bt.PAN}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(sm)}function FI(n){switch(this.state){case bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function kI(n){this.enabled===!1||this.enableZoom===!1||this.state!==bt.NONE||(n.preventDefault(),this.dispatchEvent(sm),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ux))}function BI(n){this.enabled!==!1&&this._handleKeyDown(n)}function VI(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Vi.ROTATE:if(this.enableRotate===!1){this.state=bt.NONE;break}this._handleTouchStartRotate(n),this.state=bt.TOUCH_ROTATE;break;case Vi.PAN:if(this.enablePan===!1){this.state=bt.NONE;break}this._handleTouchStartPan(n),this.state=bt.TOUCH_PAN;break;default:this.state=bt.NONE}break;case 2:switch(this.touches.TWO){case Vi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=bt.TOUCH_DOLLY_PAN;break;case Vi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=bt.TOUCH_DOLLY_ROTATE;break;default:this.state=bt.NONE}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(sm)}function zI(n){switch(this._trackPointer(n),this.state){case bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=bt.NONE}}function HI(n){this.enabled!==!1&&n.preventDefault()}function GI(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function WI(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Fe={w:695,d:306,h:265},zt={x0:0,x1:30,z0:0,z1:291,h:80},It={x0:30,x1:542,z0:0,z1:306,h:1.4},dn=[{x0:0,x1:65,z0:291,z1:306},{x0:636,x1:695,z0:289,z1:306}],Ot={z0:40,z1:210,y0:80,h:180},Ut={z0:185,z1:275,h:210},pt={x0:651,x1:695,z0:88,z1:142,h:82},Wi=50,Oo=[["01","#b07a48"],["02","#e9e6dc"],["03","#7b5f47"],["04","#a8623a"],["05","#6d5d52"],["06","#bdb7a3"],["07","#d0a463"],["08","#c3ad8c"],["10","#c9cccb"],["11","#a8adaa"],["12","#d9d5c4"]],Bh=["fridge","steelShelf","bookshelf","lowTable","desk","drawers","box","sill"],vs={fridge:{},steelShelf:{},bookshelf:{},lowTable:{},foldedTable:{},desk:{},chair:{},sofa:{},drawers:{},hanger:{},mattress:{on:["mattress"]},microwave:{on:Bh},cooler:{on:Bh},bin:{on:Bh},box:{on:Bh}},hx=[{type:"fridge",name:"\uB0C9\uC7A5\uACE0",w:50,d:47,h:125,x:56.5,z:33,rot:90},{type:"bookshelf",name:"\uB098\uBB34 \uCC45\uC7A5",w:80,d:40,h:190,x:50,z:251,rot:90},{type:"steelShelf",name:"\uCCA0\uC81C \uCC45\uC7A5",w:91,d:48,h:190,x:642.5,z:24,rot:0},{type:"lowTable",name:"\uC88C\uC2DD \uD14C\uC774\uBE14",w:150,d:75,h:33,x:215,z:75,rot:0,est:!0},{type:"mattress",name:"\uC811\uC774\uC2DD \uB9E4\uD2B8\uB9AC\uC2A4 1",w:100,d:110,h:30,x:155,z:251,rot:0,fold:"closed",estH:!0},{type:"mattress",name:"\uC811\uC774\uC2DD \uB9E4\uD2B8\uB9AC\uC2A4 2",w:100,d:110,h:30,x:255,z:251,rot:0,fold:"closed",estH:!0},{type:"microwave",name:"\uC804\uC790\uB808\uC778\uC9C0",w:47,d:36,h:28,x:56.5,z:33,rot:90,est:!0},{type:"cooler",name:"\uC544\uC774\uC2A4\uBC15\uC2A4",w:85,d:43,h:43,x:642.5,z:24,rot:0,est:!0},{type:"bin",name:"\uC218\uB0A9\uD568",w:40,d:55,h:30,x:52,z:90,rot:180,est:!0}],dx=[["mattress","\uB9E4\uD2B8\uB9AC\uC2A4 \uC2F1\uAE00",200,100,20],["mattress","\uB9E4\uD2B8\uB9AC\uC2A4 \uC288\uD37C\uC2F1\uAE00",200,110,20],["mattress","\uB9E4\uD2B8\uB9AC\uC2A4 \uD038",200,150,20],["lowTable","\uC88C\uC2DD \uD14C\uC774\uBE14",120,60,33],["sofa","2\uC778 \uC18C\uD30C",140,80,78],["bookshelf","\uCC45\uC7A5",80,30,180],["drawers","\uC11C\uB78D\uC7A5",60,45,80],["box","\uC9C1\uC811 \uC785\uB825",60,60,60]];var om=n=>[[n.x0,n.z0],[n.x1,n.z0],[n.x1,n.z1],[n.x0,n.z1]];function bs(n){let e=n.rot*Math.PI/180,t=Math.cos(e),i=Math.sin(e);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,s])=>{let o=r*n.w/2,a=s*n.d/2;return[n.x+o*t+a*i,n.z-o*i+a*t]})}function Vr(n){let e=n.map(i=>i[0]),t=n.map(i=>i[1]);return{x0:Math.min(...e),x1:Math.max(...e),z0:Math.min(...t),z1:Math.max(...t)}}function am(n,e,t=.5){for(let i of[n,e])for(let r=0;r<i.length;r++){let[s,o]=i[r],[a,c]=i[(r+1)%i.length],l=Math.hypot(a-s,c-o),u=(c-o)/l,h=(s-a)/l,d=n.map(m=>m[0]*u+m[1]*h),g=e.map(m=>m[0]*u+m[1]*h);if(Math.max(...d)-Math.min(...g)<=t||Math.max(...g)-Math.min(...d)<=t)return!1}return!0}var fx=(n,e,t)=>{let i=n.rot*Math.PI/180,r=e-n.x,s=t-n.z,o=r*Math.cos(i)-s*Math.sin(i),a=r*Math.sin(i)+s*Math.cos(i);return Math.abs(o)<=n.w/2&&Math.abs(a)<=n.d/2},cm=(()=>{let n=Ut.z1-Ut.z0,e=[[Fe.w,Ut.z1]];for(let t=0;t<=12;t++){let i=t/12*(Math.PI/2);e.push([Fe.w-n*Math.sin(i),Ut.z1-n*Math.cos(i)])}return e})(),px=[{name:"\uCC3D\uD2C0",poly:om(zt),top:zt.h},{name:"\uC138\uBA74\uB300",poly:om(pt),top:pt.h},...dn.map(n=>({name:"\uAE30\uB465",poly:om(n),top:Fe.h}))];function zr(n){let e=new Map,t=[...n.filter(i=>!vs[i.type].on),...n.filter(i=>vs[i.type].on)];for(let i of t){let r=i.x<=It.x1?It.h:0,s=null,o=vs[i.type].on;if(o){for(let[a,c]of e){let l=c.y+c.it.h;o.includes(c.it.type)&&l>r&&fx(c.it,i.x,i.z)&&(r=l,s=a)}o.includes("sill")&&i.x<=zt.x1&&i.z<=zt.z1&&zt.h>r&&(r=zt.h,s=null)}e.set(i.id,{it:i,y:r,base:s})}return e}function mx(n,e,t,i,r=[]){let s=vs[n.type].on??[],o=t.filter(c=>s.includes(c.type)&&c.id!==n.id&&!r.includes(c.id)).map(c=>({y:i.get(c.id).y+c.h,has:l=>fx(c,l.x,l.z)}));s.includes("sill")&&o.push({y:zt.h,has:c=>c.x>=zt.x0&&c.x<=zt.x1&&c.z>=zt.z0&&c.z<=zt.z1});for(let c of o.sort((l,u)=>u.y-l.y)){let l=e(c.y);if(l&&c.has(l))return{...l,y:c.y}}let a=e(It.h);return a&&{...a,y:a.x<=It.x1?It.h:0}}function ur(n,e){let t=[];for(let[i,r]of e)r.base===n&&t.push(i,...ur(i,e));return t}function lm(n,e=zr(n)){let t=new Map(n.map(s=>[s.id,[]])),i=(s,o)=>{t.get(s).includes(o)||t.get(s).push(o)},r=new Map(n.map(s=>[s.id,bs(s)]));return n.forEach((s,o)=>{let a=r.get(s.id),c=e.get(s.id).y,l=Vr(a);(l.x0<-.5||l.z0<-.5||l.x1>Fe.w+.5||l.z1>Fe.d+.5)&&i(s.id,"\uBCBD \uBC16\uC73C\uB85C \uB098\uAC10"),c+s.h>Fe.h&&i(s.id,"\uCC9C\uC7A5\uBCF4\uB2E4 \uB192\uC74C");for(let u of px)c<u.top-.5&&am(a,u.poly)&&i(s.id,`${u.name} \uC790\uB9AC\uC640 \uACB9\uCE68`);c<Ut.h&&am(a,cm)&&i(s.id,"\uBB38 \uC5EC\uB294 \uACF5\uAC04\uC744 \uB9C9\uC74C");for(let u of n.slice(o+1)){let h=e.get(u.id).y;c<h+u.h-.5&&h<c+s.h-.5&&am(a,r.get(u.id))&&(i(s.id,`${u.name} \uC790\uB9AC\uC640 \uACB9\uCE68`),i(u.id,`${s.name} \uC790\uB9AC\uC640 \uACB9\uCE68`))}}),t}var gx=(n,e,t)=>{let i=t.get(n.id).y,r=new Set([n.id,...ur(n.id,t)]);return[...px.filter(s=>i<s.top-.5).map(s=>({...Vr(s.poly),name:s.name})),...e.filter(s=>{let o=t.get(s.id);return!r.has(s.id)&&o.y<i+n.h-.5&&i<o.y+s.h-.5}).map(s=>({...Vr(bs(s)),name:s.name}))]},_x=({type:n,w:e,d:t,h:i,alt:r})=>n==="foldedTable"?{type:"lowTable",w:Math.max(e,i),d:Math.min(e,i),h:r??33,alt:t}:{type:"foldedTable",w:Math.min(e,t),d:r??8,h:Math.min(260,Math.max(e,t)),alt:i};function yx(n,e){let t=n.rot*Math.PI/180,i=o=>({x:n.x+o*Math.cos(t),z:n.z-o*Math.sin(t)});if(n.fold==="open")return{fold:"closed",w:n.w/2,h:n.h*2,...i(-(n.dir??1)*n.w/4)};let r=[1,-1,0].map(o=>({fold:"open",w:n.w*2,h:n.h/2,dir:o,...i(o*n.w/2)})),s=o=>{let a=e.map(u=>u.id===n.id?{...u,...o}:u),c=zr(e),l=zr(a);return!lm(a,l).get(n.id).length&&a.every(u=>c.get(u.id).y===l.get(u.id).y)};return r.find(s)??r[2]}function um(n,e,t=zr(e)){let i=Vr(bs(n)),r=gx(n,e,t),s=(i.x0+i.x1)/2,o=(i.z0+i.z1)/2,a=(d,g)=>{let[m,x,_,f]=d==="x"?["x0","x1","z0","z1"]:["z0","z1","x0","x1"],S=d==="x"?o:s,R={at:g?d==="x"?Fe.w:Fe.d:0,name:"\uBCBD",side:S};for(let M of r){if(M[_]>=i[f]-.5||M[f]<=i[_]+.5)continue;let P=g?M[m]:M[x];if(g?P>=i[x]-.5&&P<R.at:P<=i[m]+.5&&P>R.at){let T=Math.max(M[_],i[_]),p=Math.min(M[f],i[f]);R={at:P,name:M.name,side:S>=T&&S<=p?S:(T+p)/2}}}return R},c=a("x",!1),l=a("x",!0),u=a("z",!1),h=a("z",!0);return[{dir:"\uCC3D\uBB38 \uCABD",name:c.name,from:[c.at,c.side],to:[i.x0,c.side]},{dir:"\uBB38 \uCABD",name:l.name,from:[i.x1,l.side],to:[l.at,l.side]},{dir:"\uAC8C\uC2DC\uD310 \uCABD",name:u.name,from:[u.side,u.at],to:[u.side,i.z0]},{dir:"\uD654\uC774\uD2B8\uBCF4\uB4DC \uCABD",name:h.name,from:[h.side,i.z1],to:[h.side,h.at]}].map(d=>({...d,cm:Math.max(0,Math.round((d.to[0]-d.from[0]+d.to[1]-d.from[1])*10)/10)}))}function hm(n,e,t,i,r=!0){let s={...n,x:Math.round(e),z:Math.round(t)},o=Vr(bs(s));if(r){let c=zr(i.map(h=>h.id===n.id?s:h)),l=gx(s,i,c).filter(h=>h.x0<o.x1+6&&h.x1>o.x0-6&&h.z0<o.z1+6&&h.z1>o.z0-6),u=(h,d,g)=>{let m=0,x=5;for(let _ of g)for(let f of[_-h,_-d])Math.abs(f)<x&&(x=Math.abs(f),m=f);return m};s.x+=u(o.x0,o.x1,[0,Fe.w,...l.flatMap(h=>[h.x0,h.x1])]),s.z+=u(o.z0,o.z1,[0,Fe.d,...l.flatMap(h=>[h.z0,h.z1])]),o=Vr(bs(s))}let a=(c,l,u)=>l-c>u?u/2-(c+l)/2:c<0?-c:l>u?u-l:0;return{x:s.x+a(o.x0,o.x1,Fe.w),z:s.z+a(o.z0,o.z1,Fe.d)}}var Ft=(n,e={})=>new Dr({color:n,roughness:.8,...e});function Be(n,e,t,i,r,s,o,a){let c=new Nt(new Mi(e,t,i),typeof a=="string"?Ft(a):a);return c.position.set(r,s+t/2,o),c.castShadow=c.receiveShadow=!0,n.add(c),c}function Hh(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let r=new La(i);return r.colorSpace=nn,r.wrapS=r.wrapT=Ir,r.anisotropy=8,r}var qI=()=>Hh(256,256,(n,e,t)=>{n.fillStyle="#7d4526",n.fillRect(0,0,e,t);for(let i=0;i<260;i++)n.fillStyle=`rgba(${Math.random()<.5?"50,22,10":"170,100,60"},${Math.random()*.16})`,n.fillRect(0,Math.random()*t,e,1+Math.random()*3)}),XI=()=>Hh(1024,1024,(n,e)=>{let t=e/2;for(let i=0;i<2;i++)for(let r=0;r<2;r++){let s=(r+i)%2?3:-2;n.fillStyle=`rgb(${47+s},${72+s},${104+s})`,n.fillRect(r*t,i*t,t,t);for(let o=0;o<t;o+=8){n.fillStyle="rgba(14,26,46,.5)",n.fillRect(r*t,i*t+o,t,3);for(let a=0;a<t;a+=4)n.fillStyle=`rgba(150,180,212,${Math.random()*.34})`,n.fillRect(r*t+a,i*t+o+3,3,4)}n.strokeStyle="rgba(8,16,32,.75)",n.lineWidth=3,n.strokeRect(r*t,i*t,t,t)}}),$I=()=>Hh(256,256,(n,e,t)=>{n.fillStyle="#d3bf95",n.fillRect(0,0,e,t);for(let i=0;i<700;i++)n.fillStyle=`rgba(150,120,70,${Math.random()*.12})`,n.fillRect(Math.random()*e,Math.random()*t,3,2);n.strokeStyle="rgba(110,85,45,.55)",n.lineWidth=2,n.strokeRect(0,0,e,t)}),YI,xx=()=>Ft("#ffffff",{map:YI??=qI(),roughness:.55}),vx=["#f0ede4","#2d4f86","#8e2f35","#d2b04a","#3e6b4f","#5a4a72","#c9c5bb"],jI=(n,e,t,i,r,s)=>{let o=Math.min(t-5,32),a=t/2-2,c=e-4,l=-c/2;for(let[u,h,d,g]of s){let m=c*u,x=Math.min(h,r-2);if(g==="books"){let _=Math.min(17,o);for(let f=0,S=Math.round(i);f<m-4;S++){let R=2.4+S*7%4*.6,M=Math.min(r-2,h-S*5%4);Be(n,R-.2,M,_,l+f+R/2,i,a-_/2,vx[S%vx.length]),f+=R}}else if(g==="games")d.forEach((_,f)=>{(f+1)*5<r&&Be(n,m-4-f*1.5,4.8,o*.8,l+m/2,i+f*5,a-o*.4,_)});else if(d&&(Be(n,m-2,x,o,l+m/2,i,a-o/2,d),g==="lid"&&Be(n,m-1.4,Math.min(3,x/5),o+.6,l+m/2,i+x*.82,a-o/2,"#f4f3ee"),g==="label"&&Be(n,m*.35,x*.25,.4,l+m/2,i+x*.45,a+.1,"#f4f3ee"),g==="crate"))for(let _=0;_<3;_++)Be(n,m-8,1.6,.4,l+m/2,i+x*(.25+_*.22),a+.1,"#57583f");l+=m}},Vh="#b98f62",zh="#7b7a55",xc="#e6e6e1",Sx="#33486a",fm="#8b9096",KI=[[[.82,25,null,"books"],[.18,24,Sx,"label"]],[[.62,24,null,"books"],[.38,17,xc,"label"]],[[.5,23,zh,"crate"],[.5,23,zh,"crate"]],[[.45,24,xc,"lid"],[.1,0,null],[.45,18,Vh,"label"]],[[.45,0,["#2f5fa8","#b8332f","#e0b23c","#3d7d58"],"games"],[.1,0,null],[.45,0,["#5a4a72","#d9752f","#2f6f86"],"games"]],[[.33,18,fm,"label"],[.33,18,fm,"label"],[.34,0,null]]],JI=[[[.5,30,Vh,"label"],[.5,30,Vh,"label"]],[[.34,24,xc,"lid"],[.33,24,xc,"lid"],[.33,24,xc,"lid"]],[[.5,22,Sx,"label"],[.12,0,null],[.38,18,fm,"label"]],[[.46,26,Vh,"label"],[.54,25,null,"books"]],[[.4,20,zh,"crate"],[.4,20,zh,"crate"],[.2,0,null]]],bx=(n,{w:e,h:t,d:i,added:r},s,o)=>{let c=Ft(s),l=o.length;Be(n,2.5,t,i,-e/2+2.5/2,0,0,c),Be(n,2.5,t,i,e/2-2.5/2,0,0,c),Be(n,e-2*2.5,t,1.5,0,0,-i/2+.75,c);for(let h=0;h<=l;h++)Be(n,e-2*2.5,2.5,i-1,0,h*(t-2.5)/l,0,c);if(r)return;let u=(t-2.5)/l-2.5;o.forEach((h,d)=>jI(n,e-2*2.5,i,d*(t-2.5)/l+2.5,u,h))},dm=(n,e,t,i,r,s)=>{for(let o of[-1,1])for(let a of[-1,1])Be(n,r,i,r,o*(e/2-r*1.6),0,a*(t/2-r*1.6),s)},ZI={fridge(n,{w:e,d:t,h:i}){let r=Ft("#5f605e",{metalness:.55,roughness:.38}),s=i*.62;Be(n,e,i,t-3,0,0,-1.5,r),Be(n,e-.6,s-3,3,0,2,t/2-1.5,r),Be(n,e-.6,i-s-1.5,3,0,s+1,t/2-1.5,r),Be(n,e*.8,1.2,.8,0,s-4,t/2+.2,"#d6d7d8")},microwave(n,{w:e,d:t,h:i}){Be(n,e,i,t,0,0,0,Ft("#9b1530",{roughness:.35}));let r=new Nt(new bo(1,40),Ft("#17171a",{roughness:.2}));r.scale.set(e*.28,i*.36,1),r.position.set(-e*.12,i/2,t/2+.2),n.add(r),Be(n,1.6,i*.65,2,e*.25,i*.17,t/2+1,"#d9d9dc")},cooler(n,{w:e,d:t,h:i}){Be(n,e*.96,i*.84,t*.94,0,0,0,"#2f5c93"),Be(n,e,i*.16,t,0,i*.84,0,"#d3d5d4");for(let r of[-1,1])Be(n,2,i*.45,t*.5,r*(e/2-1),i*.3,0,"#d3d5d4")},steelShelf:(n,e)=>bx(n,e,"#8f9a80",JI),bookshelf:(n,e)=>bx(n,e,"#363230",KI),lowTable(n,{w:e,d:t,h:i,color:r}){Be(n,e,3,t,0,i-3,0,r||xx()),dm(n,e*.92,t*.9,i-3,4.5,Ft("#ecebe6"))},desk(n,{w:e,d:t,h:i}){Be(n,e,3,t,0,i-3,0,"#d9c4a0"),dm(n,e,t,i-3,4,Ft("#3b3d42",{metalness:.4}))},foldedTable(n,{w:e,d:t,h:i,color:r}){Be(n,e,i,t*.4,0,0,-t*.3,r||xx()),Be(n,e*.92,i*.96,t*.4,0,i*.02,t*.1,"#26262a");for(let s of[.06,.9])Be(n,e*.8,3,t*.2,0,i*s,t*.4,Ft("#c3c5c8",{metalness:.6,roughness:.3}))},mattress(n,{w:e,d:t,h:i,fold:r}){let s=Ft("#565a68"),o=Ft("#646979"),a=(c,l)=>{Be(n,e-.4,c*.85,t-.4,0,l,0,s),Be(n,e-1,c*.15,t-1,0,l+c*.85,0,o)};if(r==="closed"){a(i*.49,0),a(i*.49,i*.51);return}a(i,0),r&&Be(n,.8,.3,t-1,0,i,0,"#474b57")},chair(n,{w:e,d:t,h:i}){let r=Math.min(45,i*.55),s=Ft("#3b3d42");dm(n,e,t,r,3,s),Be(n,e,4,t,0,r-4,0,"#6d7480"),Be(n,e,i-r,4,0,r,-t/2+2,"#6d7480")},sofa(n,{w:e,d:t,h:i}){let r=Ft("#77706a"),s=Math.min(42,i*.55);Be(n,e,s,t,0,0,0,r),Be(n,e,i-s,t*.25,0,s,-t*.375,r);for(let o of[-1,1])Be(n,14,(i-s)*.5,t*.75,o*(e/2-7),s,t*.125,r)},drawers(n,{w:e,d:t,h:i}){Be(n,e,i,t-2,0,0,-1,"#e9e5dc");for(let r=0;r<4;r++)Be(n,e-3,i/4-2,2,0,r*i/4+1,t/2-1,"#f4f1ea"),Be(n,e*.25,1.2,1,0,r*i/4+i/8,t/2+.4,"#8c8577")},hanger(n,{w:e,d:t,h:i}){let r=Ft("#2f3136",{metalness:.4});for(let s of[-1,1])Be(n,3,i,3,s*(e/2-2),0,0,r),Be(n,3,3,t,s*(e/2-2),0,0,r);Be(n,e,3,3,0,i-3,0,r)},bin(n,{w:e,d:t,h:i}){let s=Ft("#e2dfd1");Be(n,e,1.5,t,0,0,0,s);for(let o of[-1,1])Be(n,1.5,i-1.5,t,o*(e/2-1.5/2),1.5,0,s);Be(n,e-2*1.5,i-1.5,1.5,0,1.5,-t/2+1.5/2,s),Be(n,e-2*1.5,i*.45,1.5,0,1.5,t/2-1.5/2,s)},box:(n,{w:e,d:t,h:i})=>Be(n,e,i,t,0,0,0,"#b9c2cc")};function Ex(n){let e=new hn;return ZI[n.type](e,n),e.userData.id=n.id,e}function Gh(n){n.traverse(e=>{e.geometry?.dispose(),e.material&&!e.material.map&&e.material.dispose()})}var Ss=(n=.06,e={})=>Ft("#fdfdfb",{roughness:.95,emissive:"#fdfdfb",emissiveIntensity:n+.22,...e});function Mx(){let n=new hn,e=Ss(),t=Fe.w,i=Fe.d,r=Fe.h,s=(U,ne,pe,se,te,Q,Te,Me)=>{let Re=new yn(ne-U,se-pe);Re.rotateX(-Math.PI/2);let Qe=Re.attributes.position,Pe=Re.attributes.uv;for(let Ue=0;Ue<Qe.count;Ue++)Pe.setXY(Ue,(Qe.getX(Ue)+(U+ne)/2-ne)/Te,-(Qe.getZ(Ue)+(pe+se)/2-pe)/Me);let St=new Nt(Re,Ft("#ffffff",{map:Q,roughness:.97}));St.position.set((U+ne)/2,te,(pe+se)/2),St.receiveShadow=!0,n.add(St)};s(It.x0,It.x1,0,i,It.h,XI(),Wi*2,Wi*2),s(It.x1,t,0,i,0,$I(),45,45);let o=Ft("#b07a48",{roughness:.6}),a=Math.ceil(i/120);for(let U=0;U<a;U++){let ne=U*120,pe=Math.min(i,ne+119.7);Be(n,2.9,It.h+.4,pe-ne,It.x1-.6,0,(ne+pe)/2,o)}let c=Ss(.15,{transparent:!0}),l=Ss(.09,{transparent:!0}),u=Ft("#4b4142",{transparent:!0}),h=Ft("#c3c8c6",{transparent:!0}),d=[c,l,h,u],g=new or({color:"#c3c8c6"});for(let U of dn){Be(n,U.x1-U.x0,r,U.z1-U.z0,(U.x0+U.x1)/2,0,(U.z0+U.z1)/2,[c,c,h,h,l,l]).castShadow=!1;let ne=new Nr(new hs(new Mi(U.x1-U.x0,r,U.z1-U.z0)),g);ne.position.set((U.x0+U.x1)/2,r/2,(U.z0+U.z1)/2),n.add(ne),Be(n,U.x1-U.x0+1,9,U.z1-U.z0+1,(U.x0+U.x1)/2,0,(U.z0+U.z1)/2,u).castShadow=!1}Be(n,zt.x1,zt.h,zt.z1,zt.x1/2,0,zt.z1/2,e).castShadow=!1,Be(n,1,9,zt.z1,zt.x1+.5,0,zt.z1/2,"#4b4142").castShadow=!1;let m=pt.z1-pt.z0,x=pt.x1-pt.x0,_=(pt.x0+pt.x1)/2,f=(pt.z0+pt.z1)/2,S=Ft("#fbfbf9",{roughness:.25}),R=Ft("#b9bcbf",{metalness:.6,roughness:.25});Be(n,x,5,m,_,pt.h-5,f,S),Be(n,x*.8,14,m*.8,_+3,pt.h-19,f,S);let M=new Nt(new bo(1,40),Ft("#cfd6d8",{roughness:.3}));M.rotation.x=-Math.PI/2,M.scale.set(x*.32,m*.38,1),M.position.set(_-5,pt.h+.2,f),n.add(M),Be(n,4,12,4,pt.x1-8,pt.h,f,R),Be(n,14,2.5,3,pt.x1-14,pt.h+10,f,R),Be(n,4,pt.h-45,4,_+5,26,f,R),Be(n,pt.x1-_-5,4,4,(pt.x1+_+5)/2,26,f,R);let P=[],T=(U,ne,pe,se=.15)=>{let te=new hn,Q=new hn,Te=new Nt(new yn(ne,r),Ss(se));Te.position.y=r/2,Te.receiveShadow=!0,te.add(Te);let Me=new Nt(new yn(ne,9),Ft("#4b4142"));return Me.position.set(0,4.5,.4),te.add(Me,Q),pe(te),n.add(te),P.push({g:te,inside:U}),{g:te,d:Q}},p=(U,ne,pe,se,te,Q,Te)=>Be(U,se,te,2,ne,pe,Q,Te).castShadow=!1,y=T(U=>U.z>0,t,U=>U.position.set(t/2,0,0),.06),b=U=>U-t/2;p(y.d,b(125),118,60,88,1,"#4a2030"),p(y.d,b(125),123,52,78,1.4,Ss());for(let U of[290,425])p(y.d,b(U),135,115,85,1,"#e8c48a"),p(y.d,b(U),139,107,77,1.4,"#e3a866");let E=T(U=>U.z<i,t,U=>{U.position.set(t/2,0,i),U.rotation.y=Math.PI}),A=U=>t/2-U;p(E.d,A(250),110,94,74,1,"#b9bcbd"),p(E.d,A(250),113,88,68,1.4,Ss()),p(E.d,A(385),170,90,4,1,"#a8703c");for(let U=0;U<5;U++)Be(E.d,2.5,2.5,7,A(349+U*18),171,4,"#a8703c").castShadow=!1;let C=T(U=>U.x<t,i,U=>{U.position.set(t,0,i/2),U.rotation.y=-Math.PI/2}),v=U=>U-i/2,O=(Ut.z0+Ut.z1)/2,B=Ut.z1-Ut.z0;p(C.g,v(O),0,B+8,Ut.h+4,.5,"#c77a24"),p(C.g,v(O),0,B,Ut.h,1.2,"#d6b25c"),Be(C.g,12,2,3,v(Ut.z0+11),98,4,Ft("#b8babc",{metalness:.6,roughness:.3})),Be(C.g,14,7,3,v(Ut.z0+9),115,3,"#2a2a2c"),p(C.d,v(115),105,46,86,1,"#8d6a3f"),p(C.d,v(115),109,38,78,1.4,"#c4d0d2");let X=T(U=>U.x>0,i,U=>{U.position.set(0,0,i/2),U.rotation.y=Math.PI/2}),H=U=>i/2-U,J=Ot.z1-Ot.z0,Y=H((Ot.z0+Ot.z1)/2);p(X.g,Y,Ot.y0,J,Ot.h,.5,"#f4f7f8");let Z=Ft("#3a4042",{roughness:.15});for(let U of[-1,1])p(X.g,Y+U*J/4,Ot.y0+5,J/2-8,58,1.2,Z),p(X.g,Y+U*J/4,Ot.y0+69,J/2-8,Ot.h-75,1.2,Z);let he=Hh(64,1,U=>{let ne=U.createLinearGradient(0,0,64,0);ne.addColorStop(0,"rgba(70,76,80,.10)"),ne.addColorStop(.35,"rgba(70,76,80,.04)"),ne.addColorStop(1,"rgba(60,66,70,0)"),U.fillStyle=ne,U.fillRect(0,0,64,1)});he.wrapS=oi;let ve=(U,ne,pe)=>{let se=new Nt(new yn(Math.abs(pe-ne),r),new Ei({map:he,transparent:!0,depthWrite:!1}));se.position.set((ne+pe)/2,r/2,.3),pe<ne&&(se.rotation.z=Math.PI),U.add(se)};ve(E.g,A(dn[0].x1),A(dn[0].x1+12)),ve(E.g,A(dn[1].x0),A(dn[1].x0-12)),ve(C.g,v(dn[1].z0),v(dn[1].z0-12)),ve(X.g,H(dn[0].z0),H(dn[0].z0-12));let $e=new Nt(new yn(t,i),Ss(0));$e.rotation.x=Math.PI/2,$e.position.set(t/2,r,i/2),n.add($e);for(let U of[135,345,565]){let ne=new Nt(new yn(121,30),new Ei({color:"#ffffff"}));ne.rotation.x=Math.PI/2,ne.position.set(U,r-.5,i/2),n.add(ne)}return{room:n,molding:o,walls:P,pillarMats:d,decor:[y.d,E.d,C.d]}}var vc=class n extends Nt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,r=t.color!==void 0?new Ke(t.color):new Ke(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new mn,h=new L,d=new L,g=new L,m=new lt,x=new L(0,0,-1),_=new Mt,f=new L,S=new L,R=new Mt,M=new lt,P=new Ln(s,o,{samples:l,type:Fn}),T=new li({name:c.name!==void 0?c.name:"unspecified",uniforms:Ch.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=P.texture,T.uniforms.color.value=r,T.uniforms.textureMatrix.value=M,this.material=T,this.onBeforeRender=function(p,y,b){let E=this.getReflectionCamera(b);if(d.setFromMatrixPosition(i.matrixWorld),g.setFromMatrixPosition(b.matrixWorld),m.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),f.subVectors(d,g),f.dot(h)>0===!0&&this.forceUpdate===!1)return;f.reflect(h).negate(),f.add(d),m.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(g),S.subVectors(d,x),S.reflect(h).negate(),S.add(d),E.position.copy(f),E.up.set(0,1,0),E.up.applyMatrix4(m),E.up.reflect(h),E.lookAt(S),E.far=b.far,E.updateMatrixWorld(),E.projectionMatrix.copy(b.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(E.projectionMatrix),M.multiply(E.matrixWorldInverse),M.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(E.matrixWorldInverse),_.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let C=E.projectionMatrix;E.isOrthographicCamera?(R.x=(Math.sign(_.x)+C.elements[8])/C.elements[0],R.y=(Math.sign(_.y)+C.elements[9])/C.elements[5],R.z=-b.far,R.w=1):(R.x=(Math.sign(_.x)+C.elements[8])/C.elements[0],R.y=(Math.sign(_.y)+C.elements[9])/C.elements[5],R.z=-1,R.w=(1+C.elements[10])/C.elements[14]),_.multiplyScalar(2/_.dot(R)),C.elements[2]=_.x,C.elements[6]=_.y,E.isOrthographicCamera?(C.elements[10]=_.z-a,C.elements[14]=_.w-1):(C.elements[10]=_.z+1-a,C.elements[14]=_.w),i.visible=!1;let v=p.getRenderTarget(),O=p.xr.enabled,B=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(P),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(y,E),p.xr.enabled=O,p.shadowMap.autoUpdate=B,p.setRenderTarget(v);let X=b.viewport;X!==void 0&&p.state.viewport(X),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return P},this.dispose=()=>{super.dispose(),P.dispose(),i.material.dispose()},this.getReflectionCamera=function(p){let y=this._reflectionCameras.get(p);return y===void 0&&(y=p.clone(),this._reflectionCameras.set(p,y)),y}}};vc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Tx(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Ht;c.morphTargetsRelative=a;let l=0;for(let u=0;u<n.length;++u){let h=n[u],d=0,g=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),g++}if(g!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let g=n[d].index;for(let m=0;m<g.count;++m)h.push(g.getX(m)+u);u+=n[d].attributes.position.count}c.setIndex(h)}for(let u in s){let h=wx(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let g=[];for(let x=0;x<o[u].length;++x)g.push(o[u][x][d]);let m=wx(g);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function wx(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Hn:u.gpuType;if(r===-1&&(r=h),r!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new gn(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,g=u.count;d<g;d++)for(let m=0;m<t;m++){let x=u.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var QI=new Float64Array(1),_L=new Int32Array(QI.buffer);var e2=`
varying vec4 vBake; varying vec3 vAt; uniform float lift;
vec3 inRoom(vec3 p, vec3 d) { // \uBC29 \uBCBD\uAE4C\uC9C0\uC758 \uAC70\uB9AC\uB97C \uB530\uC838 \uBC18\uC0AC \uBC29\uD5A5\uC744 \uB9DE\uCD98\uB2E4
  vec3 hi = vec3(${Fe.w/100}, ${Fe.h/100}, ${Fe.d/100}), q = clamp(p, vec3(.01), hi - .01), e = d + vec3(1e-5), t = max(-q / e, (hi - q) / e);
  return normalize(q + d * min(t.x, min(t.y, t.z)) - vec3(3.6, 1.4, 1.55));
}
vec3 mirrored(vec3 v, vec3 n, float r) {
  vec3 d = normalize(mix(reflect(-v, n), n, r * r * r * r));
  return textureLod(envMap, envMapRotation * inRoom(vAt, transformDirectionByInverseViewMatrix(d, viewMatrix)), roughnessToMip(r)).rgb * envMapIntensity;
}`,t2=`
vec3 lamp = normalize((viewMatrix * vec4(vec3(clamp(vAt.x, 1.0, 6.0), 2.65, 1.53) - vAt, 0.)).xyz);
float bump = clamp((max(dot(geometryNormal, lamp), 0.) + .35) / (max(dot(normalize(vNormal), lamp), 0.) + .35), .4, 1.6);
vec4 baked = max(vBake, 0.);
irradiance += baked.rgb * bump + lift * exp(-3. * baked.g); // lift: \uBCBD\uC744 \uC228\uAE30\uACE0 \uBCFC \uB54C, \uBCBD\uC5D0 \uBD99\uC5B4 \uCE84\uCE84\uD558\uB358 \uBA74\uC744 \uC54C\uC544\uBCFC \uB9CC\uD07C \uBC1D\uD78C\uB2E4
float open = clamp(pow(saturate(dot(geometryNormal, geometryViewDir)) + baked.a, exp2(-16. * material.roughness - 1.)) - 1. + baked.a, 0., 1.) * .55 + .45; // \uAD6C\uC11D\uC77C\uC218\uB85D \uBC18\uC0AC\uB97C \uC904\uC778\uB2E4
radiance += mirrored(geometryViewDir, geometryNormal, material.roughness) * open;
#ifdef USE_CLEARCOAT
  clearcoatRadiance += mirrored(geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness) * open;
#endif`,mm={value:0};function n2(n){n.uniforms.lift=mm;let e=(t,i,r)=>t.replace(`#include <${i}>`,r);n.vertexShader=e(e(n.vertexShader,"common",`#include <common>
attribute vec4 bake; varying vec4 vBake; varying vec3 vAt;`),"begin_vertex",`#include <begin_vertex>
vBake = bake; vAt = (modelMatrix * vec4(position, 1.)).xyz * .01;`),n.fragmentShader=e(n.fragmentShader,"lights_physical_pars_fragment",`#include <lights_physical_pars_fragment>${e2}`),n.fragmentShader=e(n.fragmentShader,"roughnessmap_fragment",`float roughnessFactor = roughness;
#ifdef USE_MAP
 roughnessFactor *= sampledDiffuseColor.a; diffuseColor.a = opacity;
#endif`),n.fragmentShader=e(n.fragmentShader,"lights_fragment_maps",t2)}function Cx(n){let e=new Map,t=new Map,i=(u,h)=>(e.has(u)||e.set(u,h()),e.get(u)),r=(u,{px:h,py:d},g)=>{let m=new vo(u,h,d,ei);return m.colorSpace=g?nn:Ai,m.wrapS=m.wrapT=Ir,m.magFilter=_n,m.minFilter=wi,m.generateMipmaps=!0,m.anisotropy=8,m.needsUpdate=!0,m},s=u=>(t.has(u)||t.set(u,{map:r(n[u].color,n[u],!0),normalMap:r(n[u].normal,n[u],!1)}),t.get(u)),o=(u,h=[1,1,1],d)=>{let g=new(u.clearcoat?Ja:Dr)(u);g.onBeforeCompile=n2;let m=1-.7*g.metalness;return g.userData={size:d,tint:g.color.toArray().map((x,_)=>x*h[_]*m)},g},a=(u,h={})=>i(`${u}:${JSON.stringify(h)}`,()=>o({...s(u),roughness:1,...h},n[u].tint,n[u].size)),c=(u,h=.5,d={})=>i(`p:${u}:${h}:${JSON.stringify(d)}`,()=>o({...s("orangePeel"),color:u,roughness:Math.min(1,h/.9),normalScale:new ue(.35,.35),...d},void 0,n.orangePeel.size)),l=(u,h=.5,d={})=>i(`f:${u}:${h}:${JSON.stringify(d)}`,()=>o({color:u,roughness:h,...d}));return{paint:c,plain:l,carpet:()=>a("carpet",{color:"#eaf4ff"}),vinyl:()=>a("vinyl"),wall:()=>a("plaster"),pillar:()=>a("plaster",{transparent:!0}),pillarTop:()=>l("#000000",1,{emissive:"#7d8487",transparent:!0}),ceiling:()=>a("ceiling"),cork:()=>a("cork"),quilt:()=>a("quilt"),card:(u="#ffffff")=>a("cardboard",{color:u}),steel:()=>a("brushed",{metalness:.92}),cloth:u=>a("fabric",{color:u}),walnut:()=>a("walnut",{clearcoat:.25,clearcoatRoughness:.35}),espresso:()=>a("espresso"),oak:()=>a("oak"),honey:()=>a("honey",{clearcoat:.3,clearcoatRoughness:.4}),orange:()=>a("orange",{clearcoat:.2}),molding:()=>a("molding"),chrome:()=>l("#d9dadb",.12,{metalness:1}),satin:()=>l("#b9babb",.32,{metalness:1}),rubber:()=>c("#2b2929",.7),black:()=>c("#161617",.45),white:()=>c("#eceae4",.42)}}var pm=new L,Ax=new L,Ix=new L,Ii=new L;function Rx(n,e,{turn:t=!1,shift:i=[0,0]}={}){let r=n.attributes.position,s=new Float32Array(r.count*2),o=[pm,Ax,Ix];for(let a=0;a<r.count;a+=3){o.forEach((h,d)=>h.fromBufferAttribute(r,a+d)),Ii.copy(Ax).sub(pm).cross(Ix.clone().sub(pm));let c=Math.abs(Ii.x),l=Math.abs(Ii.y),u=Math.abs(Ii.z);o.forEach((h,d)=>{let g,m;l>=c&&l>=u?(g=h.x,m=-h.z*Math.sign(Ii.y||1)):c>=u?(g=-h.z*Math.sign(Ii.x||1),m=h.y):(g=h.x*Math.sign(Ii.z||1),m=h.y),t&&([g,m]=[m,-g]),s[(a+d)*2]=g/e[0]+i[0],s[(a+d)*2+1]=m/e[1]+i[1]})}n.setAttribute("uv",new gn(s,2))}var i2=.08;function r2(n,e,t,i,r=i2){let s=[n/2,e/2,t/2],o=[],a=[],c=s.map(h=>{let d=i?i>.008?[-h,-h+i*.29,-h+i*.62]:[-h]:[],g=Math.max(1,Math.ceil(2*(h-i)/r));return[...d,...Array.from({length:g+1},(m,x)=>-h+i+2*(h-i)*x/g),...d.map(m=>-m).reverse()]}),l=(h,d,g)=>{let m=h.map((f,S)=>Math.max(-s[S]+i,Math.min(s[S]-i,f))),x=h.map((f,S)=>f-m[S]),_=Math.hypot(...x);if(i&&_>1e-9)a.push(x[0]/_,x[1]/_,x[2]/_),o.push(m[0]+x[0]/_*i,m[1]+x[1]/_*i,m[2]+x[2]/_*i);else{for(let f=0;f<3;f++)a.push(f===d?g:0);o.push(...h)}};for(let h=0;h<3;h++)for(let d of[-1,1]){let g=(h+1)%3,m=(h+2)%3,x=c[g],_=c[m];for(let f=0;f<x.length-1;f++)for(let S=0;S<_.length-1;S++){let R=(P,T)=>{let p=[0,0,0];return p[h]=d*s[h],p[g]=x[P],p[m]=_[T],p},M=d>0?[[f,S],[f+1,S],[f+1,S+1],[f,S],[f+1,S+1],[f,S+1]]:[[f,S],[f+1,S+1],[f+1,S],[f,S],[f,S+1],[f+1,S+1]];for(let[P,T]of M)l(R(P,T),h,d)}}let u=new Ht;return u.setAttribute("position",new ut(o,3)),u.setAttribute("normal",new ut(a,3)),u}var Uo=class{constructor(e,t=!0){this.m=e,this.solid=t,this.parts=new Map,this.blocks=[],this.grids=[]}add(e,t,i,r){let s=e.index?e.toNonIndexed():e;for(let o of Object.keys(s.attributes))["position","normal"].includes(o)||s.deleteAttribute(o);return t.userData.size&&!r?.world?Rx(s,t.userData.size,r):s.setAttribute("uv",new gn(new Float32Array(s.attributes.position.count*2),2)),i&&s.applyMatrix4(i),r?.world&&Rx(s,t.userData.size,r),this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(s),s}block(e,t,i,r,s,o,a){this.blocks.push([r-e/2,s,o-i/2,r+e/2,s+t,o+i/2,...a.userData.tint])}box(e,t,i,r,s,o,a,c=.002,l={}){let u=Math.min(c,e/2-1e-5,t/2-1e-5,i/2-1e-5),h=new lt().makeRotationFromEuler(new Kn(...l.rot??[0,0,0])).setPosition(r,s+t/2,o);if(this.add(r2(e,t,i,u>4e-4?u:0,l.step),a,h,l),this.solid&&[e,t,i].sort((d,g)=>d-g)[1]>.04&&!l.ghost){let d=u>.02?u*.8:0;this.block(e-d,t-d,i-d,r,s+d/2,o,a)}}sheet(e,t,i,r,s,o){let a=Math.max(1,Math.round(e/i)),c=Math.max(1,Math.round(t/i)),l=this.add(new yn(e,t,a,c),r,s,o);this.grids.push({g:l,nx:a+1,ny:c+1,inv:s.clone().invert(),w:e,h:t})}rod(e,t,i,r,s=16){let o=new L(...e),a=new L(...t),c=a.clone().sub(o),l=c.length(),u=new lt().compose(o.clone().add(a).multiplyScalar(.5),new Nn().setFromUnitVectors(new L(0,1,0),c.normalize()),new L(1,1,1));this.add(new Fa(i,i,l,s,Math.max(1,Math.ceil(l/.2))),r,u)}tube(e,t,i,r=40){this.add(new Ka(new Eo(e.map(s=>new L(...s)),!1,"catmullrom",.15),r,t,8),i)}lathe(e,t,i,r,s,o=[1,1,1],a=48){return this.add(new $a(e.map(c=>new ue(...c)),a),s,new lt().makeScale(...o).setPosition(t,i,r))}ball(e,t,i,r,s,o=[1,1,1]){this.add(new ja(e,14,10),s,new lt().makeScale(...o).setPosition(t,i,r))}build(){let e=[],t=new Map,i=[],r=[],s=new L,o=(...a)=>e.push(a)-1;for(let[a,c]of this.parts){let l=new Uint32Array(c.reduce((h,d)=>h+d.attributes.position.count,0)),u=0;for(let h of c){let d=h.attributes.position,g=h.attributes.normal,m=this.grids.find(x=>x.g===h);if(m){let x=e.length,{nx:_,ny:f,inv:S,w:R,h:M}=m,P=S.clone().invert();Ii.set(0,0,1).transformDirection(P);for(let T=0;T<f;T++)for(let p=0;p<_;p++)s.set((p/(_-1)-.5)*R,(.5-T/(f-1))*M,0),s.x*=1-.004/R,s.y*=1-.004/M,s.applyMatrix4(P),o(s.x,s.y,s.z,Ii.x,Ii.y,Ii.z,1+(p&3)+(T&3)*4);for(let T=0;T<d.count;T++)s.fromBufferAttribute(d,T).applyMatrix4(S),l[u++]=x+Math.round((s.x/R+.5)*(_-1))+Math.round((.5-s.y/M)*(f-1))*_;i.push([x,_,f])}else for(let x=0;x<d.count;x++){let _=[d.getX(x),d.getY(x),d.getZ(x)],f=[g.getX(x),g.getY(x),g.getZ(x)],S=`${_.map(R=>Math.round(R/.012))}|${f.map(R=>Math.round(R*1.4))}`;t.has(S)||t.set(S,o(..._,...f,0)),l[u++]=t.get(S)}}r.push({geo:c.length>1?Tx(c):c[0],mat:a,pick:l})}return{meshes:r,grids:i,points:new Float32Array(e.flat()),blocks:new Float32Array(this.blocks.flat())}}};var Lx=n=>{let e=n;return()=>(e=(e*16807+11)%2147483647,e/2147483647)},EL=Math.PI*2,Px=["#e9e4d8","#27416d","#7c2329","#c39a35","#2f5a44","#4a3c63","#b9b4a8","#1f1f22","#a8512c","#d8d2c4","#3e6f8c","#6d2036"];function gm(n,e,t,i,r,s,o){let a=Lx(o),c=n.m.paint("#e8e1cf",.9),l=e;for(;l<e+t-.02;){let u=.012+a()*.026,h=Math.min(r-.015,.205+a()*.055),d=.15+a()*.03,g=a()*.008;if(l+u>e+t)break;let m=Px[Math.floor(a()*Px.length)],x=n.m.paint(m,.38+a()*.25),_=s-g-d/2,f=l+u/2;n.box(u-.001,h,.0035,f,i,s-g-.0018,x,.0015);for(let S of[-1,1])n.box(.0018,h,d,f+S*(u/2-.0014),i,_,x,0);if(n.box(u-.005,h-.006,d-.006,f,i+.003,_-.001,c,0),a()>.35){let S=n.m.paint(a()>.5?"#efe9da":"#c7a24a",.45);n.box(u-.004,.004+a()*.012,8e-4,f,i+h*(.12+a()*.1),s-g+2e-4,S,0),n.box(u-.007,h*(.18+a()*.2),8e-4,f,i+h*.5,s-g+2e-4,S,0)}l+=u+6e-4}}function Wh(n,e,t,i,r,s,o,a="#6d6d4c"){let c=n.m.paint(a,.55),l=.004;n.box(r,l,o,e,t,i,c),n.block(r-.04,s-.03,o-.04,e,t,i,c);let u=(h,d,g,m)=>{let x=(f,S,R,M,P=l)=>m?n.box(P,S,f,d,t+M,g+R,c,.0012):n.box(f,S,P,d+R,t+M,g,c,.0012);for(let[f,S]of[[0,.025],[s*.47,.022],[s-.032,.032]])x(h,S,0,f,l*1.6);let _=Math.max(4,Math.round(h/.026));for(let f=0;f<=_;f++)x(.009,s,-h/2+h*f/_+(f===0?.0045:f===_?-.0045:0),0);for(let f of[.14,.26,.6,.72])x(h,.008,0,s*f)};u(r,e,i+o/2-l,!1),u(r,e,i-o/2+l,!1),u(o,e-r/2+l,i,!0),u(o,e+r/2-l,i,!0)}function bc(n,e,t,i,r,s,o,a){let c=n.m.card(a),l=n.m.plain("#b8935c",.28,{clearcoat:.5});n.box(r,s,o,e,t,i,c,.003),n.box(.045,6e-4,o*.99,e,t+s,i,l,0),n.box(.045,s*.22,6e-4,e,t+s*.78,i+o/2+2e-4,l,0),n.box(r*.36,s*.24,8e-4,e-r*.18,t+s*.36,i+o/2+4e-4,n.m.paint("#efece4",.8),0)}function Hr(n,e,t,i,r,s,o,a,c="#f0efe9"){let l=n.m.paint(a,.42),u=n.m.paint(c,.4);n.box(r*.96,s*.86,o*.96,e,t,i,l,.012),n.box(r,s*.13,o,e,t+s*.86,i,u,.008);for(let h of[-1,1])n.box(.012,s*.2,o*.22,e+h*r*.49,t+s*.72,i,u,.003);n.box(r*.3,s*.2,.001,e,t+s*.4,i+o*.48+6e-4,n.m.paint("#f5f3ec",.75),0)}function Nx(n,e,t,i,r,s,o,a){let c=Lx(a),l=t;for(let[u,h]of o){let d=.038+c()*.018,g=r*(.86+c()*.13),m=(c()-.5)*.012;n.box(g,d,s*.94,e+m,l,i,n.m.paint(u,.33,{clearcoat:.3}),.0015),n.box(g*.5,d*.42,8e-4,e+m-g*.12,l+d*.3,i+s*.47+4e-4,n.m.paint(h,.35),0),n.box(d*.6,d*.6,8e-4,e+m+g*.36,l+d*.2,i+s*.47+4e-4,n.m.paint("#f3efe4",.4),0),l+=d+4e-4}}function Dx(n,{w:e,d:t,h:i,added:r},s){let o=s?5:6,a=s?.022:.018,c=s?n.m.paint("#909685",.4,{metalness:.15}):n.m.espresso(),l=(i-a)/o;if(s){for(let M of[-1,1]){n.box(.0016,i,t,M*(e/2-.0016/2),0,0,c,0),n.box(.03,i,.0016,M*(e/2-.015),0,t/2-.0016/2,c,0),n.box(.03,i,.0016,M*(e/2-.015),0,-t/2+.0016/2,c,0),n.box(.0016,i,.014,M*(e/2-.03),0,t/2-.008,c,0);for(let P=.05;P<i-.03;P+=.025)n.box(8e-4,.011,.004,M*(e/2-.0312),P,t/2-.009,n.m.black(),0);for(let P of[-.32,.32])n.box(.0012,.006,.006,M*(e/2+3e-4),i*.94,P*t,n.m.black(),0)}n.box(e-.004,i,.0016,0,0,-t/2+.0016,c,0);for(let M=0;M<=o;M++){let P=M*l;n.box(e-.008,.0016,t-.006,0,P+a-.0016,0,c,0),n.box(e-.064,.02,.0016,0,P+a-.02,t/2-.004,c,6e-4)}}else{for(let S of[-1,1])n.box(a,i,t,S*(e/2-a/2),0,0,c,.0012,{turn:!0});n.box(e-2*a,i,.006,0,0,-t/2+.004,c,0);for(let S=0;S<=o;S++)n.box(e-2*a,a,t-.01,0,S*l,-.003,c,.001);n.box(e-2*a,.04,.012,0,0,t/2-.02,c,.001)}if(r)return;let u=e-2*(s?.034:a)-.01,h=-u/2,d=Math.min(t-.05,.36),g=t/2-.025,m=g-d/2,x=l-a,_=S=>S*l+a+3e-4,f=S=>Math.min(S,x-.02);if(s){bc(n,h+u*.25,_(0),m,u*.46,f(.3),d,"#ffffff"),bc(n,h+u*.74,_(0),m,u*.44,f(.27),d,"#f4e6d2");for(let S=0;S<3;S++)Hr(n,h+u*(.17+S*.33),_(1),m,u*.31,f(.24),d,"#d9dcdc");Hr(n,h+u*.25,_(2),m,u*.46,f(.22),d,"#2c4163","#33507c"),Hr(n,h+u*.79,_(2),m,u*.36,f(.18),d,"#7c8288","#8d9399"),bc(n,h+u*.22,_(3),m,u*.42,f(.25),d,"#ffffff"),gm(n,h+u*.47,u*.52,_(3),x,g,77),Wh(n,h+u*.21,_(4),m,u*.4,f(.2),d),Wh(n,h+u*.63,_(4),m,u*.4,f(.2),d)}else gm(n,h,u*.8,_(0),x,g,5),Hr(n,h+u*.905,_(0),m,u*.17,f(.23),d*.8,"#2c4163","#33507c"),gm(n,h,u*.6,_(1),x,g,19),Hr(n,h+u*.81,_(1),m,u*.35,f(.17),d,"#dfe0dd"),Wh(n,h+u*.25,_(2),m,u*.485,f(.24),d),Wh(n,h+u*.75,_(2),m,u*.485,f(.24),d),Hr(n,h+u*.23,_(3),m,u*.44,f(.25),d,"#eeeeea"),bc(n,h+u*.77,_(3),m,u*.4,f(.19),d,"#ffffff"),Nx(n,h+u*.24,_(4),m,u*.44,d,[["#2a55a0","#f1d24a"],["#b12b2b","#f4efe2"],["#e0ad2f","#7a2222"],["#2f7a55","#f2e9cf"]],3),Nx(n,h+u*.76,_(4),m,u*.42,d,[["#4b3a66","#e9c14f"],["#cf6a28","#fff3dc"],["#2b6b85","#f3e6c4"]],8),Hr(n,h+u*.18,_(5),m,u*.33,f(.17),d,"#7c8288","#8d9399"),Hr(n,h+u*.52,_(5),m,u*.33,f(.17),d,"#7c8288","#8d9399")}var s2=(n,e,t,i,r,s,o=!0)=>{for(let a of[-1,1])for(let c of[-1,1])n.box(r,i-.012,r,a*(e/2-r),.012,c*(t/2-r),s,.004),o&&n.box(r+.006,.012,r+.006,a*(e/2-r),0,c*(t/2-r),n.m.paint("#d8d6cf",.6),.003)},o2={fridge(n,{w:e,d:t,h:i}){let r=n.m.paint("#5e5e5c",.36,{metalness:.35}),s=n.m.steel(),o=n.m.rubber(),a=i*.625,c=.052,l=t/2-c/2-.004;for(let u of[-1,1])for(let h of[-1,1])n.rod([u*(e/2-.05),0,h*(t/2-.09)],[u*(e/2-.05),.02,h*(t/2-.09)],.016,n.m.black());n.box(e,i-.02,t-c-.012,0,.018,-c/2-.004,r,.006),n.box(e-.02,i-.05,.012,0,.035,t/2-c-.009,o,.002),n.box(e,a-.06,c,0,.045,l,s,.007,{turn:!1}),n.box(e,i-a-.004,c,0,a+.004,l,s,.007),n.box(e*.985,.011,c*.8,0,a-.0125,l-.006,n.m.black(),.002),n.box(e*.8,.007,.008,0,a-.0215,t/2-.002,n.m.satin(),.002);for(let u of[i-.012,a-.006])n.box(.05,.014,.05,e/2-.04,u,t/2-.06,n.m.black(),.003);n.box(.034,.006,8e-4,e/2-.05,i-.075,t/2-.0036,n.m.chrome(),0)},microwave(n,{w:e,d:t,h:i}){let r=n.m.paint("#6f0a22",.24,{clearcoat:1,clearcoatRoughness:.08}),s=n.m.paint("#640b1f",.35,{clearcoat:.6}),o=t/2-.022;n.box(e,i-.014,t-.03,0,.012,-.015,s,.01),n.box(e,i-.012,.034,0,.012,o,r,.013);for(let m of[-1,1])for(let x of[-1,1])n.rod([m*e*.4,0,x*t*.36],[m*e*.4,.014,x*t*.36],.014,n.m.black());let a=-e*.12,c=i*.52,l=n.m.plain("#08080a",.06,{clearcoat:1,clearcoatRoughness:.03});n.lathe([[1,0],[.985,.003],[.9,.0055],[0,.0065]],0,0,0,l);let u=n.parts.get(l),h=u.pop();h.rotateX(Math.PI/2),h.scale(e*.3,i*.36,1),h.translate(a,c,t/2-.0052),u.push(h),n.box(.02,i*.62,.012,e*.235,i*.21,t/2+.018,n.m.chrome(),.006);for(let m of[i*.23,i*.78])n.box(.016,.016,.026,e*.235,m,t/2+.006,n.m.chrome(),.004);n.box(e*.13,i*.13,.002,e*.39,i*.72,t/2-.0048,l,.001);for(let m=0;m<4;m++)for(let x=0;x<3;x++)n.ball(.0055,e*(.35+x*.04),i*(.62-m*.075),t/2-.005,n.m.paint("#b9a3a8",.4),[1,1,.35]);n.lathe([[.02,0],[.019,.009],[.016,.012],[0,.012]],0,0,0,n.m.satin());let d=n.parts.get(n.m.satin()),g=d.pop();g.rotateX(Math.PI/2),g.translate(e*.39,i*.25,t/2-.006),d.push(g)},cooler(n,{w:e,d:t,h:i}){let r=n.m.paint("#365c86",.46),s=n.m.paint("#ecece8",.4),o=n.m.black(),a=i*.16;n.box(e*.95,i-a-.02,t*.93,0,.02,0,r,.03),n.box(e*.975,.03,t*.955,0,i-a-.032,0,r,.012),n.box(e*.985,a,t*.985,0,i-a,0,s,.018),n.box(e*.82,.008,t*.72,0,i-.006,0,s,.004);for(let c=0;c<3;c++)n.box(e*.34,.008,.006,e*.22,i*(.3+c*.05),t*.465,r,.003);n.box(.1,.045,.012,0,i-a-.03,t*.485,s,.005);for(let c of[-1,1]){let l=c*e*.482,u=i*.62;n.tube([[l,u+.05,-t*.26],[l+c*.014,u-.05,-t*.27],[l+c*.018,u-.16,-t*.24],[l+c*.02,u-.205,-t*.12],[l+c*.02,u-.205,t*.12],[l+c*.018,u-.16,t*.24],[l+c*.014,u-.05,t*.27],[l,u+.05,t*.26]],.0095,s);for(let h of[-1,1])n.box(.022,.05,.04,l,u+.03,h*t*.26,s,.006)}for(let c of[-1,1])n.rod([e*.42,.062,c*(t*.44)],[e*.42,.062,c*(t*.49)],.062,o,32),n.rod([e*.42,.062,c*(t*.488)],[e*.42,.062,c*(t*.496)],.03,s,24)},steelShelf:(n,e)=>Dx(n,e,!0),bookshelf:(n,e)=>Dx(n,e,!1),lowTable(n,{w:e,d:t,h:i}){let r=n.m.walnut(),s=n.m.paint("#e9e7e0",.36),o=.028;n.box(e,o,t,0,i-o,0,r,.0025),n.box(e-.08,.018,.03,0,i-o-.018,t/2-.075,n.m.paint("#cfccc4",.5),.002),n.box(e-.08,.018,.03,0,i-o-.018,-t/2+.075,n.m.paint("#cfccc4",.5),.002);for(let a of[-1,1]){n.box(.03,.02,t-.17,a*(e/2-.14),i-o-.03,0,s,.004);for(let c of[-1,1]){let l=a*(e/2-.115),u=c*(t/2-.09);n.box(.044,i-o-.022,.03,l,.012,u,s,.007,{rot:[0,0,a*.05]}),n.box(.052,.014,.038,l+a*.007,0,u,n.m.paint("#dcdad2",.6),.004)}}},foldedTable(n,{w:e,d:t,h:i}){n.box(e,i,t*.42,0,0,-t*.27,n.m.walnut(),.002,{turn:!0}),n.box(e*.94,i*.96,t*.12,0,i*.02,0,n.m.black(),.002);for(let r of[.1,.86])n.rod([-e*.42,i*r,t*.25],[e*.42,i*r,t*.25],.012,n.m.chrome())},mattress(n,{w:e,d:t,h:i,fold:r}){let s=n.m.quilt(),o=n.m.cloth("#4a4e5a"),a=(c,l,u=0,h=e)=>{n.box(h-.006,l-.004,t-.006,u,c+.002,0,s,Math.min(.032,l*.3));for(let d of[c+l*.13,c+l*.87]){let g=h/2-.004,m=t/2-.004,x=.03,_=[];for(let[f,S,R]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let M=0;M<=5;M++){let P=(R+M/5)*Math.PI/2;_.push([u+f*(g-x)+Math.cos(P)*x,d,S*(m-x)+Math.sin(P)*x])}_.push(_[0]),n.tube(_,.0036,o,120)}};r==="closed"?(a(0,i*.495),a(i*.505,i*.495)):r?(a(0,i,-e/4,e/2),a(0,i,e/4,e/2)):a(0,i)},bin(n,{w:e,d:t,h:i}){let r=n.m.paint("#ddd8c6",.44),s=.004,o=i*.48;n.box(e-.02,s,t-.02,0,.012,0,r);for(let a of[-1,1])n.box(s,i-.012,t-.01,a*(e/2-.008),.01,0,r,.0015),n.box(.016,.012,t,a*(e/2-.008),i-.012,0,r,.004),n.box(.007,i*.6,.012,a*(e/2-.004),.03,t*.2,r,.003),n.box(.007,i*.6,.012,a*(e/2-.004),.03,-t*.2,r,.003);n.box(e-.016,i-.012,s,0,.01,-t/2+.008,r,.0015),n.box(e,.012,.016,0,i-.012,-t/2+.008,r,.004),n.box(e-.016,o,s,0,.01,t/2-.008,r,.0015),n.box(e-.012,.012,.014,0,o,t/2-.008,r,.004);for(let a of[-1,1])for(let c of[-1,1])n.rod([a*e*.42,.012,c*t*.4-.008],[a*e*.42,.012,c*t*.4+.008],.012,n.m.black())},desk(n,{w:e,d:t,h:i}){n.box(e,.025,t,0,i-.025,0,n.m.oak(),.002);let r=n.m.paint("#2c2e31",.45,{metalness:.3});s2(n,e-.02,t-.04,i-.025,.03,r);for(let s of[-1,1])n.box(.025,.03,t-.1,s*(e/2-.04),i-.058,0,r,.002);n.box(e-.1,.03,.02,0,i-.058,-t/2+.05,r,.002)},chair(n,{w:e,d:t,h:i}){let r=Math.min(.45,i*.55),s=n.m.paint("#2b2d30",.4,{metalness:.4}),o=n.m.cloth("#6f7887");for(let a of[-1,1])n.rod([a*(e/2-.02),0,t/2-.03],[a*(e/2-.03),r-.03,t/2-.05],.011,s),n.tube([[a*(e/2-.02),0,-t/2+.02],[a*(e/2-.03),r,-t/2+.06],[a*(e/2-.035),i-.03,-t/2+.02]],.011,s);n.box(e-.03,.05,t-.05,0,r-.04,.01,o,.02),n.box(e-.07,(i-r)*.62,.035,0,r+(i-r)*.36,-t/2+.035,o,.015,{rot:[-.08,0,0]})},sofa(n,{w:e,d:t,h:i}){let r=n.m.cloth("#8a8178"),s=Math.min(.42,i*.55),o=.14,a=Math.max(1,Math.round((e-2*o)/.65)),c=(e-2*o)/a;n.box(e-.02,s*.55,t-.04,0,.05,0,r,.02),n.box(e-2*o,i-.12,.16,0,.1,-t/2+.09,r,.04);for(let l of[-1,1]){n.box(o,s+(i-s)*.42,t,l*(e/2-o/2),.05,0,r,.045);for(let u of[-1,1])n.box(.04,.05,.04,l*(e/2-.06),0,u*(t/2-.06),n.m.espresso(),.004)}for(let l=0;l<a;l++){let u=-e/2+o+c*(l+.5);n.box(c-.008,s*.42,t-.2,u,s*.62,.08,r,.045),n.box(c-.02,(i-s)*.86,.15,u,s+.02,-t/2+.24,r,.06,{rot:[-.14,0,0]})}},drawers(n,{w:e,d:t,h:i}){let r=n.m.paint("#ebe7dc",.4);n.box(e,i,t-.02,0,0,-.01,r,.004);for(let s=0;s<4;s++){let o=.03+s*(i-.045)/4;n.box(e-.02,(i-.045)/4-.006,.02,0,o,t/2-.01,r,.004),n.box(e*.28,.01,.018,0,o+(i-.045)/8,t/2+.009,n.m.satin(),.004)}},hanger(n,{w:e,d:t,h:i}){let r=n.m.paint("#26282b",.38,{metalness:.5});for(let s of[-1,1]){let o=s*(e/2-.015);n.rod([o,.02,0],[o,i,0],.012,r),n.rod([o,.02,-t/2],[o,.02,t/2],.012,r)}n.rod([-e/2,i-.02,0],[e/2,i-.02,0],.013,r),n.rod([-e/2+.015,.14,0],[e/2-.015,.14,0],.009,r)},box:(n,{w:e,d:t,h:i})=>bc(n,0,0,0,e,i,t,"#ffffff")};function Ox(n,e){let t=new Uo(e);return o2[n.type](t,{...n,w:n.w/100,d:n.d/100,h:n.h/100}),t.build()}var ft=n=>n/100,Ce=ft(Fe.w),Rt=ft(Fe.d),$t=ft(Fe.h),Gr={xs:[1.35,3.45,5.65],w:1.214,d:.298,y:$t-.003,z:Rt/2},Ux={x:-.061,y0:ft(Ot.y0),y1:ft(Ot.y0+Ot.h),z0:ft(Ot.z0),z1:ft(Ot.z1)},Fx={x:Ce-.0165,y0:1.095,y1:1.885,z0:ft(pt.z0+pt.z1)/2-.195,z1:ft(pt.z0+pt.z1)/2+.195};function kx(n){let e={},t=(ie,K)=>e[ie]=new Uo(n,K),i=t("inner"),r=t("north"),s=t("south"),o=t("east"),a=t("west"),c=t("roof",!1),l=t("pillars"),u=t("northDecor",!1),h=t("southDecor",!1),d=t("eastDecor",!1),g=n.wall(),m=n.paint("#584d4c",.42),x=n.plain("#000000",1,{emissive:"#7d8487"}),_=n.pillarTop(),f=i,S=(ie,K,ze,de,_e,N=g,w=.04,V)=>ie.sheet(K,ze,w,N,new lt().makeRotationFromEuler(new Kn(..._e)).setPosition(...de),V),R=[0,0,0],M=[0,Math.PI,0],P=[0,-Math.PI/2,0],T=[0,Math.PI/2,0],p=[-Math.PI/2,0,0],y=ft(It.x0),b=ft(It.x1),E=ft(It.h),A=(ie,K,ze,de,_e)=>S(f,K-ie,Rt,[(ie+K)/2,ze,Rt/2],p,de,.025,{shift:_e,world:!0});A(y,b,E,n.carpet(),[1-b%1,0]),A(b-.02,Ce,0,n.vinyl(),[.13,0]);let C=n.molding();for(let ie=0;ie<Rt-.01;ie+=1.2){let K=Math.min(1.2,Rt-ie)-6e-4;f.box(.029,E+.0035,K,b-.0085,0,ie+K/2,C,.0045,{turn:!0})}S(r,Ce,$t,[Ce/2,$t/2,0],R),S(s,Ce,$t,[Ce/2,$t/2,Rt],M),S(o,Rt,$t,[Ce,$t/2,Rt/2],P);let v=ft(Ot.z0),O=ft(Ot.z1),B=ft(Ot.y0),X=B+ft(Ot.h),H=(ie,K,ze,de)=>S(a,K-ie,de-ze,[0,(ze+de)/2,(ie+K)/2],T);H(0,v,0,$t),H(O,Rt,0,$t),H(v,O,X,$t),H(v,O,0,B);let J=n.plain("#c9cdc8",.8);for(let ie of[0,Rt]){f=ie?s:r;let K=ie?Rt-3e-4:3e-4;for(let ze=.92;ze<Ce;ze+=.92)f.box(.0016,$t,5e-4,ze,0,K,J,0);f.box(Ce,.0014,5e-4,Ce/2,1.99,K,J,0)}f=o,f.box(5e-4,.0014,Rt,Ce-3e-4,1.99,Rt/2,J,0);let Y=(ie,K,ze,de)=>f.box(ie,.09,K,ze,0,de,m,.003);f=r,Y(Ce,.007,Ce/2,.0035),f=s,Y(Ce,.007,Ce/2,Rt-.0035),f=o,Y(.007,ft(Ut.z0)-.05,Ce-.0035,(ft(Ut.z0)-.05)/2),Y(.007,Rt-ft(Ut.z1)-.05,Ce-.0035,(Rt+ft(Ut.z1)+.05)/2),f=l;for(let ie of dn){let K=ft(ie.x1-ie.x0),ze=ft(ie.z1-ie.z0),de=ft(ie.x0+ie.x1)/2,_e=ft(ie.z0+ie.z1)/2;f.box(K,$t,ze,de,0,_e,n.pillar(),.004),Y(K+.014,ze+.014,de,_e)}let Z=ft(zt.x1),he=ft(zt.z1),ve=ft(zt.h);f=i,f.box(Z,ve-.022,he,Z/2,0,he/2,g,.003),f.box(Z+.014,.022,he,(Z+.014)/2,ve-.022,he/2,n.paint("#e3e1d9",.32),.006,{step:.03}),Y(.007,he,Z+.0035,he/2);let $e=n.paint("#c4c8ca",.36,{metalness:.25}),U=n.rubber();f=a;let ne=(v+O)/2,pe=B+.66,se=.09;for(let ie of[v,O])f.box(se,X-B,.004,-se/2,B,ie,g,0);f.box(se,.004,O-v,-se/2,X-.002,ne,g,0),f.box(se,.004,O-v,-se/2,B-.002,ne,n.paint("#e3e1d9",.32),0);let te=(ie,K,ze,de,_e=-.045,N=.05)=>f.box(N,ie,K,_e,ze,de,$e,.002);for(let ie of[v+.028,O-.028])te(X-B,.056,B,ie);te(X-B,.07,B,ne,-.042,.058),te(.05,O-v,B,ne),te(.05,O-v,X-.05,ne),te(.06,O-v,pe,ne,-.042,.058);for(let[ie,K]of[[v+.056,ne-.035],[ne+.035,O-.056]]){let ze=K-ie,de=B+.05,_e=pe-de,N=(ie+K)/2;for(let w of[ie+.021,K-.021])f.box(.03,_e,.042,-.03,de,w,$e,.003);for(let w of[de,de+_e-.042])f.box(.03,.042,ze,-.03,w,N,$e,.003);for(let w of[ie+.044,K-.044])f.box(.006,_e-.08,.004,-.044,de+.04,w,U,0);f.box(.018,.02,.09,-.008,de+.012,N,n.satin(),.005)}f.box(.075,.08,O-v+.06,.02,X-.075,ne,n.paint("#d9d8d1",.42),.012),f.rod([.03,X-.1,v+.03],[.03,X-.1,O-.03],.017,n.cloth("#d8d5cb")),f=c,S(c,Ce,Rt,[Ce/2,$t,Rt/2],[Math.PI/2,0,0],n.ceiling(),.08);let Q=n.paint("#e6e6e1",.45),{z:Te}=Gr;for(let ie of Gr.xs)for(let K of[-1,1])f.box(1.25,.008,.018,ie,$t-.008,Te+K*.158,Q,.002),f.box(.018,.008,.334,ie+K*.616,$t-.008,Te,Q,.002);let Me=(ie,K)=>{let ze=n.paint("#d3d2cb",.5);for(let de=0;de<5;de++){let _e=.42-de*.084,N=$t-.006-de*.004;for(let w of[-1,1])f.box(_e,.006,.026,ie,N,K+w*_e/2,ze,.001,{rot:[w*.55,0,0]}),f.box(.026,.006,_e,ie+w*_e/2,N,K,ze,.001,{rot:[0,0,-w*.55]})}f.box(.4,.001,.4,ie,$t-.0012,K,n.black(),0)};Me(2.35,.62),Me(4.55,2.42);for(let ie of[.95,2.1]){f.box(.13,.006,1,.55,$t-.006,ie,Q,.002);for(let K of[-.022,.022])f.box(.014,.0065,.96,.55+K,$t-.0068,ie,n.black(),0)}f.rod([6.3,$t-.035,2.62],[6.3,$t,2.62],.045,Q,28),f=o;let Re=ft(Ut.z0),Qe=ft(Ut.z1),Pe=ft(Ut.h),St=(Re+Qe)/2,Ue=Qe-Re,xt=n.orange(),Ve=n.paint("#cda551",.42,{clearcoat:.25,clearcoatRoughness:.45});for(let ie of[Re-.022,Qe+.022])f.box(.05,Pe+.045,.044,Ce-.02,0,ie,xt,.002,{turn:!0});f.box(.05,.044,Ue+.088,Ce-.02,Pe,St,xt,.002),f.box(.03,Pe-.01,Ue-.006,Ce-.016,.007,St,Ve,.0015);let je=Ce-.031,Ze=n.satin(),wt=n.black();for(let ie of[.25,1.05,1.86])f.rod([je-.002,ie,Qe+.001],[je-.002,ie+.1,Qe+.001],.007,Ze);f.box(.034,.07,.17,je-.017,1.17,Re+.085,n.paint("#17181a",.28,{clearcoat:.6}),.008),f.box(.002,.045,.07,je-.0345,1.183,Re+.11,n.plain("#050506",.08),0),f.rod([je,1.07,Re+.075],[je-.014,1.07,Re+.075],.017,Ze,24),f.rod([je,.965,Re+.075],[je-.009,.965,Re+.075],.026,Ze,28),f.rod([je,.965,Re+.075],[je-.05,.965,Re+.075],.009,Ze),f.tube([[je-.05,.965,Re+.07],[je-.052,.965,Re+.12],[je-.046,.962,Re+.19]],.009,Ze),f.box(.045,.055,.21,je-.0225,Pe-.09,Qe-.2,Ze,.01),f.box(.012,.008,.24,je-.05,Pe-.03,Qe-.28,Ze,.002,{rot:[0,.35,0]}),f.box(.012,.008,.2,je-.05,Pe-.022,Qe-.42,Ze,.002,{rot:[0,-.5,0]}),f.box(.045,.05,.24,je-.0225,Pe-.055,Re+.14,Ze,.003),f.box(.13,.22,.3,Ce-.065,2.3,Re+.1,n.paint("#7d8083",.5),.008),f.box(.012,.14,.02,Ce-.006,2.16,Re+.12,Q,.002);for(let[ie,K,ze,de]of[[1.55,.07,.1,"#ecece8"],[1.635,.062,.11,"#8f959b"],[1.725,.1,.095,"#ecece8"],[1.805,.045,.095,"#ecece8"]])f.box(.02,ze,K,Ce-.01,1.32,ie,n.paint(de,.38),.004);f.box(.001,.035,.066,Ce-.0206,1.365,1.725,n.plain("#8d978c",.15),0),f.box(.001,.026,.045,Ce-.0206,1.38,1.55,n.plain("#8d978c",.15),0),f.rod([Ce-.018,1.375,1.635],[Ce-.026,1.375,1.635],.02,wt,24),f=i;let We=ft(pt.z0+pt.z1)/2,st=ft(pt.h),k=n.plain("#f3f3ef",.08,{clearcoat:1,clearcoatRoughness:.04}),Vn=[[0,-.175],[.3,-.172],[.62,-.145],[.86,-.085],[.97,-.03],[1,-.008],[.99,0],[.955,.001],[.93,-.006],[.86,-.05],[.72,-.095],[.45,-.125],[.14,-.134],[0,-.135]];f.lathe(Vn,Ce-.235,st,We,k,[.205,1,.268],72),f.block(.3,.12,.42,Ce-.235,st-.15,We,k),f.box(.115,.13,.46,Ce-.058,st-.13,We,k,.025),f.rod([Ce-.235,st-.1345,We],[Ce-.235,st-.1305,We],.022,n.chrome(),28),f.rod([Ce-.075,st-.002,We],[Ce-.075,st+.045,We],.021,n.chrome(),28),f.tube([[Ce-.075,st+.04,We],[Ce-.1,st+.075,We],[Ce-.15,st+.082,We],[Ce-.185,st+.062,We]],.0115,n.chrome()),f.tube([[Ce-.075,st+.045,We],[Ce-.07,st+.07,We],[Ce-.105,st+.115,We]],.007,n.chrome()),f.rod([Ce-.235,st-.17,We],[Ce-.235,st-.33,We],.016,n.chrome(),24),f.tube([[Ce-.235,st-.3,We],[Ce-.232,st-.38,We],[Ce-.18,st-.41,We],[Ce-.135,st-.38,We],[Ce-.13,st-.33,We],[Ce-.1,st-.31,We],[Ce,st-.31,We]],.016,n.chrome(),60);for(let ie of[-.09,.09])f.rod([Ce,.42,We+ie],[Ce-.04,.42,We+ie],.011,n.chrome()),f.tube([[Ce-.04,.42,We+ie],[Ce-.07,.5,We+ie*.9],[Ce-.075,st-.12,We+ie*.4]],.006,n.satin());let Tt=(ie,K,ze,de)=>{f=ze?s:r,f.box(.074,.118,.009,ie,K,ze+de*.0045,n.white(),.003);for(let _e of[.03,.082]){f.rod([ie,K+_e,ze+de*.009],[ie,K+_e,ze+de*.0094],.0185,n.paint("#d5d3cc",.5),24);for(let N of[-.0085,.0085])f.rod([ie+N,K+_e,ze+de*.0094],[ie+N,K+_e,ze+de*.0098],.0026,wt)}};Tt(1.78,.24,0,1),Tt(5.05,.24,0,1),Tt(.86,.32,Rt,-1),Tt(4.35,.3,Rt,-1);{f=u;let ie=(W,q,ce,Se,D,$,re,le,ge,we)=>{let He=(ae,nt,Oe,Ee,it)=>we?f.box(re,nt,ae,W+ge*re/2,Ee,ce+Oe,le,$*.1,{turn:it}):f.box(ae,nt,re,W+Oe,Ee,ce+ge*re/2,le,$*.1,{turn:it});He(Se,$,0,q),He(Se,$,0,q+D-$),He($,D-2*$+.001,-Se/2+$/2,q+$-5e-4,!0),He($,D-2*$+.001,Se/2-$/2,q+$-5e-4,!0)},K=n.oak();f.block(.62,.9,.022,1.25,1.18,.011,K);for(let W of[2.9,4.25])f.block(1.15,.85,.02,W,1.35,.01,K);h.block(.94,.74,.018,2.5,1.1,Rt-.009,K),h.block(.8,.01,.065,2.5,1.085,Rt-.0325,K),d.block(.026,.88,.48,Ce-.013,1.05,We,K);let ze=n.paint("#3d1826",.3,{clearcoat:.5}),de=n.plain("#f1f1ec",.22,{clearcoat:1,clearcoatRoughness:.12});ie(1.25,1.18,0,.62,.9,.042,.022,ze,1),f.box(.55,.83,.006,1.25,1.215,.005,de,0);for(let[W,q,ce,Se,D]of[[1.085,1.95,.16,.07,"#d9b93b"],[1.25,1.95,.15,.07,"#d9743a"],[1.415,1.95,.16,.07,"#a8203a"],[1.12,1.235,.23,.06,"#8c1d2e"],[1.38,1.235,.23,.06,"#232326"]])f.box(ce,Se,6e-4,W,q,.0083,n.plain(D,.25,{clearcoat:1,clearcoatRoughness:.12}),0);for(let[W,q]of[[2.9,1],[4.25,2]]){ie(W,1.35,0,1.15,.85,.034,.02,n.oak(),1),f.box(1.09,.79,.008,W,1.38,.004,n.cork(),0,{shift:[q*.37,0]});let ce=["#c02c2c","#e2bf3a","#2f62b5","#e8e8e4","#3c8a4e"];for(let Se=0;Se<14;Se++){let D=(Se*.618+q*.21)%1,$=(Se*.381+q*.43)%1,re=W-.48+D*.96,le=1.43+$*.69;f.ball(.0055,re,le,.015,n.paint(ce[Se%5],.25),[1,1,.8])}for(let[Se,D,$,re,le,ge]of[[-.36,1.78,.1,.13,.04,"#f4f2ea"],[-.2,1.62,.09,.09,-.06,"#f3e08a"],[.1,1.8,.14,.1,.02,"#f4f2ea"],[.33,1.55,.09,.09,.07,"#a9cfe0"]])f.box($,re,8e-4,W+Se*(q===1?1:-1),D,.0092,n.paint(ge,.85),0,{rot:[0,0,le]})}f=h;let _e=Rt,N=n.satin();ie(2.5,1.1,_e,.94,.74,.022,.018,N,-1),f.box(.9,.7,.008,2.5,1.12,_e-.005,n.plain("#eceae2",.12,{clearcoat:1,clearcoatRoughness:.06}),0);for(let W of[-1,1])for(let q of[1.095,1.805])f.box(.045,.045,.022,2.5+W*.4525,q,_e-.011,n.paint("#4c4d47",.5),.005);f.box(.8,.008,.06,2.5,1.086,_e-.035,N,.002);for(let[W,q]of[[2.3,"#1b1b1d"],[2.46,"#1b1b1d"],[2.62,"#1f3f9a"],[2.77,"#1b1b1d"]])f.rod([W-.06,1.102,_e-.036],[W+.045,1.102,_e-.036],.0078,n.paint("#e9e9e6",.35)),f.rod([W+.045,1.102,_e-.036],[W+.07,1.102,_e-.036],.0085,n.paint(q,.35));let w=n.honey(),V=_e-.018;for(let W=0;W<4;W++){let q=3.45+W*.2,ce=q+.2;f.box(.262,.022,.011,(q+ce)/2,1.689,V,w,.003,{rot:[0,0,.7]}),f.box(.262,.022,.011,(q+ce)/2,1.689,V+.011,w,.003,{rot:[0,0,-.7]})}for(let W=0;W<=4;W++)for(let q of W===0||W===4?[1.615,1.785]:[1.615,1.785]){let ce=3.45+W*.2;f.rod([ce,q,_e-.004],[ce,q+.012,_e-.085],.0085,w),f.ball(.0145,ce,q+.013,_e-.088,w)}f=d;let oe=We,ee=1.05,fe=.48,me=.88;ie(Ce,ee,oe,fe,me,.05,.026,n.honey(),-1,!0),ie(Ce-.018,ee+.036,oe,fe-.072,me-.072,.012,.012,n.paint("#a98247",.4,{metalness:.3}),-1,!0)}for(let[ie,K,ze,de,_e]of[[r,Ce+.2,.1,Ce/2,-.052],[s,Ce+.2,.1,Ce/2,Rt+.052],[o,.1,Rt,Ce+.052,Rt/2],[a,.1,Rt,-.152,Rt/2]])ie.box(K,.004,ze,de,$t-.004,_e,x,0,{ghost:!0});for(let ie of dn)l.box(ft(ie.x1-ie.x0),.002,ft(ie.z1-ie.z0),ft(ie.x0+ie.x1)/2,$t-.001,ft(ie.z0+ie.z1)/2,_,0,{ghost:!0});return Object.fromEntries(Object.entries(e).map(([ie,K])=>[ie,K.build()]))}function Hx(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Bx=n=>n*n*(3-2*n);function ti(n,e,t){let i=Hx(t),r=new Float32Array(n*e);for(let s=0;s<r.length;s++)r[s]=i();return(s,o)=>{let a=s*n,c=o*e,l=Math.floor(a),u=Math.floor(c),h=Bx(a-l),d=Bx(c-u),g=(m,x)=>r[(x%e+e)%e*n+(m%n+n)%n];return(g(l,u)*(1-h)+g(l+1,u)*h)*(1-d)+(g(l,u+1)*(1-h)+g(l+1,u+1)*h)*d}}function xn(n,e,t,i){let r=Array.from({length:t},(s,o)=>ti(n<<o,e<<o,i+o*101));return(s,o)=>{let a=0,c=.5,l=0;for(let u of r)a+=u(s,o)*c,l+=c,c*=.5;return a/l}}var Ri=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),_m=(n,e,t)=>n+(e-n)*t,Vx=new Map,zx=n=>{let e=Vx.get(n);return e||Vx.set(n,e=[1,3,5].map(t=>parseInt(n.slice(t,t+2),16))),e},Es=(n,e,t)=>{let i=zx(n),r=zx(e);return[_m(i[0],r[0],t),_m(i[1],r[1],t),_m(i[2],r[2],t)]},a2=Float32Array.from({length:256},(n,e)=>(e/255)**2.2);function Ci(n,e,t,i,r){let s=new Uint8Array(n*e*4),o=[0,0,0],a=new Float32Array(n*e),c=new Uint8Array(n*e*4);for(let h=0,d=0;h<e;h++)for(let g=0;g<n;g++,d++){let m=r((g+.5)/n,(h+.5)/e,g,h);for(let x=0;x<3;x++)s[d*4+x]=Ri(m.c[x],0,255),o[x]+=a2[s[d*4+x]];s[d*4+3]=Ri(m.r)*255,a[d]=m.h??0}let l=i*n/t[0]/2,u=i*e/t[1]/2;for(let h=0,d=0;h<e;h++)for(let g=0;g<n;g++,d++){let m=a[h*n+(g+n-1)%n],x=a[h*n+(g+1)%n],_=a[(h+e-1)%e*n+g],f=a[(h+1)%e*n+g],S=(m-x)*l,R=(_-f)*u,M=1/Math.hypot(S,R,1);c[d*4]=(S*M*.5+.5)*255,c[d*4+1]=(R*M*.5+.5)*255,c[d*4+2]=(M*.5+.5)*255,c[d*4+3]=255}return{color:s,normal:c,px:n,py:e,size:t,tint:o.map(h=>h/(n*e))}}function c2(n){let t=xn(6,6,3,11),i=ti(256,256,12),r=ti(512,512,13),s=[0,.05,-.04,.03],o=200;return Ci(1024,1024,[1,1],.0028,(a,c)=>{let l=a*2,u=c*2,h=(l|0)+(u|0)*2,d=Math.min(l%1,1-l%1),g=Math.min(u%1,1-u%1),m=Math.min(d,g)*500,x=Math.floor(c*o),_=(i(a,c)-.5)*.25,f=Math.abs(Math.sin(Math.PI*(c*o+_))),S=.5+.5*Math.sin(Math.PI*2*(a*170+x%2*.5+i(c,a)*.6)),R=r(a,c),M=Math.pow(f,.7)*(.68+.2*S)+R*.12,P=Ri(1-m/.9),T=Ri(.24+M*.5+(R-.5)*.5+(t(a,c)-.5)*.22+s[h]);return{c:Es("#1a2430","#5d6e82",T).map(y=>y*(1-P*.55)),h:M*(1-P*.8),r:.96}})}function l2(n){let e=1024*n,t=xn(3,3,5,21),i=ti(512,512,22),r=xn(4,4,4,23);return Ci(e,e,[.9,.9],6e-4,(s,o)=>{let a=s*2%1,c=o*2%1,l=(s*2|0)+(o*2|0)*2,u=Math.min(a,1-a,c,1-c)*450,h=Ri(1.4-u),d=Ri(.5+(t(s,o)-.5)*1.1+(i(s,o)-.5)*.28+[0,.05,-.05,.02][l]);return{c:Es("#b89d6f","#dcc89c",d).map(m=>m*(1-h*.6)),h:1-h+i(s,o)*.06,r:.34+r(s,o)*.22+h*.3}})}function u2(n){let e=1024*n,t=xn(90,90,2,31),i=xn(3,3,3,32);return Ci(e,e,[1.6,1.6],7e-4,(r,s)=>{let o=i(r,s),a=.985+(o-.5)*.035;return{c:[234*a,238*a,235*a],h:t(r,s),r:.62+(o-.5)*.12}})}function h2(n){let e=1024*n,t=Hx(41),i=new Float32Array(e*e),r=xn(24,24,3,42),s=xn(3,3,3,43);for(let o=0;o<2600;o++){let a=t()*e,c=t()*e,l=2+t()*9*n,u=t()*6.28,h=(.7+t()*1.5)*n;for(let d=0;d<l;d++){a+=Math.cos(u+(t()-.5)*1.8),c+=Math.sin(u+(t()-.5)*1.8);for(let g=-3;g<=3;g++)for(let m=-3;m<=3;m++){let x=Math.hypot(m,g)/h;if(x<1){let _=((c+g|0)+e)%e*e+((a+m|0)+e)%e;i[_]=Math.max(i[_],1-x*x)}}}}return Ci(e,e,[1.2,1.2],.0022,(o,a,c,l)=>{let u=o*2,h=a*4,d=Math.min(u%1,1-u%1)*600,g=Math.min(h%1,1-h%1)*300,m=Ri(1.7-Math.min(d,g)),x=i[l*e+c],_=.97+(s(o,a)-.5)*.05-x*.3-m*.35+(r(o,a)-.5)*.04;return{c:[240*_,240*_,235*_],h:1-x*.8-m+r(o,a)*.1,r:.92}})}function qh(n,e,t,i,{plank:r=1,seed:s=51,gloss:o=.42}={}){let a=1024*n,c=512*n,l=xn(3,4,3,s),u=ti(24,512,s+1),h=ti(64,512,s+2),d=xn(2,7,4,s+3);return Ci(a,c,[1.2,.6],4e-4,(g,m)=>{let x=Math.floor(m*8*r),_=r?x*.37%1:0,f=(g+_)%1,S=.5+.5*Math.sin((m*34+l(f,m)*6.5)*Math.PI*2*.5),R=Ri(S*.14+u(f,m)*.42+d(f,m)*.42-.02+(x*7%5-2)*.035*r),M=R<.5?Es(e,t,R*2):Es(t,i,R*2-1),P=h(f,m)>.86?.82:1;return{c:M.map(T=>T*P),h:u(f,m)*.6+(P<1?0:.4),r:o+(1-R)*.1}})}function d2(n){let e=1024*n,t=xn(4,4,3,61),i=ti(512,512,62),r=xn(40,40,2,63);return Ci(e,e,[.5,.5],.0032,(s,o)=>{let a=o*5+.22*Math.sin(s*Math.PI*2*2)+.1*Math.sin(s*Math.PI*2*5+1.3),c=Math.abs(a-Math.floor(a)-.5)*2,l=Math.sqrt(1-Math.pow(c,3)),u=c>.965&&Math.sin(s*Math.PI*2*90)>-.4?1:0,h=.5+.25*Math.sin(s*Math.PI*2*230)+.25*Math.sin(o*Math.PI*2*230),d=Ri(.35+l*.28+(i(s,o)-.5)*.4+(t(s,o)-.5)*.2);return{c:Es("#40434d","#6d717d",d).map(m=>m*(1-u*.06)),h:l*.82+h*.035+r(s,o)*.03,r:.93}})}function f2(n){let e=1024*n,t=ti(150,150,71),i=ti(260,260,72),r=xn(5,5,3,73);return Ci(e,e,[.6,.6],.0012,(s,o)=>{let a=t(s,o),c=i(s,o),l=Ri(a*.55+c*.35+(r(s,o)-.5)*.4),u=a<.17?.55:1;return{c:Es("#7d5430","#c99a63",l).map(h=>h*u),h:a*.6+c*.4,r:.94}})}function p2(n){let e=512*n,t=ti(20,256,81),i=ti(256,256,82),r=xn(3,3,3,83);return Ci(e,e,[.5,.5],5e-4,(s,o)=>{let a=.5+.5*Math.sin(s*Math.PI*2*70),c=Ri(.45+(t(s,o)-.5)*.35+(i(s,o)-.5)*.3+(r(s,o)-.5)*.4+a*.05);return{c:Es("#94693f","#c79f70",c),h:a*.5+i(s,o)*.3,r:.88}})}function m2(n){let e=512*n,t=512*n,i=ti(512,5,91),r=xn(3,3,3,92);return Ci(e,t,[.5,.5],4e-5,(s,o)=>{let a=i(s,o),c=.92+a*.1+(r(s,o)-.5)*.05;return{c:[112*c,108*c,103*c],h:a,r:.13+a*.05+(r(s,o)-.5)*.06}})}function g2(n){let e=512*n,t=xn(60,60,2,95),i=xn(4,4,3,96);return Ci(e,e,[.4,.4],3e-4,(r,s)=>({c:[255,255,255].map(o=>o*(.965+i(r,s)*.035)),h:t(r,s),r:.9+(i(r,s)-.5)*.2}))}function _2(n){let e=512*n,t=ti(256,256,97),i=xn(4,4,3,98);return Ci(e,e,[.2,.2],9e-4,(r,s)=>{let o=Math.sin(r*Math.PI*2*64),a=Math.sin(s*Math.PI*2*64),c=o*a>0?Math.abs(o):Math.abs(a),l=.72+c*.2+(t(r,s)-.5)*.2+(i(r,s)-.5)*.1;return{c:[255*l,255*l,255*l],h:c,r:.95}})}var ym=(...n)=>e=>qh(e,...n),Sc={gloss:.5,plank:0},Gx={carpet:c2,vinyl:l2,plaster:u2,ceiling:h2,quilt:d2,cork:f2,cardboard:p2,brushed:m2,orangePeel:g2,fabric:_2,walnut:ym("#47291b","#6e4431","#885a43",{seed:51}),espresso:ym("#3a3533","#4d4744","#5a5450",{...Sc,seed:57}),oak:n=>qh(n/2,"#a97c4c","#cda371","#e2c398",{...Sc,seed:63}),honey:n=>qh(n/2,"#4d3319","#6e4b28","#85603a",{...Sc,seed:66,gloss:.42}),orange:ym("#9c5a14","#bd731f","#cf8a35",{...Sc,seed:68,gloss:.42}),molding:n=>qh(n/2,"#9c9c9c","#d8d8d8","#ffffff",{...Sc,seed:71,gloss:.45})};var jh=Fe.w/100,Ec=Fe.h/100,Mc=Fe.d/100,vm=.3,CL={xs:[1.35,3.45,5.65],w:1.214,d:.298,y:Ec-.003,z:Mc/2,color:[20.3,20.3,19.6]},Xh=Math.ceil(jh/vm),$h=Math.ceil(Ec/vm),Yh=Math.ceil(Mc/vm),xm=[[$h,Yh],[$h,Yh],[Xh,Yh],[Xh,Yh],[Xh,$h],[Xh,$h]],hr=xm.reduce((n,[e,t])=>[...n,n[n.length-1]+e*t],[0]),Kh=hr[6];function y2(n,e){let t=hr.findIndex((l,u)=>n<hr[u+1]),i=n-hr[t],r=xm[t][1],s=(Math.floor(i/r)+.5)/xm[t][0],o=(i%r+.5)/r,a=.004,c=t%2?-1:1;t<2?e.set([t?jh-a:a,s*Ec,o*Mc,c,0,0]):t<4?e.set([s*jh,t===3?Ec-a:.02,o*Mc,0,c,0]):e.set([s*jh,o*Ec,t===5?Mc-a:a,0,0,c])}function Wx(n){let e=new Float32Array(Kh*3),t=new Float32Array(6);for(let i=0;i<Kh;i++){y2(i,t);let r=t[0]*100,s=t[1]*100,o=t[2]*100;e.set(i<hr[1]&&o>Ot.z0&&o<Ot.z1&&s>Ot.y0&&s<Ot.y0+Ot.h?[.09,.1,.1]:i>=hr[2]&&i<hr[3]?r<It.x1?n.carpet:n.vinyl:i>=hr[3]&&i<hr[4]?n.ceiling:n.wall,i*3)}return e}var Wr=24;function qx(n,e,t){let i=t.length/3,r=new Float32Array(i*3),s=new Float32Array(i*3);for(let o=0;o<i;o++)for(let a=0;a<3;a++)r[o*3+a]=n[o*4+a]*t[o*3+a];for(let o=0;o<7;o++){for(let a=0;a<i;a++){let c=0,l=0,u=0;for(let h=a*Wr;h<(a+1)*Wr;h++){let d=e[h]*3;c+=r[d],l+=r[d+1],u+=r[d+2]}s[a*3]=(n[a*4]+c/Wr)*t[a*3],s[a*3+1]=(n[a*4+1]+l/Wr)*t[a*3+1],s[a*3+2]=(n[a*4+2]+u/Wr)*t[a*3+2]}[r,s]=[s,r]}return r}function Xx(n,e){for(let[o,a,c]of e)for(let[l,u,h,d]of[[4,a,a*4,c],[a*4,c,4,a]]){let g=new Float32Array(u*4);for(let m=0;m<d;m++){let x=o*4+m*h;for(let _=0;_<u;_++){let f=0,S=0,R=0,M=0,P=0;for(let T=-2;T<=2;T++){let p=_+T;if(p<0||p>=u)continue;let y=x+p*l;if(n[y+3]<0)continue;let b=T===2||T===-2?.5:1;f+=b,S+=n[y]*b,R+=n[y+1]*b,M+=n[y+2]*b,P+=n[y+3]*b}f?(g[_*4]=S/f,g[_*4+1]=R/f,g[_*4+2]=M/f,g[_*4+3]=P/f):g[_*4+3]=-1}for(let _=0;_<u;_++)for(let f=0;f<4;f++)n[x+_*l+f]=g[_*4+f]}}let t=0,i=0,r=0,s=0;for(let o=0;o<n.length;o+=4)n[o+3]>=0&&(t+=n[o],i+=n[o+1],r+=n[o+2],s++);for(let o=0;o<n.length;o+=4)n[o+3]<0&&(n[o]=t/s*.4,n[o+1]=i/s*.4,n[o+2]=r/s*.4,n[o+3]=.3);return n}var $x=`(()=>{function g0(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var w0=t=>t*t*(3-2*t);function R(t,e,n){let a=g0(n),c=new Float32Array(t*e);for(let o=0;o<c.length;o++)c[o]=a();return(o,r)=>{let s=o*t,f=r*e,M=Math.floor(s),l=Math.floor(f),i=w0(s-M),u=w0(f-l),x=(d,h)=>c[(h%e+e)%e*t+(d%t+t)%t];return(x(M,l)*(1-i)+x(M+1,l)*i)*(1-u)+(x(M,l+1)*(1-i)+x(M+1,l+1)*i)*u}}function S(t,e,n,a){let c=Array.from({length:n},(o,r)=>R(t<<r,e<<r,a+r*101));return(o,r)=>{let s=0,f=.5,M=0;for(let l of c)s+=l(o,r)*f,M+=f,f*=.5;return s/M}}var U=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),f0=(t,e,n)=>t+(e-t)*n,p0=new Map,b0=t=>{let e=p0.get(t);return e||p0.set(t,e=[1,3,5].map(n=>parseInt(t.slice(n,n+2),16))),e},X=(t,e,n)=>{let a=b0(t),c=b0(e);return[f0(a[0],c[0],n),f0(a[1],c[1],n),f0(a[2],c[2],n)]},F0=Float32Array.from({length:256},(t,e)=>(e/255)**2.2);function W(t,e,n,a,c){let o=new Uint8Array(t*e*4),r=[0,0,0],s=new Float32Array(t*e),f=new Uint8Array(t*e*4);for(let i=0,u=0;i<e;i++)for(let x=0;x<t;x++,u++){let d=c((x+.5)/t,(i+.5)/e,x,i);for(let h=0;h<3;h++)o[u*4+h]=U(d.c[h],0,255),r[h]+=F0[o[u*4+h]];o[u*4+3]=U(d.r)*255,s[u]=d.h??0}let M=a*t/n[0]/2,l=a*e/n[1]/2;for(let i=0,u=0;i<e;i++)for(let x=0;x<t;x++,u++){let d=s[i*t+(x+t-1)%t],h=s[i*t+(x+1)%t],m=s[(i+e-1)%e*t+x],b=s[(i+1)%e*t+x],z=(d-h)*M,g=(m-b)*l,y=1/Math.hypot(z,g,1);f[u*4]=(z*y*.5+.5)*255,f[u*4+1]=(g*y*.5+.5)*255,f[u*4+2]=(y*.5+.5)*255,f[u*4+3]=255}return{color:o,normal:f,px:t,py:e,size:n,tint:r.map(i=>i/(t*e))}}function L0(t){let n=S(6,6,3,11),a=R(256,256,12),c=R(512,512,13),o=[0,.05,-.04,.03],r=200;return W(1024,1024,[1,1],.0028,(s,f)=>{let M=s*2,l=f*2,i=(M|0)+(l|0)*2,u=Math.min(M%1,1-M%1),x=Math.min(l%1,1-l%1),d=Math.min(u,x)*500,h=Math.floor(f*r),m=(a(s,f)-.5)*.25,b=Math.abs(Math.sin(Math.PI*(f*r+m))),z=.5+.5*Math.sin(Math.PI*2*(s*170+h%2*.5+a(f,s)*.6)),g=c(s,f),y=Math.pow(b,.7)*(.68+.2*z)+g*.12,T=U(1-d/.9),P=U(.24+y*.5+(g-.5)*.5+(n(s,f)-.5)*.22+o[i]);return{c:X("#1a2430","#5d6e82",P).map(q=>q*(1-T*.55)),h:y*(1-T*.8),r:.96}})}function O0(t){let e=1024*t,n=S(3,3,5,21),a=R(512,512,22),c=S(4,4,4,23);return W(e,e,[.9,.9],6e-4,(o,r)=>{let s=o*2%1,f=r*2%1,M=(o*2|0)+(r*2|0)*2,l=Math.min(s,1-s,f,1-f)*450,i=U(1.4-l),u=U(.5+(n(o,r)-.5)*1.1+(a(o,r)-.5)*.28+[0,.05,-.05,.02][M]);return{c:X("#b89d6f","#dcc89c",u).map(d=>d*(1-i*.6)),h:1-i+a(o,r)*.06,r:.34+c(o,r)*.22+i*.3}})}function E0(t){let e=1024*t,n=S(90,90,2,31),a=S(3,3,3,32);return W(e,e,[1.6,1.6],7e-4,(c,o)=>{let r=a(c,o),s=.985+(r-.5)*.035;return{c:[234*s,238*s,235*s],h:n(c,o),r:.62+(r-.5)*.12}})}function R0(t){let e=1024*t,n=g0(41),a=new Float32Array(e*e),c=S(24,24,3,42),o=S(3,3,3,43);for(let r=0;r<2600;r++){let s=n()*e,f=n()*e,M=2+n()*9*t,l=n()*6.28,i=(.7+n()*1.5)*t;for(let u=0;u<M;u++){s+=Math.cos(l+(n()-.5)*1.8),f+=Math.sin(l+(n()-.5)*1.8);for(let x=-3;x<=3;x++)for(let d=-3;d<=3;d++){let h=Math.hypot(d,x)/i;if(h<1){let m=((f+x|0)+e)%e*e+((s+d|0)+e)%e;a[m]=Math.max(a[m],1-h*h)}}}}return W(e,e,[1.2,1.2],.0022,(r,s,f,M)=>{let l=r*2,i=s*4,u=Math.min(l%1,1-l%1)*600,x=Math.min(i%1,1-i%1)*300,d=U(1.7-Math.min(u,x)),h=a[M*e+f],m=.97+(o(r,s)-.5)*.05-h*.3-d*.35+(c(r,s)-.5)*.04;return{c:[240*m,240*m,235*m],h:1-h*.8-d+c(r,s)*.1,r:.92}})}function o0(t,e,n,a,{plank:c=1,seed:o=51,gloss:r=.42}={}){let s=1024*t,f=512*t,M=S(3,4,3,o),l=R(24,512,o+1),i=R(64,512,o+2),u=S(2,7,4,o+3);return W(s,f,[1.2,.6],4e-4,(x,d)=>{let h=Math.floor(d*8*c),m=c?h*.37%1:0,b=(x+m)%1,z=.5+.5*Math.sin((d*34+M(b,d)*6.5)*Math.PI*2*.5),g=U(z*.14+l(b,d)*.42+u(b,d)*.42-.02+(h*7%5-2)*.035*c),y=g<.5?X(e,n,g*2):X(n,a,g*2-1),T=i(b,d)>.86?.82:1;return{c:y.map(P=>P*T),h:l(b,d)*.6+(T<1?0:.4),r:r+(1-g)*.1}})}function q0(t){let e=1024*t,n=S(4,4,3,61),a=R(512,512,62),c=S(40,40,2,63);return W(e,e,[.5,.5],.0032,(o,r)=>{let s=r*5+.22*Math.sin(o*Math.PI*2*2)+.1*Math.sin(o*Math.PI*2*5+1.3),f=Math.abs(s-Math.floor(s)-.5)*2,M=Math.sqrt(1-Math.pow(f,3)),l=f>.965&&Math.sin(o*Math.PI*2*90)>-.4?1:0,i=.5+.25*Math.sin(o*Math.PI*2*230)+.25*Math.sin(r*Math.PI*2*230),u=U(.35+M*.28+(a(o,r)-.5)*.4+(n(o,r)-.5)*.2);return{c:X("#40434d","#6d717d",u).map(d=>d*(1-l*.06)),h:M*.82+i*.035+c(o,r)*.03,r:.93}})}function D0(t){let e=1024*t,n=R(150,150,71),a=R(260,260,72),c=S(5,5,3,73);return W(e,e,[.6,.6],.0012,(o,r)=>{let s=n(o,r),f=a(o,r),M=U(s*.55+f*.35+(c(o,r)-.5)*.4),l=s<.17?.55:1;return{c:X("#7d5430","#c99a63",M).map(i=>i*l),h:s*.6+f*.4,r:.94}})}function C0(t){let e=512*t,n=R(20,256,81),a=R(256,256,82),c=S(3,3,3,83);return W(e,e,[.5,.5],5e-4,(o,r)=>{let s=.5+.5*Math.sin(o*Math.PI*2*70),f=U(.45+(n(o,r)-.5)*.35+(a(o,r)-.5)*.3+(c(o,r)-.5)*.4+s*.05);return{c:X("#94693f","#c79f70",f),h:s*.5+a(o,r)*.3,r:.88}})}function N0(t){let e=512*t,n=512*t,a=R(512,5,91),c=S(3,3,3,92);return W(e,n,[.5,.5],4e-5,(o,r)=>{let s=a(o,r),f=.92+s*.1+(c(o,r)-.5)*.05;return{c:[112*f,108*f,103*f],h:s,r:.13+s*.05+(c(o,r)-.5)*.06}})}function U0(t){let e=512*t,n=S(60,60,2,95),a=S(4,4,3,96);return W(e,e,[.4,.4],3e-4,(c,o)=>({c:[255,255,255].map(r=>r*(.965+a(c,o)*.035)),h:n(c,o),r:.9+(a(c,o)-.5)*.2}))}function W0(t){let e=512*t,n=R(256,256,97),a=S(4,4,3,98);return W(e,e,[.2,.2],9e-4,(c,o)=>{let r=Math.sin(c*Math.PI*2*64),s=Math.sin(o*Math.PI*2*64),f=r*s>0?Math.abs(r):Math.abs(s),M=.72+f*.2+(n(c,o)-.5)*.2+(a(c,o)-.5)*.1;return{c:[255*M,255*M,255*M],h:f,r:.95}})}var l0=(...t)=>e=>o0(e,...t),v={gloss:.5,plank:0},y0={carpet:L0,vinyl:O0,plaster:E0,ceiling:R0,quilt:q0,cork:D0,cardboard:C0,brushed:N0,orangePeel:U0,fabric:W0,walnut:l0("#47291b","#6e4431","#885a43",{seed:51}),espresso:l0("#3a3533","#4d4744","#5a5450",{...v,seed:57}),oak:t=>o0(t/2,"#a97c4c","#cda371","#e2c398",{...v,seed:63}),honey:t=>o0(t/2,"#4d3319","#6e4b28","#85603a",{...v,seed:66,gloss:.42}),orange:l0("#9c5a14","#bd731f","#cf8a35",{...v,seed:68,gloss:.42}),molding:t=>o0(t/2,"#9c9c9c","#d8d8d8","#ffffff",{...v,seed:71,gloss:.45})};var r0={w:695,d:306,h:265};var Y=r0.w/100,G=r0.h/100,K=r0.d/100,d0=.3,H={xs:[1.35,3.45,5.65],w:1.214,d:.298,y:G-.003,z:K/2,color:[20.3,20.3,19.6]},Z=Math.ceil(Y/d0),J=Math.ceil(G/d0),B=Math.ceil(K/d0),M0=[[J,B],[J,B],[Z,B],[Z,B],[Z,J],[Z,J]],Q=M0.reduce((t,[e,n])=>[...t,t[t.length-1]+e*n],[0]),H0=Q[6],V=(t,e,n)=>Math.min(n-1,Math.max(0,Math.floor(t/e*n)));function j0(t,e,n,a){return t<2?Q[t]+V(n,G,J)*B+V(a,K,B):t<4?Q[t]+V(e,Y,Z)*B+V(a,K,B):Q[t]+V(e,Y,Z)*J+V(n,G,J)}function _0(t,e){let n=Q.findIndex((M,l)=>t<Q[l+1]),a=t-Q[n],c=M0[n][1],o=(Math.floor(a/c)+.5)/M0[n][0],r=(a%c+.5)/c,s=.004,f=n%2?-1:1;n<2?e.set([n?Y-s:s,o*G,r*K,f,0,0]):n<4?e.set([o*Y,n===3?G-s:.02,r*K,0,f,0]):e.set([o*Y,r*G,n===5?K-s:s,0,0,f])}function k0(t){let e=t.length/9,n=Array.from({length:e},(r,s)=>s),a=[],c=[],o=(r,s)=>{let f=c.length/3,M=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let i=r;i<s;i++)for(let u=0;u<3;u++)M[u]=Math.min(M[u],t[n[i]*9+u]),l[u]=Math.max(l[u],t[n[i]*9+3+u]);if(a.push(...M,...l),c.push(0,0,0),s-r<=3)c[f*3+1]=r,c[f*3+2]=s;else{let i=[0,1,2].reduce((d,h)=>l[h]-M[h]>l[d]-M[d]?h:d,0),u=r+s>>1;n.slice(r,s).sort((d,h)=>t[d*9+i]+t[d*9+3+i]-t[h*9+i]-t[h*9+3+i]).forEach((d,h)=>{n[r+h]=d}),o(r,u),o(u,s)}c[f*3]=c.length/3};return e&&o(0,e),{n:e,blocks:t,order:new Int32Array(n),box:new Float32Array(a),info:new Int32Array(c),count:c.length/3}}var s0=0;function z0(t,e,n,a,c,o,r,s,f){let M=s;s0=-1;for(let l of t){let{tree:i}=l;if(!i.n)continue;let u=e-l.x,x=a-l.z,d=u*l.cos-x*l.sin,h=u*l.sin+x*l.cos,m=n-l.y,b=1/(c*l.cos-r*l.sin+1e-9),z=1/(c*l.sin+r*l.cos+1e-9),g=1/(o+1e-9),{box:y,info:T,blocks:P,order:j,count:q}=i;for(let L=0;L<q;){let _=L*6,w=(y[_]-d)*b,p=(y[_+3]-d)*b,k,I;if(w<p?(k=w,I=p):(k=p,I=w),w=(y[_+1]-m)*g,p=(y[_+4]-m)*g,w>p){let A=w;w=p,p=A}if(w>k&&(k=w),p<I&&(I=p),w=(y[_+2]-h)*z,p=(y[_+5]-h)*z,w>p){let A=w;w=p,p=A}if(w>k&&(k=w),p<I&&(I=p),k>I||I<0||k>M){L=T[L*3];continue}for(let A=T[L*3+1];A<T[L*3+2];A++){let O=j[A]*9,D=0;if(w=(P[O]-d)*b,p=(P[O+3]-d)*b,w<p?(k=w,I=p):(k=p,I=w),w=(P[O+1]-m)*g,p=(P[O+4]-m)*g,w>p){let C=w;w=p,p=C}if(w>k&&(k=w,D=1),p<I&&(I=p),w=(P[O+2]-h)*z,p=(P[O+5]-h)*z,w>p){let C=w;w=p,p=C}if(w>k&&(k=w,D=2),p<I&&(I=p),k>0&&k<=I&&k<M){if(f)return 0;M=k,s0=l.base+j[A]*6+D*2+((D?D===1?g:z:b)>0?0:1)}}L++}}return M}function B0(t,e,n,a){for(let c of t){let{tree:o}=c;if(!o.n)continue;let r=e-c.x,s=a-c.z,f=r*c.cos-s*c.sin,M=r*c.sin+s*c.cos,l=n-c.y,{box:i,info:u,blocks:x,order:d,count:h}=o;for(let m=0;m<h;){let b=m*6;if(f<i[b]||f>i[b+3]||l<i[b+1]||l>i[b+4]||M<i[b+2]||M>i[b+5]){m=u[m*3];continue}for(let z=u[m*3+1];z<u[m*3+2];z++){let g=d[z]*9;if(f>x[g]&&f<x[g+3]&&l>x[g+1]&&l<x[g+4]&&M>x[g+2]&&M<x[g+5])return!0}m++}}return!1}var u0=(t,e)=>(.5+t*(e?.5698402909980532:.7548776662466927))%1,i0=new Map;function G0(t){if(!i0.has(t)){let e=new Float32Array(t*3);for(let n=0;n<t;n++){let a=Math.sqrt((n+.5)/t),c=Math.PI*2*u0(n,0);e.set([a*Math.cos(c),a*Math.sin(c),Math.sqrt(1-a*a)],n*3)}i0.set(t,e)}return i0.get(t)}function A0(t,e,n,a,c,o,r,s,f,M,l,i,u,x,d){let h=e+c*.0025,m=n+o*.0025,b=a+r*.0025,z=s?s-1:0,g=0;for(let A of H.xs)for(let O=0;O<f;O++){let D=O+z*f,C=A+(u0(D,0)-.5)*H.w-h,N=H.z+(u0(D,1)-.5)*H.d-b,E=H.y-m,F=Math.sqrt(C*C+E*E+N*N),$=(C*c+E*o+N*r)/F;$>0&&E>0&&z0(t,h,m,b,C/F,E/F,N/F,F,!0)&&(g+=$*E/(F*F*F))}g*=H.w*H.d/f;let y=G0(M),T=z/16*Math.PI*2,P=Math.cos(T),j=Math.sin(T),q=r<0?-1:1,L=-1/(q+r),_=c*o*L,w=0,p=0,k=0,I=0;for(let A=0;A<M;A++){let O=y[A*3]*P-y[A*3+1]*j,D=y[A*3]*j+y[A*3+1]*P,C=y[A*3+2],N=O*(1+q*c*c*L)+D*_+C*c,E=O*q*_+D*(q+o*o*L)+C*o,F=-O*q*c-D*o+C*r,$=N>0?(Y-h)/N:Math.max(-h,.03)/-N,m0=E>0?(G-m)/E:-m/E,T0=F>0?(K-b)/F:-b/F,a0=Math.min($,m0,T0),e0=z0(t,h,m,b,N,E,F,a0,!1),n0=s0>=0?s0:j0(a0===$?N>0?1:0:a0===m0?E>0?3:2:F>0?5:4,h+N*e0,m+E*e0,b+F*e0);l?(w+=l[n0*3],p+=l[n0*3+1],k+=l[n0*3+2],I+=Math.min(1,e0/.5)):x[d+A]=n0}i[u]=g*H.color[0]+w/M,i[u+1]=g*H.color[1]+p/M,i[u+2]=g*H.color[2]+k/M,i[u+3]=I/M}var h0=24;function I0(t,e,n){let a=new Float32Array((n-e)*4),c=new Int32Array((n-e)*h0),o=new Float32Array(6);for(let r=e;r<n;r++){if(r<H0)_0(r,o);else{let s=t.findLast(h=>h.base<=r),f=s.tree.blocks,M=r-s.base,l=Math.floor(M/6)*9,i=M%6>>1,u=M%2,x=[0,1,2].map(h=>h===i?f[l+h+u*3]:(f[l+h]+f[l+h+3])/2),d=[0,0,0];d[i]=u?1:-1,o.set([x[0]*s.cos+x[2]*s.sin+s.x,x[1]+s.y,-x[0]*s.sin+x[2]*s.cos+s.z,d[0]*s.cos+d[2]*s.sin,d[1],-d[0]*s.sin+d[2]*s.cos])}A0(t,o[0],o[1],o[2],o[3],o[4],o[5],0,6,h0,null,a,(r-e)*4,c,(r-e)*h0)}return{out:a,faces:c}}function S0(t,e,n,a,c,o,r,s){let f=new Float32Array((c-a)*4),{x:M,y:l,z:i,cos:u,sin:x}=e;for(let d=a;d<c;d++){let h=d*7,m=n[h],b=n[h+2],z=n[h+3],g=n[h+5],y=z*u+g*x,T=-z*x+g*u,P=m*u+b*x+M,j=n[h+1]+l,q=-m*x+b*u+i,L=(d-a)*4;if(B0(t,P+y*.0025,j+n[h+4]*.0025,q+T*.0025)){f[L+3]=-1;continue}A0(t,P,j,q,y,n[h+4],T,n[h+6],n[h+6]?Math.ceil(r/3):r,n[h+6]?Math.ceil(s/2):s,o,f,L)}return f}var c0=new Map,x0=new Map,t0=[],P0=null,K0={texture:({name:t,q:e})=>{let n=y0[t](e);return[n,[n.color.buffer,n.normal.buffer]]},scene:({parts:t,fresh:e})=>{for(let a of e)c0.set(a.key,k0(a.blocks)),x0.set(a.key,a.points);let n=new Set(t.map(a=>a.key));for(let a of c0.keys())n.has(a)||(c0.delete(a),x0.delete(a));return t0=t.map(a=>({...a,tree:c0.get(a.key)})),[null,[]]},survey:({from:t,to:e})=>{let n=I0(t0,t,e);return[n,[n.out.buffer,n.faces.buffer]]},glow:t=>(P0=t.glow,[null,[]]),gather:({part:t,from:e,to:n,shadow:a,rays:c})=>{let o=t0[t],r=S0(o.key.endsWith("Decor")?t0.filter(s=>s!==o):t0,o,x0.get(o.key),e,n,P0,a,c);return[r,[r.buffer]]}};onmessage=({data:t})=>{let[e,n]=K0[t.job](t);postMessage(e,n)};})();
`;function Yx(n){let e=URL.createObjectURL(new Blob([$x],{type:"text/javascript"})),t=[],i=Array.from({length:n},()=>{let o={worker:new Worker(e),jobs:[]};return o.worker.onmessage=({data:a})=>{o.jobs.shift().ok(a),s(o)},o.worker.onerror=a=>{o.jobs.shift()?.fail(a),s(o)},o}),r=(o,a)=>new Promise((c,l)=>{o.jobs.push({ok:c,fail:l}),o.worker.postMessage(a)}),s=o=>{if(!o.jobs.length&&t.length){let{msg:a,ok:c,fail:l}=t.shift();r(o,a).then(c,l)}};return{size:n,run:o=>new Promise((a,c)=>{t.push({msg:o,ok:a,fail:c});let l=i.find(u=>!u.jobs.length);l&&s(l)}),all:o=>Promise.all(i.map(a=>r(a,o)))}}var GL=Fe.w/100,WL=Fe.h/100,qL=Fe.d/100,v2=["north","south","east","west"],jx={north:"northDecor",south:"southDecor",east:"eastDecor"};function Kx(n,{small:e,redraw:t}){let i=Yx(Math.max(2,Math.min(e?4:8,(navigator.hardwareConcurrency||4)-1))),r=new rr,s=new hn;r.background=new Ke("#dfe3e6"),s.scale.setScalar(100),r.add(s);let o,a,c,l,u=null,h=null,d=!1,g=!1,m=!1,x=new Map,_=new Map,f=new Set,S=[],R=null,M=null,P=()=>M??=Promise.all(Object.keys(Gx).map(async se=>[se,await i.run({job:"texture",name:se,q:e?.5:1})])),T=()=>R??=(async()=>{let se=Object.fromEntries(await P());o=Cx(se),c=Wx({carpet:se.carpet.tint,vinyl:se.vinyl.tint,ceiling:se.ceiling.tint,wall:se.plaster.tint}),a=Object.fromEntries(Object.entries(kx(o)).map(([Q,Te])=>[Q,p(`room:${Q}`,Te)]));let te=new Ei;te.color.setRGB(21,21,20.3);for(let Q of Gr.xs){let Te=new Nt(new yn(Gr.w,Gr.d),te);Te.rotation.x=Math.PI/2,Te.position.set(Q,Gr.y-.001,Gr.z),a.roof.group.add(Te)}a.west.group.add(E(Ux,1,E2)),a.eastDecor.group.add(E(Fx,-1,S2))})();function p(se,te){let Q=new hn,Te=te.meshes.map(({geo:Me,mat:Re,pick:Qe})=>{let Pe=new Ht;for(let[Ue,xt]of Object.entries(Me.attributes))Pe.setAttribute(Ue,xt);Pe.setAttribute("bake",new gn(new Float32Array(Qe.length*4),4).setUsage(Fp)),Pe.computeBoundingSphere();let St=new Nt(Pe,Re);return Q.add(St),{bake:Pe.attributes.bake,pick:Qe}});return s.add(Q),{key:se,shape:te,group:Q,meshes:Te}}let y=se=>{s.remove(se.group),se.group.children.forEach(te=>te.geometry.deleteAttribute("position")&&te.geometry.dispose())},b=!1;function E({x:se,y0:te,y1:Q,z0:Te,z1:Me},Re,Qe){let Pe=new vc(new yn(Me-Te,Q-te),{textureWidth:512,textureHeight:512,multisample:4,shader:Qe,clipBias:.001});Pe.position.set(se,(te+Q)/2,(Te+Me)/2),Pe.rotation.y=Re*Math.PI/2;let St=Pe.onBeforeRender;return Pe.onBeforeRender=(...Ue)=>{if(b)return;b=!0;let xt=Object.values(a).map(Ve=>Ve.group.visible);Object.entries(a).forEach(([Ve,je])=>{je.group.visible=u.decor||!Ve.endsWith("Decor")}),S.forEach(Ve=>{Ve!==Pe&&(Ve.visible=!1)}),St.apply(Pe,Ue),S.forEach(Ve=>{Ve.visible=!0}),Object.values(a).forEach((Ve,je)=>{Ve.group.visible=xt[je]}),b=!1},S.push(Pe),Pe}let A=new xs(e?128:256,{type:Fn,generateMipmaps:!0,minFilter:wi}),C=new cr(4,2e3,A),v=new No(n);C.position.set(360,140,155),r.add(C);let O=null;function B(){let se=O;if(!se){let Q=new rr;Q.background=new Ke(.8,.8,.8),new cr(1,10,A).update(n,Q),l=v.fromCubemap(A.texture),r.environment=l.texture}$e(null),S.forEach(Q=>{Q.visible=!1});let te=u.items.filter(Q=>Math.hypot(Q.x-360,Q.z-155)<Math.hypot(Q.w,Q.d)/2+20&&h.get(Q.id).y+Q.h>100).map(Q=>_.get(Q.id).group);te.forEach(Q=>{Q.visible=!1}),C.update(n,r),te.forEach(Q=>{Q.visible=!0}),O=v.fromCubemap(A.texture,se),r.environment=O.texture,S.forEach(Q=>{Q.visible=!0})}function X(se,te){if(u=se,h=te,!o)return;o.molding().color.set(Oo.find(([Te])=>Te===u.molding)[1]);for(let[Te,Me]of _)u.items.some(Re=>Re.id===Te)||(y(Me),_.delete(Te));for(let Te of u.items){let Me=[Te.type,Te.w,Te.d,Te.h,Te.fold,Te.type.includes("helf")&&Te.added].join("|"),Re=_.get(Te.id);Re?.key!==Me&&(Re&&y(Re),x.has(Me)||x.set(Me,Ox(Te,o)),Re=p(Me,x.get(Me)),_.set(Te.id,Re)),Re.group.position.set(Te.x/100,h.get(Te.id).y/100+6e-4,Te.z/100),Re.group.rotation.y=Te.rot*Math.PI/180}let Q=u.items.map(Te=>[Te.id,Te.x,Te.z,Te.rot,h.get(Te.id).y,_.get(Te.id).key].join()).join("|")+u.decor;Q!==Y&&(Y=Q,g=!0,d||H())}async function H(){for(d=!0;g;){g=!1;let se=[...Object.entries(a).filter(([Ue])=>u.decor||!Ue.endsWith("Decor")).map(([,Ue])=>Ue),..._.values()],te=se.filter((Ue,xt)=>!f.has(Ue.key)&&se.findIndex(Ve=>Ve.key===Ue.key)===xt),Q=Kh,Te=se.map(Ue=>{let{x:xt,y:Ve,z:je}=Ue.group.position,Ze=Ue.group.rotation.y,wt={key:Ue.key,x:xt,y:Ve,z:je,cos:Math.cos(Ze),sin:Math.sin(Ze),base:Q};return Q+=Ue.shape.blocks.length/9*6,wt});f.clear(),se.forEach(Ue=>f.add(Ue.key)),await i.all({job:"scene",parts:Te,fresh:te.map(Ue=>({key:Ue.key,blocks:Ue.shape.blocks,points:Ue.shape.points}))});let Me=new Float32Array(Q*4),Re=new Int32Array(Q*Wr),Qe=new Float32Array(Q*3),Pe=Math.ceil(Q/i.size);await Promise.all(Array.from({length:i.size},async(Ue,xt)=>{let Ve=xt*Pe,je=Math.min(Q,Ve+Pe);if(Ve>=je)return;let Ze=await i.run({job:"survey",from:Ve,to:je});Me.set(Ze.out,Ve*4),Re.set(Ze.faces,Ve*Wr)})),Qe.set(c),se.forEach((Ue,xt)=>{let Ve=Ue.shape.blocks;for(let je=0;je<Ve.length/9;je++)for(let Ze=0;Ze<6;Ze++)for(let wt=0;wt<3;wt++)Qe[(Te[xt].base+je*6+Ze)*3+wt]=Ve[je*9+6+wt]}),await i.all({job:"glow",glow:qx(Me,Re,Qe)});let St=await Promise.all(se.map(async(Ue,xt)=>{let Ve=Ue.shape.points.length/7,je=new Float32Array(Ve*4),Ze=3e3;return await Promise.all(Array.from({length:Math.ceil(Ve/Ze)},async(wt,We)=>je.set(await i.run({job:"gather",part:xt,from:We*Ze,to:Math.min(Ve,(We+1)*Ze),shadow:12,rays:48}),We*Ze*4))),Xx(je,Ue.shape.grids)}));se.forEach((Ue,xt)=>Ue.meshes.forEach(({bake:Ve,pick:je})=>{let Ze=Ve.array,wt=St[xt];for(let We=0;We<je.length;We++){let st=We*4,k=je[We]*4;Ze[st]=wt[k],Ze[st+1]=wt[k+1],Ze[st+2]=wt[k+2],Ze[st+3]=wt[k+3]}Ve.needsUpdate=!0})),J=!0,m=!0,t()}d=!1,Z.splice(0).forEach(se=>se())}let J=!0,Y="",Z=[];async function he(se,...te){await T(),X(...te),await ve(),J&&(J=!1,B()),n.toneMapping=Ro;let Q=n.compileAsync(r,se);n.toneMapping=Qn,await Q}let ve=()=>d||g?new Promise(se=>Z.push(se)):Promise.resolve();function $e(se,te){let Q=se?.position,Te={north:!Q||Q.z>0,south:!Q||Q.z<Fe.d,east:!Q||Q.x<Fe.w,west:!Q||Q.x>0};for(let Me of v2){let Re=!te&&Te[Me];a[Me].group.visible=Re,jx[Me]&&(a[jx[Me]].group.visible=Re&&u.decor)}a.roof.group.visible=!Q||!te&&Q.y<Fe.h,mm.value=Q&&(te||Q.z>Fe.d||Q.z<0||Q.x<0||Q.x>Fe.w||Q.y>Fe.h)?.55:0,o.pillar().opacity=o.pillarTop().opacity=!te&&Q&&Q.z>Fe.d?.25:1}let U=new ue,ne=e?.5:.8;function pe(se,te){n.toneMapping=Ro,n.toneMappingExposure=1.85,J&&m&&!d&&(J=!1,B()),r.environment||B(),$e(se,te),n.getDrawingBufferSize(U),S.forEach(Q=>Q.getRenderTarget().setSize(Math.round(U.x*ne),Math.round(U.y*ne))),n.render(r,se),n.toneMapping=Qn}return{small:e,paint:P,prepare:T,update:X,render:pe,lit:()=>m,settled:ve,warm:he}}var b2=`uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vPos;
void main() { vUv = textureMatrix * vec4(position, 1.); vPos = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,Jx=(n,e)=>({name:n,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:b2,fragmentShader:`uniform vec3 color; uniform sampler2D tDiffuse; varying vec4 vUv; varying vec3 vPos;
void main() { vec3 seen = clamp(texture2DProj(tDiffuse, vUv).rgb, 0., 25.); ${e}
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),S2=Jx("mirror","gl_FragColor = vec4(seen * vec3(.86, .89, .88), 1.);"),E2=Jx("window","float c = min(1., abs(normalize(cameraPosition - vPos).x)); gl_FragColor = vec4(vec3(.022, .026, .028) + seen * (.09 + .85 * pow(1. - c, 5.)), 1.);");var Zx=()=>{};var tv=function(n){let e=[],t=0;for(let i=0;i<n.length;i++){let r=n.charCodeAt(i);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&i+1<n.length&&(n.charCodeAt(i+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++i)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},M2=function(n){let e=[],t=0,i=0;for(;t<n.length;){let r=n[t++];if(r<128)e[i++]=String.fromCharCode(r);else if(r>191&&r<224){let s=n[t++];e[i++]=String.fromCharCode((r&31)<<6|s&63)}else if(r>239&&r<365){let s=n[t++],o=n[t++],a=n[t++],c=((r&7)<<18|(s&63)<<12|(o&63)<<6|a&63)-65536;e[i++]=String.fromCharCode(55296+(c>>10)),e[i++]=String.fromCharCode(56320+(c&1023))}else{let s=n[t++],o=n[t++];e[i++]=String.fromCharCode((r&15)<<12|(s&63)<<6|o&63)}}return e.join("")},nv={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let r=0;r<n.length;r+=3){let s=n[r],o=r+1<n.length,a=o?n[r+1]:0,c=r+2<n.length,l=c?n[r+2]:0,u=s>>2,h=(s&3)<<4|a>>4,d=(a&15)<<2|l>>6,g=l&63;c||(g=64,o||(d=64)),i.push(t[u],t[h],t[d],t[g])}return i.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(tv(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):M2(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let r=0;r<n.length;){let s=t[n.charAt(r++)],a=r<n.length?t[n.charAt(r)]:0;++r;let l=r<n.length?t[n.charAt(r)]:64;++r;let h=r<n.length?t[n.charAt(r)]:64;if(++r,s==null||a==null||l==null||h==null)throw new Em;let d=s<<2|a>>4;if(i.push(d),l!==64){let g=a<<4&240|l>>2;if(i.push(g),h!==64){let m=l<<6&192|h;i.push(m)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Em=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},w2=function(n){let e=tv(n);return nv.encodeByteArray(e,!0)},wc=function(n){return w2(n).replace(/\./g,"")},Jh=function(n){try{return nv.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function T2(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var A2=()=>T2().__FIREBASE_DEFAULTS__,I2=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},R2=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,C2=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Qx=new Set;function bm(n){Qx.has(n)||(Qx.add(n),console.warn(`[@firebase/util] ${n}`))}function P2(n){if(typeof n!="string")return!1;let e=C2.exec(n);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function N2(n){if(!n||typeof n!="object"||Array.isArray(n))return;let e=n;if("forceEnvironment"in e&&(bm("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!R2.test(t))bm(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let i of Object.keys(e.emulatorHosts)){let r=e.emulatorHosts[i];P2(r)||(bm(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[i])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var D2=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Jh(n[1]);return e?N2(JSON.parse(e)):void 0},wm=()=>{try{return Zx()||A2()||I2()||D2()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},iv=n=>wm()?.emulatorHosts?.[n],rv=n=>{let e=iv(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let i=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),i]:[e.substring(0,t),i]},Tm=()=>wm()?.config,sv=n=>wm()?.[`_${n}`];var Fo=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,i)=>{t?this.reject(t):this.resolve(i),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,i))}}};function ov(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},i=e||"demo-project",r=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o={iss:`https://securetoken.google.com/${i}`,aud:i,iat:r,exp:r+3600,auth_time:r,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[wc(JSON.stringify(t)),wc(JSON.stringify(o)),""].join(".")}function qn(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function av(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(qn())}function cv(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function lv(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function uv(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function hv(){let n=qn();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function dv(){try{return typeof indexedDB=="object"}catch{return!1}}function fv(){return new Promise((n,e)=>{try{let t=!0,i="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(i);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(i),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{e(r.error?.message||"")}}catch(t){e(t)}})}var L2="FirebaseError",Wn=class n extends Error{constructor(e,t,i){super(t),this.code=e,this.customData=i,this.name=L2,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,dr.prototype.create)}},dr=class{constructor(e,t,i){this.service=e,this.serviceName=t,this.errors=i}create(e,...t){let i=t[0]||{},r=`${this.service}/${e}`,s=this.errors[e],o=s?O2(s,i):"Error",a=`${this.serviceName}: ${o} (${r}).`;return new Wn(r,a,i)}};function O2(n,e){try{let t=0,i="";for(;t<n.length;){let r=n.indexOf("{$",t);if(r===-1){i+=n.substring(t);break}let s=n.indexOf("}",r+2);if(s===-1){i+=n.substring(t);break}let o=n.substring(r+2,s),a=e[o];i+=n.substring(t,r)+(a!=null?String(a):`<${o}?>`),t=s+1}return i}catch{return n}}function fr(n,e){if(n===e)return!0;let t=Object.keys(n),i=Object.keys(e);for(let r of t){if(!i.includes(r))return!1;let s=n[r],o=e[r];if(ev(s)&&ev(o)){if(!fr(s,o))return!1}else if(s!==o)return!1}for(let r of i)if(!t.includes(r))return!1;return!0}function ev(n){return n!==null&&typeof n=="object"}function Zh(n){let e=[];for(let[t,i]of Object.entries(n))Array.isArray(i)?i.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(i));return e.length?"&"+e.join("&"):""}function ko(n){let e={};return n.replace(/^\?/,"").split("&").forEach(i=>{if(i){let[r,s]=i.split("=");e[decodeURIComponent(r)]=decodeURIComponent(s)}}),e}function Bo(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function pv(n,e){let t=new Mm(n,e);return t.subscribe.bind(t)}var Mm=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(i=>{this.error(i)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,i){let r;if(e===void 0&&t===void 0&&i===void 0)throw new Error("Missing Observer.");U2(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:i},r.next===void 0&&(r.next=Sm),r.error===void 0&&(r.error=Sm),r.complete===void 0&&(r.complete=Sm);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(i){typeof console<"u"&&console.error&&console.error(i)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function U2(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Sm(){}var jL=14400*1e3;function Xn(n){return n&&n._delegate?n._delegate:n}function Vo(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Am(n){return(await fetch(n,{credentials:"include"})).ok}var hi=class{constructor(e,t,i){this.name=e,this.instanceFactory=t,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Ms="[DEFAULT]";var Im=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let i=new Fo;if(this.instancesDeferred.set(t,i),this.isInitialized(t)||this.shouldAutoInitialize())try{let r=this.getOrInitializeService({instanceIdentifier:t});r&&i.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),i=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(k2(e))try{this.getOrInitializeService({instanceIdentifier:Ms})}catch{}for(let[t,i]of this.instancesDeferred.entries()){let r=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:r});i.resolve(s)}catch{}}}}clearInstance(e=Ms){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Ms){return this.instances.has(e)}getOptions(e=Ms){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,i=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let r=this.getOrInitializeService({instanceIdentifier:i,options:t});for(let[s,o]of this.instancesDeferred.entries()){let a=this.normalizeInstanceIdentifier(s);i===a&&o.resolve(r)}return r}onInit(e,t){let i=this.normalizeInstanceIdentifier(t),r=this.onInitCallbacks.get(i)??new Set;r.add(e),this.onInitCallbacks.set(i,r);let s=this.instances.get(i);return s&&e(s,i),()=>{r.delete(e)}}invokeOnInitCallbacks(e,t){let i=this.onInitCallbacks.get(t);if(i)for(let r of i)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let i=this.instances.get(e);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:F2(e),options:t}),this.instances.set(e,i),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(i,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,i)}catch{}return i||null}normalizeInstanceIdentifier(e=Ms){return this.component?this.component.multipleInstances?e:Ms:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function F2(n){return n===Ms?void 0:n}function k2(n){return n.instantiationMode==="EAGER"}var Qh=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Im(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var mv;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(mv||(mv={}));var gv;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(gv||(gv={}));var B2=[],yt;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(yt||(yt={}));var V2={debug:yt.DEBUG,verbose:yt.VERBOSE,info:yt.INFO,warn:yt.WARN,error:yt.ERROR,silent:yt.SILENT},z2=yt.INFO,H2={[yt.DEBUG]:"log",[yt.VERBOSE]:"log",[yt.INFO]:"info",[yt.WARN]:"warn",[yt.ERROR]:"error"},G2=(n,e,...t)=>{if(e<n.logLevel)return;let i=new Date().toISOString(),r=H2[e];if(r)console[r](`[${i}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},qr=class{constructor(e){this.name=e,this._logLevel=z2,this._logHandler=G2,this._userLogHandler=null,B2.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in yt))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?V2[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,yt.DEBUG,...e),this._logHandler(this,yt.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,yt.VERBOSE,...e),this._logHandler(this,yt.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,yt.INFO,...e),this._logHandler(this,yt.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,yt.WARN,...e),this._logHandler(this,yt.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,yt.ERROR,...e),this._logHandler(this,yt.ERROR,...e)}};var W2=(n,e)=>e.some(t=>n instanceof t),_v,yv;function q2(){return _v||(_v=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function X2(){return yv||(yv=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var xv=new WeakMap,Cm=new WeakMap,vv=new WeakMap,Rm=new WeakMap,Nm=new WeakMap;function $2(n){let e=new Promise((t,i)=>{let r=()=>{n.removeEventListener("success",s),n.removeEventListener("error",o)},s=()=>{t(qi(n.result)),r()},o=()=>{i(n.error),r()};n.addEventListener("success",s),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&xv.set(t,n)}).catch(()=>{}),Nm.set(e,n),e}function Y2(n){if(Cm.has(n))return;let e=new Promise((t,i)=>{let r=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",o),n.removeEventListener("abort",o)},s=()=>{t(),r()},o=()=>{i(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",s),n.addEventListener("error",o),n.addEventListener("abort",o)});Cm.set(n,e)}var Pm={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Cm.get(n);if(e==="objectStoreNames")return n.objectStoreNames||vv.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return qi(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function bv(n){Pm=n(Pm)}function j2(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let i=n.call(ed(this),e,...t);return vv.set(i,e.sort?e.sort():[e]),qi(i)}:X2().includes(n)?function(...e){return n.apply(ed(this),e),qi(xv.get(this))}:function(...e){return qi(n.apply(ed(this),e))}}function K2(n){return typeof n=="function"?j2(n):(n instanceof IDBTransaction&&Y2(n),W2(n,q2())?new Proxy(n,Pm):n)}function qi(n){if(n instanceof IDBRequest)return $2(n);if(Rm.has(n))return Rm.get(n);let e=K2(n);return e!==n&&(Rm.set(n,e),Nm.set(e,n)),e}var ed=n=>Nm.get(n);function Ev(n,e,{blocked:t,upgrade:i,blocking:r,terminated:s}={}){let o=indexedDB.open(n,e),a=qi(o);return i&&o.addEventListener("upgradeneeded",c=>{i(qi(o.result),c.oldVersion,c.newVersion,qi(o.transaction),c)}),t&&o.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),a.then(c=>{s&&c.addEventListener("close",()=>s()),r&&c.addEventListener("versionchange",l=>r(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}var J2=["get","getKey","getAll","getAllKeys","count"],Z2=["put","add","delete","clear"],Dm=new Map;function Sv(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Dm.get(e))return Dm.get(e);let t=e.replace(/FromIndex$/,""),i=e!==t,r=Z2.includes(t);if(!(t in(i?IDBIndex:IDBObjectStore).prototype)||!(r||J2.includes(t)))return;let s=async function(o,...a){let c=this.transaction(o,r?"readwrite":"readonly"),l=c.store;return i&&(l=l.index(a.shift())),(await Promise.all([l[t](...a),r&&c.done]))[0]};return Dm.set(e,s),s}bv(n=>({...n,get:(e,t,i)=>Sv(e,t)||n.get(e,t,i),has:(e,t)=>!!Sv(e,t)||n.has(e,t)}));var Om=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Q2(t)){let i=t.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(t=>t).join(" ")}};function Q2(n){return n.getComponent()?.type==="VERSION"}var Um="@firebase/app",Mv="0.16.8";var Xi=new qr("@firebase/app"),eR="@firebase/app-compat",tR="@firebase/analytics-compat",nR="@firebase/analytics",iR="@firebase/app-check-compat",rR="@firebase/app-check",sR="@firebase/auth",oR="@firebase/auth-compat",aR="@firebase/crashlytics",cR="@firebase/database",lR="@firebase/data-connect",uR="@firebase/database-compat",hR="@firebase/functions",dR="@firebase/functions-compat",fR="@firebase/installations",pR="@firebase/installations-compat",mR="@firebase/messaging",gR="@firebase/messaging-compat",_R="@firebase/performance",yR="@firebase/performance-compat",xR="@firebase/remote-config",vR="@firebase/remote-config-compat",bR="@firebase/storage",SR="@firebase/storage-compat",ER="@firebase/firestore",MR="@firebase/ai",wR="@firebase/firestore-compat",TR="firebase",AR="13.5.0";var Fm="[DEFAULT]",IR={[Um]:"fire-core",[eR]:"fire-core-compat",[nR]:"fire-analytics",[tR]:"fire-analytics-compat",[rR]:"fire-app-check",[iR]:"fire-app-check-compat",[sR]:"fire-auth",[oR]:"fire-auth-compat",[aR]:"fire-cls",[cR]:"fire-rtdb",[lR]:"fire-data-connect",[uR]:"fire-rtdb-compat",[hR]:"fire-fn",[dR]:"fire-fn-compat",[fR]:"fire-iid",[pR]:"fire-iid-compat",[mR]:"fire-fcm",[gR]:"fire-fcm-compat",[_R]:"fire-perf",[yR]:"fire-perf-compat",[xR]:"fire-rc",[vR]:"fire-rc-compat",[bR]:"fire-gcs",[SR]:"fire-gcs-compat",[ER]:"fire-fst",[wR]:"fire-fst-compat",[MR]:"fire-vertex","fire-js":"fire-js",[TR]:"fire-js-all"};var nd=new Map,RR=new Map,km=new Map;function wv(n,e){try{n.container.addComponent(e)}catch(t){Xi.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Xr(n){let e=n.name;if(km.has(e))return Xi.debug(`There were multiple attempts to register component ${e}.`),!1;km.set(e,n);for(let t of nd.values())wv(t,n);for(let t of RR.values())wv(t,n);return!0}function id(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function di(n){return n==null?!1:n.settings!==void 0}var CR={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},pr=new dr("app","Firebase",CR);var Bm=class{constructor(e,t,i){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new hi("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw pr.create("app-deleted",{appName:this._name})}};var zo=AR;function Gm(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let i={name:Fm,automaticDataCollectionEnabled:!0,...e},r=i.name;if(typeof r!="string"||!r)throw pr.create("bad-app-name",{appName:String(r)});if(t||(t=Tm()),!t)throw pr.create("no-options");let s=nd.get(r);if(s)if(fr(t,s.options)){if(fr(i,s.config))return s;throw pr.create("duplicate-app",{appName:r,mismatchedParam:"config",oldValue:JSON.stringify(s.config),newValue:JSON.stringify(i)})}else throw pr.create("duplicate-app",{appName:r,mismatchedParam:"options",oldValue:JSON.stringify(s.options),newValue:JSON.stringify(t)});let o=new Qh(r);for(let c of km.values())o.addComponent(c);let a=new Bm(t,i,o);return nd.set(r,a),a}function Wm(n=Fm){let e=nd.get(n);if(!e&&n===Fm&&Tm())return Gm();if(!e)throw pr.create("no-app",{appName:n});return e}function Pi(n,e,t){let i=IR[n]??n;t&&(i+=`-${t}`);let r=i.match(/\s|\//),s=e.match(/\s|\//);if(r||s){let o=[`Unable to register library "${i}" with version "${e}":`];r&&o.push(`library name "${i}" contains illegal characters (whitespace or "/")`),r&&s&&o.push("and"),s&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Xi.warn(o.join(" "));return}Xr(new hi(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var PR="firebase-heartbeat-database",NR=1,Tc="firebase-heartbeat-store",Lm=null;function Rv(){return Lm||(Lm=Ev(PR,NR,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Tc)}catch(t){console.warn(t)}}}}).catch(n=>{throw pr.create("idb-open",{originalErrorMessage:n.message})})),Lm}async function DR(n){try{let t=(await Rv()).transaction(Tc),i=await t.objectStore(Tc).get(Cv(n));return await t.done,i}catch(e){if(e instanceof Wn)Xi.warn(e.message);else{let t=pr.create("idb-get",{originalErrorMessage:e?.message});Xi.warn(t.message)}}}async function Tv(n,e){try{let i=(await Rv()).transaction(Tc,"readwrite");await i.objectStore(Tc).put(e,Cv(n)),await i.done}catch(t){if(t instanceof Wn)Xi.warn(t.message);else{let i=pr.create("idb-set",{originalErrorMessage:t?.message});Xi.warn(i.message)}}}function Cv(n){return`${n.name}!${n.options.appId}`}var LR=1024,OR=30,Vm=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new zm(t),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Av();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(r=>r.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:t}),this._heartbeatsCache.heartbeats.length>OR){let r=FR(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(r,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Xi.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=Av(),{heartbeatsToSend:t,unsentEntries:i}=UR(this._heartbeatsCache.heartbeats),r=wc(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(e){return Xi.warn(e),""}}};function Av(){return new Date().toISOString().substring(0,10)}function UR(n,e=LR){let t=[],i=n.slice();for(let r of n){let s=t.find(o=>o.agent===r.agent);if(s){if(s.dates.push(r.date),Iv(t)>e){s.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),Iv(t)>e){t.pop();break}i=i.slice(1)}return{heartbeatsToSend:t,unsentEntries:i}}var zm=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return dv()?fv().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await DR(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let i=await this.read();return Tv(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let i=await this.read();return Tv(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function Iv(n){return wc(JSON.stringify({version:2,heartbeats:n})).length}function FR(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let i=1;i<n.length;i++)n[i].date<t&&(t=n[i].date,e=i);return e}function kR(n){Xr(new hi("platform-logger",e=>new Om(e),"PRIVATE")),Xr(new hi("heartbeat",e=>new Vm(e),"PRIVATE")),Pi(Um,Mv,n),Pi(Um,Mv,"esm2020"),Pi("fire-js","")}var Hm="firebase-js-sdk-policy",BR=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],td,Pv=!1;function Nv(n){if(!BR.some(t=>n.startsWith(t)&&(n.length===t.length||n.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${n}`);return n}function VR(){if(td===void 0){td=null;let n=typeof window<"u"?window.trustedTypes:void 0;if(n?.createPolicy)try{td=n.createPolicy(Hm,{createScriptURL:Nv})}catch{Pv=!0}}return td}function Dv(n,e){Nv(e);let t=VR();if(t){n.src=t.createScriptURL(e);return}try{n.src=e}catch(i){throw Pv&&Xi.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${Hm}" Trusted Types policy. To fix this, add "${Hm}" to the trusted-types directive of the page's Content-Security-Policy.`),i}}kR("");var zR="firebase",HR="13.5.1";Pi(zR,HR,"app");function Kv(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Jv=Kv,Zv=new dr("auth","Firebase",Kv());var ad=new qr("@firebase/auth");function Rc(n,...e){ad.logLevel<=yt.WARN&&ad.warn(`Auth (${zo}): ${n}`,...e)}function sd(n,...e){ad.logLevel<=yt.ERROR&&ad.error(`Auth (${zo}): ${n}`,...e)}function Yr(n,...e){throw m0(n,...e)}function Ts(n,...e){return m0(n,...e)}function cd(n,e,t){let i={...Jv(),[e]:t};return new dr("auth","Firebase",i).create(e,{appName:n.name})}function As(n){return cd(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function m0(n,...e){if(typeof n!="string"){let t=e[0],i=[...e.slice(1)];return i[0]&&(i[0].appName=n.name),n._errorFactory.create(t,...i)}return Zv.create(n,...e)}function Xe(n,e,...t){if(!n)throw m0(e,...t)}function $i(n){let e="INTERNAL ASSERTION FAILED: "+n;throw sd(e),new Error(e)}function Oc(n,e){n||$i(e)}function GR(){return Lv()==="http:"||Lv()==="https:"}function Lv(){return typeof self<"u"&&self.location?.protocol||null}function WR(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(GR()||lv()||"connection"in navigator)?navigator.onLine:!0}function qR(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var Is=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Oc(t>e,"Short delay should be less than long delay!"),this.isMobile=av()||uv()}get(){return WR()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function XR(n,e){Oc(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var ld=class{static initialize(e,t,i){this.fetchImpl=e,t&&(this.headersImpl=t),i&&(this.responseImpl=i)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;$i("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;$i("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;$i("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var $R={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var YR=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],jR=new Is(3e4,6e4),Qv=new WeakMap;function KR(n){return n instanceof Wn?Qv.get(n):void 0}function an(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function kn(n,e,t,i,r={}){return eb(n,r,async()=>{let s={},o={};i&&(e==="GET"?o=i:s={body:JSON.stringify(i)});let a=Zh({...o,key:n.config.apiKey}).slice(1),c=await n._getAdditionalHeaders();c["Content-Type"]="application/json",n.languageCode&&(c["X-Firebase-Locale"]=n.languageCode);let l={method:e,headers:c,...s};return cv()||(l.referrerPolicy="strict-origin-when-cross-origin"),n.emulatorConfig&&Vo(n.emulatorConfig.host)&&(l.credentials="include"),ld.fetch()(await tb(n,n.config.apiHost,t,a),l)})}async function eb(n,e,t){n._canInitEmulator=!1;let i={...$R,...e};try{let r=new Jm(n),s=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();let o=await s.json();if("needConfirmation"in o)throw Ic(n,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{let a=s.ok?o.errorMessage:o.error.message,[c,l]=a.split(" : "),u;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")u=Ic(n,"credential-already-in-use",o);else if(c==="EMAIL_EXISTS")u=Ic(n,"email-already-in-use",o);else if(c==="USER_DISABLED")u=Ic(n,"user-disabled",o);else{let h=i[c]||c.toLowerCase().replace(/[_\s]+/g,"-");u=l?cd(n,h,l):Ts(n,h)}throw s.ok||Qv.set(u,s.status),u}}catch(r){if(r instanceof Wn)throw r;Yr(n,"network-request-failed",{message:String(r)})}}async function jr(n,e,t,i,r={}){let s=await kn(n,e,t,i,r);return"mfaPendingCredential"in s&&Yr(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function tb(n,e,t,i){let r=`${e}${t}?${i}`,s=n,o=s.config.emulator?XR(n.config,r):`${n.config.apiScheme}://${r}`;return YR.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(o).toString():o}function JR(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Jm=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,i)=>{this.timer=setTimeout(()=>i(Ts(this.auth,"network-request-failed")),jR.get())})}};function Ic(n,e,t){let i={appName:n.name};t.email&&(i.email=t.email),t.phoneNumber&&(i.phoneNumber=t.phoneNumber);let r=Ts(n,e,i);return r.customData._tokenResponse=t,r}function Ov(n){return n!==void 0&&n.enterprise!==void 0}var ud=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return JR(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function nb(n,e){return kn(n,"GET","/v2/recaptchaConfig",an(n,e))}async function ZR(n,e){return kn(n,"POST","/v1/accounts:delete",e)}async function hd(n,e){return kn(n,"POST","/v1/accounts:lookup",e)}function Cc(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function ib(n,e=!1){let t=Xn(n),i=await t.getIdToken(e),r=g0(i);Xe(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");let s=typeof r.firebase=="object"?r.firebase:void 0,o=s?.sign_in_provider;return{claims:r,token:i,authTime:Cc(qm(r.auth_time)),issuedAtTime:Cc(qm(r.iat)),expirationTime:Cc(qm(r.exp)),signInProvider:o||null,signInSecondFactor:s?.sign_in_second_factor||null}}function qm(n){return Number(n)*1e3}function g0(n){let[e,t,i]=n.split(".");if(e===void 0||t===void 0||i===void 0)return sd("JWT malformed, contained fewer than 3 sections"),null;try{let r=Jh(t);return r?JSON.parse(r):(sd("Failed to decode base64 JWT payload"),null)}catch(r){return sd("Caught error parsing JWT payload as JSON",r?.toString()),null}}function Uv(n){let e=g0(n);return Xe(e,"internal-error"),Xe(typeof e.exp<"u","internal-error"),Xe(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Uc(n,e,t=!1){if(t)return e;try{return await e}catch(i){throw _0(i)&&n.auth.currentUser===n&&await n.auth.signOut(),i}}function _0(n){return n instanceof Wn?n.code==="auth/user-disabled"||n.code==="auth/user-token-expired":!1}var Zm=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let i=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let i=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},i)}isRetryableError(e){if(_0(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let i=KR(e);return i!==void 0&&(i===429||i>=500&&i<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};var Fc=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Cc(this.lastLoginAt),this.creationTime=Cc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function dd(n){let e=n.auth,t=await n.getIdToken(),i=await Uc(n,hd(e,{idToken:t}));Xe(i?.users.length,e,"internal-error");let r=i.users[0];n._notifyReloadListener(r);let s=r.providerUserInfo?.length?sb(r.providerUserInfo):[],o=QR(n.providerData,s),a=n.isAnonymous,c=!(n.email&&r.passwordHash)&&!o?.length,l=a?c:!1,u={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:o,metadata:new Fc(r.createdAt,r.lastLoginAt),isAnonymous:l};Object.assign(n,u)}async function rb(n){let e=Xn(n);await dd(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function QR(n,e){return[...n.filter(i=>!e.some(r=>r.providerId===i.providerId)),...e]}function sb(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}async function eC(n,e){let t=await eb(n,{},async()=>{let i=Zh({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:s}=n.config,o=await tb(n,r,"/v1/token",`key=${s}`),a=await n._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:a,body:i};return n.emulatorConfig&&Vo(n.emulatorConfig.host)&&(c.credentials="include"),ld.fetch()(o,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function tC(n,e){return kn(n,"POST","/v2/accounts:revokeToken",an(n,e))}var Pc=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){Xe(e.idToken,"internal-error"),Xe(typeof e.idToken<"u","internal-error"),Xe(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Uv(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){Xe(e.length!==0,"internal-error");let t=Uv(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(Xe(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:i,refreshToken:r,expiresIn:s}=await eC(e,t);this.updateTokensAndExpiration(i,r,Number(s))}updateTokensAndExpiration(e,t,i){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+i*1e3}static fromJSON(e,t){let{refreshToken:i,accessToken:r,expirationTime:s}=t,o=new n;return i&&(Xe(typeof i=="string","internal-error",{appName:e}),o.refreshToken=i),r&&(Xe(typeof r=="string","internal-error",{appName:e}),o.accessToken=r),s&&(Xe(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return $i("not implemented")}};function $r(n,e){Xe(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var mr=class n{constructor({uid:e,auth:t,stsTokenManager:i,...r}){this.providerId="firebase",this.proactiveRefresh=new Zm(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new Fc(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){let t=await Uc(this,this.stsTokenManager.getToken(this.auth,e));if(Xe(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(i){Rc(`Failed to persist refreshed token: ${i}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return ib(this,e)}reload(){return rb(this)}_assign(e){this!==e&&(Xe(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){Xe(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let i=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),i=!0),t&&await dd(this),await this.auth._persistUserIfCurrent(this),i&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(di(this.auth.app))return Promise.reject(As(this.auth));let e=await this.getIdToken();return await Uc(this,ZR(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let i=t.displayName??void 0,r=t.email??void 0,s=t.phoneNumber??void 0,o=t.photoURL??void 0,a=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,u=t.lastLoginAt??void 0,{uid:h,emailVerified:d,isAnonymous:g,providerData:m,stsTokenManager:x}=t;Xe(h&&x,e,"internal-error");let _=Pc.fromJSON(this.name,x);Xe(typeof h=="string",e,"internal-error"),$r(i,e.name),$r(r,e.name),Xe(typeof d=="boolean",e,"internal-error"),Xe(typeof g=="boolean",e,"internal-error"),$r(s,e.name),$r(o,e.name),$r(a,e.name),$r(c,e.name),$r(l,e.name),$r(u,e.name);let f=new n({uid:h,auth:e,email:r,emailVerified:d,displayName:i,isAnonymous:g,photoURL:o,phoneNumber:s,tenantId:a,stsTokenManager:_,createdAt:l,lastLoginAt:u});return m&&Array.isArray(m)&&(f.providerData=m.map(S=>({...S}))),c&&(f._redirectEventId=c),f}static async _fromIdTokenResponse(e,t,i=!1){let r=new Pc;r.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:i});return await dd(s),s}static async _fromGetAccountInfoResponse(e,t,i){let r=t.users[0];Xe(r.localId!==void 0,"internal-error");let s=r.providerUserInfo!==void 0?sb(r.providerUserInfo):[],o=!(r.email&&r.passwordHash)&&!s?.length,a=new Pc;a.updateFromIdToken(i);let c=new n({uid:r.localId,auth:e,stsTokenManager:a,isAnonymous:o}),l={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:s,metadata:new Fc(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!s?.length};return Object.assign(c,l),c}};var Fv=new Map;function ws(n){Oc(n instanceof Function,"Expected a class definition");let e=Fv.get(n);return e?(Oc(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Fv.set(n,e),e)}var fd=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};fd.type="NONE";var Qm=fd;function Xm(n,e,t){return`firebase:${n}:${e}:${t}`}var Nc=class n{constructor(e,t,i,r=null){this.persistence=e,this.auth=t,this.userKey=i;let{config:s,name:o}=this.auth;this.fullUserKey=Xm(this.userKey,s.apiKey,o),this.fullPersistenceKey=Xm("persistence",s.apiKey,o),this.initialUser=r,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),r=>typeof r=="object"&&r!==null&&r.uid===e.uid);if(t.persisted)return{persisted:!0};let i=t.existingValue??null;if(!i||typeof i!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:mr._fromJSON(this.auth,i)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await hd(this.auth,{idToken:e}).catch(()=>{});return t?mr._fromGetAccountInfoResponse(this.auth,t,e):null}return mr._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,i="authUser"){if(!t.length)return new n(ws(Qm),e,i);let r=Xm(i,e.config.apiKey,e.name),s=null,o=null,a=new Set;for(let m of t){let x=null;try{x=await m._get(r)}catch{a.add(m);continue}if(x)try{let _;if(typeof x=="string"){let f=await hd(e,{idToken:x}).catch(()=>{});if(!f)break;_=await mr._fromGetAccountInfoResponse(e,f,x)}else _=mr._fromJSON(e,x);s=_,o=m;break}catch{}}let c=new Set,l=(await Promise.all(t.map(async m=>{try{if(m._probeAvailability){let{available:x,timedOut:_}=await m._probeAvailability();if(x)return m;_&&(a.add(m),c.add(m));return}if(await m._isAvailable())return m}catch{return}}))).filter(m=>m),u=l[0]||ws(Qm),h=null;o&&s&&(o!==u&&(h=s),u=o);let d=c.has(u)?s:null,g=l.filter(m=>m._shouldAllowMigration);return!u._shouldAllowMigration||!g.length&&!c.has(u)?new n(u,e,i,d):(c.has(u)||(u=g[0],h&&await u._set(r,h.toJSON())),await Promise.all(t.map(async m=>{if(m!==u&&!a.has(m))try{await m._remove(r)}catch{}})),new n(u,e,i,d))}};function kv(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(ob(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(nC(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(cb(e))return"Blackberry";if(lb(e))return"Webos";if(iC(e))return"Safari";if((e.includes("chrome/")||rC(e))&&!e.includes("edge/"))return"Chrome";if(ab(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,i=n.match(t);if(i?.length===2)return i[1]}return"Other"}function nC(n=qn()){return/firefox\//i.test(n)}function iC(n=qn()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function rC(n=qn()){return/crios\//i.test(n)}function ob(n=qn()){return/iemobile/i.test(n)}function ab(n=qn()){return/android/i.test(n)}function cb(n=qn()){return/blackberry/i.test(n)}function lb(n=qn()){return/webos/i.test(n)}function sC(n=qn()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function oC(){return hv()&&document.documentMode===10}function aC(n=qn()){return sC(n)||ab(n)||lb(n)||cb(n)||/windows phone/i.test(n)||ob(n)}function ub(n,e=[]){let t;switch(n){case"Browser":t=kv(qn());break;case"Worker":t=`${kv(qn())}-${n}`;break;default:t=n}let i=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${zo}/${i}`}var e0=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let i=s=>new Promise((o,a)=>{try{let c=e(s);o(c)}catch(c){a(c)}});i.onAbort=t,this.queue.push(i);let r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let i of this.queue)await i(e),i.onAbort&&t.push(i.onAbort)}catch(i){t.reverse();for(let r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:i?.message})}}};async function cC(n,e={}){return kn(n,"GET","/v2/passwordPolicy",an(n,e))}var lC=6,t0=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??lC,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let i=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;i&&(t.meetsMinPasswordLength=e.length>=i),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let i;for(let r=0;r<e.length;r++)i=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,i>="a"&&i<="z",i>="A"&&i<="Z",i>="0"&&i<="9",this.allowedNonAlphanumericCharacters.includes(i))}updatePasswordCharacterOptionsStatuses(e,t,i,r,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=i)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var n0=class{constructor(e,t,i,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=i,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new pd(this),this.idTokenSubscription=new pd(this),this.beforeStateQueue=new e0(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Zv,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ws(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Nc.create(this,e)}catch(i){Rc(`Failed to initialize persistence: ${i}`),this.persistenceManager=await Nc.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(i){Rc(`Failed to initialize current user: ${i}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let i=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){i!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&Xe(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await hd(this,{idToken:e}),i=await mr._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(i)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(di(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),i=t?JSON.stringify(t.toJSON()):null,r=t,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=this.redirectUser?._redirectEventId,a=r?._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===a)&&c?.user&&(r=c.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r,r===t?i:null):this.directlySetCurrentUser(null)}return Xe(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r,!1,r===t):this.reloadAndSetCurrentUserOrClear(r,r===t?i:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await dd(e)}catch(s){if(_0(s))return this.directlySetCurrentUser(null)}let i=t!==null,r=i&&JSON.stringify(e.toJSON())===t;return!i||r?this.directlySetCurrentUser(e,!1,r):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=qR()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(di(this.app))return Promise.reject(As(this));let t=e?Xn(e):null;return t&&Xe(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&Xe(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return di(this.app)?Promise.reject(As(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return di(this.app)?Promise.reject(As(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ws(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await cC(this),t=new t0(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new dr("auth","Firebase",e())}onAuthStateChanged(e,t,i){return this.registerStateListener(this.authStateSubscription,e,t,i)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,i){return this.registerStateListener(this.idTokenSubscription,e,t,i)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let i=this.onAuthStateChanged(()=>{i(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),i={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(i.tenantId=this.tenantId),await tC(this,i)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let i=await this.getOrInitRedirectPersistenceManager(t);return e===null?i.removeCurrentUser():i.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&ws(e)||this._popupRedirectResolver;Xe(t,this,"argument-error"),this.redirectPersistenceManager=await Nc.create(this,[ws(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(i){let r=i?.message||String(i),s=cd(this,"internal-error",`An internal AuthError has occurred: ${r}`);throw s.customData={originalError:i},s}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let i=t.storedUser??null;i&&Xe(this.tenantId===i.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(i,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,i,r){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),o=!1,a=this._isInitialized?Promise.resolve():this._initializationPromise;if(Xe(a,this,"internal-error"),a.then(()=>{o||s(this.currentUser)}).catch(c=>{if(!o)if(typeof t!="function"&&t.error)t.error(c);else if(i)i(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,i,r);return()=>{o=!0,c()}}else{let c=e.addObserver(t);return()=>{o=!0,c()}}}async directlySetCurrentUser(e,t=!1,i=!1){let r=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||i)&&r(),this.persistenceManager&&!i)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(s){let o=s?.message||String(s),a=cd(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw a.customData={originalError:s},a}if(t&&!i){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}r()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return Xe(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=ub(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let i=await this._getAppCheckToken();return i&&(e["X-Firebase-AppCheck"]=i),e}async _getAppCheckToken(){if(di(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Rc(`Error while retrieving App Check token: ${e.error}`),e?.token}};function $c(n){return Xn(n)}var pd=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=pv(t=>this.observer=t)}get next(){return Xe(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var y0={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function uC(n){y0=n}function hC(n){return y0.loadJS(n)}function dC(){return y0.recaptchaEnterpriseScript}function fC(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var i0=class{constructor(){this.enterprise=new r0}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},r0=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var pC="recaptcha-enterprise",Dc="NO_RECAPTCHA",Bv="onFirebaseAuthREInstanceReady",kc=class n{constructor(e){this.type=pC,this.auth=$c(e)}async verify(e="verify",t=!1){async function i(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,a)=>{nb(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{let l=new ud(c);return s.tenantId==null?s._agentRecaptchaConfig=l:s._tenantRecaptchaConfigs[s.tenantId]=l,o(l.siteKey)}}).catch(c=>{a(c)})})}function r(s,o,a){let c=window.grecaptcha;Ov(c)?c.enterprise.ready(()=>{c.enterprise.execute(s,{action:e}).then(l=>{o(l)}).catch(()=>{o(Dc)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new i0().execute("siteKey",{action:"verify"}):new Promise((s,o)=>{i(this.auth).then(async a=>{if(!t&&Ov(window.grecaptcha)&&n.scriptInjectionDeferred)await n.scriptInjectionDeferred.promise,r(a,s,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=dC();c.length!==0&&(c+=a+`&onload=${Bv}`),n.scriptInjectionDeferred=new Fo,window[Bv]=()=>{n.scriptInjectionDeferred?.resolve()},hC(c).then(()=>n.scriptInjectionDeferred?.promise).then(()=>{r(a,s,o)}).catch(l=>{o(l)})}}).catch(a=>{o(a)})})}};kc.scriptInjectionDeferred=null;async function Ac(n,e,t,i=!1,r=!1){let s=new kc(n),o;if(r)o=Dc;else try{o=await s.verify(t)}catch{o=await s.verify(t,!0)}let a={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){let c=a.phoneEnrollmentInfo.phoneNumber,l=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){let c=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return i?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function Lc(n,e,t,i,r){if(r==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await Ac(n,e,t,t==="getOobCode");return i(n,s)}else return i(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let o=await Ac(n,e,t,t==="getOobCode");return i(n,o)}else return Promise.reject(s)});else if(r==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let s=await Ac(n,e,t);return i(n,s).catch(async o=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(o.code==="auth/missing-recaptcha-token"||o.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let a=await Ac(n,e,t,!1,!0);return i(n,a)}return Promise.reject(o)})}else{let s=await Ac(n,e,t,!1,!0);return i(n,s)}else return Promise.reject(r+" provider is not supported.")}async function mC(n){let e=$c(n),t=await nb(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),i=new ud(t);e.tenantId==null?e._agentRecaptchaConfig=i:e._tenantRecaptchaConfigs[e.tenantId]=i,i.isAnyProviderEnabled()&&new kc(e).verify().catch(()=>{})}function x0(n,e){let t=id(n,"auth");if(t.isInitialized()){let r=t.getImmediate(),s=t.getOptions();if(fr(s,e??{}))return r;Yr(r,"already-initialized")}return t.initialize({options:e})}function gC(n,e){let t=e?.persistence||[],i=(Array.isArray(t)?t:[t]).map(ws);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(i,e?.popupRedirectResolver)}var Rs=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return $i("not implemented")}_getIdTokenResponse(e){return $i("not implemented")}_linkToIdToken(e,t){return $i("not implemented")}_getReauthenticationResolver(e){return $i("not implemented")}};async function _C(n,e){return kn(n,"POST","/v1/accounts:signUp",e)}async function yC(n,e){return jr(n,"POST","/v1/accounts:signInWithPassword",an(n,e))}async function xC(n,e){return jr(n,"POST","/v1/accounts:signInWithEmailLink",an(n,e))}async function vC(n,e){return jr(n,"POST","/v1/accounts:signInWithEmailLink",an(n,e))}var Bc=class n extends Rs{constructor(e,t,i,r=null){super("password",i),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,i=null){return new n(e,t,"emailLink",i)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Lc(e,t,"signInWithPassword",yC,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return xC(e,{email:this._email,oobCode:this._password});default:Yr(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let i={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Lc(e,i,"signUpPassword",_C,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return vC(e,{idToken:t,email:this._email,oobCode:this._password});default:Yr(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function Ho(n,e){return jr(n,"POST","/v1/accounts:signInWithIdp",an(n,e))}var bC="http://localhost",Cs=class n extends Rs{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Yr("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:i,signInMethod:r,...s}=t;if(!i||!r)return null;let o=new n(i,r);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return Ho(e,t)}_linkToIdToken(e,t){let i=this.buildRequest();return i.idToken=t,Ho(e,i)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Ho(e,t)}buildRequest(){let e={requestUri:bC,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Zh(t)}return e}};async function Vv(n,e){return kn(n,"POST","/v1/accounts:sendVerificationCode",an(n,e))}async function SC(n,e){return jr(n,"POST","/v1/accounts:signInWithPhoneNumber",an(n,e))}async function EC(n,e){let t=await jr(n,"POST","/v1/accounts:signInWithPhoneNumber",an(n,e));if(t.temporaryProof)throw Ic(n,"account-exists-with-different-credential",t);return t}var MC={USER_NOT_FOUND:"user-not-found"};async function wC(n,e){let t={...e,operation:"REAUTH"};return jr(n,"POST","/v1/accounts:signInWithPhoneNumber",an(n,t),MC)}var Vc=class n extends Rs{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return SC(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return EC(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return wC(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:i,verificationCode:r}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:i,code:r}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:i,phoneNumber:r,temporaryProof:s}=e;return!i&&!t&&!r&&!s?null:new n({verificationId:t,verificationCode:i,phoneNumber:r,temporaryProof:s})}};function TC(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function AC(n){let e=ko(Bo(n)).link,t=e?ko(Bo(e)).deep_link_id:null,i=ko(Bo(n)).deep_link_id;return(i?ko(Bo(i)).link:null)||i||t||e||n}var md=class n{constructor(e){let t=ko(Bo(e)),i=t.apiKey??null,r=t.oobCode??null,s=TC(t.mode??null);Xe(i&&r&&s,"argument-error"),this.apiKey=i,this.operation=s,this.code=r,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=AC(e);try{return new n(t)}catch{return null}}};var Wo=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Bc._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let i=md.parseLink(t);return Xe(i,"argument-error"),Bc._fromEmailAndCode(e,i.code,i.tenantId)}};Wo.PROVIDER_ID="password";Wo.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Wo.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var s0=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var qo=class extends s0{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var zc=class n extends qo{constructor(){super("facebook.com")}static credential(e){return Cs._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};zc.FACEBOOK_SIGN_IN_METHOD="facebook.com";zc.PROVIDER_ID="facebook.com";var Hc=class n extends qo{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Cs._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:i}=e;if(!t&&!i)return null;try{return n.credential(t,i)}catch{return null}}};Hc.GOOGLE_SIGN_IN_METHOD="google.com";Hc.PROVIDER_ID="google.com";var Gc=class n extends qo{constructor(){super("github.com")}static credential(e){return Cs._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Gc.GITHUB_SIGN_IN_METHOD="github.com";Gc.PROVIDER_ID="github.com";var Wc=class n extends qo{constructor(){super("twitter.com")}static credential(e,t){return Cs._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:i}=e;if(!t||!i)return null;try{return n.credential(t,i)}catch{return null}}};Wc.TWITTER_SIGN_IN_METHOD="twitter.com";Wc.PROVIDER_ID="twitter.com";async function IC(n,e){return jr(n,"POST","/v1/accounts:signUp",an(n,e))}var Ps=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,i,r=!1){let s=await mr._fromIdTokenResponse(e,i,r),o=zv(i);return new n({user:s,providerId:o,_tokenResponse:i,operationType:t})}static async _forOperation(e,t,i){await e._updateTokensIfNecessary(i,!0);let r=zv(i);return new n({user:e,providerId:r,_tokenResponse:i,operationType:t})}};function zv(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}async function v0(n){if(di(n.app))return Promise.reject(As(n));let e=$c(n);if(await e._initializationPromise,e.currentUser?.isAnonymous)return new Ps({user:e.currentUser,providerId:null,operationType:"signIn"});let t=await IC(e,{returnSecureToken:!0}),i=await Ps._fromIdTokenResponse(e,"signIn",t,!0);return await e._updateCurrentUser(i.user),i}var o0=class n extends Wn{constructor(e,t,i,r){super(t.code,t.message),this.operationType=i,this.user=r,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:i}}static _fromErrorAndOperation(e,t,i,r){return new n(e,t,i,r)}};function hb(n,e,t,i){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?o0._fromErrorAndOperation(n,s,e,i):s})}async function RC(n,e,t=!1){let i=await Uc(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Ps._forOperation(n,"link",i)}async function CC(n,e,t=!1){let{auth:i}=n;if(di(i.app))return Promise.reject(As(i));let r="reauthenticate";try{let s=await Uc(n,hb(i,r,e,n),t);Xe(s.idToken,i,"internal-error");let o=g0(s.idToken);Xe(o,i,"internal-error");let{sub:a}=o;return Xe(n.uid===a,i,"user-mismatch"),Ps._forOperation(n,r,s)}catch(s){throw s?.code==="auth/user-not-found"&&Yr(i,"user-mismatch"),s}}async function PC(n,e,t=!1){if(di(n.app))return Promise.reject(As(n));let i="signIn",r=await hb(n,i,e),s=await Ps._fromIdTokenResponse(n,i,r);return t||await n._updateCurrentUser(s.user),s}function Hv(n,e){return kn(n,"POST","/v2/accounts/mfaEnrollment:start",an(n,e))}function NC(n,e){return kn(n,"POST","/v2/accounts/mfaEnrollment:finalize",an(n,e))}function DC(n,e){return kn(n,"POST","/v2/accounts/mfaEnrollment:start",an(n,e))}function LC(n,e){return kn(n,"POST","/v2/accounts/mfaEnrollment:finalize",an(n,e))}var gd="__sak";var _d=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(gd,"1"),this.storage.removeItem(gd),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var OC=1e3,UC=10,yd=class extends _d{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=aC(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let i=this.storage.getItem(t),r=this.localCache[t];i!==r&&e(t,r,i)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}let i=e.key;t?this.detachListener():this.stopPolling();let r=()=>{let o=this.storage.getItem(i);!t&&this.localCache[i]===o||this.notifyListeners(i,o)},s=this.storage.getItem(i);oC()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,UC):r()}notifyListeners(e,t){this.localCache[e]=t;let i=this.listeners[e];if(i)for(let r of Array.from(i))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,i)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:i}),!0)})},OC)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};yd.type="LOCAL";var b0=yd;var FC=1e3;function $m(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function Ym(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var a0=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Ym(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:$m(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let i=Ym(e);document.cookie=`${i}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let i=Ym(e);if(window.cookieStore){let a=(l=>{let u=l.changed.find(d=>d.name===i);u&&t(u.value),l.deleted.find(d=>d.name===i)&&t(null)}),c=()=>window.cookieStore.removeEventListener("change",a);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",a)}let r=$m(i),s=setInterval(()=>{let a=$m(i);a!==r&&(t(a),r=a)},FC),o=()=>clearInterval(s);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let i=this.listenerUnsubscribes.get(t);i&&(i(),this.listenerUnsubscribes.delete(t))}};a0.type="COOKIE";var c0=class extends _d{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};c0.type="SESSION";function kC(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var xd=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;let i=new n(e);return this.receivers.push(i),i}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:i,eventType:r,data:s}=t.data,o=this.handlersMap[r];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:i,eventType:r});let a=Array.from(o).map(async l=>l(t.origin,s)),c=await kC(a);t.ports[0].postMessage({status:"done",eventId:i,eventType:r,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};xd.receivers=[];function db(n="",e=10){let t="";for(let i=0;i<e;i++)t+=Math.floor(Math.random()*10);return n+t}var l0=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,i=50){let r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let s,o;return new Promise((a,c)=>{let l=db("",20);r.port1.start();let u=setTimeout(()=>{c(new Error("unsupported_event"))},i);o={messageChannel:r,onMessage(h){let d=h;if(d.data.eventId===l)switch(d.data.status){case"ack":clearTimeout(u),s=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),a(d.data.response);break;default:clearTimeout(u),clearTimeout(s),c(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[r.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};function Gv(){return window}function fb(){return typeof Gv().WorkerGlobalScope<"u"&&typeof Gv().importScripts=="function"}async function BC(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function VC(){return navigator?.serviceWorker?.controller||null}function zC(){return fb()?self:null}var pb="firebaseLocalStorageDb",HC=1,Xo="firebaseLocalStorage",vd="fbase_key",Wv="firebase:auth:idb",GC=800,WC=3,qv=800,Yc=2500,Go="DB_TIMEOUT",Ns=class{constructor(e){this.request=e}toPromise(e=Yc){return new Promise((t,i)=>{let r=!1,s=setTimeout(()=>{if(!r){r=!0;try{this.request.transaction?.abort()}catch{}i(new Error(Go))}},e);this.request.addEventListener("success",()=>{r||(r=!0,clearTimeout(s),t(this.request.result))}),this.request.addEventListener("error",()=>{r||(r=!0,clearTimeout(s),i(this.request.error))})})}};function Td(n,e){return n.transaction([Xo],e?"readwrite":"readonly").objectStore(Xo)}function qC(){let n=indexedDB.deleteDatabase(pb);return new Ns(n).toPromise()}function mb(){let n=indexedDB.open(pb,HC);return new Promise((e,t)=>{let i=!1,r=setTimeout(()=>{i||(i=!0,t(new Error(Go)))},Yc);n.addEventListener("error",()=>{i||(i=!0,clearTimeout(r),t(n.error))}),n.addEventListener("upgradeneeded",()=>{let s=n.result;try{s.createObjectStore(Xo,{keyPath:vd})}catch(o){i||(i=!0,clearTimeout(r),t(o))}}),n.addEventListener("success",async()=>{let s=n.result;if(i){s.close();return}if(clearTimeout(r),s.objectStoreNames.contains(Xo))i=!0,e(s);else{s.close();try{await qC();let o=await mb();i=!0,e(o)}catch(o){i||(i=!0,t(o))}}})})}async function XC(n,e,t,i=Yc){let r=Td(n,!0).put({[vd]:e,value:t});return new Ns(r).toPromise(i)}async function $C(n,e){let t=Td(n,!1).get(e),i=await new Ns(t).toPromise();return i===void 0?null:i.value}function YC(n,e,t=Yc){let i=Td(n,!0).delete(e);return new Ns(i).toPromise(t)}function jC(n){return n.error?n.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function Xv(n,e){if(n===void 0)return!0;try{return JSON.stringify(n.value)!==JSON.stringify(e)}catch{return!0}}function jm(n,e,t,i=Yc){let r=n.transaction([Xo],"readwrite"),s=r.objectStore(Xo);return new Promise((o,a)=>{let c=!1,l=!1,u={changed:!0,skipped:!1,existingValue:null},h=setTimeout(()=>{if(!c){c=!0;try{r.abort()}catch{}a(new Error(Go))}},i),d=m=>{c||(c=!0,clearTimeout(h),o(m))},g=m=>{c||(c=!0,clearTimeout(h),a(m))};try{r.addEventListener("complete",()=>{l&&d(u)}),r.addEventListener("error",()=>g(r.error??new Error("IndexedDB transaction error"))),r.addEventListener("abort",()=>g(jC(r)));let m=s.get(e);m.addEventListener("error",()=>g(m.error)),m.addEventListener("success",()=>{if(!c)try{let x=m.result,_=x?.value??null,{request:f,changed:S}=t(s,x);if(!f){u={changed:!1,skipped:!0,existingValue:_},l=!0;return}u={changed:S,skipped:!1,existingValue:_},f.addEventListener("error",()=>g(f.error)),f.addEventListener("success",()=>{l=!0})}catch(x){try{r.abort()}catch{}g(x)}})}catch(m){g(m)}})}var u0=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=mb();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let i=0;for(;;){if(!t())return;let r,s=null;try{let o=this._openDb();return s=this.dbPromise,r=await o,t()?await e(r):void 0}catch(o){if(r)r.close(),s&&this.dbPromise===s&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===s){let c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(o instanceof Error&&o.message===Go||!t()||i++>WC)throw o}}}async initializeServiceWorkerMessaging(){return fb()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=xd._getInstance(zC()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await BC(),!this.activeServiceWorker)return;this.sender=new l0(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||VC()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await XC(e,gd,"1",qv),await YC(e,gd,qv)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Go}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let r=await this._withRetries(s=>jm(s,e,(o,a)=>({changed:Xv(a,t),request:o.put({[vd]:e,value:t})})));return this.localCache[e]=t,r})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,i){let r=await this._withPendingWrite(async()=>{let s=await this._withRetries(o=>jm(o,e,(a,c)=>{let l=c?.value??null;return i(l)?{changed:Xv(c,t),request:a.put({[vd]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=s.skipped?s.existingValue:t,s});return r.skipped?{persisted:!1,existingValue:r.existingValue}:(r.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(i=>$C(i,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Go&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let i=await this._withRetries(r=>jm(r,e,(s,o)=>({changed:o!==void 0,request:s.delete(e)})));return delete this.localCache[e],i})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(s=>{let o=Td(s,!1).getAll();return new Ns(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let i=[],r=new Set;if(t.length!==0)for(let{fbase_key:s,value:o}of t)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(o)&&(this.notifyListeners(s,o),i.push(s));for(let s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),i.push(s));return i}catch(t){return!this.isClosing&&e===this.pollGeneration&&Rc(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let i=this.listeners[e];if(i)for(let r of Array.from(i))r(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(Wv);return e.onmessage=t=>{let i=t.data?.key;typeof i=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,i)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(Wv);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},GC)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};u0.type="LOCAL";function $v(n,e){return kn(n,"POST","/v2/accounts/mfaSignIn:start",an(n,e))}function KC(n,e){return kn(n,"POST","/v2/accounts/mfaSignIn:finalize",an(n,e))}function JC(n,e){return kn(n,"POST","/v2/accounts/mfaSignIn:finalize",an(n,e))}var SO=fC("rcb"),EO=new Is(3e4,6e4);var od="recaptcha";async function ZC(n,e,t){if(!n._getRecaptchaConfig())try{await mC(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let r=i.session;if("phoneNumber"in i){Xe(r.type==="enroll",n,"internal-error");let s={idToken:r.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Lc(n,s,"mfaSmsEnrollment",async(l,u)=>{if(u.phoneEnrollmentInfo.captchaResponse===Dc){Xe(t?.type===od,l,"argument-error");let h=await Km(l,u,t);return Hv(l,h)}return Hv(l,u)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{Xe(r.type==="signin",n,"internal-error");let s=i.multiFactorHint?.uid||i.multiFactorUid;Xe(s,n,"missing-multi-factor-info");let o={mfaPendingCredential:r.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Lc(n,o,"mfaSmsSignIn",async(u,h)=>{if(h.phoneSignInInfo.captchaResponse===Dc){Xe(t?.type===od,u,"argument-error");let d=await Km(u,h,t);return $v(u,d)}return $v(u,h)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).phoneResponseInfo.sessionInfo}}else{let r={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Lc(n,r,"sendVerificationCode",async(c,l)=>{if(l.captchaResponse===Dc){Xe(t?.type===od,c,"argument-error");let u=await Km(c,l,t);return Vv(c,u)}return Vv(c,l)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t?._reset()}}async function Km(n,e,t){Xe(t.type===od,n,"argument-error");let i=await t.verify();Xe(typeof i=="string",n,"argument-error");let r={...e};if("phoneEnrollmentInfo"in r){let s=r.phoneEnrollmentInfo.phoneNumber,o=r.phoneEnrollmentInfo.captchaResponse,a=r.phoneEnrollmentInfo.clientType,c=r.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(r,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:i,captchaResponse:o,clientType:a,recaptchaVersion:c}}),r}else if("phoneSignInInfo"in r){let s=r.phoneSignInInfo.captchaResponse,o=r.phoneSignInInfo.clientType,a=r.phoneSignInInfo.recaptchaVersion;return Object.assign(r,{phoneSignInInfo:{recaptchaToken:i,captchaResponse:s,clientType:o,recaptchaVersion:a}}),r}else return Object.assign(r,{recaptchaToken:i}),r}var qc=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=$c(e)}verifyPhoneNumber(e,t){return ZC(this.auth,e,Xn(t))}static credential(e,t){return Vc._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:i}=e;return t&&i?Vc._fromTokenResponse(t,i):null}};qc.PROVIDER_ID="phone";qc.PHONE_SIGN_IN_METHOD="phone";var Xc=class extends Rs{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Ho(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Ho(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Ho(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function QC(n){return PC(n.auth,new Xc(n),n.bypassAuthState)}function eP(n){let{auth:e,user:t}=n;return Xe(t,e,"internal-error"),CC(t,new Xc(n),n.bypassAuthState)}async function tP(n){let{auth:e,user:t}=n;return Xe(t,e,"internal-error"),RC(t,new Xc(n),n.bypassAuthState)}var h0=class{constructor(e,t,i,r,s=!1){this.auth=e,this.resolver=i,this.user=r,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(i){this.reject(i)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:i,postBody:r,tenantId:s,error:o,type:a}=e;if(o){this.reject(o);return}let c={auth:this.auth,requestUri:t,sessionId:i,tenantId:s||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(a)(c)}catch(u){this.reject(u);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return QC;case"linkViaPopup":case"linkViaRedirect":return tP;case"reauthViaPopup":case"reauthViaRedirect":return eP;default:Yr(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};var nP=new Is(2e3,1e4);var d0=class n extends h0{constructor(e,t,i,r,s){super(e,t,r,s),this.provider=i,this.authWindow=null,this.pollId=null,this.pollStopped=!1,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return Xe(e,this.auth,"internal-error"),e}async onExecution(){Oc(this.filter.length===1,"Popup operations only handle one event");let e=db();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Ts(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Ts(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,n.currentPopupAction===this&&(n.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(Ts(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,nP.get())}};e()}};d0.currentPopupAction=null;var MO=600*1e3;var wO=new Is(3e4,6e4);var TO=new Is(5e3,15e3);var AO=encodeURIComponent("fac");var bd=class{constructor(e){this.factorId=e}_process(e,t,i){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,i);case"signin":return this._finalizeSignIn(e,t.credential);default:return $i("unexpected MultiFactorSessionType")}}},f0=class n extends bd{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,i){return NC(e,{idToken:t,displayName:i,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return KC(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Sd=class{constructor(){}static assertion(e){return f0._fromCredential(e)}};Sd.FACTOR_ID="phone";var Ed=class{static assertionForEnrollment(e,t){return Md._fromSecret(e,t)}static assertionForSignIn(e,t){return Md._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;Xe(typeof t.user?.auth<"u","internal-error");let i=await DC(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return wd._fromStartTotpMfaEnrollmentResponse(i,t.user.auth)}};Ed.FACTOR_ID="totp";var Md=class n extends bd{constructor(e,t,i){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=i}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,i){return Xe(typeof this.secret<"u",e,"argument-error"),LC(e,{idToken:t,displayName:i,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){Xe(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let i={verificationCode:this.otp};return JC(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:i})}},wd=class n{constructor(e,t,i,r,s,o,a){this.sessionInfo=o,this.auth=a,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=i,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let i=!1;return(rd(e)||rd(t))&&(i=!0),i&&(rd(e)&&(e=this.auth.currentUser?.email||"unknownuser"),rd(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function rd(n){return typeof n>"u"||n?.length===0}var Yv="@firebase/auth",jv="1.13.13";var p0=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(i=>{e(i?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){Xe(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function iP(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function rP(n){Xr(new hi("auth",(e,{options:t})=>{let i=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=i.options;Xe(o&&!o.includes(":"),"invalid-api-key",{appName:i.name});let c={apiKey:o,authDomain:a,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:ub(n)},l=new n0(i,r,s,c);return gC(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,i)=>{e.getProvider("auth-internal").initialize()})),Xr(new hi("auth-internal",e=>{let t=$c(e.getProvider("auth").getImmediate());return(i=>new p0(i))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Pi(Yv,jv,iP(n)),Pi(Yv,jv,"esm2020")}function sP(){return document.getElementsByTagName("head")?.[0]??document}function oP(n){return new Promise((e,t)=>{let i=document.createElement("script");try{Dv(i,n)}catch(r){t(r);return}i.onload=e,i.onerror=r=>{let s=Ts("internal-error");s.customData=r,t(s)},i.type="text/javascript",i.charset="UTF-8",sP().appendChild(i)})}var aP=300,IO=sv("authIdTokenMaxAge")||aP;uC({loadJS:oP,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});rP("Browser");var gb=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},_b={};var S0,cP;(function(){var n;function e(p,y){function b(){}b.prototype=y.prototype,p.F=y.prototype,p.prototype=new b,p.prototype.constructor=p,p.D=function(E,A,C){for(var v=Array(arguments.length-2),O=2;O<arguments.length;O++)v[O-2]=arguments[O];return y.prototype[A].apply(E,v)}}function t(){this.blockSize=-1}function i(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(i,t),i.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(p,y,b){b||(b=0);let E=Array(16);if(typeof y=="string")for(var A=0;A<16;++A)E[A]=y.charCodeAt(b++)|y.charCodeAt(b++)<<8|y.charCodeAt(b++)<<16|y.charCodeAt(b++)<<24;else for(A=0;A<16;++A)E[A]=y[b++]|y[b++]<<8|y[b++]<<16|y[b++]<<24;y=p.g[0],b=p.g[1],A=p.g[2];let C=p.g[3],v;v=y+(C^b&(A^C))+E[0]+3614090360&4294967295,y=b+(v<<7&4294967295|v>>>25),v=C+(A^y&(b^A))+E[1]+3905402710&4294967295,C=y+(v<<12&4294967295|v>>>20),v=A+(b^C&(y^b))+E[2]+606105819&4294967295,A=C+(v<<17&4294967295|v>>>15),v=b+(y^A&(C^y))+E[3]+3250441966&4294967295,b=A+(v<<22&4294967295|v>>>10),v=y+(C^b&(A^C))+E[4]+4118548399&4294967295,y=b+(v<<7&4294967295|v>>>25),v=C+(A^y&(b^A))+E[5]+1200080426&4294967295,C=y+(v<<12&4294967295|v>>>20),v=A+(b^C&(y^b))+E[6]+2821735955&4294967295,A=C+(v<<17&4294967295|v>>>15),v=b+(y^A&(C^y))+E[7]+4249261313&4294967295,b=A+(v<<22&4294967295|v>>>10),v=y+(C^b&(A^C))+E[8]+1770035416&4294967295,y=b+(v<<7&4294967295|v>>>25),v=C+(A^y&(b^A))+E[9]+2336552879&4294967295,C=y+(v<<12&4294967295|v>>>20),v=A+(b^C&(y^b))+E[10]+4294925233&4294967295,A=C+(v<<17&4294967295|v>>>15),v=b+(y^A&(C^y))+E[11]+2304563134&4294967295,b=A+(v<<22&4294967295|v>>>10),v=y+(C^b&(A^C))+E[12]+1804603682&4294967295,y=b+(v<<7&4294967295|v>>>25),v=C+(A^y&(b^A))+E[13]+4254626195&4294967295,C=y+(v<<12&4294967295|v>>>20),v=A+(b^C&(y^b))+E[14]+2792965006&4294967295,A=C+(v<<17&4294967295|v>>>15),v=b+(y^A&(C^y))+E[15]+1236535329&4294967295,b=A+(v<<22&4294967295|v>>>10),v=y+(A^C&(b^A))+E[1]+4129170786&4294967295,y=b+(v<<5&4294967295|v>>>27),v=C+(b^A&(y^b))+E[6]+3225465664&4294967295,C=y+(v<<9&4294967295|v>>>23),v=A+(y^b&(C^y))+E[11]+643717713&4294967295,A=C+(v<<14&4294967295|v>>>18),v=b+(C^y&(A^C))+E[0]+3921069994&4294967295,b=A+(v<<20&4294967295|v>>>12),v=y+(A^C&(b^A))+E[5]+3593408605&4294967295,y=b+(v<<5&4294967295|v>>>27),v=C+(b^A&(y^b))+E[10]+38016083&4294967295,C=y+(v<<9&4294967295|v>>>23),v=A+(y^b&(C^y))+E[15]+3634488961&4294967295,A=C+(v<<14&4294967295|v>>>18),v=b+(C^y&(A^C))+E[4]+3889429448&4294967295,b=A+(v<<20&4294967295|v>>>12),v=y+(A^C&(b^A))+E[9]+568446438&4294967295,y=b+(v<<5&4294967295|v>>>27),v=C+(b^A&(y^b))+E[14]+3275163606&4294967295,C=y+(v<<9&4294967295|v>>>23),v=A+(y^b&(C^y))+E[3]+4107603335&4294967295,A=C+(v<<14&4294967295|v>>>18),v=b+(C^y&(A^C))+E[8]+1163531501&4294967295,b=A+(v<<20&4294967295|v>>>12),v=y+(A^C&(b^A))+E[13]+2850285829&4294967295,y=b+(v<<5&4294967295|v>>>27),v=C+(b^A&(y^b))+E[2]+4243563512&4294967295,C=y+(v<<9&4294967295|v>>>23),v=A+(y^b&(C^y))+E[7]+1735328473&4294967295,A=C+(v<<14&4294967295|v>>>18),v=b+(C^y&(A^C))+E[12]+2368359562&4294967295,b=A+(v<<20&4294967295|v>>>12),v=y+(b^A^C)+E[5]+4294588738&4294967295,y=b+(v<<4&4294967295|v>>>28),v=C+(y^b^A)+E[8]+2272392833&4294967295,C=y+(v<<11&4294967295|v>>>21),v=A+(C^y^b)+E[11]+1839030562&4294967295,A=C+(v<<16&4294967295|v>>>16),v=b+(A^C^y)+E[14]+4259657740&4294967295,b=A+(v<<23&4294967295|v>>>9),v=y+(b^A^C)+E[1]+2763975236&4294967295,y=b+(v<<4&4294967295|v>>>28),v=C+(y^b^A)+E[4]+1272893353&4294967295,C=y+(v<<11&4294967295|v>>>21),v=A+(C^y^b)+E[7]+4139469664&4294967295,A=C+(v<<16&4294967295|v>>>16),v=b+(A^C^y)+E[10]+3200236656&4294967295,b=A+(v<<23&4294967295|v>>>9),v=y+(b^A^C)+E[13]+681279174&4294967295,y=b+(v<<4&4294967295|v>>>28),v=C+(y^b^A)+E[0]+3936430074&4294967295,C=y+(v<<11&4294967295|v>>>21),v=A+(C^y^b)+E[3]+3572445317&4294967295,A=C+(v<<16&4294967295|v>>>16),v=b+(A^C^y)+E[6]+76029189&4294967295,b=A+(v<<23&4294967295|v>>>9),v=y+(b^A^C)+E[9]+3654602809&4294967295,y=b+(v<<4&4294967295|v>>>28),v=C+(y^b^A)+E[12]+3873151461&4294967295,C=y+(v<<11&4294967295|v>>>21),v=A+(C^y^b)+E[15]+530742520&4294967295,A=C+(v<<16&4294967295|v>>>16),v=b+(A^C^y)+E[2]+3299628645&4294967295,b=A+(v<<23&4294967295|v>>>9),v=y+(A^(b|~C))+E[0]+4096336452&4294967295,y=b+(v<<6&4294967295|v>>>26),v=C+(b^(y|~A))+E[7]+1126891415&4294967295,C=y+(v<<10&4294967295|v>>>22),v=A+(y^(C|~b))+E[14]+2878612391&4294967295,A=C+(v<<15&4294967295|v>>>17),v=b+(C^(A|~y))+E[5]+4237533241&4294967295,b=A+(v<<21&4294967295|v>>>11),v=y+(A^(b|~C))+E[12]+1700485571&4294967295,y=b+(v<<6&4294967295|v>>>26),v=C+(b^(y|~A))+E[3]+2399980690&4294967295,C=y+(v<<10&4294967295|v>>>22),v=A+(y^(C|~b))+E[10]+4293915773&4294967295,A=C+(v<<15&4294967295|v>>>17),v=b+(C^(A|~y))+E[1]+2240044497&4294967295,b=A+(v<<21&4294967295|v>>>11),v=y+(A^(b|~C))+E[8]+1873313359&4294967295,y=b+(v<<6&4294967295|v>>>26),v=C+(b^(y|~A))+E[15]+4264355552&4294967295,C=y+(v<<10&4294967295|v>>>22),v=A+(y^(C|~b))+E[6]+2734768916&4294967295,A=C+(v<<15&4294967295|v>>>17),v=b+(C^(A|~y))+E[13]+1309151649&4294967295,b=A+(v<<21&4294967295|v>>>11),v=y+(A^(b|~C))+E[4]+4149444226&4294967295,y=b+(v<<6&4294967295|v>>>26),v=C+(b^(y|~A))+E[11]+3174756917&4294967295,C=y+(v<<10&4294967295|v>>>22),v=A+(y^(C|~b))+E[2]+718787259&4294967295,A=C+(v<<15&4294967295|v>>>17),v=b+(C^(A|~y))+E[9]+3951481745&4294967295,p.g[0]=p.g[0]+y&4294967295,p.g[1]=p.g[1]+(A+(v<<21&4294967295|v>>>11))&4294967295,p.g[2]=p.g[2]+A&4294967295,p.g[3]=p.g[3]+C&4294967295}i.prototype.v=function(p,y){y===void 0&&(y=p.length);let b=y-this.blockSize,E=this.C,A=this.h,C=0;for(;C<y;){if(A==0)for(;C<=b;)r(this,p,C),C+=this.blockSize;if(typeof p=="string"){for(;C<y;)if(E[A++]=p.charCodeAt(C++),A==this.blockSize){r(this,E),A=0;break}}else for(;C<y;)if(E[A++]=p[C++],A==this.blockSize){r(this,E),A=0;break}}this.h=A,this.o+=y},i.prototype.A=function(){var p=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);p[0]=128;for(var y=1;y<p.length-8;++y)p[y]=0;y=this.o*8;for(var b=p.length-8;b<p.length;++b)p[b]=y&255,y/=256;for(this.v(p),p=Array(16),y=0,b=0;b<4;++b)for(let E=0;E<32;E+=8)p[y++]=this.g[b]>>>E&255;return p};function s(p,y){var b=a;return Object.prototype.hasOwnProperty.call(b,p)?b[p]:b[p]=y(p)}function o(p,y){this.h=y;let b=[],E=!0;for(let A=p.length-1;A>=0;A--){let C=p[A]|0;E&&C==y||(b[A]=C,E=!1)}this.g=b}var a={};function c(p){return-128<=p&&p<128?s(p,function(y){return new o([y|0],y<0?-1:0)}):new o([p|0],p<0?-1:0)}function l(p){if(isNaN(p)||!isFinite(p))return h;if(p<0)return _(l(-p));let y=[],b=1;for(let E=0;p>=b;E++)y[E]=p/b|0,b*=4294967296;return new o(y,0)}function u(p,y){if(p.length==0)throw Error("number format error: empty string");if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(p.charAt(0)=="-")return _(u(p.substring(1),y));if(p.indexOf("-")>=0)throw Error('number format error: interior "-" character');let b=l(Math.pow(y,8)),E=h;for(let C=0;C<p.length;C+=8){var A=Math.min(8,p.length-C);let v=parseInt(p.substring(C,C+A),y);A<8?(A=l(Math.pow(y,A)),E=E.j(A).add(l(v))):(E=E.j(b),E=E.add(l(v)))}return E}var h=c(0),d=c(1),g=c(16777216);n=o.prototype,n.m=function(){if(x(this))return-_(this).m();let p=0,y=1;for(let b=0;b<this.g.length;b++){let E=this.i(b);p+=(E>=0?E:4294967296+E)*y,y*=4294967296}return p},n.toString=function(p){if(p=p||10,p<2||36<p)throw Error("radix out of range: "+p);if(m(this))return"0";if(x(this))return"-"+_(this).toString(p);let y=l(Math.pow(p,6));var b=this;let E="";for(;;){let A=M(b,y).g;b=f(b,A.j(y));let C=((b.g.length>0?b.g[0]:b.h)>>>0).toString(p);if(b=A,m(b))return C+E;for(;C.length<6;)C="0"+C;E=C+E}},n.i=function(p){return p<0?0:p<this.g.length?this.g[p]:this.h};function m(p){if(p.h!=0)return!1;for(let y=0;y<p.g.length;y++)if(p.g[y]!=0)return!1;return!0}function x(p){return p.h==-1}n.l=function(p){return p=f(this,p),x(p)?-1:m(p)?0:1};function _(p){let y=p.g.length,b=[];for(let E=0;E<y;E++)b[E]=~p.g[E];return new o(b,~p.h).add(d)}n.abs=function(){return x(this)?_(this):this},n.add=function(p){let y=Math.max(this.g.length,p.g.length),b=[],E=0;for(let A=0;A<=y;A++){let C=E+(this.i(A)&65535)+(p.i(A)&65535),v=(C>>>16)+(this.i(A)>>>16)+(p.i(A)>>>16);E=v>>>16,C&=65535,v&=65535,b[A]=v<<16|C}return new o(b,b[b.length-1]&-2147483648?-1:0)};function f(p,y){return p.add(_(y))}n.j=function(p){if(m(this)||m(p))return h;if(x(this))return x(p)?_(this).j(_(p)):_(_(this).j(p));if(x(p))return _(this.j(_(p)));if(this.l(g)<0&&p.l(g)<0)return l(this.m()*p.m());let y=this.g.length+p.g.length,b=[];for(var E=0;E<2*y;E++)b[E]=0;for(E=0;E<this.g.length;E++)for(let A=0;A<p.g.length;A++){let C=this.i(E)>>>16,v=this.i(E)&65535,O=p.i(A)>>>16,B=p.i(A)&65535;b[2*E+2*A]+=v*B,S(b,2*E+2*A),b[2*E+2*A+1]+=C*B,S(b,2*E+2*A+1),b[2*E+2*A+1]+=v*O,S(b,2*E+2*A+1),b[2*E+2*A+2]+=C*O,S(b,2*E+2*A+2)}for(p=0;p<y;p++)b[p]=b[2*p+1]<<16|b[2*p];for(p=y;p<2*y;p++)b[p]=0;return new o(b,0)};function S(p,y){for(;(p[y]&65535)!=p[y];)p[y+1]+=p[y]>>>16,p[y]&=65535,y++}function R(p,y){this.g=p,this.h=y}function M(p,y){if(m(y))throw Error("division by zero");if(m(p))return new R(h,h);if(x(p))return y=M(_(p),y),new R(_(y.g),_(y.h));if(x(y))return y=M(p,_(y)),new R(_(y.g),y.h);if(p.g.length>30){if(x(p)||x(y))throw Error("slowDivide_ only works with positive integers.");for(var b=d,E=y;E.l(p)<=0;)b=P(b),E=P(E);var A=T(b,1),C=T(E,1);for(E=T(E,2),b=T(b,2);!m(E);){var v=C.add(E);v.l(p)<=0&&(A=A.add(b),C=v),E=T(E,1),b=T(b,1)}return y=f(p,A.j(y)),new R(A,y)}for(A=h;p.l(y)>=0;){for(b=Math.max(1,Math.floor(p.m()/y.m())),E=Math.ceil(Math.log(b)/Math.LN2),E=E<=48?1:Math.pow(2,E-48),C=l(b),v=C.j(y);x(v)||v.l(p)>0;)b-=E,C=l(b),v=C.j(y);m(C)&&(C=d),A=A.add(C),p=f(p,v)}return new R(A,p)}n.B=function(p){return M(this,p).h},n.and=function(p){let y=Math.max(this.g.length,p.g.length),b=[];for(let E=0;E<y;E++)b[E]=this.i(E)&p.i(E);return new o(b,this.h&p.h)},n.or=function(p){let y=Math.max(this.g.length,p.g.length),b=[];for(let E=0;E<y;E++)b[E]=this.i(E)|p.i(E);return new o(b,this.h|p.h)},n.xor=function(p){let y=Math.max(this.g.length,p.g.length),b=[];for(let E=0;E<y;E++)b[E]=this.i(E)^p.i(E);return new o(b,this.h^p.h)};function P(p){let y=p.g.length+1,b=[];for(let E=0;E<y;E++)b[E]=p.i(E)<<1|p.i(E-1)>>>31;return new o(b,p.h)}function T(p,y){let b=y>>5;y%=32;let E=p.g.length-b,A=[];for(let C=0;C<E;C++)A[C]=y>0?p.i(C+b)>>>y|p.i(C+b+1)<<32-y:p.i(C+b);return new o(A,p.h)}i.prototype.digest=i.prototype.A,i.prototype.reset=i.prototype.u,i.prototype.update=i.prototype.v,cP=_b.Md5=i,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=l,o.fromString=u,S0=_b.Integer=o}).apply(typeof gb<"u"?gb:typeof self<"u"?self:typeof window<"u"?window:{});function fn(n,e,t,i){if(t==="a"&&!i)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?n!==e||!i:!e.has(n))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?i:t==="a"?i.call(n):i?i.value:e.get(n)}var In=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};In.UNAUTHENTICATED=new In(null),In.GOOGLE_CREDENTIALS=new In("google-credentials-uid"),In.FIRST_PARTY=new In("first-party-uid"),In.MOCK_USER=new In("mock-user");var ua="13.5.0";function Bb(n){ua=n}var Jo=new qr("@firebase/firestore");function Qc(n,...e){if(Jo.logLevel<=yt.DEBUG){let t=e.map(ug);Jo.debug(`Firestore (${ua}): ${n}`,...t)}}function ff(n,...e){if(Jo.logLevel<=yt.ERROR){let t=e.map(ug);Jo.error(`Firestore (${ua}): ${n}`,...t)}}function Vb(n,...e){if(Jo.logLevel<=yt.WARN){let t=e.map(ug);Jo.warn(`Firestore (${ua}): ${n}`,...t)}}function ug(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function Yt(n,e,t){let i="Unexpected state";typeof e=="string"?i=e:t=e,zb(n,i,t)}function zb(n,e,t){let i=`FIRESTORE (${ua}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{i+=" CONTEXT: "+JSON.stringify(t)}catch{i+=" CONTEXT: "+t}throw ff(i),new Error(i)}function ni(n,e,t,i){let r="Unexpected state";typeof t=="string"?r=t:i=t,n||zb(e,r,i)}function gl(n,e){return n}var be={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},Ne=class extends Wn{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var Dd=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},T0=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(In.UNAUTHENTICATED))}shutdown(){}},A0=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},Ld=class{constructor(e){this.auth=null,e.onInit(t=>{this.auth=t})}getToken(){return this.auth?this.auth.getToken().then(e=>e?(ni(typeof e.accessToken=="string",42297,{fe:e}),new Dd(e.accessToken,new In(this.auth.getUid()))):null):Promise.resolve(null)}invalidateToken(){}start(e,t){}shutdown(){}},I0=class{constructor(e,t,i){this.he=e,this.de=t,this.me=i,this.type="FirstParty",this.user=In.FIRST_PARTY,this.Ee=new Map}Ve(){return this.me?this.me():null}get headers(){this.Ee.set("X-Goog-AuthUser",this.he);let e=this.Ve();return e&&this.Ee.set("Authorization",e),this.de&&this.Ee.set("X-Goog-Iam-Authorization-Token",this.de),this.Ee}},R0=class{constructor(e,t,i){this.he=e,this.de=t,this.me=i}getToken(){return Promise.resolve(new I0(this.he,this.de,this.me))}start(e,t){e.enqueueRetryable(()=>t(In.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Od=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Ud=class{constructor(e,t){this.Te=t,this.appCheck=null,this.Ie=null,di(e)&&e.settings.appCheckToken&&(this.Ie=e.settings.appCheckToken),t.onInit(i=>{this.appCheck=i})}getToken(){return this.Ie?Promise.resolve(new Od(this.Ie)):this.appCheck?this.appCheck.getToken().then(e=>e?(ni(typeof e.token=="string",3470,{tokenResult:e}),new Od(e.token)):null):Promise.resolve(null)}invalidateToken(){}start(e,t){}shutdown(){}};var C0=class{constructor(e,t,i,r,s,o,a,c,l,u,h,d,g){this.databaseId=e,this.appId=t,this.persistenceKey=i,this.host=r,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=c,this.useFetchStreams=l,this.isUsingEmulator=u,this.apiKey=h,this._customHeaders=d,this.grpcFlowControlWindow=g}},P0="(default)",Fd=class n{constructor(e,t){this.projectId=e,this.database=t||P0}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===P0}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};function Hb(n,e){if(!Object.prototype.hasOwnProperty.apply(n.options,["projectId"]))throw new Ne(be.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Fd(n.options.projectId,e)}function lP(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let i=0;i<n;i++)t[i]=Math.floor(256*Math.random());return t}var N0=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),i="";for(;i.length<20;){let r=lP(40);for(let s=0;s<r.length;++s)i.length<20&&r[s]<t&&(i+=e.charAt(r[s]%62))}return i}};function Jt(n,e){return n<e?-1:n>e?1:0}function el(n,e){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++){let r=n.charAt(i),s=e.charAt(i);if(r!==s)return E0(r)===E0(s)?Jt(r,s):E0(r)?1:-1}return Jt(n.length,e.length)}var uP=55296,hP=57343;function E0(n){let e=n.charCodeAt(0);return e>=uP&&e<=hP}function Gb(n,e,t){return n.length===e.length&&n.every((i,r)=>t(i,e[r]))}var yb="__name__",kd=class n{constructor(e,t,i){t===void 0?t=0:t>e.length&&Yt(637,{offset:t,range:e.length}),i===void 0?i=e.length-t:i>e.length-t&&Yt(1746,{length:i,range:e.length-t}),this.segments=e,this.offset=t,this.len=i}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(i=>{t.push(i)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,i=this.limit();t<i;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let i=Math.min(e.length,t.length);for(let r=0;r<i;r++){let s=n.compareSegments(e.get(r),t.get(r));if(s!==0)return s}return Jt(e.length,t.length)}static compareSegments(e,t){let i=n.isNumericId(e),r=n.isNumericId(t);return i&&!r?-1:!i&&r?1:i&&r?n.extractNumericId(e).compare(n.extractNumericId(t)):el(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return S0.fromString(e.substring(4,e.length-2))}},cn=class n extends kd{construct(e,t,i){return new n(e,t,i)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let i of e){if(i.indexOf("//")>=0)throw new Ne(be.INVALID_ARGUMENT,`Invalid segment (${i}). Paths must not contain // in them.`);t.push(...i.split("/").filter(r=>r.length>0))}return new n(t)}static emptyPath(){return new n([])}},dP=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Jr=class $o extends kd{construct(e,t,i){return new $o(e,t,i)}static isValidIdentifier(e){return dP.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),$o.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===yb}static keyField(){return new $o([yb])}static fromServerFormat(e){let t=[],i="",r=0,s=()=>{if(i.length===0)throw new Ne(be.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(i),i=""},o=!1;for(;r<e.length;){let a=e[r];if(a==="\\"){if(r+1===e.length)throw new Ne(be.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let c=e[r+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new Ne(be.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);i+=c,r+=2}else a==="`"?(o=!o,r++):a!=="."||o?(i+=a,r++):(s(),r++)}if(s(),o)throw new Ne(be.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new $o(t)}static emptyPath(){return new $o([])}};var Rn=class n{constructor(e){this.path=e}static fromPath(e){return new n(cn.fromString(e))}static fromName(e){return new n(cn.fromString(e).popFirst(5))}static empty(){return new n(cn.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&cn.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return cn.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new cn(e.slice()))}};function Wb(n,e,t){if(!t)throw new Ne(be.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function xb(n){if(!Rn.isDocumentKey(n))throw new Ne(be.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function vb(n){if(Rn.isDocumentKey(n))throw new Ne(be.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function qb(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function pf(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(i){return i.constructor?i.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":Yt(12329,{type:typeof n})}function ha(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new Ne(be.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=pf(n);throw new Ne(be.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function fP(n,e){if(e<=0)throw new Ne(be.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}function Xb(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var Ad=null;function pP(){return Ad===null?Ad=(function(){return 268435456+Math.round(2147483648*Math.random())})():Ad++,"0x"+Ad.toString(16)}function $b(n){return n==null}function Bd(n){return n===0&&1/n==-1/0}var M0="RestConnection",mP={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},D0=class{get Ae(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.Re=t+"://"+e.host,this.Pe=`projects/${i}/databases/${r}`,this.ye=this.databaseId.database===P0?`project_id=${i}`:`project_id=${i}&database_id=${r}`}be(e,t,i,r,s){let o=pP(),a=this.we(e,t.toUriEncodedString());Qc(M0,`Sending RPC '${e}' ${o}:`,a,i);let c={"google-cloud-resource-prefix":this.Pe,"x-goog-request-params":this.ye};this.ge(c,r,s);let{host:l}=new URL(a),u=Vo(l);return this.Fe(e,a,c,i,u).then(h=>(Qc(M0,`Received RPC '${e}' ${o}: `,h),h),h=>{throw Vb(M0,`RPC '${e}' ${o} failed with error: `,h,"url: ",a,"request:",i),h})}ve(e,t,i,r,s,o){return this.be(e,t,i,r,s)}ge(e,t,i){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ua})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((r,s)=>e[s]=r),i&&i.headers.forEach((r,s)=>e[s]=r),this.databaseInfo._customHeaders)for(let r of Object.keys(this.databaseInfo._customHeaders))e[r]=this.databaseInfo._customHeaders[r]}we(e,t){let i=mP[e],r=`${this.Re}/v1/${t}:${i}`;return this.databaseInfo.apiKey&&(r=`${r}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),r}terminate(){}};var bb,gt,pn,jo,L0,Rd,Cd,jc;function Sb(n){if(n===void 0)return ff("RPC_ERROR","HTTP error has no status"),be.UNKNOWN;switch(n){case 200:return be.OK;case 400:return be.FAILED_PRECONDITION;case 401:return be.UNAUTHENTICATED;case 403:return be.PERMISSION_DENIED;case 404:return be.NOT_FOUND;case 409:return be.ABORTED;case 416:return be.OUT_OF_RANGE;case 429:return be.RESOURCE_EXHAUSTED;case 499:return be.CANCELLED;case 500:return be.UNKNOWN;case 501:return be.UNIMPLEMENTED;case 503:return be.UNAVAILABLE;case 504:return be.DEADLINE_EXCEEDED;default:return n>=200&&n<300?be.OK:n>=400&&n<500?be.FAILED_PRECONDITION:n>=500&&n<600?be.INTERNAL:be.UNKNOWN}}(gt=bb||(bb={}))[gt.OK=0]="OK",gt[gt.CANCELLED=1]="CANCELLED",gt[gt.UNKNOWN=2]="UNKNOWN",gt[gt.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",gt[gt.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",gt[gt.NOT_FOUND=5]="NOT_FOUND",gt[gt.ALREADY_EXISTS=6]="ALREADY_EXISTS",gt[gt.PERMISSION_DENIED=7]="PERMISSION_DENIED",gt[gt.UNAUTHENTICATED=16]="UNAUTHENTICATED",gt[gt.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",gt[gt.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",gt[gt.ABORTED=10]="ABORTED",gt[gt.OUT_OF_RANGE=11]="OUT_OF_RANGE",gt[gt.UNIMPLEMENTED=12]="UNIMPLEMENTED",gt[gt.INTERNAL=13]="INTERNAL",gt[gt.UNAVAILABLE=14]="UNAVAILABLE",gt[gt.DATA_LOSS=15]="DATA_LOSS";var O0=class extends D0{xe(e,t){throw new Error("Not supported by FetchConnection")}async Fe(e,t,i,r,s){let o=JSON.stringify(r),a;try{let c={method:"POST",headers:i,body:o};s&&(c.credentials="include"),a=await fetch(t,c)}catch(c){let l=c,u=l?.message,h=l?.cause?String(l.cause):void 0,d=(u&&h?`${u} (${h})`:u??h)??l?.statusText??String(c);throw new Ne(Sb(l?.status),`Request failed with error: ${d}`)}if(!a.ok){let c=await a.json();Array.isArray(c)&&(c=c[0]);let l=c?.error?.message;throw new Ne(Sb(a.status),`Request failed with error: ${l??a.statusText}`)}return a.json()}};var U0=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Di=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(r){try{return atob(r)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new U0("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(r){let s="";for(let o=0;o<r.length;++o)s+=String.fromCharCode(r[o]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let i=new Uint8Array(t.length);for(let r=0;r<t.length;r++)i[r]=t.charCodeAt(r);return i})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Jt(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};function tl(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function mf(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}Di.EMPTY_BYTE_STRING=new Di("");var Zt=class n{constructor(){this.exponent=0,this.De=0n,this.Ne=0n,this.Se=new Array(4).fill(0n),this.Ce=new Array(6).fill(0n),this.Be=new Array(6).fill(0n),this.Qe=new Array(6).fill(0n),this.Oe=new Array(12).fill(0n)}static Me(e,t){let i=new n;return i.parse(e,t),i}parse(e,t){t+=e.length-1,this.exponent=0,this.De=0n,this.Ne=0n;let i=this.Qe,r=this.qe(e,i);if(r==0&&this.isEmpty(i)||(t+=r)<n.Le)return;if(t>n.Ue)return void(this.exponent=Number(n.$e));let s=this.ke(t,i);this.je(t,s,i)}qe(e,t){for(let s=0;s<6;s++)t[s]=0n;let i=0;for(;i<e.length&&e[i]==0;)i+=1;if(i==e.length)return 0;let r=-i;if(e.length-i>n.Ke){let s=e[n.Ke]>=5,o=new Array(n.Ke).fill(0);for(let a=0;a<n.Ke;a++)o[a]=e[a+i];s&&(r+=this.ze(o)),e=o,i=0}for(let s=e.length-1;s>=i;s--)t[0]|=BigInt(e[s])<<32n,this.We(t);return r}We(e){let t=e.length;for(let i=0;i<t;i++){let r=e[i]%10n;e[i]=e[i]/10n,i+1<t&&(e[i+1]+=r<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}ze(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}ke(e,t){let i=t[0]<<31n|t[1]>>1n,r=Number(i)/n.Ge;return Math.floor(Number(e)*n.Je+this.log2(r))}log2(e){return n.He*Math.log(e)}je(e,t,i){let r=this.Se;this.Ye(-t,r);let s=this.Oe;this.Xe(i,r,s),this.Ze(s),BigInt(r[0])!=BigInt(-e)&&this.Ze(s),t+=this.et(s),(t+=n.tt)<=0||(t+=this.rt(s),BigInt(t)>=n.$e?this.exponent=Number(n.$e):(this.exponent=Number(t),this.De=(s[0]<<32n)+s[1]&0xffffffffffffffffn,this.Ne=(s[2]<<32n)+s[3]&0xffffffffffffffffn))}Ye(e,t){if(e==0)return void this.nt(n.it[0],t);let i=n.it;e<0&&(e=-e,i=n.st);let r=n.ot,s=32,o=!0;for(;e>0;)e>=r&&(o?(this.nt(i[s],t),o=!1):this.ut(t,i[s],t),e-=r),s-=1,r*=.5}nt(e,t){for(let i=0;i<t.length;i++)t[i]=e[i]}ut(e,t,i){this._t(e,t,this.Oe);let r=this.ct(this.Oe);this.lt(this.Oe,i),i[0]=e[0]+t[0]+BigInt(r)}_t(e,t,i){for(let r=0;r<i.length;r++)i[r]=0n;this.ft(e,this.Ce),this.ft(t,this.Be);for(let r=5;r>=0;r--)for(let s=5;s>=0;s--){let o=this.Ce[r]*this.Be[s];i[s+r+1]=i[s+r+1]+(o&n.ht)&0xffffffffffffffffn,i[s+r]=i[s+r]+(o>>32n)&0xffffffffffffffffn}for(let r=11;r>=1;r--)i[r-1]=i[r-1]+(i[r]>>32n)&0xffffffffffffffffn,i[r]&=n.ht}ct(e){let t=0;for(;this.dt(e);)this.Ze(e),t-=1;return t}dt(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}Xe(e,t,i){for(let o=0;o<i.length;o++)i[o]=0n;let r=this.Be;this.ft(t,r);let s=e.length;for(let o=s-1;o>=0;o--)for(let a=s-1;a>=0;a--){let c=e[o]*r[a];i[a+o+1]=i[a+o+1]+(c&n.ht)&0xffffffffffffffffn,i[a+o]=i[a+o]+(c>>32n)&0xffffffffffffffffn}for(let o=11;o>=1;o--)i[o-1]=i[o-1]+(i[o]>>32n)&0xffffffffffffffffn,i[o]&=n.ht}Ze(e){let t=e.length-1;e[0]&=n.ht,e[t]*=10n;for(let i=t-1;i>=0;i--)e[i]=10n*e[i]+(e[i+1]>>32n)&0xffffffffffffffffn,e[i+1]&=n.ht}et(e){let t=31-n.Et(e[0]);return t!=0&&this.Vt(e,t),t}rt(e){return this.Tt(e,5,100n),this.Tt(e,4,0x80000000n),(e[0]&n.It<<1n)!=0n?(this.Vt(e,1),1):0}lt(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ft(e,t){t[0]=e[1]>>32n,t[1]=e[1]&n.ht,t[2]=e[2]>>32n,t[3]=e[2]&n.ht,t[4]=e[3]>>32n,t[5]=e[3]&n.ht}Vt(e,t){let i=e.length-1,r=BigInt(32-Math.abs(t));if(t>0){let s=BigInt(t);for(let o=i+1-1;o>=1;o--)e[o]=e[o]>>s|e[o-1]<<r&n.ht;e[0]=e[0]>>s}else if(t<0){let s=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<s|e[1]>>r);for(let o=1;o<i;o++)e[o]=0xffffffffffffffffn&(e[o]<<s&n.ht|e[o+1]>>r);e[i]=e[i]<<s&n.ht}}Tt(e,t,i){let r=t;e[r]=e[r]+i&0xffffffffffffffffn;for(let s=r+1-1;s>=1&&(e[s]&n.It)!=0n;s--)e[s]&=n.ht,e[s-1]+=1n}static Et(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};Zt.Ke=59,Zt.Ue=646456993,Zt.Le=-646457032,Zt.Ge=0xccccccccccccd00,Zt.At=0x8000000000000000n,Zt.ot=2147483648,Zt.ht=0x00000000ffffffffn,Zt.It=0xffffffff00000000n,Zt.Je=Math.log(10)/Math.log(2),Zt.He=1/Math.log(2),Zt.tt=2147483647,Zt.$e=0xffffffffn,Zt.it=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],Zt.st=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var Ct=class n{constructor(e,t,i,r){this.negative=e,this.Rt=t,this.De=i,this.Ne=r}exponent(){return this.Rt-Zt.tt}Pt(){return this.Rt===0&&this.De===0n&&this.Ne===0n}yt(){return this.Rt===fn(n,pn,"f",jo)&&this.De===0n&&this.Ne===0n}isNaN(){return this.Rt===fn(n,pn,"f",jo)&&!(this.De===0n&&this.Ne===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,i;if(this.negative){if(!e.negative)return-1;t=1,i=-1}else{if(e.negative)return 1;t=-1,i=1}return this.Rt<e.Rt?t:this.Rt>e.Rt?i:this.De<e.De?t:this.De>e.De?i:this.Ne<e.Ne?t:this.Ne>e.Ne?i:0}debug(){return(this.negative?"+":"-")+fn(n,pn,"m",L0).call(n,this.De)+fn(n,pn,"m",L0).call(n,this.Ne)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return n.NaN;if(!isFinite(e))return e<0?n.bt:n.wt;if(e===0)return Math.sign(1/e)>0?n.gt:n.Ft;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let i=t.getBigUint64(0),r=BigInt.asUintN(64,i<<12n),s=2047&Number(i>>52n);if(s===0){let o=Zt.Et(r);r=o<63?r<<BigInt(o+1):0n,s=-o}return new n(e<0,fn(n,pn,"m",jc).call(n,s-1023),r,0n)}static fromString(e){if(e==="NaN")return n.NaN;if(e==="-Infinity")return n.bt;if(e==="Infinity"||e==="+Infinity")return n.wt;let t=new Array(e.length).fill(0),i=0,r=0,s=0,o=!1;for(e[i]==="-"?(o=!0,i++):e[i]==="+"&&i++;fn(n,pn,"m",Rd).call(n,e,i);)t[r++]=fn(n,pn,"m",Cd).call(n,e,i++);if(e[i]==="."){let c=++i;for(;fn(n,pn,"m",Rd).call(n,e,i);)t[r++]=fn(n,pn,"m",Cd).call(n,e,i++);s=c-i}if(e[i]==="e"||e[i]==="E"){let c=0;i++;let l=1;e[i]==="-"?(l=-1,i++):e[i]==="+"&&i++;let u=i;for(;fn(n,pn,"m",Rd).call(n,e,i);)if(c=10*c+fn(n,pn,"m",Cd).call(n,e,i++),i-u>9)throw new Error("Exponent too large "+e);if(i===u)throw new Error("Invalid number "+e);s+=c*l}if(r===0||i!==e.length)throw new Error("Invalid number "+e);let a=Zt.Me(t.slice(0,r),s);return new n(o,a.exponent,a.De,a.Ne)}};pn=Ct,L0=function(e){return e.toString(16).padStart(16,"0")},Rd=function(e,t){let i=e.codePointAt(t);return i!==void 0&&i>=48&&i<=57},Cd=function(e,t){return e.codePointAt(t)-48},jc=function(e){return e+Zt.tt},jo={value:Number(Zt.$e)},Ct.gt=new Ct(!1,0,0n,0n),Ct.Ft=new Ct(!0,0,0n,0n),Ct.NaN=new Ct(!1,fn(Ct,pn,"f",jo),1n<<63n,0n),Ct.bt=new Ct(!0,fn(Ct,pn,"f",jo),0n,0n),Ct.wt=new Ct(!1,fn(Ct,pn,"f",jo),0n,0n),new Ct(!0,fn(Ct,pn,"m",jc).call(Ct,63),0n,0n),new Ct(!1,fn(Ct,pn,"m",jc).call(Ct,0),0n,0n),new Ct(!0,fn(Ct,pn,"m",jc).call(Ct,0),0n,0n);var gP=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Ls(n){if(ni(!!n,39018),typeof n=="string"){let e=0,t=gP.exec(n);if(ni(!!t,46558,{timestamp:n}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}let i=new Date(n);return{seconds:Math.floor(i.getTime()/1e3),nanos:e}}return{seconds:vn(n.seconds),nanos:vn(n.nanos)}}function vn(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Vd(n){return typeof n=="string"?Di.fromBase64String(n):Di.fromUint8Array(n)}function ii(n,e){let t={typeString:n};return e&&(t.value=e),t}function _l(n,e){if(!qb(n))throw new Ne(be.INVALID_ARGUMENT,"JSON must be an object");let t;for(let i in e)if(e[i]){let r=e[i].typeString,s="value"in e[i]?{value:e[i].value}:void 0,o=e[i].optional;if(!(i in n)){if(o)continue;t=`JSON missing required field: '${i}'`;break}let a=n[i];if(r&&typeof a!==r){t=`JSON field '${i}' must be a ${r}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${i}' field to equal '${s.value}'`;break}}if(t)throw new Ne(be.INVALID_ARGUMENT,t);return!0}var Eb=-62135596800,Mb=1e6,bn=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),i=Math.floor((e-1e3*t)*Mb);return new n(t,i)}static fromInstant(e){if(!e||typeof e.vt!="bigint")throw new Ne(be.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return n._fromEpochNanoseconds(e.vt)}static _fromEpochNanoseconds(e){let t,i;if(e>=0n)t=Number(e/1000000000n),i=Number(e%1000000000n);else{let r=e%1000000000n;r===0n?(t=Number(e/1000000000n),i=0):(t=Number(e/1000000000n-1n),i=Number(r+1000000000n))}return new n(t,i)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new Ne(be.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new Ne(be.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Eb)throw new Ne(be.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Ne(be.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Mb}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new Ne(be.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?Jt(this.nanoseconds,e.nanoseconds):Jt(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(_l(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Eb;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};bn._jsonSchemaVersion="firestore/timestamp/1.0",bn._jsonSchema={type:ii("string",bn._jsonSchemaVersion),seconds:ii("number"),nanoseconds:ii("number")};function _P(n){return(n?.mapValue?.fields||{}).__type__?.stringValue==="server_timestamp"}function Yb(n){let e=n.mapValue.fields.__previous_value__;return _P(e)?Yb(e):e}function nl(n){let e=Ls(n.mapValue.fields.__local_write_time__.timestampValue);return new bn(e.seconds,e.nanos)}var jb="__type__",Kb="__vector__",zd="value",yP="server_timestamp",Jb="__min__",hg="__max__",Kr="__regex__",Hd="pattern",Gd="options",il="__oid__",yl="__int__",Zo="__decimal128__",Ds="__request_timestamp__",Wd="seconds",qd="increment",gf="__binary__",Id={},Dt,fi;(fi=Dt||(Dt={})).xt="regexValue",fi.Dt="bsonObjectIdValue",fi.Nt="int32Value",fi.St="decimal128Value",fi.Ct="bsonTimestampValue",fi.Bt="bsonBinaryValue",fi.Qt="minKeyValue",fi.Ot="maxKeyValue",fi.Mt="maxValue",fi.qt="vectorValue",fi.Lt="serverTimestampValue",fi.Ut="regularMapValue";var wb={[Kb]:Dt.qt,[hg]:Dt.Mt,[yP]:Dt.Lt},Zb={[Kr]:Dt.xt,[il]:Dt.Dt,[yl]:Dt.Nt,[Zo]:Dt.St,[Ds]:Dt.Ct,[gf]:Dt.Bt,[Jb]:Dt.Qt,[hg]:Dt.Ot};function Os(n){if("nullValue"in n)return 0;if("booleanValue"in n)return 2;if("integerValue"in n||"doubleValue"in n)return 3;if("timestampValue"in n)return 4;if("stringValue"in n)return 7;if("bytesValue"in n)return 8;if("referenceValue"in n)return 9;if("geoPointValue"in n)return 11;if("arrayValue"in n)return 13;if(!("mapValue"in n))return Yt(28295,{value:n});switch((function(i){if(!i.mapValue?.fields)return Dt.Ut;let r=i.mapValue.fields,s=r[jb]?.stringValue;if(s&&wb[s])return wb[s];if(tl(r)===1){let o=Object.keys(r);return Zb[o[0]]??Dt.Ut}return Dt.Ut})(n)){case Dt.Lt:return 6;case Dt.Mt:return 9007199254740991;case Dt.qt:return 14;case Dt.xt:return 12;case Dt.Dt:return 10;case Dt.Nt:case Dt.St:return 3;case Dt.Ct:return 5;case Dt.Bt:return 8;case Dt.Qt:return 1;case Dt.Ot:return 16;default:return 15}}function Xd(n,e,t){if(n===e)return!0;let i=Os(n);if(i!==Os(e))return!1;switch(i){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return n.booleanValue===e.booleanValue;case 6:return nl(n).isEqual(nl(e));case 4:return(function(s,o){if(typeof s.timestampValue=="string"&&typeof o.timestampValue=="string"&&s.timestampValue.length===o.timestampValue.length)return s.timestampValue===o.timestampValue;let a=Ls(s.timestampValue),c=Ls(o.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 7:return n.stringValue===e.stringValue;case 8:return(function(s,o){return nS(s,o)===0})(n,e);case 9:return n.referenceValue===e.referenceValue;case 11:return(function(s,o){return vn(s.geoPointValue.latitude)===vn(o.geoPointValue.latitude)&&vn(s.geoPointValue.longitude)===vn(o.geoPointValue.longitude)})(n,e);case 3:return(function(s,o,a){if(Us(s)&&Us(o))return eS(s,o)===0;if("integerValue"in s&&"integerValue"in o||Yd(s)&&Yd(o))return sl(s)===sl(o);let c,l;return!("doubleValue"in s)||!("doubleValue"in o)?!1:(c=vn(s.doubleValue),l=vn(o.doubleValue),c===l?Bd(c)===Bd(l):!!(a===void 0||a.kt)&&isNaN(c)&&isNaN(l))})(n,e,t);case 13:return Gb(n.arrayValue.values||[],e.arrayValue.values||[],(r,s)=>Xd(r,s,t));case 14:case 15:return(function(s,o,a){let c=s.mapValue.fields||{},l=o.mapValue.fields||{};if(tl(c)!==tl(l))return!1;for(let u in c)if(c.hasOwnProperty(u)&&(l[u]===void 0||!Xd(c[u],l[u],a)))return!1;return!0})(n,e,t);case 5:return tS(n,e)===0;case 12:return iS(n,e)===0;case 10:return rS(n,e)===0;default:return Yt(52216,{left:n})}}function rl(n,e){return(n.values||[]).find(t=>Xd(t,e))!==void 0}function $d(n,e){if(n===e)return 0;let t=Os(n),i=Os(e);if(t!==i)return Jt(t,i);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return Jt(n.booleanValue,e.booleanValue);case 3:return F0(n,e);case 4:return Ab(n.timestampValue,e.timestampValue);case 6:return Ab(nl(n),nl(e));case 7:return el(n.stringValue,e.stringValue);case 8:return nS(n,e);case 9:return(function(s,o){let a=s.split("/"),c=o.split("/");for(let l=0;l<a.length&&l<c.length;l++){let u=Jt(a[l],c[l]);if(u!==0)return u}return Jt(a.length,c.length)})(n.referenceValue,e.referenceValue);case 11:return(function(s,o){let a=Jt(vn(s.latitude),vn(o.latitude));return a!==0?a:Jt(vn(s.longitude),vn(o.longitude))})(n.geoPointValue,e.geoPointValue);case 13:return Ib(n.arrayValue,e.arrayValue);case 14:return(function(s,o){let a=s.fields||{},c=o.fields||{},l=a[zd]?.arrayValue,u=c[zd]?.arrayValue,h=Jt(l?.values?.length||0,u?.values?.length||0);return h!==0?h:Ib(l,u)})(n.mapValue,e.mapValue);case 15:return(function(s,o){if(s===Id&&o===Id)return 0;if(s===Id)return 1;if(o===Id)return-1;let a=s.fields||{},c=Object.keys(a),l=o.fields||{},u=Object.keys(l);c.sort(),u.sort();for(let h=0;h<c.length&&h<u.length;++h){let d=el(c[h],u[h]);if(d!==0)return d;let g=$d(a[c[h]],l[u[h]]);if(g!==0)return g}return Jt(c.length,u.length)})(n.mapValue,e.mapValue);case 5:return tS(n,e);case 12:return iS(n,e);case 10:return rS(n,e);default:throw Yt(23264,{jt:t})}}function sl(n){let e;return e=Yd(n)?n.mapValue.fields[yl].integerValue:n.integerValue||n.doubleValue,vn(e)}function Qb(n){return n.mapValue.fields[Zo].stringValue}function F0(n,e){if(Us(n)||Us(e))return eS(n,e);let t=sl(n),i=sl(e);return isNaN(t)?isNaN(i)?0:-1:isNaN(i)?1:Jt(t,i)}function eS(n,e){let t=Tb(n),i=Tb(e);return t.Pt()&&i.Pt()?0:t.isNaN()?i.isNaN()?0:-1:i.isNaN()?1:t.compareTo(i)}function Tb(n){return Us(n)?Ct.fromString(Qb(n)):Ct.fromNumber(sl(n))}function Ab(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Jt(n,e);let t=Ls(n),i=Ls(e),r=Jt(t.seconds,i.seconds);return r!==0?r:Jt(t.nanos,i.nanos)}function Ib(n,e){let t=n.values||[],i=e.values||[];for(let r=0;r<t.length&&r<i.length;++r){let s=$d(t[r],i[r]);if(s!==void 0&&s!==0)return s}return Jt(t.length,i.length)}function tS(n,e){let t=n.mapValue.fields?.[Ds].mapValue?.fields?.[Wd],i=e.mapValue.fields?.[Ds].mapValue?.fields?.[Wd],r=n.mapValue.fields?.[Ds].mapValue?.fields?.[qd],s=e.mapValue.fields?.[Ds].mapValue?.fields?.[qd],o=F0(t,i);return o!==0?o:F0(r,s)}function Rb(n){if("bytesValue"in n)return{subtype:0,bytes:Vd(n.bytesValue)};let e=n.mapValue?.fields,t=e?.[gf],i=t?.bytesValue;if(!i)throw new Error("Received incorrect value for BsonBinaryData");let r=Vd(i).toUint8Array();if(r.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let s=r[0],o=r.slice(1);return{subtype:s,bytes:Di.fromUint8Array(o)}}function nS(n,e){let t=Rb(n),i=Rb(e);return t.subtype!==i.subtype?t.subtype<i.subtype?-1:1:t.bytes.compareTo(i.bytes)}function iS(n,e){let t=n.mapValue.fields,i=t?.[Kr]?.mapValue?.fields?.[Hd]?.stringValue??"",r=t?.[Kr]?.mapValue?.fields?.[Gd]?.stringValue??"",s=e.mapValue.fields,o=s?.[Kr]?.mapValue?.fields?.[Hd]?.stringValue??"",a=s?.[Kr]?.mapValue?.fields?.[Gd]?.stringValue??"",c=el(i,o);return c!==0?c:Jt(r,a)}function rS(n,e){return el(n.mapValue.fields?.[il]?.stringValue??"",e.mapValue.fields?.[il]?.stringValue??"")}function Cb(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Us(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return tl(e)===1&&e[Zo]&&!!e[Zo].stringValue}function Yd(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return tl(e)===1&&e[yl]?.integerValue!==void 0}function sS(n){return!!n&&"arrayValue"in n}function Pb(n){return!!n&&"nullValue"in n}function Nb(n){return!(!(function(t){return!!t&&"doubleValue"in t})(n)||!isNaN(Number(n.doubleValue)))||!(!Us(n)||Qb(n)!=="NaN")}function w0(n){return!!n&&"mapValue"in n}function Kc(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return mf(n.mapValue.fields,(t,i)=>e.mapValue.fields[t]=Kc(i)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Kc(n.arrayValue.values[t]);return e}return{...n}}new Set(Object.values(Zb));var jd=class{constructor(e,t){this.position=e,this.inclusive=t}};var Kd=class{},Li=class n extends Kd{constructor(e,t,i){super(),this.field=e,this.op=t,this.value=i}static create(e,t,i){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,i):new k0(e,t,i):t==="array-contains"?new z0(e,i):t==="in"?new H0(e,i):t==="not-in"?new G0(e,i):t==="array-contains-any"?new W0(e,i):new n(e,t,i)}static createKeyFieldInFilter(e,t,i){return t==="in"?new B0(e,i):new V0(e,i)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison($d(t,this.value)):t!==null&&Os(this.value)===Os(t)&&this.matchesComparison($d(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Yt(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},ol=class n extends Kd{constructor(e,t){super(),this.filters=e,this.op=t,this.Kt=null}static create(e,t){return new n(e,t)}matches(e){return(function(i){return i.op==="and"})(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Kt!==null||(this.Kt=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Kt}getFilters(){return Object.assign([],this.filters)}};var k0=class extends Li{constructor(e,t,i){super(e,t,i),this.key=Rn.fromName(i.referenceValue)}matches(e){let t=Rn.comparator(e.key,this.key);return this.matchesComparison(t)}},B0=class extends Li{constructor(e,t){super(e,"in",t),this.keys=oS("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},V0=class extends Li{constructor(e,t){super(e,"not-in",t),this.keys=oS("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function oS(n,e){return(e.arrayValue?.values||[]).map(t=>Rn.fromName(t.referenceValue))}var z0=class extends Li{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return sS(t)&&rl(t.arrayValue,this.value)}},H0=class extends Li{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&rl(this.value.arrayValue,t)}},G0=class extends Li{constructor(e,t){super(e,"not-in",t)}matches(e){if(rl(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!rl(this.value.arrayValue,t)}},W0=class extends Li{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!sS(t)||!t.arrayValue.values)&&t.arrayValue.values.some(i=>rl(this.value.arrayValue,i))}};var Qo=class{constructor(e,t="asc"){this.field=e,this.dir=t}};var An=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new bn(0,0))}static max(){return new n(new bn(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var q0=class n{constructor(e,t){this.comparator=e,this.root=t||Yi.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Yi.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Yi.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let i=this.comparator(e,t.key);if(i===0)return t.value;i<0?t=t.left:i>0&&(t=t.right)}return null}indexOf(e){let t=0,i=this.root;for(;!i.isEmpty();){let r=this.comparator(e,i.key);if(r===0)return t+i.left.size;r<0?i=i.left:(t+=i.left.size+1,i=i.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,i)=>(e(t,i),!1))}toString(){let e=[];return this.inorderTraversal((t,i)=>(e.push(`${t}:${i}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ko(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ko(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ko(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ko(this.root,e,this.comparator,!0)}},Ko=class{constructor(e,t,i,r){this.isReverse=r,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?i(e.key,t):1,t&&r&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Yi=class n{constructor(e,t,i,r,s){this.key=e,this.value=t,this.color=i??n.RED,this.left=r??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,i,r,s){return new n(e??this.key,t??this.value,i??this.color,r??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,i){let r=this,s=i(e,r.key);return r=s<0?r.copy(null,null,null,r.left.insert(e,t,i),null):s===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,i)),r.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let i,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return n.EMPTY;i=r.right.min(),r=r.copy(i.key,i.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Yt(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Yt(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw Yt(27949);return e+(this.isRed()?0:1)}};Yi.EMPTY=null,Yi.RED=!0,Yi.BLACK=!1;Yi.EMPTY=new class{constructor(){this.size=0}get key(){throw Yt(57766)}get value(){throw Yt(16141)}get color(){throw Yt(16727)}get left(){throw Yt(29726)}get right(){throw Yt(36894)}copy(e,t,i,r,s){return this}insert(e,t,i){return new Yi(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var Jd=class n{constructor(e){this.comparator=e,this.data=new q0(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,i)=>(e(t),!1))}forEachInRange(e,t){let i=this.data.getIteratorFrom(e[0]);for(;i.hasNext();){let r=i.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let i;for(i=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();i.hasNext();)if(!e(i.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Zd(this.data.getIterator())}getIteratorFrom(e){return new Zd(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(i=>{t=t.add(i)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),i=e.data.getIterator();for(;t.hasNext();){let r=t.getNext().key,s=i.getNext().key;if(this.comparator(r,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},Zd=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var Qd=class n{constructor(e){this.fields=e,e.sort(Jr.comparator)}static empty(){return new n([])}unionWith(e){let t=new Jd(Jr.comparator);for(let i of this.fields)t=t.add(i);for(let i of e)t=t.add(i);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Gb(this.fields,e.fields,(t,i)=>t.isEqual(i))}};var Ni=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let i=0;i<e.length-1;++i)if(t=(t.mapValue.fields||{})[e.get(i)],!w0(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Kc(t)}setAll(e){let t=Jr.emptyPath(),i={},r=[];e.forEach((o,a)=>{if(!t.isImmediateParentOf(a)){let c=this.getFieldsMap(t);this.applyChanges(c,i,r),i={},r=[],t=a.popLast()}o?i[a.lastSegment()]=Kc(o):r.push(a.lastSegment())});let s=this.getFieldsMap(t);this.applyChanges(s,i,r)}delete(e){let t=this.field(e.popLast());w0(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Xd(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let i=0;i<e.length;++i){let r=t.mapValue.fields[e.get(i)];w0(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(i)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,i){mf(t,(r,s)=>e[r]=s);for(let r of i)delete e[r]}clone(){return new n(Kc(this.value))}};var al=class n{constructor(e,t,i,r,s,o,a){this.key=e,this.documentType=t,this.version=i,this.readTime=r,this.createTime=s,this.data=o,this.documentState=a}static newInvalidDocument(e){return new n(e,0,An.min(),An.min(),An.min(),Ni.empty(),0)}static newFoundDocument(e,t,i,r){return new n(e,1,t,An.min(),i,r,0)}static newNoDocument(e,t){return new n(e,2,t,An.min(),An.min(),Ni.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,An.min(),An.min(),Ni.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(An.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ni.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ni.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=An.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var X0=class{constructor(e,t=null,i=[],r=[],s=null,o=null,a=null){this.path=e,this.collectionGroup=t,this.orderBy=i,this.filters=r,this.limit=s,this.startAt=o,this.endAt=a,this.zt=null}};function Db(n,e=null,t=[],i=[],r=null,s=null,o=null){return new X0(n,e,t,i,r,s,o)}var ea=class{constructor(e,t=null,i=[],r=[],s=null,o="F",a=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=i,this.filters=r,this.limit=s,this.limitType=o,this.startAt=a,this.endAt=c,this.Wt=null,this.Gt=null,this.Jt=null,this.startAt,this.endAt}};function xP(n){return n.collectionGroup!==null}function vP(n){let e=gl(n);if(e.Wt===null){e.Wt=[];let t=new Set;for(let s of e.explicitOrderBy)e.Wt.push(s),t.add(s.field.canonicalString());let i=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let a=new Jd(Jr.comparator);return o.filters.forEach(c=>{c.getFlattenedFilters().forEach(l=>{l.isInequality()&&(a=a.add(l.field))})}),a})(e).forEach(s=>{t.has(s.canonicalString())||s.isKeyField()||e.Wt.push(new Qo(s,i))}),t.has(Jr.keyField().canonicalString())||e.Wt.push(new Qo(Jr.keyField(),i))}return e.Wt}function bP(n){let e=gl(n);return e.Gt||(e.Gt=SP(e,vP(n))),e.Gt}function SP(n,e){if(n.limitType==="F")return Db(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(r=>{let s=r.dir==="desc"?"asc":"desc";return new Qo(r.field,s)});let t=n.endAt?new jd(n.endAt.position,n.endAt.inclusive):null,i=n.startAt?new jd(n.startAt.position,n.startAt.inclusive):null;return Db(n.path,n.collectionGroup,e,n.filters,n.limit,t,i)}}function $0(n,e){let t=n.filters.concat([e]);return new ea(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function aS(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Bd(e)?"-0":e}}function Pd(n){return{integerValue:""+n}}function EP(n,e,t){return(function(r){return typeof r=="number"&&Number.isInteger(r)&&!Bd(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER})(e)?Pd(e):aS(n,e)}var ta=class{constructor(){this._=void 0}},ef=class extends ta{},Y0=class extends ta{constructor(e){super(),this.elements=e}},j0=class extends ta{constructor(e){super(),this.elements=e}},cl=class extends ta{constructor(e,t){super(),this.serializer=e,this.Ht=t}},K0=class extends cl{},J0=class extends cl{},Z0=class extends cl{};var Q0=class{constructor(e,t){this.field=e,this.transform=t}},ll=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}},na=class{},tf=class extends na{constructor(e,t,i,r=[]){super(),this.key=e,this.value=t,this.precondition=i,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}},nf=class extends na{constructor(e,t,i,r,s=[]){super(),this.key=e,this.data=t,this.fieldMask=i,this.precondition=r,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}},ul=class extends na{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},rf=class extends na{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var MP={asc:"ASCENDING",desc:"DESCENDING"},wP={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},TP={and:"AND",or:"OR"},eg=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Nd(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Lb(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function AP(n,e){return Nd(n,e.toTimestamp())}function Jc(n){return ni(!!n,49232),An.fromTimestamp((function(t){let i=Ls(t);return new bn(i.seconds,i.nanos)})(n))}function dg(n,e){return tg(n,e).canonicalString()}function tg(n,e){let t=(function(r){return new cn(["projects",r.projectId,"databases",r.database])})(n).child("documents");return e===void 0?t:t.child(e)}function sf(n,e){return dg(n.databaseId,e.path)}function ng(n,e){let t=(function(r){let s=cn.fromString(r);return ni(lS(s),10190,{key:s.toString()}),s})(e);if(t.get(1)!==n.databaseId.projectId)throw new Ne(be.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new Ne(be.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new Rn((function(r){return ni(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)})(t))}function Ob(n,e,t){return{name:sf(n,e),fields:t.value.mapValue.fields}}function IP(n,e){return"found"in e?(function(i,r){ni(!!r.found,43571),r.found.name,r.found.updateTime;let s=ng(i,r.found.name),o=Jc(r.found.updateTime),a=r.found.createTime?Jc(r.found.createTime):An.min(),c=new Ni({mapValue:{fields:r.found.fields}});return al.newFoundDocument(s,o,a,c)})(n,e):"missing"in e?(function(i,r){ni(!!r.missing,3894),ni(!!r.readTime,22933);let s=ng(i,r.missing),o=Jc(r.readTime);return al.newNoDocument(s,o)})(n,e):Yt(7234,{result:e})}function RP(n,e){let t;if(e instanceof tf)t={update:Ob(n,e.key,e.value)};else if(e instanceof ul)t={delete:sf(n,e.key)};else if(e instanceof nf)t={update:Ob(n,e.key,e.data),updateMask:LP(e.fieldMask)};else{if(!(e instanceof rf))return Yt(16599,{Yt:e.type});t={verify:sf(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(i=>(function(s,o){let a=o.transform;if(a instanceof ef)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof Y0)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof j0)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof K0)return{fieldPath:o.field.canonicalString(),increment:a.Ht};if(a instanceof J0)return{fieldPath:o.field.canonicalString(),minimum:a.Ht};if(a instanceof Z0)return{fieldPath:o.field.canonicalString(),maximum:a.Ht};throw Yt(20930,{transform:o.transform})})(0,i))),e.precondition.isNone||(t.currentDocument=(function(r,s){return s.updateTime!==void 0?{updateTime:AP(r,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:Yt(27497)})(n,e.precondition)),t}function CP(n,e){let t={structuredQuery:{}},i=e.path,r;e.collectionGroup!==null?(r=i,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=i.popLast(),t.structuredQuery.from=[{collectionId:i.lastSegment()}]),t.parent=(function(l,u){return dg(l.databaseId,u)})(n,r);let s=(function(l){if(l.length!==0)return cS(ol.create(l,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let o=(function(l){if(l.length!==0)return l.map(u=>(function(d){return{field:Yo(d.field),direction:PP(d.dir)}})(u))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);let a=(function(l,u){return l.useProto3Json||$b(u)?u:{value:u}})(n,e.limit);return a!==null&&(t.structuredQuery.limit=a),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{Xt:t,parent:r}}function PP(n){return MP[n]}function NP(n){return wP[n]}function DP(n){return TP[n]}function Yo(n){return{fieldPath:n.canonicalString()}}function cS(n){return n instanceof Li?(function(t){if(t.op==="=="){if(Nb(t.value))return{unaryFilter:{field:Yo(t.field),op:"IS_NAN"}};if(Pb(t.value))return{unaryFilter:{field:Yo(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Nb(t.value))return{unaryFilter:{field:Yo(t.field),op:"IS_NOT_NAN"}};if(Pb(t.value))return{unaryFilter:{field:Yo(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Yo(t.field),op:NP(t.op),value:t.value}}})(n):n instanceof ol?(function(t){let i=t.getFilters().map(r=>cS(r));return i.length===1?i[0]:{compositeFilter:{op:DP(t.op),filters:i}}})(n):Yt(54877,{filter:n})}function LP(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function lS(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}function uS(n){return!!n&&typeof n._toProto=="function"&&n._protoValueType==="ProtoValue"}function fg(n){return new eg(n,!0)}var ig=class{},rg=class extends ig{constructor(e,t,i,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=i,this.serializer=r,this.Zt=!1}er(){if(this.Zt)throw new Ne(be.FAILED_PRECONDITION,"The client has already been terminated.")}be(e,t,i,r){return this.er(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.be(e,tg(t,i),r,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===be.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new Ne(be.UNKNOWN,s.toString())})}ve(e,t,i,r,s){return this.er(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.ve(e,tg(t,i),r,o,a,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===be.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new Ne(be.UNKNOWN,o.toString())})}terminate(){this.Zt=!0,this.connection.terminate()}};async function pg(n,e){let t=gl(n),i={writes:e.map(r=>RP(t.serializer,r))};await t.be("Commit",t.serializer.databaseId,cn.emptyPath(),i)}async function hS(n,e){let t=gl(n),i={documents:e.map(a=>sf(t.serializer,a))},r=await t.ve("BatchGetDocuments",t.serializer.databaseId,cn.emptyPath(),i,e.length),s=new Map;r.forEach(a=>{let c=IP(t.serializer,a);s.set(c.key.toString(),c)});let o=[];return e.forEach(a=>{let c=s.get(a.toString());ni(!!c,55234,{key:a}),o.push(c)}),o}async function OP(n,e){let t=gl(n),{Xt:i,parent:r}=CP(t.serializer,bP(e));return(await t.ve("RunQuery",t.serializer.databaseId,r,{structuredQuery:i.structuredQuery})).filter(s=>!!s.document).map(s=>(function(a,c,l){let u=ng(a,c.name),h=Jc(c.updateTime),d=c.createTime?Jc(c.createTime):An.min(),g=new Ni({mapValue:{fields:c.fields}}),m=al.newFoundDocument(u,h,d,g);return l?m.setHasCommittedMutations():m})(t.serializer,s.document,void 0))}var dS="ComponentProvider",Zc=new Map;function xl(n){if(n._terminated)throw new Ne(be.FAILED_PRECONDITION,"The client has already been terminated.");if(!Zc.has(n)){Qc(dS,"Initializing Datastore");let e=(function(s){return new O0(s)})((function(s,o,a,c,l){return new C0(s,o,a,l.host,l.ssl,l.experimentalForceLongPolling,l.experimentalAutoDetectLongPolling,Xb(l.experimentalLongPollingOptions),l.useFetchStreams,l.isUsingEmulator,c,l._customHeaders,l.grpcFlowControlWindow)})(n._databaseId,n.app.options.appId||"",n._persistenceKey,n.app.options.apiKey,n._freezeSettings())),t=fg(n._databaseId),i=(function(s,o,a,c){return new rg(s,o,a,c)})(n._authCredentials,n._appCheckCredentials,e,t);Zc.set(n,i)}return Zc.get(n)}var UP=1048576,fS="firestore.googleapis.com",Ub=!0,of=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Ne(be.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=fS,this.ssl=Ub}else this.host=e.host,this.ssl=e.ssl??Ub;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<UP)throw new Ne(be.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if((function(i,r,s,o){if(r===!0&&o===!0)throw new Ne(be.INVALID_ARGUMENT,`${i} and ${s} cannot be used together.`)})("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Xb(e.experimentalLongPollingOptions??{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new Ne(be.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new Ne(be.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new Ne(be.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new Ne(be.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(i,r){return i.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(i,r){if(i===r)return!0;if(!i||!r)return!1;let s=Object.keys(i),o=Object.keys(r);if(s.length!==o.length)return!1;for(let a of s)if(i[a]!==r[a])return!1;return!0})(this._customHeaders,e._customHeaders)}},Fs=class{constructor(e,t,i,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=i,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new of({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Ne(be.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Ne(be.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new of(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(i){if(!i)return new T0;switch(i.type){case"firstParty":return new R0(i.sessionIndex||"0",i.iamToken||null,i.authTokenFactory||null);case"provider":return i.client;default:throw new Ne(be.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let i=Zc.get(t);i&&(Qc(dS,"Removing Datastore"),Zc.delete(t),i.terminate())})(this),Promise.resolve()}};function mg(n,e){let t=typeof n=="object"?n:Wm(),i=typeof n=="string"?n:e||"(default)",r=id(t,"firestore/lite").getImmediate({identifier:i});if(!r._initialized){let s=rv("firestore");s&&pS(r,...s)}return r}function pS(n,e,t,i={}){n=ha(n,Fs);let r=Vo(e),s=n._getSettings(),o={...s,emulatorOptions:n._getEmulatorOptions()},a=`${e}:${t}`;r&&Am(`https://${a}`),s.host!==fS&&s.host!==a&&Vb("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let c={...s,host:a,ssl:r,emulatorOptions:i};if(!fr(c,o)&&(n._setSettings(c),i.mockUserToken)){let l,u;if(typeof i.mockUserToken=="string")l=i.mockUserToken,u=In.MOCK_USER;else{l=ov(i.mockUserToken,n._app?.options.projectId);let h=i.mockUserToken.sub||i.mockUserToken.user_id;if(!h)throw new Ne(be.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");u=new In(h)}n._authCredentials=new A0(new Dd(l,u))}}var yr=class n{constructor(e,t,i){this.converter=t,this._query=i,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},ln=class n{constructor(e,t,i){this.converter=t,this._key=i,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new gr(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,i){if(_l(t,n._jsonSchema))return new n(e,i||null,new Rn(cn.fromString(t.referencePath)))}};ln._jsonSchemaVersion="firestore/documentReference/1.0",ln._jsonSchema={type:ii("string",ln._jsonSchemaVersion),referencePath:ii("string")};var gr=class n extends yr{constructor(e,t,i){super(e,t,(function(s){return new ea(s)})(i)),this._path=i,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new ln(this.firestore,null,new Rn(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function gg(n,e,...t){if(n=Xn(n),Wb("collection","path",e),n instanceof Fs){let i=cn.fromString(e,...t);return vb(i),new gr(n,null,i)}{if(!(n instanceof ln||n instanceof gr))throw new Ne(be.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let i=n._path.child(cn.fromString(e,...t));return vb(i),new gr(n.firestore,null,i)}}function _f(n,e,...t){if(n=Xn(n),arguments.length===1&&(e=N0.newId()),Wb("doc","path",e),n instanceof Fs){let i=cn.fromString(e,...t);return xb(i),new ln(n,null,new Rn(i))}{if(!(n instanceof ln||n instanceof gr))throw new Ne(be.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let i=n._path.child(cn.fromString(e,...t));return xb(i),new ln(n.firestore,n instanceof gr?n.converter:null,new Rn(i))}}var ji=class n{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new Ne(be.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new n(Di.fromBase64String(e),t)}catch(i){throw new Ne(be.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+i)}}static fromUint8Array(e,t=0){return new n(Di.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:n._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(_l(e,n._jsonSchema)){let t=e.subtype??0;return n.fromBase64String(e.bytes,t)}}};ji._jsonSchemaVersion="firestore/bytes/1.0",ji._jsonSchema={type:ii("string",ji._jsonSchemaVersion),bytes:ii("string"),subtype:{...ii("number"),optional:!0}};var hl=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new Ne(be.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Jr(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var ia=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};var ra=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};var sa=class{constructor(e){this.stringValue=e,this.value=Ct.fromString(e)}isEqual(e){return!(!this.value.Pt()||!e.value.Pt())||this.value.compareTo(e.value)===0}toJSON(){return{rr:{stringValue:this.stringValue}}}};var oa=class{constructor(e){this._methodName=e}};var _r=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new Ne(be.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new Ne(be.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Jt(this._lat,e._lat)||Jt(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(_l(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};_r._jsonSchemaVersion="firestore/geoPoint/1.0",_r._jsonSchema={type:ii("string",_r._jsonSchemaVersion),latitude:ii("number"),longitude:ii("number")};var aa=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};var ks=class n{constructor(){this.type="MaxKey"}static instance(){return n.MAX_KEY_VALUE_INSTANCE||(n.MAX_KEY_VALUE_INSTANCE=new n),n.MAX_KEY_VALUE_INSTANCE}};ks.MAX_KEY_VALUE_INSTANCE=null;var Bs=class n{constructor(){this.type="MinKey"}static instance(){return n.MIN_KEY_VALUE_INSTANCE||(n.MIN_KEY_VALUE_INSTANCE=new n),n.MIN_KEY_VALUE_INSTANCE}};Bs.MIN_KEY_VALUE_INSTANCE=null;var ca=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};var Ki=class n{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(i,r){if(i.length!==r.length)return!1;for(let s=0;s<i.length;++s)if(i[s]!==r[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(_l(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new n(e.vectorValues);throw new Ne(be.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Ki._jsonSchemaVersion="firestore/vectorValue/1.0",Ki._jsonSchema={type:ii("string",Ki._jsonSchemaVersion),vectorValues:ii("object")};var FP=/^__.*__$/,sg=class{constructor(e,t,i){this.data=e,this.fieldMask=t,this.fieldTransforms=i}toMutation(e,t){return this.fieldMask!==null?new nf(e,this.data,this.fieldMask,t,this.fieldTransforms):new tf(e,this.data,t,this.fieldTransforms)}};function mS(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Yt(40011,{dataSource:n})}}var og=class n{constructor(e,t,i,r,s,o){this.settings=e,this.databaseId=t,this.serializer=i,this.ignoreUndefinedProperties=r,s===void 0&&this.validatePath(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),i=this.contextWith({path:t,arrayElement:!1});return i.validatePathSegment(e),i}childContextForFieldPath(e){let t=this.path?.child(e),i=this.contextWith({path:t,arrayElement:!1});return i.validatePath(),i}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return af(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(mS(this.dataSource)&&FP.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},ag=class{constructor(e,t,i){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=i||fg(e)}createContext(e,t,i,r=!1){return new og({dataSource:e,methodName:t,targetDoc:i,path:Jr.emptyPath(),arrayElement:!1,hasConverter:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function _g(n){let e=n._freezeSettings(),t=fg(n._databaseId);return new ag(n._databaseId,!!e.ignoreUndefinedProperties,t)}function gS(n,e,t,i,r,s={}){let o=n.createContext(s.merge||s.mergeFields?2:0,e,t,r);vS("Data must be an object, but it was:",o,i);let a=_S(i,o),c,l;if(s.merge)c=new Qd(o.fieldMask),l=o.fieldTransforms;else if(s.mergeFields){let u=[];for(let h of s.mergeFields){let d=yf(e,h,t);if(!o.contains(d))throw new Ne(be.INVALID_ARGUMENT,`Field '${d}' is specified in your field mask but missing from your input data.`);zP(u,d)||u.push(d)}c=new Qd(u),l=o.fieldTransforms.filter(h=>c.covers(h.field))}else c=null,l=o.fieldTransforms;return new sg(new Ni(a),c,l)}var cg=class n extends oa{_toFieldTransform(e){return new Q0(e.path,new ef)}isEqual(e){return e instanceof n}};function kP(n,e,t,i=!1){return yg(t,n.createContext(i?4:3,e))}function yg(n,e,t){if(xS(n=Xn(n)))return vS("Unsupported field value:",e,n),_S(n,e);if(n instanceof oa)return(function(r,s){if(!mS(s.dataSource))throw s.createError(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.createError(`${r._methodName}() is not currently supported inside arrays`);let o=r._toFieldTransform(s);o&&s.fieldTransforms.push(o)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(r,s){let o=[],a=0;for(let c of r){let l=yg(c,s.childContextForArray(a));l==null&&(l={nullValue:"NULL_VALUE"}),o.push(l),a++}return{arrayValue:{values:o}}})(n,e)}return(function(r,s,o){if((r=Xn(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return EP(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let a=bn.fromDate(r);return{timestampValue:Nd(s.serializer,a)}}if(r instanceof bn){let a=new bn(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Nd(s.serializer,a)}}if(yS(r)){let a=bn.fromInstant(r),c=new bn(a.seconds,1e3*Math.floor(a.nanoseconds/1e3));return{timestampValue:Nd(s.serializer,c)}}if(r instanceof _r)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof ji)return r.subtype===0?{bytesValue:Lb(s.serializer,r._byteString)}:(function(c,l){let u=l.toUint8Array(),h=new Uint8Array(u.length+1);return h[0]=l.subtype,h.set(u,1),{mapValue:{fields:{[gf]:{bytesValue:Lb(c,Di.fromUint8Array(h))}}}}})(s.serializer,r);if(r instanceof ln){let a=s.databaseId,c=r.firestore._databaseId;if(!c.isEqual(a))throw s.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${a.projectId}/${a.database}`);return{referenceValue:dg(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Ki)return(function(c,l){let u=c instanceof Ki?c.toArray():c;return{mapValue:{fields:{[jb]:{stringValue:Kb},[zd]:{arrayValue:{values:u.map(d=>{if(typeof d!="number")throw l.createError("VectorValues must only contain numeric values.");return aS(l.serializer,d)})}}}}}})(r,s);if(r instanceof ca)return(function(c){return{mapValue:{fields:{[Kr]:{mapValue:{fields:{[Hd]:{stringValue:c.pattern},[Gd]:{stringValue:c.options}}}}}}}})(r);if(r instanceof ia)return(function(c){return{mapValue:{fields:{[il]:{stringValue:c.value}}}}})(r);if(r instanceof aa)return(function(c){return{mapValue:{fields:{[yl]:Pd(c.value)}}}})(r);if(r instanceof sa)return(function(c){return{mapValue:{fields:{[Zo]:{stringValue:c.stringValue}}}}})(r);if(r instanceof ra)return(function(c){return{mapValue:{fields:{[Ds]:{mapValue:{fields:{[Wd]:Pd(c.seconds),[qd]:Pd(c.increment)}}}}}}})(r);if(r instanceof Bs)return(function(){return{mapValue:{fields:{[Jb]:{nullValue:"NULL_VALUE"}}}}})();if(r instanceof ks)return(function(){return{mapValue:{fields:{[hg]:{nullValue:"NULL_VALUE"}}}}})();if(uS(r))return r._toProto(s.serializer);throw s.createError(`Unsupported field value: ${pf(r)}`)})(n,e)}function _S(n,e){let t={};return(function(r){for(let s in r)if(Object.prototype.hasOwnProperty.call(r,s))return!1;return!0})(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):mf(n,(i,r)=>{let s=yg(r,e.childContextForField(i));s!=null&&(t[i]=s)}),{mapValue:{fields:t}}}function yS(n){if(typeof n!="object"||n===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&n instanceof Temporal.Instant)return!0;let e=n;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.vt=="bigint"}function xS(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof bn||n instanceof _r||n instanceof ji||n instanceof ln||n instanceof oa||n instanceof Ki||n instanceof Bs||n instanceof ks||n instanceof aa||n instanceof sa||n instanceof ca||n instanceof ia||n instanceof ra||yS(n)||uS(n))}function vS(n,e,t){if(!xS(t)||!qb(t)){let i=pf(t);throw i==="an object"?e.createError(n+" a custom object"):e.createError(n+" "+i)}}function yf(n,e,t){if((e=Xn(e))instanceof hl)return e._internalPath;if(typeof e=="string")return VP(n,e);throw af("Field path arguments must be of type string or ",n,!1,void 0,t)}var BP=new RegExp("[~\\*/\\[\\]]");function VP(n,e,t){if(e.search(BP)>=0)throw af(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new hl(...e.split("."))._internalPath}catch{throw af(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function af(n,e,t,i,r){let s=i&&!i.isEmpty(),o=r!==void 0,a=`Function ${e}() called with invalid data`;t&&(a+=" (via `toFirestore()`)"),a+=". ";let c="";return(s||o)&&(c+=" (found",s&&(c+=` in field ${i}`),o&&(c+=` in document ${r}`),c+=")"),new Ne(be.INVALID_ARGUMENT,a+n+c)}function zP(n,e){return n.some(t=>t.isEqual(e))}var dl=class{constructor(e,t,i,r,s){this._firestore=e,this._userDataWriter=t,this._key=i,this._document=r,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new ln(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new fl(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(yf("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},fl=class extends dl{data(){return super.data()}},cf=class{constructor(e,t){this._docs=t,this.query=e}get docs(){return[...this._docs]}get size(){return this.docs.length}get empty(){return this.docs.length===0}forEach(e,t){this._docs.forEach(e,t)}};var pl=class{},la=class extends pl{};function xg(n,e,...t){let i=[];e instanceof pl&&i.push(e),i=i.concat(t),(function(s){let o=s.filter(c=>c instanceof uf).length,a=s.filter(c=>c instanceof lf).length;if(o>1||o>0&&a>0)throw new Ne(be.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(i);for(let r of i)n=r._apply(n);return n}var lf=class n extends la{constructor(e,t,i){super(),this._field=e,this._op=t,this._value=i,this.type="where"}static _create(e,t,i){return new n(e,t,i)}_apply(e){let t=this._parse(e);return bS(e._query,t),new yr(e.firestore,e.converter,$0(e._query,t))}_parse(e){let t=_g(e.firestore);return(function(s,o,a,c,l,u,h){let d;if((function(x,_){if(typeof x=="number"&&isNaN(x)&&_!=="=="&&_!=="!="&&_!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(x===null&&_!=="=="&&_!=="!="&&_!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(h,u),l.isKeyField()){if(u==="array-contains"||u==="array-contains-any")throw new Ne(be.INVALID_ARGUMENT,`Invalid Query. You can't perform '${u}' queries on documentId().`);if(u==="in"||u==="not-in"){kb(h,u);let m=[];for(let x of h)m.push(Fb(c,s,x));d={arrayValue:{values:m}}}else d=Fb(c,s,h)}else u!=="in"&&u!=="not-in"&&u!=="array-contains-any"||kb(h,u),d=kP(a,o,h,u==="in"||u==="not-in");return Li.create(l,u,d)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};var uf=class n extends pl{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map(i=>i._parse(e)).filter(i=>i.getFilters().length>0);return t.length===1?t[0]:ol.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(r,s){let o=r,a=s.getFlattenedFilters();for(let c of a)bS(o,c),o=$0(o,c)})(e._query,t),new yr(e.firestore,e.converter,$0(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var hf=class n extends la{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new n(e,t)}_apply(e){let t=(function(r,s,o){if(r.startAt!==null)throw new Ne(be.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(r.endAt!==null)throw new Ne(be.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Qo(s,o)})(e._query,this._field,this._direction);return new yr(e.firestore,e.converter,(function(r,s){let o=r.explicitOrderBy.concat([s]);return new ea(r.path,r.collectionGroup,o,r.filters.slice(),r.limit,r.limitType,r.startAt,r.endAt)})(e._query,t))}};function vg(n,e="asc"){let t=e,i=yf("orderBy",n);return hf._create(i,t)}var df=class n extends la{constructor(e,t,i){super(),this.type=e,this._limit=t,this._limitType=i}static _create(e,t,i){return new n(e,t,i)}_apply(e){return new yr(e.firestore,e.converter,(function(i,r,s){return new ea(i.path,i.collectionGroup,i.explicitOrderBy.slice(),i.filters.slice(),r,s,i.startAt,i.endAt)})(e._query,this._limit,this._limitType))}};function bg(n){return fP("limit",n),df._create("limit",n,"F")}function Fb(n,e,t){if(typeof(t=Xn(t))=="string"){if(t==="")throw new Ne(be.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!xP(e)&&t.indexOf("/")!==-1)throw new Ne(be.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let i=e.path.child(cn.fromString(t));if(!Rn.isDocumentKey(i))throw new Ne(be.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${i}' is not because it has an odd number of segments (${i.length}).`);return Cb(n,new Rn(i))}if(t instanceof ln)return Cb(n,t._key);throw new Ne(be.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${pf(t)}.`)}function kb(n,e){if(!Array.isArray(n)||n.length===0)throw new Ne(be.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function bS(n,e){let t=(function(r,s){for(let o of r)for(let a of o.getFlattenedFilters())if(s.indexOf(a.op)>=0)return a.op;return null})(n.filters,(function(r){switch(r){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new Ne(be.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new Ne(be.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var lg=class{convertValue(e,t="none"){switch(Os(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(Yd(e))return this.convertToInt32Value(e.mapValue);if(Us(e))return this.convertToDecimal128Value(e.mapValue)}return vn(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(Vd(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return ks.instance();case 1:return Bs.instance();default:throw Yt(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let i={};return mf(e,(r,s)=>{i[r]=this.convertValue(s,t)}),i}convertVectorValue(e){let t=e.fields?.[zd].arrayValue?.values?.map(i=>vn(i.doubleValue));return new Ki(t)}convertToBsonObjectId(e){let t=e.fields?.[il]?.stringValue??"";return new ia(t)}convertToBytesWithSubtype(e){let t=e.fields?.[gf],i=t?.bytesValue;if(!i)throw new Error("Received incorrect bytesValue for Bytes with subtype");let r=Vd(i).toUint8Array();if(r.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let s=r[0],o=r.slice(1);return new ji(Di.fromUint8Array(o),s)}convertToBsonTimestamp(e){let t=e.fields?.[Ds],i=Number(t?.mapValue?.fields?.[Wd]?.integerValue),r=Number(t?.mapValue?.fields?.[qd]?.integerValue);return new ra(i,r)}convertToRegexValue(e){let t=e.fields?.[Kr]?.mapValue?.fields?.[Hd]?.stringValue??"",i=e.fields?.[Kr]?.mapValue?.fields?.[Gd]?.stringValue??"";return new ca(t,i)}convertToInt32Value(e){let t=Number(e.fields?.[yl]?.integerValue);return new aa(t)}convertToDecimal128Value(e){let t=e.fields?.[Zo]?.stringValue??"";return new sa(t)}convertGeoPoint(e){return new _r(vn(e.latitude),vn(e.longitude))}convertArray(e,t){return(e.values||[]).map(i=>this.convertValue(i,t))}convertServerTimestamp(e,t){switch(t){case"previous":let i=Yb(e);return i==null?null:this.convertValue(i,t);case"estimate":return this.convertTimestamp(nl(e));default:return null}}convertTimestamp(e){let t=Ls(e);return new bn(t.seconds,t.nanos)}convertDocumentKey(e,t){let i=cn.fromString(e);ni(lS(i),9688,{name:e});let r=new Fd(i.get(1),i.get(3)),s=new Rn(i.popFirst(5));return r.isEqual(t)||ff(`A document reference to ${s} refers to a different database (${r.projectId}/${r.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function SS(n,e,t){let i;return i=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,i}var ml=class extends lg{constructor(e){super(),this.firestore=e}convertBytes(e){return new ji(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new ln(this.firestore,null,t)}};function Sg(n){let e=xl((n=ha(n,ln)).firestore),t=new ml(n.firestore);return hS(e,[n._key]).then(i=>{ni(i.length===1,15618);let r=i[0];return new dl(n.firestore,t,n._key,r.isFoundDocument()?r:null,n.converter)})}function Eg(n){(function(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new Ne(be.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")})((n=ha(n,yr))._query);let e=xl(n.firestore),t=new ml(n.firestore);return OP(e,n._query).then(i=>{let r=i.map(s=>new fl(n.firestore,t,s.key,s,n.converter));return n._query.limitType==="L"&&r.reverse(),new cf(n,r)})}function Mg(n,e,t){let i=SS((n=ha(n,ln)).converter,e,t),r=gS(_g(n.firestore),"setDoc",n._key,i,n.converter!==null,t);return pg(xl(n.firestore),[r.toMutation(n._key,ll.none())])}function wg(n){return pg(xl((n=ha(n,ln)).firestore),[new ul(n._key,ll.none())])}function Tg(){return new cg("serverTimestamp")}var ES="4.21.0";(function(){Bb(`${zo}_lite`),Xr(new hi("firestore/lite",(e,{instanceIdentifier:t,options:i})=>{let r=e.getProvider("app").getImmediate(),s=new Fs(new Ld(e.getProvider("auth-internal")),new Ud(r,e.getProvider("app-check-internal")),Hb(r,t),r);return i&&s._setSettings(i),s},"PUBLIC").setMultipleInstances(!0)),Pi("firestore-lite",ES,""),Pi("firestore-lite",ES,"esm2020")})();var Ag={apiKey:"AIzaSyCNopk3Q1HkbHhTiML53yUuyh8lUkt2h4U",projectId:"haksil-simulator",appId:"1:1039577455432:web:958ee2e8c02db47839317d"};var MS="haksil-board-key",wS={get:n=>{try{return localStorage.getItem(n)}catch{return null}},set:(n,e)=>{try{localStorage.setItem(n,e)}catch{}}};function HP(){let n=location.hash.match(/^#k=([\w-]{20,100})$/);return n?(wS.set(MS,n[1]),history.replaceState(null,"",location.pathname+location.search),n[1]):wS.get(MS)}var TS=n=>n.normalize("NFC").trim().replace(/\s+/g," "),GP=async n=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n.toLowerCase())))].map(e=>e.toString(16).padStart(2,"0")).join("");function AS({$:n,el:e,toast:t,serialize:i,view:r,uploaded:s,leave:o,viewing:a}){if(!Ag)return;let c=HP();if(!c)return;n("#board").hidden=n("#board-help").hidden=!1;try{localStorage.removeItem("haksil-board-author")}catch{}let l=Gm(Ag),u=x0(l,{persistence:b0}),h=mg(l),d=gg(h,"boards",c,"layouts"),g=n("#board-list"),m=n("#board-note"),x=n("#board-form"),_=x.querySelector("button"),f=n("#board-mine"),S=n("#board-refresh"),R=null,M=[],P=v=>!!v.code?.includes("permission-denied"),T=v=>P(v)?"\uBAA9\uB85D\uC744 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uBC1B\uC740 \uC8FC\uC18C\uB85C \uB2E4\uC2DC \uB4E4\uC5B4\uC640 \uC8FC\uC138\uC694.":"\uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC778\uD130\uB137\uC744 \uD655\uC778\uD558\uACE0 \uB465\uADFC \uD654\uC0B4\uD45C\uB97C \uB20C\uB7EC\uC8FC\uC138\uC694.";function p(){a()||(R=null),f.setAttribute("aria-pressed",!a()),g.querySelectorAll("[data-id]").forEach(v=>v.setAttribute("aria-pressed",v.dataset.id===R)),_.textContent=a()?"\uC774 \uC0AC\uBCF8 \uC62C\uB9AC\uAE30":"\uB0B4 \uBC30\uCE58 \uC62C\uB9AC\uAE30"}function y(v){let{title:O,data:B,uid:X,at:H}=v.data(),J=X===u.currentUser?.uid,Y=H.toDate().toLocaleDateString("ko-KR",{month:"long",day:"numeric"}),Z=e("button",{type:"button",onclick:()=>{let ve=null;try{ve=JSON.parse(B)}catch{}let $e=R;R=v.id;let U=r(ve,O,`'${O}' \uBC30\uCE58\uC758 \uC0AC\uBCF8`);U||(R=$e,p()),U===!1&&t("\uC774 \uBC30\uCE58\uB294 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4")}},e("span",{textContent:O}),e("small",{textContent:J?`${Y} \xB7 \uB0B4\uAC00 \uC62C\uB9BC`:Y}));Z.dataset.id=v.id;let he=e("li",{},Z);return J&&he.append(e("button",{type:"button",className:"danger",textContent:"\uC0AD\uC81C",ariaLabel:`${O} \uC0AD\uC81C`,onclick:async()=>{if(confirm(`\uBAA9\uB85D\uC5D0\uC11C '${O}' \uBC30\uCE58\uB97C \uC9C0\uC6B8\uAE4C\uC694? \uB2E4\uB978 \uC0AC\uB78C\uB3C4 \uBCFC \uC218 \uC5C6\uAC8C \uB418\uACE0, \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.`))try{await wg(_f(d,v.id)),await b()}catch(ve){t(T(ve))}}})),he}async function b(){m.textContent="\uBD88\uB7EC\uC624\uB294 \uC911\u2026",S.classList.add("spin");try{await u.authStateReady();let{docs:v}=await Eg(xg(d,vg("at","desc"),bg(100)));M=v.map(O=>O.data().title),g.replaceChildren(...v.map(y)),x.hidden=n("#viewing-save").hidden=!1,m.textContent=v.length?"":"\uC544\uC9C1 \uC62C\uB77C\uC628 \uBC30\uCE58\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uCCAB \uBC30\uCE58\uB97C \uC62C\uB824\uBCF4\uC138\uC694.",p()}catch(v){m.textContent=T(v),x.hidden=n("#viewing-save").hidden=P(v)}S.classList.remove("spin")}let E=v=>M.some(O=>TS(O).toLowerCase()===v.toLowerCase()),A=v=>{t(`'${v}'\uC740(\uB294) \uC774\uBBF8 \uC788\uB294 \uC774\uB984\uC785\uB2C8\uB2E4. \uB2E4\uB978 \uC774\uB984\uC744 \uC801\uC5B4\uC8FC\uC138\uC694`),x.title.focus()};return x.addEventListener("submit",async v=>{v.preventDefault();let O=TS(x.title.value);if(!O)return t("\uBC30\uCE58 \uC774\uB984\uC744 \uC801\uC5B4\uC8FC\uC138\uC694");if(E(O))return A(O);_.disabled=!0;try{let B=(u.currentUser??(await v0(u)).user).uid,X=await GP(O),H=_f(d,X);try{await Mg(H,{title:O,data:i(),uid:B,at:Tg()})}catch(J){if(P(J)&&(await Sg(H)).exists())return await b(),A(O);throw J}x.title.value="",a()&&(R=X),s(O,`'${O}' \uBC30\uCE58\uC758 \uC0AC\uBCF8`),t(`'${O}' \uBC30\uCE58\uB97C \uBAA9\uB85D\uC5D0 \uC62C\uB838\uC2B5\uB2C8\uB2E4`),await b()}catch(B){t(T(B))}finally{_.disabled=!1}}),f.onclick=()=>o(!1),S.onclick=b,b(),{mark:p,suggest:v=>{let O=`${v.slice(0,23).trim()} \uC218\uC815\uC548`,B=O;for(let X=2;E(B);X++)B=`${O} ${X}`;return B}}}var tt=n=>document.querySelector(n),kt=(n,e={},...t)=>{let i=Object.assign(document.createElement(n),e);return i.append(...t),i},ri={on:!1,view:null},WP=tt("#hint").textContent,qP="\uBE48 \uACF3\uC744 \uB04C\uBA74 \uB458\uB7EC\uBCF4\uACE0, \uBC14\uB2E5\uC744 \uB204\uB974\uBA74 \uADF8\uCABD\uC73C\uB85C \uAC78\uC5B4\uAC11\uB2C8\uB2E4. \uB450 \uC190\uAC00\uB77D\uC744 \uBC8C\uB9AC\uAC70\uB098 \uD720, \uBC29\uD5A5\uD0A4\uB85C\uB3C4 \uAC77\uC2B5\uB2C8\uB2E4. \uAC00\uAD6C\uB294 \uB04C\uBA74 \uC62E\uACA8\uC9C0\uACE0, \uB450 \uBC88 \uC5F0\uB2EC\uC544 \uB204\uB974\uBA74 90\xB0 \uB3D5\uB2C8\uB2E4.",XP=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD"],LS="haksil-layout-v2",$P="haksil-layout-v1",vf=1,OS=n=>n.map(e=>({...e,id:vf++})),US=()=>({items:OS(hx),molding:"01",decor:!0}),ot,At=null,mi=[],xr=(n,e,t,i)=>Number.isFinite(+n)?Math.min(t,Math.max(e,+n)):i;function FS(n){if(!n||!Array.isArray(n.items))return null;let e=n.items.slice(0,80).filter(t=>t&&Object.hasOwn(vs,t.type)).map(t=>({type:t.type,name:String(t.name??"\uAC00\uAD6C").slice(0,30),w:xr(t.w,5,400,50),d:xr(t.d,5,400,50),h:xr(t.h,5,260,50),x:xr(t.x,0,Fe.w,300),z:xr(t.z,0,Fe.d,150),rot:xr(t.rot,0,359,0),est:!!t.est,added:!!t.added,...Number.isFinite(t.alt)?{alt:xr(t.alt,5,260,33)}:{},...["open","closed"].includes(t.fold)?{fold:t.fold,dir:Math.sign(xr(t.dir,-1,1,1))}:{},...t.estH?{estH:!0}:{},.../^#[0-9a-f]{6}$/i.test(t.color)?{color:t.color}:{}}));return{items:OS(e),molding:Oo.some(([t])=>t===n.molding)?n.molding:"01",decor:n.decor!==!1}}var YP=n=>JSON.stringify({...n,items:n.items.map(({id:e,...t})=>t)}),jP=n=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0)))),KP=matchMedia("(prefers-reduced-motion: reduce)"),Ef=n=>{try{return n()}catch{return null}},kS=n=>Ef(()=>FS(JSON.parse(localStorage.getItem(n)))),BS=kS(LS),Rg=BS?null:kS($P),Cg=location.hash.startsWith("#p=")?Ef(()=>jP(location.hash.slice(3))):null;ot=BS||US();Rg&&mi.push(JSON.stringify(Rg));var JP=()=>{mi.push(JSON.stringify(ot)),mi.length>60&&mi.shift()},Qr=null,Mf=()=>Qr||Ef(()=>localStorage.setItem(LS,JSON.stringify(ot))),jt=n=>ot.items.find(e=>e.id===n),Wt=tt("#view"),Ji;try{Ji=new Oh({canvas:Wt,antialias:!0})}catch(n){throw tt("#nogl").hidden=!1,tt("#loading").hidden=!0,n}Ji.shadowMap.enabled=!0;Ji.outputColorSpace=nn;var es=new rr;es.background=new Ke("#dfe3e6");es.add(new ec("#fcfdfb","#6f6d67",2.55));var vr=new nc("#fcfdfb",1.15);vr.position.set(Fe.w/2+20,900,Fe.d/2+90);vr.target.position.set(Fe.w/2,0,Fe.d/2);vr.castShadow=!0;vr.shadow.mapSize.set(2048,2048);vr.shadow.normalBias=1.5;vr.shadow.radius=6;Object.assign(vr.shadow.camera,{left:-450,right:450,top:350,bottom:-350,near:100,far:1300});es.add(vr,vr.target);var{room:ZP,molding:QP,walls:e3,decor:t3,pillarMats:n3}=Mx();es.add(ZP);var i3=new Mo(cm.map(([n,e])=>new ue(n,e))),Ug=new Nt(new Ya(i3),new Ei({color:"#c8641e",transparent:!0,opacity:.22,side:ui,depthWrite:!1}));Ug.rotation.x=Math.PI/2;Ug.position.y=2;var $n=new Pn(42,1,5,5e3),qs=new fs(-1,1,1,-1,1,3e3);qs.up.set(0,0,-1);var Xs=new yc($n,Wt),br=new yc(qs,Wt);Object.assign(Xs,{maxPolarAngle:Math.PI*.62,minDistance:10,maxDistance:1800});br.enableRotate=!1;br.enabled=!1;br.mouseButtons.LEFT=Bi.PAN;br.touches.ONE=Vi.PAN;br.screenSpacePanning=!0;var Bn="3d",Gs=()=>Bn==="plan"?qs:$n,Fg=()=>Bn==="plan"?br:Xs,kg=!1,ts={yaw:0,pitch:0},Hs=[],VS=()=>{$n.rotation.set(ts.pitch,ts.yaw,0,"YXZ"),Sr()};function zS(){let n=Math.max(1,1.45/(Wt.clientWidth/Wt.clientHeight)),e=Fe.w/2,t=Fe.d/2;$n.position.set(e+45*n,600*n,t+630*n),Xs.target.set(e,85,t+10)}Xs.addEventListener("start",()=>{kg=!0});function HS(n){Bn=n,Xs.enabled=n==="3d",br.enabled=n==="plan",Hs.length=0;let e=Fe.w/2,t=Fe.d/2;n==="plan"?(qs.position.set(e,1e3,t),br.target.set(e,0,t),qs.zoom=1):n==="eye"?($n.fov=68,$n.position.set(662,160,215),Object.assign(ts,{yaw:1.35,pitch:-.26})):($n.fov=42,kg=!1,zS()),WS(),n==="eye"?VS():Fg().update(),tt("#hint").textContent=n==="eye"?qP:WP,document.querySelectorAll("[data-mode]").forEach(i=>i.setAttribute("aria-pressed",i.dataset.mode===n)),GS()}function GS(){let n=tt(".seg [aria-pressed=true]"),e=tt("#thumb");n&&(e.style.width=`${n.offsetWidth}px`,e.style.transform=`translateX(${n.offsetLeft}px)`)}function WS(){let n=Wt.clientWidth,e=Wt.clientHeight;if(!n||!e)return;Ji.setPixelRatio(Math.min(devicePixelRatio,2)),Ji.setSize(n,e,!1),$n.aspect=n/e,$n.updateProjectionMatrix(),Bn==="3d"&&!kg&&(zS(),Xs.update());let t=Math.max((Fe.w+(n<600?70:90))/n,(Fe.d+110)/e)/2;Object.assign(qs,{left:-n*t,right:n*t,top:e*t,bottom:-e*t}),qs.updateProjectionMatrix(),GS(),Sr()}var da=new Map,Pg=new hn,Ng=new hn,qS=new rr;qS.add(Ug,Pg,Ng);var Gt=new Map,Zr=new Map,XS=n=>Zr.get(n.id).some(e=>e.includes("\uACB9\uCE68"))?[]:um(n,ot.items,Gt).filter(e=>e.cm>=1);function ma(){Gt=zr(ot.items),Zr=lm(ot.items,Gt);for(let[t,i]of da)jt(t)||(es.remove(i),Gh(i),da.delete(t));for(let t of ot.items){let i=`${t.type}|${t.w}|${t.d}|${t.h}|${t.color}|${t.fold}`,r=da.get(t.id);(!r||r.userData.key!==i)&&(r&&(es.remove(r),Gh(r)),r=Ex(t),r.userData.key=i,da.set(t.id,r),es.add(r)),r.position.set(t.x,Gt.get(t.id).y,t.z),r.rotation.y=t.rot*Math.PI/180}for(let t of[Pg,Ng])Gh(t),t.clear();let n=(t,i)=>{let r=new Nr(new hs(new Mi(t.w+1.5,t.h+1.5,t.d+1.5)),new or({color:i,depthTest:!1}));r.position.set(t.x,Gt.get(t.id).y+t.h/2,t.z),r.rotation.y=t.rot*Math.PI/180,r.renderOrder=5,Pg.add(r)};for(let t of ot.items)Zr.get(t.id).length&&t.id!==At&&n(t,"#d4351c");let e=jt(At);if(e){n(e,Zr.get(e.id).length?"#d4351c":"#ffb000");let t=Gt.get(e.id).y+3,i=[];for(let s of XS(e))i.push(new L(s.from[0],t,s.from[1]),new L(s.to[0],t,s.to[1]));let r=new Nr(new Ht().setFromPoints(i),new or({color:"#ffb000",depthTest:!1}));r.renderOrder=5,Ng.add(r)}QP.color.set(Oo.find(([t])=>t===ot.molding)[1]),t3.forEach(t=>{t.visible=ot.decor}),Sr(),ri.on&&ri.view.update(ot,Gt)}var vl=tt("#labels"),Vs=new L;function r3(){let n=[],e=(u,h,d,g,m,x)=>n.push([u,h,d,g,m,x]),t=jt(At),i=Wt.clientWidth<600;if(Bn==="plan"){for(let u of ot.items)if(Gt.get(u.id).base===null){let h=ur(u.id,Gt).filter(g=>g!==At).map(g=>jt(g).name),d=i?u.name.replace(/^접이식 /,""):u.name;e(u.x,0,u.z,i&&h.length?`${d} +${h.length}`:[d,...h].join(" + "),u.id===At?"name on":"name")}e((It.x0+It.x1)/2,0,-16,"\uCE74\uD3AB 512cm","dim"),e((It.x1+Fe.w)/2,0,-16,"153cm","dim"),i?e((It.x1+Fe.w)/2,0,Fe.d+28,"\uC138\uB85C 306cm","dim"):e(Fe.w+24,0,110,"306cm","dim"),e(Fe.w-34,0,(Ut.z0+Ut.z1)/2+10,"\uBB38","dim"),e(14,0,125,"\uCC3D\uD2C0","dim"),e((pt.x0+pt.x1)/2,0,(pt.z0+pt.z1)/2,"\uC138\uBA74\uB300","dim");for(let u of dn)e((u.x0+u.x1)/2,0,(u.z0+u.z1)/2,"\uAE30\uB465","dim");t&&Gt.get(t.id).base!==null&&e(t.x,0,t.z,t.name,"name on")}else t&&e(t.x,Gt.get(t.id).y+t.h+8,t.z,t.name,"name");if(t)for(let u of XS(t))e((u.from[0]+u.to[0])/2,Gt.get(t.id).y+3,(u.from[1]+u.to[1])/2,`${Math.round(u.cm)}`,"gap",u);for(;vl.children.length>n.length;)vl.lastChild.remove();for(;vl.children.length<n.length;)vl.append(kt("span"));let r=Wt.clientWidth,s=Wt.clientHeight,o=(u,h,d)=>(Vs.set(u,h,d).project(Gs()),[(Vs.x+1)/2*r,(1-Vs.y)/2*s]),a=n.map(([u,h,d,g,m,x],_)=>{let f=vl.children[_];if(x){let[S,R]=o(x.from[0],h,x.from[1]),[M,P]=o(x.to[0],h,x.to[1]),T=x.name.replace(/^접이식 /,"");Math.max(Math.abs(S-M),Math.abs(R-P)*2.5)>T.length*12+44&&(g=`${T}\uAE4C\uC9C0 ${g}`)}return Vs.set(u,h,d).project(Gs()),f.className!==m&&(f.className=m),f.textContent!==g&&(f.textContent=g),f.hidden=Vs.z>1,{e:f,cls:m,x:(Vs.x+1)/2*r,y:(1-Vs.y)/2*s}}),c=["gap","name on","name","dim"],l=[];for(let u of a.filter(h=>!h.e.hidden).sort((h,d)=>c.indexOf(h.cls)-c.indexOf(d.cls))){let h=u.e.offsetWidth/2,d=u.e.offsetHeight/2;if(u.x<0||u.x>r||u.y<0||u.y>s){u.e.hidden=!0;continue}let g=Math.min(r-h-2,Math.max(h+2,u.x)),m=R=>l.every(M=>Math.abs(M.x-g)>=M.hw+h+1||Math.abs(M.y-R)>=M.hh+d+1),x=d*2+2,_=u.cls==="dim"?[0]:[0,-1,1,-2,2],f=u.cls==="gap"?0:_.find(R=>m(u.y+R*x));if(f===void 0&&u.cls==="dim"){u.e.hidden=!0;continue}let S=u.y+(f??0)*x;l.push({x:g,y:S,hw:h,hh:d}),u.e.style.transform=`translate(${g-h}px,${S-d}px)`}}var Ig=!1;function Sr(){Ig||(Ig=!0,requestAnimationFrame(()=>{Ig=!1;let n=Gs().position;for(let{g:e,inside:t}of e3)e.visible=Bn!=="plan"&&t(n);for(let e of n3)e.opacity=Bn==="3d"&&n.z>Fe.d?.25:1;Ji.autoClear=!0,ri.on&&ri.view.lit()?ri.view.render(Gs(),Bn==="plan"):Ji.render(es,Gs()),Ji.autoClear=!1,Ji.render(qS,Gs()),r3()}))}Xs.addEventListener("change",Sr);br.addEventListener("change",Sr);var $S=new L(0,1,0),Tl=new ic,IS=new ue,YS=new mn,fa=new L,mt=null,zs=null,bf=n=>{let e=Wt.getBoundingClientRect();IS.set((n.clientX-e.left)/e.width*2-1,1-(n.clientY-e.top)/e.height*2),Tl.setFromCamera(IS,Gs())},jS=()=>{let n=Tl.intersectObjects([...da.values()],!0)[0]?.object;for(;n&&!n.userData.id;)n=n.parent;return n?.userData.id??null};Wt.addEventListener("pointerdown",n=>{if(mt||!n.isPrimary||n.button!==0)return;bf(n);let e=jS(),t=e,i=jt(At);if(e&&i&&Bn==="plan"&&ur(At,Gt).includes(e)&&jt(e).w*jt(e).d>i.w*i.d*.8&&(e=At),!e){mt={id:null,sx:n.clientX,sy:n.clientY,pointer:n.pointerId};return}Fg().enabled=!1;let r=jt(e),s=Gt.get(e).y,o=Tl.intersectObject(da.get(t),!0)[0].point;mt={id:e,picked:t,lift:Math.max(0,o.y-s),pointer:n.pointerId,dx:r.x-o.x,dz:r.z-o.z,before:JSON.stringify(ot),moved:!1,sx:n.clientX,sy:n.clientY,with:ur(e,Gt)},Wt.setPointerCapture(n.pointerId),Ml(e)},{capture:!0});Wt.addEventListener("pointermove",n=>{if(!mt){n.pointerType==="mouse"&&(bf(n),Wt.style.cursor=jS()?"grab":"");return}if(!mt.id||n.pointerId!==mt.pointer||!mt.moved&&Math.hypot(n.clientX-mt.sx,n.clientY-mt.sy)<4)return;bf(n);let e=jt(mt.id),i=mx(e,r=>Tl.ray.intersectPlane(YS.set($S,-(r+mt.lift)),fa)&&{x:fa.x+mt.dx,z:fa.z+mt.dz},ot.items,Gt,mt.with);if(i){if(!mt.moved){mt.moved=!0;let r=new Set([mt.id,...mt.with]);ot.items=[...ot.items.filter(s=>!r.has(s.id)),...ot.items.filter(s=>r.has(s.id))]}Wt.style.cursor="grabbing",Ws(e,i.x,i.z,mt.with,!n.altKey),zr(ot.items).get(e.id).y!==i.y&&Ws(e,i.x,i.z,mt.with,!1),ma(),iE()}});var KS=n=>{if(!(!mt||n.pointerId!==mt.pointer)){if(mt.id){if(Fg().enabled=Bn!=="eye",mt.moved)mi.push(mt.before),Mf(),ga(),zs=null;else if(n.type==="pointerup"){Ml(mt.picked);let e=zs&&zs.id===mt.picked&&n.timeStamp-zs.t<350&&Math.hypot(n.clientX-zs.x,n.clientY-zs.y)<30;zs=e?null:{id:mt.picked,t:n.timeStamp,x:n.clientX,y:n.clientY},e&&Sf(90)}}else Math.hypot(n.clientX-mt.sx,n.clientY-mt.sy)<5&&!mt.many&&(Bn==="eye"&&!jt(At)&&n.type==="pointerup"?(bf(n),s3()):Ml(null));mt=null,Wt.style.cursor=""}};Wt.addEventListener("pointerup",KS);Wt.addEventListener("pointercancel",KS);var RS=(n,e)=>n>42&&n<Fe.w-28&&e>28&&e<Fe.d-28&&![...ot.items.filter(t=>Gt.get(t.id).y+t.h>125).map(t=>Vr(bs(t))),...dn].some(t=>n>t.x0-16&&n<t.x1+16&&e>t.z0-16&&e<t.z1+16);function JS(n,e){let t=$n.position;RS(t.x+n,t.z)&&(t.x+=n),RS(t.x,t.z+e)&&(t.z+=e),Sr()}var Bg=(n,e)=>{let t=Math.sin(ts.yaw),i=Math.cos(ts.yaw);JS(-n*t+e*i,-n*i-e*t)},El=new Set,bl=0;function ZS(n){let e=Math.min(50,n-bl)/1e3,t=(...s)=>s.some(o=>El.has(o))?1:0;bl=n;let i=t("KeyW","ArrowUp")-t("KeyS","ArrowDown"),r=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft");if(i||r)Hs.length=0,Bg(i*170*e,r*170*e);else if(Hs.length){let s=Hs[0],o=$n.position,a=s.x-o.x,c=s.z-o.z,l=Math.min(1,260*e/Math.hypot(a,c)),u=o.x,h=o.z;JS(a*l,c*l),(l===1||u===o.x&&h===o.z)&&(Hs.length=0)}Bn==="eye"&&(El.size||Hs.length)?requestAnimationFrame(ZS):bl=0}var QS=()=>{bl||(bl=performance.now(),requestAnimationFrame(ZS))};function s3(){if(!Tl.ray.intersectPlane(YS.set($S,0),fa))return;let n=$n.position;Hs[0]={x:n.x+(fa.x-n.x)*.92,z:n.z+(fa.z-n.z)*.92},QS()}var pa=new Map,Sl=0;Wt.addEventListener("pointerdown",n=>{pa.set(n.pointerId,[n.clientX,n.clientY]),Sl=0,mt&&pa.size>1&&(mt.many=!0)});Wt.addEventListener("pointermove",n=>{let e=pa.get(n.pointerId);if(!e)return;let t=n.clientX-e[0],i=n.clientY-e[1];if(e[0]=n.clientX,e[1]=n.clientY,Bn!=="eye"||mt?.id)return;if(pa.size>1){let[s,o]=[...pa.values()],a=Math.hypot(s[0]-o[0],s[1]-o[1]);Sl&&Bg((a-Sl)*.6,0),Sl=a;return}let r=$n.fov*Math.PI/180/Wt.clientHeight;ts.yaw+=t*r,ts.pitch=Math.max(-1.35,Math.min(1.2,ts.pitch+i*r)),VS()});for(let n of["pointerup","pointercancel"])addEventListener(n,e=>{pa.delete(e.pointerId),Sl=0});Wt.addEventListener("wheel",n=>{Bn==="eye"&&(n.preventDefault(),Bg(-Math.sign(n.deltaY)*Math.min(14,Math.abs(n.deltaY)*.22),0))},{passive:!1});addEventListener("keyup",n=>El.delete(n.code));addEventListener("blur",()=>El.clear());function Ws(n,e,t,i,r){let s=hm(n,e,t,ot.items,r),o=s.x-n.x,a=s.z-n.z;for(let c of[n.id,...i]){let l=jt(c);l.x+=o,l.z+=a}}function pi(n){JP(),n(),ma(),Mf(),ga()}function Ml(n){At!==n&&(At=n,ma(),ga(),eE())}function eE(){if(!jt(At))return;let n=tt("#panel"),e=n.getBoundingClientRect(),t=tt("#editor").getBoundingClientRect();(t.top<e.top||t.bottom>e.bottom)&&n.scrollTo({top:n.scrollTop+t.top-e.top-12,behavior:KP.matches?"auto":"smooth"})}function xf(n,e){let t=jt(At);t&&pi(()=>Ws(t,t.x+n,t.z+e,ur(t.id,Gt),!1))}function Sf(n){let e=jt(At);e&&pi(()=>{let t=n*Math.PI/180,i=Math.cos(t),r=Math.sin(t),s=ur(e.id,Gt);for(let o of s){let a=jt(o),c=a.x-e.x,l=a.z-e.z;a.x=e.x+c*i+l*r,a.z=e.z-c*r+l*i,a.rot=(a.rot+n+360)%360}e.rot=(e.rot+n+360)%360,Ws(e,e.x,e.z,s,!1)})}function Dg(){jt(At)&&pi(()=>{ot.items=ot.items.filter(n=>n.id!==At),At=null})}function tE(n){pi(()=>{let e={x:330,z:150,rot:0,...n,id:vf++};Object.assign(e,hm(e,e.x,e.z,ot.items,!1)),ot.items.push(e),At=e.id}),eE()}function nE(){let n=mi.pop();if(!n)return _a("\uB418\uB3CC\uB9B4 \uC791\uC5C5\uC774 \uC5C6\uC2B5\uB2C8\uB2E4");ot=JSON.parse(n),vf=Math.max(vf,...ot.items.map(e=>e.id+1)),jt(At)||(At=null),ma(),Mf(),ga()}addEventListener("keydown",n=>{if(n.target.matches("input, textarea, select"))return;if((n.metaKey||n.ctrlKey)&&n.key.toLowerCase()==="z")return n.preventDefault(),nE();if(Bn==="eye"&&XP.includes(n.code)&&!n.metaKey&&!n.ctrlKey&&(!jt(At)||n.code.startsWith("Key")))return n.preventDefault(),El.add(n.code),QS();if(!jt(At)||n.metaKey||n.ctrlKey)return;let e=n.shiftKey?10:1,t={ArrowLeft:()=>xf(-e,0),ArrowRight:()=>xf(e,0),ArrowUp:()=>xf(0,-e),ArrowDown:()=>xf(0,e),KeyR:()=>Sf(n.shiftKey?15:90),Delete:Dg,Backspace:Dg,Escape:()=>Ml(null)}[n.code];t&&(n.preventDefault(),t())});var CS=n=>n.added?["\uC0C8 \uAC00\uAD6C","new"]:n.est?["\uCD94\uC815","est"]:["\uC2E4\uCE21","real"];function ga(){let n=jt(At),e=tt("#editor");if(e.hidden=!n,tt("#hint").hidden=!!n,n){let t=(h,d,g)=>{let m=kt("input",{type:"number",value:n[d],min:5,max:g,inputMode:"decimal"});return m.addEventListener("change",()=>{let x=xr(m.value||NaN,5,g,n[d]);pi(()=>{n[d]=x,d==="h"&&delete n.estH,Ws(n,n.x,n.z,[],!1)})}),kt("label",{},h,m)},i=(h,d,g="")=>kt("button",{type:"button",textContent:h,onclick:d,className:g}),r=kt("input",{type:"text",value:n.name,maxLength:30,className:"title",ariaLabel:"\uAC00\uAD6C \uC774\uB984"});r.addEventListener("change",()=>pi(()=>{n.name=r.value.trim()||n.name}));let[s,o]=CS(n),a=kt("span",{textContent:s,className:`badge ${o}`}),c=[kt("div",{className:"head"},r,a),kt("div",{className:"nums"},t("\uAC00\uB85C","w",400),t("\uC138\uB85C","d",400),t("\uB192\uC774","h",260))];if(n.est){let h=i("\uC9C1\uC811 \uC7AC\uBD24\uC5B4\uC694 (\uC2E4\uCE21\uC73C\uB85C \uD45C\uC2DC)",()=>pi(()=>{n.est=!1}),"link");c.push(kt("p",{className:"note"},"\uC601\uC0C1\uC744 \uBCF4\uACE0 \uC5B4\uB9BC\uD55C \uD06C\uAE30\uC785\uB2C8\uB2E4. ",h))}n.estH&&c.push(kt("p",{className:"note"},"\uAC00\uB85C\xB7\uC138\uB85C\uB294 \uC2E4\uCE21, \uB450\uAED8\uB294 \uCD94\uC815\uC785\uB2C8\uB2E4. \uC7AC\uBCF8 \uB450\uAED8\uAC00 \uC788\uC73C\uBA74 \uB192\uC774\uB97C \uACE0\uCCD0\uC8FC\uC138\uC694."));let l=jt(Gt.get(n.id).base),u=ur(n.id,Gt).map(h=>jt(h).name);l&&c.push(kt("p",{className:"note"},`'${l.name}' \uC704\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. \uB04C\uBA74 \uB530\uB85C \uC62E\uACA8\uC9D1\uB2C8\uB2E4.`)),u.length&&c.push(kt("p",{className:"note"},`\uC704\uC5D0 \uC62C\uB9B0 \uBB3C\uAC74(${u.join(", ")})\uB3C4 \uD568\uAED8 \uC6C0\uC9C1\uC785\uB2C8\uB2E4.`)),c.push(kt("p",{id:"warn",className:"warn"}),kt("p",{id:"near",className:"note"}),kt("div",{className:"row"},i("90\xB0 \uD68C\uC804",()=>Sf(90)),i("15\xB0 \uD68C\uC804",()=>Sf(15)),i("\uBCF5\uC81C",()=>{let{id:h,...d}=n;tE({...d,x:n.x+20,z:n.z+20})}),i("\uC0AD\uC81C",Dg,"danger"))),(n.type==="foldedTable"||n.type==="lowTable")&&c.push(i(n.type==="foldedTable"?"\uD14C\uC774\uBE14 \uD3BC\uCE58\uAE30":"\uC811\uC5B4\uC11C \uC138\uC6B0\uAE30",()=>pi(()=>{Object.assign(n,_x(n)),Ws(n,n.x,n.z,[],!1)}),"wide")),n.fold&&c.push(i(n.fold==="open"?"\uBC18\uC73C\uB85C \uC811\uAE30":"\uD3BC\uCE58\uAE30",()=>pi(()=>{Object.assign(n,yx(n,ot.items)),Ws(n,n.x,n.z,[],!1)}),"wide")),e.replaceChildren(...c)}tt("#list").replaceChildren(...ot.items.map(t=>{let[i,r]=CS(t),s=kt("button",{type:"button",onclick:()=>Ml(t.id)},kt("span",{textContent:t.name}),kt("small",{textContent:`${t.w}\xD7${t.d}\xD7${t.h}`}),kt("span",{textContent:i,className:`badge ${r}`}));return s.dataset.id=t.id,s.setAttribute("aria-pressed",t.id===At),kt("li",{},s)})),tt("#moldings").replaceChildren(...Oo.map(([t,i])=>{let r=kt("button",{type:"button",title:`PVC \uB9C8\uAC10\uC7AC ${t}`,ariaLabel:`\uBAB0\uB529 ${t}\uBC88`,onclick:()=>pi(()=>{ot.molding=t})});return r.style.background=i,r.setAttribute("aria-pressed",t===ot.molding),r})),tt("#moldname").textContent=`${ot.molding}\uBC88`,tt("#decor").checked=ot.decor,iE()}function iE(){let n=tt("#warn"),e=jt(At);if(n&&e){n.textContent=Zr.get(At).join(" \xB7 ");let i=Zr.get(At).some(r=>r.includes("\uACB9\uCE68"))?[]:um(e,ot.items,Gt);tt("#near").replaceChildren(...i.map(r=>kt("span",{},kt("small",{textContent:r.dir}),`${r.name}${r.cm<1?"\uC5D0 \uBD99\uC74C":`\uAE4C\uC9C0 ${Math.round(r.cm)}cm`}`)))}document.querySelectorAll("#list button").forEach(i=>i.classList.toggle("bad",!!Zr.get(+i.dataset.id)?.length));let t=[...Zr.values()].filter(i=>i.length).length;tt("#status").textContent=t?`\uD655\uC778\uC774 \uD544\uC694\uD55C \uAC00\uAD6C ${t}\uAC1C`:"\uACB9\uCE58\uB294 \uAC00\uAD6C \uC5C6\uC74C",tt("#status").className=t?"bad":""}var PS;function _a(n){let e=tt("#toast");e.textContent=n,e.hidden=!1,clearTimeout(PS),PS=setTimeout(()=>{e.hidden=!0},2600)}tt("#catalog").append(...dx.map(([n,e,t,i,r])=>kt("button",{type:"button",onclick:()=>tE({type:n,name:e,w:t,d:i,h:r,added:!0})},e,kt("small",{textContent:`${t}\xD7${i}`}))));document.querySelectorAll("[data-mode]").forEach(n=>n.addEventListener("click",()=>HS(n.dataset.mode)));tt("#undo").onclick=nE;tt("#reset").onclick=()=>{pi(()=>{ot=US(),At=null}),_a("\uC9C0\uAE08 \uD559\uC2E4\uC758 \uAC00\uAD6C \uBC30\uCE58\uB85C \uB418\uB3CC\uB838\uC2B5\uB2C8\uB2E4. \uB418\uB3CC\uB9AC\uAE30\uB97C \uB204\uB974\uBA74 \uCDE8\uC18C\uB429\uB2C8\uB2E4")};var Vg=0,rE=()=>!!Qr&&mi.length!==Vg,sE=()=>!rE()||confirm("\uC774 \uC0AC\uBCF8\uC5D0\uC11C \uC62E\uAE34 \uB0B4\uC6A9\uC740 \uC544\uC9C1 \uC62C\uB9AC\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uBC84\uB9B4\uAE4C\uC694?");function oE(n){ot=n,At=null,ma(),ga()}function aE(n,e,t){let i=FS(n);return i?sE()?(Qr??={state:ot,undo:mi},mi=[],Vg=0,oE(i),cE(e,t),!0):null:!1}var Al;function cE(n,e){tt("#viewing").hidden=!1,tt("#viewing").dataset.title=n,tt("#viewing-name").textContent=e,tt("#reset").hidden=!0,Al?.mark()}function o3(n,e){Qr&&(Vg=mi.length,cE(n,e))}function zg(n){if(!Qr||!n&&!sE())return;let e=Qr;Qr=null,tt("#viewing").hidden=!0,tt("#reset").hidden=!1,n?(mi=[...e.undo,JSON.stringify(e.state)],Mf(),_a("\uC774\uC81C \uB0B4 \uBC30\uCE58\uC785\uB2C8\uB2E4. \uB418\uB3CC\uB9AC\uAE30\uB97C \uB204\uB974\uBA74 \uBC14\uAFB8\uAE30 \uC804\uC73C\uB85C \uB3CC\uC544\uAC11\uB2C8\uB2E4")):(mi=e.undo,oE(e.state)),Al?.mark()}tt("#viewing-close").onclick=()=>zg(!1);tt("#viewing-keep").onclick=()=>zg(!0);tt("#viewing-save").onclick=()=>{let n=tt("#board-form").title;n.value=Al.suggest(tt("#viewing").dataset.title.replace(/ 수정안( \d+)?$/,"")),n.scrollIntoView({block:"center"}),n.focus(),n.select()};addEventListener("beforeunload",n=>{rE()&&n.preventDefault()});tt("#decor").onchange=n=>pi(()=>{ot.decor=n.target.checked});var lE=()=>ri.view??=Kx(Ji,{small:matchMedia("(pointer: coarse)").matches||innerWidth<800,redraw:Sr});async function a3(n){if(ri.on=n,tt("#real-btn").setAttribute("aria-pressed",n),!n)return Sr();tt("#real-btn").classList.add("busy");try{await lE().prepare(),ri.on&&(ri.view.update(ot,Gt),await ri.view.settled(),Sr())}catch(e){console.warn(e),ri.on=!1,ri.view=null,tt("#real-btn").setAttribute("aria-pressed",!1),_a("\uC2E4\uC81C \uBAA8\uC2B5\uC744 \uADF8\uB9AC\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB20C\uB7EC\uC8FC\uC138\uC694")}tt("#real-btn").classList.remove("busy")}tt("#real-btn").onclick=()=>a3(!ri.on);var Lg=It.x1-It.x0,wl=It.z1-It.z0,Og=Math.floor(Lg/Wi)*Math.floor(wl/Wi),NS=(n,e)=>n?Math.ceil(Math.ceil(e/Wi)/Math.floor(Wi/n)):0,DS=Og+NS(Lg%Wi,wl)+NS(wl%Wi,Lg);tt("#tiles").textContent=`\uC628\uC7A5 ${Og}\uC7A5 + \uAC00\uC7A5\uC790\uB9AC \uC7AC\uB2E8\uC6A9 ${DS-Og}\uC7A5 = \uCD5C\uC18C ${DS}\uC7A5`;tt("#pieces").textContent=`${wl}cm \uAD6C\uAC04, 120cm\uC9DC\uB9AC ${Math.ceil(wl/120)}\uAC1C`;Cg&&history.replaceState(null,"",location.pathname+location.search);new ResizeObserver(WS).observe(Wt);ma();ga();HS("3d");Rg&&_a("\uD559\uC2E4 \uAD6C\uC870\uAC00 \uACE0\uCCD0\uC838 \uC0C8 \uAE30\uBCF8 \uBC30\uCE58\uB85C \uC2DC\uC791\uD569\uB2C8\uB2E4. \uB418\uB3CC\uB9AC\uAE30\uB97C \uB204\uB974\uBA74 \uC774\uC804 \uBC30\uCE58\uAC00 \uB098\uC635\uB2C8\uB2E4");Al=AS({$:tt,el:kt,toast:_a,view:aE,uploaded:o3,leave:zg,viewing:()=>!!Qr,serialize:()=>YP(ot)});tt("#viewing-save").hidden=!Al;Cg&&aE(Cg,"\uACF5\uC720\uBC1B\uC740 \uBC30\uCE58","\uACF5\uC720\uBC1B\uC740 \uBC30\uCE58\uC758 \uC0AC\uBCF8");tt("#loading").hidden=!0;document.body.classList.remove("loading");Ef(()=>{let n=lE();n.paint().then(()=>{if(!n.small)return new Promise(e=>setTimeout(e,500)).then(()=>n.warm($n,ot,Gt))}).catch(console.warn)});addEventListener("hashchange",()=>{/^#[kp]=/.test(location.hash)&&location.reload()});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/logger/dist/esm/index.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/component/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
firebase/app/dist/esm/index.esm.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/webchannel-wrapper/dist/bloom-blob/esm/bloom_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * Copyright 2021 M.Vokhmentsev
   *
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/index.browser.esm.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/index.browser.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
