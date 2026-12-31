(()=>{var Oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},W_=0,mp=1,q_=2;var ac=1,X_=2,wo=3,Ar=0,Un=1,ai=2,cs=0,To=1,cc=2,gp=3,_p=4,$_=5;var ls=100,Y_=101,j_=102,K_=103,J_=104,Z_=200,Q_=201,ey=202,ty=203,yp=204,xp=205,ny=206,iy=207,ry=208,sy=209,oy=210,ay=211,cy=212,ly=213,uy=214,xu=0,vu=1,bu=2,so=3,Su=4,Eu=5,Mu=6,wu=7,vp=0,hy=1,dy=2,Gn=0,bp=1,Sp=2,Ep=3,Ao=4,Mp=5,wp=6,Tp=7;var Ap=300,ir=301,Ir=302,lc=303,uc=304,oo=1e3,Di=1001,Tu=1002,Vt=1003,Qu=1004;var Ip=1005;var mn=1006,fy=1007;var vi=1008;var ti=1009,Rp=1010,Cp=1011,Io=1012,eh=1013,bi=1014,Wn=1015,Fn=1016,th=1017,nh=1018,us=1020,Pp=35902,Np=35899,Dp=1021,Lp=1022,Si=1023,Li=1026,Fi=1027,Op=1028,ih=1029,Rr=1030,rh=1031;var sh=1033,hc=33776,dc=33777,fc=33778,pc=33779,oh=35840,ah=35841,ch=35842,lh=35843,uh=36196,hh=37492,dh=37496,fh=37488,ph=37489,mc=37490,mh=37491,gh=37808,_h=37809,yh=37810,xh=37811,vh=37812,bh=37813,Sh=37814,Eh=37815,Mh=37816,wh=37817,Th=37818,Ah=37819,Ih=37820,Rh=37821,Ch=36492,Ph=36494,Nh=36495,Dh=36283,Lh=36284,gc=36285,Oh=36286;var Na=2300,Au=2301,_u=2302,rp=2303,sp=2400,op=2401,ap=2402;var py=3200;var Uh=0,my=1,Ei="",fn="srgb",Da="srgb-linear",La="linear",Mt="srgb";var yu=7680;var gy=519,_y=512,yy=513,xy=514,Up=515,vy=516,by=517,Fp=518,kp=519,Sy=35044,Bp=35048;var Vp="300 es",si=2e3,Oa=2001;function fE(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var pE={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pE.Float16Array=Float16Array);function mE(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ey(){let n=Ua("canvas");return n.style.display="block",n}var a_={},ao=null;function zp(...n){let e="THREE."+n.shift();ao?ao("log",e,...n):console.log(e,...n)}function My(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=My(n);let e="THREE."+n.shift();if(ao)ao("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=My(n);let e="THREE."+n.shift();if(ao)ao("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function oi(...n){let e=n.join(" ");e in a_||(a_[e]=!0,He(...n))}function wy(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Ty={[xu]:xu,[bu]:Mu,[Su]:Su,[so]:Eu,[vu]:vu,[Mu]:bu,[wu]:wu,[Eu]:so},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],c_=1234567,no=Math.PI/180,co=180/Math.PI;function hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Hp(n,e){return(n%e+e)%e}function gE(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function _E(n,e,t){return n!==e?(t-n)/(e-n):0}function Ra(n,e,t){return(1-t)*n+t*e}function yE(n,e,t,i){return Ra(n,e,1-Math.exp(-t*i))}function xE(n,e=1){return e-Math.abs(Hp(n,e*2)-e)}function vE(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function bE(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function SE(n,e){return n+Math.floor(Math.random()*(e-n+1))}function EE(n,e){return n+Math.random()*(e-n)}function ME(n){return n*(.5-Math.random())}function wE(n){n!==void 0&&(c_=n);let e=c_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function TE(n){return n*no}function AE(n){return n*co}function IE(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function RE(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function _c(n){return Math.pow(2,Math.floor(Math.log2(n)))}function CE(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),m=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*m,a*l);break;case"YXY":n.set(c*m,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*m,a*u,a*l);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Gp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ay(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Gp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Iy(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Gp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Fh={DEG2RAD:no,RAD2DEG:co,generateUUID:hs,clamp:Qe,euclideanModulo:Hp,mapLinear:gE,inverseLerp:_E,lerp:Ra,damp:yE,pingpong:xE,smoothstep:vE,smootherstep:bE,randInt:SE,randFloat:EE,randFloatSpread:ME,seededRandom:wE,degToRad:TE,radToDeg:AE,isPowerOfTwo:IE,ceilPowerOfTwo:RE,floorPowerOfTwo:_c,setQuaternionFromProperEuler:CE,normalize:Iy,denormalize:Ay},he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],m=s[o+1],g=s[o+2],x=s[o+3];if(h!==x||c!==d||l!==m||u!==g){let _=c*d+l*m+u*g+h*x;_<0&&(d=-d,m=-m,g=-g,x=-x,_=-_);let f=1-a;if(_<.9995){let E=Math.acos(_),P=Math.sin(E);f=Math.sin(f*E)/P,a=Math.sin(a*E)/P,c=c*f+d*a,l=l*f+m*a,u=u*f+g*a,h=h*f+x*a}else{c=c*f+d*a,l=l*f+m*a,u=u*f+g*a,h=h*f+x*a;let E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],d=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*m-l*d,e[t+1]=c*g+u*d+l*h-a*m,e[t+2]=l*g+u*m+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),d=c(i/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h-d*m*g;break;case"YXZ":this._x=d*u*h+l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h+d*m*g;break;case"ZXY":this._x=d*u*h-l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h-d*m*g;break;case"ZYX":this._x=d*u*h-l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h+d*m*g;break;case"YZX":this._x=d*u*h+l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h-d*m*g;break;case"XZY":this._x=d*u*h-l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h+d*m*g;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(l_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(l_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Nf.copy(this).projectOnVector(e),this.sub(Nf)}reflect(e){return this.sub(Nf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nf=new L,l_=new Ln,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],m=i[5],g=i[8],x=r[0],_=r[3],f=r[6],E=r[1],P=r[4],w=r[7],N=r[2],I=r[5],p=r[8];return s[0]=o*x+a*E+c*N,s[3]=o*_+a*P+c*I,s[6]=o*f+a*w+c*p,s[1]=l*x+u*E+h*N,s[4]=l*_+u*P+h*I,s[7]=l*f+u*w+h*p,s[2]=d*x+m*E+g*N,s[5]=d*_+m*P+g*I,s[8]=d*f+m*w+g*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,m=l*s-o*c,g=t*h+i*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=m*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Df.makeScale(e,t)),this}rotate(e){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Df.makeRotation(-e)),this}translate(e,t){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Df.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Df=new je,u_=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),h_=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function PE(){let n={enabled:!0,workingColorSpace:Da,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=Zi(r.r),r.g=Zi(r.g),r.b=Zi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=io(r.r),r.g=io(r.g),r.b=io(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ei?La:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Da]:{primaries:e,whitePoint:i,transfer:La,toXYZ:u_,fromXYZ:h_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:u_,fromXYZ:h_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}var ht=PE();function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function io(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gs,Iu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gs===void 0&&(Gs=Ua("canvas")),Gs.width=e.width,Gs.height=e.height;let r=Gs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ua("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Zi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zi(t[i]/255)*255):t[i]=Zi(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},NE=0,lo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:NE++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Lf(r[o].image)):s.push(Lf(r[o]))}else s=Lf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Lf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Iu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var DE=0,Of=new L,Hn=class n extends _i{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Di,r=Di,s=mn,o=vi,a=Si,c=ti,l=n.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:DE++}),this.uuid=hs(),this.name="",this.source=new lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Of).x}get height(){return this.source.getSize(Of).y}get depth(){return this.source.getSize(Of).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ap)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oo:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case Tu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oo:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case Tu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Ap;Hn.DEFAULT_ANISOTROPY=1;var wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],m=c[5],g=c[9],x=c[2],_=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-_)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+_)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(l+1)/2,w=(m+1)/2,N=(f+1)/2,I=(u+d)/4,p=(h+x)/4,y=(g+_)/4;return P>w&&P>N?P<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(P),r=I/i,s=p/i):w>N?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=I/r,s=y/r):N<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),i=p/s,r=y/s),this.set(i,r,s,t),this}let E=Math.sqrt((_-g)*(_-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(_-g)/E,this.y=(h-x)/E,this.z=(d-u)/E,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ru=class extends _i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Hn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new lo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Ru{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fa=class extends Hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cu=class extends Hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,c,l,u,h,d,m,g,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,d,m,g,x,_)}set(e,t,i,r,s,o,a,c,l,u,h,d,m,g,x,_){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=g,f[11]=x,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Ws.setFromMatrixColumn(e,0).length(),s=1/Ws.setFromMatrixColumn(e,1).length(),o=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,m=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,m=c*h,g=l*u,x=l*h;t[0]=d+x*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,m=c*h,g=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,m=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-m,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(LE,e,OE)}lookAt(e,t,i){let r=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),_r.crossVectors(i,Kn),_r.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),_r.crossVectors(i,Kn)),_r.normalize(),Bl.crossVectors(Kn,_r),r[0]=_r.x,r[4]=Bl.x,r[8]=Kn.x,r[1]=_r.y,r[5]=Bl.y,r[9]=Kn.y,r[2]=_r.z,r[6]=Bl.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],m=i[13],g=i[2],x=i[6],_=i[10],f=i[14],E=i[3],P=i[7],w=i[11],N=i[15],I=r[0],p=r[4],y=r[8],b=r[12],S=r[1],T=r[5],R=r[9],v=r[13],k=r[2],B=r[6],q=r[10],z=r[14],Q=r[3],X=r[7],ee=r[11],fe=r[15];return s[0]=o*I+a*S+c*k+l*Q,s[4]=o*p+a*T+c*B+l*X,s[8]=o*y+a*R+c*q+l*ee,s[12]=o*b+a*v+c*z+l*fe,s[1]=u*I+h*S+d*k+m*Q,s[5]=u*p+h*T+d*B+m*X,s[9]=u*y+h*R+d*q+m*ee,s[13]=u*b+h*v+d*z+m*fe,s[2]=g*I+x*S+_*k+f*Q,s[6]=g*p+x*T+_*B+f*X,s[10]=g*y+x*R+_*q+f*ee,s[14]=g*b+x*v+_*z+f*fe,s[3]=E*I+P*S+w*k+N*Q,s[7]=E*p+P*T+w*B+N*X,s[11]=E*y+P*R+w*q+N*ee,s[15]=E*b+P*v+w*z+N*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],m=e[14],g=e[3],x=e[7],_=e[11],f=e[15],E=c*m-l*d,P=a*m-l*h,w=a*d-c*h,N=o*m-l*u,I=o*d-c*u,p=o*h-a*u;return t*(x*E-_*P+f*w)-i*(g*E-_*N+f*I)+r*(g*P-x*N+f*p)-s*(g*w-x*I+_*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],m=e[11],g=e[12],x=e[13],_=e[14],f=e[15],E=t*a-i*o,P=t*c-r*o,w=t*l-s*o,N=i*c-r*a,I=i*l-s*a,p=r*l-s*c,y=u*x-h*g,b=u*_-d*g,S=u*f-m*g,T=h*_-d*x,R=h*f-m*x,v=d*f-m*_,k=E*v-P*R+w*T+N*S-I*b+p*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/k;return e[0]=(a*v-c*R+l*T)*B,e[1]=(r*R-i*v-s*T)*B,e[2]=(x*p-_*I+f*N)*B,e[3]=(d*I-h*p-m*N)*B,e[4]=(c*S-o*v-l*b)*B,e[5]=(t*v-r*S+s*b)*B,e[6]=(_*w-g*p-f*P)*B,e[7]=(u*p-d*w+m*P)*B,e[8]=(o*R-a*S+l*y)*B,e[9]=(i*S-t*R-s*y)*B,e[10]=(g*I-x*w+f*E)*B,e[11]=(h*w-u*I-m*E)*B,e[12]=(a*b-o*T-c*y)*B,e[13]=(t*T-i*b+r*y)*B,e[14]=(x*P-g*N-_*E)*B,e[15]=(u*N-h*P+d*E)*B,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,m=s*u,g=s*h,x=o*u,_=o*h,f=a*h,E=c*l,P=c*u,w=c*h,N=i.x,I=i.y,p=i.z;return r[0]=(1-(x+f))*N,r[1]=(m+w)*N,r[2]=(g-P)*N,r[3]=0,r[4]=(m-w)*I,r[5]=(1-(d+f))*I,r[6]=(_+E)*I,r[7]=0,r[8]=(g+P)*p,r[9]=(_-E)*p,r[10]=(1-(d+x))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ws.set(r[0],r[1],r[2]).length(),a=Ws.set(r[4],r[5],r[6]).length(),c=Ws.set(r[8],r[9],r[10]).length();s<0&&(o=-o),fi.copy(this);let l=1/o,u=1/a,h=1/c;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,t.setFromRotationMatrix(fi),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=si,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),m=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===si)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Oa)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=si,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),m=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===si)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Oa)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ws=new L,fi=new pt,LE=new L(0,0,0),OE=new L(1,1,1),_r=new L,Bl=new L,Kn=new L,d_=new pt,f_=new Ln,Zn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return d_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(d_,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return f_.setFromEuler(this),this.setFromQuaternion(f_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},UE=0,p_=new L,qs=new Ln,$i=new pt,Vl=new L,Ea=new L,FE=new L,kE=new Ln,m_=new L(1,0,0),g_=new L(0,1,0),__=new L(0,0,1),y_={type:"added"},BE={type:"removed"},Xs={type:"childadded",child:null},Uf={type:"childremoved",child:null},Ff=!0,kf=!0,yi=class n extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:UE++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Zn,i=new Ln,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new je}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Ff,this.matrixWorldAutoUpdate=kf,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(m_,e)}rotateY(e){return this.rotateOnAxis(g_,e)}rotateZ(e){return this.rotateOnAxis(__,e)}translateOnAxis(e,t){return p_.copy(e).applyQuaternion(this.quaternion),this.position.add(p_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(m_,e)}translateY(e){return this.translateOnAxis(g_,e)}translateZ(e){return this.translateOnAxis(__,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vl.copy(e):Vl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Ea,Vl,this.up):$i.lookAt(Vl,Ea,this.up),this.quaternion.setFromRotationMatrix($i),r&&($i.extractRotation(r.matrixWorld),qs.setFromRotationMatrix($i),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(y_),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(BE),Uf.child=e,this.dispatchEvent(Uf),Uf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(y_),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,FE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,kE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ff}static set DEFAULT_MATRIX_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ff=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kf=e}};yi.DEFAULT_UP=new L(0,1,0);var zn=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},VE={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let _=t.getJointPose(x,i),f=this._getHandJoint(l,x);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(VE)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ry={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Bf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=Hp(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Bf(o,s,e+1/3),this.g=Bf(o,s,e),this.b=Bf(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=fn){function i(s){s!==void 0&&parseFloat(s)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let i=Ry[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return ht.workingToColorSpace(En.copy(this),e),Math.round(Qe(En.r*255,0,255))*65536+Math.round(Qe(En.g*255,0,255))*256+Math.round(Qe(En.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(En.copy(this),t);let i=En.r,r=En.g,s=En.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=fn){ht.workingToColorSpace(En.copy(this),e);let t=En.r,i=En.g,r=En.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(Zr),pi.s===0&&(pi.h=Zr.h),Zr.s===0&&(Zr.h=pi.h);let i=Ra(pi.h,Zr.h,t),r=Ra(pi.s,Zr.s,t),s=Ra(pi.l,Zr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Xe;Xe.NAMES=Ry;var br=class extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new L,Yi=new L,Vf=new L,ji=new L,$s=new L,Ys=new L,x_=new L,zf=new L,Hf=new L,Gf=new L,Wf=new wt,qf=new wt,Xf=new wt,fo=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),mi.subVectors(e,t),r.cross(mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){mi.subVectors(r,t),Yi.subVectors(i,t),Vf.subVectors(e,t);let o=mi.dot(mi),a=mi.dot(Yi),c=mi.dot(Vf),l=Yi.dot(Yi),u=Yi.dot(Vf),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,m=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ji.x),c.addScaledVector(o,ji.y),c.addScaledVector(a,ji.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Wf.setScalar(0),qf.setScalar(0),Xf.setScalar(0),Wf.fromBufferAttribute(e,t),qf.fromBufferAttribute(e,i),Xf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Wf,s.x),o.addScaledVector(qf,s.y),o.addScaledVector(Xf,s.z),o}static isFrontFacing(e,t,i,r){return mi.subVectors(i,t),Yi.subVectors(e,t),mi.cross(Yi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),mi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;$s.subVectors(r,i),Ys.subVectors(s,i),zf.subVectors(e,i);let c=$s.dot(zf),l=Ys.dot(zf);if(c<=0&&l<=0)return t.copy(i);Hf.subVectors(e,r);let u=$s.dot(Hf),h=Ys.dot(Hf);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector($s,o);Gf.subVectors(e,s);let m=$s.dot(Gf),g=Ys.dot(Gf);if(g>=0&&m<=g)return t.copy(s);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Ys,a);let _=u*g-m*h;if(_<=0&&h-u>=0&&m-g>=0)return x_.subVectors(s,r),a=(h-u)/(h-u+(m-g)),t.copy(r).addScaledVector(x_,a);let f=1/(_+x+d);return o=x*f,a=d*f,t.copy(i).addScaledVector($s,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sr=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(s,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zl.copy(i.boundingBox)),zl.applyMatrix4(e.matrixWorld),this.union(zl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ma),Hl.subVectors(this.max,Ma),js.subVectors(e.a,Ma),Ks.subVectors(e.b,Ma),Js.subVectors(e.c,Ma),!$f(zE,js,Ks,Js,Hl)))return!1;yr.subVectors(Ks,js),xr.subVectors(Js,Ks),Qr.subVectors(js,Js);let t=[0,-yr.z,yr.y,0,-xr.z,xr.y,0,-Qr.z,Qr.y,yr.z,0,-yr.x,xr.z,0,-xr.x,Qr.z,0,-Qr.x,-yr.y,yr.x,0,-xr.y,xr.x,0,-Qr.y,Qr.x,0];return $f(t,js,Ks,Js,Hl)?(Gl.crossVectors(yr,xr),t=[Gl.x,Gl.y,Gl.z],$f(t,js,Ks,Js,Hl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new L,new L,new L,new L,new L,new L,new L,new L],gi=new L,zl=new Sr,js=new L,Ks=new L,Js=new L,yr=new L,xr=new L,Qr=new L,Ma=new L,Hl=new L,Gl=new L,es=new L,zE=[1,0,0,0,1,0,0,0,1];function $f(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){es.fromArray(n,s);let a=r.x*Math.abs(es.x)+r.y*Math.abs(es.y)+r.z*Math.abs(es.z),c=e.dot(es),l=t.dot(es),u=i.dot(es);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Kt=new L,Wl=new he,HE=0,un=class extends _i{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:HE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sy,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?Gp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wl.fromBufferAttribute(this,t),Wl.applyMatrix3(e),this.setXY(t,Wl.x,Wl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ay(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Iy(e,this.array)}};var po=class extends un{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var mo=class extends un{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var dt=class extends un{constructor(e,t,i){super(new Float32Array(e),t,i)}},GE=new Sr,wa=new L,Yf=new L,is=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):GE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(wa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Yf)),this.expandByPoint(wa.copy(e.center).sub(Yf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},WE=0,ri=new pt,jf=new yi,Zs=new L,Jn=new Sr,Ta=new Sr,Pi=new L,ql=new L,Xl=new L,Ot=class n extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:WE++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fE(e)?mo:po)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return jf.lookAt(e),jf.updateMatrix(),this.applyMatrix4(jf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(ql.addVectors(this.boundingBox.min,Jn.min),Xl.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(ql),this.boundingBox.expandByPoint(Xl)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ta.setFromBufferAttribute(a),this.morphTargetsRelative?(ql.addVectors(Jn.min,Ta.min),Xl.addVectors(Jn.max,Ta.max),Jn.expandByPoint(ql),Jn.expandByPoint(Xl)):(Jn.expandByPoint(Ta.min),Jn.expandByPoint(Ta.max))}Jn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Pi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Pi));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Pi.fromBufferAttribute(a,l),c&&(Zs.fromBufferAttribute(e,l),Pi.add(Zs)),r=Math.max(r,i.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let b=0;b<i.count;b++)a[b]=new L,c[b]=new L;let u=new L,h=new L,d=new L,m=new he,g=new he,x=new he,_=new L,f=new L;function E(b,S,T){l[b]=l[S]=l[T]=1,u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,T),m.fromBufferAttribute(s,b),g.fromBufferAttribute(s,S),x.fromBufferAttribute(s,T),h.sub(u),d.sub(u),g.sub(m),x.sub(m);let R=1/(g.x*x.y-x.x*g.y);isFinite(R)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(R),f.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(R),a[b].add(_),a[S].add(_),a[T].add(_),c[b].add(f),c[S].add(f),c[T].add(f))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let b=0,S=P.length;b<S;++b){let T=P[b],R=T.start,v=T.count;for(let k=R,B=Math.min(e.count,R+v);k<B;k+=3)E(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let w=new L,N=new L,I=new L,p=new L;function y(b){I.fromBufferAttribute(r,b),p.copy(I);let S=a[b];w.copy(S),w.sub(I.multiplyScalar(I.dot(S))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),N.crossVectors(p,S);let R=N.dot(c[b])<0?-1:1;o.setXYZW(b,w.x,w.y,w.z,R)}for(let b=0,S=i.count;b<S;++b)l[b]&&y(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let r=new L,s=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),x=e.getX(d+1),_=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,_),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),m=0,g=0;for(let x=0,_=c.length;x<_;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*u;for(let f=0;f<u;f++)d[g++]=l[m++]}return new un(d,u,h)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],m=e(d,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kf=new L,qE=new L,XE=new je,pn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Kf.subVectors(i,t).cross(qE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Kf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||XE.getNormalMatrix(e),r=this.coplanarPoint(Kf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$E=0,Qi=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$E++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=To,this.side=Ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yp,this.blendDst=xp,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yu,this.stencilZFail=yu,this.stencilZPass=yu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new pn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new he().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ji=new L,Jf=new L,$l=new L,Yl=new L,Er=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Jf.copy(e).add(t).multiplyScalar(.5),$l.copy(t).sub(e).normalize(),Yl.copy(this.origin).sub(Jf);let s=e.distanceTo(t)*.5,o=-this.direction.dot($l),a=Yl.dot(this.direction),c=-Yl.dot($l),l=Yl.lengthSq(),u=Math.abs(1-o*o),h,d,m,g;if(u>0)if(h=o*c-a,d=o*a-c,g=s*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,m=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),m=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Jf).addScaledVector($l,d),m}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);let i=Ji.dot(this.direction),r=Ji.dot(Ji)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,m=e.z-o.z,g=t.x-o.x,x=t.y-o.y,_=t.z-o.z,f=i.x-o.x,E=i.y-o.y,P=i.z-o.z,w=Math.abs(c),N=Math.abs(l),I=Math.abs(u),p,y,b,S,T,R,v,k,B,q,z,Q;if(w>=N&&w>=I?(b=c,R=h,B=g,Q=f,c>=0?(p=l,y=u,S=d,T=m,v=x,k=_,q=E,z=P):(p=u,y=l,S=m,T=d,v=_,k=x,q=P,z=E)):N>=I?(b=l,R=d,B=x,Q=E,l>=0?(p=u,y=c,S=m,T=h,v=_,k=g,q=P,z=f):(p=c,y=u,S=h,T=m,v=g,k=_,q=f,z=P)):(b=u,R=m,B=_,Q=P,u>=0?(p=c,y=l,S=h,T=d,v=g,k=x,q=f,z=E):(p=l,y=c,S=d,T=h,v=x,k=g,q=E,z=f)),b===0)return null;let X=p/b,ee=y/b,fe=1/b,Me=S-X*R,Je=T-ee*R,Z=v-X*B,ce=k-ee*B,Te=q-X*Q,Ue=z-ee*Q,pe=Te*ce-Ue*Z,We=Me*Ue-Je*Te,It=Z*Je-ce*Me;if(r){if(pe<0||We<0||It<0)return null}else if((pe<0||We<0||It<0)&&(pe>0||We>0||It>0))return null;let Be=pe+We+It;if(Be===0)return null;let ct=fe*(pe*R+We*B+It*Q);return(Be>0?ct<0:ct>0)?null:this.at(ct/Be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},go=class extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=vp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},v_=new pt,ts=new Er,jl=new is,b_=new L,Kl=new L,Jl=new L,Zl=new L,S_=new L,E_=new L,M_=new L,Ql=new he,eu=new he,tu=new he,Zf=new wt,nu=new wt,w_=new L,iu=new L,tn=class extends yi{constructor(e=new Ot,t=new go){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){nu.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&(Zf.fromBufferAttribute(o[l],t),a?nu.addScaledVector(Zf,h):nu.addScaledVector(Zf.sub(i),h))}i.add(nu)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jl.copy(i.boundingSphere),jl.applyMatrix4(s),ts.copy(e.ray).recast(e.near),!(jl.containsPoint(ts.origin)===!1&&(ts.intersectSphere(jl,b_)===null||ts.origin.distanceToSquared(b_)>(e.far-e.near)**2))&&(v_.copy(s).invert(),ts.copy(e.ray).applyMatrix4(v_),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let _=d[g],f=o[_.materialIndex],E=Math.max(_.start,m.start),P=Math.min(a.count,Math.min(_.start+_.count,m.start+m.count));for(let w=E,N=P;w<N;w+=3){let I=a.getX(w),p=a.getX(w+1),y=a.getX(w+2);r=ru(this,f,e,i,l,u,h,I,p,y),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let _=g,f=x;_<f;_+=3){let E=a.getX(_),P=a.getX(_+1),w=a.getX(_+2);r=ru(this,o,e,i,l,u,h,E,P,w),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let _=d[g],f=o[_.materialIndex],E=Math.max(_.start,m.start),P=Math.min(c.count,Math.min(_.start+_.count,m.start+m.count));for(let w=E,N=P;w<N;w+=3){let I=w,p=w+1,y=w+2;r=ru(this,f,e,i,l,u,h,I,p,y),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let _=g,f=x;_<f;_+=3){let E=_,P=_+1,w=_+2;r=ru(this,o,e,i,l,u,h,E,P,w),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function YE(n,e,t,i,r,s,o,a){let c;if(e.side===Un?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ar,a),c===null)return null;iu.copy(a),iu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(iu);return l<t.near||l>t.far?null:{distance:l,point:iu.clone(),object:n}}function ru(n,e,t,i,r,s,o,a,c,l){n.getVertexAttribute("position",a,Kl),n.getVertexAttribute("position",c,Jl),n.getVertexAttribute("position",l,Zl);let u=YE(n,e,t,i,Kl,Jl,Zl,w_);if(u){let h=new L;fo.getBarycoord(w_,Kl,Jl,Zl,h),r&&(n.getVertexAttribute("uv",a,Ql),n.getVertexAttribute("uv",c,eu),n.getVertexAttribute("uv",l,tu),u.uv=new he().addScaledVector(Ql,h.x).addScaledVector(eu,h.y).addScaledVector(tu,h.z)),s&&(n.getVertexAttribute("uv1",a,Ql),n.getVertexAttribute("uv1",c,eu),n.getVertexAttribute("uv1",l,tu),u.uv1=new he().addScaledVector(Ql,h.x).addScaledVector(eu,h.y).addScaledVector(tu,h.z)),o&&(n.getVertexAttribute("normal",a,S_),n.getVertexAttribute("normal",c,E_),n.getVertexAttribute("normal",l,M_),u.normal=new L().addScaledVector(S_,h.x).addScaledVector(E_,h.y).addScaledVector(M_,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};fo.getNormal(Kl,Jl,Zl,d.normal),u.face=d,u.barycoord=h}return u}var rs=class extends Hn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Vt,u=Vt,h,d){super(null,o,a,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=new is,jE=new he(.5,.5),su=new L,ss=class{constructor(e=new pn,t=new pn,i=new pn,r=new pn,s=new pn,o=new pn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],m=s[7],g=s[8],x=s[9],_=s[10],f=s[11],E=s[12],P=s[13],w=s[14],N=s[15];if(r[0].setComponents(l-o,m-u,f-g,N-E).normalize(),r[1].setComponents(l+o,m+u,f+g,N+E).normalize(),r[2].setComponents(l+a,m+h,f+x,N+P).normalize(),r[3].setComponents(l-a,m-h,f-x,N-P).normalize(),i)r[4].setComponents(c,d,_,w).normalize(),r[5].setComponents(l-c,m-d,f-_,N-w).normalize();else if(r[4].setComponents(l-c,m-d,f-_,N-w).normalize(),t===si)r[5].setComponents(l+c,m+d,f+_,N+w).normalize();else if(t===Oa)r[5].setComponents(c,d,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);let t=jE.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(su.x=r.normal.x>0?e.max.x:e.min.x,su.y=r.normal.y>0?e.max.y:e.min.y,su.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(su)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},T_=new pt,Pu=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];T_.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ss),i[r].setFromProjectionMatrix(T_,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ss),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var os=class extends Qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nu=new L,Du=new L,A_=new pt,Aa=new Er,ou=new is,Qf=new L,I_=new L,Lu=class extends yi{constructor(e=new Ot,t=new os){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Nu.fromBufferAttribute(t,r-1),Du.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Nu.distanceTo(Du);e.setAttribute("lineDistance",new dt(i,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ou.copy(i.boundingSphere),ou.applyMatrix4(r),ou.radius+=s,e.ray.intersectsSphere(ou)===!1)return;A_.copy(r).invert(),Aa.copy(e.ray).applyMatrix4(A_);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=m,_=g-1;x<_;x+=l){let f=u.getX(x),E=u.getX(x+1),P=au(this,e,Aa,c,f,E,x);P&&t.push(P)}if(this.isLineLoop){let x=u.getX(g-1),_=u.getX(m),f=au(this,e,Aa,c,x,_,g-1);f&&t.push(f)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=m,_=g-1;x<_;x+=l){let f=au(this,e,Aa,c,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=au(this,e,Aa,c,g-1,m,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function au(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(Nu.fromBufferAttribute(a,r),Du.fromBufferAttribute(a,s),t.distanceSqToSegment(Nu,Du,Qf,I_)>i)return;Qf.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Qf);if(!(l<e.near||l>e.far))return{distance:l,point:I_.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var R_=new L,C_=new L,_o=class extends Lu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)R_.fromBufferAttribute(t,r),C_.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+R_.distanceTo(C_);e.setAttribute("lineDistance",new dt(i,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ka=class extends Hn{constructor(e=[],t=ir,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var er=class extends Hn{constructor(e,t,i=bi,r,s,o,a=Vt,c=Vt,l,u=Li,h=1){if(u!==Li&&u!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ba=class extends er{constructor(e,t=bi,i=ir,r,s,o=Vt,a=Vt,c,l=Li){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Va=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tr=class n extends Ot{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function g(x,_,f,E,P,w,N,I,p,y,b){let S=w/p,T=N/y,R=w/2,v=N/2,k=I/2,B=p+1,q=y+1,z=0,Q=0,X=new L;for(let ee=0;ee<q;ee++){let fe=ee*T-v;for(let Me=0;Me<B;Me++){let Je=Me*S-R;X[x]=Je*E,X[_]=fe*P,X[f]=k,l.push(X.x,X.y,X.z),X[x]=0,X[_]=0,X[f]=I>0?1:-1,u.push(X.x,X.y,X.z),h.push(Me/p),h.push(1-ee/y),z+=1}}for(let ee=0;ee<y;ee++)for(let fe=0;fe<p;fe++){let Me=d+fe+B*ee,Je=d+fe+B*(ee+1),Z=d+(fe+1)+B*(ee+1),ce=d+(fe+1)+B*ee;c.push(Me,Je,ce),c.push(Je,Z,ce),Q+=6}a.addGroup(m,Q,b),m+=Q,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var za=class n extends Ot{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],m=[],g=0,x=[],_=i/2,f=0;E(),o===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(m,2));function E(){let w=new L,N=new L,I=0,p=(t-e)/i;for(let y=0;y<=s;y++){let b=[],S=y/s,T=S*(t-e)+e;for(let R=0;R<=r;R++){let v=R/r,k=v*c+a,B=Math.sin(k),q=Math.cos(k);N.x=T*B,N.y=-S*i+_,N.z=T*q,h.push(N.x,N.y,N.z),w.set(B,p,q).normalize(),d.push(w.x,w.y,w.z),m.push(v,1-S),b.push(g++)}x.push(b)}for(let y=0;y<r;y++)for(let b=0;b<s;b++){let S=x[b][y],T=x[b+1][y],R=x[b+1][y+1],v=x[b][y+1];(e>0||b!==0)&&(u.push(S,T,v),I+=3),(t>0||b!==s-1)&&(u.push(T,R,v),I+=3)}l.addGroup(f,I,0),f+=I}function P(w){let N=g,I=new he,p=new L,y=0,b=w===!0?e:t,S=w===!0?1:-1;for(let R=1;R<=r;R++)h.push(0,_*S,0),d.push(0,S,0),m.push(.5,.5),g++;let T=g;for(let R=0;R<=r;R++){let k=R/r*c+a,B=Math.cos(k),q=Math.sin(k);p.x=b*q,p.y=_*S,p.z=b*B,h.push(p.x,p.y,p.z),d.push(0,S,0),I.x=B*.5+.5,I.y=q*.5*S+.5,m.push(I.x,I.y),g++}for(let R=0;R<r;R++){let v=N+R,k=T+R;w===!0?u.push(k,k+1,v):u.push(k+1,k,v),y+=3}l.addGroup(f,y,w===!0?1:2),f+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var cu=new L,lu=new L,ep=new L,uu=new fo,Ha=class extends Ot{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(no*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d=new Map,m=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:_,c:f}=uu;if(x.fromBufferAttribute(a,l[0]),_.fromBufferAttribute(a,l[1]),f.fromBufferAttribute(a,l[2]),uu.getNormal(ep),h[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,h[1]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let E=0;E<3;E++){let P=(E+1)%3,w=h[E],N=h[P],I=uu[u[E]],p=uu[u[P]],y=`${w}_${N}`,b=`${N}_${w}`,S=d.get(b);S?(ep.dot(S.normal)<=s&&(m.push(I.x,I.y,I.z),m.push(p.x,p.y,p.z)),d.set(b,null)):d.has(y)||d.set(y,{index0:l[E],index1:l[P],normal:ep.clone()})}}for(let g of d.values())if(g){let{index0:x,index1:_}=g;cu.fromBufferAttribute(a,x),lu.fromBufferAttribute(a,_),m.push(cu.x,cu.y,cu.z),m.push(lu.x,lu.y,lu.z)}this.setAttribute("position",new dt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,m=(o-u)/d;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new he:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,r=[],s=[],o=[],a=new L,c=new pt;for(let m=0;m<=e;m++){let g=m/e;r[m]=this.getTangentAt(g,new L)}s[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qe(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(Qe(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],m*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yo=class extends Qn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*u-m*h+this.aX,l=d*h+m*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ou=class extends yo{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wp(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,m*=u,r(o,a,d,m)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var P_=new L,N_=new L,tp=new Wp,np=new Wp,ip=new Wp,xo=class extends Qn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(N_.subVectors(r[0],r[1]).add(r[0]),l=N_);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(P_.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=P_),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(u),m);x<1e-4&&(x=1),g<1e-4&&(g=x),_<1e-4&&(_=x),tp.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,x,_),np.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,x,_),ip.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,x,_)}else this.curveType==="catmullrom"&&(tp.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),np.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),ip.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(tp.calc(c),np.calc(c),ip.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function D_(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function KE(n,e){let t=1-n;return t*t*e}function JE(n,e){return 2*(1-n)*n*e}function ZE(n,e){return n*n*e}function Ca(n,e,t,i){return KE(n,e)+JE(n,t)+ZE(n,i)}function QE(n,e){let t=1-n;return t*t*t*e}function eM(n,e){let t=1-n;return 3*t*t*n*e}function tM(n,e){return 3*(1-n)*n*n*e}function nM(n,e){return n*n*n*e}function Pa(n,e,t,i,r){return QE(n,e)+eM(n,t)+tM(n,i)+nM(n,r)}var Ga=class extends Qn{constructor(e=new he,t=new he,i=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new he){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,r.x,s.x,o.x,a.x),Pa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uu=class extends Qn{constructor(e=new L,t=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,r.x,s.x,o.x,a.x),Pa(e,r.y,s.y,o.y,a.y),Pa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends Qn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fu=class extends Qn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Qn{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(e,r.x,s.x,o.x),Ca(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Qn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(e,r.x,s.x,o.x),Ca(e,r.y,s.y,o.y),Ca(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(D_(a,c.x,l.x,u.x,h.x),D_(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},cp=Object.freeze({__proto__:null,ArcCurve:Ou,CatmullRomCurve3:xo,CubicBezierCurve:Ga,CubicBezierCurve3:Uu,EllipseCurve:yo,LineCurve:Wa,LineCurve3:Fu,QuadraticBezierCurve:qa,QuadraticBezierCurve3:Xa,SplineCurve:$a}),ku=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cp[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new cp[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ya=class extends ku{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Wa(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new qa(this.currentPoint.clone(),new he(e,t),new he(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Ga(this.currentPoint.clone(),new he(e,t),new he(i,r),new he(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new $a(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new yo(e,t,i,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vo=class extends Ya{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Ya().fromJSON(r))}return this}};function iM(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Cy(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=cM(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let u=a,h=c;for(let d=t;d<r;d+=t){let m=n[d],g=n[d+1];m<a&&(a=m),g<c&&(c=g),m>u&&(u=m),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return ja(s,o,t,a,c,l,0),o}function Cy(n,e,t,i,r){let s;if(r===xM(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=L_(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=L_(o/i|0,n[o],n[o+1],s);return s&&bo(s,s.next)&&(Ja(s),s=s.next),s}function as(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(bo(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Ja(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ja(n,e,t,i,r,s,o){if(!n)return;!o&&s&&fM(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?sM(n,i,r,s):rM(n)){e.push(c.i,n.i,l.i),Ja(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=oM(as(n),e),ja(n,e,t,i,r,s,2)):o===2&&aM(n,e,t,i,r,s):ja(as(n),e,t,i,r,s,1);break}}}function rM(n){let e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),h=Math.min(a,c,l),d=Math.max(r,s,o),m=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=m&&Ia(r,a,s,c,o,l,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sM(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Bt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,d=o.y,m=Math.min(a,c,l),g=Math.min(u,h,d),x=Math.max(a,c,l),_=Math.max(u,h,d),f=lp(m,g,e,t,i),E=lp(x,_,e,t,i),P=n.prevZ,w=n.nextZ;for(;P&&P.z>=f&&w&&w.z<=E;){if(P.x>=m&&P.x<=x&&P.y>=g&&P.y<=_&&P!==r&&P!==o&&Ia(a,u,c,h,l,d,P.x,P.y)&&Bt(P.prev,P,P.next)>=0||(P=P.prevZ,w.x>=m&&w.x<=x&&w.y>=g&&w.y<=_&&w!==r&&w!==o&&Ia(a,u,c,h,l,d,w.x,w.y)&&Bt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;P&&P.z>=f;){if(P.x>=m&&P.x<=x&&P.y>=g&&P.y<=_&&P!==r&&P!==o&&Ia(a,u,c,h,l,d,P.x,P.y)&&Bt(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;w&&w.z<=E;){if(w.x>=m&&w.x<=x&&w.y>=g&&w.y<=_&&w!==r&&w!==o&&Ia(a,u,c,h,l,d,w.x,w.y)&&Bt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function oM(n,e){let t=n;do{let i=t.prev,r=t.next.next;!bo(i,r)&&Ny(i,t,t.next,r)&&Ka(i,r)&&Ka(r,i)&&(e.push(i.i,t.i,r.i),Ja(t),Ja(t.next),t=n=r),t=t.next}while(t!==n);return as(t)}function aM(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gM(o,a)){let c=Dy(o,a);o=as(o,o.next),c=as(c,c.next),ja(o,e,t,i,r,s,0),ja(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function cM(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=Cy(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(mM(l))}r.sort(lM);for(let s=0;s<r.length;s++)t=uM(r[s],t);return t}function lM(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function uM(n,e){let t=hM(n,e);if(!t)return e;let i=Dy(t,n);return as(i,i.next),as(t,t.next)}function hM(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(bo(n,t))return t;do{if(bo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Py(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);Ka(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&dM(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function dM(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function fM(n,e,t,i){let r=n;do r.z===0&&(r.z=lp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,pM(r)}function pM(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function lp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function mM(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Py(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ia(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Py(n,e,t,i,r,s,o,a)}function gM(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!_M(n,e)&&(Ka(n,e)&&Ka(e,n)&&yM(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||bo(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function bo(n,e){return n.x===e.x&&n.y===e.y}function Ny(n,e,t,i){let r=du(Bt(n,e,t)),s=du(Bt(n,e,i)),o=du(Bt(t,i,n)),a=du(Bt(t,i,e));return!!(r!==s&&o!==a||r===0&&hu(n,t,e)||s===0&&hu(n,i,e)||o===0&&hu(t,n,i)||a===0&&hu(t,e,i))}function hu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function du(n){return n>0?1:n<0?-1:0}function _M(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ny(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ka(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function yM(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Dy(n,e){let t=up(n.i,n.x,n.y),i=up(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function L_(n,e,t,i){let r=up(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ja(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function up(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xM(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var hp=class{static triangulate(e,t,i=2){return iM(e,t,i)}},ro=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];O_(e),U_(i,e);let o=e.length;t.forEach(O_);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,U_(i,t[c]);let a=hp.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function O_(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function U_(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Za=class n extends Ot{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Qe(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new L,d=new he,m=new L,g=new L,x=new L,_=0,f=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:_=e[E+1].x-e[E].x,f=e[E+1].y-e[E].y,m.x=f*1,m.y=-_,m.z=f*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:_=e[E+1].x-e[E].x,f=e[E+1].y-e[E].y,m.x=f*1,m.y=-_,m.z=f*0,g.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(g)}for(let E=0;E<=t;E++){let P=i+E*u*r,w=Math.sin(P),N=Math.cos(P);for(let I=0;I<=e.length-1;I++){h.x=e[I].x*w,h.y=e[I].y,h.z=e[I].x*N,o.push(h.x,h.y,h.z),d.x=E/t,d.y=I/(e.length-1),a.push(d.x,d.y);let p=c[3*I+0]*w,y=c[3*I+1],b=c[3*I+0]*N;l.push(p,y,b)}}for(let E=0;E<t;E++)for(let P=0;P<e.length-1;P++){let w=P+E*e.length,N=w,I=w+e.length,p=w+e.length+1,y=w+1;s.push(N,I,y),s.push(p,y,I)}this.setIndex(s),this.setAttribute("position",new dt(o,3)),this.setAttribute("uv",new dt(a,2)),this.setAttribute("normal",new dt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var xi=class n extends Ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,d=t/c,m=[],g=[],x=[],_=[];for(let f=0;f<u;f++){let E=f*d-o;for(let P=0;P<l;P++){let w=P*h-s;g.push(w,-E,0),x.push(0,0,1),_.push(P/a),_.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<a;E++){let P=E+l*f,w=E+l*(f+1),N=E+1+l*(f+1),I=E+1+l*f;m.push(P,w,I),m.push(w,N,I)}this.setIndex(m),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qa=class n extends Ot{constructor(e=new vo([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(s,3)),this.setAttribute("uv",new dt(o,2));function l(u){let h=r.length/3,d=u.extractPoints(t),m=d.shape,g=d.holes;ro.isClockWise(m)===!1&&(m=m.reverse());for(let _=0,f=g.length;_<f;_++){let E=g[_];ro.isClockWise(E)===!0&&(g[_]=E.reverse())}let x=ro.triangulateShape(m,g);for(let _=0,f=g.length;_<f;_++){let E=g[_];m=m.concat(E)}for(let _=0,f=m.length;_<f;_++){let E=m[_];r.push(E.x,E.y,0),s.push(0,0,1),o.push(E.x,E.y)}for(let _=0,f=x.length;_<f;_++){let E=x[_],P=E[0]+h,w=E[1]+h,N=E[2]+h;i.push(P,w,N),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return vM(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function vM(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var ec=class n extends Ot{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new L,d=new L,m=[],g=[],x=[],_=[];for(let f=0;f<=i;f++){let E=[],P=f/i,w=o+P*a,N=e*Math.cos(w),I=Math.sqrt(e*e-N*N),p=0;f===0&&o===0?p=.5/t:f===i&&c===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){let b=y/t,S=r+b*s;h.x=-I*Math.cos(S),h.y=N,h.z=I*Math.sin(S),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),_.push(b+p,1-P),E.push(l++)}u.push(E)}for(let f=0;f<i;f++)for(let E=0;E<t;E++){let P=u[f][E+1],w=u[f][E],N=u[f+1][E],I=u[f+1][E+1];(f!==0||o>0)&&m.push(P,w,I),(f!==i-1||c<Math.PI)&&m.push(w,N,I)}this.setIndex(m),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var tc=class n extends Ot{constructor(e=new Xa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new he,u=new L,h=[],d=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(m,2));function x(){for(let P=0;P<t;P++)_(P);_(s===!1?t:0),E(),f()}function _(P){u=e.getPointAt(P/t,u);let w=o.normals[P],N=o.binormals[P];for(let I=0;I<=r;I++){let p=I/r*Math.PI*2,y=Math.sin(p),b=-Math.cos(p);c.x=b*w.x+y*N.x,c.y=b*w.y+y*N.y,c.z=b*w.z+y*N.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function f(){for(let P=1;P<=t;P++)for(let w=1;w<=r;w++){let N=(r+1)*(P-1)+(w-1),I=(r+1)*P+(w-1),p=(r+1)*P+w,y=(r+1)*(P-1)+w;g.push(N,I,y),g.push(I,p,y)}}function E(){for(let P=0;P<=t;P++)for(let w=0;w<=r;w++)l.x=P/t,l.y=w/r,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new cp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ds(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(F_(r))r.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(F_(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=ds(n[t]);for(let r in i)e[r]=i[r]}return e}function F_(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function bM(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var kh={clone:ds,merge:Mn},SM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,EM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=SM,this.fragmentShader=EM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=bM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new he().fromArray(r.value);break;case"v3":this.uniforms[i].value=new L().fromArray(r.value);break;case"v4":this.uniforms[i].value=new wt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new pt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bu=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},So=class extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nc=class extends So{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Vu=class extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=py,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zu=class extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function fu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Mr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hu=class extends Mr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sp,endingEnd:sp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case op:s=e,a=2*t-i;break;case ap:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case op:o=e,c=2*i-t;break;case ap:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-t)/(r-t),x=g*g,_=x*g,f=-d*_+2*d*x-d*g,E=(1+d)*_+(-1.5-2*d)*x+(-.5+d)*g+1,P=(-1-m)*_+(1.5+m)*x+.5*g,w=m*_-m*x;for(let N=0;N!==a;++N)s[N]=f*o[u+N]+E*o[l+N]+P*o[c+N]+w*o[h+N];return s}},Gu=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[c+d]*u;return s}},Wu=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},qu=class extends Mr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-t)/(r-t),x=1-g;for(let _=0;_!==a;++_)s[_]=o[l+_]*x+o[c+_]*g;return s}let d=a*2,m=e-1;for(let g=0;g!==a;++g){let x=o[l+g],_=o[c+g],f=m*d+g*2,E=h[f],P=h[f+1],w=e*d+g*2,N=u[w],I=u[w+1],p=wM(i,t,E,N,r);s[g]=Ly(p,x,P,I,_)}return s}};function Ly(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function MM(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function wM(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=Ly(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=MM(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var ei=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qs(t,this.TimeBufferType),this.values=Qs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Qs(e.times,Array),values:Qs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),fu(e.settings)&&(i.settings={inTangents:Qs(e.settings.inTangents,Array),outTangents:Qs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Na:t=this.InterpolantFactoryMethodDiscrete;break;case Au:t=this.InterpolantFactoryMethodLinear;break;case _u:t=this.InterpolantFactoryMethodSmooth;break;case rp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Au;case this.InterpolantFactoryMethodSmooth:return _u;case this.InterpolantFactoryMethodBezier:return rp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;fu(this.settings)&&(k_(this.settings.inTangents,e),k_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;fu(this.settings)&&(B_(this.settings.inTangents,e),B_(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){qe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){qe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&mE(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){qe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===_u,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*i,d=h-i,m=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[h+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,fu(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function k_(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function B_(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Au;var wr=class extends ei{constructor(e,t,i){super(e,t,i)}};wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Na;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xu=class extends ei{constructor(e,t,i,r){super(e,t,i,r)}};Xu.prototype.ValueTypeName="color";var $u=class extends ei{constructor(e,t,i,r){super(e,t,i,r)}};$u.prototype.ValueTypeName="number";var Yu=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ln.slerpFlat(s,0,o,l-a,o,l,c);return s}},ic=class extends ei{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Yu(this.times,this.values,this.getValueSize(),e)}};ic.prototype.ValueTypeName="quaternion";ic.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends ei{constructor(e,t,i){super(e,t,i)}};Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Na;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var ju=class extends ei{constructor(e,t,i,r){super(e,t,i,r)}};ju.prototype.ValueTypeName="vector";var Ku=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let m=l[h],g=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Oy=new Ku,Ju=class{constructor(e){this.manager=e!==void 0?e:Oy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ju.DEFAULT_MATERIAL_NAME="__DEFAULT";var pu=new L,mu=new Ln,Ni=new L,rc=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pu,mu,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pu,mu,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(pu,mu,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pu,mu,Ni.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},vr=new L,V_=new he,z_=new he,Dn=class extends rc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return co*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,t){return this.getViewBounds(e,V_,z_),t.subVectors(z_,V_)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(no*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Eo=class extends rc{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var eo=-90,to=1,nr=class extends yi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Dn(eo,to,e,t);r.layers=this.layers,this.add(r);let s=new Dn(eo,to,e,t);s.layers=this.layers,this.add(s);let o=new Dn(eo,to,e,t);o.layers=this.layers,this.add(o);let a=new Dn(eo,to,e,t);a.layers=this.layers,this.add(a);let c=new Dn(eo,to,e,t);c.layers=this.layers,this.add(c);let l=new Dn(eo,to,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Zu=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xp="\\[\\]\\.:\\/",TM=new RegExp("["+Xp+"]","g"),$p="[^"+Xp+"]",AM="[^"+Xp.replace("\\.","")+"]",IM=/((?:WC+[\/:])*)/.source.replace("WC",$p),RM=/(WCOD+)?/.source.replace("WCOD",AM),CM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$p),PM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$p),NM=new RegExp("^"+IM+RM+CM+PM+"$"),DM=["material","materials","bones","map"],gu=["__proto__","constructor","prototype"],dp=class{constructor(e,t,i){let r=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(TM,"")}static parseTrackName(e){let t=NM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);DM.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(gu.includes(i)||gu.includes(t.objectIndex)||gu.includes(r)||gu.includes(s)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=dp;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WP=new Float32Array(1);var H_=new pt,sc=class{constructor(e,t,i=0,r=1/0){this.ray=new Er(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new uo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return H_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(H_),this}intersectObject(e,t=!0,i=[]){return fp(e,this,i,t),i.sort(G_),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)fp(e[r],this,i,t);return i.sort(G_),i}};function G_(n,e){return n.distance-e.distance}function fp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)fp(s[o],e,t,!0)}}var Mo=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var pp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var oc=class extends _i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Yp(n,e,t,i){let r=LM(i);switch(t){case Dp:return n*e;case Op:return n*e/r.components*r.byteLength;case ih:return n*e/r.components*r.byteLength;case Rr:return n*e*2/r.components*r.byteLength;case rh:return n*e*2/r.components*r.byteLength;case Lp:return n*e*3/r.components*r.byteLength;case Si:return n*e*4/r.components*r.byteLength;case sh:return n*e*4/r.components*r.byteLength;case hc:case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fc:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ah:case lh:return Math.max(n,16)*Math.max(e,8)/4;case oh:case ch:return Math.max(n,8)*Math.max(e,8)/2;case uh:case hh:case fh:case ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dh:case mc:case mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case yh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case wh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Th:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ih:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ch:case Ph:case Nh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dh:case Lh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case gc:case Oh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function LM(n){switch(n){case ti:case Rp:return{byteLength:1,components:1};case Io:case Cp:case Fn:return{byteLength:2,components:1};case th:case nh:return{byteLength:2,components:4};case bi:case eh:case Wn:return{byteLength:4,components:1};case Pp:case Np:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ix(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function HM(n){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,d=u.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,u,h),c.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,u){let h=l.array,d=l.updateRanges;if(n.bindBuffer(u,c),d.length===0)n.bufferSubData(u,0,h);else{d.sort(r);let m=0;for(let g=1;g<d.length;g++){let x=d[m],_=d[g];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++m,d[m]=_)}d.length=m+1;for(let g=0,x=d.length;g<x;g++){let _=d[g];n.bufferSubData(u,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:s,remove:o,update:a}}var GM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,WM=`#ifdef USE_ALPHAHASH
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
#endif`,qM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,XM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$M=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,YM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jM=`#ifdef USE_AOMAP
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
#endif`,KM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,JM=`#ifdef USE_BATCHING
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
#endif`,ZM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,QM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ew=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nw=`#ifdef USE_IRIDESCENCE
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
#endif`,iw=`#ifdef USE_BUMPMAP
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
#endif`,rw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ow=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,aw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dw=`#define PI 3.141592653589793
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
} // validated`,fw=`vec3 transformedNormal = objectNormal;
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
#endif`,pw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_w=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yw="gl_FragColor = linearToOutputTexel( gl_FragColor );",xw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vw=`#ifdef USE_ENVMAP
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
#endif`,bw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sw=`#ifdef USE_ENVMAP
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
#endif`,Ew=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mw=`#ifdef USE_ENVMAP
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
#endif`,ww=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Aw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rw=`#ifdef USE_GRADIENTMAP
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
}`,Cw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lw=`#ifdef USE_ANISOTROPY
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
#endif`,Ow=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bw=`PhysicalMaterial material;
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
#endif`,Vw=`uniform sampler2D dfgLUT;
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
}`,zw=`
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
#endif`,Hw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ww=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$w=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zw=`#if defined( USE_POINTS_UV )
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
#endif`,Qw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nT=`#if defined( USE_MORPHCOLORS )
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
#endif`,iT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rT=`#ifdef USE_MORPHTARGETS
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
#endif`,sT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,aT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hT=`#ifdef USE_NORMALMAP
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
#endif`,dT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_T=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ST=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ET=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,MT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,AT=`float getShadowMask() {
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
}`,IT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,RT=`#ifdef USE_SKINNING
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
#endif`,CT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,PT=`#ifdef USE_SKINNING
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
#endif`,NT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,DT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,LT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,OT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,UT=`#ifdef USE_TRANSMISSION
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
#endif`,FT=`#ifdef USE_TRANSMISSION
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
#endif`,kT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,HT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,GT=`uniform sampler2D t2D;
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
}`,WT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qT=`uniform float backgroundBlurriness;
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
}`,XT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$T=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YT=`#include <common>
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
}`,jT=`#if DEPTH_PACKING == 3200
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
}`,KT=`#define DISTANCE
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
}`,JT=`#define DISTANCE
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
}`,ZT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,QT=`uniform sampler2D tEquirect;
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
}`,r1=`#define LAMBERT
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
}`,s1=`#define LAMBERT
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
}`,c1=`#define NORMAL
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
}`,l1=`#define NORMAL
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
}`,u1=`#define PHONG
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
}`,h1=`#define PHONG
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
}`,d1=`#define STANDARD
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
}`,f1=`#define STANDARD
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
}`,_1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,x1=`uniform vec3 color;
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
}`,v1=`uniform float rotation;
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
}`,b1=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:GM,alphahash_pars_fragment:WM,alphamap_fragment:qM,alphamap_pars_fragment:XM,alphatest_fragment:$M,alphatest_pars_fragment:YM,aomap_fragment:jM,aomap_pars_fragment:KM,batching_pars_vertex:JM,batching_vertex:ZM,begin_vertex:QM,beginnormal_vertex:ew,bsdfs:tw,iridescence_fragment:nw,bumpmap_pars_fragment:iw,clipping_planes_fragment:rw,clipping_planes_pars_fragment:sw,clipping_planes_pars_vertex:ow,clipping_planes_vertex:aw,color_fragment:cw,color_pars_fragment:lw,color_pars_vertex:uw,color_vertex:hw,common:dw,defaultnormal_vertex:fw,displacementmap_pars_vertex:pw,displacementmap_vertex:mw,emissivemap_fragment:gw,emissivemap_pars_fragment:_w,colorspace_fragment:yw,colorspace_pars_fragment:xw,envmap_fragment:vw,envmap_common_pars_fragment:bw,envmap_pars_fragment:Sw,envmap_pars_vertex:Ew,envmap_physical_pars_fragment:Lw,envmap_vertex:Mw,fog_vertex:ww,fog_pars_vertex:Tw,fog_fragment:Aw,fog_pars_fragment:Iw,gradientmap_pars_fragment:Rw,lightmap_pars_fragment:Cw,lights_lambert_fragment:Pw,lights_lambert_pars_fragment:Nw,lights_pars_begin:Dw,lights_toon_fragment:Ow,lights_toon_pars_fragment:Uw,lights_phong_fragment:Fw,lights_phong_pars_fragment:kw,lights_physical_fragment:Bw,lights_physical_pars_fragment:Vw,lights_fragment_begin:zw,lights_fragment_maps:Hw,lights_fragment_end:Gw,lightprobes_pars_fragment:Ww,logdepthbuf_fragment:qw,logdepthbuf_pars_fragment:Xw,logdepthbuf_pars_vertex:$w,logdepthbuf_vertex:Yw,map_fragment:jw,map_pars_fragment:Kw,map_particle_fragment:Jw,map_particle_pars_fragment:Zw,metalnessmap_fragment:Qw,metalnessmap_pars_fragment:eT,morphinstance_vertex:tT,morphcolor_vertex:nT,morphnormal_vertex:iT,morphtarget_pars_vertex:rT,morphtarget_vertex:sT,normal_fragment_begin:oT,normal_fragment_maps:aT,normal_pars_fragment:cT,normal_pars_vertex:lT,normal_vertex:uT,normalmap_pars_fragment:hT,clearcoat_normal_fragment_begin:dT,clearcoat_normal_fragment_maps:fT,clearcoat_pars_fragment:pT,iridescence_pars_fragment:mT,opaque_fragment:gT,packing:_T,premultiplied_alpha_fragment:yT,project_vertex:xT,dithering_fragment:vT,dithering_pars_fragment:bT,roughnessmap_fragment:ST,roughnessmap_pars_fragment:ET,shadowmap_pars_fragment:MT,shadowmap_pars_vertex:wT,shadowmap_vertex:TT,shadowmask_pars_fragment:AT,skinbase_vertex:IT,skinning_pars_vertex:RT,skinning_vertex:CT,skinnormal_vertex:PT,specularmap_fragment:NT,specularmap_pars_fragment:DT,tonemapping_fragment:LT,tonemapping_pars_fragment:OT,transmission_fragment:UT,transmission_pars_fragment:FT,uv_pars_fragment:kT,uv_pars_vertex:BT,uv_vertex:VT,worldpos_vertex:zT,background_vert:HT,background_frag:GT,backgroundCube_vert:WT,backgroundCube_frag:qT,cube_vert:XT,cube_frag:$T,depth_vert:YT,depth_frag:jT,distance_vert:KT,distance_frag:JT,equirect_vert:ZT,equirect_frag:QT,linedashed_vert:e1,linedashed_frag:t1,meshbasic_vert:n1,meshbasic_frag:i1,meshlambert_vert:r1,meshlambert_frag:s1,meshmatcap_vert:o1,meshmatcap_frag:a1,meshnormal_vert:c1,meshnormal_frag:l1,meshphong_vert:u1,meshphong_frag:h1,meshphysical_vert:d1,meshphysical_frag:f1,meshtoon_vert:p1,meshtoon_frag:m1,points_vert:g1,points_frag:_1,shadow_vert:y1,shadow_frag:x1,sprite_vert:v1,sprite_frag:b1},fs=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ka(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tr(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:cs});s.uniforms.tEquirect.value=t;let o=new tn(r,s),a=t.minFilter;return t.minFilter===vi&&(t.minFilter=mn),new nr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},zh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nr(1,10,null),this._boxMesh=new tn(new tr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ir||e.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fy(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uy(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hh(n,e,t){return new fs(n,{minFilter:vi,generateMipmaps:e,type:Fn,colorSpace:Da,depthBuffer:t})}function Po(n,e,t){return new gn({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Un,blending:cs,depthTest:!1,depthWrite:!1})}function Uy(n){return Po(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fy(n){return Po(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var S1=256,ky=256,E1=512,Jp=class{constructor(e){this._cubeMapGenerator=new zh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(_c(6/s),16),S1),a=Math.min(2*o,ky),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Hh(o,!1,!1),i.texture.minFilter=mn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=M1());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===ir||e.mapping===Ir?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(_c(r),ky),E1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function M1(){return Po("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Bi={basic:{uniforms:Mn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Mn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Mn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Mn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Mn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Xe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Mn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Mn([be.points,be.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Mn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Mn([be.common,be.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Mn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Mn([be.sprite,be.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Mn([be.common,be.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Mn([be.lights,be.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Bi.physical={uniforms:Mn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Bh={r:0,b:0,g:0},w1=new pt,rx=new je;rx.set(-1,0,0,0,1,0,0,0,1);function T1(n,e,t,i,r,s){let o=new Xe(0),a=r===!0?0:1,c,l,u=null,h=0,d=null,m=new WeakMap,g=null;function x(N){let I=N.isScene===!0?N.background:null;if(I&&I.isTexture){let p=I.mapping;(p===ir||p===Ir||p===lc||p===uc)&&N.backgroundBlurriness>0&&I.isPMREMTexture===!1?I=_(N):I=e.get(I)}return I}function _(N){let I=N.background,p=m.get(N);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(N,p));let y=N.backgroundBlurriness;if(p.texture!==I||p.version!==I.pmremVersion||p.blurriness!==y){let b=I.image;if(!(b&&(I.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;g===null&&(g=new Jp(n)),p.renderTarget=g.fromTexture(I,y,p.renderTarget),p.texture!==I&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),I.addEventListener("dispose",p.onTextureDispose),p.texture=I),p.version=I.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function f(N){let I=!1,p=x(N);p===null?P(o,a):p&&p.isColor&&(P(p,1),I=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(N,I){let p=x(I);p&&p.isCubeTexture?(l===void 0&&(l=new tn(new tr(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:ds(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,b,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(w1.makeRotationFromEuler(I.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rx),l.material.toneMapped=ht.getTransfer(p.colorSpace)!==Mt,(u!==p||h!==p.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=p,h=p.version,d=n.toneMapping),l.layers.enableAll(),N.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new tn(new xi(2,2),new gn({name:"BackgroundMaterial",uniforms:ds(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.toneMapped=ht.getTransfer(p.colorSpace)!==Mt,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||h!==p.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=p,h=p.version,d=n.toneMapping),c.layers.enableAll(),N.unshift(c,c.geometry,c.material,0,0,null))}function P(N,I){N.getRGB(Bh,qp(n)),t.buffers.color.setClear(Bh.r,Bh.g,Bh.b,I,s)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(N,I=1){o.set(N),a=I,P(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(N){a=N,P(o,a)},render:f,addToRenderList:E,dispose:w}}function A1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(T,R,v,k,B){let q=!1,z=h(T,k,v,R);s!==z&&(s=z,l(s.object)),q=m(T,k,v,B),q&&g(T,k,v,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,w(T,R,v,k),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function h(T,R,v,k){let B=k.wireframe===!0,q=i[R.id];q===void 0&&(q={},i[R.id]=q);let z=T.isInstancedMesh===!0?T.id:0,Q=q[z];Q===void 0&&(Q={},q[z]=Q);let X=Q[v.id];X===void 0&&(X={},Q[v.id]=X);let ee=X[B];return ee===void 0&&(ee=d(c()),X[B]=ee),ee}function d(T){let R=[],v=[],k=[];for(let B=0;B<t;B++)R[B]=0,v[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:v,attributeDivisors:k,object:T,attributes:{},index:null}}function m(T,R,v,k){let B=s.attributes,q=R.attributes,z=0,Q=v.getAttributes();for(let X in Q)if(Q[X].location>=0){let fe=B[X],Me=q[X];if(Me===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(Me=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(Me=T.instanceColor)),fe===void 0||fe.attribute!==Me||Me&&fe.data!==Me.data)return!0;z++}return s.attributesNum!==z||s.index!==k}function g(T,R,v,k){let B={},q=R.attributes,z=0,Q=v.getAttributes();for(let X in Q)if(Q[X].location>=0){let fe=q[X];fe===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(fe=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(fe=T.instanceColor));let Me={};Me.attribute=fe,fe&&fe.data&&(Me.data=fe.data),B[X]=Me,z++}s.attributes=B,s.attributesNum=z,s.index=k}function x(){let T=s.newAttributes;for(let R=0,v=T.length;R<v;R++)T[R]=0}function _(T){f(T,0)}function f(T,R){let v=s.newAttributes,k=s.enabledAttributes,B=s.attributeDivisors;v[T]=1,k[T]===0&&(n.enableVertexAttribArray(T),k[T]=1),B[T]!==R&&(n.vertexAttribDivisor(T,R),B[T]=R)}function E(){let T=s.newAttributes,R=s.enabledAttributes;for(let v=0,k=R.length;v<k;v++)R[v]!==T[v]&&(n.disableVertexAttribArray(v),R[v]=0)}function P(T,R,v,k,B,q,z){z===!0?n.vertexAttribIPointer(T,R,v,B,q):n.vertexAttribPointer(T,R,v,k,B,q)}function w(T,R,v,k){x();let B=k.attributes,q=v.getAttributes(),z=R.defaultAttributeValues;for(let Q in q){let X=q[Q];if(X.location>=0){let ee=B[Q];if(ee===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(ee=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(ee=T.instanceColor)),ee!==void 0){let fe=ee.normalized,Me=ee.itemSize,Je=e.get(ee);if(Je===void 0)continue;let Z=Je.buffer,ce=Je.type,Te=Je.bytesPerElement,Ue=ce===n.INT||ce===n.UNSIGNED_INT||ee.gpuType===eh;if(ee.isInterleavedBufferAttribute){let pe=ee.data,We=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,It=ee.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Be=0;Be<X.locationSize;Be++)f(X.location+Be,pe.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Be=0;Be<X.locationSize;Be++)_(X.location+Be);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Be=0;Be<X.locationSize;Be++)P(X.location+Be,Me/X.locationSize,ce,fe,We*Te,(It+Me/X.locationSize*Be)*Te,Ue)}else{if(ee.isInstancedBufferAttribute){for(let pe=0;pe<X.locationSize;pe++)f(X.location+pe,ee.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let pe=0;pe<X.locationSize;pe++)_(X.location+pe);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let pe=0;pe<X.locationSize;pe++)P(X.location+pe,Me/X.locationSize,ce,fe,Me*Te,Me/X.locationSize*pe*Te,Ue)}}else if(z!==void 0){let fe=z[Q];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(X.location,fe);break;case 3:n.vertexAttrib3fv(X.location,fe);break;case 4:n.vertexAttrib4fv(X.location,fe);break;default:n.vertexAttrib1fv(X.location,fe)}}}}E()}function N(){b();for(let T in i){let R=i[T];for(let v in R){let k=R[v];for(let B in k){let q=k[B];for(let z in q)u(q[z].object),delete q[z];delete k[B]}}delete i[T]}}function I(T){if(i[T.id]===void 0)return;let R=i[T.id];for(let v in R){let k=R[v];for(let B in k){let q=k[B];for(let z in q)u(q[z].object),delete q[z];delete k[B]}}delete i[T.id]}function p(T){for(let R in i){let v=i[R];for(let k in v){let B=v[k];if(B[T.id]===void 0)continue;let q=B[T.id];for(let z in q)u(q[z].object),delete q[z];delete B[T.id]}}}function y(T){for(let R in i){let v=i[R],k=T.isInstancedMesh===!0?T.id:0,B=v[k];if(B!==void 0){for(let q in B){let z=B[q];for(let Q in z)u(z[Q].object),delete z[Q];delete B[q]}delete v[k],Object.keys(v).length===0&&delete i[R]}}}function b(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:S,dispose:N,releaseStatesOfGeometry:I,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:_,disableUnusedAttributes:E}}function I1(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let m=0;m<u;m++)d+=l[m];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function R1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(p){return!(p!==Si&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let y=p===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==ti&&p!==Wn&&!y&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(He("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=n.getParameter(n.MAX_SAMPLES),I=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:E,maxVaryings:P,maxFragmentUniforms:w,maxSamples:N,samples:I}}function C1(n){let e=this,t=null,i=0,r=!1,s=!1,o=new pn,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||i!==0||r;return r=d,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,m){let g=h.clippingPlanes,x=h.clipIntersection,_=h.clipShadows,f=n.get(h);if(!r||g===null||g.length===0||s&&!_)s?u(null):l();else{let E=s?0:i,P=E*4,w=f.clippingState||null;c.value=w,w=u(g,d,P,m);for(let N=0;N!==P;++N)w[N]=t[N];f.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,m,g){let x=h!==null?h.length:0,_=null;if(x!==0){if(_=c.value,g!==!0||_===null){let f=m+x*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(_===null||_.length<f)&&(_=new Float32Array(f));for(let P=0,w=m;P!==x;++P,w+=4)o.copy(h[P]).applyMatrix4(E,a),o.normal.toArray(_,w),_[w+3]=o.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}var By=256,P1=3,N1=20,sx=256,ox=16,D1=3,L1=new L,O1=new Xe,Co=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=L1}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(O1));let _=new nr(i,r,u);return _.position.copy(a),_.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(By,_c(e))}_fromTexture(e,t){e.mapping===ir||e.mapping===Ir?this._setSize(e.image.length===0?By:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Hh(e,!1,!1),i=Math.log2(e)-P1;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=U1(),this._integrationMaterial=F1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ox);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-D1)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(sx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=k1());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function U1(){return Po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sx}u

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
	`)}function F1(){return Po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ox}},`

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
	`)}function k1(){return Po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N1}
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
	`)}function B1(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,m=!1){return d==null?null:m?o(d):s(d)}function s(d){if(d&&d.isTexture){let m=d.mapping;if(m===lc||m===uc)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new fs(g.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,g=m===lc||m===uc,x=m===ir||m===Ir;if(g||x){let _=t.get(d),f=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Co(n)),_=g?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{let E=d.image;return g&&E&&E.height>0||x&&E&&c(E)?(i===null&&(i=new Co(n)),_=g?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",u),_.texture):null}}}return d}function a(d,m){return m===lc?d.mapping=ir:m===uc&&(d.mapping=Ir),d}function c(d){let m=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&m++;return m===g}function l(d){let m=d.target;m.removeEventListener("dispose",l);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(d){let m=d.target;m.removeEventListener("dispose",u);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function V1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&oi("WebGLRenderer: "+i+" extension not supported."),r}}}function z1(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);let x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let _ in x)e.update(x[_],n.ARRAY_BUFFER)}function h(g){let x=g.index,_=g.attributes.position,f=0;if(_===void 0)return;let E=x!==null?x.count:_.count-1,P=_.count>=65535?mo:po,w=new P(Math.ceil(E/3)*6,1),N=w.array;if(x!==null){let p=x.array;f=x.version;for(let y=0,b=0;y<E;y+=3){let S=p[y+0],T=p[y+1],R=p[y+2];N[b++]=S,N[b++]=T,N[b++]=T,N[b++]=R,N[b++]=R,N[b++]=S}}else{f=_.version;for(let p=0,y=0;p<E;p+=3){let b=p+0,S=p+1,T=p+2;N[y++]=b,N[y++]=S,N[y++]=S,N[y++]=T,N[y++]=T,N[y++]=b}}w.version=f;let I=s.get(g);I&&e.remove(I),s.set(g,w)}function d(g){let x=s.get(g);if(x){let _=g.index;_!==null&&x.version<_.version&&h(g)}else h(g);return s.get(g)}function m(){for(let g in r){let x=r[g].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:d,dispose:m}}function H1(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function l(h,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,h*o,m),t.update(d,i,m))}function u(h,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,m);let x=0;for(let _=0;_<m;_++)x+=d[_];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function G1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:qe("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function W1(n,e,t){let i=new WeakMap,r=new wt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let b=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],P=0;m===!0&&(P=1),g===!0&&(P=2),x===!0&&(P=3);let w=a.attributes.position.count*P,N=1;w>e.maxTextureSize&&(N=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let I=new Float32Array(w*N*4*h),p=new Fa(I,w,N,h);p.type=Wn,p.needsUpdate=!0;let y=P*4;for(let S=0;S<h;S++){let T=_[S],R=f[S],v=E[S],k=w*N*4*S;for(let B=0;B<T.count;B++){let q=B*y;m===!0&&(r.fromBufferAttribute(T,B),I[k+q+0]=r.x,I[k+q+1]=r.y,I[k+q+2]=r.z,I[k+q+3]=0),g===!0&&(r.fromBufferAttribute(R,B),I[k+q+4]=r.x,I[k+q+5]=r.y,I[k+q+6]=r.z,I[k+q+7]=0),x===!0&&(r.fromBufferAttribute(v,B),I[k+q+8]=r.x,I[k+q+9]=r.y,I[k+q+10]=r.z,I[k+q+11]=v.itemSize===4?r.w:1)}}d={count:h,texture:p,size:new he(w,N)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function q1(n,e,t,i,r){let s=new WeakMap;function o(l){let u=r.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return d}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var X1={[bp]:"LINEAR_TONE_MAPPING",[Sp]:"REINHARD_TONE_MAPPING",[Ep]:"CINEON_TONE_MAPPING",[Ao]:"ACES_FILMIC_TONE_MAPPING",[wp]:"AGX_TONE_MAPPING",[Tp]:"NEUTRAL_TONE_MAPPING",[Mp]:"CUSTOM_TONE_MAPPING"};function $1(n,e,t,i,r,s){let o=new On(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Ot;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));let h=new Bu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new tn(u,h),m=new Eo(-1,1,1,-1,0,1),g=null,x=null,_=!1,f,E=null,P=[],w=!1,N=performance.now();this.setSize=function(I,p){o.setSize(I,p),a!==null&&a.setSize(I,p),c!==null&&c.setSize(I,p);for(let y=0;y<P.length;y++){let b=P[y];b.setSize&&b.setSize(I,p)}},this.setEffects=function(I){P=I,w=P.length>0&&P[0].isRenderPass===!0;let p=o.width,y=o.height;P.length>0&&a===null&&(a=new On(p,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),c=new On(p,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&P.some(S=>S.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new er(p,y),s===!0&&(l.format=Fi,l.type=us)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let S=0;S<P.length;S++){let T=P[S];T.setSize&&T.setSize(p,y),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(I,p){if(_||I.toneMapping===Gn&&P.length===0)return!1;if(E=p,p!==null){let y=p.width,b=p.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return w===!1&&I.setRenderTarget(o),f=I.toneMapping,I.toneMapping=Gn,!0},this.hasRenderPass=function(){return w},this.end=function(I){I.toneMapping=f,_=!0;let p=performance.now(),y=(p-N)/1e3;N=p;let b=o,S=a;for(let T=0;T<P.length;T++){let R=P[T];R.enabled!==!1&&(R.render(I,S,b,y),R.needsSwap!==!1&&(b=S,S=S===a?c:a))}if(g!==I.outputColorSpace||x!==I.toneMapping){g=I.outputColorSpace,x=I.toneMapping,h.defines={},ht.getTransfer(g)===Mt&&(h.defines.SRGB_TRANSFER="");let T=X1[x];T&&(h.defines[T]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,I.setRenderTarget(E),I.render(d,m),E=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var ax=new Hn,cx=new er(1,1),lx=new Ba(1),ux=new Fa,hx=new Cu,dx=new ka,Vy=[],zy=[],Hy=new Float32Array(16),Gy=new Float32Array(9),Wy=new Float32Array(4);function No(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Vy[r];if(s===void 0&&(s=new Float32Array(r),Vy[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wh(n,e){let t=zy[e];t===void 0&&(t=new Int32Array(e),zy[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Y1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function j1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function K1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function J1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function Z1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Wy.set(i),n.uniformMatrix2fv(this.addr,!1,Wy),rn(t,i)}}function Q1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Gy.set(i),n.uniformMatrix3fv(this.addr,!1,Gy),rn(t,i)}}function eA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Hy.set(i),n.uniformMatrix4fv(this.addr,!1,Hy),rn(t,i)}}function tA(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function nA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function iA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function rA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function sA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function oA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function aA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function cA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function qh(n){return n.version===0&&(n.compareFunction=kp,n.needsUpdate=!0),n}function lA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=qh(cx):s=ax,t.setTexture2D(e||s,r)}function uA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||hx,r)}function hA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=qh(lx):s=dx,t.setTextureCube(e||s,r)}function dA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ux,r)}function fA(n){switch(n){case 5126:return Y1;case 35664:return j1;case 35665:return K1;case 35666:return J1;case 35674:return Z1;case 35675:return Q1;case 35676:return eA;case 5124:case 35670:return tA;case 35667:case 35671:return nA;case 35668:case 35672:return iA;case 35669:case 35673:return rA;case 5125:return sA;case 36294:return oA;case 36295:return aA;case 36296:return cA;case 35678:case 36198:case 36298:case 36306:case 35682:return lA;case 35679:case 36299:case 36307:return uA;case 35680:case 36300:case 36308:case 36293:return hA;case 36289:case 36303:case 36311:case 36292:return dA}}function pA(n,e){n.uniform1fv(this.addr,e)}function mA(n,e){let t=No(e,this.size,2);n.uniform2fv(this.addr,t)}function gA(n,e){let t=No(e,this.size,3);n.uniform3fv(this.addr,t)}function _A(n,e){let t=No(e,this.size,4);n.uniform4fv(this.addr,t)}function yA(n,e){let t=No(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xA(n,e){let t=No(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function vA(n,e){let t=No(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function bA(n,e){n.uniform1iv(this.addr,e)}function SA(n,e){n.uniform2iv(this.addr,e)}function EA(n,e){n.uniform3iv(this.addr,e)}function MA(n,e){n.uniform4iv(this.addr,e)}function wA(n,e){n.uniform1uiv(this.addr,e)}function TA(n,e){n.uniform2uiv(this.addr,e)}function AA(n,e){n.uniform3uiv(this.addr,e)}function IA(n,e){n.uniform4uiv(this.addr,e)}function RA(n,e,t){let i=this.cache,r=e.length,s=Wh(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=qh(cx):o=ax;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function CA(n,e,t){let i=this.cache,r=e.length,s=Wh(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||hx,s[o])}function PA(n,e,t){let i=this.cache,r=e.length,s=Wh(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=qh(lx):o=dx;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function NA(n,e,t){let i=this.cache,r=e.length,s=Wh(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ux,s[o])}function DA(n){switch(n){case 5126:return pA;case 35664:return mA;case 35665:return gA;case 35666:return _A;case 35674:return yA;case 35675:return xA;case 35676:return vA;case 5124:case 35670:return bA;case 35667:case 35671:return SA;case 35668:case 35672:return EA;case 35669:case 35673:return MA;case 5125:return wA;case 36294:return TA;case 36295:return AA;case 36296:return IA;case 35678:case 36198:case 36298:case 36306:case 35682:return RA;case 35679:case 36299:case 36307:return CA;case 35680:case 36300:case 36308:case 36293:return PA;case 36289:case 36303:case 36311:case 36292:return NA}}var Zp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fA(t.type)}},Qp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=DA(t.type)}},em=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},jp=/(\w+)(\])?(\[|\.)?/g;function qy(n,e){n.seq.push(e),n.map[e.id]=e}function LA(n,e,t){let i=n.name,r=i.length;for(jp.lastIndex=0;;){let s=jp.exec(i),o=jp.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){qy(t,l===void 0?new Zp(a,n,e):new Qp(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new em(a),qy(t,h)),t=h}}}var Ro=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);LA(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Xy(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var OA=37297,UA=0;function FA(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var $y=new je;function kA(n){ht._getMatrix($y,ht.workingColorSpace,n);let e=`mat3( ${$y.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case La:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yy(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+FA(n.getShaderSource(e),a)}else return s}function BA(n,e){let t=kA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var VA={[bp]:"Linear",[Sp]:"Reinhard",[Ep]:"Cineon",[Ao]:"ACESFilmic",[wp]:"AgX",[Tp]:"Neutral",[Mp]:"Custom"};function zA(n,e){let t=VA[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vh=new L;function HA(){ht.getLuminanceCoefficients(Vh);let n=Vh.x.toFixed(4),e=Vh.y.toFixed(4),t=Vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xc).join(`
`)}function WA(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qA(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xc(n){return n!==""}function jy(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ky(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var XA=/^[ \t]*#include +<([\w\d./]+)>/gm;function tm(n){return n.replace(XA,$A)}function $A(n,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tm(t)}var YA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jy(n){return n.replace(YA,jA)}function jA(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zy(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var KA={[ac]:"SHADOWMAP_TYPE_PCF",[wo]:"SHADOWMAP_TYPE_VSM"};function JA(n){return KA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ZA={[Ir]:"ENVMAP_MODE_REFRACTION"};function QA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ZA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eI={[vp]:"ENVMAP_BLENDING_MULTIPLY",[hy]:"ENVMAP_BLENDING_MIX",[dy]:"ENVMAP_BLENDING_ADD"};function tI(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":eI[n.combine]||"ENVMAP_BLENDING_NONE"}function nI(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=JA(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=QA(t),h=tI(t),d=GA(t),m=WA(s),g=r.createProgram(),x,_,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xc).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xc).join(`
`),_.length>0&&(_+=`
`)):(x=[Zy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xc).join(`
`),_=[Zy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?rt.tonemapping_pars_fragment:"",t.toneMapping!==Gn?zA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,BA("linearToOutputTexel",t.outputColorSpace),HA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xc).join(`
`)),o=tm(o),o=jy(o,t),o=Ky(o,t),a=tm(a),a=jy(a,t),a=Ky(a,t),o=Jy(o),a=Jy(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",t.glslVersion===Vp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let E=f+x+o,P=f+_+a,w=Xy(r,r.VERTEX_SHADER,E),N=Xy(r,r.FRAGMENT_SHADER,P);r.attachShader(g,w),r.attachShader(g,N),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function I(S){if(n.debug.checkShaderErrors){let T=r.getProgramInfoLog(g)||"",R=r.getShaderInfoLog(w)||"",v=r.getShaderInfoLog(N)||"",k=T.trim(),B=R.trim(),q=v.trim(),z=!0,Q=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,w,N);else{let X=Yy(r,w,"vertex"),ee=Yy(r,N,"fragment");qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+k+`
`+X+`
`+ee)}else k!==""?He("WebGLProgram: Program Info Log:",k):(B===""||q==="")&&(Q=!1);Q&&(S.diagnostics={runnable:z,programLog:k,vertexShader:{log:B,prefix:x},fragmentShader:{log:q,prefix:_}})}r.deleteShader(w),r.deleteShader(N),p=new Ro(r,g),y=qA(r,g)}let p;this.getUniforms=function(){return p===void 0&&I(this),p};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(g,OA)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=UA++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=N,this}var iI=0,nm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new im(e),t.set(e,i)),i}},im=class{constructor(e){this.id=iI++,this.code=e,this.usedTimes=0}};function rI(n){return n===Rr||n===mc||n===gc}function sI(n,e,t,i,r,s){let o=new uo,a=new nm,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return c.add(p),p===0?"uv":`uv${p}`}function g(p,y,b,S,T,R){let v=S.fog,k=T.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?S.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||B,q),Q=d[p.type],X=i.precision;p.precision!==null&&(X=i.getMaxPrecision(p.precision),X!==p.precision&&He("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let ee=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,fe=ee!==void 0?ee.length:0,Me=0;k.morphAttributes.position!==void 0&&(Me=1),k.morphAttributes.normal!==void 0&&(Me=2),k.morphAttributes.color!==void 0&&(Me=3);let Je,Z,ce,Te;if(Q){let ge=Bi[Q];Je=ge.vertexShader,Z=ge.fragmentShader}else{Je=p.vertexShader,Z=p.fragmentShader;let ge=a.getVertexShaderStage(p),Ze=a.getFragmentShaderStage(p);a.update(p,ge,Ze),ce=ge.id,Te=Ze.id}let Ue=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),We=T.isInstancedMesh===!0,It=T.isBatchedMesh===!0,Be=!!p.map,ct=!!p.matcap,vt=!!z,tt=vt&&z.isPMREMTexture===!0,Ve=!!p.aoMap,ve=!!p.lightMap,we=!!p.bumpMap&&p.wireframe===!1,Pe=!!p.normalMap,lt=!!p.displacementMap,Ce=!!p.emissiveMap,mt=!!p.metalnessMap,nt=!!p.roughnessMap,ot=p.anisotropy>0,U=p.clearcoat>0,$t=p.diffuseRoughness>0,se=p.dispersion>0,Ae=p.retroreflectivity>0,ie=p.iridescence>0,st=p.sheen>0,Se=p.transmission>0,W=ot&&!!p.anisotropyMap,C=U&&!!p.clearcoatMap,M=U&&!!p.clearcoatNormalMap,O=U&&!!p.clearcoatRoughnessMap,Y=$t&&!!p.diffuseRoughnessMap,j=ie&&!!p.iridescenceMap,re=ie&&!!p.iridescenceThicknessMap,de=st&&!!p.sheenColorMap,K=st&&!!p.sheenRoughnessMap,J=!!p.specularMap,le=!!p.specularColorMap,me=!!p.specularIntensityMap,D=Se&&!!p.transmissionMap,G=Se&&!!p.thicknessMap,te=!!p.gradientMap,oe=!!p.alphaMap,ue=p.alphaTest>0,ae=!!p.alphaHash,ke=!!p.extensions,ne=Gn;p.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ne=n.toneMapping);let $e=tt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ne={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:Je,fragmentShader:Z,defines:p.defines,customVertexShaderID:ce,customFragmentShaderID:Te,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:It,batchingColor:It&&T._colorsTexture!==null,instancing:We,instancingColor:We&&T.instanceColor!==null,instancingMorph:We&&T.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Be,matcap:ct,envMap:vt,envMapMode:vt&&z.mapping,envMapPMREM:tt,envMapMaxLod:tt?$e.length-1:null,envMapSize:tt?$e[0].width:null,aoMap:Ve,lightMap:ve,bumpMap:we,normalMap:Pe,displacementMap:lt,emissiveMap:Ce,normalMapObjectSpace:Pe&&p.normalMapType===my,normalMapTangentSpace:Pe&&p.normalMapType===Uh,packedNormalMap:Pe&&p.normalMapType===Uh&&rI(p.normalMap.format),metalnessMap:mt,roughnessMap:nt,anisotropy:ot,anisotropyMap:W,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:O,diffuseRoughness:$t,diffuseRoughnessMap:Y,dispersion:se,retroreflection:Ae,iridescence:ie,iridescenceMap:j,iridescenceThicknessMap:re,sheen:st,sheenColorMap:de,sheenRoughnessMap:K,specularMap:J,specularColorMap:le,specularIntensityMap:me,transmission:Se,transmissionMap:D,thicknessMap:G,gradientMap:te,opaque:p.transparent===!1&&p.blending===To&&p.alphaToCoverage===!1,alphaMap:oe,alphaTest:ue,alphaHash:ae,combine:p.combine,mapUv:Be&&m(p.map.channel),aoMapUv:Ve&&m(p.aoMap.channel),lightMapUv:ve&&m(p.lightMap.channel),bumpMapUv:we&&m(p.bumpMap.channel),normalMapUv:Pe&&m(p.normalMap.channel),displacementMapUv:lt&&m(p.displacementMap.channel),emissiveMapUv:Ce&&m(p.emissiveMap.channel),metalnessMapUv:mt&&m(p.metalnessMap.channel),roughnessMapUv:nt&&m(p.roughnessMap.channel),anisotropyMapUv:W&&m(p.anisotropyMap.channel),clearcoatMapUv:C&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:re&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:de&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(p.sheenRoughnessMap.channel),specularMapUv:J&&m(p.specularMap.channel),specularColorMapUv:le&&m(p.specularColorMap.channel),specularIntensityMapUv:me&&m(p.specularIntensityMap.channel),transmissionMapUv:D&&m(p.transmissionMap.channel),thicknessMapUv:G&&m(p.thicknessMap.channel),alphaMapUv:oe&&m(p.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Pe||ot),vertexNormals:!!k.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!k.attributes.uv&&(Be||oe),fog:!!v,useFog:p.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||k.attributes.normal===void 0&&Pe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Me,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(ge=>ge.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Be&&p.map.isVideoTexture===!0&&ht.getTransfer(p.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ce&&p.emissiveMap.isVideoTexture===!0&&ht.getTransfer(p.emissiveMap.colorSpace)===Mt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ai,flipSided:p.side===Un,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ke&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&p.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function x(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let b in p.defines)y.push(b),y.push(p.defines[b]);return p.isRawShaderMaterial===!1&&(_(y,p),f(y,p)),y.push(p.customProgramCacheKey),y.join()}function _(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function f(p,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function E(p){let y=d[p.type],b;if(y){let S=Bi[y];b=kh.clone(S.uniforms)}else b=p.uniforms;return b}function P(p,y){let b=u.get(y);return b!==void 0?++b.usedTimes:(b=new nI(n,y,p,r),l.push(b),u.set(y,b)),b}function w(p){if(--p.usedTimes===0){let y=l.indexOf(p);l[y]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function N(p){a.remove(p)}function I(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:E,acquireProgram:P,releaseProgram:w,releaseShaderCache:N,programs:l,dispose:I}}function oI(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function aI(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Qy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ex(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,g,x,_,f){let E=n[e];return E===void 0?(E={id:d.id,object:d,geometry:m,material:g,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:_,group:f},n[e]=E):(E.id=d.id,E.object=d,E.geometry=m,E.material=g,E.materialVariant=o(d),E.groupOrder=x,E.renderOrder=d.renderOrder,E.z=_,E.group=f),e++,E}function c(d,m,g,x,_,f,E){E.reversedDepth===!0&&(_=-_);let P=a(d,m,g,x,_,f);g.transmission>0?i.push(P):g.transparent===!0?r.push(P):t.push(P)}function l(d,m,g,x,_,f){let E=a(d,m,g,x,_,f);g.transmission>0?i.unshift(E):g.transparent===!0?r.unshift(E):t.unshift(E)}function u(d,m){t.length>1&&t.sort(d||aI),i.length>1&&i.sort(m||Qy),r.length>1&&r.sort(m||Qy)}function h(){for(let d=e,m=n.length;d<m;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:h,sort:u}}function cI(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new ex,n.set(i,[o])):r>=s.length?(o=new ex,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function lI(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Xe};break;case"SpotLight":t={position:new L,direction:new L,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function uI(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var hI=0;function dI(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function fI(n){let e=new lI,t=uI(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new L,s=new pt,o=new pt;function a(l){let u=0,h=0,d=0,m=0,g=0,x=0,_=0,f=0,E=0,P=0,w=0,N=0,I=0,p=0,y=0,b=0;l.sort(dI);for(let T=0,R=l.length;T<R;T++){let v=l[T],k=v.color,B=v.intensity,q=v.distance,z=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===Rr?z=v.shadow.map.texture:z=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)u+=k.r*B,h+=k.g*B,d+=k.b*B;else if(v.isSunLight){let Q=e.get(v);if(Q.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let X=v.shadow,ee=t.get(v);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=ee,i.sunShadowMap[g]=z;let fe=X.getViewportCount();for(let Me=0;Me<fe;Me++)i.sunShadowMatrix[x+Me]=X.getMatrix(Me),i.sunShadowCascade[x+Me]=X._cascadeData[Me];x+=fe,g++}i.sun[m]=Q,m++}else if(v.isDirectionalLight){let Q=e.get(v);if(Q.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let X=v.shadow,ee=t.get(v);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,i.directionalShadow[_]=ee,i.directionalShadowMap[_]=z,i.directionalShadowMatrix[_]=v.shadow.matrix,N++}i.directional[_]=Q,_++}else if(v.isSpotLight){let Q=e.get(v);Q.position.setFromMatrixPosition(v.matrixWorld),Q.color.copy(k).multiplyScalar(B),Q.distance=q,Q.coneCos=Math.cos(v.angle),Q.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),Q.decay=v.decay,i.spot[E]=Q;let X=v.shadow;if(v.map&&(i.spotLightMap[y]=v.map,y++,X.updateMatrices(v),v.castShadow&&b++),i.spotLightMatrix[E]=X.matrix,v.castShadow){let ee=t.get(v);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,i.spotShadow[E]=ee,i.spotShadowMap[E]=z,p++}E++}else if(v.isRectAreaLight){let Q=e.get(v);Q.color.copy(k).multiplyScalar(B),Q.halfWidth.set(v.width*.5,0,0),Q.halfHeight.set(0,v.height*.5,0),i.rectArea[P]=Q,P++}else if(v.isPointLight){let Q=e.get(v);if(Q.color.copy(v.color).multiplyScalar(v.intensity),Q.distance=v.distance,Q.decay=v.decay,v.castShadow){let X=v.shadow,ee=t.get(v);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,ee.shadowCameraNear=X.camera.near,ee.shadowCameraFar=X.camera.far,i.pointShadow[f]=ee,i.pointShadowMap[f]=z,i.pointShadowMatrix[f]=v.shadow.matrix,I++}i.point[f]=Q,f++}else if(v.isHemisphereLight){let Q=e.get(v);Q.skyColor.copy(v.color).multiplyScalar(B),Q.groundColor.copy(v.groundColor).multiplyScalar(B),i.hemi[w]=Q,w++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let S=i.hash;(S.sunLength!==m||S.directionalLength!==_||S.pointLength!==f||S.spotLength!==E||S.rectAreaLength!==P||S.hemiLength!==w||S.numSunShadows!==g||S.numDirectionalShadows!==N||S.numPointShadows!==I||S.numSpotShadows!==p||S.numSpotMaps!==y)&&(i.sun.length=m,i.directional.length=_,i.spot.length=E,i.rectArea.length=P,i.point.length=f,i.hemi.length=w,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=I,i.pointShadowMap.length=I,i.pointShadowMatrix.length=I,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+y-b,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=b,S.sunLength=m,S.directionalLength=_,S.pointLength=f,S.spotLength=E,S.rectAreaLength=P,S.hemiLength=w,S.numSunShadows=g,S.numDirectionalShadows=N,S.numPointShadows=I,S.numSpotShadows=p,S.numSpotMaps=y,i.version=hI++)}function c(l,u){let h=0,d=0,m=0,g=0,x=0,_=0,f=u.matrixWorldInverse;for(let E=0,P=l.length;E<P;E++){let w=l[E];if(w.isSunLight){let N=i.sun[h];N.direction.setFromMatrixPosition(w.matrixWorld),N.direction.transformDirection(f),h++}else if(w.isDirectionalLight){let N=i.directional[d];N.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(f),d++}else if(w.isSpotLight){let N=i.spot[g];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(f),N.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(f),g++}else if(w.isRectAreaLight){let N=i.rectArea[x];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(f),o.identity(),s.copy(w.matrixWorld),s.premultiply(f),o.extractRotation(s),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),N.halfWidth.applyMatrix4(o),N.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let N=i.point[m];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(f),m++}else if(w.isHemisphereLight){let N=i.hemi[_];N.direction.setFromMatrixPosition(w.matrixWorld),N.direction.transformDirection(f),_++}}}return{setup:a,setupView:c,state:i}}function tx(n){let e=new fI(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function c(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function pI(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new tx(n),e.set(r,[a])):s>=o.length?(a=new tx(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var mI=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gI=`uniform sampler2D shadow_pass;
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
}`,_I=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],yI=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],nx=new pt,yc=new L,Kp=new L;function xI(n,e,t){let i=new ss,r=new he,s=new he,o=new wt,a=new Vu,c=new zu,l={},u=t.maxTextureSize,h={[Ar]:Un,[Un]:Ar,[ai]:ai},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:mI,fragmentShader:gI}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tn(g,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ac;let f=this.type;this.render=function(I,p,y){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||I.length===0)return;this.type===X_&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ac);let b=n.getRenderTarget(),S=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),R=n.state;R.setBlending(cs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let v=f!==this.type;v&&p.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(B=>B.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,B=I.length;k<B;k++){let q=I[k],z=q.shadow;if(z===void 0){He("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let Q=z.getFrameExtents();r.multiply(Q),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,z.mapSize.y=s.y));let X=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||v===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===wo){if(q.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new On(r.x,r.y,{format:Rr,type:Fn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new er(r.x,r.y,Wn),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=Li,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt}else q.isPointLight?(z.map=new fs(r.x),z.map.depthTexture=new Ba(r.x,bi)):(z.map=new On(r.x,r.y),z.map.depthTexture=new er(r.x,r.y,bi)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=Li,this.type===ac?(z.map.depthTexture.compareFunction=X?Fp:Up,z.map.depthTexture.minFilter=mn,z.map.depthTexture.magFilter=mn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);let ee=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,y);let fe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let Me=0;Me<ee;Me++){let Je=z.getCamera(Me);if(q.isPointLight){let Z=z.camera,ce=z.matrix,Te=q.distance||Z.far;Te!==Z.far&&(Z.far=Te,Z.updateProjectionMatrix()),yc.setFromMatrixPosition(q.matrixWorld),Z.position.copy(yc),Kp.copy(Z.position),Kp.add(_I[Me]),Z.up.copy(yI[Me]),Z.lookAt(Kp),Z.updateMatrixWorld(),ce.makeTranslation(-yc.x,-yc.y,-yc.z),nx.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(nx,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Me),n.clear();else{Me===0&&(n.setRenderTarget(z.map),n.clear());let Z=z.getViewport(Me);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),R.viewport(o)}i=z.getFrustum(Me),w(p,y,Je,q,fe,this.type)}z.isPointLightShadow!==!0&&this.type===wo&&E(z,y),z.needsUpdate=!1}f=this.type,_.needsUpdate=!1,n.setRenderTarget(b,S,T)};function E(I,p){let y=e.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null?I.mapPass=new On(r.x,r.y,{format:Rr,type:Fn}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),d.uniforms.shadow_pass.value=I.map.depthTexture,d.uniforms.resolution.value.set(I.map.width,I.map.height),d.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(p,null,y,d,x,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value.set(I.map.width,I.map.height),m.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(p,null,y,m,x,null)}function P(I,p,y,b){let S=null,T=y.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(T!==void 0)S=T;else if(S=y.isPointLight===!0?c:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let R=S.uuid,v=p.uuid,k=l[R];k===void 0&&(k={},l[R]=k);let B=k[v];B===void 0&&(B=S.clone(),k[v]=B,p.addEventListener("dispose",N)),S=B}if(S.visible=p.visible,S.wireframe=p.wireframe,b===wo?S.side=p.shadowSide!==null?p.shadowSide:p.side:S.side=p.shadowSide!==null?p.shadowSide:h[p.side],S.alphaMap=p.alphaMap,S.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,S.map=p.map,S.clipShadows=p.clipShadows,S.clippingPlanes=p.clippingPlanes,S.clipIntersection=p.clipIntersection,S.displacementMap=p.displacementMap,S.displacementScale=p.displacementScale,S.displacementBias=p.displacementBias,S.wireframeLinewidth=p.wireframeLinewidth,S.linewidth=p.linewidth,y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=n.properties.get(S);R.light=y}return S}function w(I,p,y,b,S,T){if(I.visible===!1)return;if(I.layers.test(S)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&T===wo)&&(!I.frustumCulled||I.intersectsFrustum(i))){I.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,I.matrixWorld);let k=e.update(I),B=I.material;if(Array.isArray(B)){let q=k.groups;for(let z=0,Q=q.length;z<Q;z++){let X=q[z],ee=B[X.materialIndex];if(ee&&ee.visible){let fe=P(I,ee,b,T);I.onBeforeShadow(n,I,p,y,k,fe,X),n.renderBufferDirect(y,null,k,fe,I,X),I.onAfterShadow(n,I,p,y,k,fe,X)}}}else if(B.visible){let q=P(I,B,b,T);I.onBeforeShadow(n,I,p,y,k,q,null),n.renderBufferDirect(y,null,k,q,I,null),I.onAfterShadow(n,I,p,y,k,q,null)}}let v=I.children;for(let k=0,B=v.length;k<B;k++)w(v[k],p,y,b,S,T)}function N(I){I.target.removeEventListener("dispose",N);for(let y in l){let b=l[y],S=I.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}function vI(n,e){function t(){let D=!1,G=new wt,te=null,oe=new wt(0,0,0,0);return{setMask:function(ue){te!==ue&&!D&&(n.colorMask(ue,ue,ue,ue),te=ue)},setLocked:function(ue){D=ue},setClear:function(ue,ae,ke,ne,$e){$e===!0&&(ue*=ne,ae*=ne,ke*=ne),G.set(ue,ae,ke,ne),oe.equals(G)===!1&&(n.clearColor(ue,ae,ke,ne),oe.copy(G))},reset:function(){D=!1,te=null,oe.set(-1,0,0,0)}}}function i(){let D=!1,G=!1,te=null,oe=null,ue=null;return{setReversed:function(ae){if(G!==ae){let ke=e.get("EXT_clip_control");ae?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),G=ae;let ne=ue;ue=null,this.setClear(ne)}},getReversed:function(){return G},setTest:function(ae){ae?pe(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(ae){te!==ae&&!D&&(n.depthMask(ae),te=ae)},setFunc:function(ae){if(G&&(ae=Ty[ae]),oe!==ae){switch(ae){case xu:n.depthFunc(n.NEVER);break;case vu:n.depthFunc(n.ALWAYS);break;case bu:n.depthFunc(n.LESS);break;case so:n.depthFunc(n.LEQUAL);break;case Su:n.depthFunc(n.EQUAL);break;case Eu:n.depthFunc(n.GEQUAL);break;case Mu:n.depthFunc(n.GREATER);break;case wu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}oe=ae}},setLocked:function(ae){D=ae},setClear:function(ae){ue!==ae&&(ue=ae,G&&(ae=1-ae),n.clearDepth(ae))},reset:function(){D=!1,te=null,oe=null,ue=null,G=!1}}}function r(){let D=!1,G=null,te=null,oe=null,ue=null,ae=null,ke=null,ne=null,$e=null;return{setTest:function(Ne){D||(Ne?pe(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Ne){G!==Ne&&!D&&(n.stencilMask(Ne),G=Ne)},setFunc:function(Ne,ge,Ze){(te!==Ne||oe!==ge||ue!==Ze)&&(n.stencilFunc(Ne,ge,Ze),te=Ne,oe=ge,ue=Ze)},setOp:function(Ne,ge,Ze){(ae!==Ne||ke!==ge||ne!==Ze)&&(n.stencilOp(Ne,ge,Ze),ae=Ne,ke=ge,ne=Ze)},setLocked:function(Ne){D=Ne},setClear:function(Ne){$e!==Ne&&(n.clearStencil(Ne),$e=Ne)},reset:function(){D=!1,G=null,te=null,oe=null,ue=null,ae=null,ke=null,ne=null,$e=null}}}let s=new t,o=new i,a=new r,c={},l=new WeakMap,u={},h={},d={},m=new WeakMap,g=[],x=null,_=!1,f=null,E=null,P=null,w=null,N=null,I=null,p=null,y=new Xe(0,0,0),b=0,S=!1,T=null,R=null,v=null,k=null,B=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=Q>=2);let ee=null,fe={},Me=n.getParameter(n.SCISSOR_BOX),Je=n.getParameter(n.VIEWPORT),Z=new wt().fromArray(Me),ce=new wt().fromArray(Je);function Te(D,G,te,oe){let ue=new Uint8Array(4),ae=n.createTexture();n.bindTexture(D,ae),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<te;ke++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(G,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(G+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return ae}let Ue={};Ue[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(n.DEPTH_TEST),o.setFunc(so),Pe(!1),lt(mp),pe(n.CULL_FACE),ve(cs);function pe(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function We(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function It(D,G){return D===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===G&&d[n.READ_FRAMEBUFFER]===G?!1:(n.bindFramebuffer(n.FRAMEBUFFER,G),d[n.DRAW_FRAMEBUFFER]=G,d[n.READ_FRAMEBUFFER]=G,!0):d[D]===G?!1:(n.bindFramebuffer(D,G),d[D]=G,!0)}function Be(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),d[D]||null}function ct(D,G){let te=g,oe=!1;if(D){te=m.get(G),te===void 0&&(te=[],m.set(G,te));let ue=D.textures;if(te.length!==ue.length||te[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,ke=ue.length;ae<ke;ae++)te[ae]=n.COLOR_ATTACHMENT0+ae;te.length=ue.length,oe=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,oe=!0);oe&&n.drawBuffers(te)}function vt(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let tt={[ls]:n.FUNC_ADD,[Y_]:n.FUNC_SUBTRACT,[j_]:n.FUNC_REVERSE_SUBTRACT};tt[K_]=n.MIN,tt[J_]=n.MAX;let Ve={[Z_]:n.ZERO,[Q_]:n.ONE,[ey]:n.SRC_COLOR,[yp]:n.SRC_ALPHA,[oy]:n.SRC_ALPHA_SATURATE,[ry]:n.DST_COLOR,[ny]:n.DST_ALPHA,[ty]:n.ONE_MINUS_SRC_COLOR,[xp]:n.ONE_MINUS_SRC_ALPHA,[sy]:n.ONE_MINUS_DST_COLOR,[iy]:n.ONE_MINUS_DST_ALPHA,[ay]:n.CONSTANT_COLOR,[cy]:n.ONE_MINUS_CONSTANT_COLOR,[ly]:n.CONSTANT_ALPHA,[uy]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(D,G,te,oe,ue,ae,ke,ne,$e,Ne){if(D===cs){_===!0&&(We(n.BLEND),_=!1);return}if(_===!1&&(pe(n.BLEND),_=!0),D!==$_){if(D!==f||Ne!==S){if((E!==ls||N!==ls)&&(n.blendEquation(n.FUNC_ADD),E=ls,N=ls),Ne)switch(D){case To:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cc:n.blendFunc(n.ONE,n.ONE);break;case gp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _p:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",D);break}else switch(D){case To:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gp:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _p:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",D);break}P=null,w=null,I=null,p=null,y.set(0,0,0),b=0,f=D,S=Ne}return}ue=ue||G,ae=ae||te,ke=ke||oe,(G!==E||ue!==N)&&(n.blendEquationSeparate(tt[G],tt[ue]),E=G,N=ue),(te!==P||oe!==w||ae!==I||ke!==p)&&(n.blendFuncSeparate(Ve[te],Ve[oe],Ve[ae],Ve[ke]),P=te,w=oe,I=ae,p=ke),(ne.equals(y)===!1||$e!==b)&&(n.blendColor(ne.r,ne.g,ne.b,$e),y.copy(ne),b=$e),f=D,S=!1}function we(D,G){D.side===ai?We(n.CULL_FACE):pe(n.CULL_FACE);let te=D.side===Un;G&&(te=!te),Pe(te),D.blending===To&&D.transparent===!1?ve(cs):ve(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let oe=D.stencilWrite;a.setTest(oe),oe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),mt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(D){T!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),T=D)}function lt(D){D!==W_?(pe(n.CULL_FACE),D!==R&&(D===mp?n.cullFace(n.BACK):D===q_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),R=D}function Ce(D){D!==v&&(z&&n.lineWidth(D),v=D)}function mt(D,G,te){D?(pe(n.POLYGON_OFFSET_FILL),(k!==G||B!==te)&&(k=G,B=te,o.getReversed()&&(G=-G,te=-te),n.polygonOffset(G,te))):We(n.POLYGON_OFFSET_FILL)}function nt(D){D?pe(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function ot(D){D===void 0&&(D=n.TEXTURE0+q-1),ee!==D&&(n.activeTexture(D),ee=D)}function U(D,G,te){te===void 0&&(ee===null?te=n.TEXTURE0+q-1:te=ee);let oe=fe[te];oe===void 0&&(oe={type:void 0,texture:void 0},fe[te]=oe),(oe.type!==D||oe.texture!==G)&&(ee!==te&&(n.activeTexture(te),ee=te),n.bindTexture(D,G||Ue[D]),oe.type=D,oe.texture=G)}function $t(){let D=fe[ee];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function se(){try{n.compressedTexImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function Ae(){try{n.compressedTexImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function ie(){try{n.texSubImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function st(){try{n.texSubImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function Se(){try{n.compressedTexSubImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function W(){try{n.compressedTexSubImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function C(){try{n.texStorage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function M(){try{n.texStorage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function O(){try{n.texImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function Y(){try{n.texImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function j(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function re(D,G){h[D]!==G&&(n.pixelStorei(D,G),h[D]=G)}function de(D){Z.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function K(D){ce.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ce.copy(D))}function J(D,G){let te=l.get(G);te===void 0&&(te=new WeakMap,l.set(G,te));let oe=te.get(D);oe===void 0&&(oe=n.getUniformBlockIndex(G,D.name),n.uniformBlockBinding(G,oe,oe),te.set(D,oe))}function le(D,G,te){let ue=l.get(G).get(D);c[ue]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,te),c[ue]=te)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},ee=null,fe={},d={},c={},m=new WeakMap,g=[],x=null,_=!1,f=null,E=null,P=null,w=null,N=null,I=null,p=null,y=new Xe(0,0,0),b=0,S=!1,T=null,R=null,v=null,k=null,B=null,Z.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pe,disable:We,bindFramebuffer:It,getBoundFramebuffer:Be,drawBuffers:ct,useProgram:vt,setBlending:ve,setMaterial:we,setFlipSided:Pe,setCullFace:lt,setLineWidth:Ce,setPolygonOffset:mt,setScissorTest:nt,activeTexture:ot,bindTexture:U,unbindTexture:$t,compressedTexImage2D:se,compressedTexImage3D:Ae,texImage2D:O,texImage3D:Y,pixelStorei:re,getParameter:j,updateUBOMapping:J,uniformBlockBinding:le,texStorage2D:C,texStorage3D:M,texSubImage2D:ie,texSubImage3D:st,compressedTexSubImage2D:Se,compressedTexSubImage3D:W,scissor:de,viewport:K,reset:me}}function bI(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,u=new WeakMap,h=new Set,d,m=new WeakMap,g=new Set,x=new FinalizationRegistry(C=>g.delete(C)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,M){return _?new OffscreenCanvas(C,M):Ua("canvas")}function E(C,M,O){let Y=1,j=W(C);if((j.width>O||j.height>O)&&(Y=O/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let re=Math.floor(Y*j.width),de=Math.floor(Y*j.height);d===void 0&&(d=f(re,de));let K=M?f(re,de):d;return K.width=re,K.height=de,K.getContext("2d").drawImage(C,0,0,re,de),He("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+re+"x"+de+")."),K}else return"data"in C&&He("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function P(C){return C.type===Wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function w(C){n.generateMipmap(C)}function N(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(C,M,O,Y,j,re=!1){if(C!==null){if(n[C]!==void 0)return n[C];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let de;Y&&(de=e.get("EXT_texture_norm16"),de||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===n.RED&&(O===n.FLOAT&&(K=n.R32F),O===n.HALF_FLOAT&&(K=n.R16F),O===n.UNSIGNED_BYTE&&(K=n.R8),O===n.UNSIGNED_SHORT&&de&&(K=de.R16_EXT),O===n.SHORT&&de&&(K=de.R16_SNORM_EXT)),M===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.R8UI),O===n.UNSIGNED_SHORT&&(K=n.R16UI),O===n.UNSIGNED_INT&&(K=n.R32UI),O===n.BYTE&&(K=n.R8I),O===n.SHORT&&(K=n.R16I),O===n.INT&&(K=n.R32I)),M===n.RG&&(O===n.FLOAT&&(K=n.RG32F),O===n.HALF_FLOAT&&(K=n.RG16F),O===n.UNSIGNED_BYTE&&(K=n.RG8),O===n.UNSIGNED_SHORT&&de&&(K=de.RG16_EXT),O===n.SHORT&&de&&(K=de.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RG8UI),O===n.UNSIGNED_SHORT&&(K=n.RG16UI),O===n.UNSIGNED_INT&&(K=n.RG32UI),O===n.BYTE&&(K=n.RG8I),O===n.SHORT&&(K=n.RG16I),O===n.INT&&(K=n.RG32I)),M===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RGB8UI),O===n.UNSIGNED_SHORT&&(K=n.RGB16UI),O===n.UNSIGNED_INT&&(K=n.RGB32UI),O===n.BYTE&&(K=n.RGB8I),O===n.SHORT&&(K=n.RGB16I),O===n.INT&&(K=n.RGB32I)),M===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),O===n.UNSIGNED_INT&&(K=n.RGBA32UI),O===n.BYTE&&(K=n.RGBA8I),O===n.SHORT&&(K=n.RGBA16I),O===n.INT&&(K=n.RGBA32I)),M===n.RGB&&(O===n.UNSIGNED_SHORT&&de&&(K=de.RGB16_EXT),O===n.SHORT&&de&&(K=de.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),M===n.RGBA){let J=re?La:ht.getTransfer(j);O===n.FLOAT&&(K=n.RGBA32F),O===n.HALF_FLOAT&&(K=n.RGBA16F),O===n.UNSIGNED_BYTE&&(K=J===Mt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&de&&(K=de.RGBA16_EXT),O===n.SHORT&&de&&(K=de.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function p(C,M){let O;return C?M===null||M===bi||M===us?O=n.DEPTH24_STENCIL8:M===Wn?O=n.DEPTH32F_STENCIL8:M===Io&&(O=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===bi||M===us?O=n.DEPTH_COMPONENT24:M===Wn?O=n.DEPTH_COMPONENT32F:M===Io&&(O=n.DEPTH_COMPONENT16),O}function y(C,M){return P(C)===!0||C.isFramebufferTexture&&C.minFilter!==Vt&&C.minFilter!==mn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function b(C){let M=new WeakRef(C);i.get(C).__ref=M,g.add(M),x.register(C,M,M)}function S(C){let M=i.get(C).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function T(C){v(C.target)}function R(C){k(C.target)}function v(C){C.removeEventListener("dispose",T),S(C),q(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function k(C){C.removeEventListener("dispose",R),S(C),Q(C)}function B(){for(let C of g){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?k(M):v(M))}g.clear(),h.clear()}function q(C){let M=i.get(C);if(M.__webglInit===void 0)return;let O=C.source,Y=m.get(O);if(Y){let j=Y[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(C),Object.keys(Y).length===0&&m.delete(O)}i.remove(C)}function z(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let O=C.source,Y=m.get(O);delete Y[M.__cacheKey],o.memory.textures--}function Q(C){let M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let O=C.depthTexture;if(O&&O.renderTarget===C&&v(O),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let re=0;re<M.__webglFramebuffer[j].length;re++)n.deleteFramebuffer(M.__webglFramebuffer[j][re]);else n.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)n.deleteFramebuffer(M.__webglFramebuffer[j]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Y=C.textures;for(let j=0,re=Y.length;j<re;j++){let de=i.get(Y[j]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),o.memory.textures--),i.remove(Y[j])}i.remove(C)}let X=0;function ee(){X=0}function fe(){return X}function Me(C){X=C}function Je(){let C=X;return C>=r.maxTextures&&He("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,C}function Z(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function ce(C,M){let O=i.get(C);if(C.isVideoTexture&&st(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let Y=C.image;if(Y===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(O,C,M);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+M)}function Te(C,M){let O=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){ve(O,C,M);return}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+M)}function Ue(C,M){let O=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){ve(O,C,M);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+M)}function pe(C,M){let O=i.get(C);if(C.version>0&&O.__version!==C.version){we(O,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+M)}let We={[oo]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[Tu]:n.MIRRORED_REPEAT},It={[Vt]:n.NEAREST,[Qu]:n.NEAREST_MIPMAP_NEAREST,[Ip]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[fy]:n.LINEAR_MIPMAP_NEAREST,[vi]:n.LINEAR_MIPMAP_LINEAR},Be={[_y]:n.NEVER,[kp]:n.ALWAYS,[yy]:n.LESS,[Up]:n.LEQUAL,[xy]:n.EQUAL,[Fp]:n.GEQUAL,[vy]:n.GREATER,[by]:n.NOTEQUAL};function ct(C,M){let O=M.magFilter,Y=M.minFilter;if(M.type===Wn&&M.format!==Li&&M.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((O!==Vt||Y!==Vt&&Y!==Qu)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Vt,Y=Y!==Vt&&Y!==mn&&M.mipmaps.length>0?Qu:Vt),n.texParameteri(C,n.TEXTURE_WRAP_S,We[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,We[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,We[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,It[O]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,It[Y]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Be[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Vt||M.minFilter!==Ip&&M.minFilter!==vi||M.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function vt(C,M){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",T),b(M));let Y=M.source,j=m.get(Y);j===void 0&&(j={},m.set(Y,j));let re=Z(M);if(re!==C.__cacheKey){j[re]===void 0&&(j[re]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),j[re].usedTimes++;let de=j[C.__cacheKey];de!==void 0&&(j[C.__cacheKey].usedTimes--,de.usedTimes===0&&z(M)),C.__cacheKey=re,C.__webglTexture=j[re].texture}return O}function tt(C,M,O){return Math.floor(Math.floor(C/O)/M)}function Ve(C,M,O,Y){let re=C.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,O,Y,M.data);else{re.sort((me,D)=>me.start-D.start);let de=0;for(let me=1;me<re.length;me++){let D=re[de],G=re[me],te=D.start+D.count,oe=tt(G.start,M.width,4),ue=tt(D.start,M.width,4);G.start<=te+1&&oe===ue&&tt(G.start+G.count-1,M.width,4)===oe?D.count=Math.max(D.count,G.start+G.count-D.start):(++de,re[de]=G)}re.length=de+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let me=0,D=re.length;me<D;me++){let G=re[me],te=Math.floor(G.start/4),oe=Math.ceil(G.count/4),ue=te%M.width,ae=Math.floor(te/M.width),ke=oe,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,ae),t.texSubImage2D(n.TEXTURE_2D,0,ue,ae,ke,ne,O,Y,M.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function ve(C,M,O){let Y=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=n.TEXTURE_3D);let j=vt(C,M),re=M.source;t.bindTexture(Y,C.__webglTexture,n.TEXTURE0+O);let de=i.get(re);if(re.version!==de.__version||j===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ne=ht.getPrimaries(ht.workingColorSpace),$e=M.colorSpace===Ei?null:ht.getPrimaries(M.colorSpace),Ne=M.colorSpace===Ei||ne===$e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let J=E(M.image,!1,r.maxTextureSize);J=Se(M,J);let le=s.convert(M.format,M.colorSpace),me=s.convert(M.type),D=I(M.internalFormat,le,me,M.normalized,M.colorSpace,M.isVideoTexture);ct(Y,M);let G,te=M.mipmaps,oe=M.isVideoTexture!==!0,ue=de.__version===void 0||j===!0,ae=re.dataReady,ke=y(M,J);if(M.isDepthTexture)D=p(M.format===Fi,M.type),ue&&(oe?t.texStorage2D(n.TEXTURE_2D,1,D,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,D,J.width,J.height,0,le,me,null));else if(M.isDataTexture)if(te.length>0){oe&&ue&&t.texStorage2D(n.TEXTURE_2D,ke,D,te[0].width,te[0].height);for(let ne=0,$e=te.length;ne<$e;ne++)G=te[ne],oe?ae&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,G.width,G.height,le,me,G.data):t.texImage2D(n.TEXTURE_2D,ne,D,G.width,G.height,0,le,me,G.data);M.generateMipmaps=!1}else oe?(ue&&t.texStorage2D(n.TEXTURE_2D,ke,D,J.width,J.height),ae&&Ve(M,J,le,me)):t.texImage2D(n.TEXTURE_2D,0,D,J.width,J.height,0,le,me,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){oe&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,D,te[0].width,te[0].height,J.depth);for(let ne=0,$e=te.length;ne<$e;ne++)if(G=te[ne],M.format!==Si)if(le!==null)if(oe){if(ae)if(M.layerUpdates.size>0){let Ne=Yp(G.width,G.height,M.format,M.type);for(let ge of M.layerUpdates){let Ze=G.data.subarray(ge*Ne/G.data.BYTES_PER_ELEMENT,(ge+1)*Ne/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,ge,G.width,G.height,1,le,Ze)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,G.width,G.height,J.depth,le,G.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,D,G.width,G.height,J.depth,0,G.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,G.width,G.height,J.depth,le,me,G.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,D,G.width,G.height,J.depth,0,le,me,G.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{oe&&ue&&t.texStorage2D(n.TEXTURE_2D,ke,D,te[0].width,te[0].height);for(let ne=0,$e=te.length;ne<$e;ne++)G=te[ne],M.format!==Si?le!==null?oe?ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,G.width,G.height,le,G.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,D,G.width,G.height,0,G.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ae&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,G.width,G.height,le,me,G.data):t.texImage2D(n.TEXTURE_2D,ne,D,G.width,G.height,0,le,me,G.data)}else if(M.isDataArrayTexture)if(oe){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,D,J.width,J.height,J.depth),ae)if(M.layerUpdates.size>0){let ne=Yp(J.width,J.height,M.format,M.type);for(let $e of M.layerUpdates){let Ne=J.data.subarray($e*ne/J.data.BYTES_PER_ELEMENT,($e+1)*ne/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$e,J.width,J.height,1,le,me,Ne)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,le,me,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,le,me,J.data);else if(M.isData3DTexture)oe?(ue&&t.texStorage3D(n.TEXTURE_3D,ke,D,J.width,J.height,J.depth),ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,le,me,J.data)):t.texImage3D(n.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,le,me,J.data);else if(M.isFramebufferTexture){if(ue)if(oe)t.texStorage2D(n.TEXTURE_2D,ke,D,J.width,J.height);else{let ne=J.width,$e=J.height;for(let Ne=0;Ne<ke;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,D,ne,$e,0,le,me,null),ne>>=1,$e>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ne){ne.appendChild(J),h.add(M),ne.onpaint=Ze=>{let kt=Ze.changedElements;for(let Vn of h)kt.includes(Vn.image)&&(Vn.needsUpdate=!0)},ne.requestPaint();return}let $e;try{$e=ne.getElementImageDefaultSize(J)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;ne.requestPaint();return}let Ne=Math.ceil($e.width),ge=Math.ceil($e.height);if(Ne===0||ge===0)return;(ue||C.__width!==Ne||C.__height!==ge)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ne,ge,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ne,C.__height=ge),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Ne,height:ge}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(oe&&ue){let ne=W(te[0]);t.texStorage2D(n.TEXTURE_2D,ke,D,ne.width,ne.height)}for(let ne=0,$e=te.length;ne<$e;ne++)G=te[ne],oe?ae&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,le,me,G):t.texImage2D(n.TEXTURE_2D,ne,D,le,me,G);M.generateMipmaps=!1}else if(oe){if(ue){let ne=W(J);t.texStorage2D(n.TEXTURE_2D,ke,D,ne.width,ne.height)}ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,me,J)}else t.texImage2D(n.TEXTURE_2D,0,D,le,me,J);P(M)&&M.mipmapsAutoUpdate===!0&&w(Y),de.__version=re.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function we(C,M,O){if(M.image.length!==6)return;let Y=vt(C,M),j=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+O);let re=i.get(j);if(j.version!==re.__version||Y===!0){t.activeTexture(n.TEXTURE0+O);let de=ht.getPrimaries(ht.workingColorSpace),K=M.colorSpace===Ei?null:ht.getPrimaries(M.colorSpace),J=M.colorSpace===Ei||de===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let le=M.isCompressedTexture||M.image[0].isCompressedTexture,me=M.image[0]&&M.image[0].isDataTexture,D=[];for(let ge=0;ge<6;ge++)!le&&!me?D[ge]=E(M.image[ge],!0,r.maxCubemapSize):D[ge]=me?M.image[ge].image:M.image[ge],D[ge]=Se(M,D[ge]);let G=D[0],te=s.convert(M.format,M.colorSpace),oe=s.convert(M.type),ue=I(M.internalFormat,te,oe,M.normalized,M.colorSpace),ae=M.isVideoTexture!==!0,ke=re.__version===void 0||Y===!0,ne=j.dataReady,$e=y(M,G);ct(n.TEXTURE_CUBE_MAP,M);let Ne;if(M.isDepthTexture){if(ue=p(M.format===Fi,M.type),ke)if(ae)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,G.width,G.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ue,G.width,G.height,0,te,oe,null)}else if(le){ae&&ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,ue,G.width,G.height);for(let ge=0;ge<6;ge++){Ne=D[ge].mipmaps;for(let Ze=0;Ze<Ne.length;Ze++){let kt=Ne[Ze];M.format!==Si?te!==null?ae?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze,0,0,kt.width,kt.height,te,kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze,ue,kt.width,kt.height,0,kt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze,0,0,kt.width,kt.height,te,oe,kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze,ue,kt.width,kt.height,0,te,oe,kt.data)}}}else{if(Ne=M.mipmaps,ae&&ke){Ne.length>0&&$e++;let ge=W(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,ue,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(me){ae?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,D[ge].width,D[ge].height,te,oe,D[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ue,D[ge].width,D[ge].height,0,te,oe,D[ge].data);for(let Ze=0;Ze<Ne.length;Ze++){let Vn=Ne[Ze].image[ge].image;ae?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze+1,0,0,Vn.width,Vn.height,te,oe,Vn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze+1,ue,Vn.width,Vn.height,0,te,oe,Vn.data)}}else{ae?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,te,oe,D[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ue,te,oe,D[ge]);for(let Ze=0;Ze<Ne.length;Ze++){let kt=Ne[Ze];ae?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze+1,0,0,te,oe,kt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze+1,ue,te,oe,kt.image[ge])}}}P(M)&&M.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),re.__version=j.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Pe(C,M,O,Y,j,re){let de=s.convert(O.format,O.colorSpace),K=s.convert(O.type),J=I(O.internalFormat,de,K,O.normalized,O.colorSpace),le=i.get(M),me=i.get(O);if(me.__renderTarget=M,!le.__hasExternalTextures){let D=Math.max(1,M.width>>re),G=Math.max(1,M.height>>re);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,re,J,D,G,M.depth,0,de,K,null):t.texImage2D(j,re,J,D,G,0,de,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ie(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,j,me.__webglTexture,0,Ae(M)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,j,me.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(C,M,O){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let Y=M.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,re=p(M.stencilBuffer,j),de=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ie(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(M),re,M.width,M.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(M),re,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,re,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,C)}else{let Y=M.textures;for(let j=0;j<Y.length;j++){let re=Y[j],de=s.convert(re.format,re.colorSpace),K=s.convert(re.type),J=I(re.internalFormat,de,K,re.normalized,re.colorSpace);ie(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(M),J,M.width,M.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(M),J,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,J,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(C,M,O){let Y=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(M.depthTexture);j.__renderTarget=M;let re=Y?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||re.width!==M.width||re.height!==M.height)&&(re.width=M.width,re.height=M.height,M.depthTexture.needsUpdate=!0),Y?pe(M.depthTexture,0):ce(M.depthTexture,0);let de=j.__webglTexture,K=Ae(M),J=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,le=M.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Li)ie(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,J,de,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,le,J,de,0);else if(M.depthTexture.format===Fi)ie(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,J,de,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,le,J,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(C){let M=i.get(C),O=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=Y}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(O)for(let Y=0;Y<6;Y++)Ce(M.__webglFramebuffer[Y],C,Y);else C.texture.mipmaps.length>0?Ce(M.__webglFramebuffer[0],C,0):Ce(M.__webglFramebuffer,C,0);else if(O){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=n.createRenderbuffer(),lt(M.__webglDepthbuffer[Y],C,!1);else{let j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,re)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),lt(M.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(C,M,O){let Y=i.get(C);M!==void 0&&Pe(Y.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&mt(C)}function ot(C){let M=C.texture,O=i.get(C),Y=i.get(M);C.addEventListener("dispose",R),b(C);let j=C.textures,re=C.isWebGLCubeRenderTarget===!0,de=j.length>1;if(de||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=M.version,o.memory.textures++),re){O.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){O.__webglFramebuffer[K]=[];for(let J=0;J<M.mipmaps.length;J++)O.__webglFramebuffer[K][J]=n.createFramebuffer()}else O.__webglFramebuffer[K]=n.createFramebuffer()}else{if(M.mipmaps.length>0){O.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)O.__webglFramebuffer[K]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(de)for(let K=0,J=j.length;K<J;K++){let le=i.get(j[K]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&ie(C)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let J=j[K];O.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[K]);let le=s.convert(J.format,J.colorSpace),me=s.convert(J.type),D=I(J.internalFormat,le,me,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),G=Ae(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,G,D,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,O.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(O.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),ct(n.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Pe(O.__webglFramebuffer[K][J],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else Pe(O.__webglFramebuffer[K],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);P(M)?w(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(de){for(let K=0,J=j.length;K<J;K++){let le=j[K],me=i.get(le),D=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,me.__webglTexture),ct(D,le),Pe(O.__webglFramebuffer,C,le,n.COLOR_ATTACHMENT0+K,D,0),P(le)&&w(D)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,Y.__webglTexture),ct(K,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Pe(O.__webglFramebuffer[J],C,M,n.COLOR_ATTACHMENT0,K,J);else Pe(O.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,K,0);P(M)?w(K):M.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&mt(C)}function U(C){let M=C.textures;for(let O=0,Y=M.length;O<Y;O++){let j=M[O];if(P(j)&&j.mipmapsAutoUpdate===!0){let re=N(C),de=i.get(j).__webglTexture;t.bindTexture(re,de),w(re),t.unbindTexture()}}}let $t=[];function se(C){if(C.samples>0){if(ie(C)===!1){let M=C.textures,O=C.width,Y=C.height,j=n.COLOR_BUFFER_BIT,re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(C),K=M.length>1;if(K)for(let le=0;le<M.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let le=0;le<M.length;le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[le]);let me=i.get(M[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,O,Y,0,0,O,Y,j,n.NEAREST),c===!0&&($t.length=0,$t.push(n.COLOR_ATTACHMENT0+le),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&$t.push(re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let le=0;le<M.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,de.__webglColorRenderbuffer[le]);let me=i.get(M[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ae(C){return Math.min(r.maxSamples,C.samples)}function ie(C){let M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function st(C){let M=o.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function Se(C,M){let O=C.colorSpace,Y=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Da&&O!==Ei&&(ht.getTransfer(O)===Mt?(Y!==Si||j!==ti)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",O)),M}function W(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Je,this.resetTextureUnits=ee,this.getTextureUnits=fe,this.setTextureUnits=Me,this.setTexture2D=ce,this.setTexture2DArray=Te,this.setTexture3D=Ue,this.setTextureCube=pe,this.rebindTextures=nt,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ie,this.dispose=B}function SI(n,e){function t(i,r=Ei){let s,o=ht.getTransfer(r);if(i===ti)return n.UNSIGNED_BYTE;if(i===th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Np)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rp)return n.BYTE;if(i===Cp)return n.SHORT;if(i===Io)return n.UNSIGNED_SHORT;if(i===eh)return n.INT;if(i===bi)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===Dp)return n.ALPHA;if(i===Lp)return n.RGB;if(i===Si)return n.RGBA;if(i===Li)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===Op)return n.RED;if(i===ih)return n.RED_INTEGER;if(i===Rr)return n.RG;if(i===rh)return n.RG_INTEGER;if(i===sh)return n.RGBA_INTEGER;if(i===hc||i===dc||i===fc||i===pc)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===hc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===hc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oh||i===ah||i===ch||i===lh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===oh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ah)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ch)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uh||i===hh||i===dh||i===fh||i===ph||i===mc||i===mh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===uh||i===hh)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===dh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===fh)return s.COMPRESSED_R11_EAC;if(i===ph)return s.COMPRESSED_SIGNED_R11_EAC;if(i===mc)return s.COMPRESSED_RG11_EAC;if(i===mh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gh||i===_h||i===yh||i===xh||i===vh||i===bh||i===Sh||i===Eh||i===Mh||i===wh||i===Th||i===Ah||i===Ih||i===Rh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===gh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_h)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Th)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ah)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ih)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ch||i===Ph||i===Nh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ch)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ph)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dh||i===Lh||i===gc||i===Oh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Dh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Lh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var EI=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MI=`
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

}`,rm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new gn({vertexShader:EI,fragmentShader:MI,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sm=class extends _i{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,m=null,g=null,x=typeof XRWebGLBinding<"u",_=new rm,f={},E=t.getContextAttributes(),P=null,w=null,N=[],I=[],p=new he,y=null,b=null,S=new Dn;S.viewport=new wt;let T=new Dn;T.viewport=new wt;let R=[S,T],v=new Zu,k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ce=N[Z];return ce===void 0&&(ce=new ho,N[Z]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Z){let ce=N[Z];return ce===void 0&&(ce=new ho,N[Z]=ce),ce.getGripSpace()},this.getHand=function(Z){let ce=N[Z];return ce===void 0&&(ce=new ho,N[Z]=ce),ce.getHandSpace()};function q(Z){let ce=I.indexOf(Z.inputSource);if(ce===-1)return;let Te=N[ce];Te!==void 0&&(Te.update(Z.inputSource,Z.frame,l||o),Te.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<N.length;Z++){let ce=I[Z];ce!==null&&(I[Z]=null,N[Z].disconnect(ce))}k=null,B=null,_.reset();for(let Z in f)delete f[Z];if(e.setRenderTarget(P),m=null,d=null,h=null,r=null,w=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),b!==null){let Z=b.camera;Z.fov=b.fov,Z.zoom=b.zoom,Z.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(P=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",z),r.addEventListener("inputsourceschange",Q),E.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Ue=null,pe=null;E.depth&&(pe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=E.stencil?Fi:Li,Ue=E.stencil?us:bi);let We={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(We),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new On(d.textureWidth,d.textureHeight,{format:Si,type:ti,depthTexture:new er(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,Te),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new On(m.framebufferWidth,m.framebufferHeight,{format:Si,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Je.setContext(r),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Q(Z){for(let ce=0;ce<Z.removed.length;ce++){let Te=Z.removed[ce],Ue=I.indexOf(Te);Ue>=0&&(I[Ue]=null,N[Ue].disconnect(Te))}for(let ce=0;ce<Z.added.length;ce++){let Te=Z.added[ce],Ue=I.indexOf(Te);if(Ue===-1){for(let We=0;We<N.length;We++)if(We>=I.length){I.push(Te),Ue=We;break}else if(I[We]===null){I[We]=Te,Ue=We;break}if(Ue===-1)break}let pe=N[Ue];pe&&pe.connect(Te)}}function X(Z,ce){ce===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ce.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ce=Z.near,Te=Z.far;_.texture!==null&&(_.depthNear>0&&(ce=_.depthNear),_.depthFar>0&&(Te=_.depthFar)),v.near=T.near=S.near=ce,v.far=T.far=S.far=Te,(k!==v.near||B!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),k=v.near,B=v.far),v.layers.mask=Z.layers.mask|6,S.layers.mask=v.layers.mask&-5,T.layers.mask=v.layers.mask&-3;let Ue=Z.parent,pe=v.cameras;X(v,Ue);for(let We=0;We<pe.length;We++)X(pe[We],Ue);v.projectionMatrix.copy(S.projectionMatrix),v.projectionMatrixInverse.copy(S.projectionMatrixInverse),b===null&&Z.isPerspectiveCamera&&(b={camera:Z,fov:Z.fov,zoom:Z.zoom}),ee(Z,v,Ue)};function ee(Z,ce,Te){Te===null?Z.matrix.copy(ce.matrixWorld):(Z.matrix.copy(Te.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ce.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ce.projectionMatrix),Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=co*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)},this.getCameraTexture=function(Z){return f[Z]};let fe=null;function Me(Z,ce){if(u=ce.getViewerPose(l||o),g=ce,u!==null){let Te=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let Ue=!1;Te.length!==v.cameras.length&&(v.cameras.length=0,Ue=!0);for(let Be=0;Be<Te.length;Be++){let ct=Te[Be],vt=null;if(m!==null)vt=m.getViewport(ct);else{let Ve=h.getViewSubImage(d,ct);vt=Ve.viewport,Be===0&&(e.setRenderTargetTextures(w,Ve.colorTexture,Ve.depthStencilTexture),e.setRenderTarget(w))}let tt=R[Be];tt===void 0&&(tt=new Dn,tt.layers.enable(Be),tt.viewport=new wt,R[Be]=tt),tt.matrix.fromArray(ct.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ct.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(vt.x,vt.y,vt.width,vt.height),Be===0&&(v.matrix.copy(tt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Ue===!0&&v.cameras.push(tt)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Be=h.getDepthInformation(Te[0]);Be&&Be.isValid&&Be.texture&&_.init(Be,r.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Be=0;Be<Te.length;Be++){let ct=Te[Be].camera;if(ct){let vt=f[ct];vt||(vt=new Va,f[ct]=vt);let tt=h.getCameraImage(ct);vt.sourceTexture=tt}}}}for(let Te=0;Te<N.length;Te++){let Ue=I[Te],pe=N[Te];Ue!==null&&pe!==void 0&&pe.update(Ue,ce,l||o)}fe&&fe(Z,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),g=null}let Je=new ix;Je.setAnimationLoop(Me),this.setAnimationLoop=function(Z){fe=Z},this.dispose=function(){}}},wI=new pt,fx=new je;fx.set(-1,0,0,0,1,0,0,0,1);function TI(n,e){function t(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,qp(n)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function r(_,f,E,P,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(_,f):f.isMeshLambertMaterial?(s(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(_,f),h(_,f)):f.isMeshPhongMaterial?(s(_,f),u(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(_,f),d(_,f),f.isMeshPhysicalMaterial&&m(_,f,w)):f.isMeshMatcapMaterial?(s(_,f),g(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),x(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(o(_,f),f.isLineDashedMaterial&&a(_,f)):f.isPointsMaterial?c(_,f,E,P):f.isSpriteMaterial?l(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,t(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===Un&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,t(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===Un&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,t(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,t(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);let E=e.get(f),P=E.envMap,w=E.envMapRotation;P&&(_.envMap.value=P,_.envMapRotation.value.setFromMatrix4(wI.makeRotationFromEuler(w)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(fx),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,_.aoMapTransform))}function o(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform))}function a(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function c(_,f,E,P){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*E,_.scale.value=P*.5,f.map&&(_.map.value=f.map,t(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function l(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function u(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function h(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function d(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function m(_,f,E){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Un&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=E.texture,_.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,f){f.matcap&&(_.matcap.value=f.matcap)}function x(_,f){let E=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(E.matrixWorld),_.nearDistance.value=E.shadow.camera.near,_.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function AI(n,e,t,i){let r={},s={};function o(E,P){let w=P.program;i.uniformBlockBinding(E,w,r[E.id])}function a(E,P){let w=r[E.id];w===void 0&&(g(E),w=c(E),r[E.id]=w,E.addEventListener("dispose",_));let N=P.program;i.updateUBOMapping(E,N);let I=e.render.frame;s[E.id]!==I&&(l(E),s[E.id]=I)}function c(E){let P=n.createBuffer(),w=E.__size,N=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,w,N),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function l(E){let P=r[E.id],w=E.uniforms,N=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let I=0,p=w.length;I<p;I++){let y=w[I];if(Array.isArray(y))for(let b=0,S=y.length;b<S;b++)u(y[b],I,b,N);else u(y,I,0,N)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(E,P,w,N){if(d(E,P,w,N)===!0){let I=E.__offset,p=E.value;if(Array.isArray(p)){let y=0;for(let b=0;b<p.length;b++){let S=p[b],T=x(S,!0);h(S,E.__data,y),y+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,I,E.__data)}}function h(E,P,w){typeof E=="number"||typeof E=="boolean"?P[w]=E:E.isMatrix3?(P[w]=E.elements[0],P[w+1]=E.elements[1],P[w+2]=E.elements[2],P[w+3]=0,P[w+4]=E.elements[3],P[w+5]=E.elements[4],P[w+6]=E.elements[5],P[w+7]=0,P[w+8]=E.elements[6],P[w+9]=E.elements[7],P[w+10]=E.elements[8],P[w+11]=0):ArrayBuffer.isView(E)?P.set(E.subarray(0,P.length-w),w):E.toArray(P,w)}function d(E,P,w,N){let I=E.value,p=P+"_"+w;if(Array.isArray(I)){N[p]===void 0&&(N[p]=[]);let y=N[p],b=!1;for(let S=0;S<I.length;S++)m(I[S],y,S)===!0&&(b=!0);return b}return m(I,N,p)}function m(E,P,w){if(P[w]===void 0)return typeof E=="number"||typeof E=="boolean"?P[w]=E:ArrayBuffer.isView(E)?P[w]=E.slice():P[w]=E.clone(),!0;{let N=P[w];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return P[w]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(N.equals(E)===!1)return N.copy(E),!0}}return!1}function g(E){let P=E.uniforms,w=0,N=16;for(let p=0,y=P.length;p<y;p++){let b=Array.isArray(P[p])?P[p]:[P[p]];for(let S=0,T=b.length;S<T;S++){let R=b[S],v=Array.isArray(R.value)?R.value:[R.value],k=Array.isArray(P[p])||Array.isArray(R.value),B=w;for(let z=0,Q=v.length;z<Q;z++){let X=v[z],ee=x(X,k),fe=w%N,Me=fe%ee.boundary,Je=fe+Me;w+=Me,Je!==0&&N-Je<ee.storage&&(w+=N-Je),z===0&&(B=w),w+=ee.storage}let q=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new q((w-B)/Float32Array.BYTES_PER_ELEMENT),R.__offset=B}}let I=w%N;return I>0&&(w+=N-I),E.__size=w,E.__cache={},this}function x(E,P){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=16,w.storage=48):E.isMatrix4?(w.boundary=16,w.storage=64):E.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(w.boundary=16,w.storage=E.byteLength):He("WebGLRenderer: Unsupported uniform value type.",E),P===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function _(E){let P=E.target;P.removeEventListener("dispose",_),n.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function f(){for(let E in r)n.deleteBuffer(r[E]);r={},s={}}return{bind:o,update:a,dispose:f}}var II=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function RI(){return ki===null&&(ki=new rs(II,16,16,Rr,Fn),ki.name="DFG_LUT",ki.minFilter=mn,ki.magFilter=mn,ki.wrapS=Di,ki.wrapT=Di,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Gh=class{constructor(e={}){let{canvas:t=Ey(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:m=ti}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=m,_=new Set([sh,rh,ih]),f=new Set([ti,bi,Io,us,th,nh]),E=new Uint32Array(4),P=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,I=null,p=[],y=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,T=!1,R=null,v=null,k=null,B=null;this._outputColorSpace=fn;let q=0,z=0,Q=null,X=-1,ee=null,fe=new wt,Me=new wt,Je=null,Z=new Xe(0),ce=0,Te=t.width,Ue=t.height,pe=1,We=null,It=null,Be=new wt(0,0,Te,Ue),ct=new wt(0,0,Te,Ue),vt=!1,tt=new ss,Ve=new Pu,ve=!1,we=!1,Pe=new pt,lt=new L,Ce=new wt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function ot(){return Q===null?pe:1}let U=i;function $t(A,F){return t.getContext(A,F)}let se,Ae,ie,st,Se,W,C,M,O,Y,j,re,de,K,J,le,me,D,G,te,oe,ue,ae;try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ge,!1),U===null){let F="webgl2";if(U=$t(F,A),U===null)throw $t(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(A){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),qe("WebGLRenderer: "+A.message),A}function ke(){se=new V1(U),se.init(),oe=new SI(U,se),Ae=new R1(U,se,e,oe),ie=new vI(U,se),Ae.reversedDepthBuffer&&d&&ie.buffers.depth.setReversed(!0),v=U.createFramebuffer(),k=U.createFramebuffer(),B=U.createFramebuffer(),st=new G1(U),Se=new oI,W=new bI(U,se,ie,Se,Ae,oe,st),C=new B1(S),M=new HM(U),ue=new A1(U,M),O=new z1(U,M,st,ue),Y=new q1(U,O,M,ue,st),D=new W1(U,Ae,W),J=new C1(Se),j=new sI(S,C,se,Ae,ue,J),re=new TI(S,Se),de=new cI,K=new pI(se),me=new T1(S,C,ie,Y,g,c),le=new xI(S,Y,Ae),ae=new AI(U,st,Ae,ie),G=new I1(U,se,st),te=new H1(U,se,st),st.programs=j.programs,S.capabilities=Ae,S.extensions=se,S.properties=Se,S.renderLists=de,S.shadowMap=le,S.state=ie,S.info=st}x!==ti&&(b=new $1(x,t.width,t.height,a,r,s));let ne=new sm(S,U);this.xr=ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A===void 0||A===pe||(pe=A,this.setSize(Te,Ue,!1))},this.getSize=function(A){return A.set(Te,Ue)},this.setSize=function(A,F,$=!0){if(ne.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=A,Ue=F,t.width=Math.floor(A*pe),t.height=Math.floor(F*pe),$===!0&&(t.style.width=A+"px",t.style.height=F+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Te*pe,Ue*pe).floor()},this.setDrawingBufferSize=function(A,F,$){Te=A,Ue=F,pe=$,t.width=Math.floor(A*$),t.height=Math.floor(F*$),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(x===ti){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(fe)},this.getViewport=function(A){return A.copy(Be)},this.setViewport=function(A,F,$,V){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,F,$,V),ie.viewport(fe.copy(Be).multiplyScalar(ot()).round())},this.getScissor=function(A){return A.copy(ct)},this.setScissor=function(A,F,$,V){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,F,$,V),ie.scissor(Me.copy(ct).multiplyScalar(ot()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(A){ie.setScissorTest(vt=A)},this.setOpaqueSort=function(A){We=A},this.setTransparentSort=function(A){It=A},this.getClearColor=function(A){return A.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,$=!0){let V=0;if(A){let H=!1;if(Q!==null){let _e=Q.texture.format;H=_.has(_e)}if(H){let _e=Q.texture.type,Le=f.has(_e),ye=me.getClearColor(),Ee=me.getClearAlpha(),ze=ye.r,Ye=ye.g,ut=ye.b;Le?(E[0]=ze,E[1]=Ye,E[2]=ut,E[3]=Ee,U.clearBufferuiv(U.COLOR,0,E)):(P[0]=ze,P[1]=Ye,P[2]=ut,P[3]=Ee,U.clearBufferiv(U.COLOR,0,P))}else V|=U.COLOR_BUFFER_BIT}F&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),R=A},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),b!==null&&b.dispose(),me.dispose(),de.dispose(),K.dispose(),W.dispose(),Se.dispose(),C.dispose(),Y.dispose(),O.dispose(),ue.dispose(),ae.dispose(),j.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Jg),ne.removeEventListener("sessionend",Zg),jr.stop()};function $e(A){A.preventDefault(),zp("WebGLRenderer: Context Lost."),T=!0}function Ne(){zp("WebGLRenderer: Context Restored."),T=!1;let A=st.autoReset,F=le.enabled,$=le.autoUpdate,V=le.needsUpdate,H=le.type;ke(),st.autoReset=A,le.enabled=F,le.autoUpdate=$,le.needsUpdate=V,le.type=H}function ge(A){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ze(A){let F=A.target;F.removeEventListener("dispose",Ze),kt(F)}function kt(A){Vn(A),Se.remove(A)}function Vn(A){let F=Se.get(A).programs;F!==void 0&&(F.forEach(function($){j.releaseProgram($)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,$,V,H,_e){F===null&&(F=mt);let Le=H.isMesh&&H.matrixWorld.determinantAffine()<0,ye=uE(A,F,$,V,H);ie.setMaterial(V,Le);let Ee=$.index,ze=1;if(V.wireframe===!0){if(Ee=O.getWireframeAttribute($),Ee===void 0)return;ze=2}let Ye=$.drawRange,ut=$.attributes.position,Fe=Ye.start*ze,at=(Ye.start+Ye.count)*ze;_e!==null&&(Fe=Math.max(Fe,_e.start*ze),at=Math.min(at,(_e.start+_e.count)*ze)),Ee!==null?(Fe=Math.max(Fe,0),at=Math.min(at,Ee.count)):ut!=null&&(Fe=Math.max(Fe,0),at=Math.min(at,ut.count));let Gt=at-Fe;if(Gt<0||Gt===1/0)return;ue.setup(H,V,ye,$,Ee);let Pt,Rt=G;if(Ee!==null&&(Pt=M.get(Ee),Rt=te,Rt.setIndex(Pt)),H.isMesh)V.wireframe===!0?(ie.setLineWidth(V.wireframeLinewidth*ot()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(H.isLine){let vn=V.linewidth;vn===void 0&&(vn=1),ie.setLineWidth(vn*ot()),H.isLineSegments?Rt.setMode(U.LINES):H.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else H.isPoints?Rt.setMode(U.POINTS):H.isSprite&&Rt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Rt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let vn=H._multiDrawStarts,Oe=H._multiDrawCounts,Nn=H._multiDrawCount,St=Ee?M.get(Ee).bytesPerElement:1,Kr=Se.get(V).currentProgram.getUniforms();for(let bn=0;bn<Nn;bn++)Kr.setValue(U,"_gl_DrawID",bn),Rt.render(vn[bn]/St,Oe[bn])}else if(H.isInstancedMesh)Rt.renderInstances(Fe,Gt,H.count);else if($.isInstancedBufferGeometry){let vn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Oe=Math.min($.instanceCount,vn);Rt.renderInstances(Fe,Gt,Oe)}else Rt.render(Fe,Gt)};function ba(A,F,$,V){R!==null&&A.isNodeMaterial&&R.setObject(V,A),ve===!0&&J.setState(A,$,!1),A.transparent===!0&&A.side===ai&&A.forceSinglePass===!1?(A.side=Un,A.needsUpdate=!0,Sa(A,F,V),A.side=Ar,A.needsUpdate=!0,Sa(A,F,V),A.side=ai):Sa(A,F,V)}this.compile=function(A,F,$=null){$===null&&($=A),R!==null&&R.renderStart(A,F,$),I=K.get($),I.init(F),y.push(I),$.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(I.pushLight(H),H.castShadow&&I.pushShadow(H))}),A!==$&&A.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(I.pushLight(H),H.castShadow&&I.pushShadow(H))}),I.setupLights(),R!==null&&R.updateLights(I.state.lightsArray),we=this.localClippingEnabled,ve=J.init(this.clippingPlanes,we),ve===!0&&J.setGlobalState(this.clippingPlanes,F),R!==null&&le.render(I.state.shadowsArray,$,F);let V=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _e=H.material;if(_e)if(Array.isArray(_e))for(let Le=0;Le<_e.length;Le++){let ye=_e[Le];ba(ye,$,F,H),V.add(ye)}else ba(_e,$,F,H),V.add(_e)}),I=y.pop(),R!==null&&R.renderEnd(),V},this.compileAsync=function(A,F,$=null){let V=this.compile(A,F,$);return new Promise(H=>{function _e(){if(V.forEach(function(Le){let Ee=Se.get(Le).currentProgram;(Ee===void 0||Ee.isReady())&&V.delete(Le)}),V.size===0){H(A);return}setTimeout(_e,10)}se.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Hs=null;function cE(A){Hs&&Hs(A)}function Jg(){jr.stop()}function Zg(){jr.start()}let jr=new ix;jr.setAnimationLoop(cE),typeof self<"u"&&jr.setContext(self),this.setAnimationLoop=function(A){Hs=A,ne.setAnimationLoop(A),A===null?jr.stop():jr.start()},ne.addEventListener("sessionstart",Jg),ne.addEventListener("sessionend",Zg),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;R!==null&&R.renderStart(A,F);let $=ne.enabled===!0&&ne.isPresenting===!0,V=b!==null&&(Q===null||$)&&b.begin(S,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(F),F=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,F,Q),I=K.get(A,y.length),I.init(F),I.state.textureUnits=W.getTextureUnits(),y.push(I),Pe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ve.setFromArrayCamera(F):tt.setFromProjectionMatrix(Pe,si,F.reversedDepth),we=this.localClippingEnabled,ve=J.init(this.clippingPlanes,we),N=de.get(A,p.length),N.init(),p.push(N),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Le=S.xr.getDepthSensingMesh();Le!==null&&Pf(Le,F,-1/0,S.sortObjects)}Pf(A,F,0,S.sortObjects),N.finish(),R!==null&&R.updateLights(I.state.lightsArray),S.sortObjects===!0&&N.sort(We,It),nt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,nt&&me.addToRenderList(N,A),this.info.autoReset===!0&&this.info.reset(),ve===!0&&J.beginShadows();let H=I.state.shadowsArray;if(le.render(H,A,F),ve===!0&&J.endShadows(),(V&&b.hasRenderPass())===!1){let Le=N.opaque,ye=N.transmissive;if(I.setupLights(),F.isArrayCamera){let Ee=F.cameras;if(ye.length>0)for(let ze=0,Ye=Ee.length;ze<Ye;ze++){let ut=Ee[ze];e_(Le,ye,A,ut)}nt&&me.render(A);for(let ze=0,Ye=Ee.length;ze<Ye;ze++){let ut=Ee[ze];Qg(N,A,ut,ut.viewport)}}else ye.length>0&&e_(Le,ye,A,F),nt&&me.render(A),Qg(N,A,F)}Q!==null&&z===0&&(W.updateMultisampleRenderTarget(Q),W.updateRenderTargetMipmap(Q)),V&&b.end(S),A.isScene===!0&&A.onAfterRender(S,A,F),ue.resetDefaultState(),X=-1,ee=null,y.pop(),y.length>0?(I=y[y.length-1],W.setTextureUnits(I.state.textureUnits),ve===!0&&J.setGlobalState(S.clippingPlanes,I.state.camera)):I=null,p.pop(),p.length>0?N=p[p.length-1]:N=null,R!==null&&R.renderEnd()};function Pf(A,F,$,V){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)I.pushLight(A),A.castShadow&&I.pushShadow(A);else if(A.isSprite){let Le=F.isArrayCamera?Ve:tt;if(!A.frustumCulled||A.intersectsFrustum(Le)){V&&Ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pe);let ye=Y.update(A),Ee=A.material;Ee.visible&&N.push(A,ye,Ee,$,Ce.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Le=F.isArrayCamera?Ve:tt;if(!A.frustumCulled||A.intersectsFrustum(Le)){let ye=Y.update(A),Ee=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ce.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ce.copy(ye.boundingSphere.center)),Ce.applyMatrix4(A.matrixWorld).applyMatrix4(Pe)),Array.isArray(Ee)){let ze=ye.groups;for(let Ye=0,ut=ze.length;Ye<ut;Ye++){let Fe=ze[Ye],at=Ee[Fe.materialIndex];at&&at.visible&&N.push(A,ye,at,$,Ce.z,Fe,F)}}else Ee.visible&&N.push(A,ye,Ee,$,Ce.z,null,F)}}}let _e=A.children;for(let Le=0,ye=_e.length;Le<ye;Le++)Pf(_e[Le],F,$,V)}function Qg(A,F,$,V){let{opaque:H,transmissive:_e,transparent:Le}=A;I.setupLightsView($),ve===!0&&J.setGlobalState(S.clippingPlanes,$),V&&ie.viewport(fe.copy(V)),H.length>0&&Fl(H,F,$),_e.length>0&&Fl(_e,F,$),Le.length>0&&Fl(Le,F,$),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function e_(A,F,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[V.id]===void 0){let Fe=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[V.id]=new On(1,1,{generateMipmaps:!0,type:Fe?Fn:ti,minFilter:vi,samples:Math.max(4,Ae.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let _e=I.state.transmissionRenderTarget[V.id],Le=V.viewport||fe;_e.setSize(Le.z*S.transmissionResolutionScale,Le.w*S.transmissionResolutionScale);let ye=S.getRenderTarget(),Ee=S.getActiveCubeFace(),ze=S.getActiveMipmapLevel();S.setRenderTarget(_e),S.getClearColor(Z),ce=S.getClearAlpha(),ce<1&&S.setClearColor(16777215,.5),S.clear(),nt&&me.render($);let Ye=S.toneMapping;S.toneMapping=Gn;let ut=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),I.setupLightsView(V),ve===!0&&J.setGlobalState(S.clippingPlanes,V),Fl(A,$,V),W.updateMultisampleRenderTarget(_e),W.updateRenderTargetMipmap(_e),se.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let at=0,Gt=F.length;at<Gt;at++){let Pt=F[at],{object:Rt,geometry:vn,material:Oe,group:Nn}=Pt;if(Oe.side===ai&&Rt.layers.test(V.layers)){let St=Oe.side;Oe.side=Un,Oe.needsUpdate=!0,t_(Rt,$,V,vn,Oe,Nn),Oe.side=St,Oe.needsUpdate=!0,Fe=!0}}Fe===!0&&(W.updateMultisampleRenderTarget(_e),W.updateRenderTargetMipmap(_e))}S.setRenderTarget(ye,Ee,ze),S.setClearColor(Z,ce),ut!==void 0&&(V.viewport=ut),S.toneMapping=Ye}function Fl(A,F,$){let V=F.isScene===!0?F.overrideMaterial:null;for(let H=0,_e=A.length;H<_e;H++){let Le=A[H],{object:ye,geometry:Ee,group:ze}=Le,Ye=Le.material;Ye.allowOverride===!0&&V!==null&&(Ye=V),ye.layers.test($.layers)&&t_(ye,F,$,Ee,Ye,ze)}}function t_(A,F,$,V,H,_e){R!==null&&H.isNodeMaterial&&R.setObject(A,H),A.onBeforeRender(S,F,$,V,H,_e),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(S,F,$,V,A,_e),H.transparent===!0&&H.side===ai&&H.forceSinglePass===!1?(H.side=Un,H.needsUpdate=!0,S.renderBufferDirect($,F,V,H,A,_e),H.side=Ar,H.needsUpdate=!0,S.renderBufferDirect($,F,V,H,A,_e),H.side=ai):S.renderBufferDirect($,F,V,H,A,_e),A.onAfterRender(S,F,$,V,H,_e)}function n_(A){let F=0;for(let $ of A)$.texture!==null&&F++;return F}function Sa(A,F,$){F.isScene!==!0&&(F=mt);let V=Se.get(A),H=I.state.lights,_e=I.state.shadowsArray,Le=H.state.version,ye=j.getParameters(A,H.state,_e,F,$,I.state.lightProbeGridArray),Ee=j.getProgramCacheKey(ye),ze=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Ye=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=C.get(A.envMap||V.environment,Ye),V.envMapRotation=V.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,ze===void 0&&(A.addEventListener("dispose",Ze),ze=new Map,V.programs=ze,V.programVariants=new Map);let ut=ze.get(Ee);if(ut!==void 0){if(V.currentProgram===ut&&V.lightsStateVersion===Le)return r_(A,ye),ut}else ye.uniforms=j.getUniforms(A),R!==null&&A.isNodeMaterial&&R.build(A,$,ye),A.onBeforeCompile(ye,S),ut=j.acquireProgram(ye,Ee),ze.set(Ee,ut),V.uniforms=ye.uniforms;let Fe=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=J.uniform),r_(A,ye),V.needsLights=dE(A),V.lightsStateVersion=Le,V.needsLights&&(Fe.ambientLightColor.value=H.state.ambient,Fe.sunLights.value=H.state.sun,Fe.sunLightShadows.value=H.state.sunShadow,Fe.directionalLights.value=H.state.directional,Fe.directionalLightShadows.value=H.state.directionalShadow,Fe.spotLights.value=H.state.spot,Fe.spotLightShadows.value=H.state.spotShadow,Fe.rectAreaLights.value=H.state.rectArea,Fe.ltc_1.value=H.state.rectAreaLTC1,Fe.ltc_2.value=H.state.rectAreaLTC2,Fe.pointLights.value=H.state.point,Fe.pointLightShadows.value=H.state.pointShadow,Fe.hemisphereLights.value=H.state.hemi,Fe.sunShadowMatrix.value=H.state.sunShadowMatrix,Fe.sunShadowCascade.value=H.state.sunShadowCascade,Fe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Fe.spotLightMatrix.value=H.state.spotLightMatrix,Fe.spotLightMap.value=H.state.spotLightMap,Fe.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=n_(I.state.lightProbeGridArray),V.currentProgram=ut,V.uniformsList=null,ut}function lE(A,F,$,V,H){let _e=Se.get(A),Le=_e.currentProgram.id+","+V+","+H,ye=_e.programVariants.get(Le);return ye===void 0?(ye=Sa(A,F,$),_e.programVariants.set(Le,ye)):(_e.currentProgram=ye,_e.uniformsList=null,_e.outputColorSpace=V,_e.toneMapping=H),ye}function i_(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Ro.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function r_(A,F){let $=Se.get(A);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function uE(A,F,$,V,H){F.isScene!==!0&&(F=mt),W.resetTextureUnits();let _e=F.fog,Le=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,ye=Q===null?S.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ht.workingColorSpace,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,ze=C.get(V.envMap||Le,Ee),Ye=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ut=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!$.morphAttributes.position,at=!!$.morphAttributes.normal,Gt=!!$.morphAttributes.color,Pt=Gn;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Pt=S.toneMapping);let Rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,vn=Rt!==void 0?Rt.length:0,Oe=Se.get(V),Nn=I.state.lights;if(ve===!0&&(we===!0||A!==ee)){let Dt=A===ee&&V.id===X;J.setState(V,A,Dt)}let St=!1,Kr=!1;V.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Nn.state.version||H.isBatchedMesh&&Oe.batching===!1||!H.isBatchedMesh&&Oe.batching===!0||H.isBatchedMesh&&Oe.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Oe.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Oe.instancing===!1||!H.isInstancedMesh&&Oe.instancing===!0||H.isSkinnedMesh&&Oe.skinning===!1||!H.isSkinnedMesh&&Oe.skinning===!0||H.isInstancedMesh&&Oe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Oe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Oe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Oe.instancingMorph===!1&&H.morphTexture!==null||Oe.envMap!==ze||V.fog===!0&&Oe.fog!==_e||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==J.numPlanes||Oe.numIntersection!==J.numIntersection)||Oe.vertexAlphas!==Ye||Oe.vertexTangents!==ut||Oe.morphTargets!==Fe||Oe.morphNormals!==at||Oe.morphColors!==Gt||Oe.morphTargetsCount!==vn||Oe.numLightProbeGrids!==n_(I.state.lightProbeGridArray)?St=!0:(Oe.outputColorSpace!==ye||Oe.toneMapping!==Pt)&&(Kr=!0):(St=!0,Oe.__version=V.version);let bn=Oe.currentProgram;(St===!0||Kr===!0)&&(bn=Kr===!0?lE(V,F,H,ye,Pt):Sa(V,F,H),R&&V.isNodeMaterial&&R.onUpdateProgram(V,bn,Oe));let kl=!1,gr=!1,Jr=!1,yt=bn.getUniforms(),ln=Oe.uniforms;if(ie.useProgram(bn.program)&&(kl=!0,gr=!0,Jr=!0),V.id!==X&&(X=V.id,gr=!0),kl||ee!==A){ie.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),yt.setValue(U,"projectionMatrix",A.projectionMatrix),yt.setValue(U,"viewMatrix",A.matrixWorldInverse);let en=yt.map.cameraPosition;en!==void 0&&en.setValue(U,lt.setFromMatrixPosition(A.matrixWorld)),Ae.logarithmicDepthBuffer&&yt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&yt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,gr=!0,Jr=!0)}if(Oe.needsLights&&(Nn.state.sunShadowMap.length>0&&yt.setValue(U,"sunShadowMap",Nn.state.sunShadowMap,W),Nn.state.directionalShadowMap.length>0&&yt.setValue(U,"directionalShadowMap",Nn.state.directionalShadowMap,W),Nn.state.spotShadowMap.length>0&&yt.setValue(U,"spotShadowMap",Nn.state.spotShadowMap,W),Nn.state.pointShadowMap.length>0&&yt.setValue(U,"pointShadowMap",Nn.state.pointShadowMap,W)),H.isSkinnedMesh){yt.setOptional(U,H,"bindMatrix"),yt.setOptional(U,H,"bindMatrixInverse");let Dt=H.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),yt.setValue(U,"boneTexture",Dt.boneTexture,W))}H.isBatchedMesh&&(yt.setOptional(U,H,"batchingTexture"),yt.setValue(U,"batchingTexture",H._matricesTexture,W),yt.setOptional(U,H,"batchingIdTexture"),yt.setValue(U,"batchingIdTexture",H._indirectTexture,W),yt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&yt.setValue(U,"batchingColorTexture",H._colorsTexture,W));let di=$.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&D.update(H,$,bn),(gr||Oe.receiveShadow!==H.receiveShadow)&&(Oe.receiveShadow=H.receiveShadow,yt.setValue(U,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(ln.envMapIntensity.value=F.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=RI()),gr){if(yt.setValue(U,"toneMappingExposure",S.toneMappingExposure),Oe.needsLights&&hE(ln,Jr),_e&&V.fog===!0&&re.refreshFogUniforms(ln,_e),re.refreshMaterialUniforms(ln,V,pe,Ue,I.state.transmissionRenderTarget[A.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Dt=w,en=0;for(let Ci of I.state.lightProbeGridArray)Ci.texture!==null&&(Dt.textures[en]=Ci.texture,Dt.min[en]=Ci.boundingBox.min,Dt.max[en]=Ci.boundingBox.max,Dt.resolution[en]=Ci.resolution,Dt.intensity[en]=Ci.intensity,en++);for(let Ci in Dt)Dt[Ci].length=en;ln.probesSH.value=Dt.textures,ln.probesMin.value=Dt.min,ln.probesMax.value=Dt.max,ln.probesResolution.value=Dt.resolution,ln.probesIntensity.value=Dt.intensity}Ro.upload(U,i_(Oe),ln,W)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ro.upload(U,i_(Oe),ln,W),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&yt.setValue(U,"center",H.center),yt.setValue(U,"modelViewMatrix",H.modelViewMatrix),yt.setValue(U,"normalMatrix",H.normalMatrix),yt.setValue(U,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let Dt=V.uniformsGroups;for(let en=0,Ci=Dt.length;en<Ci;en++){let o_=Dt[en];ae.update(o_,bn),ae.bind(o_,bn)}}return bn}function hE(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function dE(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,F,$){let V=Se.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Se.get(A.texture).__webglTexture=F,Se.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let $=Se.get(A);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,$=0){Q=A,q=F,z=$;let V=null,H=!1,_e=!1;if(A){let ye=Se.get(A);if(ye.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(U.FRAMEBUFFER,ye.__webglFramebuffer),fe.copy(A.viewport),Me.copy(A.scissor),Je=A.scissorTest,ie.viewport(fe),ie.scissor(Me),ie.setScissorTest(Je),X=-1;return}else if(ye.__webglFramebuffer===void 0)W.setupRenderTarget(A);else if(ye.__hasExternalTextures)W.rebindTextures(A,Se.get(A.texture).__webglTexture,Se.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ye=A.depthTexture;if(ye.__boundDepthTexture!==Ye){if(Ye!==null&&Se.has(Ye)&&(A.width!==Ye.image.width||A.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(A)}}let Ee=A.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);let ze=Se.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ze[F])?V=ze[F][$]:V=ze[F],H=!0):A.samples>0&&W.useMultisampledRTT(A)===!1?V=Se.get(A).__webglMultisampledFramebuffer:Array.isArray(ze)?V=ze[$]:V=ze,fe.copy(A.viewport),Me.copy(A.scissor),Je=A.scissorTest}else fe.copy(Be).multiplyScalar(pe).round(),Me.copy(ct).multiplyScalar(pe).round(),Je=vt;if($!==0&&(V=v),ie.bindFramebuffer(U.FRAMEBUFFER,V)&&ie.drawBuffers(A,V),ie.viewport(fe),ie.scissor(Me),ie.setScissorTest(Je),H){let ye=Se.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,ye.__webglTexture,$)}else if(_e){let ye=F;for(let Ee=0;Ee<A.textures.length;Ee++){let ze=Se.get(A.textures[Ee]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ee,ze.__webglTexture,$,ye)}}else if(A!==null&&$!==0){let ye=Se.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ye.__webglTexture,$)}X=-1};function s_(A){let F=Se.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Ae.textureFormatReadable(A.format),F.__typeReadable=Ae.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,$,V,H,_e,Le,ye=0){if(!(A&&A.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let ze=ie.getBoundFramebuffer(U.READ_FRAMEBUFFER);ie.bindFramebuffer(U.READ_FRAMEBUFFER,Ee);try{let Ye=A.textures[ye],ut=Ye.format,Fe=Ye.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ye);let at=s_(Ye);if(at.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-V&&$>=0&&$<=A.height-H&&U.readPixels(F,$,V,H,oe.convert(ut),oe.convert(Fe),_e)}finally{ie.bindFramebuffer(U.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(A,F,$,V,H,_e,Le,ye=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(F>=0&&F<=A.width-V&&$>=0&&$<=A.height-H){let ze=ie.getBoundFramebuffer(U.READ_FRAMEBUFFER);ie.bindFramebuffer(U.READ_FRAMEBUFFER,Ee);let Ye=A.textures[ye],ut=Ye.format,Fe=Ye.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ye);let at=s_(Ye);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Gt),U.bufferData(U.PIXEL_PACK_BUFFER,_e.byteLength,U.STREAM_READ),U.readPixels(F,$,V,H,oe.convert(ut),oe.convert(Fe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ie.bindFramebuffer(U.READ_FRAMEBUFFER,ze);let Pt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wy(U,Pt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Gt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_e),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Gt),U.deleteSync(Pt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,$=0){let V=Math.pow(2,-$),H=Math.floor(A.image.width*V),_e=Math.floor(A.image.height*V),Le=F!==null?F.x:0,ye=F!==null?F.y:0;W.setTexture2D(A,0),ie.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Le,ye,H,_e),ie.unbindTexture()},this.copyTextureToTexture=function(A,F,$=null,V=null,H=0,_e=0){let Le,ye,Ee,ze,Ye,ut,Fe,at,Gt,Pt=A.isCompressedTexture?A.mipmaps[_e]:A.image;if($!==null)Le=$.max.x-$.min.x,ye=$.max.y-$.min.y,Ee=$.isBox3?$.max.z-$.min.z:1,ze=$.min.x,Ye=$.min.y,ut=$.isBox3?$.min.z:0;else{let yt=Math.pow(2,-H);Le=Math.floor(A.width*yt),ye=Math.floor(A.height*yt),A.isDataArrayTexture?Ee=Pt.depth:A.isData3DTexture?Ee=Math.floor(Pt.depth*yt):Ee=1,ze=0,Ye=0,ut=0}V!==null?(Fe=V.x,at=V.y,Gt=V.z):(Fe=0,at=0,Gt=0);let Rt=oe.convert(F.format),vn=oe.convert(F.type),Oe;F.isData3DTexture?(W.setTexture3D(F,0),Oe=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(W.setTexture2DArray(F,0),Oe=U.TEXTURE_2D_ARRAY):(W.setTexture2D(F,0),Oe=U.TEXTURE_2D),ie.activeTexture(U.TEXTURE0),ie.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),ie.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ie.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let Nn=ie.getParameter(U.UNPACK_ROW_LENGTH),St=ie.getParameter(U.UNPACK_IMAGE_HEIGHT),Kr=ie.getParameter(U.UNPACK_SKIP_PIXELS),bn=ie.getParameter(U.UNPACK_SKIP_ROWS),kl=ie.getParameter(U.UNPACK_SKIP_IMAGES);ie.pixelStorei(U.UNPACK_ROW_LENGTH,Pt.width),ie.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pt.height),ie.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),ie.pixelStorei(U.UNPACK_SKIP_ROWS,Ye),ie.pixelStorei(U.UNPACK_SKIP_IMAGES,ut);let gr=A.isDataArrayTexture||A.isData3DTexture,Jr=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let yt=Se.get(A),ln=Se.get(F),di=Se.get(yt.__renderTarget),Dt=Se.get(ln.__renderTarget);ie.bindFramebuffer(U.READ_FRAMEBUFFER,di.__webglFramebuffer),ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let en=0;en<Ee;en++)gr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.get(A).__webglTexture,H,ut+en),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.get(F).__webglTexture,_e,Gt+en)),U.blitFramebuffer(ze,Ye,ze+Le,Ye+ye,Fe,at,Fe+Le,at+ye,U.DEPTH_BUFFER_BIT,U.NEAREST);ie.bindFramebuffer(U.READ_FRAMEBUFFER,null),ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||Se.has(A)){let yt=Se.get(A),ln=Se.get(F);ie.bindFramebuffer(U.READ_FRAMEBUFFER,k),ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let di=0;di<Ee;di++)gr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.__webglTexture,H,ut+di):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,H),Jr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,_e,Gt+di):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,_e),H!==0?U.blitFramebuffer(ze,Ye,ze+Le,Ye+ye,Fe,at,Fe+Le,at+ye,U.COLOR_BUFFER_BIT,U.NEAREST):Jr?U.copyTexSubImage3D(Oe,_e,Fe,at,Gt+di,ze,Ye,Le,ye):U.copyTexSubImage2D(Oe,_e,Fe,at,ze,Ye,Le,ye);ie.bindFramebuffer(U.READ_FRAMEBUFFER,null),ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Jr?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Oe,_e,Fe,at,Gt,Le,ye,Ee,Rt,vn,Pt.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Oe,_e,Fe,at,Gt,Pt.width,Pt.height,Ee,Rt,Pt.data):U.texSubImage3D(Oe,_e,Fe,at,Gt,Le,ye,Ee,Rt,vn,Pt):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,_e,Fe,at,Le,ye,Rt,vn,Pt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,_e,Fe,at,Pt.width,Pt.height,Rt,Pt.data):U.texSubImage2D(U.TEXTURE_2D,_e,Fe,at,Le,ye,Rt,vn,Pt);ie.pixelStorei(U.UNPACK_ROW_LENGTH,Nn),ie.pixelStorei(U.UNPACK_IMAGE_HEIGHT,St),ie.pixelStorei(U.UNPACK_SKIP_PIXELS,Kr),ie.pixelStorei(U.UNPACK_SKIP_ROWS,bn),ie.pixelStorei(U.UNPACK_SKIP_IMAGES,kl),_e===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Oe),ie.unbindTexture()},this.initRenderTarget=function(A){Se.get(A).__webglFramebuffer===void 0&&W.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?W.setTextureCube(A,0):A.isData3DTexture?W.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?W.setTexture2DArray(A,0):W.setTexture2D(A,0),ie.unbindTexture()},this.resetState=function(){q=0,z=0,Q=null,ie.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var px={type:"change"},am={type:"start"},gx={type:"end"},Xh=new Er,mx=new pn,CI=Math.cos(70*Fh.DEG2RAD),sn=new L,qn=2*Math.PI,Et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},om=1e-6,bc=class extends oc{constructor(e,t=null){super(e,t),this.state=Et.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oi.ROTATE,MIDDLE:Oi.DOLLY,RIGHT:Oi.PAN},this.touches={ONE:Ui.ROTATE,TWO:Ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Ln,this._lastTargetPosition=new L,this._quat=new Ln().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mo,this._sphericalDelta=new Mo,this._scale=1,this._panOffset=new L,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new L,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=NI.bind(this),this._onPointerDown=PI.bind(this),this._onPointerUp=DI.bind(this),this._onContextMenu=VI.bind(this),this._onMouseWheel=UI.bind(this),this._onKeyDown=FI.bind(this),this._onTouchStart=kI.bind(this),this._onTouchMove=BI.bind(this),this._onMouseDown=LI.bind(this),this._onMouseMove=OI.bind(this),this._interceptControlDown=zI.bind(this),this._interceptControlUp=HI.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Et.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(px),this.update(),this.state=Et.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=qn:i>Math.PI&&(i-=qn),r<-Math.PI?r+=qn:r>Math.PI&&(r-=qn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=sn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Xh.origin.copy(this.object.position),Xh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xh.direction))<CI?this.object.lookAt(this.target):(mx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xh.intersectPlane(mx,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>om||8*(1-this._lastQuaternion.dot(this.object.quaternion))>om||this._lastTargetPosition.distanceToSquared(this.target)>om?(this.dispatchEvent(px),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?qn/60*this.autoRotateSpeed*e:qn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;sn.copy(r).sub(this.target);let s=sn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/t.clientHeight),this._rotateUp(qn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/t.clientHeight),this._rotateUp(qn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function PI(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function NI(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function DI(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gx),this.state=Et.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function LI(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Et.DOLLY;break;case Oi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Et.ROTATE}break;case Oi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Et.PAN}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(am)}function OI(n){switch(this.state){case Et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function UI(n){this.enabled===!1||this.enableZoom===!1||this.state!==Et.NONE||(n.preventDefault(),this.dispatchEvent(am),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(gx))}function FI(n){this.enabled!==!1&&this._handleKeyDown(n)}function kI(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ui.ROTATE:if(this.enableRotate===!1){this.state=Et.NONE;break}this._handleTouchStartRotate(n),this.state=Et.TOUCH_ROTATE;break;case Ui.PAN:if(this.enablePan===!1){this.state=Et.NONE;break}this._handleTouchStartPan(n),this.state=Et.TOUCH_PAN;break;default:this.state=Et.NONE}break;case 2:switch(this.touches.TWO){case Ui.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Et.TOUCH_DOLLY_PAN;break;case Ui.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Et.TOUCH_DOLLY_ROTATE;break;default:this.state=Et.NONE}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(am)}function BI(n){switch(this._trackPointer(n),this.state){case Et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Et.NONE}}function VI(n){this.enabled!==!1&&n.preventDefault()}function zI(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function HI(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ie={w:695,d:306,h:265},wn={x0:0,x1:30,z0:0,z1:291,h:80},Yt={x0:30,x1:542,z0:0,z1:306,h:1.4},Cr=[{x0:0,x1:65,z0:291,z1:306},{x0:636,x1:695,z0:289,z1:306}],Tn={z0:40,z1:210,y0:80,h:180},_n={z0:185,z1:275,h:210},An={x0:651,x1:695,z0:88,z1:142,h:82},ps=50,Do=[["navy","\uB124\uC774\uBE44",[24,35,48],[86,106,130]],["ivory","\uC544\uC774\uBCF4\uB9AC",[169,156,143],[208,196,183]],["lightgray","\uB77C\uC774\uD2B8\uADF8\uB808\uC774",[71,68,66],[166,162,160]],["charcoal","\uCC28\uCF5C",[28,27,25],[98,96,94]],["beige","\uBCA0\uC774\uC9C0",[131,115,108],[190,176,169]]],Sc=[["01","#b07a48"],["02","#e9e6dc"],["03","#7b5f47"],["04","#a8623a"],["05","#6d5d52"],["06","#bdb7a3"],["07","#d0a463"],["08","#c3ad8c"],["10","#c9cccb"],["11","#a8adaa"],["12","#d9d5c4"]],$h=["fridge","steelShelf","bookshelf","lowTable","desk","drawers","box","sill"],ms={fridge:{},steelShelf:{},bookshelf:{},lowTable:{},foldedTable:{},desk:{},chair:{},sofa:{},drawers:{},hanger:{},mattress:{on:["mattress"]},microwave:{on:$h},cooler:{on:$h},bin:{on:$h},box:{on:$h}},cm=[{type:"fridge",name:"\uB0C9\uC7A5\uACE0",w:50,d:47,h:125,x:56.5,z:33,rot:90},{type:"bookshelf",name:"\uB098\uBB34 \uCC45\uC7A5",w:80,d:40,h:190,x:50,z:251,rot:90},{type:"steelShelf",name:"\uCCA0\uC81C \uCC45\uC7A5",w:91,d:48,h:190,x:642.5,z:24,rot:0},{type:"lowTable",name:"\uC88C\uC2DD \uD14C\uC774\uBE14",w:150,d:75,h:33,x:215,z:75,rot:0,est:!0},{type:"mattress",name:"\uC811\uC774\uC2DD \uB9E4\uD2B8\uB9AC\uC2A4 1",w:66.7,d:110,h:45,x:160,z:272,rot:90,fold:"closed",ply:3,estH:!0},{type:"mattress",name:"\uC811\uC774\uC2DD \uB9E4\uD2B8\uB9AC\uC2A4 2",w:66.7,d:110,h:45,x:270,z:272,rot:90,fold:"closed",ply:3,estH:!0},{type:"microwave",name:"\uC804\uC790\uB808\uC778\uC9C0",w:47,d:36,h:28,x:56.5,z:33,rot:90,est:!0},{type:"cooler",name:"\uC544\uC774\uC2A4\uBC15\uC2A4",w:85,d:43,h:43,x:642.5,z:24,rot:0,est:!0},{type:"bin",name:"\uC218\uB0A9\uD568",w:40,d:55,h:30,x:52,z:90,rot:180,est:!0}],_x=[["mattress","\uB9E4\uD2B8\uB9AC\uC2A4 \uC2F1\uAE00",200,100,20],["mattress","\uB9E4\uD2B8\uB9AC\uC2A4 \uC288\uD37C\uC2F1\uAE00",200,110,20],["mattress","\uB9E4\uD2B8\uB9AC\uC2A4 \uD038",200,150,20],["lowTable","\uC88C\uC2DD \uD14C\uC774\uBE14",120,60,33],["sofa","2\uC778 \uC18C\uD30C",140,80,78],["bookshelf","\uCC45\uC7A5",80,30,180],["drawers","\uC11C\uB78D\uC7A5",60,45,80],["box","\uC9C1\uC811 \uC785\uB825",60,60,60]];var lm=n=>[[n.x0,n.z0],[n.x1,n.z0],[n.x1,n.z1],[n.x0,n.z1]];function Pr(n){let e=n.rot*Math.PI/180,t=Math.cos(e),i=Math.sin(e);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,s])=>{let o=r*n.w/2,a=s*n.d/2;return[n.x+o*t+a*i,n.z-o*i+a*t]})}function rr(n){let e=n.map(i=>i[0]),t=n.map(i=>i[1]);return{x0:Math.min(...e),x1:Math.max(...e),z0:Math.min(...t),z1:Math.max(...t)}}function um(n,e,t=.5){for(let i of[n,e])for(let r=0;r<i.length;r++){let[s,o]=i[r],[a,c]=i[(r+1)%i.length],l=Math.hypot(a-s,c-o),u=(c-o)/l,h=(s-a)/l,d=n.map(g=>g[0]*u+g[1]*h),m=e.map(g=>g[0]*u+g[1]*h);if(Math.max(...d)-Math.min(...m)<=t||Math.max(...m)-Math.min(...d)<=t)return!1}return!0}var yx=(n,e,t)=>{let i=n.rot*Math.PI/180,r=e-n.x,s=t-n.z,o=r*Math.cos(i)-s*Math.sin(i),a=r*Math.sin(i)+s*Math.cos(i);return Math.abs(o)<=n.w/2&&Math.abs(a)<=n.d/2},hm=(()=>{let n=_n.z1-_n.z0,e=[[Ie.w,_n.z1]];for(let t=0;t<=12;t++){let i=t/12*(Math.PI/2);e.push([Ie.w-n*Math.sin(i),_n.z1-n*Math.cos(i)])}return e})(),xx=[{name:"\uCC3D\uD2C0",poly:lm(wn),top:wn.h},{name:"\uC138\uBA74\uB300",poly:lm(An),top:An.h},...Cr.map(n=>({name:"\uAE30\uB465",poly:lm(n),top:Ie.h}))];function Nr(n){let e=new Map,t=[...n.filter(i=>!ms[i.type].on),...n.filter(i=>ms[i.type].on)];for(let i of t){let r=i.x<=Yt.x1?Yt.h:0,s=null,o=ms[i.type].on;if(o){for(let[a,c]of e){let l=c.y+c.it.h;o.includes(c.it.type)&&l>r&&yx(c.it,i.x,i.z)&&(r=l,s=a)}o.includes("sill")&&i.x<=wn.x1&&i.z<=wn.z1&&wn.h>r&&(r=wn.h,s=null)}e.set(i.id,{it:i,y:r,base:s})}return e}function vx(n,e,t,i,r=[]){let s=ms[n.type].on??[],o=t.filter(c=>s.includes(c.type)&&c.id!==n.id&&!r.includes(c.id)).map(c=>({y:i.get(c.id).y+c.h,has:l=>yx(c,l.x,l.z)}));s.includes("sill")&&o.push({y:wn.h,has:c=>c.x>=wn.x0&&c.x<=wn.x1&&c.z>=wn.z0&&c.z<=wn.z1});for(let c of o.sort((l,u)=>u.y-l.y)){let l=e(c.y);if(l&&c.has(l))return{...l,y:c.y}}let a=e(Yt.h);return a&&{...a,y:a.x<=Yt.x1?Yt.h:0}}function Dr(n,e){let t=[];for(let[i,r]of e)r.base===n&&t.push(i,...Dr(i,e));return t}function dm(n,e=Nr(n)){let t=new Map(n.map(s=>[s.id,[]])),i=(s,o)=>{t.get(s).includes(o)||t.get(s).push(o)},r=new Map(n.map(s=>[s.id,Pr(s)]));return n.forEach((s,o)=>{let a=r.get(s.id),c=e.get(s.id).y,l=rr(a);(l.x0<-.5||l.z0<-.5||l.x1>Ie.w+.5||l.z1>Ie.d+.5)&&i(s.id,"\uBCBD \uBC16\uC73C\uB85C \uB098\uAC10"),c+s.h>Ie.h&&i(s.id,"\uCC9C\uC7A5\uBCF4\uB2E4 \uB192\uC74C");for(let u of xx)c<u.top-.5&&um(a,u.poly)&&i(s.id,`${u.name} \uC790\uB9AC\uC640 \uACB9\uCE68`);c<_n.h&&um(a,hm)&&i(s.id,"\uBB38 \uC5EC\uB294 \uACF5\uAC04\uC744 \uB9C9\uC74C");for(let u of n.slice(o+1)){let h=e.get(u.id).y;c<h+u.h-.5&&h<c+s.h-.5&&um(a,r.get(u.id))&&(i(s.id,`${u.name} \uC790\uB9AC\uC640 \uACB9\uCE68`),i(u.id,`${s.name} \uC790\uB9AC\uC640 \uACB9\uCE68`))}}),t}var bx=(n,e,t)=>{let i=t.get(n.id).y,r=new Set([n.id,...Dr(n.id,t)]);return[...xx.filter(s=>i<s.top-.5).map(s=>({...rr(s.poly),name:s.name})),...e.filter(s=>{let o=t.get(s.id);return!r.has(s.id)&&o.y<i+n.h-.5&&i<o.y+s.h-.5}).map(s=>({...rr(Pr(s)),name:s.name}))]},Sx=({type:n,w:e,d:t,h:i,alt:r})=>n==="foldedTable"?{type:"lowTable",w:Math.max(e,i),d:Math.min(e,i),h:r??33,alt:t}:{type:"foldedTable",w:Math.min(e,t),d:r??8,h:Math.min(260,Math.max(e,t)),alt:i};function Ex(n,e){let t=n.rot*Math.PI/180,i=c=>Math.round(c*10)/10,r=c=>({x:n.x+c*Math.cos(t),z:n.z-c*Math.sin(t)});if(n.fold==="open")return{fold:"closed",w:i(n.w/3),h:i(n.h*3),...r(-(n.dir??1)*n.w/3)};let s=[1,-1,0].map(c=>({fold:"open",w:Math.round(n.w*3),h:i(n.h/3),dir:c,...r(c*n.w)})),o=c=>{let l=e.map(d=>d.id===n.id?{...d,...c}:d),u=Nr(e),h=Nr(l);return!dm(l,h).get(n.id).length&&l.every(d=>u.get(d.id).y===h.get(d.id).y)},a=c=>{let l=rr(Pr({...n,...c}));return l.x0>-1&&l.z0>-1&&l.x1<Ie.w+1&&l.z1<Ie.d+1};return s.find(o)??s.find(a)??s[2]}function Mx(n,e,t=Nr(e)){let i=rr(Pr(n)),r=bx(n,e,t),s=(i.x0+i.x1)/2,o=(i.z0+i.z1)/2,a=(d,m)=>{let[g,x,_,f]=d==="x"?["x0","x1","z0","z1"]:["z0","z1","x0","x1"],E=d==="x"?o:s,P={at:m?d==="x"?Ie.w:Ie.d:0,name:"\uBCBD",side:E};for(let w of r){if(w[_]>=i[f]-.5||w[f]<=i[_]+.5)continue;let N=m?w[g]:w[x];if(m?N>=i[x]-.5&&N<P.at:N<=i[g]+.5&&N>P.at){let I=Math.max(w[_],i[_]),p=Math.min(w[f],i[f]);P={at:N,name:w.name,side:E>=I&&E<=p?E:(I+p)/2}}}return P},c=a("x",!1),l=a("x",!0),u=a("z",!1),h=a("z",!0);return[{dir:"\uCC3D\uBB38 \uCABD",name:c.name,from:[c.at,c.side],to:[i.x0,c.side]},{dir:"\uBB38 \uCABD",name:l.name,from:[i.x1,l.side],to:[l.at,l.side]},{dir:"\uAC8C\uC2DC\uD310 \uCABD",name:u.name,from:[u.side,u.at],to:[u.side,i.z0]},{dir:"\uD654\uC774\uD2B8\uBCF4\uB4DC \uCABD",name:h.name,from:[h.side,i.z1],to:[h.side,h.at]}].map(d=>({...d,cm:Math.max(0,Math.round((d.to[0]-d.from[0]+d.to[1]-d.from[1])*10)/10)}))}function fm(n,e,t,i,r=!0){let s={...n,x:Math.round(e),z:Math.round(t)},o=rr(Pr(s));if(r){let c=Nr(i.map(h=>h.id===n.id?s:h)),l=bx(s,i,c).filter(h=>h.x0<o.x1+6&&h.x1>o.x0-6&&h.z0<o.z1+6&&h.z1>o.z0-6),u=(h,d,m)=>{let g=0,x=5;for(let _ of m)for(let f of[_-h,_-d])Math.abs(f)<x&&(x=Math.abs(f),g=f);return g};s.x+=u(o.x0,o.x1,[0,Ie.w,...l.flatMap(h=>[h.x0,h.x1])]),s.z+=u(o.z0,o.z1,[0,Ie.d,...l.flatMap(h=>[h.z0,h.z1])]),o=rr(Pr(s))}let a=(c,l,u)=>l-c>u?u/2-(c+l)/2:c<0?-c:l>u?u-l:0;return{x:s.x+a(o.x0,o.x1,Ie.w),z:s.z+a(o.z0,o.z1,Ie.d)}}var Ec=class n extends tn{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,r=t.color!==void 0?new Xe(t.color):new Xe(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new pn,h=new L,d=new L,m=new L,g=new pt,x=new L(0,0,-1),_=new wt,f=new L,E=new L,P=new wt,w=new pt,N=new On(s,o,{samples:l,type:Fn}),I=new gn({name:c.name!==void 0?c.name:"unspecified",uniforms:kh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});I.uniforms.tDiffuse.value=N.texture,I.uniforms.color.value=r,I.uniforms.textureMatrix.value=w,this.material=I,this.onBeforeRender=function(p,y,b){let S=this.getReflectionCamera(b);if(d.setFromMatrixPosition(i.matrixWorld),m.setFromMatrixPosition(b.matrixWorld),g.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),f.subVectors(d,m),f.dot(h)>0===!0&&this.forceUpdate===!1)return;f.reflect(h).negate(),f.add(d),g.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(m),E.subVectors(d,x),E.reflect(h).negate(),E.add(d),S.position.copy(f),S.up.set(0,1,0),S.up.applyMatrix4(g),S.up.reflect(h),S.lookAt(E),S.far=b.far,S.updateMatrixWorld(),S.projectionMatrix.copy(b.projectionMatrix),S.projectionMatrix.elements[8]*=-1,S.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(S.projectionMatrix),w.multiply(S.matrixWorldInverse),w.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(S.matrixWorldInverse),_.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let R=S.projectionMatrix;S.isOrthographicCamera?(P.x=(Math.sign(_.x)+R.elements[8])/R.elements[0],P.y=(Math.sign(_.y)+R.elements[9])/R.elements[5],P.z=-b.far,P.w=1):(P.x=(Math.sign(_.x)+R.elements[8])/R.elements[0],P.y=(Math.sign(_.y)+R.elements[9])/R.elements[5],P.z=-1,P.w=(1+R.elements[10])/R.elements[14]),_.multiplyScalar(2/_.dot(P)),R.elements[2]=_.x,R.elements[6]=_.y,S.isOrthographicCamera?(R.elements[10]=_.z-a,R.elements[14]=_.w-1):(R.elements[10]=_.z+1-a,R.elements[14]=_.w),i.visible=!1;let v=p.getRenderTarget(),k=p.xr.enabled,B=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(N),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(y,S),p.xr.enabled=k,p.shadowMap.autoUpdate=B,p.setRenderTarget(v);let q=b.viewport;q!==void 0&&p.state.viewport(q),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return N},this.dispose=()=>{super.dispose(),N.dispose(),i.material.dispose()},this.getReflectionCamera=function(p){let y=this._reflectionCameras.get(p);return y===void 0&&(y=p.clone(),this._reflectionCameras.set(p,y)),y}}};Ec.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Tx(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Ot;c.morphTargetsRelative=a;let l=0;for(let u=0;u<n.length;++u){let h=n[u],d=0,m=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let m=n[d].index;for(let g=0;g<m.count;++g)h.push(m.getX(g)+u);u+=n[d].attributes.position.count}c.setIndex(h)}for(let u in s){let h=wx(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let m=[];for(let x=0;x<o[u].length;++x)m.push(o[u][x][d]);let g=wx(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function wx(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Wn:u.gpuType;if(r===-1&&(r=h),r!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new un(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,m=u.count;d<m;d++)for(let g=0;g<t;g++){let x=u.getComponent(d,g);a.setComponent(d+h,g,x)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var GI=new Float64Array(1),iL=new Int32Array(GI.buffer);var WI=`
varying vec4 vBake, vTone; varying vec3 vAt; uniform float lift;
vec3 inRoom(vec3 p, vec3 d) { // \uBC29 \uBCBD\uAE4C\uC9C0\uC758 \uAC70\uB9AC\uB97C \uB530\uC838 \uBC18\uC0AC \uBC29\uD5A5\uC744 \uB9DE\uCD98\uB2E4
  vec3 hi = vec3(${Ie.w/100}, ${Ie.h/100}, ${Ie.d/100}), q = clamp(p, vec3(.01), hi - .01), e = d + vec3(1e-5), t = max(-q / e, (hi - q) / e);
  return normalize(q + d * min(t.x, min(t.y, t.z)) - vec3(3.6, 1.4, 1.55));
}
vec3 mirrored(vec3 v, vec3 n, float r) {
  vec3 d = normalize(mix(reflect(-v, n), n, r * r * r * r));
  return textureLod(envMap, envMapRotation * inRoom(vAt, transformDirectionByInverseViewMatrix(d, viewMatrix)), roughnessToMip(r)).rgb * envMapIntensity;
}`,qI=`
vec3 lamp = normalize((viewMatrix * vec4(vec3(clamp(vAt.x, 1.0, 6.0), 2.65, 1.53) - vAt, 0.)).xyz);
float bump = clamp((max(dot(geometryNormal, lamp), 0.) + .35) / (max(dot(normalize(vNormal), lamp), 0.) + .35), .4, 1.6);
vec4 baked = max(vBake, 0.);
// \uC774\uBBF8 \uACC4\uC0B0\uD55C \uC8FC\uBCC0 \uAC1C\uBC29\uB3C4\uB85C \uAC00\uAD6C \uBC11\uACFC \uBAA8\uC11C\uB9AC\uC758 \uC811\uCD09 \uADF8\uB9BC\uC790\uB97C \uBCF4\uAC15\uD55C\uB2E4.
float contact = 1. - .42 * pow(1. - saturate(baked.a), 2.);
irradiance += (baked.rgb * bump + lift * exp(-3. * baked.g)) * contact; // lift: \uBCBD\uC744 \uC228\uAE30\uACE0 \uBCFC \uB54C, \uBCBD\uC5D0 \uBD99\uC5B4 \uCE84\uCE84\uD558\uB358 \uBA74\uC744 \uC54C\uC544\uBCFC \uB9CC\uD07C \uBC1D\uD78C\uB2E4
float open = clamp(pow(saturate(dot(geometryNormal, geometryViewDir)) + baked.a, exp2(-16. * material.roughness - 1.)) - 1. + baked.a, 0., 1.) * .55 + .45; // \uAD6C\uC11D\uC77C\uC218\uB85D \uBC18\uC0AC\uB97C \uC904\uC778\uB2E4
radiance += mirrored(geometryViewDir, geometryNormal, material.roughness) * open;
#ifdef USE_CLEARCOAT
  clearcoatRadiance += mirrored(geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness) * open;
#endif`,Mc={value:0};function mm(n){n.uniforms.lift=Mc;let e=(t,i,r)=>t.replace(`#include <${i}>`,r);n.vertexShader=e(e(n.vertexShader,"common",`#include <common>
attribute vec4 bake, tone; varying vec4 vBake, vTone; varying vec3 vAt;`),"begin_vertex",`#include <begin_vertex>
vBake = bake; vTone = tone; vAt = (modelMatrix * vec4(position, 1.)).xyz * .01;`),n.fragmentShader=e(n.fragmentShader,"lights_physical_pars_fragment",`#include <lights_physical_pars_fragment>${WI}`),n.fragmentShader=e(n.fragmentShader,"roughnessmap_fragment",`float roughnessFactor = roughness * vTone.a; diffuseColor.rgb *= vTone.rgb * vTone.rgb;
#ifdef USE_MAP
 roughnessFactor *= sampledDiffuseColor.a; diffuseColor.a = opacity;
#endif`),n.fragmentShader=e(n.fragmentShader,"lights_fragment_maps",qI)}var Lr={dark:{value:new L},light:{value:new L}};function XI(n){mm(n),n.uniforms.yarnDark=Lr.dark,n.uniforms.yarnLight=Lr.light,n.fragmentShader=`uniform vec3 yarnDark, yarnLight;
${n.fragmentShader}`.replace("#include <map_fragment>","vec4 sampledDiffuseColor = texture2D(map, vMapUv); diffuseColor.rgb = pow(mix(yarnDark, yarnLight, sampledDiffuseColor.r) * sampledDiffuseColor.g, vec3(2.2));")}var $I=n=>{let e=n.map(([t,i,r,s])=>`(abs(vAt.x - ${t.toFixed(4)}) < ${r.toFixed(4)} && abs(vAt.z - ${i.toFixed(4)}) < ${s.toFixed(4)})`).join(" || ");return t=>{mm(t),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`if (${e}) discard;
#include <map_fragment>`)}};function Cx(n){let e=new Map,t=new Map,i=(d,m)=>(e.has(d)||e.set(d,m()),e.get(d)),r=d=>{if(!t.has(d)){let m=new rs,g=new rs;m.colorSpace=fn,t.set(d,{map:m,normalMap:g})}return t.get(d)};function s(d,{color:m,normal:g,px:x,py:_}){let{map:f,normalMap:E}=r(d);for(let P of[f,E])P.image={data:P===f?m:g,width:x,height:_},P.wrapS=P.wrapT=oo,P.magFilter=mn,P.minFilter=vi,P.generateMipmaps=!0,P.anisotropy=8,P.needsUpdate=!0}let o=(d,m=[1,1,1],g)=>{let x=new(d.clearcoat?nc:So)(d);x.onBeforeCompile=mm;let _=1-.7*x.metalness;return x.userData={size:g,tint:x.color.toArray().map((f,E)=>f*m[E]*_)},x},a=(d,m,g,x)=>i(`t:${d}:${g}:${x}`,()=>{let _=new Xe(g),f=m.userData.tint;return{base:m,tone:[..._.toArray().map(E=>Math.round(Math.sqrt(E)*255)),Math.round(x*255)],metalness:m.metalness,userData:{size:m.userData.size,tint:f.map((E,P)=>E*_.toArray()[P])}}}),c=(d,m={})=>i(`${d}:${JSON.stringify(m)}`,()=>o({...r(d),roughness:1,...m},n[d].tint,n[d].size)),l=(d,m=.5,g={})=>{let x=`p:${JSON.stringify(g)}`;return a(x,i(x,()=>o({...r("orangePeel"),roughness:1,normalScale:new he(.35,.35),...g},void 0,n.orangePeel.size)),d,Math.min(1,m/.9))},u=(d,m=.5,g={})=>{let x=`f:${JSON.stringify(g)}`;return a(x,i(x,()=>o({color:"#ffffff",roughness:1,...g})),d,m)},h=(d,m)=>a(d,c(d),m,1);return{fill:s,paint:l,plain:u,postcards:()=>c("postcards"),carpet:()=>{let d=c("carpet");return d.map.colorSpace=Ei,d.onBeforeCompile=XI,d},vinyl:()=>c("vinyl"),wall:()=>c("plaster"),pillar:()=>c("plaster",{transparent:!0}),pillarTop:()=>i("pillarTop",()=>o({color:"#000000",emissive:"#7d8487",transparent:!0})),ceiling:d=>{let m=c("ceiling");return m.onBeforeCompile=$I(d),m},cork:()=>c("cork"),quilt:()=>c("quilt"),card:(d="#ffffff")=>h("cardboard",d),steel:()=>c("brushed",{metalness:.92}),cloth:d=>h("fabric",d),walnut:()=>c("walnut",{clearcoat:.25,clearcoatRoughness:.35}),espresso:()=>c("espresso"),oak:()=>c("oak"),honey:()=>c("honey",{clearcoat:.3,clearcoatRoughness:.4}),orange:()=>c("orange",{clearcoat:.2}),molding:()=>c("molding"),chrome:()=>u("#d9dadb",.12,{metalness:1}),satin:()=>u("#b9babb",.32,{metalness:1}),rubber:()=>l("#2b2929",.7),black:()=>l("#161617",.45),white:()=>l("#eceae4",.42)}}var pm=new L,Ax=new L,Ix=new L,Mi=new L;function Rx(n,e,{turn:t=!1,shift:i=[0,0]}={}){let r=n.attributes.position,s=new Float32Array(r.count*2),o=[pm,Ax,Ix];for(let a=0;a<r.count;a+=3){o.forEach((h,d)=>h.fromBufferAttribute(r,a+d)),Mi.copy(Ax).sub(pm).cross(Ix.clone().sub(pm));let c=Math.abs(Mi.x),l=Math.abs(Mi.y),u=Math.abs(Mi.z);o.forEach((h,d)=>{let m,g;l>=c&&l>=u?(m=h.x,g=-h.z*Math.sign(Mi.y||1)):c>=u?(m=-h.z*Math.sign(Mi.x||1),g=h.y):(m=h.x*Math.sign(Mi.z||1),g=h.y),t&&([m,g]=[g,-m]),s[(a+d)*2]=m/e[0]+i[0],s[(a+d)*2+1]=g/e[1]+i[1]})}n.setAttribute("uv",new un(s,2))}var YI=.08;function jI(n,e,t,i,r=YI){let s=[n/2,e/2,t/2],o=[],a=[],c=s.map(h=>{let d=i?i>.008?[-h,-h+i*.29,-h+i*.62]:[-h]:[],m=Math.max(1,Math.ceil(2*(h-i)/r));return[...d,...Array.from({length:m+1},(g,x)=>-h+i+2*(h-i)*x/m),...d.map(g=>-g).reverse()]}),l=(h,d,m)=>{let g=h.map((f,E)=>Math.max(-s[E]+i,Math.min(s[E]-i,f))),x=h.map((f,E)=>f-g[E]),_=Math.hypot(...x);if(i&&_>1e-9)a.push(x[0]/_,x[1]/_,x[2]/_),o.push(g[0]+x[0]/_*i,g[1]+x[1]/_*i,g[2]+x[2]/_*i);else{for(let f=0;f<3;f++)a.push(f===d?m:0);o.push(...h)}};for(let h=0;h<3;h++)for(let d of[-1,1]){let m=(h+1)%3,g=(h+2)%3,x=c[m],_=c[g];for(let f=0;f<x.length-1;f++)for(let E=0;E<_.length-1;E++){let P=(N,I)=>{let p=[0,0,0];return p[h]=d*s[h],p[m]=x[N],p[g]=_[I],p},w=d>0?[[f,E],[f+1,E],[f+1,E+1],[f,E],[f+1,E+1],[f,E+1]]:[[f,E],[f+1,E+1],[f+1,E],[f,E],[f,E+1],[f+1,E+1]];for(let[N,I]of w)l(P(N,I),h,d)}}let u=new Ot;return u.setAttribute("position",new dt(o,3)),u.setAttribute("normal",new dt(a,3)),u}var Lo=class{constructor(e,t=!0){this.m=e,this.solid=t,this.parts=new Map,this.blocks=[],this.grids=[]}add(e,t,i,r){let s=e.index?e.toNonIndexed():e;for(let c of Object.keys(s.attributes))["position","normal"].includes(c)||s.deleteAttribute(c);t.userData.size&&!r?.world?Rx(s,t.userData.size,r):s.setAttribute("uv",new un(new Float32Array(s.attributes.position.count*2),2)),i&&s.applyMatrix4(i),r?.world&&Rx(s,t.userData.size,r);let o=new Uint8Array(s.attributes.position.count*4);if(t.tone)for(let c=0;c<o.length;c++)o[c]=t.tone[c&3];else o.fill(255);s.setAttribute("tone",new un(o,4,!0));let a=t.base??t;return this.parts.has(a)||this.parts.set(a,[]),this.parts.get(a).push(s),s}block(e,t,i,r,s,o,a){this.blocks.push([r-e/2,s,o-i/2,r+e/2,s+t,o+i/2,...a.userData.tint])}box(e,t,i,r,s,o,a,c=.002,l={}){let u=Math.min(c,e/2-1e-5,t/2-1e-5,i/2-1e-5),h=new pt().makeRotationFromEuler(new Zn(...l.rot??[0,0,0])).setPosition(r,s+t/2,o);if(this.add(jI(e,t,i,u>4e-4?u:0,l.step),a,h,l),this.solid&&[e,t,i].sort((d,m)=>d-m)[1]>.04&&!l.ghost){let d=u>.02?u*.8:0;this.block(e-d,t-d,i-d,r,s+d/2,o,a)}}sheet(e,t,i,r,s,o){let a=Math.max(1,Math.round(e/i)),c=Math.max(1,Math.round(t/i)),l=this.add(new xi(e,t,a,c),r,s,o);this.grids.push({g:l,nx:a+1,ny:c+1,inv:s.clone().invert(),w:e,h:t})}rod(e,t,i,r,s=16){let o=new L(...e),a=new L(...t),c=a.clone().sub(o),l=c.length(),u=new pt().compose(o.clone().add(a).multiplyScalar(.5),new Ln().setFromUnitVectors(new L(0,1,0),c.normalize()),new L(1,1,1));this.add(new za(i,i,l,s,Math.max(1,Math.ceil(l/.2))),r,u)}tube(e,t,i,r=40){this.add(new tc(new xo(e.map(s=>new L(...s)),!1,"catmullrom",.15),r,t,8),i)}lathe(e,t,i,r,s,o=[1,1,1],a=48){return this.add(new Za(e.map(c=>new he(...c)),a),s,new pt().makeScale(...o).setPosition(t,i,r))}ball(e,t,i,r,s,o=[1,1,1]){this.add(new ec(e,14,10),s,new pt().makeScale(...o).setPosition(t,i,r))}build(){let e=[],t=new Map,i=[],r=[],s=new L,o=(a,c,l,u,h,d,m)=>e.push(a,c,l,u,h,d,m)/7-1;for(let[a,c]of this.parts){let l=new Uint32Array(c.reduce((h,d)=>h+d.attributes.position.count,0)),u=0;for(let h of c){let d=h.attributes.position,m=h.attributes.normal,g=this.grids.find(x=>x.g===h);if(g){let x=e.length/7,{nx:_,ny:f,inv:E,w:P,h:w}=g,N=E.clone().invert();Mi.set(0,0,1).transformDirection(N);for(let I=0;I<f;I++)for(let p=0;p<_;p++)s.set((p/(_-1)-.5)*P,(.5-I/(f-1))*w,0),s.x*=1-.004/P,s.y*=1-.004/w,s.applyMatrix4(N),o(s.x,s.y,s.z,Mi.x,Mi.y,Mi.z,1+(p&3)+(I&3)*4);for(let I=0;I<d.count;I++)s.fromBufferAttribute(d,I).applyMatrix4(E),l[u++]=x+Math.round((s.x/P+.5)*(_-1))+Math.round((.5-s.y/w)*(f-1))*_;i.push([x,_,f])}else for(let x=0;x<d.count;x++){let _=d.getX(x),f=d.getY(x),E=d.getZ(x),P=m.getX(x),w=m.getY(x),N=m.getZ(x),I=Math.round(_/.012),p=Math.round(f/.012),y=Math.round(E/.012),b=Math.round(P*1.4)*9+Math.round(w*1.4)*3+Math.round(N*1.4),S=Math.max(Math.abs(I),Math.abs(p),Math.abs(y))<16384?((I*32768+p)*32768+y)*27+b:`${I},${p},${y}|${b}`,T=t.get(S);T===void 0&&(T=o(_,f,E,P,w,N,0),t.set(S,T)),l[u++]=T}}r.push({geo:c.length>1?Tx(c):c[0],mat:a,pick:l})}return{meshes:r,grids:i,points:new Float32Array(e),blocks:new Float32Array(this.blocks.flat())}}};var Lx=n=>{let e=n;return()=>(e=(e*16807+11)%2147483647,e/2147483647)},lL=Math.PI*2,Px=["#e9e4d8","#27416d","#7c2329","#c39a35","#2f5a44","#4a3c63","#b9b4a8","#1f1f22","#a8512c","#d8d2c4","#3e6f8c","#6d2036"];function gm(n,e,t,i,r,s,o){let a=Lx(o),c=n.m.paint("#e8e1cf",.9),l=e;for(;l<e+t-.02;){let u=.012+a()*.026,h=Math.min(r-.015,.205+a()*.055),d=.15+a()*.03,m=a()*.008;if(l+u>e+t)break;let g=Px[Math.floor(a()*Px.length)],x=n.m.paint(g,.38+a()*.25),_=s-m-d/2,f=l+u/2;n.box(u-.001,h,.0035,f,i,s-m-.0018,x,.0015);for(let E of[-1,1])n.box(.0018,h,d,f+E*(u/2-.0014),i,_,x,0);if(n.box(u-.005,h-.006,d-.006,f,i+.003,_-.001,c,0),a()>.35){let E=n.m.paint(a()>.5?"#efe9da":"#c7a24a",.45);n.box(u-.004,.004+a()*.012,8e-4,f,i+h*(.12+a()*.1),s-m+2e-4,E,0),n.box(u-.007,h*(.18+a()*.2),8e-4,f,i+h*.5,s-m+2e-4,E,0)}l+=u+6e-4}}function Yh(n,e,t,i,r,s,o,a="#6d6d4c"){let c=n.m.paint(a,.55),l=.004;n.box(r,l,o,e,t,i,c),n.block(r-.04,s-.03,o-.04,e,t,i,c);let u=(h,d,m,g)=>{let x=(f,E,P,w,N=l)=>g?n.box(N,E,f,d,t+w,m+P,c,.0012):n.box(f,E,N,d+P,t+w,m,c,.0012);for(let[f,E]of[[0,.025],[s*.47,.022],[s-.032,.032]])x(h,E,0,f,l*1.6);let _=Math.max(4,Math.round(h/.026));for(let f=0;f<=_;f++)x(.009,s,-h/2+h*f/_+(f===0?.0045:f===_?-.0045:0),0);for(let f of[.14,.26,.6,.72])x(h,.008,0,s*f)};u(r,e,i+o/2-l,!1),u(r,e,i-o/2+l,!1),u(o,e-r/2+l,i,!0),u(o,e+r/2-l,i,!0)}function wc(n,e,t,i,r,s,o,a){let c=n.m.card(a),l=n.m.plain("#b8935c",.28,{clearcoat:.5});n.box(r,s,o,e,t,i,c,.003),n.box(.045,6e-4,o*.99,e,t+s,i,l,0),n.box(.045,s*.22,6e-4,e,t+s*.78,i+o/2+2e-4,l,0),n.box(r*.36,s*.24,8e-4,e-r*.18,t+s*.36,i+o/2+4e-4,n.m.paint("#efece4",.8),0)}function Or(n,e,t,i,r,s,o,a,c="#f0efe9"){let l=n.m.paint(a,.42),u=n.m.paint(c,.4);n.box(r*.96,s*.86,o*.96,e,t,i,l,.012),n.box(r,s*.13,o,e,t+s*.86,i,u,.008);for(let h of[-1,1])n.box(.012,s*.2,o*.22,e+h*r*.49,t+s*.72,i,u,.003);n.box(r*.3,s*.2,.001,e,t+s*.4,i+o*.48+6e-4,n.m.paint("#f5f3ec",.75),0)}function Nx(n,e,t,i,r,s,o,a){let c=Lx(a),l=t;for(let[u,h]of o){let d=.038+c()*.018,m=r*(.86+c()*.13),g=(c()-.5)*.012;n.box(m,d,s*.94,e+g,l,i,n.m.paint(u,.33,{clearcoat:.3}),.0015),n.box(m*.5,d*.42,8e-4,e+g-m*.12,l+d*.3,i+s*.47+4e-4,n.m.paint(h,.35),0),n.box(d*.6,d*.6,8e-4,e+g+m*.36,l+d*.2,i+s*.47+4e-4,n.m.paint("#f3efe4",.4),0),l+=d+4e-4}}function Dx(n,{w:e,d:t,h:i,added:r},s){let o=s?5:6,a=s?.022:.018,c=s?n.m.paint("#909685",.4,{metalness:.15}):n.m.espresso(),l=(i-a)/o;if(s){for(let w of[-1,1]){n.box(.0016,i,t,w*(e/2-.0016/2),0,0,c,0),n.box(.03,i,.0016,w*(e/2-.015),0,t/2-.0016/2,c,0),n.box(.03,i,.0016,w*(e/2-.015),0,-t/2+.0016/2,c,0),n.box(.0016,i,.014,w*(e/2-.03),0,t/2-.008,c,0);for(let N=.05;N<i-.03;N+=.025)n.box(8e-4,.011,.004,w*(e/2-.0312),N,t/2-.009,n.m.black(),0);for(let N of[-.32,.32])n.box(.0012,.006,.006,w*(e/2+3e-4),i*.94,N*t,n.m.black(),0)}n.box(e-.004,i,.0016,0,0,-t/2+.0016,c,0);for(let w=0;w<=o;w++){let N=w*l;n.box(e-.008,.0016,t-.006,0,N+a-.0016,0,c,0),n.box(e-.064,.02,.0016,0,N+a-.02,t/2-.004,c,6e-4)}}else{for(let E of[-1,1])n.box(a,i,t,E*(e/2-a/2),0,0,c,.0012,{turn:!0});n.box(e-2*a,i,.006,0,0,-t/2+.004,c,0);for(let E=0;E<=o;E++)n.box(e-2*a,a,t-.01,0,E*l,-.003,c,.001);n.box(e-2*a,.04,.012,0,0,t/2-.02,c,.001)}if(r)return;let u=e-2*(s?.034:a)-.01,h=-u/2,d=Math.min(t-.05,.36),m=t/2-.025,g=m-d/2,x=l-a,_=E=>E*l+a+3e-4,f=E=>Math.min(E,x-.02);if(s){wc(n,h+u*.25,_(0),g,u*.46,f(.3),d,"#ffffff"),wc(n,h+u*.74,_(0),g,u*.44,f(.27),d,"#f4e6d2");for(let E=0;E<3;E++)Or(n,h+u*(.17+E*.33),_(1),g,u*.31,f(.24),d,"#d9dcdc");Or(n,h+u*.25,_(2),g,u*.46,f(.22),d,"#2c4163","#33507c"),Or(n,h+u*.79,_(2),g,u*.36,f(.18),d,"#7c8288","#8d9399"),wc(n,h+u*.22,_(3),g,u*.42,f(.25),d,"#ffffff"),gm(n,h+u*.47,u*.52,_(3),x,m,77),Yh(n,h+u*.21,_(4),g,u*.4,f(.2),d),Yh(n,h+u*.63,_(4),g,u*.4,f(.2),d)}else gm(n,h,u*.8,_(0),x,m,5),Or(n,h+u*.905,_(0),g,u*.17,f(.23),d*.8,"#2c4163","#33507c"),gm(n,h,u*.6,_(1),x,m,19),Or(n,h+u*.81,_(1),g,u*.35,f(.17),d,"#dfe0dd"),Yh(n,h+u*.25,_(2),g,u*.485,f(.24),d),Yh(n,h+u*.75,_(2),g,u*.485,f(.24),d),Or(n,h+u*.23,_(3),g,u*.44,f(.25),d,"#eeeeea"),wc(n,h+u*.77,_(3),g,u*.4,f(.19),d,"#ffffff"),Nx(n,h+u*.24,_(4),g,u*.44,d,[["#2a55a0","#f1d24a"],["#b12b2b","#f4efe2"],["#e0ad2f","#7a2222"],["#2f7a55","#f2e9cf"]],3),Nx(n,h+u*.76,_(4),g,u*.42,d,[["#4b3a66","#e9c14f"],["#cf6a28","#fff3dc"],["#2b6b85","#f3e6c4"]],8),Or(n,h+u*.18,_(5),g,u*.33,f(.17),d,"#7c8288","#8d9399"),Or(n,h+u*.52,_(5),g,u*.33,f(.17),d,"#7c8288","#8d9399")}var KI=(n,e,t,i,r,s,o=!0)=>{for(let a of[-1,1])for(let c of[-1,1])n.box(r,i-.012,r,a*(e/2-r),.012,c*(t/2-r),s,.004),o&&n.box(r+.006,.012,r+.006,a*(e/2-r),0,c*(t/2-r),n.m.paint("#d8d6cf",.6),.003)},JI={fridge(n,{w:e,d:t,h:i}){let r=n.m.paint("#5e5e5c",.36,{metalness:.35}),s=n.m.steel(),o=n.m.rubber(),a=i*.625,c=.052,l=t/2-c/2-.004;for(let u of[-1,1])for(let h of[-1,1])n.rod([u*(e/2-.05),0,h*(t/2-.09)],[u*(e/2-.05),.02,h*(t/2-.09)],.016,n.m.black());n.box(e,i-.02,t-c-.012,0,.018,-c/2-.004,r,.006),n.box(e-.02,i-.05,.012,0,.035,t/2-c-.009,o,.002),n.box(e,a-.06,c,0,.045,l,s,.007,{turn:!1}),n.box(e,i-a-.004,c,0,a+.004,l,s,.007),n.box(e*.985,.011,c*.8,0,a-.0125,l-.006,n.m.black(),.002),n.box(e*.8,.007,.008,0,a-.0215,t/2-.002,n.m.satin(),.002);for(let u of[i-.012,a-.006])n.box(.05,.014,.05,e/2-.04,u,t/2-.06,n.m.black(),.003);n.box(.034,.006,8e-4,e/2-.05,i-.075,t/2-.0036,n.m.chrome(),0)},microwave(n,{w:e,d:t,h:i}){let r=n.m.paint("#6f0a22",.24,{clearcoat:1,clearcoatRoughness:.08}),s=n.m.paint("#640b1f",.35,{clearcoat:.6}),o=t/2-.022;n.box(e,i-.014,t-.03,0,.012,-.015,s,.01),n.box(e,i-.012,.034,0,.012,o,r,.013);for(let d of[-1,1])for(let m of[-1,1])n.rod([d*e*.4,0,m*t*.36],[d*e*.4,.014,m*t*.36],.014,n.m.black());let a=-e*.12,c=i*.52,l=n.m.plain("#08080a",.06,{clearcoat:1,clearcoatRoughness:.03}),u=n.lathe([[1,0],[.985,.003],[.9,.0055],[0,.0065]],0,0,0,l);u.rotateX(Math.PI/2),u.scale(e*.3,i*.36,1),u.translate(a,c,t/2-.0052),n.box(.02,i*.62,.012,e*.235,i*.21,t/2+.018,n.m.chrome(),.006);for(let d of[i*.23,i*.78])n.box(.016,.016,.026,e*.235,d,t/2+.006,n.m.chrome(),.004);n.box(e*.13,i*.13,.002,e*.39,i*.72,t/2-.0048,l,.001);for(let d=0;d<4;d++)for(let m=0;m<3;m++)n.ball(.0055,e*(.35+m*.04),i*(.62-d*.075),t/2-.005,n.m.paint("#b9a3a8",.4),[1,1,.35]);let h=n.lathe([[.02,0],[.019,.009],[.016,.012],[0,.012]],0,0,0,n.m.satin());h.rotateX(Math.PI/2),h.translate(e*.39,i*.25,t/2-.006)},cooler(n,{w:e,d:t,h:i}){let r=n.m.paint("#365c86",.46),s=n.m.paint("#ecece8",.4),o=n.m.black(),a=i*.16;n.box(e*.95,i-a-.02,t*.93,0,.02,0,r,.03),n.box(e*.975,.03,t*.955,0,i-a-.032,0,r,.012),n.box(e*.985,a,t*.985,0,i-a,0,s,.018),n.box(e*.82,.008,t*.72,0,i-.006,0,s,.004);for(let c=0;c<3;c++)n.box(e*.34,.008,.006,e*.22,i*(.3+c*.05),t*.465,r,.003);n.box(.1,.045,.012,0,i-a-.03,t*.485,s,.005);for(let c of[-1,1]){let l=c*e*.482,u=i*.62;n.tube([[l,u+.05,-t*.26],[l+c*.014,u-.05,-t*.27],[l+c*.018,u-.16,-t*.24],[l+c*.02,u-.205,-t*.12],[l+c*.02,u-.205,t*.12],[l+c*.018,u-.16,t*.24],[l+c*.014,u-.05,t*.27],[l,u+.05,t*.26]],.0095,s);for(let h of[-1,1])n.box(.022,.05,.04,l,u+.03,h*t*.26,s,.006)}for(let c of[-1,1])n.rod([e*.42,.062,c*(t*.44)],[e*.42,.062,c*(t*.49)],.062,o,32),n.rod([e*.42,.062,c*(t*.488)],[e*.42,.062,c*(t*.496)],.03,s,24)},steelShelf:(n,e)=>Dx(n,e,!0),bookshelf:(n,e)=>Dx(n,e,!1),lowTable(n,{w:e,d:t,h:i}){let r=n.m.walnut(),s=n.m.paint("#e9e7e0",.36),o=.028;n.box(e,o,t,0,i-o,0,r,.0025),n.box(e-.08,.018,.03,0,i-o-.018,t/2-.075,n.m.paint("#cfccc4",.5),.002),n.box(e-.08,.018,.03,0,i-o-.018,-t/2+.075,n.m.paint("#cfccc4",.5),.002);for(let a of[-1,1]){n.box(.03,.02,t-.17,a*(e/2-.14),i-o-.03,0,s,.004);for(let c of[-1,1]){let l=a*(e/2-.115),u=c*(t/2-.09);n.box(.044,i-o-.022,.03,l,.012,u,s,.007,{rot:[0,0,a*.05]}),n.box(.052,.014,.038,l+a*.007,0,u,n.m.paint("#dcdad2",.6),.004)}}},foldedTable(n,{w:e,d:t,h:i}){n.box(e,i,t*.42,0,0,-t*.27,n.m.walnut(),.002,{turn:!0}),n.box(e*.94,i*.96,t*.12,0,i*.02,0,n.m.black(),.002);for(let r of[.1,.86])n.rod([-e*.42,i*r,t*.25],[e*.42,i*r,t*.25],.012,n.m.chrome())},mattress(n,{w:e,d:t,h:i,fold:r}){let s=n.m.quilt(),o=n.m.cloth("#4a4e5a"),a=(c,l,u=0,h=e)=>{n.box(h-.006,l-.004,t-.006,u,c+.002,0,s,Math.min(.032,l*.3),{shift:[c*2,u*2]});for(let d of[c+l*.13,c+l*.87]){let m=h/2-.004,g=t/2-.004,x=.03,_=[];for(let[f,E,P]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let w=0;w<=5;w++){let N=(P+w/5)*Math.PI/2;_.push([u+f*(m-x)+Math.cos(N)*x,d,E*(g-x)+Math.sin(N)*x])}_.push(_[0]),n.tube(_,.0036,o,120)}};if(r==="closed")for(let c=0;c<3;c++)a(i*c/3+.002,i/3-.004);else if(r)for(let c of[-1,0,1])a(0,i,c*e/3,e/3);else a(0,i)},bin(n,{w:e,d:t,h:i}){let r=n.m.paint("#ddd8c6",.44),s=.004,o=i*.48;n.box(e-.02,s,t-.02,0,.012,0,r);for(let a of[-1,1])n.box(s,i-.012,t-.01,a*(e/2-.008),.01,0,r,.0015),n.box(.016,.012,t,a*(e/2-.008),i-.012,0,r,.004),n.box(.007,i*.6,.012,a*(e/2-.004),.03,t*.2,r,.003),n.box(.007,i*.6,.012,a*(e/2-.004),.03,-t*.2,r,.003);n.box(e-.016,i-.012,s,0,.01,-t/2+.008,r,.0015),n.box(e,.012,.016,0,i-.012,-t/2+.008,r,.004),n.box(e-.016,o,s,0,.01,t/2-.008,r,.0015),n.box(e-.012,.012,.014,0,o,t/2-.008,r,.004);for(let a of[-1,1])for(let c of[-1,1])n.rod([a*e*.42,.012,c*t*.4-.008],[a*e*.42,.012,c*t*.4+.008],.012,n.m.black())},desk(n,{w:e,d:t,h:i}){n.box(e,.025,t,0,i-.025,0,n.m.oak(),.002);let r=n.m.paint("#2c2e31",.45,{metalness:.3});KI(n,e-.02,t-.04,i-.025,.03,r);for(let s of[-1,1])n.box(.025,.03,t-.1,s*(e/2-.04),i-.058,0,r,.002);n.box(e-.1,.03,.02,0,i-.058,-t/2+.05,r,.002)},chair(n,{w:e,d:t,h:i}){let r=Math.min(.45,i*.55),s=n.m.paint("#2b2d30",.4,{metalness:.4}),o=n.m.cloth("#6f7887");for(let a of[-1,1])n.rod([a*(e/2-.02),0,t/2-.03],[a*(e/2-.03),r-.03,t/2-.05],.011,s),n.tube([[a*(e/2-.02),0,-t/2+.02],[a*(e/2-.03),r,-t/2+.06],[a*(e/2-.035),i-.03,-t/2+.02]],.011,s);n.box(e-.03,.05,t-.05,0,r-.04,.01,o,.02),n.box(e-.07,(i-r)*.62,.035,0,r+(i-r)*.36,-t/2+.035,o,.015,{rot:[-.08,0,0]})},sofa(n,{w:e,d:t,h:i}){let r=n.m.cloth("#8a8178"),s=Math.min(.42,i*.55),o=.14,a=Math.max(1,Math.round((e-2*o)/.65)),c=(e-2*o)/a;n.box(e-.02,s*.55,t-.04,0,.05,0,r,.02),n.box(e-2*o,i-.12,.16,0,.1,-t/2+.09,r,.04);for(let l of[-1,1]){n.box(o,s+(i-s)*.42,t,l*(e/2-o/2),.05,0,r,.045);for(let u of[-1,1])n.box(.04,.05,.04,l*(e/2-.06),0,u*(t/2-.06),n.m.espresso(),.004)}for(let l=0;l<a;l++){let u=-e/2+o+c*(l+.5);n.box(c-.008,s*.42,t-.2,u,s*.62,.08,r,.045),n.box(c-.02,(i-s)*.86,.15,u,s+.02,-t/2+.24,r,.06,{rot:[-.14,0,0]})}},drawers(n,{w:e,d:t,h:i}){let r=n.m.paint("#ebe7dc",.4);n.box(e,i,t-.02,0,0,-.01,r,.004);for(let s=0;s<4;s++){let o=.03+s*(i-.045)/4;n.box(e-.02,(i-.045)/4-.006,.02,0,o,t/2-.01,r,.004),n.box(e*.28,.01,.018,0,o+(i-.045)/8,t/2+.009,n.m.satin(),.004)}},hanger(n,{w:e,d:t,h:i}){let r=n.m.paint("#26282b",.38,{metalness:.5});for(let s of[-1,1]){let o=s*(e/2-.015);n.rod([o,.02,0],[o,i,0],.012,r),n.rod([o,.02,-t/2],[o,.02,t/2],.012,r)}n.rod([-e/2,i-.02,0],[e/2,i-.02,0],.013,r),n.rod([-e/2+.015,.14,0],[e/2-.015,.14,0],.009,r)},box:(n,{w:e,d:t,h:i})=>wc(n,0,0,0,e,i,t,"#ffffff")};function Ox(n,e){let t=new Lo(e);return JI[n.type](t,{...n,w:n.w/100,d:n.d/100,h:n.h/100}),t.build()}var ft=n=>n/100,Re=ft(Ie.w),Tt=ft(Ie.d),xt=ft(Ie.h),Ut={xs:[1.35,3.45,5.65],w:1.194,d:.294,y:xt+.009,z:Tt/2},Ux=[[2.35,.62],[4.55,2.42]],ZI=[...Ut.xs.map(n=>[n,Ut.z,Ut.w/2,Ut.d/2]),...Ux.map(([n,e])=>[n,e,.2,.2])],Fx={x:-.061,y0:ft(Tn.y0),y1:ft(Tn.y0+Tn.h),z0:ft(Tn.z0),z1:ft(Tn.z1)},kx={x:Re-.0165,y0:1.095,y1:1.885,z0:ft(An.z0+An.z1)/2-.195,z1:ft(An.z0+An.z1)/2+.195};function Bx(n){let e={},t=(W,C)=>e[W]=new Lo(n,C),i=t("inner"),r=t("north"),s=t("south"),o=t("east"),a=t("west"),c=t("roof",!1),l=t("pillars"),u=t("northDecor",!1),h=t("southDecor",!1),d=t("eastDecor",!1),m=n.wall(),g=n.paint("#584d4c",.42),x=n.plain("#000000",1,{emissive:"#7d8487"}),_=n.pillarTop(),f=i,E=(W,C,M,O,Y,j=m,re=.04,de)=>W.sheet(C,M,re,j,new pt().makeRotationFromEuler(new Zn(...Y)).setPosition(...O),de),P=[0,0,0],w=[0,Math.PI,0],N=[0,-Math.PI/2,0],I=[0,Math.PI/2,0],p=[-Math.PI/2,0,0],y=ft(Yt.x0),b=ft(Yt.x1),S=ft(Yt.h),T=(W,C,M,O,Y)=>E(f,C-W,Tt,[(W+C)/2,M,Tt/2],p,O,.025,{shift:Y,world:!0});T(y,b,S,n.carpet(),[1-b%1,0]),T(b-.02,Re,0,n.vinyl(),[.13,0]);let R=n.molding();for(let W=0;W<Tt-.01;W+=1.2){let C=Math.min(1.2,Tt-W)-6e-4;f.box(.029,S+.0035,C,b-.0085,0,W+C/2,R,.0045,{turn:!0})}E(r,Re,xt,[Re/2,xt/2,0],P),E(s,Re,xt,[Re/2,xt/2,Tt],w),E(o,Tt,xt,[Re,xt/2,Tt/2],N);let v=ft(Tn.z0),k=ft(Tn.z1),B=ft(Tn.y0),q=B+ft(Tn.h),z=(W,C,M,O)=>E(a,C-W,O-M,[0,(M+O)/2,(W+C)/2],I);z(0,v,0,xt),z(k,Tt,0,xt),z(v,k,q,xt),z(v,k,0,B);let Q=n.plain("#c9cdc8",.8);for(let W of[0,Tt]){f=W?s:r;let C=W?Tt-3e-4:3e-4;for(let M=.92;M<Re;M+=.92)f.box(.0016,xt,5e-4,M,0,C,Q,0);f.box(Re,.0014,5e-4,Re/2,1.99,C,Q,0)}f=o,f.box(5e-4,.0014,Tt,Re-3e-4,1.99,Tt/2,Q,0);let X=(W,C,M,O)=>f.box(W,.09,C,M,0,O,g,.003);f=r,X(Re,.007,Re/2,.0035),f=s,X(Re,.007,Re/2,Tt-.0035),f=o,X(.007,ft(_n.z0)-.05,Re-.0035,(ft(_n.z0)-.05)/2),X(.007,Tt-ft(_n.z1)-.05,Re-.0035,(Tt+ft(_n.z1)+.05)/2),f=l;for(let W of Cr){let C=ft(W.x1-W.x0),M=ft(W.z1-W.z0),O=ft(W.x0+W.x1)/2,Y=ft(W.z0+W.z1)/2;f.box(C,xt,M,O,0,Y,n.pillar(),.004),X(C+.014,M+.014,O,Y)}let ee=ft(wn.x1),fe=ft(wn.z1),Me=ft(wn.h);f=i,f.box(ee,Me-.022,fe,ee/2,0,fe/2,m,.003),f.box(ee+.014,.022,fe,(ee+.014)/2,Me-.022,fe/2,n.paint("#e3e1d9",.32),.006,{step:.03}),X(.007,fe,ee+.0035,fe/2);let Je=n.paint("#c4c8ca",.36,{metalness:.25}),Z=n.rubber();f=a;let ce=(v+k)/2,Te=B+.66,Ue=.09;for(let W of[v,k])f.box(Ue,q-B,.004,-Ue/2,B,W,m,0);f.box(Ue,.004,k-v,-Ue/2,q-.002,ce,m,0),f.box(Ue,.004,k-v,-Ue/2,B-.002,ce,n.paint("#e3e1d9",.32),0);let pe=(W,C,M,O,Y=-.045,j=.05)=>f.box(j,W,C,Y,M,O,Je,.002);for(let W of[v+.028,k-.028])pe(q-B,.056,B,W);pe(q-B,.07,B,ce,-.042,.058),pe(.05,k-v,B,ce),pe(.05,k-v,q-.05,ce),pe(.06,k-v,Te,ce,-.042,.058);for(let[W,C]of[[v+.056,ce-.035],[ce+.035,k-.056]]){let M=C-W,O=B+.05,Y=Te-O,j=(W+C)/2;for(let re of[W+.021,C-.021])f.box(.03,Y,.042,-.03,O,re,Je,.003);for(let re of[O,O+Y-.042])f.box(.03,.042,M,-.03,re,j,Je,.003);for(let re of[W+.044,C-.044])f.box(.006,Y-.08,.004,-.044,O+.04,re,Z,0);f.box(.018,.02,.09,-.008,O+.012,j,n.satin(),.005)}f.box(.075,.08,k-v+.06,.02,q-.075,ce,n.paint("#d9d8d1",.42),.012),f.rod([.03,q-.1,v+.03],[.03,q-.1,k-.03],.017,n.cloth("#d8d5cb")),f=c,E(c,Re,Tt,[Re/2,xt,Tt/2],[Math.PI/2,0,0],n.ceiling(ZI),.08);let We=n.paint("#c9cccd",.4),{z:It}=Ut,Be=n.plain("#ffffff",.6,{emissive:"#e9f1ff",emissiveIntensity:.3});for(let W of Ut.xs)for(let C of[-1,1])f.box(Ut.w+.03,.005,.016,W,xt-.005,It+C*(Ut.d/2+.007),We,.0015),f.box(.016,.005,Ut.d,W+C*(Ut.w/2+.007),xt-.005,It,We,.0015),f.box(Ut.w,.013,.002,W,xt-.003,It+C*Ut.d/2,Be,0),f.box(.002,.013,Ut.d,W+C*Ut.w/2,xt-.003,It,Be,0);let ct=(W,C,M,O,Y,j,re,de)=>{let K=[],J=(me,D,G)=>[W+me/2*[-1,1,1,-1][G],D,C+me/2*[-1,-1,1,1][G]];for(let me=0;me<4;me++){let D=(me+1)%4;K.push(...J(M,O,me),...J(M,O,D),...J(Y,j,D),...J(M,O,me),...J(Y,j,D),...J(Y,j,me))}if(de)for(let me=K.length/9-1;me>=0;me--){let D=K.slice(me*9,me*9+9);K.push(...D.slice(0,3),...D.slice(6,9),...D.slice(3,6))}let le=new Ot;le.setAttribute("position",new dt(K,3)),le.computeVertexNormals(),f.add(le,re)},vt=n.paint("#dcd7cb",.5);for(let[W,C]of Ux){ct(W,C,.47,xt-.001,.46,xt-.006,vt),ct(W,C,.46,xt-.006,.395,xt-.004,vt);for(let M=0;M<3;M++){let O=.395-M*.105;ct(W,C,O,xt-.004+M*.003,O-.075,xt+.036,vt,!0)}f.box(.095,.003,.095,W,xt+.003,C,vt,.001),f.box(.4,.001,.4,W,xt+.037,C,n.black(),0)}let tt=n.paint("#ebebe8",.4),Ve=n.paint("#6f7274",.6);f.box(.46,.026,1.2,.38,xt-.026,1.2,tt,.012),f.box(.094,.001,1.014,.505,xt-.0268,1.2,Ve,0),f.box(.086,.004,1.006,.505,xt-.0295,1.2,tt,.0015);for(let W of[.43,.265])f.box(.0025,.001,1.15,W,xt-.0266,1.2,Ve,0);f.rod([6.3,xt-.035,2.62],[6.3,xt,2.62],.045,We,28),f=o;let ve=ft(_n.z0),we=ft(_n.z1),Pe=ft(_n.h),lt=(ve+we)/2,Ce=we-ve,mt=n.orange(),nt=n.paint("#cda551",.42,{clearcoat:.25,clearcoatRoughness:.45});for(let W of[ve-.022,we+.022])f.box(.05,Pe+.045,.044,Re-.02,0,W,mt,.002,{turn:!0});f.box(.05,.044,Ce+.088,Re-.02,Pe,lt,mt,.002),f.box(.03,Pe-.01,Ce-.006,Re-.016,.007,lt,nt,.0015);let ot=Re-.031,U=n.satin(),$t=n.black();for(let W of[.25,1.05,1.86])f.rod([ot-.002,W,we+.001],[ot-.002,W+.1,we+.001],.007,U);f.box(.034,.07,.17,ot-.017,1.17,ve+.085,n.paint("#17181a",.28,{clearcoat:.6}),.008),f.box(.002,.045,.07,ot-.0345,1.183,ve+.11,n.plain("#050506",.08),0),f.rod([ot,1.07,ve+.075],[ot-.014,1.07,ve+.075],.017,U,24),f.rod([ot,.965,ve+.075],[ot-.009,.965,ve+.075],.026,U,28),f.rod([ot,.965,ve+.075],[ot-.05,.965,ve+.075],.009,U),f.tube([[ot-.05,.965,ve+.07],[ot-.052,.965,ve+.12],[ot-.046,.962,ve+.19]],.009,U),f.box(.045,.055,.21,ot-.0225,Pe-.09,we-.2,U,.01),f.box(.012,.008,.24,ot-.05,Pe-.03,we-.28,U,.002,{rot:[0,.35,0]}),f.box(.012,.008,.2,ot-.05,Pe-.022,we-.42,U,.002,{rot:[0,-.5,0]}),f.box(.045,.05,.24,ot-.0225,Pe-.055,ve+.14,U,.003),f.box(.13,.22,.3,Re-.065,2.3,ve+.1,n.paint("#7d8083",.5),.008),f.box(.012,.14,.02,Re-.006,2.16,ve+.12,We,.002);for(let[W,C,M,O]of[[1.55,.07,.1,"#ecece8"],[1.635,.062,.11,"#8f959b"],[1.725,.1,.095,"#ecece8"],[1.805,.045,.095,"#ecece8"]])f.box(.02,M,C,Re-.01,1.32,W,n.paint(O,.38),.004);f.box(.001,.035,.066,Re-.0206,1.365,1.725,n.plain("#8d978c",.15),0),f.box(.001,.026,.045,Re-.0206,1.38,1.55,n.plain("#8d978c",.15),0),f.rod([Re-.018,1.375,1.635],[Re-.026,1.375,1.635],.02,$t,24),f=i;let se=ft(An.z0+An.z1)/2,Ae=ft(An.h),ie=n.plain("#f3f3ef",.08,{clearcoat:1,clearcoatRoughness:.04}),st=[[0,-.175],[.3,-.172],[.62,-.145],[.86,-.085],[.97,-.03],[1,-.008],[.99,0],[.955,.001],[.93,-.006],[.86,-.05],[.72,-.095],[.45,-.125],[.14,-.134],[0,-.135]];f.lathe(st,Re-.235,Ae,se,ie,[.205,1,.268],72),f.block(.3,.12,.42,Re-.235,Ae-.15,se,ie),f.box(.115,.13,.46,Re-.058,Ae-.13,se,ie,.025),f.rod([Re-.235,Ae-.1345,se],[Re-.235,Ae-.1305,se],.022,n.chrome(),28),f.rod([Re-.075,Ae-.002,se],[Re-.075,Ae+.045,se],.021,n.chrome(),28),f.tube([[Re-.075,Ae+.04,se],[Re-.1,Ae+.075,se],[Re-.15,Ae+.082,se],[Re-.185,Ae+.062,se]],.0115,n.chrome()),f.tube([[Re-.075,Ae+.045,se],[Re-.07,Ae+.07,se],[Re-.105,Ae+.115,se]],.007,n.chrome()),f.rod([Re-.235,Ae-.17,se],[Re-.235,Ae-.33,se],.016,n.chrome(),24),f.tube([[Re-.235,Ae-.3,se],[Re-.232,Ae-.38,se],[Re-.18,Ae-.41,se],[Re-.135,Ae-.38,se],[Re-.13,Ae-.33,se],[Re-.1,Ae-.31,se],[Re,Ae-.31,se]],.016,n.chrome(),60);for(let W of[-.09,.09])f.rod([Re,.42,se+W],[Re-.04,.42,se+W],.011,n.chrome()),f.tube([[Re-.04,.42,se+W],[Re-.07,.5,se+W*.9],[Re-.075,Ae-.12,se+W*.4]],.006,n.satin());let Se=(W,C,M,O)=>{f=M?s:r,f.box(.074,.118,.009,W,C,M+O*.0045,n.white(),.003);for(let Y of[.03,.082]){f.rod([W,C+Y,M+O*.009],[W,C+Y,M+O*.0094],.0185,n.paint("#d5d3cc",.5),24);for(let j of[-.0085,.0085])f.rod([W+j,C+Y,M+O*.0094],[W+j,C+Y,M+O*.0098],.0026,$t)}};Se(1.78,.24,0,1),Se(5.05,.24,0,1),Se(.86,.32,Tt,-1),Se(4.35,.3,Tt,-1);{f=u;let W=(D,G,te,oe,ue,ae,ke,ne,$e,Ne)=>{let ge=(Ze,kt,Vn,ba,Hs)=>Ne?f.box(ke,kt,Ze,D+$e*ke/2,ba,te+Vn,ne,ae*.1,{turn:Hs}):f.box(Ze,kt,ke,D+Vn,ba,te+$e*ke/2,ne,ae*.1,{turn:Hs});ge(oe,ae,0,G),ge(oe,ae,0,G+ue-ae),ge(ae,ue-2*ae+.001,-oe/2+ae/2,G+ae-5e-4,!0),ge(ae,ue-2*ae+.001,oe/2-ae/2,G+ae-5e-4,!0)},C=n.oak();f.block(.62,.9,.022,1.25,1.18,.011,C);for(let D of[2.9,4.25])f.block(1.15,.85,.02,D,1.35,.01,C);h.block(.94,.74,.018,2.5,1.1,Tt-.009,C),h.block(.8,.01,.065,2.5,1.085,Tt-.0325,C),d.block(.026,.88,.48,Re-.013,1.05,se,C);let M=n.paint("#3d1826",.3,{clearcoat:.5}),O=n.plain("#f1f1ec",.22,{clearcoat:1,clearcoatRoughness:.12});W(1.25,1.18,0,.62,.9,.042,.022,M,1),f.box(.55,.83,.006,1.25,1.215,.005,O,0);for(let[D,G,te,oe,ue]of[[1.085,1.95,.16,.07,"#d9b93b"],[1.25,1.95,.15,.07,"#d9743a"],[1.415,1.95,.16,.07,"#a8203a"],[1.12,1.235,.23,.06,"#8c1d2e"],[1.38,1.235,.23,.06,"#232326"]])f.box(te,oe,6e-4,D,G,.0083,n.plain(ue,.25,{clearcoat:1,clearcoatRoughness:.12}),0);for(let[D,G]of[[2.9,1],[4.25,2]]){W(D,1.35,0,1.15,.85,.034,.02,n.oak(),1),f.box(1.09,.79,.008,D,1.38,.004,n.cork(),0,{shift:[G*.37,0]});let te=["#c02c2c","#e2bf3a","#2f62b5","#e8e8e4","#3c8a4e"];(G===1?[[-.36,1.76,-.07],[-.14,1.81,.03],[.1,1.77,-.03],[.35,1.82,.04],[-.33,1.49,.05],[-.08,1.53,-.04],[.18,1.48,.06]]:[[-.32,1.8,.04],[.12,1.74,-.06],[.34,1.51,.05]]).forEach(([ue,ae,ke],ne)=>{let $e=D+ue,Ne={rot:[0,0,ke]};f.box(.165,.205,.001,$e,ae,.009,n.paint("#f4f2ea",.85),0,Ne),f.box(.145,.145,.001,$e,ae+.04,.0102,n.postcards(),0,{...Ne,shift:[((ne+G)%4+.5)/4,.5]}),f.ball(.006,$e,ae+.196,.014,n.paint(te[ne%te.length],.25))});for(let[ue,ae,ke]of[[.41,1.43,"#f3e08a"],[-.43,1.66,"#b8cce7"],[.02,1.67,"#ecc7cb"]])f.box(.09,.09,.001,D+ue,ae,.012,n.paint(ke,.85),0,{rot:[0,0,ue*.3]})}f=h;let Y=Tt,j=n.satin();W(2.5,1.1,Y,.94,.74,.022,.018,j,-1),f.box(.9,.7,.008,2.5,1.12,Y-.005,n.plain("#eceae2",.12,{clearcoat:1,clearcoatRoughness:.06}),0);for(let D of[-1,1])for(let G of[1.095,1.805])f.box(.045,.045,.022,2.5+D*.4525,G,Y-.011,n.paint("#4c4d47",.5),.005);f.box(.8,.008,.06,2.5,1.086,Y-.035,j,.002);for(let[D,G]of[[2.3,"#1b1b1d"],[2.46,"#1b1b1d"],[2.62,"#1f3f9a"],[2.77,"#1b1b1d"]])f.rod([D-.06,1.102,Y-.036],[D+.045,1.102,Y-.036],.0078,n.paint("#e9e9e6",.35)),f.rod([D+.045,1.102,Y-.036],[D+.07,1.102,Y-.036],.0085,n.paint(G,.35));let re=n.honey(),de=Y-.018;for(let D=0;D<4;D++){let G=3.45+D*.2,te=G+.2;f.box(.262,.022,.011,(G+te)/2,1.689,de,re,.003,{rot:[0,0,.7]}),f.box(.262,.022,.011,(G+te)/2,1.689,de+.011,re,.003,{rot:[0,0,-.7]})}for(let D=0;D<=4;D++)for(let G of D===0||D===4?[1.615,1.785]:[1.615,1.785]){let te=3.45+D*.2;f.rod([te,G,Y-.004],[te,G+.012,Y-.085],.0085,re),f.ball(.0145,te,G+.013,Y-.088,re)}f=d;let K=se,J=1.05,le=.48,me=.88;W(Re,J,K,le,me,.05,.026,n.honey(),-1,!0),W(Re-.018,J+.036,K,le-.072,me-.072,.012,.012,n.paint("#a98247",.4,{metalness:.3}),-1,!0)}for(let[W,C,M,O,Y]of[[r,Re+.2,.1,Re/2,-.052],[s,Re+.2,.1,Re/2,Tt+.052],[o,.1,Tt,Re+.052,Tt/2],[a,.1,Tt,-.152,Tt/2]])W.box(C,.004,M,O,xt-.004,Y,x,0,{ghost:!0});for(let W of Cr)l.box(ft(W.x1-W.x0),.002,ft(W.z1-W.z0),ft(W.x0+W.x1)/2,xt-.001,ft(W.z0+W.z1)/2,_,0,{ghost:!0});return Object.fromEntries(Object.entries(e).map(([W,C])=>[W,C.build()]))}var Oo={postcards:{size:[.6,.15],tint:[.2809319991038848,.23415362962442998,.2346355228100947]},carpet:{size:[1,1],tint:[.3036980201301711,.9962841713868329,0]},vinyl:{size:[.9,.9],tint:[.5898967344127826,.44881272671825556,.23625826393569582]},plaster:{size:[1.6,1.6],tint:[.7863462720832217,.7790202011387919,.7429414365326465]},ceiling:{size:[1.2,1.2],tint:[.7524377275911984,.7665725110299242,.7880433380686238]},quilt:{size:[.5,.5],tint:[.09718737351828466,.10590716426466429,.1356785153609934]},cork:{size:[.6,.6],tint:[.3387150863487882,.1675903178148399,.05731487888024178]},cardboard:{size:[.5,.5],tint:[.41592988547324694,.2255353883143698,.08992074573323805]},brushed:{size:[.5,.5],tint:[.19225977356455815,.18179771509807097,.17500413365138456]},orangePeel:{size:[.4,.4],tint:[.9590951109662456,.9590951109662456,.9590951109662456]},fabric:{size:[.2,.2],tint:[.693093834329602,.693093834329602,.693093834329602]},walnut:{size:[1.2,.6],tint:[.1478847658657898,.05135039010981757,.02473079278827761]},espresso:{size:[1.2,.6],tint:[.06824011946409314,.057060411970116576,.051842019191855826]},oak:{size:[1.2,.6],tint:[.5621794502912962,.3343279574417011,.14664597998412887]},honey:{size:[1.2,.6],tint:[.1519399871474718,.06627292855930023,.017118741501231938]},orange:{size:[1.2,.6],tint:[.4970666932441645,.16671368246906582,.009473118013488158]},molding:{size:[1.2,.6],tint:[.6495299132968739,.6495299132968739,.6495299132968739]}};function Vx(n,e,t,i,r){let s=[];n.traverseVisible(o=>{if(!o.geometry?.attributes.bake)return;let a=o.material;s.push([o,a]),r.has(a)||r.set(a,new gn({transparent:a.transparent,uniforms:{emissive:{value:a.emissive},alpha:{value:1},lift:Mc,tint:{value:new Xe().fromArray(a.userData.tint)}},vertexShader:`
        attribute vec4 bake, tone;
        uniform vec3 tint, emissive;
        uniform float lift;
        varying vec3 light;
        void main() {
          vec4 b = max(bake, 0.);
          float contact = 1. - .42 * pow(1. - clamp(b.a, 0., 1.), 2.);
          light = emissive + tint * tone.rgb * tone.rgb * ((b.rgb + lift * exp(-3. * b.g)) * contact / 3.14159 + .025);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,fragmentShader:`
        varying vec3 light;
        uniform float alpha;
        void main() {
          gl_FragColor = vec4(light, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),o.material=r.get(a);let c=o.material.uniforms;if(c.alpha.value=a.opacity,a===i){let{x:l,y:u,z:h}=Lr.dark.value,d=Lr.light.value;c.tint.value.setRGB(((l+d.x)/2)**2.2,((u+d.y)/2)**2.2,((h+d.z)/2)**2.2)}});try{e.render(n,t)}finally{for(let[o,a]of s)o.material=a}}var Qh=Ie.w/100,Tc=Ie.h/100,Ac=Ie.d/100,ym=.3,jh={xs:[1.35,3.45,5.65],w:1.194,d:.294,y:Tc-.003,z:Ac/2,color:[20.3,20.3,19.6]},Kh=Math.ceil(Qh/ym),Jh=Math.ceil(Tc/ym),Zh=Math.ceil(Ac/ym),_m=[[Jh,Zh],[Jh,Zh],[Kh,Zh],[Kh,Zh],[Kh,Jh],[Kh,Jh]],sr=_m.reduce((n,[e,t])=>[...n,n[n.length-1]+e*t],[0]),ed=sr[6];function eR(n,e){let t=sr.findIndex((l,u)=>n<sr[u+1]),i=n-sr[t],r=_m[t][1],s=(Math.floor(i/r)+.5)/_m[t][0],o=(i%r+.5)/r,a=.004,c=t%2?-1:1;t<2?e.set([t?Qh-a:a,s*Tc,o*Ac,c,0,0]):t<4?e.set([s*Qh,t===3?Tc-a:.02,o*Ac,0,c,0]):e.set([s*Qh,o*Tc,t===5?Ac-a:a,0,0,c])}function zx(n){let e=new Float32Array(ed*3),t=new Float32Array(6);for(let i=0;i<ed;i++){eR(i,t);let r=t[0]*100,s=t[1]*100,o=t[2]*100;e.set(i<sr[1]&&o>Tn.z0&&o<Tn.z1&&s>Tn.y0&&s<Tn.y0+Tn.h?[.09,.1,.1]:i>=sr[2]&&i<sr[3]?r<Yt.x1?n.carpet:n.vinyl:i>=sr[3]&&i<sr[4]?n.ceiling:n.wall,i*3)}return e}var Ur=24;function Hx(n,e,t){let i=t.length/3,r=new Float32Array(i*3),s=new Float32Array(i*3);for(let o=0;o<i;o++)for(let a=0;a<3;a++)r[o*3+a]=n[o*4+a]*t[o*3+a];for(let o=0;o<7;o++){for(let a=0;a<i;a++){let c=0,l=0,u=0;for(let h=a*Ur;h<(a+1)*Ur;h++){let d=e[h]*3;c+=r[d],l+=r[d+1],u+=r[d+2]}s[a*3]=(n[a*4]+c/Ur)*t[a*3],s[a*3+1]=(n[a*4+1]+l/Ur)*t[a*3+1],s[a*3+2]=(n[a*4+2]+u/Ur)*t[a*3+2]}[r,s]=[s,r]}return r}function Gx(n,e){for(let t=0;t<n.length/4;t++){let i=.24;for(let r of jh.xs)i+=.4*Math.exp(-Math.hypot(Math.max(0,Math.abs(e[t*7]-r)-jh.w/2),Math.max(0,Math.abs(e[t*7+2]-jh.z)-jh.d/2))/.42);n[t*4]+=i*.95,n[t*4+1]+=i*.98,n[t*4+2]+=i*1.06}return n}function Wx(n,e){for(let[o,a,c]of e)for(let[l,u,h,d]of[[4,a,a*4,c],[a*4,c,4,a]]){let m=new Float32Array(u*4);for(let g=0;g<d;g++){let x=o*4+g*h;for(let _=0;_<u;_++){let f=0,E=0,P=0,w=0,N=0;for(let I=-2;I<=2;I++){let p=_+I;if(p<0||p>=u)continue;let y=x+p*l;if(n[y+3]<0)continue;let b=I===2||I===-2?.5:1;f+=b,E+=n[y]*b,P+=n[y+1]*b,w+=n[y+2]*b,N+=n[y+3]*b}f?(m[_*4]=E/f,m[_*4+1]=P/f,m[_*4+2]=w/f,m[_*4+3]=N/f):m[_*4+3]=-1}for(let _=0;_<u;_++)for(let f=0;f<4;f++)n[x+_*l+f]=m[_*4+f]}}let t=0,i=0,r=0,s=0;for(let o=0;o<n.length;o+=4)n[o+3]>=0&&(t+=n[o],i+=n[o+1],r+=n[o+2],s++);for(let o=0;o<n.length;o+=4)n[o+3]<0&&(n[o]=t/s*.4,n[o+1]=i/s*.4,n[o+2]=r/s*.4,n[o+3]=.3);return n}var qx=`(()=>{function yt(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var bt=t=>t*t*(3-2*t);function L(t,e,n){let s=yt(n),a=new Float32Array(t*e);for(let c=0;c<a.length;c++)a[c]=s();return(c,o)=>{let r=c*t,f=o*e,u=Math.floor(r),l=Math.floor(f),i=bt(r-u),M=bt(f-l),x=(u%t+t)%t,d=x+1===t?0:x+1,h=(l%e+e)%e*t,m=h+t===a.length?0:h+t,p=a[h+x]*(1-i)+a[h+d]*i,y=a[m+x]*(1-i)+a[m+d]*i;return p*(1-M)+y*M}}function A(t,e,n,s){let a=Array.from({length:n},(c,o)=>L(t<<o,e<<o,s+o*101));return(c,o)=>{let r=0,f=.5,u=0;for(let l of a)r+=l(c,o)*f,u+=f,f*=.5;return r/u}}var D=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),lt=(t,e,n)=>t+(e-t)*n,gt=new Map,tt=t=>{let e=gt.get(t);return e||gt.set(t,e=[1,3,5].map(n=>parseInt(t.slice(n,n+2),16))),e},K=(t,e,n)=>{let s=tt(t),a=tt(e);return[lt(s[0],a[0],n),lt(s[1],a[1],n),lt(s[2],a[2],n)]},Ft=Float32Array.from({length:256},(t,e)=>(e/255)**2.2);function C(t,e,n,s,a){let c=new Uint8Array(t*e*4),o=[0,0,0],r=new Float32Array(t*e),f=new Uint8Array(t*e*4);for(let i=0,M=0;i<e;i++)for(let x=0;x<t;x++,M++){let d=a((x+.5)/t,(i+.5)/e,x,i);for(let h=0;h<3;h++)c[M*4+h]=D(d.c[h],0,255),o[h]+=Ft[c[M*4+h]];c[M*4+3]=D(d.r)*255,r[M]=d.h??0}let u=s*t/n[0]/2,l=s*e/n[1]/2;for(let i=0,M=0;i<e;i++)for(let x=0;x<t;x++,M++){let d=r[i*t+(x+t-1)%t],h=r[i*t+(x+1)%t],m=r[(i+e-1)%e*t+x],p=r[(i+1)%e*t+x],y=(d-h)*u,g=(m-p)*l,k=1/Math.sqrt(y*y+g*g+1);f[M*4]=(y*k*.5+.5)*255,f[M*4+1]=(g*k*.5+.5)*255,f[M*4+2]=(k*.5+.5)*255,f[M*4+3]=255}return{color:c,normal:f,px:t,py:e,size:n,tint:o.map(i=>i/(t*e))}}function Lt(t){let n=A(6,6,3,11),s=L(256,256,12),a=L(512,512,13),c=[0,.05,-.04,.03],o=200;return C(1024,1024,[1,1],.0028,(r,f)=>{let u=r*2,l=f*2,i=(u|0)+(l|0)*2,M=Math.min(u%1,1-u%1),x=Math.min(l%1,1-l%1),d=Math.min(M,x)*500,h=Math.floor(f*o),m=(s(r,f)-.5)*.25,p=Math.abs(Math.sin(Math.PI*(f*o+m))),y=.5+.5*Math.sin(Math.PI*2*(r*170+h%2*.5+s(f,r)*.6)),g=a(r,f),k=Math.pow(p,.7)*(.68+.2*y)+g*.12,T=D(1-d/.9);return{c:[D(.24+k*.5+(g-.5)*.5+(n(r,f)-.5)*.22+c[i])*255,(1-T*.55)*255,0],h:k*(1-T*.8),r:.96}})}function qt(t){let e=1024*t,n=A(3,3,5,21),s=L(512,512,22),a=A(4,4,4,23);return C(e,e,[.9,.9],6e-4,(c,o)=>{let r=c*2%1,f=o*2%1,u=(c*2|0)+(o*2|0)*2,l=Math.min(r,1-r,f,1-f)*450,i=D(1.4-l),M=D(.5+(n(c,o)-.5)*1.1+(s(c,o)-.5)*.28+[0,.05,-.05,.02][u]);return{c:K("#b89d6f","#dcc89c",M).map(d=>d*(1-i*.6)),h:1-i+s(c,o)*.06,r:.34+a(c,o)*.22+i*.3}})}function jt(t){let e=1024*t,n=A(90,90,2,31),s=A(3,3,3,32),a=A(18,36,3,33);return C(e,e,[1.6,1.6],7e-4,(c,o)=>{let r=s(c,o),f=n(c,o),u=Math.max(0,a(c,o)-.68)*Math.max(0,r-.42),l=.97+(r-.5)*.075+(f-.5)*.03-u*1.05;return{c:[236*l,235*l,230*l],h:f,r:.68+(r-.5)*.16}})}function Dt(t){let e=1024*t,n=yt(41),s=new Float32Array(e*e),a=A(24,24,3,42),c=A(3,3,3,43);for(let o=0;o<2600;o++){let r=n()*e,f=n()*e,u=2+n()*9*t,l=n()*6.28,i=(.7+n()*1.5)*t;for(let M=0;M<u;M++){r+=Math.cos(l+(n()-.5)*1.8),f+=Math.sin(l+(n()-.5)*1.8);for(let x=-3;x<=3;x++)for(let d=-3;d<=3;d++){let h=Math.hypot(d,x)/i;if(h<1){let m=((f+x|0)+e)%e*e+((r+d|0)+e)%e;s[m]=Math.max(s[m],1-h*h)}}}}return C(e,e,[1.2,1.2],.0022,(o,r,f,u)=>{let l=r*4,i=o*2+(l|0)%2*.5,M=Math.min(i%1,1-i%1)*600,x=Math.min(l%1,1-l%1)*300,d=D(1.7-Math.min(M,x)),h=s[u*e+f],m=.97+(c(o,r)-.5)*.05-h*.42-d*.35+(a(o,r)-.5)*.04;return{c:[236*m,238*m,241*m],h:1-h*.8-d+a(o,r)*.1,r:.92}})}function rt(t,e,n,s,{plank:a=1,seed:c=51,gloss:o=.42}={}){let r=1024*t,f=512*t,u=A(3,4,3,c),l=L(24,512,c+1),i=L(64,512,c+2),M=A(2,7,4,c+3);return C(r,f,[1.2,.6],4e-4,(x,d)=>{let h=Math.floor(d*8*a),m=a?h*.37%1:0,p=(x+m)%1,y=.5+.5*Math.sin((d*34+u(p,d)*6.5)*Math.PI*2*.5),g=D(y*.14+l(p,d)*.42+M(p,d)*.42-.02+(h*7%5-2)*.035*a),k=g<.5?K(e,n,g*2):K(n,s,g*2-1),T=i(p,d)>.86?.82:1;return{c:k.map(P=>P*T),h:l(p,d)*.6+(T<1?0:.4),r:o+(1-g)*.1}})}function Ct(t){let e=1024*t,n=A(4,4,3,61),s=L(512,512,62),a=A(40,40,2,63),c=A(6,2,3,64);return C(e,e,[.5,.5],.0032,(o,r)=>{let f=c(o,r)-.5,u=Math.exp(-Math.pow(f*17,2))*n(o,r),l=r*5+f*.32+.22*Math.sin(o*Math.PI*2*2)+.1*Math.sin(o*Math.PI*2*5+1.3),i=Math.abs(l-Math.floor(l)-.5)*2,M=Math.sqrt(1-Math.pow(i,3)),x=i>.965&&Math.sin(o*Math.PI*2*90)>-.4?1:0,d=.5+.25*Math.sin(o*Math.PI*2*230)+.25*Math.sin(r*Math.PI*2*230),h=D(.35+M*.28+(s(o,r)-.5)*.4+(n(o,r)-.5)*.2);return{c:K("#40434d","#6d717d",h).map(p=>p*(1-x*.1-u*.12)),h:f*.7-u*.36+M*.82+d*.035+a(o,r)*.03,r:.93}})}function Nt(t){let e=1024*t,n=L(150,150,71),s=L(260,260,72),a=A(5,5,3,73);return C(e,e,[.6,.6],.0012,(c,o)=>{let r=n(c,o),f=s(c,o),u=D(r*.55+f*.35+(a(c,o)-.5)*.4),l=r<.17?.55:1;return{c:K("#7d5430","#c99a63",u).map(i=>i*l),h:r*.6+f*.4,r:.94}})}function Ut(t){let e=512*t,n=L(20,256,81),s=L(256,256,82),a=A(3,3,3,83);return C(e,e,[.5,.5],5e-4,(c,o)=>{let r=.5+.5*Math.sin(c*Math.PI*2*70),f=D(.45+(n(c,o)-.5)*.35+(s(c,o)-.5)*.3+(a(c,o)-.5)*.4+r*.05);return{c:K("#94693f","#c79f70",f),h:r*.5+s(c,o)*.3,r:.88}})}function Wt(t){let e=512*t,n=512*t,s=L(512,5,91),a=A(3,3,3,92);return C(e,n,[.5,.5],4e-5,(c,o)=>{let r=s(c,o),f=a(c,o)-.5,u=.96+r*.08+f*.1;return{c:[120*u,117*u,115*u],h:r,r:.15+r*.06+f*.21}})}function Ht(t){let e=512*t,n=A(60,60,2,95),s=A(4,4,3,96);return C(e,e,[.4,.4],3e-4,(a,c)=>({c:[255,255,255].map(o=>o*(.965+s(a,c)*.035)),h:n(a,c),r:.9+(s(a,c)-.5)*.2}))}function _t(t){let e=512*t,n=L(256,256,97),s=A(4,4,3,98);return C(e,e,[.2,.2],9e-4,(a,c)=>{let o=Math.sin(a*Math.PI*2*64),r=Math.sin(c*Math.PI*2*64),f=o*r>0?Math.abs(o):Math.abs(r),u=.72+f*.2+(n(a,c)-.5)*.2+(s(a,c)-.5)*.1;return{c:[255*u,255*u,255*u],h:f,r:.95}})}var it=(...t)=>e=>rt(e,...t),v={gloss:.5,plank:0};function Bt(){let t=[["#497bad","#f7c599","#685a76","#32394a"],["#985d78","#ffd493","#b75938","#502938"],["#75acbd","#f3edcb","#3c837b","#1d4343"],["#34395d","#da9895","#60517a","#28253d"]],e=A(24,4,5,165);return C(512,128,[.6,.15],0,(n,s)=>{let a=Math.floor(n*4),c=n*4-a,[o,r,f,u]=t[a],l=K(r,o,D((s-.4)*1.65)),i=a%2?.68:.32;return(c-i)**2+(s-.72)**2<.009&&(l=tt("#fff5da")),s<.28+e(n,.25)*.44&&(l=tt(f)),s<.06+e(n,.75)*.39&&(l=tt(u)),{c:l,r:.46}})}var kt={postcards:Bt,carpet:Lt,vinyl:qt,plaster:jt,ceiling:Dt,quilt:Ct,cork:Nt,cardboard:Ut,brushed:Wt,orangePeel:Ht,fabric:_t,walnut:it("#47291b","#6e4431","#885a43",{seed:51}),espresso:it("#3a3533","#4d4744","#5a5450",{...v,seed:57}),oak:t=>rt(t/2,"#a97c4c","#cda371","#e2c398",{...v,seed:63}),honey:t=>rt(t/2,"#4d3319","#6e4b28","#85603a",{...v,seed:66,gloss:.42}),orange:it("#9c5a14","#bd731f","#cf8a35",{...v,seed:68,gloss:.42}),molding:t=>rt(t/2,"#9c9c9c","#d8d8d8","#ffffff",{...v,seed:71,gloss:.45})};var st={w:695,d:306,h:265};var V=st.w/100,G=st.h/100,X=st.d/100,xt=.3,W={xs:[1.35,3.45,5.65],w:1.194,d:.294,y:G-.003,z:X/2,color:[20.3,20.3,19.6]},Z=Math.ceil(V/xt),J=Math.ceil(G/xt),B=Math.ceil(X/xt),Mt=[[J,B],[J,B],[Z,B],[Z,B],[Z,J],[Z,J]],Y=Mt.reduce((t,[e,n])=>[...t,t[t.length-1]+e*n],[0]),Gt=Y[6],Q=(t,e,n)=>Math.min(n-1,Math.max(0,Math.floor(t/e*n)));function Xt(t,e,n,s){return t<2?Y[t]+Q(n,G,J)*B+Q(s,X,B):t<4?Y[t]+Q(e,V,Z)*B+Q(s,X,B):Y[t]+Q(e,V,Z)*J+Q(n,G,J)}function Kt(t,e){let n=Y.findIndex((u,l)=>t<Y[l+1]),s=t-Y[n],a=Mt[n][1],c=(Math.floor(s/a)+.5)/Mt[n][0],o=(s%a+.5)/a,r=.004,f=n%2?-1:1;n<2?e.set([n?V-r:r,c*G,o*X,f,0,0]):n<4?e.set([c*V,n===3?G-r:.02,o*X,0,f,0]):e.set([c*V,o*G,n===5?X-r:r,0,0,f])}function At(t){let e=t.length/9,n=Array.from({length:e},(o,r)=>r),s=[],a=[],c=(o,r)=>{let f=a.length/3,u=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let i=o;i<r;i++)for(let M=0;M<3;M++)u[M]=Math.min(u[M],t[n[i]*9+M]),l[M]=Math.max(l[M],t[n[i]*9+3+M]);if(s.push(...u,...l),a.push(0,0,0),r-o<=3)a[f*3+1]=o,a[f*3+2]=r;else{let i=[0,1,2].reduce((d,h)=>l[h]-u[h]>l[d]-u[d]?h:d,0),M=o+r>>1;n.slice(o,r).sort((d,h)=>t[d*9+i]+t[d*9+3+i]-t[h*9+i]-t[h*9+3+i]).forEach((d,h)=>{n[o+h]=d}),c(o,M),c(M,r)}a[f*3]=a.length/3};return e&&c(0,e),{n:e,blocks:t,order:new Int32Array(n),box:new Float32Array(s),info:new Int32Array(a),count:a.length/3}}var ct=0;function zt(t,e,n,s,a,c,o,r,f){let u=r;ct=-1;for(let l of t){let{tree:i}=l;if(!i.n)continue;let M=e-l.x,x=s-l.z,d=M*l.cos-x*l.sin,h=M*l.sin+x*l.cos,m=n-l.y,p=1/(a*l.cos-o*l.sin+1e-9),y=1/(a*l.sin+o*l.cos+1e-9),g=1/(c+1e-9),{box:k,info:T,blocks:P,order:_,count:U}=i;for(let O=0;O<U;){let H=O*6,w=(k[H]-d)*p,b=(k[H+3]-d)*p,z,S;if(w<b?(z=w,S=b):(z=b,S=w),w=(k[H+1]-m)*g,b=(k[H+4]-m)*g,w>b){let I=w;w=b,b=I}if(w>z&&(z=w),b<S&&(S=b),w=(k[H+2]-h)*y,b=(k[H+5]-h)*y,w>b){let I=w;w=b,b=I}if(w>z&&(z=w),b<S&&(S=b),z>S||S<0||z>u){O=T[O*3];continue}for(let I=T[O*3+1];I<T[O*3+2];I++){let R=_[I]*9,q=0;if(w=(P[R]-d)*p,b=(P[R+3]-d)*p,w<b?(z=w,S=b):(z=b,S=w),w=(P[R+1]-m)*g,b=(P[R+4]-m)*g,w>b){let j=w;w=b,b=j}if(w>z&&(z=w,q=1),b<S&&(S=b),w=(P[R+2]-h)*y,b=(P[R+5]-h)*y,w>b){let j=w;w=b,b=j}if(w>z&&(z=w,q=2),b<S&&(S=b),z>0&&z<=S&&z<u){if(f)return 0;u=z,ct=l.base+_[I]*6+q*2+((q?q===1?g:y:p)>0?0:1)}}O++}}return u}function Jt(t,e,n,s){for(let a of t){let{tree:c}=a;if(!c.n)continue;let o=e-a.x,r=s-a.z,f=o*a.cos-r*a.sin,u=o*a.sin+r*a.cos,l=n-a.y,{box:i,info:M,blocks:x,order:d,count:h}=c;for(let m=0;m<h;){let p=m*6;if(f<i[p]||f>i[p+3]||l<i[p+1]||l>i[p+4]||u<i[p+2]||u>i[p+5]){m=M[m*3];continue}for(let y=M[m*3+1];y<M[m*3+2];y++){let g=d[y]*9;if(f>x[g]&&f<x[g+3]&&l>x[g+1]&&l<x[g+4]&&u>x[g+2]&&u<x[g+5])return!0}m++}}return!1}var dt=(t,e)=>(.5+t*(e?.5698402909980532:.7548776662466927))%1,ht=new Map;function Vt(t){if(!ht.has(t)){let e=new Float32Array(t*3);for(let n=0;n<t;n++){let s=Math.sqrt((n+.5)/t),a=Math.PI*2*dt(n,0);e.set([s*Math.cos(a),s*Math.sin(a),Math.sqrt(1-s*s)],n*3)}ht.set(t,e)}return ht.get(t)}function It(t,e,n,s,a,c,o,r,f,u,l,i,M,x,d){let h=e+a*.0025,m=n+c*.0025,p=s+o*.0025,y=r?r-1:0,g=0;for(let I of W.xs)for(let R=0;R<f;R++){let q=R+y*f,j=I+(dt(q,0)-.5)*W.w-h,N=W.z+(dt(q,1)-.5)*W.d-p,F=W.y-m,E=Math.sqrt(j*j+F*F+N*N),$=(j*a+F*c+N*o)/E;$>0&&F>0&&zt(t,h,m,p,j/E,F/E,N/E,E,!0)&&(g+=$*F/(E*E*E))}g*=W.w*W.d/f;let k=Vt(u),T=y/16*Math.PI*2,P=Math.cos(T),_=Math.sin(T),U=o<0?-1:1,O=-1/(U+o),H=a*c*O,w=0,b=0,z=0,S=0;for(let I=0;I<u;I++){let R=k[I*3]*P-k[I*3+1]*_,q=k[I*3]*_+k[I*3+1]*P,j=k[I*3+2],N=R*(1+U*a*a*O)+q*H+j*a,F=R*U*H+q*(U+c*c*O)+j*c,E=-R*U*a-q*c+j*o,$=N>0?(V-h)/N:Math.max(-h,.03)/-N,wt=F>0?(G-m)/F:-m/F,Rt=E>0?(X-p)/E:-p/E,ft=Math.min($,wt,Rt),nt=zt(t,h,m,p,N,F,E,ft,!1),ot=ct>=0?ct:Xt(ft===$?N>0?1:0:ft===wt?F>0?3:2:E>0?5:4,h+N*nt,m+F*nt,p+E*nt);l?(w+=l[ot*3],b+=l[ot*3+1],z+=l[ot*3+2],S+=Math.min(1,nt/.5)):x[d+I]=ot}i[M]=g*W.color[0]+w/u,i[M+1]=g*W.color[1]+b/u,i[M+2]=g*W.color[2]+z/u,i[M+3]=S/u}var ut=24;function St(t,e,n){let s=new Float32Array((n-e)*4),a=new Int32Array((n-e)*ut),c=new Float32Array(6);for(let o=e;o<n;o++){if(o<Gt)Kt(o,c);else{let r=t.findLast(h=>h.base<=o),f=r.tree.blocks,u=o-r.base,l=Math.floor(u/6)*9,i=u%6>>1,M=u%2,x=[0,1,2].map(h=>h===i?f[l+h+M*3]:(f[l+h]+f[l+h+3])/2),d=[0,0,0];d[i]=M?1:-1,c.set([x[0]*r.cos+x[2]*r.sin+r.x,x[1]+r.y,-x[0]*r.sin+x[2]*r.cos+r.z,d[0]*r.cos+d[2]*r.sin,d[1],-d[0]*r.sin+d[2]*r.cos])}It(t,c[0],c[1],c[2],c[3],c[4],c[5],0,6,ut,null,s,(o-e)*4,a,(o-e)*ut)}return{out:s,faces:a}}function Tt(t,e,n,s,a,c,o,r){let f=new Float32Array((a-s)*4),{x:u,y:l,z:i,cos:M,sin:x}=e;for(let d=s;d<a;d++){let h=d*7,m=n[h],p=n[h+2],y=n[h+3],g=n[h+5],k=y*M+g*x,T=-y*x+g*M,P=m*M+p*x+u,_=n[h+1]+l,U=-m*x+p*M+i,O=(d-s)*4;if(Jt(t,P+k*.0025,_+n[h+4]*.0025,U+T*.0025)){f[O+3]=-1;continue}It(t,P,_,U,k,n[h+4],T,n[h+6],n[h+6]?Math.ceil(o/3):o,n[h+6]?Math.ceil(r/2):r,c,f,O)}return f}var at=new Map,mt=new Map,et=[],Pt=null,Et=1;function pt(t){return new Promise(e=>{let n=t(),s=setTimeout(()=>e(null),1500);n.onsuccess=()=>{clearTimeout(s),e(n.result)},n.onerror=()=>{clearTimeout(s),e(null)}}).catch(()=>null)}var Ot=pt(()=>{let t=indexedDB.open("haksil-textures",1);return t.onupgradeneeded=()=>t.result.createObjectStore("maps"),t}),Yt=Ot.then(t=>t&&pt(()=>t.transaction("maps").objectStore("maps").count()));async function Qt(t,e){let n=await Ot,s=[t,e];if(n&&await Yt){let c=await pt(()=>n.transaction("maps").objectStore("maps").get(s));if(c?.version===Et)return c.map}let a=kt[t](e);if(n)try{n.transaction("maps","readwrite").objectStore("maps").put({version:Et,map:a},s)}catch{}return a}var Zt={scene:({parts:t,fresh:e})=>{for(let s of e)at.set(s.key,At(s.blocks)),mt.set(s.key,s.points);let n=new Set(t.map(s=>s.key));for(let s of at.keys())n.has(s)||(at.delete(s),mt.delete(s));return et=t.map(s=>({...s,tree:at.get(s.key)})),[null,[]]},survey:({from:t,to:e})=>{let n=St(et,t,e);return[n,[n.out.buffer,n.faces.buffer]]},glow:t=>(Pt=t.glow,[null,[]]),gather:({part:t,from:e,to:n,shadow:s,rays:a})=>{let c=et[t],o=Tt(c.key.endsWith("Decor")?et.filter(r=>r!==c):et,c,mt.get(c.key),e,n,Pt,s,a);return[o,[o.buffer]]}};onmessage=({data:t})=>{if(t.job==="texture"){Qt(t.name,t.q).then(s=>postMessage(s,[s.color.buffer,s.normal.buffer])).catch(s=>{queueMicrotask(()=>{throw s})});return}let[e,n]=Zt[t.job](t);postMessage(e,n)};})();
`;function Xx(n){let e=URL.createObjectURL(new Blob([qx],{type:"text/javascript"})),t=[],i=Array.from({length:n},()=>{let o={worker:new Worker(e),jobs:[]};return o.worker.onmessage=({data:a})=>{o.jobs.shift().ok(a),s(o)},o.worker.onerror=a=>{o.jobs.shift()?.fail(a),s(o)},o}),r=(o,a)=>new Promise((c,l)=>{o.jobs.push({ok:c,fail:l}),o.worker.postMessage(a)}),s=o=>{if(!o.jobs.length&&t.length){let{msg:a,ok:c,fail:l}=t.shift();r(o,a).then(c,l)}};return{size:n,run:o=>new Promise((a,c)=>{t.push({msg:o,ok:a,fail:c});let l=i.find(u=>!u.jobs.length);l&&s(l)}),all:o=>Promise.all(i.map(a=>r(a,o)))}}var PL=Ie.w/100,nR=Ie.h/100,NL=Ie.d/100,iR=["north","south","east","west"],$x={north:"northDecor",south:"southDecor",east:"eastDecor"};function Yx(n,{small:e,redraw:t}){let i=Xx(Math.max(2,Math.min(e?4:8,(navigator.hardwareConcurrency||4)-1))),r=new br,s=new zn;r.background=new Xe("#dfe3e6"),s.scale.setScalar(100),r.add(s);let o,a,c,l,u,h=null,d=null,m=!1,g=!1,x=!1,_=new Map,f=new Map,E=new Set,P=[],w=[],N=null,I=!1,p=()=>N??=(async()=>{o=Cx(Oo),u={vinyl:Oo.vinyl.tint,ceiling:Oo.ceiling.tint,wall:Oo.plaster.tint},a=Object.fromEntries(Object.entries(Bx(o)).map(([Ve,ve])=>[Ve,y(`room:${Ve}`,ve)]));for(let Ve of Ut.xs){let ve=new tn(new xi(Ut.w,Ut.d),Ic),we=new tn(new xi(Ut.w+1.6,Ut.d+1.6),rR);ve.rotation.x=we.rotation.x=Math.PI/2,ve.position.set(Ve,Ut.y,Ut.z),we.position.set(Ve,nR-.034,Ut.z),a.roof.group.add(ve,we),w.push(we)}a.west.group.add(v(Fx,1,aR)),a.eastDecor.group.add(v(kx,-1,oR))})();function y(Ve,ve){let we=new zn,Pe=ve.meshes.map(({geo:lt,mat:Ce,pick:mt})=>{let nt=new Ot;for(let[U,$t]of Object.entries(lt.attributes))nt.setAttribute(U,$t);nt.setAttribute("bake",new un(new Float32Array(mt.length*4),4).setUsage(Bp)),nt.computeBoundingSphere();let ot=new tn(nt,Ce);return we.add(ot),{bake:nt.attributes.bake,pick:mt}});return s.add(we),{key:Ve,shape:ve,group:we,meshes:Pe}}let b=Ve=>{s.remove(Ve.group),Ve.group.children.forEach(ve=>ve.geometry.deleteAttribute("position")&&ve.geometry.dispose())},S=!1,T=!1,R=Ve=>P.forEach(({material:{uniforms:ve}})=>{ve.deep.value=Ve,ve.around.value=Ve===1?k.texture:null});function v({x:Ve,y0:ve,y1:we,z0:Pe,z1:lt},Ce,mt){let nt=new Ec(new xi(lt-Pe,we-ve),{textureWidth:512,textureHeight:512,multisample:4,shader:mt,clipBias:.001});nt.position.set(Ve,(ve+we)/2,(Pe+lt)/2),nt.rotation.y=Ce*Math.PI/2;let ot=nt.onBeforeRender;return nt.onBeforeRender=(...U)=>{if(S||T)return;S=!0;let $t=Object.values(a).map(se=>se.group.visible);Object.entries(a).forEach(([se,Ae])=>{Ae.group.visible=h.decor||!se.endsWith("Decor")}),R(1),Ic.uniforms.gain.value=21,w.forEach(se=>{se.visible=!1}),ot.apply(nt,U),Ic.uniforms.gain.value=xm,w.forEach(se=>{se.visible=!0}),R(0),Object.values(a).forEach((se,Ae)=>{se.group.visible=$t[Ae]}),S=!1},P.push(nt),nt}let k=new fs(e?128:256,{type:Fn,generateMipmaps:!0,minFilter:vi}),B=new nr(4,2e3,k),q=new Co(n);B.position.set(360,140,155),r.add(B);let z=new Map,Q=null;async function X(Ve){let ve=new br;ve.background=new Xe(.8,.8,.8),new nr(1,10,k).update(n,ve),l=q.fromCubemap(k.texture),r.environment=l.texture,n.setRenderTarget(k);let we;try{we=n.compileAsync(r,Ve)}finally{n.setRenderTarget(null)}await we,n.toneMapping=Ao;let Pe;try{Pe=n.compileAsync(r,Ve)}finally{n.toneMapping=Gn}if(await Pe,!!await Me){for(let lt of z.values())lt.dispose();z.clear(),I=!0,ce=!0,t()}}function ee(){let Ve=Q;Be(null),R(2),S=!0;let we=[...h.items.filter(Pe=>Math.hypot(Pe.x-360,Pe.z-155)<Math.hypot(Pe.w,Pe.d)/2+20&&d.get(Pe.id).y+Pe.h>100).map(Pe=>f.get(Pe.id).group),...w];we.forEach(Pe=>{Pe.visible=!1}),Ic.uniforms.gain.value=21,B.update(n,r),Ic.uniforms.gain.value=xm,we.forEach(Pe=>{Pe.visible=!0}),Q=q.fromCubemap(k.texture,Ve),r.environment=Q.texture,l&&(l.dispose(),l=null),R(0),S=!1}function fe(Ve,ve){if(h=Ve,d=ve,!o)return;let[,,we,Pe]=Do.find(([Ce])=>Ce===h.carpet);Lr.dark.value.fromArray(we.map(Ce=>Ce/255)),Lr.light.value.fromArray(Pe.map(Ce=>Ce/255)),c=zx({...u,carpet:we.map((Ce,mt)=>((Ce+Pe[mt])/510)**2.2)}),o.molding().color.set(Sc.find(([Ce])=>Ce===h.molding)[1]);for(let[Ce,mt]of f)h.items.some(nt=>nt.id===Ce)||(b(mt),f.delete(Ce));for(let Ce of h.items){let mt=[Ce.type,Ce.w,Ce.d,Ce.h,Ce.fold,Ce.type.includes("helf")&&Ce.added].join("|"),nt=f.get(Ce.id);nt?.key!==mt&&(nt&&b(nt),_.has(mt)||_.set(mt,Ox(Ce,o)),nt=y(mt,_.get(mt)),f.set(Ce.id,nt)),nt.group.position.set(Ce.x/100,d.get(Ce.id).y/100+6e-4,Ce.z/100),nt.group.rotation.y=Ce.rot*Math.PI/180}let lt=h.items.map(Ce=>[Ce.id,Ce.x,Ce.z,Ce.rot,d.get(Ce.id).y,f.get(Ce.id).key].join()).join("|")+h.decor+h.carpet;lt!==Te&&(Te=lt,g=!0,m||Z())}let Me,Je=!1;async function Z(){for(m=!0;g;){let Ve=performance.now(),ve=pe?!1:!x||Ue;g=pe=!1;let we=[...Object.entries(a).filter(([se])=>h.decor||!se.endsWith("Decor")).map(([,se])=>se),...f.values()],Pe=we.filter((se,Ae)=>!E.has(se.key)&&we.findIndex(ie=>ie.key===se.key)===Ae),lt=ed,Ce=we.map(se=>{let{x:Ae,y:ie,z:st}=se.group.position,Se=se.group.rotation.y,W={key:se.key,x:Ae,y:ie,z:st,cos:Math.cos(Se),sin:Math.sin(Se),base:lt};return lt+=se.shape.blocks.length/9*6,W});E.clear(),we.forEach(se=>E.add(se.key)),await i.all({job:"scene",parts:Ce,fresh:Pe.map(se=>({key:se.key,blocks:se.shape.blocks,points:se.shape.points}))});let mt=new Float32Array(lt*4),nt=new Int32Array(lt*Ur),ot=new Float32Array(lt*3),U=Math.ceil(lt/i.size);await Promise.all(Array.from({length:i.size},async(se,Ae)=>{let ie=Ae*U,st=Math.min(lt,ie+U);if(ie>=st)return;let Se=await i.run({job:"survey",from:ie,to:st});mt.set(Se.out,ie*4),nt.set(Se.faces,ie*Ur)})),ot.set(c),we.forEach((se,Ae)=>{let ie=se.shape.blocks;for(let st=0;st<ie.length/9;st++)for(let Se=0;Se<6;Se++)for(let W=0;W<3;W++)ot[(Ce[Ae].base+st*6+Se)*3+W]=ie[st*9+6+W]}),await i.all({job:"glow",glow:Hx(mt,nt,ot)});let $t=await Promise.all(we.map(async(se,Ae)=>{let ie=se.shape.points.length/7,st=new Float32Array(ie*4),Se=3e3;return await Promise.all(Array.from({length:Math.ceil(ie/Se)},async(W,C)=>st.set(await i.run({job:"gather",part:Ae,from:C*Se,to:Math.min(ie,(C+1)*Se),shadow:ve?4:12,rays:ve?16:48}),C*Se*4))),Wx(st,se.shape.grids),se===a.roof?Gx(st,se.shape.points):st}));we.forEach((se,Ae)=>se.meshes.forEach(({bake:ie,pick:st})=>{let Se=ie.array,W=$t[Ae];for(let C=0;C<st.length;C++){let M=C*4,O=st[C]*4;Se[M]=W[O],Se[M+1]=W[O+1],Se[M+2]=W[O+2],Se[M+3]=W[O+3]}ie.needsUpdate=!0})),ve?g||(g=pe=!0):Ue=performance.now()-Ve>250,ce=!0,x=!0,We(),t(),Me||(Me=Promise.allSettled(Object.keys(Oo).map(async se=>{o.fill(se,await i.run({job:"texture",name:se,q:1}))})).then(se=>{let Ae=se.find(ie=>ie.status==="rejected");return Ae&&console.warn("\uC815\uBC00 \uC7AC\uC9C8 \uC900\uBE44 \uC2E4\uD328",Ae.reason),!Ae}),await Me)}m=!1}let ce=!0,Te="",Ue=!1,pe=!1,We,It=new Promise(Ve=>{We=Ve});function Be(Ve,ve){let we=Ve?.position,Pe={north:!we||we.z>0,south:!we||we.z<Ie.d,east:!we||we.x<Ie.w,west:!we||we.x>0};for(let lt of iR){let Ce=!ve&&Pe[lt];a[lt].group.visible=Ce,$x[lt]&&(a[$x[lt]].group.visible=Ce&&h.decor)}a.roof.group.visible=!we||!ve&&we.y<Ie.h,Mc.value=we&&(ve||we.z>Ie.d||we.z<0||we.x<0||we.x>Ie.w||we.y>Ie.h)?.55:0,o.pillar().opacity=o.pillarTop().opacity=!ve&&we&&we.z>Ie.d?.25:1}let ct=new he,vt=e?.6:.8;function tt(Ve,ve,we){if(T=!we&&!!Q,n.toneMapping=Ao,n.toneMappingExposure=1.85,!I){T=!0,Be(Ve,ve),R(2),Vx(r,n,Ve,o.carpet(),z),R(0),n.toneMapping=Gn,Je||(Je=!0,requestAnimationFrame(()=>X(Ve).catch(Pe=>console.warn("\uBC18\uC0AC \uC900\uBE44 \uC2E4\uD328",Pe))));return}ce&&x&&(!m||!Q)&&(ce=!1,ee()),Be(Ve,ve),n.getDrawingBufferSize(ct),P.forEach(Pe=>Pe.getRenderTarget().setSize(Math.round(ct.x*vt),Math.round(ct.y*vt))),n.render(r,Ve),n.toneMapping=Gn}return{prepare:p,update:fe,render:tt,first:It,lit:()=>x,complete:()=>I&&!m&&!ce,refresh:()=>{ce=!0}}}var xm=1.05,jx="varying vec2 vAt; varying vec3 vPos; void main() { vAt = position.xy; vPos = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",Kx=`vec2(${(Ut.w/2).toFixed(4)}, ${(Ut.d/2).toFixed(4)})`,Ic=new gn({uniforms:{gain:{value:xm}},vertexShader:jx,fragmentShader:`uniform float gain; varying vec2 vAt; varying vec3 vPos;
void main() { vec2 e = ${Kx} - abs(vAt); float rim = smoothstep(-.004, .05, min(e.x, e.y)), tilt = abs(normalize(cameraPosition - vPos).y);
  float cells = .5 + .25 * cos(vAt.x * 62.8) + .25 * cos(vAt.y * 62.8);
  gl_FragColor = vec4(vec3(.93, .975, 1.) * gain * mix(.34, 1., rim) * mix(.86, 1., cells) * mix(.55, 1., pow(tilt, .6)), 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),rR=new gn({transparent:!0,depthWrite:!1,blending:cc,toneMapped:!1,vertexShader:jx,fragmentShader:`varying vec2 vAt; varying vec3 vPos;
void main() { float d = length(max(abs(vAt) - ${Kx}, 0.)); gl_FragColor = vec4(vec3(.78, .87, 1.) * (.10 * exp(-d * 6.) + .10 * exp(-d * 2.2)) * smoothstep(.8, .35, d), 1.); }`}),sR=`uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vPos;
void main() { vUv = textureMatrix * vec4(position, 1.); vPos = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,Jx=(n,e)=>({name:n,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},deep:{value:0},around:{value:null}},vertexShader:sR,fragmentShader:`uniform vec3 color; uniform sampler2D tDiffuse; uniform samplerCube around; uniform float deep; varying vec4 vUv; varying vec3 vPos;
void main() { vec3 seen = vec3(0.);
  if (deep < .5) seen = texture2DProj(tDiffuse, vUv).rgb;
  else if (deep < 1.5) { vec3 d = normalize(vPos - cameraPosition) * vec3(-1., 1., 1.) + 1e-5, p = clamp(vPos, vec3(1.), vec3(${Ie.w}., ${Ie.h}., ${Ie.d}.) - 1.), t = max(-p / d, (vec3(${Ie.w}., ${Ie.h}., ${Ie.d}.) - p) / d); seen = textureCube(around, p + d * min(t.x, min(t.y, t.z)) - vec3(360., 140., 155.)).rgb; }
  seen = clamp(seen, 0., 25.); ${e}
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),oR=Jx("mirror","gl_FragColor = vec4(seen * vec3(.86, .89, .88), 1.);"),aR=Jx("window","float c = min(1., abs(normalize(cameraPosition - vPos).x)); gl_FragColor = vec4(vec3(.022, .026, .028) + seen * (.09 + .85 * pow(1. - c, 5.)), 1.);");var Zx=()=>{};var tv=function(n){let e=[],t=0;for(let i=0;i<n.length;i++){let r=n.charCodeAt(i);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&i+1<n.length&&(n.charCodeAt(i+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++i)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},cR=function(n){let e=[],t=0,i=0;for(;t<n.length;){let r=n[t++];if(r<128)e[i++]=String.fromCharCode(r);else if(r>191&&r<224){let s=n[t++];e[i++]=String.fromCharCode((r&31)<<6|s&63)}else if(r>239&&r<365){let s=n[t++],o=n[t++],a=n[t++],c=((r&7)<<18|(s&63)<<12|(o&63)<<6|a&63)-65536;e[i++]=String.fromCharCode(55296+(c>>10)),e[i++]=String.fromCharCode(56320+(c&1023))}else{let s=n[t++],o=n[t++];e[i++]=String.fromCharCode((r&15)<<12|(s&63)<<6|o&63)}}return e.join("")},nv={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let r=0;r<n.length;r+=3){let s=n[r],o=r+1<n.length,a=o?n[r+1]:0,c=r+2<n.length,l=c?n[r+2]:0,u=s>>2,h=(s&3)<<4|a>>4,d=(a&15)<<2|l>>6,m=l&63;c||(m=64,o||(d=64)),i.push(t[u],t[h],t[d],t[m])}return i.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(tv(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):cR(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let r=0;r<n.length;){let s=t[n.charAt(r++)],a=r<n.length?t[n.charAt(r)]:0;++r;let l=r<n.length?t[n.charAt(r)]:64;++r;let h=r<n.length?t[n.charAt(r)]:64;if(++r,s==null||a==null||l==null||h==null)throw new Sm;let d=s<<2|a>>4;if(i.push(d),l!==64){let m=a<<4&240|l>>2;if(i.push(m),h!==64){let g=l<<6&192|h;i.push(g)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Sm=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},lR=function(n){let e=tv(n);return nv.encodeByteArray(e,!0)},Rc=function(n){return lR(n).replace(/\./g,"")},td=function(n){try{return nv.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function uR(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var hR=()=>uR().__FIREBASE_DEFAULTS__,dR=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},fR=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,pR=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Qx=new Set;function vm(n){Qx.has(n)||(Qx.add(n),console.warn(`[@firebase/util] ${n}`))}function mR(n){if(typeof n!="string")return!1;let e=pR.exec(n);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function gR(n){if(!n||typeof n!="object"||Array.isArray(n))return;let e=n;if("forceEnvironment"in e&&(vm("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!fR.test(t))vm(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let i of Object.keys(e.emulatorHosts)){let r=e.emulatorHosts[i];mR(r)||(vm(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[i])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var _R=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&td(n[1]);return e?gR(JSON.parse(e)):void 0},Mm=()=>{try{return Zx()||hR()||dR()||_R()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},iv=n=>Mm()?.emulatorHosts?.[n],rv=n=>{let e=iv(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let i=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),i]:[e.substring(0,t),i]},wm=()=>Mm()?.config,sv=n=>Mm()?.[`_${n}`];var Uo=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,i)=>{t?this.reject(t):this.resolve(i),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,i))}}};function ov(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},i=e||"demo-project",r=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o={iss:`https://securetoken.google.com/${i}`,aud:i,iat:r,exp:r+3600,auth_time:r,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Rc(JSON.stringify(t)),Rc(JSON.stringify(o)),""].join(".")}function $n(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function av(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test($n())}function cv(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function lv(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function uv(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function hv(){let n=$n();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function dv(){try{return typeof indexedDB=="object"}catch{return!1}}function fv(){return new Promise((n,e)=>{try{let t=!0,i="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(i);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(i),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{e(r.error?.message||"")}}catch(t){e(t)}})}var yR="FirebaseError",Xn=class n extends Error{constructor(e,t,i){super(t),this.code=e,this.customData=i,this.name=yR,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,or.prototype.create)}},or=class{constructor(e,t,i){this.service=e,this.serviceName=t,this.errors=i}create(e,...t){let i=t[0]||{},r=`${this.service}/${e}`,s=this.errors[e],o=s?xR(s,i):"Error",a=`${this.serviceName}: ${o} (${r}).`;return new Xn(r,a,i)}};function xR(n,e){try{let t=0,i="";for(;t<n.length;){let r=n.indexOf("{$",t);if(r===-1){i+=n.substring(t);break}let s=n.indexOf("}",r+2);if(s===-1){i+=n.substring(t);break}let o=n.substring(r+2,s),a=e[o];i+=n.substring(t,r)+(a!=null?String(a):`<${o}?>`),t=s+1}return i}catch{return n}}function ar(n,e){if(n===e)return!0;let t=Object.keys(n),i=Object.keys(e);for(let r of t){if(!i.includes(r))return!1;let s=n[r],o=e[r];if(ev(s)&&ev(o)){if(!ar(s,o))return!1}else if(s!==o)return!1}for(let r of i)if(!t.includes(r))return!1;return!0}function ev(n){return n!==null&&typeof n=="object"}function nd(n){let e=[];for(let[t,i]of Object.entries(n))Array.isArray(i)?i.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(i));return e.length?"&"+e.join("&"):""}function Fo(n){let e={};return n.replace(/^\?/,"").split("&").forEach(i=>{if(i){let[r,s]=i.split("=");e[decodeURIComponent(r)]=decodeURIComponent(s)}}),e}function ko(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function pv(n,e){let t=new Em(n,e);return t.subscribe.bind(t)}var Em=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(i=>{this.error(i)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,i){let r;if(e===void 0&&t===void 0&&i===void 0)throw new Error("Missing Observer.");vR(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:i},r.next===void 0&&(r.next=bm),r.error===void 0&&(r.error=bm),r.complete===void 0&&(r.complete=bm);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(i){typeof console<"u"&&console.error&&console.error(i)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function vR(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function bm(){}var UL=14400*1e3;function Yn(n){return n&&n._delegate?n._delegate:n}function Bo(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Tm(n){return(await fetch(n,{credentials:"include"})).ok}var ci=class{constructor(e,t,i){this.name=e,this.instanceFactory=t,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var gs="[DEFAULT]";var Am=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let i=new Uo;if(this.instancesDeferred.set(t,i),this.isInitialized(t)||this.shouldAutoInitialize())try{let r=this.getOrInitializeService({instanceIdentifier:t});r&&i.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),i=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(SR(e))try{this.getOrInitializeService({instanceIdentifier:gs})}catch{}for(let[t,i]of this.instancesDeferred.entries()){let r=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:r});i.resolve(s)}catch{}}}}clearInstance(e=gs){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=gs){return this.instances.has(e)}getOptions(e=gs){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,i=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let r=this.getOrInitializeService({instanceIdentifier:i,options:t});for(let[s,o]of this.instancesDeferred.entries()){let a=this.normalizeInstanceIdentifier(s);i===a&&o.resolve(r)}return r}onInit(e,t){let i=this.normalizeInstanceIdentifier(t),r=this.onInitCallbacks.get(i)??new Set;r.add(e),this.onInitCallbacks.set(i,r);let s=this.instances.get(i);return s&&e(s,i),()=>{r.delete(e)}}invokeOnInitCallbacks(e,t){let i=this.onInitCallbacks.get(t);if(i)for(let r of i)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let i=this.instances.get(e);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:bR(e),options:t}),this.instances.set(e,i),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(i,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,i)}catch{}return i||null}normalizeInstanceIdentifier(e=gs){return this.component?this.component.multipleInstances?e:gs:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function bR(n){return n===gs?void 0:n}function SR(n){return n.instantiationMode==="EAGER"}var id=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Am(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var mv;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(mv||(mv={}));var gv;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(gv||(gv={}));var ER=[],bt;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(bt||(bt={}));var MR={debug:bt.DEBUG,verbose:bt.VERBOSE,info:bt.INFO,warn:bt.WARN,error:bt.ERROR,silent:bt.SILENT},wR=bt.INFO,TR={[bt.DEBUG]:"log",[bt.VERBOSE]:"log",[bt.INFO]:"info",[bt.WARN]:"warn",[bt.ERROR]:"error"},AR=(n,e,...t)=>{if(e<n.logLevel)return;let i=new Date().toISOString(),r=TR[e];if(r)console[r](`[${i}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Fr=class{constructor(e){this.name=e,this._logLevel=wR,this._logHandler=AR,this._userLogHandler=null,ER.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in bt))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?MR[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,bt.DEBUG,...e),this._logHandler(this,bt.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,bt.VERBOSE,...e),this._logHandler(this,bt.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,bt.INFO,...e),this._logHandler(this,bt.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,bt.WARN,...e),this._logHandler(this,bt.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,bt.ERROR,...e),this._logHandler(this,bt.ERROR,...e)}};var IR=(n,e)=>e.some(t=>n instanceof t),_v,yv;function RR(){return _v||(_v=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function CR(){return yv||(yv=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var xv=new WeakMap,Rm=new WeakMap,vv=new WeakMap,Im=new WeakMap,Pm=new WeakMap;function PR(n){let e=new Promise((t,i)=>{let r=()=>{n.removeEventListener("success",s),n.removeEventListener("error",o)},s=()=>{t(Vi(n.result)),r()},o=()=>{i(n.error),r()};n.addEventListener("success",s),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&xv.set(t,n)}).catch(()=>{}),Pm.set(e,n),e}function NR(n){if(Rm.has(n))return;let e=new Promise((t,i)=>{let r=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",o),n.removeEventListener("abort",o)},s=()=>{t(),r()},o=()=>{i(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",s),n.addEventListener("error",o),n.addEventListener("abort",o)});Rm.set(n,e)}var Cm={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Rm.get(n);if(e==="objectStoreNames")return n.objectStoreNames||vv.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Vi(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function bv(n){Cm=n(Cm)}function DR(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let i=n.call(rd(this),e,...t);return vv.set(i,e.sort?e.sort():[e]),Vi(i)}:CR().includes(n)?function(...e){return n.apply(rd(this),e),Vi(xv.get(this))}:function(...e){return Vi(n.apply(rd(this),e))}}function LR(n){return typeof n=="function"?DR(n):(n instanceof IDBTransaction&&NR(n),IR(n,RR())?new Proxy(n,Cm):n)}function Vi(n){if(n instanceof IDBRequest)return PR(n);if(Im.has(n))return Im.get(n);let e=LR(n);return e!==n&&(Im.set(n,e),Pm.set(e,n)),e}var rd=n=>Pm.get(n);function Ev(n,e,{blocked:t,upgrade:i,blocking:r,terminated:s}={}){let o=indexedDB.open(n,e),a=Vi(o);return i&&o.addEventListener("upgradeneeded",c=>{i(Vi(o.result),c.oldVersion,c.newVersion,Vi(o.transaction),c)}),t&&o.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),a.then(c=>{s&&c.addEventListener("close",()=>s()),r&&c.addEventListener("versionchange",l=>r(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}var OR=["get","getKey","getAll","getAllKeys","count"],UR=["put","add","delete","clear"],Nm=new Map;function Sv(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Nm.get(e))return Nm.get(e);let t=e.replace(/FromIndex$/,""),i=e!==t,r=UR.includes(t);if(!(t in(i?IDBIndex:IDBObjectStore).prototype)||!(r||OR.includes(t)))return;let s=async function(o,...a){let c=this.transaction(o,r?"readwrite":"readonly"),l=c.store;return i&&(l=l.index(a.shift())),(await Promise.all([l[t](...a),r&&c.done]))[0]};return Nm.set(e,s),s}bv(n=>({...n,get:(e,t,i)=>Sv(e,t)||n.get(e,t,i),has:(e,t)=>!!Sv(e,t)||n.has(e,t)}));var Lm=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(FR(t)){let i=t.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(t=>t).join(" ")}};function FR(n){return n.getComponent()?.type==="VERSION"}var Om="@firebase/app",Mv="0.16.8";var zi=new Fr("@firebase/app"),kR="@firebase/app-compat",BR="@firebase/analytics-compat",VR="@firebase/analytics",zR="@firebase/app-check-compat",HR="@firebase/app-check",GR="@firebase/auth",WR="@firebase/auth-compat",qR="@firebase/crashlytics",XR="@firebase/database",$R="@firebase/data-connect",YR="@firebase/database-compat",jR="@firebase/functions",KR="@firebase/functions-compat",JR="@firebase/installations",ZR="@firebase/installations-compat",QR="@firebase/messaging",e2="@firebase/messaging-compat",t2="@firebase/performance",n2="@firebase/performance-compat",i2="@firebase/remote-config",r2="@firebase/remote-config-compat",s2="@firebase/storage",o2="@firebase/storage-compat",a2="@firebase/firestore",c2="@firebase/ai",l2="@firebase/firestore-compat",u2="firebase",h2="13.5.0";var Um="[DEFAULT]",d2={[Om]:"fire-core",[kR]:"fire-core-compat",[VR]:"fire-analytics",[BR]:"fire-analytics-compat",[HR]:"fire-app-check",[zR]:"fire-app-check-compat",[GR]:"fire-auth",[WR]:"fire-auth-compat",[qR]:"fire-cls",[XR]:"fire-rtdb",[$R]:"fire-data-connect",[YR]:"fire-rtdb-compat",[jR]:"fire-fn",[KR]:"fire-fn-compat",[JR]:"fire-iid",[ZR]:"fire-iid-compat",[QR]:"fire-fcm",[e2]:"fire-fcm-compat",[t2]:"fire-perf",[n2]:"fire-perf-compat",[i2]:"fire-rc",[r2]:"fire-rc-compat",[s2]:"fire-gcs",[o2]:"fire-gcs-compat",[a2]:"fire-fst",[l2]:"fire-fst-compat",[c2]:"fire-vertex","fire-js":"fire-js",[u2]:"fire-js-all"};var od=new Map,f2=new Map,Fm=new Map;function wv(n,e){try{n.container.addComponent(e)}catch(t){zi.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function kr(n){let e=n.name;if(Fm.has(e))return zi.debug(`There were multiple attempts to register component ${e}.`),!1;Fm.set(e,n);for(let t of od.values())wv(t,n);for(let t of f2.values())wv(t,n);return!0}function ad(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function li(n){return n==null?!1:n.settings!==void 0}var p2={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},cr=new or("app","Firebase",p2);var km=class{constructor(e,t,i){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new ci("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw cr.create("app-deleted",{appName:this._name})}};var Vo=h2;function Hm(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let i={name:Um,automaticDataCollectionEnabled:!0,...e},r=i.name;if(typeof r!="string"||!r)throw cr.create("bad-app-name",{appName:String(r)});if(t||(t=wm()),!t)throw cr.create("no-options");let s=od.get(r);if(s)if(ar(t,s.options)){if(ar(i,s.config))return s;throw cr.create("duplicate-app",{appName:r,mismatchedParam:"config",oldValue:JSON.stringify(s.config),newValue:JSON.stringify(i)})}else throw cr.create("duplicate-app",{appName:r,mismatchedParam:"options",oldValue:JSON.stringify(s.options),newValue:JSON.stringify(t)});let o=new id(r);for(let c of Fm.values())o.addComponent(c);let a=new km(t,i,o);return od.set(r,a),a}function Gm(n=Um){let e=od.get(n);if(!e&&n===Um&&wm())return Hm();if(!e)throw cr.create("no-app",{appName:n});return e}function wi(n,e,t){let i=d2[n]??n;t&&(i+=`-${t}`);let r=i.match(/\s|\//),s=e.match(/\s|\//);if(r||s){let o=[`Unable to register library "${i}" with version "${e}":`];r&&o.push(`library name "${i}" contains illegal characters (whitespace or "/")`),r&&s&&o.push("and"),s&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),zi.warn(o.join(" "));return}kr(new ci(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var m2="firebase-heartbeat-database",g2=1,Cc="firebase-heartbeat-store",Dm=null;function Rv(){return Dm||(Dm=Ev(m2,g2,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Cc)}catch(t){console.warn(t)}}}}).catch(n=>{throw cr.create("idb-open",{originalErrorMessage:n.message})})),Dm}async function _2(n){try{let t=(await Rv()).transaction(Cc),i=await t.objectStore(Cc).get(Cv(n));return await t.done,i}catch(e){if(e instanceof Xn)zi.warn(e.message);else{let t=cr.create("idb-get",{originalErrorMessage:e?.message});zi.warn(t.message)}}}async function Tv(n,e){try{let i=(await Rv()).transaction(Cc,"readwrite");await i.objectStore(Cc).put(e,Cv(n)),await i.done}catch(t){if(t instanceof Xn)zi.warn(t.message);else{let i=cr.create("idb-set",{originalErrorMessage:t?.message});zi.warn(i.message)}}}function Cv(n){return`${n.name}!${n.options.appId}`}var y2=1024,x2=30,Bm=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Vm(t),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Av();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(r=>r.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:t}),this._heartbeatsCache.heartbeats.length>x2){let r=b2(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(r,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){zi.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=Av(),{heartbeatsToSend:t,unsentEntries:i}=v2(this._heartbeatsCache.heartbeats),r=Rc(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(e){return zi.warn(e),""}}};function Av(){return new Date().toISOString().substring(0,10)}function v2(n,e=y2){let t=[],i=n.slice();for(let r of n){let s=t.find(o=>o.agent===r.agent);if(s){if(s.dates.push(r.date),Iv(t)>e){s.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),Iv(t)>e){t.pop();break}i=i.slice(1)}return{heartbeatsToSend:t,unsentEntries:i}}var Vm=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return dv()?fv().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await _2(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let i=await this.read();return Tv(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let i=await this.read();return Tv(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function Iv(n){return Rc(JSON.stringify({version:2,heartbeats:n})).length}function b2(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let i=1;i<n.length;i++)n[i].date<t&&(t=n[i].date,e=i);return e}function S2(n){kr(new ci("platform-logger",e=>new Lm(e),"PRIVATE")),kr(new ci("heartbeat",e=>new Bm(e),"PRIVATE")),wi(Om,Mv,n),wi(Om,Mv,"esm2020"),wi("fire-js","")}var zm="firebase-js-sdk-policy",E2=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],sd,Pv=!1;function Nv(n){if(!E2.some(t=>n.startsWith(t)&&(n.length===t.length||n.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${n}`);return n}function M2(){if(sd===void 0){sd=null;let n=typeof window<"u"?window.trustedTypes:void 0;if(n?.createPolicy)try{sd=n.createPolicy(zm,{createScriptURL:Nv})}catch{Pv=!0}}return sd}function Dv(n,e){Nv(e);let t=M2();if(t){n.src=t.createScriptURL(e);return}try{n.src=e}catch(i){throw Pv&&zi.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${zm}" Trusted Types policy. To fix this, add "${zm}" to the trusted-types directive of the page's Content-Security-Policy.`),i}}S2("");var w2="firebase",T2="13.5.1";wi(w2,T2,"app");function Kv(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Jv=Kv,Zv=new or("auth","Firebase",Kv());var hd=new Fr("@firebase/auth");function Dc(n,...e){hd.logLevel<=bt.WARN&&hd.warn(`Auth (${Vo}): ${n}`,...e)}function ld(n,...e){hd.logLevel<=bt.ERROR&&hd.error(`Auth (${Vo}): ${n}`,...e)}function Vr(n,...e){throw p0(n,...e)}function ys(n,...e){return p0(n,...e)}function dd(n,e,t){let i={...Jv(),[e]:t};return new or("auth","Firebase",i).create(e,{appName:n.name})}function xs(n){return dd(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function p0(n,...e){if(typeof n!="string"){let t=e[0],i=[...e.slice(1)];return i[0]&&(i[0].appName=n.name),n._errorFactory.create(t,...i)}return Zv.create(n,...e)}function Ge(n,e,...t){if(!n)throw p0(e,...t)}function Hi(n){let e="INTERNAL ASSERTION FAILED: "+n;throw ld(e),new Error(e)}function Bc(n,e){n||Hi(e)}function A2(){return Lv()==="http:"||Lv()==="https:"}function Lv(){return typeof self<"u"&&self.location?.protocol||null}function I2(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(A2()||lv()||"connection"in navigator)?navigator.onLine:!0}function R2(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var vs=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Bc(t>e,"Short delay should be less than long delay!"),this.isMobile=av()||uv()}get(){return I2()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function C2(n,e){Bc(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var fd=class{static initialize(e,t,i){this.fetchImpl=e,t&&(this.headersImpl=t),i&&(this.responseImpl=i)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Hi("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Hi("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Hi("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var P2={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var N2=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],D2=new vs(3e4,6e4),Qv=new WeakMap;function L2(n){return n instanceof Xn?Qv.get(n):void 0}function on(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function kn(n,e,t,i,r={}){return eb(n,r,async()=>{let s={},o={};i&&(e==="GET"?o=i:s={body:JSON.stringify(i)});let a=nd({...o,key:n.config.apiKey}).slice(1),c=await n._getAdditionalHeaders();c["Content-Type"]="application/json",n.languageCode&&(c["X-Firebase-Locale"]=n.languageCode);let l={method:e,headers:c,...s};return cv()||(l.referrerPolicy="strict-origin-when-cross-origin"),n.emulatorConfig&&Bo(n.emulatorConfig.host)&&(l.credentials="include"),fd.fetch()(await tb(n,n.config.apiHost,t,a),l)})}async function eb(n,e,t){n._canInitEmulator=!1;let i={...P2,...e};try{let r=new Km(n),s=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();let o=await s.json();if("needConfirmation"in o)throw Nc(n,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{let a=s.ok?o.errorMessage:o.error.message,[c,l]=a.split(" : "),u;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")u=Nc(n,"credential-already-in-use",o);else if(c==="EMAIL_EXISTS")u=Nc(n,"email-already-in-use",o);else if(c==="USER_DISABLED")u=Nc(n,"user-disabled",o);else{let h=i[c]||c.toLowerCase().replace(/[_\s]+/g,"-");u=l?dd(n,h,l):ys(n,h)}throw s.ok||Qv.set(u,s.status),u}}catch(r){if(r instanceof Xn)throw r;Vr(n,"network-request-failed",{message:String(r)})}}async function zr(n,e,t,i,r={}){let s=await kn(n,e,t,i,r);return"mfaPendingCredential"in s&&Vr(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function tb(n,e,t,i){let r=`${e}${t}?${i}`,s=n,o=s.config.emulator?C2(n.config,r):`${n.config.apiScheme}://${r}`;return N2.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(o).toString():o}function O2(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Km=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,i)=>{this.timer=setTimeout(()=>i(ys(this.auth,"network-request-failed")),D2.get())})}};function Nc(n,e,t){let i={appName:n.name};t.email&&(i.email=t.email),t.phoneNumber&&(i.phoneNumber=t.phoneNumber);let r=ys(n,e,i);return r.customData._tokenResponse=t,r}function Ov(n){return n!==void 0&&n.enterprise!==void 0}var pd=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return O2(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function nb(n,e){return kn(n,"GET","/v2/recaptchaConfig",on(n,e))}async function U2(n,e){return kn(n,"POST","/v1/accounts:delete",e)}async function md(n,e){return kn(n,"POST","/v1/accounts:lookup",e)}function Lc(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function ib(n,e=!1){let t=Yn(n),i=await t.getIdToken(e),r=m0(i);Ge(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");let s=typeof r.firebase=="object"?r.firebase:void 0,o=s?.sign_in_provider;return{claims:r,token:i,authTime:Lc(Wm(r.auth_time)),issuedAtTime:Lc(Wm(r.iat)),expirationTime:Lc(Wm(r.exp)),signInProvider:o||null,signInSecondFactor:s?.sign_in_second_factor||null}}function Wm(n){return Number(n)*1e3}function m0(n){let[e,t,i]=n.split(".");if(e===void 0||t===void 0||i===void 0)return ld("JWT malformed, contained fewer than 3 sections"),null;try{let r=td(t);return r?JSON.parse(r):(ld("Failed to decode base64 JWT payload"),null)}catch(r){return ld("Caught error parsing JWT payload as JSON",r?.toString()),null}}function Uv(n){let e=m0(n);return Ge(e,"internal-error"),Ge(typeof e.exp<"u","internal-error"),Ge(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Vc(n,e,t=!1){if(t)return e;try{return await e}catch(i){throw g0(i)&&n.auth.currentUser===n&&await n.auth.signOut(),i}}function g0(n){return n instanceof Xn?n.code==="auth/user-disabled"||n.code==="auth/user-token-expired":!1}var Jm=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let i=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let i=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},i)}isRetryableError(e){if(g0(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let i=L2(e);return i!==void 0&&(i===429||i>=500&&i<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};var zc=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Lc(this.lastLoginAt),this.creationTime=Lc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function gd(n){let e=n.auth,t=await n.getIdToken(),i=await Vc(n,md(e,{idToken:t}));Ge(i?.users.length,e,"internal-error");let r=i.users[0];n._notifyReloadListener(r);let s=r.providerUserInfo?.length?sb(r.providerUserInfo):[],o=F2(n.providerData,s),a=n.isAnonymous,c=!(n.email&&r.passwordHash)&&!o?.length,l=a?c:!1,u={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:o,metadata:new zc(r.createdAt,r.lastLoginAt),isAnonymous:l};Object.assign(n,u)}async function rb(n){let e=Yn(n);await gd(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function F2(n,e){return[...n.filter(i=>!e.some(r=>r.providerId===i.providerId)),...e]}function sb(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}async function k2(n,e){let t=await eb(n,{},async()=>{let i=nd({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:s}=n.config,o=await tb(n,r,"/v1/token",`key=${s}`),a=await n._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:a,body:i};return n.emulatorConfig&&Bo(n.emulatorConfig.host)&&(c.credentials="include"),fd.fetch()(o,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function B2(n,e){return kn(n,"POST","/v2/accounts:revokeToken",on(n,e))}var Oc=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){Ge(e.idToken,"internal-error"),Ge(typeof e.idToken<"u","internal-error"),Ge(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Uv(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){Ge(e.length!==0,"internal-error");let t=Uv(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(Ge(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:i,refreshToken:r,expiresIn:s}=await k2(e,t);this.updateTokensAndExpiration(i,r,Number(s))}updateTokensAndExpiration(e,t,i){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+i*1e3}static fromJSON(e,t){let{refreshToken:i,accessToken:r,expirationTime:s}=t,o=new n;return i&&(Ge(typeof i=="string","internal-error",{appName:e}),o.refreshToken=i),r&&(Ge(typeof r=="string","internal-error",{appName:e}),o.accessToken=r),s&&(Ge(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return Hi("not implemented")}};function Br(n,e){Ge(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var lr=class n{constructor({uid:e,auth:t,stsTokenManager:i,...r}){this.providerId="firebase",this.proactiveRefresh=new Jm(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new zc(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){let t=await Vc(this,this.stsTokenManager.getToken(this.auth,e));if(Ge(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(i){Dc(`Failed to persist refreshed token: ${i}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return ib(this,e)}reload(){return rb(this)}_assign(e){this!==e&&(Ge(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){Ge(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let i=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),i=!0),t&&await gd(this),await this.auth._persistUserIfCurrent(this),i&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(li(this.auth.app))return Promise.reject(xs(this.auth));let e=await this.getIdToken();return await Vc(this,U2(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let i=t.displayName??void 0,r=t.email??void 0,s=t.phoneNumber??void 0,o=t.photoURL??void 0,a=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,u=t.lastLoginAt??void 0,{uid:h,emailVerified:d,isAnonymous:m,providerData:g,stsTokenManager:x}=t;Ge(h&&x,e,"internal-error");let _=Oc.fromJSON(this.name,x);Ge(typeof h=="string",e,"internal-error"),Br(i,e.name),Br(r,e.name),Ge(typeof d=="boolean",e,"internal-error"),Ge(typeof m=="boolean",e,"internal-error"),Br(s,e.name),Br(o,e.name),Br(a,e.name),Br(c,e.name),Br(l,e.name),Br(u,e.name);let f=new n({uid:h,auth:e,email:r,emailVerified:d,displayName:i,isAnonymous:m,photoURL:o,phoneNumber:s,tenantId:a,stsTokenManager:_,createdAt:l,lastLoginAt:u});return g&&Array.isArray(g)&&(f.providerData=g.map(E=>({...E}))),c&&(f._redirectEventId=c),f}static async _fromIdTokenResponse(e,t,i=!1){let r=new Oc;r.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:i});return await gd(s),s}static async _fromGetAccountInfoResponse(e,t,i){let r=t.users[0];Ge(r.localId!==void 0,"internal-error");let s=r.providerUserInfo!==void 0?sb(r.providerUserInfo):[],o=!(r.email&&r.passwordHash)&&!s?.length,a=new Oc;a.updateFromIdToken(i);let c=new n({uid:r.localId,auth:e,stsTokenManager:a,isAnonymous:o}),l={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:s,metadata:new zc(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!s?.length};return Object.assign(c,l),c}};var Fv=new Map;function _s(n){Bc(n instanceof Function,"Expected a class definition");let e=Fv.get(n);return e?(Bc(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Fv.set(n,e),e)}var _d=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};_d.type="NONE";var Zm=_d;function qm(n,e,t){return`firebase:${n}:${e}:${t}`}var Uc=class n{constructor(e,t,i,r=null){this.persistence=e,this.auth=t,this.userKey=i;let{config:s,name:o}=this.auth;this.fullUserKey=qm(this.userKey,s.apiKey,o),this.fullPersistenceKey=qm("persistence",s.apiKey,o),this.initialUser=r,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),r=>typeof r=="object"&&r!==null&&r.uid===e.uid);if(t.persisted)return{persisted:!0};let i=t.existingValue??null;if(!i||typeof i!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:lr._fromJSON(this.auth,i)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await md(this.auth,{idToken:e}).catch(()=>{});return t?lr._fromGetAccountInfoResponse(this.auth,t,e):null}return lr._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,i="authUser"){if(!t.length)return new n(_s(Zm),e,i);let r=qm(i,e.config.apiKey,e.name),s=null,o=null,a=new Set;for(let g of t){let x=null;try{x=await g._get(r)}catch{a.add(g);continue}if(x)try{let _;if(typeof x=="string"){let f=await md(e,{idToken:x}).catch(()=>{});if(!f)break;_=await lr._fromGetAccountInfoResponse(e,f,x)}else _=lr._fromJSON(e,x);s=_,o=g;break}catch{}}let c=new Set,l=(await Promise.all(t.map(async g=>{try{if(g._probeAvailability){let{available:x,timedOut:_}=await g._probeAvailability();if(x)return g;_&&(a.add(g),c.add(g));return}if(await g._isAvailable())return g}catch{return}}))).filter(g=>g),u=l[0]||_s(Zm),h=null;o&&s&&(o!==u&&(h=s),u=o);let d=c.has(u)?s:null,m=l.filter(g=>g._shouldAllowMigration);return!u._shouldAllowMigration||!m.length&&!c.has(u)?new n(u,e,i,d):(c.has(u)||(u=m[0],h&&await u._set(r,h.toJSON())),await Promise.all(t.map(async g=>{if(g!==u&&!a.has(g))try{await g._remove(r)}catch{}})),new n(u,e,i,d))}};function kv(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(ob(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(V2(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(cb(e))return"Blackberry";if(lb(e))return"Webos";if(z2(e))return"Safari";if((e.includes("chrome/")||H2(e))&&!e.includes("edge/"))return"Chrome";if(ab(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,i=n.match(t);if(i?.length===2)return i[1]}return"Other"}function V2(n=$n()){return/firefox\//i.test(n)}function z2(n=$n()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function H2(n=$n()){return/crios\//i.test(n)}function ob(n=$n()){return/iemobile/i.test(n)}function ab(n=$n()){return/android/i.test(n)}function cb(n=$n()){return/blackberry/i.test(n)}function lb(n=$n()){return/webos/i.test(n)}function G2(n=$n()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function W2(){return hv()&&document.documentMode===10}function q2(n=$n()){return G2(n)||ab(n)||lb(n)||cb(n)||/windows phone/i.test(n)||ob(n)}function ub(n,e=[]){let t;switch(n){case"Browser":t=kv($n());break;case"Worker":t=`${kv($n())}-${n}`;break;default:t=n}let i=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Vo}/${i}`}var Qm=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let i=s=>new Promise((o,a)=>{try{let c=e(s);o(c)}catch(c){a(c)}});i.onAbort=t,this.queue.push(i);let r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let i of this.queue)await i(e),i.onAbort&&t.push(i.onAbort)}catch(i){t.reverse();for(let r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:i?.message})}}};async function X2(n,e={}){return kn(n,"GET","/v2/passwordPolicy",on(n,e))}var $2=6,e0=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??$2,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let i=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;i&&(t.meetsMinPasswordLength=e.length>=i),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let i;for(let r=0;r<e.length;r++)i=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,i>="a"&&i<="z",i>="A"&&i<="Z",i>="0"&&i<="9",this.allowedNonAlphanumericCharacters.includes(i))}updatePasswordCharacterOptionsStatuses(e,t,i,r,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=i)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var t0=class{constructor(e,t,i,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=i,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new yd(this),this.idTokenSubscription=new yd(this),this.beforeStateQueue=new Qm(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Zv,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=_s(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Uc.create(this,e)}catch(i){Dc(`Failed to initialize persistence: ${i}`),this.persistenceManager=await Uc.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(i){Dc(`Failed to initialize current user: ${i}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let i=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){i!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&Ge(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await md(this,{idToken:e}),i=await lr._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(i)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(li(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),i=t?JSON.stringify(t.toJSON()):null,r=t,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=this.redirectUser?._redirectEventId,a=r?._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===a)&&c?.user&&(r=c.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r,r===t?i:null):this.directlySetCurrentUser(null)}return Ge(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r,!1,r===t):this.reloadAndSetCurrentUserOrClear(r,r===t?i:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await gd(e)}catch(s){if(g0(s))return this.directlySetCurrentUser(null)}let i=t!==null,r=i&&JSON.stringify(e.toJSON())===t;return!i||r?this.directlySetCurrentUser(e,!1,r):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=R2()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(li(this.app))return Promise.reject(xs(this));let t=e?Yn(e):null;return t&&Ge(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&Ge(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return li(this.app)?Promise.reject(xs(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return li(this.app)?Promise.reject(xs(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(_s(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await X2(this),t=new e0(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new or("auth","Firebase",e())}onAuthStateChanged(e,t,i){return this.registerStateListener(this.authStateSubscription,e,t,i)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,i){return this.registerStateListener(this.idTokenSubscription,e,t,i)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let i=this.onAuthStateChanged(()=>{i(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),i={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(i.tenantId=this.tenantId),await B2(this,i)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let i=await this.getOrInitRedirectPersistenceManager(t);return e===null?i.removeCurrentUser():i.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&_s(e)||this._popupRedirectResolver;Ge(t,this,"argument-error"),this.redirectPersistenceManager=await Uc.create(this,[_s(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(i){let r=i?.message||String(i),s=dd(this,"internal-error",`An internal AuthError has occurred: ${r}`);throw s.customData={originalError:i},s}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let i=t.storedUser??null;i&&Ge(this.tenantId===i.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(i,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,i,r){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),o=!1,a=this._isInitialized?Promise.resolve():this._initializationPromise;if(Ge(a,this,"internal-error"),a.then(()=>{o||s(this.currentUser)}).catch(c=>{if(!o)if(typeof t!="function"&&t.error)t.error(c);else if(i)i(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,i,r);return()=>{o=!0,c()}}else{let c=e.addObserver(t);return()=>{o=!0,c()}}}async directlySetCurrentUser(e,t=!1,i=!1){let r=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||i)&&r(),this.persistenceManager&&!i)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(s){let o=s?.message||String(s),a=dd(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw a.customData={originalError:s},a}if(t&&!i){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}r()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return Ge(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=ub(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let i=await this._getAppCheckToken();return i&&(e["X-Firebase-AppCheck"]=i),e}async _getAppCheckToken(){if(li(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Dc(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Jc(n){return Yn(n)}var yd=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=pv(t=>this.observer=t)}get next(){return Ge(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var _0={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Y2(n){_0=n}function j2(n){return _0.loadJS(n)}function K2(){return _0.recaptchaEnterpriseScript}function J2(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var n0=class{constructor(){this.enterprise=new i0}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},i0=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var Z2="recaptcha-enterprise",Fc="NO_RECAPTCHA",Bv="onFirebaseAuthREInstanceReady",Hc=class n{constructor(e){this.type=Z2,this.auth=Jc(e)}async verify(e="verify",t=!1){async function i(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,a)=>{nb(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{let l=new pd(c);return s.tenantId==null?s._agentRecaptchaConfig=l:s._tenantRecaptchaConfigs[s.tenantId]=l,o(l.siteKey)}}).catch(c=>{a(c)})})}function r(s,o,a){let c=window.grecaptcha;Ov(c)?c.enterprise.ready(()=>{c.enterprise.execute(s,{action:e}).then(l=>{o(l)}).catch(()=>{o(Fc)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new n0().execute("siteKey",{action:"verify"}):new Promise((s,o)=>{i(this.auth).then(async a=>{if(!t&&Ov(window.grecaptcha)&&n.scriptInjectionDeferred)await n.scriptInjectionDeferred.promise,r(a,s,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=K2();c.length!==0&&(c+=a+`&onload=${Bv}`),n.scriptInjectionDeferred=new Uo,window[Bv]=()=>{n.scriptInjectionDeferred?.resolve()},j2(c).then(()=>n.scriptInjectionDeferred?.promise).then(()=>{r(a,s,o)}).catch(l=>{o(l)})}}).catch(a=>{o(a)})})}};Hc.scriptInjectionDeferred=null;async function Pc(n,e,t,i=!1,r=!1){let s=new Hc(n),o;if(r)o=Fc;else try{o=await s.verify(t)}catch{o=await s.verify(t,!0)}let a={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){let c=a.phoneEnrollmentInfo.phoneNumber,l=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){let c=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return i?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function kc(n,e,t,i,r){if(r==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await Pc(n,e,t,t==="getOobCode");return i(n,s)}else return i(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let o=await Pc(n,e,t,t==="getOobCode");return i(n,o)}else return Promise.reject(s)});else if(r==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let s=await Pc(n,e,t);return i(n,s).catch(async o=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(o.code==="auth/missing-recaptcha-token"||o.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let a=await Pc(n,e,t,!1,!0);return i(n,a)}return Promise.reject(o)})}else{let s=await Pc(n,e,t,!1,!0);return i(n,s)}else return Promise.reject(r+" provider is not supported.")}async function Q2(n){let e=Jc(n),t=await nb(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),i=new pd(t);e.tenantId==null?e._agentRecaptchaConfig=i:e._tenantRecaptchaConfigs[e.tenantId]=i,i.isAnyProviderEnabled()&&new Hc(e).verify().catch(()=>{})}function y0(n,e){let t=ad(n,"auth");if(t.isInitialized()){let r=t.getImmediate(),s=t.getOptions();if(ar(s,e??{}))return r;Vr(r,"already-initialized")}return t.initialize({options:e})}function eC(n,e){let t=e?.persistence||[],i=(Array.isArray(t)?t:[t]).map(_s);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(i,e?.popupRedirectResolver)}var bs=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Hi("not implemented")}_getIdTokenResponse(e){return Hi("not implemented")}_linkToIdToken(e,t){return Hi("not implemented")}_getReauthenticationResolver(e){return Hi("not implemented")}};async function tC(n,e){return kn(n,"POST","/v1/accounts:signUp",e)}async function nC(n,e){return zr(n,"POST","/v1/accounts:signInWithPassword",on(n,e))}async function iC(n,e){return zr(n,"POST","/v1/accounts:signInWithEmailLink",on(n,e))}async function rC(n,e){return zr(n,"POST","/v1/accounts:signInWithEmailLink",on(n,e))}var Gc=class n extends bs{constructor(e,t,i,r=null){super("password",i),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,i=null){return new n(e,t,"emailLink",i)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return kc(e,t,"signInWithPassword",nC,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return iC(e,{email:this._email,oobCode:this._password});default:Vr(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let i={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return kc(e,i,"signUpPassword",tC,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return rC(e,{idToken:t,email:this._email,oobCode:this._password});default:Vr(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function zo(n,e){return zr(n,"POST","/v1/accounts:signInWithIdp",on(n,e))}var sC="http://localhost",Ss=class n extends bs{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Vr("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:i,signInMethod:r,...s}=t;if(!i||!r)return null;let o=new n(i,r);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return zo(e,t)}_linkToIdToken(e,t){let i=this.buildRequest();return i.idToken=t,zo(e,i)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,zo(e,t)}buildRequest(){let e={requestUri:sC,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=nd(t)}return e}};async function Vv(n,e){return kn(n,"POST","/v1/accounts:sendVerificationCode",on(n,e))}async function oC(n,e){return zr(n,"POST","/v1/accounts:signInWithPhoneNumber",on(n,e))}async function aC(n,e){let t=await zr(n,"POST","/v1/accounts:signInWithPhoneNumber",on(n,e));if(t.temporaryProof)throw Nc(n,"account-exists-with-different-credential",t);return t}var cC={USER_NOT_FOUND:"user-not-found"};async function lC(n,e){let t={...e,operation:"REAUTH"};return zr(n,"POST","/v1/accounts:signInWithPhoneNumber",on(n,t),cC)}var Wc=class n extends bs{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return oC(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return aC(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return lC(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:i,verificationCode:r}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:i,code:r}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:i,phoneNumber:r,temporaryProof:s}=e;return!i&&!t&&!r&&!s?null:new n({verificationId:t,verificationCode:i,phoneNumber:r,temporaryProof:s})}};function uC(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function hC(n){let e=Fo(ko(n)).link,t=e?Fo(ko(e)).deep_link_id:null,i=Fo(ko(n)).deep_link_id;return(i?Fo(ko(i)).link:null)||i||t||e||n}var xd=class n{constructor(e){let t=Fo(ko(e)),i=t.apiKey??null,r=t.oobCode??null,s=uC(t.mode??null);Ge(i&&r&&s,"argument-error"),this.apiKey=i,this.operation=s,this.code=r,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=hC(e);try{return new n(t)}catch{return null}}};var Go=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Gc._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let i=xd.parseLink(t);return Ge(i,"argument-error"),Gc._fromEmailAndCode(e,i.code,i.tenantId)}};Go.PROVIDER_ID="password";Go.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Go.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var r0=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var Wo=class extends r0{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var qc=class n extends Wo{constructor(){super("facebook.com")}static credential(e){return Ss._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};qc.FACEBOOK_SIGN_IN_METHOD="facebook.com";qc.PROVIDER_ID="facebook.com";var Xc=class n extends Wo{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Ss._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:i}=e;if(!t&&!i)return null;try{return n.credential(t,i)}catch{return null}}};Xc.GOOGLE_SIGN_IN_METHOD="google.com";Xc.PROVIDER_ID="google.com";var $c=class n extends Wo{constructor(){super("github.com")}static credential(e){return Ss._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};$c.GITHUB_SIGN_IN_METHOD="github.com";$c.PROVIDER_ID="github.com";var Yc=class n extends Wo{constructor(){super("twitter.com")}static credential(e,t){return Ss._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:i}=e;if(!t||!i)return null;try{return n.credential(t,i)}catch{return null}}};Yc.TWITTER_SIGN_IN_METHOD="twitter.com";Yc.PROVIDER_ID="twitter.com";async function dC(n,e){return zr(n,"POST","/v1/accounts:signUp",on(n,e))}var Es=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,i,r=!1){let s=await lr._fromIdTokenResponse(e,i,r),o=zv(i);return new n({user:s,providerId:o,_tokenResponse:i,operationType:t})}static async _forOperation(e,t,i){await e._updateTokensIfNecessary(i,!0);let r=zv(i);return new n({user:e,providerId:r,_tokenResponse:i,operationType:t})}};function zv(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}async function x0(n){if(li(n.app))return Promise.reject(xs(n));let e=Jc(n);if(await e._initializationPromise,e.currentUser?.isAnonymous)return new Es({user:e.currentUser,providerId:null,operationType:"signIn"});let t=await dC(e,{returnSecureToken:!0}),i=await Es._fromIdTokenResponse(e,"signIn",t,!0);return await e._updateCurrentUser(i.user),i}var s0=class n extends Xn{constructor(e,t,i,r){super(t.code,t.message),this.operationType=i,this.user=r,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:i}}static _fromErrorAndOperation(e,t,i,r){return new n(e,t,i,r)}};function hb(n,e,t,i){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?s0._fromErrorAndOperation(n,s,e,i):s})}async function fC(n,e,t=!1){let i=await Vc(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Es._forOperation(n,"link",i)}async function pC(n,e,t=!1){let{auth:i}=n;if(li(i.app))return Promise.reject(xs(i));let r="reauthenticate";try{let s=await Vc(n,hb(i,r,e,n),t);Ge(s.idToken,i,"internal-error");let o=m0(s.idToken);Ge(o,i,"internal-error");let{sub:a}=o;return Ge(n.uid===a,i,"user-mismatch"),Es._forOperation(n,r,s)}catch(s){throw s?.code==="auth/user-not-found"&&Vr(i,"user-mismatch"),s}}async function mC(n,e,t=!1){if(li(n.app))return Promise.reject(xs(n));let i="signIn",r=await hb(n,i,e),s=await Es._fromIdTokenResponse(n,i,r);return t||await n._updateCurrentUser(s.user),s}function Hv(n,e){return kn(n,"POST","/v2/accounts/mfaEnrollment:start",on(n,e))}function gC(n,e){return kn(n,"POST","/v2/accounts/mfaEnrollment:finalize",on(n,e))}function _C(n,e){return kn(n,"POST","/v2/accounts/mfaEnrollment:start",on(n,e))}function yC(n,e){return kn(n,"POST","/v2/accounts/mfaEnrollment:finalize",on(n,e))}var vd="__sak";var bd=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(vd,"1"),this.storage.removeItem(vd),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var xC=1e3,vC=10,Sd=class extends bd{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=q2(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let i=this.storage.getItem(t),r=this.localCache[t];i!==r&&e(t,r,i)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}let i=e.key;t?this.detachListener():this.stopPolling();let r=()=>{let o=this.storage.getItem(i);!t&&this.localCache[i]===o||this.notifyListeners(i,o)},s=this.storage.getItem(i);W2()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,vC):r()}notifyListeners(e,t){this.localCache[e]=t;let i=this.listeners[e];if(i)for(let r of Array.from(i))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,i)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:i}),!0)})},xC)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Sd.type="LOCAL";var v0=Sd;var bC=1e3;function Xm(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function $m(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var o0=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=$m(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:Xm(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let i=$m(e);document.cookie=`${i}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let i=$m(e);if(window.cookieStore){let a=(l=>{let u=l.changed.find(d=>d.name===i);u&&t(u.value),l.deleted.find(d=>d.name===i)&&t(null)}),c=()=>window.cookieStore.removeEventListener("change",a);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",a)}let r=Xm(i),s=setInterval(()=>{let a=Xm(i);a!==r&&(t(a),r=a)},bC),o=()=>clearInterval(s);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let i=this.listenerUnsubscribes.get(t);i&&(i(),this.listenerUnsubscribes.delete(t))}};o0.type="COOKIE";var a0=class extends bd{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};a0.type="SESSION";function SC(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Ed=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;let i=new n(e);return this.receivers.push(i),i}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:i,eventType:r,data:s}=t.data,o=this.handlersMap[r];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:i,eventType:r});let a=Array.from(o).map(async l=>l(t.origin,s)),c=await SC(a);t.ports[0].postMessage({status:"done",eventId:i,eventType:r,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Ed.receivers=[];function db(n="",e=10){let t="";for(let i=0;i<e;i++)t+=Math.floor(Math.random()*10);return n+t}var c0=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,i=50){let r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let s,o;return new Promise((a,c)=>{let l=db("",20);r.port1.start();let u=setTimeout(()=>{c(new Error("unsupported_event"))},i);o={messageChannel:r,onMessage(h){let d=h;if(d.data.eventId===l)switch(d.data.status){case"ack":clearTimeout(u),s=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),a(d.data.response);break;default:clearTimeout(u),clearTimeout(s),c(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[r.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};function Gv(){return window}function fb(){return typeof Gv().WorkerGlobalScope<"u"&&typeof Gv().importScripts=="function"}async function EC(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function MC(){return navigator?.serviceWorker?.controller||null}function wC(){return fb()?self:null}var pb="firebaseLocalStorageDb",TC=1,qo="firebaseLocalStorage",Md="fbase_key",Wv="firebase:auth:idb",AC=800,IC=3,qv=800,Zc=2500,Ho="DB_TIMEOUT",Ms=class{constructor(e){this.request=e}toPromise(e=Zc){return new Promise((t,i)=>{let r=!1,s=setTimeout(()=>{if(!r){r=!0;try{this.request.transaction?.abort()}catch{}i(new Error(Ho))}},e);this.request.addEventListener("success",()=>{r||(r=!0,clearTimeout(s),t(this.request.result))}),this.request.addEventListener("error",()=>{r||(r=!0,clearTimeout(s),i(this.request.error))})})}};function Cd(n,e){return n.transaction([qo],e?"readwrite":"readonly").objectStore(qo)}function RC(){let n=indexedDB.deleteDatabase(pb);return new Ms(n).toPromise()}function mb(){let n=indexedDB.open(pb,TC);return new Promise((e,t)=>{let i=!1,r=setTimeout(()=>{i||(i=!0,t(new Error(Ho)))},Zc);n.addEventListener("error",()=>{i||(i=!0,clearTimeout(r),t(n.error))}),n.addEventListener("upgradeneeded",()=>{let s=n.result;try{s.createObjectStore(qo,{keyPath:Md})}catch(o){i||(i=!0,clearTimeout(r),t(o))}}),n.addEventListener("success",async()=>{let s=n.result;if(i){s.close();return}if(clearTimeout(r),s.objectStoreNames.contains(qo))i=!0,e(s);else{s.close();try{await RC();let o=await mb();i=!0,e(o)}catch(o){i||(i=!0,t(o))}}})})}async function CC(n,e,t,i=Zc){let r=Cd(n,!0).put({[Md]:e,value:t});return new Ms(r).toPromise(i)}async function PC(n,e){let t=Cd(n,!1).get(e),i=await new Ms(t).toPromise();return i===void 0?null:i.value}function NC(n,e,t=Zc){let i=Cd(n,!0).delete(e);return new Ms(i).toPromise(t)}function DC(n){return n.error?n.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function Xv(n,e){if(n===void 0)return!0;try{return JSON.stringify(n.value)!==JSON.stringify(e)}catch{return!0}}function Ym(n,e,t,i=Zc){let r=n.transaction([qo],"readwrite"),s=r.objectStore(qo);return new Promise((o,a)=>{let c=!1,l=!1,u={changed:!0,skipped:!1,existingValue:null},h=setTimeout(()=>{if(!c){c=!0;try{r.abort()}catch{}a(new Error(Ho))}},i),d=g=>{c||(c=!0,clearTimeout(h),o(g))},m=g=>{c||(c=!0,clearTimeout(h),a(g))};try{r.addEventListener("complete",()=>{l&&d(u)}),r.addEventListener("error",()=>m(r.error??new Error("IndexedDB transaction error"))),r.addEventListener("abort",()=>m(DC(r)));let g=s.get(e);g.addEventListener("error",()=>m(g.error)),g.addEventListener("success",()=>{if(!c)try{let x=g.result,_=x?.value??null,{request:f,changed:E}=t(s,x);if(!f){u={changed:!1,skipped:!0,existingValue:_},l=!0;return}u={changed:E,skipped:!1,existingValue:_},f.addEventListener("error",()=>m(f.error)),f.addEventListener("success",()=>{l=!0})}catch(x){try{r.abort()}catch{}m(x)}})}catch(g){m(g)}})}var l0=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=mb();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let i=0;for(;;){if(!t())return;let r,s=null;try{let o=this._openDb();return s=this.dbPromise,r=await o,t()?await e(r):void 0}catch(o){if(r)r.close(),s&&this.dbPromise===s&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===s){let c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(o instanceof Error&&o.message===Ho||!t()||i++>IC)throw o}}}async initializeServiceWorkerMessaging(){return fb()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ed._getInstance(wC()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await EC(),!this.activeServiceWorker)return;this.sender=new c0(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||MC()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await CC(e,vd,"1",qv),await NC(e,vd,qv)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Ho}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let r=await this._withRetries(s=>Ym(s,e,(o,a)=>({changed:Xv(a,t),request:o.put({[Md]:e,value:t})})));return this.localCache[e]=t,r})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,i){let r=await this._withPendingWrite(async()=>{let s=await this._withRetries(o=>Ym(o,e,(a,c)=>{let l=c?.value??null;return i(l)?{changed:Xv(c,t),request:a.put({[Md]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=s.skipped?s.existingValue:t,s});return r.skipped?{persisted:!1,existingValue:r.existingValue}:(r.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(i=>PC(i,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Ho&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let i=await this._withRetries(r=>Ym(r,e,(s,o)=>({changed:o!==void 0,request:s.delete(e)})));return delete this.localCache[e],i})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(s=>{let o=Cd(s,!1).getAll();return new Ms(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let i=[],r=new Set;if(t.length!==0)for(let{fbase_key:s,value:o}of t)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(o)&&(this.notifyListeners(s,o),i.push(s));for(let s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),i.push(s));return i}catch(t){return!this.isClosing&&e===this.pollGeneration&&Dc(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let i=this.listeners[e];if(i)for(let r of Array.from(i))r(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(Wv);return e.onmessage=t=>{let i=t.data?.key;typeof i=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,i)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(Wv);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},AC)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};l0.type="LOCAL";function $v(n,e){return kn(n,"POST","/v2/accounts/mfaSignIn:start",on(n,e))}function LC(n,e){return kn(n,"POST","/v2/accounts/mfaSignIn:finalize",on(n,e))}function OC(n,e){return kn(n,"POST","/v2/accounts/mfaSignIn:finalize",on(n,e))}var lO=J2("rcb"),uO=new vs(3e4,6e4);var ud="recaptcha";async function UC(n,e,t){if(!n._getRecaptchaConfig())try{await Q2(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let r=i.session;if("phoneNumber"in i){Ge(r.type==="enroll",n,"internal-error");let s={idToken:r.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await kc(n,s,"mfaSmsEnrollment",async(l,u)=>{if(u.phoneEnrollmentInfo.captchaResponse===Fc){Ge(t?.type===ud,l,"argument-error");let h=await jm(l,u,t);return Hv(l,h)}return Hv(l,u)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{Ge(r.type==="signin",n,"internal-error");let s=i.multiFactorHint?.uid||i.multiFactorUid;Ge(s,n,"missing-multi-factor-info");let o={mfaPendingCredential:r.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await kc(n,o,"mfaSmsSignIn",async(u,h)=>{if(h.phoneSignInInfo.captchaResponse===Fc){Ge(t?.type===ud,u,"argument-error");let d=await jm(u,h,t);return $v(u,d)}return $v(u,h)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).phoneResponseInfo.sessionInfo}}else{let r={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await kc(n,r,"sendVerificationCode",async(c,l)=>{if(l.captchaResponse===Fc){Ge(t?.type===ud,c,"argument-error");let u=await jm(c,l,t);return Vv(c,u)}return Vv(c,l)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t?._reset()}}async function jm(n,e,t){Ge(t.type===ud,n,"argument-error");let i=await t.verify();Ge(typeof i=="string",n,"argument-error");let r={...e};if("phoneEnrollmentInfo"in r){let s=r.phoneEnrollmentInfo.phoneNumber,o=r.phoneEnrollmentInfo.captchaResponse,a=r.phoneEnrollmentInfo.clientType,c=r.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(r,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:i,captchaResponse:o,clientType:a,recaptchaVersion:c}}),r}else if("phoneSignInInfo"in r){let s=r.phoneSignInInfo.captchaResponse,o=r.phoneSignInInfo.clientType,a=r.phoneSignInInfo.recaptchaVersion;return Object.assign(r,{phoneSignInInfo:{recaptchaToken:i,captchaResponse:s,clientType:o,recaptchaVersion:a}}),r}else return Object.assign(r,{recaptchaToken:i}),r}var jc=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Jc(e)}verifyPhoneNumber(e,t){return UC(this.auth,e,Yn(t))}static credential(e,t){return Wc._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:i}=e;return t&&i?Wc._fromTokenResponse(t,i):null}};jc.PROVIDER_ID="phone";jc.PHONE_SIGN_IN_METHOD="phone";var Kc=class extends bs{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return zo(e,this._buildIdpRequest())}_linkToIdToken(e,t){return zo(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return zo(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function FC(n){return mC(n.auth,new Kc(n),n.bypassAuthState)}function kC(n){let{auth:e,user:t}=n;return Ge(t,e,"internal-error"),pC(t,new Kc(n),n.bypassAuthState)}async function BC(n){let{auth:e,user:t}=n;return Ge(t,e,"internal-error"),fC(t,new Kc(n),n.bypassAuthState)}var u0=class{constructor(e,t,i,r,s=!1){this.auth=e,this.resolver=i,this.user=r,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(i){this.reject(i)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:i,postBody:r,tenantId:s,error:o,type:a}=e;if(o){this.reject(o);return}let c={auth:this.auth,requestUri:t,sessionId:i,tenantId:s||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(a)(c)}catch(u){this.reject(u);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return FC;case"linkViaPopup":case"linkViaRedirect":return BC;case"reauthViaPopup":case"reauthViaRedirect":return kC;default:Vr(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};var VC=new vs(2e3,1e4);var h0=class n extends u0{constructor(e,t,i,r,s){super(e,t,r,s),this.provider=i,this.authWindow=null,this.pollId=null,this.pollStopped=!1,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return Ge(e,this.auth,"internal-error"),e}async onExecution(){Bc(this.filter.length===1,"Popup operations only handle one event");let e=db();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(ys(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(ys(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,n.currentPopupAction===this&&(n.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(ys(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,VC.get())}};e()}};h0.currentPopupAction=null;var hO=600*1e3;var dO=new vs(3e4,6e4);var fO=new vs(5e3,15e3);var pO=encodeURIComponent("fac");var wd=class{constructor(e){this.factorId=e}_process(e,t,i){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,i);case"signin":return this._finalizeSignIn(e,t.credential);default:return Hi("unexpected MultiFactorSessionType")}}},d0=class n extends wd{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,i){return gC(e,{idToken:t,displayName:i,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return LC(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Td=class{constructor(){}static assertion(e){return d0._fromCredential(e)}};Td.FACTOR_ID="phone";var Ad=class{static assertionForEnrollment(e,t){return Id._fromSecret(e,t)}static assertionForSignIn(e,t){return Id._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;Ge(typeof t.user?.auth<"u","internal-error");let i=await _C(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Rd._fromStartTotpMfaEnrollmentResponse(i,t.user.auth)}};Ad.FACTOR_ID="totp";var Id=class n extends wd{constructor(e,t,i){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=i}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,i){return Ge(typeof this.secret<"u",e,"argument-error"),yC(e,{idToken:t,displayName:i,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){Ge(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let i={verificationCode:this.otp};return OC(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:i})}},Rd=class n{constructor(e,t,i,r,s,o,a){this.sessionInfo=o,this.auth=a,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=i,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let i=!1;return(cd(e)||cd(t))&&(i=!0),i&&(cd(e)&&(e=this.auth.currentUser?.email||"unknownuser"),cd(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function cd(n){return typeof n>"u"||n?.length===0}var Yv="@firebase/auth",jv="1.13.13";var f0=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(i=>{e(i?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){Ge(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function zC(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function HC(n){kr(new ci("auth",(e,{options:t})=>{let i=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=i.options;Ge(o&&!o.includes(":"),"invalid-api-key",{appName:i.name});let c={apiKey:o,authDomain:a,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:ub(n)},l=new t0(i,r,s,c);return eC(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,i)=>{e.getProvider("auth-internal").initialize()})),kr(new ci("auth-internal",e=>{let t=Jc(e.getProvider("auth").getImmediate());return(i=>new f0(i))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),wi(Yv,jv,zC(n)),wi(Yv,jv,"esm2020")}function GC(){return document.getElementsByTagName("head")?.[0]??document}function WC(n){return new Promise((e,t)=>{let i=document.createElement("script");try{Dv(i,n)}catch(r){t(r);return}i.onload=e,i.onerror=r=>{let s=ys("internal-error");s.customData=r,t(s)},i.type="text/javascript",i.charset="UTF-8",GC().appendChild(i)})}var qC=300,mO=sv("authIdTokenMaxAge")||qC;Y2({loadJS:WC,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});HC("Browser");var gb=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},_b={};var b0,XC;(function(){var n;function e(p,y){function b(){}b.prototype=y.prototype,p.F=y.prototype,p.prototype=new b,p.prototype.constructor=p,p.D=function(S,T,R){for(var v=Array(arguments.length-2),k=2;k<arguments.length;k++)v[k-2]=arguments[k];return y.prototype[T].apply(S,v)}}function t(){this.blockSize=-1}function i(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(i,t),i.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(p,y,b){b||(b=0);let S=Array(16);if(typeof y=="string")for(var T=0;T<16;++T)S[T]=y.charCodeAt(b++)|y.charCodeAt(b++)<<8|y.charCodeAt(b++)<<16|y.charCodeAt(b++)<<24;else for(T=0;T<16;++T)S[T]=y[b++]|y[b++]<<8|y[b++]<<16|y[b++]<<24;y=p.g[0],b=p.g[1],T=p.g[2];let R=p.g[3],v;v=y+(R^b&(T^R))+S[0]+3614090360&4294967295,y=b+(v<<7&4294967295|v>>>25),v=R+(T^y&(b^T))+S[1]+3905402710&4294967295,R=y+(v<<12&4294967295|v>>>20),v=T+(b^R&(y^b))+S[2]+606105819&4294967295,T=R+(v<<17&4294967295|v>>>15),v=b+(y^T&(R^y))+S[3]+3250441966&4294967295,b=T+(v<<22&4294967295|v>>>10),v=y+(R^b&(T^R))+S[4]+4118548399&4294967295,y=b+(v<<7&4294967295|v>>>25),v=R+(T^y&(b^T))+S[5]+1200080426&4294967295,R=y+(v<<12&4294967295|v>>>20),v=T+(b^R&(y^b))+S[6]+2821735955&4294967295,T=R+(v<<17&4294967295|v>>>15),v=b+(y^T&(R^y))+S[7]+4249261313&4294967295,b=T+(v<<22&4294967295|v>>>10),v=y+(R^b&(T^R))+S[8]+1770035416&4294967295,y=b+(v<<7&4294967295|v>>>25),v=R+(T^y&(b^T))+S[9]+2336552879&4294967295,R=y+(v<<12&4294967295|v>>>20),v=T+(b^R&(y^b))+S[10]+4294925233&4294967295,T=R+(v<<17&4294967295|v>>>15),v=b+(y^T&(R^y))+S[11]+2304563134&4294967295,b=T+(v<<22&4294967295|v>>>10),v=y+(R^b&(T^R))+S[12]+1804603682&4294967295,y=b+(v<<7&4294967295|v>>>25),v=R+(T^y&(b^T))+S[13]+4254626195&4294967295,R=y+(v<<12&4294967295|v>>>20),v=T+(b^R&(y^b))+S[14]+2792965006&4294967295,T=R+(v<<17&4294967295|v>>>15),v=b+(y^T&(R^y))+S[15]+1236535329&4294967295,b=T+(v<<22&4294967295|v>>>10),v=y+(T^R&(b^T))+S[1]+4129170786&4294967295,y=b+(v<<5&4294967295|v>>>27),v=R+(b^T&(y^b))+S[6]+3225465664&4294967295,R=y+(v<<9&4294967295|v>>>23),v=T+(y^b&(R^y))+S[11]+643717713&4294967295,T=R+(v<<14&4294967295|v>>>18),v=b+(R^y&(T^R))+S[0]+3921069994&4294967295,b=T+(v<<20&4294967295|v>>>12),v=y+(T^R&(b^T))+S[5]+3593408605&4294967295,y=b+(v<<5&4294967295|v>>>27),v=R+(b^T&(y^b))+S[10]+38016083&4294967295,R=y+(v<<9&4294967295|v>>>23),v=T+(y^b&(R^y))+S[15]+3634488961&4294967295,T=R+(v<<14&4294967295|v>>>18),v=b+(R^y&(T^R))+S[4]+3889429448&4294967295,b=T+(v<<20&4294967295|v>>>12),v=y+(T^R&(b^T))+S[9]+568446438&4294967295,y=b+(v<<5&4294967295|v>>>27),v=R+(b^T&(y^b))+S[14]+3275163606&4294967295,R=y+(v<<9&4294967295|v>>>23),v=T+(y^b&(R^y))+S[3]+4107603335&4294967295,T=R+(v<<14&4294967295|v>>>18),v=b+(R^y&(T^R))+S[8]+1163531501&4294967295,b=T+(v<<20&4294967295|v>>>12),v=y+(T^R&(b^T))+S[13]+2850285829&4294967295,y=b+(v<<5&4294967295|v>>>27),v=R+(b^T&(y^b))+S[2]+4243563512&4294967295,R=y+(v<<9&4294967295|v>>>23),v=T+(y^b&(R^y))+S[7]+1735328473&4294967295,T=R+(v<<14&4294967295|v>>>18),v=b+(R^y&(T^R))+S[12]+2368359562&4294967295,b=T+(v<<20&4294967295|v>>>12),v=y+(b^T^R)+S[5]+4294588738&4294967295,y=b+(v<<4&4294967295|v>>>28),v=R+(y^b^T)+S[8]+2272392833&4294967295,R=y+(v<<11&4294967295|v>>>21),v=T+(R^y^b)+S[11]+1839030562&4294967295,T=R+(v<<16&4294967295|v>>>16),v=b+(T^R^y)+S[14]+4259657740&4294967295,b=T+(v<<23&4294967295|v>>>9),v=y+(b^T^R)+S[1]+2763975236&4294967295,y=b+(v<<4&4294967295|v>>>28),v=R+(y^b^T)+S[4]+1272893353&4294967295,R=y+(v<<11&4294967295|v>>>21),v=T+(R^y^b)+S[7]+4139469664&4294967295,T=R+(v<<16&4294967295|v>>>16),v=b+(T^R^y)+S[10]+3200236656&4294967295,b=T+(v<<23&4294967295|v>>>9),v=y+(b^T^R)+S[13]+681279174&4294967295,y=b+(v<<4&4294967295|v>>>28),v=R+(y^b^T)+S[0]+3936430074&4294967295,R=y+(v<<11&4294967295|v>>>21),v=T+(R^y^b)+S[3]+3572445317&4294967295,T=R+(v<<16&4294967295|v>>>16),v=b+(T^R^y)+S[6]+76029189&4294967295,b=T+(v<<23&4294967295|v>>>9),v=y+(b^T^R)+S[9]+3654602809&4294967295,y=b+(v<<4&4294967295|v>>>28),v=R+(y^b^T)+S[12]+3873151461&4294967295,R=y+(v<<11&4294967295|v>>>21),v=T+(R^y^b)+S[15]+530742520&4294967295,T=R+(v<<16&4294967295|v>>>16),v=b+(T^R^y)+S[2]+3299628645&4294967295,b=T+(v<<23&4294967295|v>>>9),v=y+(T^(b|~R))+S[0]+4096336452&4294967295,y=b+(v<<6&4294967295|v>>>26),v=R+(b^(y|~T))+S[7]+1126891415&4294967295,R=y+(v<<10&4294967295|v>>>22),v=T+(y^(R|~b))+S[14]+2878612391&4294967295,T=R+(v<<15&4294967295|v>>>17),v=b+(R^(T|~y))+S[5]+4237533241&4294967295,b=T+(v<<21&4294967295|v>>>11),v=y+(T^(b|~R))+S[12]+1700485571&4294967295,y=b+(v<<6&4294967295|v>>>26),v=R+(b^(y|~T))+S[3]+2399980690&4294967295,R=y+(v<<10&4294967295|v>>>22),v=T+(y^(R|~b))+S[10]+4293915773&4294967295,T=R+(v<<15&4294967295|v>>>17),v=b+(R^(T|~y))+S[1]+2240044497&4294967295,b=T+(v<<21&4294967295|v>>>11),v=y+(T^(b|~R))+S[8]+1873313359&4294967295,y=b+(v<<6&4294967295|v>>>26),v=R+(b^(y|~T))+S[15]+4264355552&4294967295,R=y+(v<<10&4294967295|v>>>22),v=T+(y^(R|~b))+S[6]+2734768916&4294967295,T=R+(v<<15&4294967295|v>>>17),v=b+(R^(T|~y))+S[13]+1309151649&4294967295,b=T+(v<<21&4294967295|v>>>11),v=y+(T^(b|~R))+S[4]+4149444226&4294967295,y=b+(v<<6&4294967295|v>>>26),v=R+(b^(y|~T))+S[11]+3174756917&4294967295,R=y+(v<<10&4294967295|v>>>22),v=T+(y^(R|~b))+S[2]+718787259&4294967295,T=R+(v<<15&4294967295|v>>>17),v=b+(R^(T|~y))+S[9]+3951481745&4294967295,p.g[0]=p.g[0]+y&4294967295,p.g[1]=p.g[1]+(T+(v<<21&4294967295|v>>>11))&4294967295,p.g[2]=p.g[2]+T&4294967295,p.g[3]=p.g[3]+R&4294967295}i.prototype.v=function(p,y){y===void 0&&(y=p.length);let b=y-this.blockSize,S=this.C,T=this.h,R=0;for(;R<y;){if(T==0)for(;R<=b;)r(this,p,R),R+=this.blockSize;if(typeof p=="string"){for(;R<y;)if(S[T++]=p.charCodeAt(R++),T==this.blockSize){r(this,S),T=0;break}}else for(;R<y;)if(S[T++]=p[R++],T==this.blockSize){r(this,S),T=0;break}}this.h=T,this.o+=y},i.prototype.A=function(){var p=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);p[0]=128;for(var y=1;y<p.length-8;++y)p[y]=0;y=this.o*8;for(var b=p.length-8;b<p.length;++b)p[b]=y&255,y/=256;for(this.v(p),p=Array(16),y=0,b=0;b<4;++b)for(let S=0;S<32;S+=8)p[y++]=this.g[b]>>>S&255;return p};function s(p,y){var b=a;return Object.prototype.hasOwnProperty.call(b,p)?b[p]:b[p]=y(p)}function o(p,y){this.h=y;let b=[],S=!0;for(let T=p.length-1;T>=0;T--){let R=p[T]|0;S&&R==y||(b[T]=R,S=!1)}this.g=b}var a={};function c(p){return-128<=p&&p<128?s(p,function(y){return new o([y|0],y<0?-1:0)}):new o([p|0],p<0?-1:0)}function l(p){if(isNaN(p)||!isFinite(p))return h;if(p<0)return _(l(-p));let y=[],b=1;for(let S=0;p>=b;S++)y[S]=p/b|0,b*=4294967296;return new o(y,0)}function u(p,y){if(p.length==0)throw Error("number format error: empty string");if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(p.charAt(0)=="-")return _(u(p.substring(1),y));if(p.indexOf("-")>=0)throw Error('number format error: interior "-" character');let b=l(Math.pow(y,8)),S=h;for(let R=0;R<p.length;R+=8){var T=Math.min(8,p.length-R);let v=parseInt(p.substring(R,R+T),y);T<8?(T=l(Math.pow(y,T)),S=S.j(T).add(l(v))):(S=S.j(b),S=S.add(l(v)))}return S}var h=c(0),d=c(1),m=c(16777216);n=o.prototype,n.m=function(){if(x(this))return-_(this).m();let p=0,y=1;for(let b=0;b<this.g.length;b++){let S=this.i(b);p+=(S>=0?S:4294967296+S)*y,y*=4294967296}return p},n.toString=function(p){if(p=p||10,p<2||36<p)throw Error("radix out of range: "+p);if(g(this))return"0";if(x(this))return"-"+_(this).toString(p);let y=l(Math.pow(p,6));var b=this;let S="";for(;;){let T=w(b,y).g;b=f(b,T.j(y));let R=((b.g.length>0?b.g[0]:b.h)>>>0).toString(p);if(b=T,g(b))return R+S;for(;R.length<6;)R="0"+R;S=R+S}},n.i=function(p){return p<0?0:p<this.g.length?this.g[p]:this.h};function g(p){if(p.h!=0)return!1;for(let y=0;y<p.g.length;y++)if(p.g[y]!=0)return!1;return!0}function x(p){return p.h==-1}n.l=function(p){return p=f(this,p),x(p)?-1:g(p)?0:1};function _(p){let y=p.g.length,b=[];for(let S=0;S<y;S++)b[S]=~p.g[S];return new o(b,~p.h).add(d)}n.abs=function(){return x(this)?_(this):this},n.add=function(p){let y=Math.max(this.g.length,p.g.length),b=[],S=0;for(let T=0;T<=y;T++){let R=S+(this.i(T)&65535)+(p.i(T)&65535),v=(R>>>16)+(this.i(T)>>>16)+(p.i(T)>>>16);S=v>>>16,R&=65535,v&=65535,b[T]=v<<16|R}return new o(b,b[b.length-1]&-2147483648?-1:0)};function f(p,y){return p.add(_(y))}n.j=function(p){if(g(this)||g(p))return h;if(x(this))return x(p)?_(this).j(_(p)):_(_(this).j(p));if(x(p))return _(this.j(_(p)));if(this.l(m)<0&&p.l(m)<0)return l(this.m()*p.m());let y=this.g.length+p.g.length,b=[];for(var S=0;S<2*y;S++)b[S]=0;for(S=0;S<this.g.length;S++)for(let T=0;T<p.g.length;T++){let R=this.i(S)>>>16,v=this.i(S)&65535,k=p.i(T)>>>16,B=p.i(T)&65535;b[2*S+2*T]+=v*B,E(b,2*S+2*T),b[2*S+2*T+1]+=R*B,E(b,2*S+2*T+1),b[2*S+2*T+1]+=v*k,E(b,2*S+2*T+1),b[2*S+2*T+2]+=R*k,E(b,2*S+2*T+2)}for(p=0;p<y;p++)b[p]=b[2*p+1]<<16|b[2*p];for(p=y;p<2*y;p++)b[p]=0;return new o(b,0)};function E(p,y){for(;(p[y]&65535)!=p[y];)p[y+1]+=p[y]>>>16,p[y]&=65535,y++}function P(p,y){this.g=p,this.h=y}function w(p,y){if(g(y))throw Error("division by zero");if(g(p))return new P(h,h);if(x(p))return y=w(_(p),y),new P(_(y.g),_(y.h));if(x(y))return y=w(p,_(y)),new P(_(y.g),y.h);if(p.g.length>30){if(x(p)||x(y))throw Error("slowDivide_ only works with positive integers.");for(var b=d,S=y;S.l(p)<=0;)b=N(b),S=N(S);var T=I(b,1),R=I(S,1);for(S=I(S,2),b=I(b,2);!g(S);){var v=R.add(S);v.l(p)<=0&&(T=T.add(b),R=v),S=I(S,1),b=I(b,1)}return y=f(p,T.j(y)),new P(T,y)}for(T=h;p.l(y)>=0;){for(b=Math.max(1,Math.floor(p.m()/y.m())),S=Math.ceil(Math.log(b)/Math.LN2),S=S<=48?1:Math.pow(2,S-48),R=l(b),v=R.j(y);x(v)||v.l(p)>0;)b-=S,R=l(b),v=R.j(y);g(R)&&(R=d),T=T.add(R),p=f(p,v)}return new P(T,p)}n.B=function(p){return w(this,p).h},n.and=function(p){let y=Math.max(this.g.length,p.g.length),b=[];for(let S=0;S<y;S++)b[S]=this.i(S)&p.i(S);return new o(b,this.h&p.h)},n.or=function(p){let y=Math.max(this.g.length,p.g.length),b=[];for(let S=0;S<y;S++)b[S]=this.i(S)|p.i(S);return new o(b,this.h|p.h)},n.xor=function(p){let y=Math.max(this.g.length,p.g.length),b=[];for(let S=0;S<y;S++)b[S]=this.i(S)^p.i(S);return new o(b,this.h^p.h)};function N(p){let y=p.g.length+1,b=[];for(let S=0;S<y;S++)b[S]=p.i(S)<<1|p.i(S-1)>>>31;return new o(b,p.h)}function I(p,y){let b=y>>5;y%=32;let S=p.g.length-b,T=[];for(let R=0;R<S;R++)T[R]=y>0?p.i(R+b)>>>y|p.i(R+b+1)<<32-y:p.i(R+b);return new o(T,p.h)}i.prototype.digest=i.prototype.A,i.prototype.reset=i.prototype.u,i.prototype.update=i.prototype.v,XC=_b.Md5=i,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=l,o.fromString=u,b0=_b.Integer=o}).apply(typeof gb<"u"?gb:typeof self<"u"?self:typeof window<"u"?window:{});function hn(n,e,t,i){if(t==="a"&&!i)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?n!==e||!i:!e.has(n))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?i:t==="a"?i.call(n):i?i.value:e.get(n)}var Rn=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Rn.UNAUTHENTICATED=new Rn(null),Rn.GOOGLE_CREDENTIALS=new Rn("google-credentials-uid"),Rn.FIRST_PARTY=new Rn("first-party-uid"),Rn.MOCK_USER=new Rn("mock-user");var la="13.5.0";function Bb(n){la=n}var Ko=new Fr("@firebase/firestore");function il(n,...e){if(Ko.logLevel<=bt.DEBUG){let t=e.map(lg);Ko.debug(`Firestore (${la}): ${n}`,...t)}}function _f(n,...e){if(Ko.logLevel<=bt.ERROR){let t=e.map(lg);Ko.error(`Firestore (${la}): ${n}`,...t)}}function Vb(n,...e){if(Ko.logLevel<=bt.WARN){let t=e.map(lg);Ko.warn(`Firestore (${la}): ${n}`,...t)}}function lg(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function zt(n,e,t){let i="Unexpected state";typeof e=="string"?i=e:t=e,zb(n,i,t)}function zb(n,e,t){let i=`FIRESTORE (${la}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{i+=" CONTEXT: "+JSON.stringify(t)}catch{i+=" CONTEXT: "+t}throw _f(i),new Error(i)}function ni(n,e,t,i){let r="Unexpected state";typeof t=="string"?r=t:i=t,n||zb(e,r,i)}function vl(n,e){return n}var xe={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},De=class extends Xn{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var Fd=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},w0=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Rn.UNAUTHENTICATED))}shutdown(){}},T0=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},kd=class{constructor(e){this.auth=null,e.onInit(t=>{this.auth=t})}getToken(){return this.auth?this.auth.getToken().then(e=>e?(ni(typeof e.accessToken=="string",42297,{fe:e}),new Fd(e.accessToken,new Rn(this.auth.getUid()))):null):Promise.resolve(null)}invalidateToken(){}start(e,t){}shutdown(){}},A0=class{constructor(e,t,i){this.he=e,this.de=t,this.me=i,this.type="FirstParty",this.user=Rn.FIRST_PARTY,this.Ee=new Map}Ve(){return this.me?this.me():null}get headers(){this.Ee.set("X-Goog-AuthUser",this.he);let e=this.Ve();return e&&this.Ee.set("Authorization",e),this.de&&this.Ee.set("X-Goog-Iam-Authorization-Token",this.de),this.Ee}},I0=class{constructor(e,t,i){this.he=e,this.de=t,this.me=i}getToken(){return Promise.resolve(new A0(this.he,this.de,this.me))}start(e,t){e.enqueueRetryable(()=>t(Rn.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Bd=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Vd=class{constructor(e,t){this.Te=t,this.appCheck=null,this.Ie=null,li(e)&&e.settings.appCheckToken&&(this.Ie=e.settings.appCheckToken),t.onInit(i=>{this.appCheck=i})}getToken(){return this.Ie?Promise.resolve(new Bd(this.Ie)):this.appCheck?this.appCheck.getToken().then(e=>e?(ni(typeof e.token=="string",3470,{tokenResult:e}),new Bd(e.token)):null):Promise.resolve(null)}invalidateToken(){}start(e,t){}shutdown(){}};var R0=class{constructor(e,t,i,r,s,o,a,c,l,u,h,d,m){this.databaseId=e,this.appId=t,this.persistenceKey=i,this.host=r,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=c,this.useFetchStreams=l,this.isUsingEmulator=u,this.apiKey=h,this._customHeaders=d,this.grpcFlowControlWindow=m}},C0="(default)",zd=class n{constructor(e,t){this.projectId=e,this.database=t||C0}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===C0}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};function Hb(n,e){if(!Object.prototype.hasOwnProperty.apply(n.options,["projectId"]))throw new De(xe.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new zd(n.options.projectId,e)}function $C(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let i=0;i<n;i++)t[i]=Math.floor(256*Math.random());return t}var P0=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),i="";for(;i.length<20;){let r=$C(40);for(let s=0;s<r.length;++s)i.length<20&&r[s]<t&&(i+=e.charAt(r[s]%62))}return i}};function Wt(n,e){return n<e?-1:n>e?1:0}function rl(n,e){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++){let r=n.charAt(i),s=e.charAt(i);if(r!==s)return S0(r)===S0(s)?Wt(r,s):S0(r)?1:-1}return Wt(n.length,e.length)}var YC=55296,jC=57343;function S0(n){let e=n.charCodeAt(0);return e>=YC&&e<=jC}function Gb(n,e,t){return n.length===e.length&&n.every((i,r)=>t(i,e[r]))}var yb="__name__",Hd=class n{constructor(e,t,i){t===void 0?t=0:t>e.length&&zt(637,{offset:t,range:e.length}),i===void 0?i=e.length-t:i>e.length-t&&zt(1746,{length:i,range:e.length-t}),this.segments=e,this.offset=t,this.len=i}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(i=>{t.push(i)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,i=this.limit();t<i;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let i=Math.min(e.length,t.length);for(let r=0;r<i;r++){let s=n.compareSegments(e.get(r),t.get(r));if(s!==0)return s}return Wt(e.length,t.length)}static compareSegments(e,t){let i=n.isNumericId(e),r=n.isNumericId(t);return i&&!r?-1:!i&&r?1:i&&r?n.extractNumericId(e).compare(n.extractNumericId(t)):rl(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return b0.fromString(e.substring(4,e.length-2))}},an=class n extends Hd{construct(e,t,i){return new n(e,t,i)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let i of e){if(i.indexOf("//")>=0)throw new De(xe.INVALID_ARGUMENT,`Invalid segment (${i}). Paths must not contain // in them.`);t.push(...i.split("/").filter(r=>r.length>0))}return new n(t)}static emptyPath(){return new n([])}},KC=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Gr=class Xo extends Hd{construct(e,t,i){return new Xo(e,t,i)}static isValidIdentifier(e){return KC.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Xo.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===yb}static keyField(){return new Xo([yb])}static fromServerFormat(e){let t=[],i="",r=0,s=()=>{if(i.length===0)throw new De(xe.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(i),i=""},o=!1;for(;r<e.length;){let a=e[r];if(a==="\\"){if(r+1===e.length)throw new De(xe.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let c=e[r+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new De(xe.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);i+=c,r+=2}else a==="`"?(o=!o,r++):a!=="."||o?(i+=a,r++):(s(),r++)}if(s(),o)throw new De(xe.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Xo(t)}static emptyPath(){return new Xo([])}};var Cn=class n{constructor(e){this.path=e}static fromPath(e){return new n(an.fromString(e))}static fromName(e){return new n(an.fromString(e).popFirst(5))}static empty(){return new n(an.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&an.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return an.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new an(e.slice()))}};function Wb(n,e,t){if(!t)throw new De(xe.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function xb(n){if(!Cn.isDocumentKey(n))throw new De(xe.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function vb(n){if(Cn.isDocumentKey(n))throw new De(xe.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function qb(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function yf(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(i){return i.constructor?i.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":zt(12329,{type:typeof n})}function ua(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new De(xe.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=yf(n);throw new De(xe.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function JC(n,e){if(e<=0)throw new De(xe.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}function Xb(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var Pd=null;function ZC(){return Pd===null?Pd=(function(){return 268435456+Math.round(2147483648*Math.random())})():Pd++,"0x"+Pd.toString(16)}function $b(n){return n==null}function Gd(n){return n===0&&1/n==-1/0}var E0="RestConnection",QC={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},N0=class{get Ae(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.Re=t+"://"+e.host,this.Pe=`projects/${i}/databases/${r}`,this.ye=this.databaseId.database===C0?`project_id=${i}`:`project_id=${i}&database_id=${r}`}be(e,t,i,r,s){let o=ZC(),a=this.we(e,t.toUriEncodedString());il(E0,`Sending RPC '${e}' ${o}:`,a,i);let c={"google-cloud-resource-prefix":this.Pe,"x-goog-request-params":this.ye};this.ge(c,r,s);let{host:l}=new URL(a),u=Bo(l);return this.Fe(e,a,c,i,u).then(h=>(il(E0,`Received RPC '${e}' ${o}: `,h),h),h=>{throw Vb(E0,`RPC '${e}' ${o} failed with error: `,h,"url: ",a,"request:",i),h})}ve(e,t,i,r,s,o){return this.be(e,t,i,r,s)}ge(e,t,i){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+la})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((r,s)=>e[s]=r),i&&i.headers.forEach((r,s)=>e[s]=r),this.databaseInfo._customHeaders)for(let r of Object.keys(this.databaseInfo._customHeaders))e[r]=this.databaseInfo._customHeaders[r]}we(e,t){let i=QC[e],r=`${this.Re}/v1/${t}:${i}`;return this.databaseInfo.apiKey&&(r=`${r}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),r}terminate(){}};var bb,gt,dn,Yo,D0,Dd,Ld,Qc;function Sb(n){if(n===void 0)return _f("RPC_ERROR","HTTP error has no status"),xe.UNKNOWN;switch(n){case 200:return xe.OK;case 400:return xe.FAILED_PRECONDITION;case 401:return xe.UNAUTHENTICATED;case 403:return xe.PERMISSION_DENIED;case 404:return xe.NOT_FOUND;case 409:return xe.ABORTED;case 416:return xe.OUT_OF_RANGE;case 429:return xe.RESOURCE_EXHAUSTED;case 499:return xe.CANCELLED;case 500:return xe.UNKNOWN;case 501:return xe.UNIMPLEMENTED;case 503:return xe.UNAVAILABLE;case 504:return xe.DEADLINE_EXCEEDED;default:return n>=200&&n<300?xe.OK:n>=400&&n<500?xe.FAILED_PRECONDITION:n>=500&&n<600?xe.INTERNAL:xe.UNKNOWN}}(gt=bb||(bb={}))[gt.OK=0]="OK",gt[gt.CANCELLED=1]="CANCELLED",gt[gt.UNKNOWN=2]="UNKNOWN",gt[gt.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",gt[gt.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",gt[gt.NOT_FOUND=5]="NOT_FOUND",gt[gt.ALREADY_EXISTS=6]="ALREADY_EXISTS",gt[gt.PERMISSION_DENIED=7]="PERMISSION_DENIED",gt[gt.UNAUTHENTICATED=16]="UNAUTHENTICATED",gt[gt.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",gt[gt.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",gt[gt.ABORTED=10]="ABORTED",gt[gt.OUT_OF_RANGE=11]="OUT_OF_RANGE",gt[gt.UNIMPLEMENTED=12]="UNIMPLEMENTED",gt[gt.INTERNAL=13]="INTERNAL",gt[gt.UNAVAILABLE=14]="UNAVAILABLE",gt[gt.DATA_LOSS=15]="DATA_LOSS";var L0=class extends N0{xe(e,t){throw new Error("Not supported by FetchConnection")}async Fe(e,t,i,r,s){let o=JSON.stringify(r),a;try{let c={method:"POST",headers:i,body:o};s&&(c.credentials="include"),a=await fetch(t,c)}catch(c){let l=c,u=l?.message,h=l?.cause?String(l.cause):void 0,d=(u&&h?`${u} (${h})`:u??h)??l?.statusText??String(c);throw new De(Sb(l?.status),`Request failed with error: ${d}`)}if(!a.ok){let c=await a.json();Array.isArray(c)&&(c=c[0]);let l=c?.error?.message;throw new De(Sb(a.status),`Request failed with error: ${l??a.statusText}`)}return a.json()}};var O0=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Ai=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(r){try{return atob(r)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new O0("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(r){let s="";for(let o=0;o<r.length;++o)s+=String.fromCharCode(r[o]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let i=new Uint8Array(t.length);for(let r=0;r<t.length;r++)i[r]=t.charCodeAt(r);return i})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Wt(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};function sl(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function xf(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}Ai.EMPTY_BYTE_STRING=new Ai("");var jt=class n{constructor(){this.exponent=0,this.De=0n,this.Ne=0n,this.Se=new Array(4).fill(0n),this.Ce=new Array(6).fill(0n),this.Be=new Array(6).fill(0n),this.Qe=new Array(6).fill(0n),this.Oe=new Array(12).fill(0n)}static Me(e,t){let i=new n;return i.parse(e,t),i}parse(e,t){t+=e.length-1,this.exponent=0,this.De=0n,this.Ne=0n;let i=this.Qe,r=this.qe(e,i);if(r==0&&this.isEmpty(i)||(t+=r)<n.Le)return;if(t>n.Ue)return void(this.exponent=Number(n.$e));let s=this.ke(t,i);this.je(t,s,i)}qe(e,t){for(let s=0;s<6;s++)t[s]=0n;let i=0;for(;i<e.length&&e[i]==0;)i+=1;if(i==e.length)return 0;let r=-i;if(e.length-i>n.Ke){let s=e[n.Ke]>=5,o=new Array(n.Ke).fill(0);for(let a=0;a<n.Ke;a++)o[a]=e[a+i];s&&(r+=this.ze(o)),e=o,i=0}for(let s=e.length-1;s>=i;s--)t[0]|=BigInt(e[s])<<32n,this.We(t);return r}We(e){let t=e.length;for(let i=0;i<t;i++){let r=e[i]%10n;e[i]=e[i]/10n,i+1<t&&(e[i+1]+=r<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}ze(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}ke(e,t){let i=t[0]<<31n|t[1]>>1n,r=Number(i)/n.Ge;return Math.floor(Number(e)*n.Je+this.log2(r))}log2(e){return n.He*Math.log(e)}je(e,t,i){let r=this.Se;this.Ye(-t,r);let s=this.Oe;this.Xe(i,r,s),this.Ze(s),BigInt(r[0])!=BigInt(-e)&&this.Ze(s),t+=this.et(s),(t+=n.tt)<=0||(t+=this.rt(s),BigInt(t)>=n.$e?this.exponent=Number(n.$e):(this.exponent=Number(t),this.De=(s[0]<<32n)+s[1]&0xffffffffffffffffn,this.Ne=(s[2]<<32n)+s[3]&0xffffffffffffffffn))}Ye(e,t){if(e==0)return void this.nt(n.it[0],t);let i=n.it;e<0&&(e=-e,i=n.st);let r=n.ot,s=32,o=!0;for(;e>0;)e>=r&&(o?(this.nt(i[s],t),o=!1):this.ut(t,i[s],t),e-=r),s-=1,r*=.5}nt(e,t){for(let i=0;i<t.length;i++)t[i]=e[i]}ut(e,t,i){this._t(e,t,this.Oe);let r=this.ct(this.Oe);this.lt(this.Oe,i),i[0]=e[0]+t[0]+BigInt(r)}_t(e,t,i){for(let r=0;r<i.length;r++)i[r]=0n;this.ft(e,this.Ce),this.ft(t,this.Be);for(let r=5;r>=0;r--)for(let s=5;s>=0;s--){let o=this.Ce[r]*this.Be[s];i[s+r+1]=i[s+r+1]+(o&n.ht)&0xffffffffffffffffn,i[s+r]=i[s+r]+(o>>32n)&0xffffffffffffffffn}for(let r=11;r>=1;r--)i[r-1]=i[r-1]+(i[r]>>32n)&0xffffffffffffffffn,i[r]&=n.ht}ct(e){let t=0;for(;this.dt(e);)this.Ze(e),t-=1;return t}dt(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}Xe(e,t,i){for(let o=0;o<i.length;o++)i[o]=0n;let r=this.Be;this.ft(t,r);let s=e.length;for(let o=s-1;o>=0;o--)for(let a=s-1;a>=0;a--){let c=e[o]*r[a];i[a+o+1]=i[a+o+1]+(c&n.ht)&0xffffffffffffffffn,i[a+o]=i[a+o]+(c>>32n)&0xffffffffffffffffn}for(let o=11;o>=1;o--)i[o-1]=i[o-1]+(i[o]>>32n)&0xffffffffffffffffn,i[o]&=n.ht}Ze(e){let t=e.length-1;e[0]&=n.ht,e[t]*=10n;for(let i=t-1;i>=0;i--)e[i]=10n*e[i]+(e[i+1]>>32n)&0xffffffffffffffffn,e[i+1]&=n.ht}et(e){let t=31-n.Et(e[0]);return t!=0&&this.Vt(e,t),t}rt(e){return this.Tt(e,5,100n),this.Tt(e,4,0x80000000n),(e[0]&n.It<<1n)!=0n?(this.Vt(e,1),1):0}lt(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ft(e,t){t[0]=e[1]>>32n,t[1]=e[1]&n.ht,t[2]=e[2]>>32n,t[3]=e[2]&n.ht,t[4]=e[3]>>32n,t[5]=e[3]&n.ht}Vt(e,t){let i=e.length-1,r=BigInt(32-Math.abs(t));if(t>0){let s=BigInt(t);for(let o=i+1-1;o>=1;o--)e[o]=e[o]>>s|e[o-1]<<r&n.ht;e[0]=e[0]>>s}else if(t<0){let s=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<s|e[1]>>r);for(let o=1;o<i;o++)e[o]=0xffffffffffffffffn&(e[o]<<s&n.ht|e[o+1]>>r);e[i]=e[i]<<s&n.ht}}Tt(e,t,i){let r=t;e[r]=e[r]+i&0xffffffffffffffffn;for(let s=r+1-1;s>=1&&(e[s]&n.It)!=0n;s--)e[s]&=n.ht,e[s-1]+=1n}static Et(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};jt.Ke=59,jt.Ue=646456993,jt.Le=-646457032,jt.Ge=0xccccccccccccd00,jt.At=0x8000000000000000n,jt.ot=2147483648,jt.ht=0x00000000ffffffffn,jt.It=0xffffffff00000000n,jt.Je=Math.log(10)/Math.log(2),jt.He=1/Math.log(2),jt.tt=2147483647,jt.$e=0xffffffffn,jt.it=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],jt.st=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var At=class n{constructor(e,t,i,r){this.negative=e,this.Rt=t,this.De=i,this.Ne=r}exponent(){return this.Rt-jt.tt}Pt(){return this.Rt===0&&this.De===0n&&this.Ne===0n}yt(){return this.Rt===hn(n,dn,"f",Yo)&&this.De===0n&&this.Ne===0n}isNaN(){return this.Rt===hn(n,dn,"f",Yo)&&!(this.De===0n&&this.Ne===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,i;if(this.negative){if(!e.negative)return-1;t=1,i=-1}else{if(e.negative)return 1;t=-1,i=1}return this.Rt<e.Rt?t:this.Rt>e.Rt?i:this.De<e.De?t:this.De>e.De?i:this.Ne<e.Ne?t:this.Ne>e.Ne?i:0}debug(){return(this.negative?"+":"-")+hn(n,dn,"m",D0).call(n,this.De)+hn(n,dn,"m",D0).call(n,this.Ne)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return n.NaN;if(!isFinite(e))return e<0?n.bt:n.wt;if(e===0)return Math.sign(1/e)>0?n.gt:n.Ft;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let i=t.getBigUint64(0),r=BigInt.asUintN(64,i<<12n),s=2047&Number(i>>52n);if(s===0){let o=jt.Et(r);r=o<63?r<<BigInt(o+1):0n,s=-o}return new n(e<0,hn(n,dn,"m",Qc).call(n,s-1023),r,0n)}static fromString(e){if(e==="NaN")return n.NaN;if(e==="-Infinity")return n.bt;if(e==="Infinity"||e==="+Infinity")return n.wt;let t=new Array(e.length).fill(0),i=0,r=0,s=0,o=!1;for(e[i]==="-"?(o=!0,i++):e[i]==="+"&&i++;hn(n,dn,"m",Dd).call(n,e,i);)t[r++]=hn(n,dn,"m",Ld).call(n,e,i++);if(e[i]==="."){let c=++i;for(;hn(n,dn,"m",Dd).call(n,e,i);)t[r++]=hn(n,dn,"m",Ld).call(n,e,i++);s=c-i}if(e[i]==="e"||e[i]==="E"){let c=0;i++;let l=1;e[i]==="-"?(l=-1,i++):e[i]==="+"&&i++;let u=i;for(;hn(n,dn,"m",Dd).call(n,e,i);)if(c=10*c+hn(n,dn,"m",Ld).call(n,e,i++),i-u>9)throw new Error("Exponent too large "+e);if(i===u)throw new Error("Invalid number "+e);s+=c*l}if(r===0||i!==e.length)throw new Error("Invalid number "+e);let a=jt.Me(t.slice(0,r),s);return new n(o,a.exponent,a.De,a.Ne)}};dn=At,D0=function(e){return e.toString(16).padStart(16,"0")},Dd=function(e,t){let i=e.codePointAt(t);return i!==void 0&&i>=48&&i<=57},Ld=function(e,t){return e.codePointAt(t)-48},Qc=function(e){return e+jt.tt},Yo={value:Number(jt.$e)},At.gt=new At(!1,0,0n,0n),At.Ft=new At(!0,0,0n,0n),At.NaN=new At(!1,hn(At,dn,"f",Yo),1n<<63n,0n),At.bt=new At(!0,hn(At,dn,"f",Yo),0n,0n),At.wt=new At(!1,hn(At,dn,"f",Yo),0n,0n),new At(!0,hn(At,dn,"m",Qc).call(At,63),0n,0n),new At(!1,hn(At,dn,"m",Qc).call(At,0),0n,0n),new At(!0,hn(At,dn,"m",Qc).call(At,0),0n,0n);var eP=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Ts(n){if(ni(!!n,39018),typeof n=="string"){let e=0,t=eP.exec(n);if(ni(!!t,46558,{timestamp:n}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}let i=new Date(n);return{seconds:Math.floor(i.getTime()/1e3),nanos:e}}return{seconds:yn(n.seconds),nanos:yn(n.nanos)}}function yn(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Wd(n){return typeof n=="string"?Ai.fromBase64String(n):Ai.fromUint8Array(n)}function ii(n,e){let t={typeString:n};return e&&(t.value=e),t}function bl(n,e){if(!qb(n))throw new De(xe.INVALID_ARGUMENT,"JSON must be an object");let t;for(let i in e)if(e[i]){let r=e[i].typeString,s="value"in e[i]?{value:e[i].value}:void 0,o=e[i].optional;if(!(i in n)){if(o)continue;t=`JSON missing required field: '${i}'`;break}let a=n[i];if(r&&typeof a!==r){t=`JSON field '${i}' must be a ${r}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${i}' field to equal '${s.value}'`;break}}if(t)throw new De(xe.INVALID_ARGUMENT,t);return!0}var Eb=-62135596800,Mb=1e6,xn=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),i=Math.floor((e-1e3*t)*Mb);return new n(t,i)}static fromInstant(e){if(!e||typeof e.vt!="bigint")throw new De(xe.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return n._fromEpochNanoseconds(e.vt)}static _fromEpochNanoseconds(e){let t,i;if(e>=0n)t=Number(e/1000000000n),i=Number(e%1000000000n);else{let r=e%1000000000n;r===0n?(t=Number(e/1000000000n),i=0):(t=Number(e/1000000000n-1n),i=Number(r+1000000000n))}return new n(t,i)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new De(xe.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new De(xe.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Eb)throw new De(xe.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new De(xe.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Mb}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new De(xe.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?Wt(this.nanoseconds,e.nanoseconds):Wt(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(bl(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Eb;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};xn._jsonSchemaVersion="firestore/timestamp/1.0",xn._jsonSchema={type:ii("string",xn._jsonSchemaVersion),seconds:ii("number"),nanoseconds:ii("number")};function tP(n){return(n?.mapValue?.fields||{}).__type__?.stringValue==="server_timestamp"}function Yb(n){let e=n.mapValue.fields.__previous_value__;return tP(e)?Yb(e):e}function ol(n){let e=Ts(n.mapValue.fields.__local_write_time__.timestampValue);return new xn(e.seconds,e.nanos)}var jb="__type__",Kb="__vector__",qd="value",nP="server_timestamp",Jb="__min__",ug="__max__",Hr="__regex__",Xd="pattern",$d="options",al="__oid__",Sl="__int__",Jo="__decimal128__",ws="__request_timestamp__",Yd="seconds",jd="increment",vf="__binary__",Nd={},Ct,ui;(ui=Ct||(Ct={})).xt="regexValue",ui.Dt="bsonObjectIdValue",ui.Nt="int32Value",ui.St="decimal128Value",ui.Ct="bsonTimestampValue",ui.Bt="bsonBinaryValue",ui.Qt="minKeyValue",ui.Ot="maxKeyValue",ui.Mt="maxValue",ui.qt="vectorValue",ui.Lt="serverTimestampValue",ui.Ut="regularMapValue";var wb={[Kb]:Ct.qt,[ug]:Ct.Mt,[nP]:Ct.Lt},Zb={[Hr]:Ct.xt,[al]:Ct.Dt,[Sl]:Ct.Nt,[Jo]:Ct.St,[ws]:Ct.Ct,[vf]:Ct.Bt,[Jb]:Ct.Qt,[ug]:Ct.Ot};function As(n){if("nullValue"in n)return 0;if("booleanValue"in n)return 2;if("integerValue"in n||"doubleValue"in n)return 3;if("timestampValue"in n)return 4;if("stringValue"in n)return 7;if("bytesValue"in n)return 8;if("referenceValue"in n)return 9;if("geoPointValue"in n)return 11;if("arrayValue"in n)return 13;if(!("mapValue"in n))return zt(28295,{value:n});switch((function(i){if(!i.mapValue?.fields)return Ct.Ut;let r=i.mapValue.fields,s=r[jb]?.stringValue;if(s&&wb[s])return wb[s];if(sl(r)===1){let o=Object.keys(r);return Zb[o[0]]??Ct.Ut}return Ct.Ut})(n)){case Ct.Lt:return 6;case Ct.Mt:return 9007199254740991;case Ct.qt:return 14;case Ct.xt:return 12;case Ct.Dt:return 10;case Ct.Nt:case Ct.St:return 3;case Ct.Ct:return 5;case Ct.Bt:return 8;case Ct.Qt:return 1;case Ct.Ot:return 16;default:return 15}}function Kd(n,e,t){if(n===e)return!0;let i=As(n);if(i!==As(e))return!1;switch(i){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return n.booleanValue===e.booleanValue;case 6:return ol(n).isEqual(ol(e));case 4:return(function(s,o){if(typeof s.timestampValue=="string"&&typeof o.timestampValue=="string"&&s.timestampValue.length===o.timestampValue.length)return s.timestampValue===o.timestampValue;let a=Ts(s.timestampValue),c=Ts(o.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 7:return n.stringValue===e.stringValue;case 8:return(function(s,o){return nS(s,o)===0})(n,e);case 9:return n.referenceValue===e.referenceValue;case 11:return(function(s,o){return yn(s.geoPointValue.latitude)===yn(o.geoPointValue.latitude)&&yn(s.geoPointValue.longitude)===yn(o.geoPointValue.longitude)})(n,e);case 3:return(function(s,o,a){if(Is(s)&&Is(o))return eS(s,o)===0;if("integerValue"in s&&"integerValue"in o||Zd(s)&&Zd(o))return ll(s)===ll(o);let c,l;return!("doubleValue"in s)||!("doubleValue"in o)?!1:(c=yn(s.doubleValue),l=yn(o.doubleValue),c===l?Gd(c)===Gd(l):!!(a===void 0||a.kt)&&isNaN(c)&&isNaN(l))})(n,e,t);case 13:return Gb(n.arrayValue.values||[],e.arrayValue.values||[],(r,s)=>Kd(r,s,t));case 14:case 15:return(function(s,o,a){let c=s.mapValue.fields||{},l=o.mapValue.fields||{};if(sl(c)!==sl(l))return!1;for(let u in c)if(c.hasOwnProperty(u)&&(l[u]===void 0||!Kd(c[u],l[u],a)))return!1;return!0})(n,e,t);case 5:return tS(n,e)===0;case 12:return iS(n,e)===0;case 10:return rS(n,e)===0;default:return zt(52216,{left:n})}}function cl(n,e){return(n.values||[]).find(t=>Kd(t,e))!==void 0}function Jd(n,e){if(n===e)return 0;let t=As(n),i=As(e);if(t!==i)return Wt(t,i);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return Wt(n.booleanValue,e.booleanValue);case 3:return U0(n,e);case 4:return Ab(n.timestampValue,e.timestampValue);case 6:return Ab(ol(n),ol(e));case 7:return rl(n.stringValue,e.stringValue);case 8:return nS(n,e);case 9:return(function(s,o){let a=s.split("/"),c=o.split("/");for(let l=0;l<a.length&&l<c.length;l++){let u=Wt(a[l],c[l]);if(u!==0)return u}return Wt(a.length,c.length)})(n.referenceValue,e.referenceValue);case 11:return(function(s,o){let a=Wt(yn(s.latitude),yn(o.latitude));return a!==0?a:Wt(yn(s.longitude),yn(o.longitude))})(n.geoPointValue,e.geoPointValue);case 13:return Ib(n.arrayValue,e.arrayValue);case 14:return(function(s,o){let a=s.fields||{},c=o.fields||{},l=a[qd]?.arrayValue,u=c[qd]?.arrayValue,h=Wt(l?.values?.length||0,u?.values?.length||0);return h!==0?h:Ib(l,u)})(n.mapValue,e.mapValue);case 15:return(function(s,o){if(s===Nd&&o===Nd)return 0;if(s===Nd)return 1;if(o===Nd)return-1;let a=s.fields||{},c=Object.keys(a),l=o.fields||{},u=Object.keys(l);c.sort(),u.sort();for(let h=0;h<c.length&&h<u.length;++h){let d=rl(c[h],u[h]);if(d!==0)return d;let m=Jd(a[c[h]],l[u[h]]);if(m!==0)return m}return Wt(c.length,u.length)})(n.mapValue,e.mapValue);case 5:return tS(n,e);case 12:return iS(n,e);case 10:return rS(n,e);default:throw zt(23264,{jt:t})}}function ll(n){let e;return e=Zd(n)?n.mapValue.fields[Sl].integerValue:n.integerValue||n.doubleValue,yn(e)}function Qb(n){return n.mapValue.fields[Jo].stringValue}function U0(n,e){if(Is(n)||Is(e))return eS(n,e);let t=ll(n),i=ll(e);return isNaN(t)?isNaN(i)?0:-1:isNaN(i)?1:Wt(t,i)}function eS(n,e){let t=Tb(n),i=Tb(e);return t.Pt()&&i.Pt()?0:t.isNaN()?i.isNaN()?0:-1:i.isNaN()?1:t.compareTo(i)}function Tb(n){return Is(n)?At.fromString(Qb(n)):At.fromNumber(ll(n))}function Ab(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Wt(n,e);let t=Ts(n),i=Ts(e),r=Wt(t.seconds,i.seconds);return r!==0?r:Wt(t.nanos,i.nanos)}function Ib(n,e){let t=n.values||[],i=e.values||[];for(let r=0;r<t.length&&r<i.length;++r){let s=Jd(t[r],i[r]);if(s!==void 0&&s!==0)return s}return Wt(t.length,i.length)}function tS(n,e){let t=n.mapValue.fields?.[ws].mapValue?.fields?.[Yd],i=e.mapValue.fields?.[ws].mapValue?.fields?.[Yd],r=n.mapValue.fields?.[ws].mapValue?.fields?.[jd],s=e.mapValue.fields?.[ws].mapValue?.fields?.[jd],o=U0(t,i);return o!==0?o:U0(r,s)}function Rb(n){if("bytesValue"in n)return{subtype:0,bytes:Wd(n.bytesValue)};let e=n.mapValue?.fields,t=e?.[vf],i=t?.bytesValue;if(!i)throw new Error("Received incorrect value for BsonBinaryData");let r=Wd(i).toUint8Array();if(r.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let s=r[0],o=r.slice(1);return{subtype:s,bytes:Ai.fromUint8Array(o)}}function nS(n,e){let t=Rb(n),i=Rb(e);return t.subtype!==i.subtype?t.subtype<i.subtype?-1:1:t.bytes.compareTo(i.bytes)}function iS(n,e){let t=n.mapValue.fields,i=t?.[Hr]?.mapValue?.fields?.[Xd]?.stringValue??"",r=t?.[Hr]?.mapValue?.fields?.[$d]?.stringValue??"",s=e.mapValue.fields,o=s?.[Hr]?.mapValue?.fields?.[Xd]?.stringValue??"",a=s?.[Hr]?.mapValue?.fields?.[$d]?.stringValue??"",c=rl(i,o);return c!==0?c:Wt(r,a)}function rS(n,e){return rl(n.mapValue.fields?.[al]?.stringValue??"",e.mapValue.fields?.[al]?.stringValue??"")}function Cb(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Is(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return sl(e)===1&&e[Jo]&&!!e[Jo].stringValue}function Zd(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return sl(e)===1&&e[Sl]?.integerValue!==void 0}function sS(n){return!!n&&"arrayValue"in n}function Pb(n){return!!n&&"nullValue"in n}function Nb(n){return!(!(function(t){return!!t&&"doubleValue"in t})(n)||!isNaN(Number(n.doubleValue)))||!(!Is(n)||Qb(n)!=="NaN")}function M0(n){return!!n&&"mapValue"in n}function el(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return xf(n.mapValue.fields,(t,i)=>e.mapValue.fields[t]=el(i)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=el(n.arrayValue.values[t]);return e}return{...n}}new Set(Object.values(Zb));var Qd=class{constructor(e,t){this.position=e,this.inclusive=t}};var ef=class{},Ii=class n extends ef{constructor(e,t,i){super(),this.field=e,this.op=t,this.value=i}static create(e,t,i){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,i):new F0(e,t,i):t==="array-contains"?new V0(e,i):t==="in"?new z0(e,i):t==="not-in"?new H0(e,i):t==="array-contains-any"?new G0(e,i):new n(e,t,i)}static createKeyFieldInFilter(e,t,i){return t==="in"?new k0(e,i):new B0(e,i)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Jd(t,this.value)):t!==null&&As(this.value)===As(t)&&this.matchesComparison(Jd(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return zt(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},ul=class n extends ef{constructor(e,t){super(),this.filters=e,this.op=t,this.Kt=null}static create(e,t){return new n(e,t)}matches(e){return(function(i){return i.op==="and"})(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Kt!==null||(this.Kt=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Kt}getFilters(){return Object.assign([],this.filters)}};var F0=class extends Ii{constructor(e,t,i){super(e,t,i),this.key=Cn.fromName(i.referenceValue)}matches(e){let t=Cn.comparator(e.key,this.key);return this.matchesComparison(t)}},k0=class extends Ii{constructor(e,t){super(e,"in",t),this.keys=oS("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},B0=class extends Ii{constructor(e,t){super(e,"not-in",t),this.keys=oS("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function oS(n,e){return(e.arrayValue?.values||[]).map(t=>Cn.fromName(t.referenceValue))}var V0=class extends Ii{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return sS(t)&&cl(t.arrayValue,this.value)}},z0=class extends Ii{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&cl(this.value.arrayValue,t)}},H0=class extends Ii{constructor(e,t){super(e,"not-in",t)}matches(e){if(cl(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!cl(this.value.arrayValue,t)}},G0=class extends Ii{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!sS(t)||!t.arrayValue.values)&&t.arrayValue.values.some(i=>cl(this.value.arrayValue,i))}};var Zo=class{constructor(e,t="asc"){this.field=e,this.dir=t}};var In=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new xn(0,0))}static max(){return new n(new xn(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var W0=class n{constructor(e,t){this.comparator=e,this.root=t||Gi.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Gi.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Gi.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let i=this.comparator(e,t.key);if(i===0)return t.value;i<0?t=t.left:i>0&&(t=t.right)}return null}indexOf(e){let t=0,i=this.root;for(;!i.isEmpty();){let r=this.comparator(e,i.key);if(r===0)return t+i.left.size;r<0?i=i.left:(t+=i.left.size+1,i=i.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,i)=>(e(t,i),!1))}toString(){let e=[];return this.inorderTraversal((t,i)=>(e.push(`${t}:${i}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new jo(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new jo(this.root,e,this.comparator,!1)}getReverseIterator(){return new jo(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new jo(this.root,e,this.comparator,!0)}},jo=class{constructor(e,t,i,r){this.isReverse=r,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?i(e.key,t):1,t&&r&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Gi=class n{constructor(e,t,i,r,s){this.key=e,this.value=t,this.color=i??n.RED,this.left=r??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,i,r,s){return new n(e??this.key,t??this.value,i??this.color,r??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,i){let r=this,s=i(e,r.key);return r=s<0?r.copy(null,null,null,r.left.insert(e,t,i),null):s===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,i)),r.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let i,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return n.EMPTY;i=r.right.min(),r=r.copy(i.key,i.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw zt(43730,{key:this.key,value:this.value});if(this.right.isRed())throw zt(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw zt(27949);return e+(this.isRed()?0:1)}};Gi.EMPTY=null,Gi.RED=!0,Gi.BLACK=!1;Gi.EMPTY=new class{constructor(){this.size=0}get key(){throw zt(57766)}get value(){throw zt(16141)}get color(){throw zt(16727)}get left(){throw zt(29726)}get right(){throw zt(36894)}copy(e,t,i,r,s){return this}insert(e,t,i){return new Gi(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var tf=class n{constructor(e){this.comparator=e,this.data=new W0(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,i)=>(e(t),!1))}forEachInRange(e,t){let i=this.data.getIteratorFrom(e[0]);for(;i.hasNext();){let r=i.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let i;for(i=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();i.hasNext();)if(!e(i.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new nf(this.data.getIterator())}getIteratorFrom(e){return new nf(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(i=>{t=t.add(i)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),i=e.data.getIterator();for(;t.hasNext();){let r=t.getNext().key,s=i.getNext().key;if(this.comparator(r,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},nf=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var rf=class n{constructor(e){this.fields=e,e.sort(Gr.comparator)}static empty(){return new n([])}unionWith(e){let t=new tf(Gr.comparator);for(let i of this.fields)t=t.add(i);for(let i of e)t=t.add(i);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Gb(this.fields,e.fields,(t,i)=>t.isEqual(i))}};var Ti=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let i=0;i<e.length-1;++i)if(t=(t.mapValue.fields||{})[e.get(i)],!M0(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=el(t)}setAll(e){let t=Gr.emptyPath(),i={},r=[];e.forEach((o,a)=>{if(!t.isImmediateParentOf(a)){let c=this.getFieldsMap(t);this.applyChanges(c,i,r),i={},r=[],t=a.popLast()}o?i[a.lastSegment()]=el(o):r.push(a.lastSegment())});let s=this.getFieldsMap(t);this.applyChanges(s,i,r)}delete(e){let t=this.field(e.popLast());M0(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Kd(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let i=0;i<e.length;++i){let r=t.mapValue.fields[e.get(i)];M0(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(i)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,i){xf(t,(r,s)=>e[r]=s);for(let r of i)delete e[r]}clone(){return new n(el(this.value))}};var hl=class n{constructor(e,t,i,r,s,o,a){this.key=e,this.documentType=t,this.version=i,this.readTime=r,this.createTime=s,this.data=o,this.documentState=a}static newInvalidDocument(e){return new n(e,0,In.min(),In.min(),In.min(),Ti.empty(),0)}static newFoundDocument(e,t,i,r){return new n(e,1,t,In.min(),i,r,0)}static newNoDocument(e,t){return new n(e,2,t,In.min(),In.min(),Ti.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,In.min(),In.min(),Ti.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(In.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ti.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ti.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=In.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var q0=class{constructor(e,t=null,i=[],r=[],s=null,o=null,a=null){this.path=e,this.collectionGroup=t,this.orderBy=i,this.filters=r,this.limit=s,this.startAt=o,this.endAt=a,this.zt=null}};function Db(n,e=null,t=[],i=[],r=null,s=null,o=null){return new q0(n,e,t,i,r,s,o)}var Qo=class{constructor(e,t=null,i=[],r=[],s=null,o="F",a=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=i,this.filters=r,this.limit=s,this.limitType=o,this.startAt=a,this.endAt=c,this.Wt=null,this.Gt=null,this.Jt=null,this.startAt,this.endAt}};function iP(n){return n.collectionGroup!==null}function rP(n){let e=vl(n);if(e.Wt===null){e.Wt=[];let t=new Set;for(let s of e.explicitOrderBy)e.Wt.push(s),t.add(s.field.canonicalString());let i=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let a=new tf(Gr.comparator);return o.filters.forEach(c=>{c.getFlattenedFilters().forEach(l=>{l.isInequality()&&(a=a.add(l.field))})}),a})(e).forEach(s=>{t.has(s.canonicalString())||s.isKeyField()||e.Wt.push(new Zo(s,i))}),t.has(Gr.keyField().canonicalString())||e.Wt.push(new Zo(Gr.keyField(),i))}return e.Wt}function sP(n){let e=vl(n);return e.Gt||(e.Gt=oP(e,rP(n))),e.Gt}function oP(n,e){if(n.limitType==="F")return Db(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(r=>{let s=r.dir==="desc"?"asc":"desc";return new Zo(r.field,s)});let t=n.endAt?new Qd(n.endAt.position,n.endAt.inclusive):null,i=n.startAt?new Qd(n.startAt.position,n.startAt.inclusive):null;return Db(n.path,n.collectionGroup,e,n.filters,n.limit,t,i)}}function X0(n,e){let t=n.filters.concat([e]);return new Qo(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function aS(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Gd(e)?"-0":e}}function Od(n){return{integerValue:""+n}}function aP(n,e,t){return(function(r){return typeof r=="number"&&Number.isInteger(r)&&!Gd(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER})(e)?Od(e):aS(n,e)}var ea=class{constructor(){this._=void 0}},sf=class extends ea{},$0=class extends ea{constructor(e){super(),this.elements=e}},Y0=class extends ea{constructor(e){super(),this.elements=e}},dl=class extends ea{constructor(e,t){super(),this.serializer=e,this.Ht=t}},j0=class extends dl{},K0=class extends dl{},J0=class extends dl{};var Z0=class{constructor(e,t){this.field=e,this.transform=t}},fl=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}},ta=class{},of=class extends ta{constructor(e,t,i,r=[]){super(),this.key=e,this.value=t,this.precondition=i,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}},af=class extends ta{constructor(e,t,i,r,s=[]){super(),this.key=e,this.data=t,this.fieldMask=i,this.precondition=r,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}},pl=class extends ta{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},cf=class extends ta{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var cP={asc:"ASCENDING",desc:"DESCENDING"},lP={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},uP={and:"AND",or:"OR"},Q0=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Ud(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Lb(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function hP(n,e){return Ud(n,e.toTimestamp())}function tl(n){return ni(!!n,49232),In.fromTimestamp((function(t){let i=Ts(t);return new xn(i.seconds,i.nanos)})(n))}function hg(n,e){return eg(n,e).canonicalString()}function eg(n,e){let t=(function(r){return new an(["projects",r.projectId,"databases",r.database])})(n).child("documents");return e===void 0?t:t.child(e)}function lf(n,e){return hg(n.databaseId,e.path)}function tg(n,e){let t=(function(r){let s=an.fromString(r);return ni(lS(s),10190,{key:s.toString()}),s})(e);if(t.get(1)!==n.databaseId.projectId)throw new De(xe.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new De(xe.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new Cn((function(r){return ni(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)})(t))}function Ob(n,e,t){return{name:lf(n,e),fields:t.value.mapValue.fields}}function dP(n,e){return"found"in e?(function(i,r){ni(!!r.found,43571),r.found.name,r.found.updateTime;let s=tg(i,r.found.name),o=tl(r.found.updateTime),a=r.found.createTime?tl(r.found.createTime):In.min(),c=new Ti({mapValue:{fields:r.found.fields}});return hl.newFoundDocument(s,o,a,c)})(n,e):"missing"in e?(function(i,r){ni(!!r.missing,3894),ni(!!r.readTime,22933);let s=tg(i,r.missing),o=tl(r.readTime);return hl.newNoDocument(s,o)})(n,e):zt(7234,{result:e})}function fP(n,e){let t;if(e instanceof of)t={update:Ob(n,e.key,e.value)};else if(e instanceof pl)t={delete:lf(n,e.key)};else if(e instanceof af)t={update:Ob(n,e.key,e.data),updateMask:yP(e.fieldMask)};else{if(!(e instanceof cf))return zt(16599,{Yt:e.type});t={verify:lf(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(i=>(function(s,o){let a=o.transform;if(a instanceof sf)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof $0)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof Y0)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof j0)return{fieldPath:o.field.canonicalString(),increment:a.Ht};if(a instanceof K0)return{fieldPath:o.field.canonicalString(),minimum:a.Ht};if(a instanceof J0)return{fieldPath:o.field.canonicalString(),maximum:a.Ht};throw zt(20930,{transform:o.transform})})(0,i))),e.precondition.isNone||(t.currentDocument=(function(r,s){return s.updateTime!==void 0?{updateTime:hP(r,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:zt(27497)})(n,e.precondition)),t}function pP(n,e){let t={structuredQuery:{}},i=e.path,r;e.collectionGroup!==null?(r=i,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=i.popLast(),t.structuredQuery.from=[{collectionId:i.lastSegment()}]),t.parent=(function(l,u){return hg(l.databaseId,u)})(n,r);let s=(function(l){if(l.length!==0)return cS(ul.create(l,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let o=(function(l){if(l.length!==0)return l.map(u=>(function(d){return{field:$o(d.field),direction:mP(d.dir)}})(u))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);let a=(function(l,u){return l.useProto3Json||$b(u)?u:{value:u}})(n,e.limit);return a!==null&&(t.structuredQuery.limit=a),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{Xt:t,parent:r}}function mP(n){return cP[n]}function gP(n){return lP[n]}function _P(n){return uP[n]}function $o(n){return{fieldPath:n.canonicalString()}}function cS(n){return n instanceof Ii?(function(t){if(t.op==="=="){if(Nb(t.value))return{unaryFilter:{field:$o(t.field),op:"IS_NAN"}};if(Pb(t.value))return{unaryFilter:{field:$o(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Nb(t.value))return{unaryFilter:{field:$o(t.field),op:"IS_NOT_NAN"}};if(Pb(t.value))return{unaryFilter:{field:$o(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:$o(t.field),op:gP(t.op),value:t.value}}})(n):n instanceof ul?(function(t){let i=t.getFilters().map(r=>cS(r));return i.length===1?i[0]:{compositeFilter:{op:_P(t.op),filters:i}}})(n):zt(54877,{filter:n})}function yP(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function lS(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}function uS(n){return!!n&&typeof n._toProto=="function"&&n._protoValueType==="ProtoValue"}function dg(n){return new Q0(n,!0)}var ng=class{},ig=class extends ng{constructor(e,t,i,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=i,this.serializer=r,this.Zt=!1}er(){if(this.Zt)throw new De(xe.FAILED_PRECONDITION,"The client has already been terminated.")}be(e,t,i,r){return this.er(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.be(e,eg(t,i),r,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===xe.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new De(xe.UNKNOWN,s.toString())})}ve(e,t,i,r,s){return this.er(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.ve(e,eg(t,i),r,o,a,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===xe.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new De(xe.UNKNOWN,o.toString())})}terminate(){this.Zt=!0,this.connection.terminate()}};async function fg(n,e){let t=vl(n),i={writes:e.map(r=>fP(t.serializer,r))};await t.be("Commit",t.serializer.databaseId,an.emptyPath(),i)}async function hS(n,e){let t=vl(n),i={documents:e.map(a=>lf(t.serializer,a))},r=await t.ve("BatchGetDocuments",t.serializer.databaseId,an.emptyPath(),i,e.length),s=new Map;r.forEach(a=>{let c=dP(t.serializer,a);s.set(c.key.toString(),c)});let o=[];return e.forEach(a=>{let c=s.get(a.toString());ni(!!c,55234,{key:a}),o.push(c)}),o}async function xP(n,e){let t=vl(n),{Xt:i,parent:r}=pP(t.serializer,sP(e));return(await t.ve("RunQuery",t.serializer.databaseId,r,{structuredQuery:i.structuredQuery})).filter(s=>!!s.document).map(s=>(function(a,c,l){let u=tg(a,c.name),h=tl(c.updateTime),d=c.createTime?tl(c.createTime):In.min(),m=new Ti({mapValue:{fields:c.fields}}),g=hl.newFoundDocument(u,h,d,m);return l?g.setHasCommittedMutations():g})(t.serializer,s.document,void 0))}var dS="ComponentProvider",nl=new Map;function El(n){if(n._terminated)throw new De(xe.FAILED_PRECONDITION,"The client has already been terminated.");if(!nl.has(n)){il(dS,"Initializing Datastore");let e=(function(s){return new L0(s)})((function(s,o,a,c,l){return new R0(s,o,a,l.host,l.ssl,l.experimentalForceLongPolling,l.experimentalAutoDetectLongPolling,Xb(l.experimentalLongPollingOptions),l.useFetchStreams,l.isUsingEmulator,c,l._customHeaders,l.grpcFlowControlWindow)})(n._databaseId,n.app.options.appId||"",n._persistenceKey,n.app.options.apiKey,n._freezeSettings())),t=dg(n._databaseId),i=(function(s,o,a,c){return new ig(s,o,a,c)})(n._authCredentials,n._appCheckCredentials,e,t);nl.set(n,i)}return nl.get(n)}var vP=1048576,fS="firestore.googleapis.com",Ub=!0,uf=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new De(xe.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=fS,this.ssl=Ub}else this.host=e.host,this.ssl=e.ssl??Ub;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<vP)throw new De(xe.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if((function(i,r,s,o){if(r===!0&&o===!0)throw new De(xe.INVALID_ARGUMENT,`${i} and ${s} cannot be used together.`)})("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Xb(e.experimentalLongPollingOptions??{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new De(xe.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new De(xe.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new De(xe.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new De(xe.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(i,r){return i.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(i,r){if(i===r)return!0;if(!i||!r)return!1;let s=Object.keys(i),o=Object.keys(r);if(s.length!==o.length)return!1;for(let a of s)if(i[a]!==r[a])return!1;return!0})(this._customHeaders,e._customHeaders)}},Rs=class{constructor(e,t,i,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=i,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new uf({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new De(xe.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new De(xe.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new uf(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(i){if(!i)return new w0;switch(i.type){case"firstParty":return new I0(i.sessionIndex||"0",i.iamToken||null,i.authTokenFactory||null);case"provider":return i.client;default:throw new De(xe.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let i=nl.get(t);i&&(il(dS,"Removing Datastore"),nl.delete(t),i.terminate())})(this),Promise.resolve()}};function pg(n,e){let t=typeof n=="object"?n:Gm(),i=typeof n=="string"?n:e||"(default)",r=ad(t,"firestore/lite").getImmediate({identifier:i});if(!r._initialized){let s=rv("firestore");s&&pS(r,...s)}return r}function pS(n,e,t,i={}){n=ua(n,Rs);let r=Bo(e),s=n._getSettings(),o={...s,emulatorOptions:n._getEmulatorOptions()},a=`${e}:${t}`;r&&Tm(`https://${a}`),s.host!==fS&&s.host!==a&&Vb("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let c={...s,host:a,ssl:r,emulatorOptions:i};if(!ar(c,o)&&(n._setSettings(c),i.mockUserToken)){let l,u;if(typeof i.mockUserToken=="string")l=i.mockUserToken,u=Rn.MOCK_USER;else{l=ov(i.mockUserToken,n._app?.options.projectId);let h=i.mockUserToken.sub||i.mockUserToken.user_id;if(!h)throw new De(xe.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");u=new Rn(h)}n._authCredentials=new T0(new Fd(l,u))}}var dr=class n{constructor(e,t,i){this.converter=t,this._query=i,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},cn=class n{constructor(e,t,i){this.converter=t,this._key=i,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ur(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,i){if(bl(t,n._jsonSchema))return new n(e,i||null,new Cn(an.fromString(t.referencePath)))}};cn._jsonSchemaVersion="firestore/documentReference/1.0",cn._jsonSchema={type:ii("string",cn._jsonSchemaVersion),referencePath:ii("string")};var ur=class n extends dr{constructor(e,t,i){super(e,t,(function(s){return new Qo(s)})(i)),this._path=i,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new cn(this.firestore,null,new Cn(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function mg(n,e,...t){if(n=Yn(n),Wb("collection","path",e),n instanceof Rs){let i=an.fromString(e,...t);return vb(i),new ur(n,null,i)}{if(!(n instanceof cn||n instanceof ur))throw new De(xe.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let i=n._path.child(an.fromString(e,...t));return vb(i),new ur(n.firestore,null,i)}}function bf(n,e,...t){if(n=Yn(n),arguments.length===1&&(e=P0.newId()),Wb("doc","path",e),n instanceof Rs){let i=an.fromString(e,...t);return xb(i),new cn(n,null,new Cn(i))}{if(!(n instanceof cn||n instanceof ur))throw new De(xe.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let i=n._path.child(an.fromString(e,...t));return xb(i),new cn(n.firestore,n instanceof ur?n.converter:null,new Cn(i))}}var Wi=class n{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new De(xe.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new n(Ai.fromBase64String(e),t)}catch(i){throw new De(xe.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+i)}}static fromUint8Array(e,t=0){return new n(Ai.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:n._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(bl(e,n._jsonSchema)){let t=e.subtype??0;return n.fromBase64String(e.bytes,t)}}};Wi._jsonSchemaVersion="firestore/bytes/1.0",Wi._jsonSchema={type:ii("string",Wi._jsonSchemaVersion),bytes:ii("string"),subtype:{...ii("number"),optional:!0}};var ml=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new De(xe.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Gr(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var na=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};var ia=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};var ra=class{constructor(e){this.stringValue=e,this.value=At.fromString(e)}isEqual(e){return!(!this.value.Pt()||!e.value.Pt())||this.value.compareTo(e.value)===0}toJSON(){return{rr:{stringValue:this.stringValue}}}};var sa=class{constructor(e){this._methodName=e}};var hr=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new De(xe.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new De(xe.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Wt(this._lat,e._lat)||Wt(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(bl(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};hr._jsonSchemaVersion="firestore/geoPoint/1.0",hr._jsonSchema={type:ii("string",hr._jsonSchemaVersion),latitude:ii("number"),longitude:ii("number")};var oa=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};var Cs=class n{constructor(){this.type="MaxKey"}static instance(){return n.MAX_KEY_VALUE_INSTANCE||(n.MAX_KEY_VALUE_INSTANCE=new n),n.MAX_KEY_VALUE_INSTANCE}};Cs.MAX_KEY_VALUE_INSTANCE=null;var Ps=class n{constructor(){this.type="MinKey"}static instance(){return n.MIN_KEY_VALUE_INSTANCE||(n.MIN_KEY_VALUE_INSTANCE=new n),n.MIN_KEY_VALUE_INSTANCE}};Ps.MIN_KEY_VALUE_INSTANCE=null;var aa=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};var qi=class n{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(i,r){if(i.length!==r.length)return!1;for(let s=0;s<i.length;++s)if(i[s]!==r[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(bl(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new n(e.vectorValues);throw new De(xe.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};qi._jsonSchemaVersion="firestore/vectorValue/1.0",qi._jsonSchema={type:ii("string",qi._jsonSchemaVersion),vectorValues:ii("object")};var bP=/^__.*__$/,rg=class{constructor(e,t,i){this.data=e,this.fieldMask=t,this.fieldTransforms=i}toMutation(e,t){return this.fieldMask!==null?new af(e,this.data,this.fieldMask,t,this.fieldTransforms):new of(e,this.data,t,this.fieldTransforms)}};function mS(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw zt(40011,{dataSource:n})}}var sg=class n{constructor(e,t,i,r,s,o){this.settings=e,this.databaseId=t,this.serializer=i,this.ignoreUndefinedProperties=r,s===void 0&&this.validatePath(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),i=this.contextWith({path:t,arrayElement:!1});return i.validatePathSegment(e),i}childContextForFieldPath(e){let t=this.path?.child(e),i=this.contextWith({path:t,arrayElement:!1});return i.validatePath(),i}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return hf(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(mS(this.dataSource)&&bP.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},og=class{constructor(e,t,i){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=i||dg(e)}createContext(e,t,i,r=!1){return new sg({dataSource:e,methodName:t,targetDoc:i,path:Gr.emptyPath(),arrayElement:!1,hasConverter:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function gg(n){let e=n._freezeSettings(),t=dg(n._databaseId);return new og(n._databaseId,!!e.ignoreUndefinedProperties,t)}function gS(n,e,t,i,r,s={}){let o=n.createContext(s.merge||s.mergeFields?2:0,e,t,r);vS("Data must be an object, but it was:",o,i);let a=_S(i,o),c,l;if(s.merge)c=new rf(o.fieldMask),l=o.fieldTransforms;else if(s.mergeFields){let u=[];for(let h of s.mergeFields){let d=Sf(e,h,t);if(!o.contains(d))throw new De(xe.INVALID_ARGUMENT,`Field '${d}' is specified in your field mask but missing from your input data.`);wP(u,d)||u.push(d)}c=new rf(u),l=o.fieldTransforms.filter(h=>c.covers(h.field))}else c=null,l=o.fieldTransforms;return new rg(new Ti(a),c,l)}var ag=class n extends sa{_toFieldTransform(e){return new Z0(e.path,new sf)}isEqual(e){return e instanceof n}};function SP(n,e,t,i=!1){return _g(t,n.createContext(i?4:3,e))}function _g(n,e,t){if(xS(n=Yn(n)))return vS("Unsupported field value:",e,n),_S(n,e);if(n instanceof sa)return(function(r,s){if(!mS(s.dataSource))throw s.createError(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.createError(`${r._methodName}() is not currently supported inside arrays`);let o=r._toFieldTransform(s);o&&s.fieldTransforms.push(o)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(r,s){let o=[],a=0;for(let c of r){let l=_g(c,s.childContextForArray(a));l==null&&(l={nullValue:"NULL_VALUE"}),o.push(l),a++}return{arrayValue:{values:o}}})(n,e)}return(function(r,s,o){if((r=Yn(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return aP(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let a=xn.fromDate(r);return{timestampValue:Ud(s.serializer,a)}}if(r instanceof xn){let a=new xn(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Ud(s.serializer,a)}}if(yS(r)){let a=xn.fromInstant(r),c=new xn(a.seconds,1e3*Math.floor(a.nanoseconds/1e3));return{timestampValue:Ud(s.serializer,c)}}if(r instanceof hr)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Wi)return r.subtype===0?{bytesValue:Lb(s.serializer,r._byteString)}:(function(c,l){let u=l.toUint8Array(),h=new Uint8Array(u.length+1);return h[0]=l.subtype,h.set(u,1),{mapValue:{fields:{[vf]:{bytesValue:Lb(c,Ai.fromUint8Array(h))}}}}})(s.serializer,r);if(r instanceof cn){let a=s.databaseId,c=r.firestore._databaseId;if(!c.isEqual(a))throw s.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${a.projectId}/${a.database}`);return{referenceValue:hg(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof qi)return(function(c,l){let u=c instanceof qi?c.toArray():c;return{mapValue:{fields:{[jb]:{stringValue:Kb},[qd]:{arrayValue:{values:u.map(d=>{if(typeof d!="number")throw l.createError("VectorValues must only contain numeric values.");return aS(l.serializer,d)})}}}}}})(r,s);if(r instanceof aa)return(function(c){return{mapValue:{fields:{[Hr]:{mapValue:{fields:{[Xd]:{stringValue:c.pattern},[$d]:{stringValue:c.options}}}}}}}})(r);if(r instanceof na)return(function(c){return{mapValue:{fields:{[al]:{stringValue:c.value}}}}})(r);if(r instanceof oa)return(function(c){return{mapValue:{fields:{[Sl]:Od(c.value)}}}})(r);if(r instanceof ra)return(function(c){return{mapValue:{fields:{[Jo]:{stringValue:c.stringValue}}}}})(r);if(r instanceof ia)return(function(c){return{mapValue:{fields:{[ws]:{mapValue:{fields:{[Yd]:Od(c.seconds),[jd]:Od(c.increment)}}}}}}})(r);if(r instanceof Ps)return(function(){return{mapValue:{fields:{[Jb]:{nullValue:"NULL_VALUE"}}}}})();if(r instanceof Cs)return(function(){return{mapValue:{fields:{[ug]:{nullValue:"NULL_VALUE"}}}}})();if(uS(r))return r._toProto(s.serializer);throw s.createError(`Unsupported field value: ${yf(r)}`)})(n,e)}function _S(n,e){let t={};return(function(r){for(let s in r)if(Object.prototype.hasOwnProperty.call(r,s))return!1;return!0})(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):xf(n,(i,r)=>{let s=_g(r,e.childContextForField(i));s!=null&&(t[i]=s)}),{mapValue:{fields:t}}}function yS(n){if(typeof n!="object"||n===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&n instanceof Temporal.Instant)return!0;let e=n;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.vt=="bigint"}function xS(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof xn||n instanceof hr||n instanceof Wi||n instanceof cn||n instanceof sa||n instanceof qi||n instanceof Ps||n instanceof Cs||n instanceof oa||n instanceof ra||n instanceof aa||n instanceof na||n instanceof ia||yS(n)||uS(n))}function vS(n,e,t){if(!xS(t)||!qb(t)){let i=yf(t);throw i==="an object"?e.createError(n+" a custom object"):e.createError(n+" "+i)}}function Sf(n,e,t){if((e=Yn(e))instanceof ml)return e._internalPath;if(typeof e=="string")return MP(n,e);throw hf("Field path arguments must be of type string or ",n,!1,void 0,t)}var EP=new RegExp("[~\\*/\\[\\]]");function MP(n,e,t){if(e.search(EP)>=0)throw hf(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new ml(...e.split("."))._internalPath}catch{throw hf(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function hf(n,e,t,i,r){let s=i&&!i.isEmpty(),o=r!==void 0,a=`Function ${e}() called with invalid data`;t&&(a+=" (via `toFirestore()`)"),a+=". ";let c="";return(s||o)&&(c+=" (found",s&&(c+=` in field ${i}`),o&&(c+=` in document ${r}`),c+=")"),new De(xe.INVALID_ARGUMENT,a+n+c)}function wP(n,e){return n.some(t=>t.isEqual(e))}var gl=class{constructor(e,t,i,r,s){this._firestore=e,this._userDataWriter=t,this._key=i,this._document=r,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new cn(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new _l(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(Sf("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},_l=class extends gl{data(){return super.data()}},df=class{constructor(e,t){this._docs=t,this.query=e}get docs(){return[...this._docs]}get size(){return this.docs.length}get empty(){return this.docs.length===0}forEach(e,t){this._docs.forEach(e,t)}};var yl=class{},ca=class extends yl{};function yg(n,e,...t){let i=[];e instanceof yl&&i.push(e),i=i.concat(t),(function(s){let o=s.filter(c=>c instanceof pf).length,a=s.filter(c=>c instanceof ff).length;if(o>1||o>0&&a>0)throw new De(xe.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(i);for(let r of i)n=r._apply(n);return n}var ff=class n extends ca{constructor(e,t,i){super(),this._field=e,this._op=t,this._value=i,this.type="where"}static _create(e,t,i){return new n(e,t,i)}_apply(e){let t=this._parse(e);return bS(e._query,t),new dr(e.firestore,e.converter,X0(e._query,t))}_parse(e){let t=gg(e.firestore);return(function(s,o,a,c,l,u,h){let d;if((function(x,_){if(typeof x=="number"&&isNaN(x)&&_!=="=="&&_!=="!="&&_!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(x===null&&_!=="=="&&_!=="!="&&_!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(h,u),l.isKeyField()){if(u==="array-contains"||u==="array-contains-any")throw new De(xe.INVALID_ARGUMENT,`Invalid Query. You can't perform '${u}' queries on documentId().`);if(u==="in"||u==="not-in"){kb(h,u);let g=[];for(let x of h)g.push(Fb(c,s,x));d={arrayValue:{values:g}}}else d=Fb(c,s,h)}else u!=="in"&&u!=="not-in"&&u!=="array-contains-any"||kb(h,u),d=SP(a,o,h,u==="in"||u==="not-in");return Ii.create(l,u,d)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};var pf=class n extends yl{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map(i=>i._parse(e)).filter(i=>i.getFilters().length>0);return t.length===1?t[0]:ul.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(r,s){let o=r,a=s.getFlattenedFilters();for(let c of a)bS(o,c),o=X0(o,c)})(e._query,t),new dr(e.firestore,e.converter,X0(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var mf=class n extends ca{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new n(e,t)}_apply(e){let t=(function(r,s,o){if(r.startAt!==null)throw new De(xe.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(r.endAt!==null)throw new De(xe.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Zo(s,o)})(e._query,this._field,this._direction);return new dr(e.firestore,e.converter,(function(r,s){let o=r.explicitOrderBy.concat([s]);return new Qo(r.path,r.collectionGroup,o,r.filters.slice(),r.limit,r.limitType,r.startAt,r.endAt)})(e._query,t))}};function xg(n,e="asc"){let t=e,i=Sf("orderBy",n);return mf._create(i,t)}var gf=class n extends ca{constructor(e,t,i){super(),this.type=e,this._limit=t,this._limitType=i}static _create(e,t,i){return new n(e,t,i)}_apply(e){return new dr(e.firestore,e.converter,(function(i,r,s){return new Qo(i.path,i.collectionGroup,i.explicitOrderBy.slice(),i.filters.slice(),r,s,i.startAt,i.endAt)})(e._query,this._limit,this._limitType))}};function vg(n){return JC("limit",n),gf._create("limit",n,"F")}function Fb(n,e,t){if(typeof(t=Yn(t))=="string"){if(t==="")throw new De(xe.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!iP(e)&&t.indexOf("/")!==-1)throw new De(xe.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let i=e.path.child(an.fromString(t));if(!Cn.isDocumentKey(i))throw new De(xe.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${i}' is not because it has an odd number of segments (${i.length}).`);return Cb(n,new Cn(i))}if(t instanceof cn)return Cb(n,t._key);throw new De(xe.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${yf(t)}.`)}function kb(n,e){if(!Array.isArray(n)||n.length===0)throw new De(xe.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function bS(n,e){let t=(function(r,s){for(let o of r)for(let a of o.getFlattenedFilters())if(s.indexOf(a.op)>=0)return a.op;return null})(n.filters,(function(r){switch(r){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new De(xe.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new De(xe.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var cg=class{convertValue(e,t="none"){switch(As(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(Zd(e))return this.convertToInt32Value(e.mapValue);if(Is(e))return this.convertToDecimal128Value(e.mapValue)}return yn(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(Wd(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return Cs.instance();case 1:return Ps.instance();default:throw zt(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let i={};return xf(e,(r,s)=>{i[r]=this.convertValue(s,t)}),i}convertVectorValue(e){let t=e.fields?.[qd].arrayValue?.values?.map(i=>yn(i.doubleValue));return new qi(t)}convertToBsonObjectId(e){let t=e.fields?.[al]?.stringValue??"";return new na(t)}convertToBytesWithSubtype(e){let t=e.fields?.[vf],i=t?.bytesValue;if(!i)throw new Error("Received incorrect bytesValue for Bytes with subtype");let r=Wd(i).toUint8Array();if(r.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let s=r[0],o=r.slice(1);return new Wi(Ai.fromUint8Array(o),s)}convertToBsonTimestamp(e){let t=e.fields?.[ws],i=Number(t?.mapValue?.fields?.[Yd]?.integerValue),r=Number(t?.mapValue?.fields?.[jd]?.integerValue);return new ia(i,r)}convertToRegexValue(e){let t=e.fields?.[Hr]?.mapValue?.fields?.[Xd]?.stringValue??"",i=e.fields?.[Hr]?.mapValue?.fields?.[$d]?.stringValue??"";return new aa(t,i)}convertToInt32Value(e){let t=Number(e.fields?.[Sl]?.integerValue);return new oa(t)}convertToDecimal128Value(e){let t=e.fields?.[Jo]?.stringValue??"";return new ra(t)}convertGeoPoint(e){return new hr(yn(e.latitude),yn(e.longitude))}convertArray(e,t){return(e.values||[]).map(i=>this.convertValue(i,t))}convertServerTimestamp(e,t){switch(t){case"previous":let i=Yb(e);return i==null?null:this.convertValue(i,t);case"estimate":return this.convertTimestamp(ol(e));default:return null}}convertTimestamp(e){let t=Ts(e);return new xn(t.seconds,t.nanos)}convertDocumentKey(e,t){let i=an.fromString(e);ni(lS(i),9688,{name:e});let r=new zd(i.get(1),i.get(3)),s=new Cn(i.popFirst(5));return r.isEqual(t)||_f(`A document reference to ${s} refers to a different database (${r.projectId}/${r.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function SS(n,e,t){let i;return i=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,i}var xl=class extends cg{constructor(e){super(),this.firestore=e}convertBytes(e){return new Wi(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new cn(this.firestore,null,t)}};function bg(n){let e=El((n=ua(n,cn)).firestore),t=new xl(n.firestore);return hS(e,[n._key]).then(i=>{ni(i.length===1,15618);let r=i[0];return new gl(n.firestore,t,n._key,r.isFoundDocument()?r:null,n.converter)})}function Sg(n){(function(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new De(xe.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")})((n=ua(n,dr))._query);let e=El(n.firestore),t=new xl(n.firestore);return xP(e,n._query).then(i=>{let r=i.map(s=>new _l(n.firestore,t,s.key,s,n.converter));return n._query.limitType==="L"&&r.reverse(),new df(n,r)})}function Eg(n,e,t){let i=SS((n=ua(n,cn)).converter,e,t),r=gS(gg(n.firestore),"setDoc",n._key,i,n.converter!==null,t);return fg(El(n.firestore),[r.toMutation(n._key,fl.none())])}function Mg(n){return fg(El((n=ua(n,cn)).firestore),[new pl(n._key,fl.none())])}function wg(){return new ag("serverTimestamp")}var ES="4.21.0";(function(){Bb(`${Vo}_lite`),kr(new ci("firestore/lite",(e,{instanceIdentifier:t,options:i})=>{let r=e.getProvider("app").getImmediate(),s=new Rs(new kd(e.getProvider("auth-internal")),new Vd(r,e.getProvider("app-check-internal")),Hb(r,t),r);return i&&s._setSettings(i),s},"PUBLIC").setMultipleInstances(!0)),wi("firestore-lite",ES,""),wi("firestore-lite",ES,"esm2020")})();var Tg={apiKey:"AIzaSyCNopk3Q1HkbHhTiML53yUuyh8lUkt2h4U",projectId:"haksil-simulator",appId:"1:1039577455432:web:958ee2e8c02db47839317d"};var MS="haksil-board-key",wS={get:n=>{try{return localStorage.getItem(n)}catch{return null}},set:(n,e)=>{try{localStorage.setItem(n,e)}catch{}}},Ag=/KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|Line\/|everytime/i.test(navigator.userAgent);function TP(){let n=location.hash.match(/^#k=([\w-]{20,100})$/);return n?(wS.set(MS,n[1]),Ag||history.replaceState(null,"",location.pathname+location.search),n[1]):wS.get(MS)}var TS=n=>n.normalize("NFC").trim().replace(/\s+/g," "),AP=async n=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n.toLowerCase())))].map(e=>e.toString(16).padStart(2,"0")).join("");function AS({$:n,el:e,toast:t,serialize:i,view:r,showNow:s,resume:o,uploaded:a,current:c}){if(!Tg)return;let l=TP();if(!l)return;n("#board").hidden=n("#board-help").hidden=!1;try{localStorage.removeItem("haksil-board-author")}catch{}let u=Hm(Tg),h=y0(u,{persistence:v0}),d=pg(u),m=mg(d,"boards",l,"layouts"),g=n("#board-list"),x=n("#board-note"),_=n("#board-form"),f=_.querySelector("button"),E=n("#board-refresh"),P=[],w=T=>!!T.code?.includes("permission-denied"),N=T=>w(T)?"\uBAA9\uB85D\uC5D0 \uC811\uADFC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uACF5\uC720\uBC1B\uC740 \uC8FC\uC18C\uB85C \uB2E4\uC2DC \uC811\uC18D\uD574 \uC8FC\uC138\uC694.":"\uC5F0\uACB0\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uB124\uD2B8\uC6CC\uD06C\uB97C \uD655\uC778\uD55C \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.";function I(){let{id:T,title:R,edited:v,stash:k}=c(),B=(z,Q,X,ee)=>{let fe=e("button",{type:"button",onclick:ee},e("span",{textContent:z}),e("small",{textContent:Q}));return fe.setAttribute("aria-pressed",X),e("li",{},fe)},q=[B("\uD604\uC7AC \uD559\uC2E4 \uBC30\uCE58","\uAE30\uBCF8 \uBC30\uCE58",!v&&T==="now",s)];v&&q.push(B("\uC791\uC5C5 \uC911\uC778 \uBC30\uCE58",`\u2018${R}\u2019\uC5D0\uC11C \uBCC0\uACBD \xB7 \uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uB428`,!0,null)),k&&q.push(B(v?"\uC774\uC804 \uC791\uC5C5":"\uC791\uC5C5 \uC911\uC778 \uBC30\uCE58",`\u2018${k.o.title}\u2019\uC5D0\uC11C \uBCC0\uACBD \xB7 \uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uB428`,!1,o)),n("#board-here").replaceChildren(...q),g.querySelectorAll("[data-id]").forEach(z=>z.setAttribute("aria-pressed",!v&&z.dataset.id===T))}function p(T){let{title:R,data:v,uid:k,at:B}=T.data(),q=k===h.currentUser?.uid,z=B.toDate().toLocaleDateString("ko-KR",{month:"long",day:"numeric"}),Q=e("button",{type:"button",onclick:()=>{let ee=null;try{ee=JSON.parse(v)}catch{}r(ee,T.id,R)||t("\uC774 \uBC30\uCE58\uB294 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4")}},e("span",{textContent:R}),e("small",{textContent:q?`${z} \xB7 \uC774 \uAE30\uAE30\uC5D0\uC11C \uC62C\uB9BC`:z}));Q.dataset.id=T.id;let X=e("li",{},Q);return q&&X.append(e("button",{type:"button",className:"danger",textContent:"\uC0AD\uC81C",ariaLabel:`${R} \uC0AD\uC81C`,onclick:async()=>{if(confirm(`'${R}' \uBC30\uCE58\uB97C \uC0AD\uC81C\uD560\uAE4C\uC694? \uBAA8\uB4E0 \uC0AC\uC6A9\uC790\uC758 \uBAA9\uB85D\uC5D0\uC11C \uC0AD\uC81C\uB418\uBA70 \uBCF5\uAD6C\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.`))try{await Mg(bf(m,T.id)),await y()}catch(ee){t(N(ee))}}})),X}async function y(){x.textContent="\uBD88\uB7EC\uC624\uB294 \uC911",E.classList.add("spin");try{await h.authStateReady();let{docs:T}=await Sg(yg(m,xg("at","desc"),vg(100)));P=T.map(R=>R.data().title),g.replaceChildren(...T.map(p)),_.hidden=!1,x.textContent=T.length?"":"\uACF5\uC720\uB41C \uBC30\uCE58\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",I()}catch(T){x.textContent=N(T),_.hidden=w(T)}E.classList.remove("spin")}let b=T=>P.some(R=>TS(R).toLowerCase()===T.toLowerCase()),S=T=>{t(`'${T}'\uC740(\uB294) \uC774\uBBF8 \uC0AC\uC6A9 \uC911\uC778 \uC774\uB984\uC785\uB2C8\uB2E4`),_.title.focus()};return _.addEventListener("submit",async T=>{T.preventDefault();let R=TS(_.title.value);if(!R)return t("\uBC30\uCE58 \uC774\uB984\uC744 \uC785\uB825\uD574 \uC8FC\uC138\uC694");if(!c().edited)return t("\uBCC0\uACBD\uB41C \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uAC00\uAD6C\uB97C \uC62E\uAE34 \uB4A4 \uC62C\uB824\uC8FC\uC138\uC694");if(b(R))return S(R);f.disabled=!0;try{let v=(h.currentUser??(await x0(h)).user).uid,k=await AP(R),B=bf(m,k);try{await Eg(B,{title:R,data:i(),uid:v,at:wg()})}catch(q){if(w(q)&&(await bg(B)).exists())return await y(),S(R);throw q}_.title.value="",a(k,R),t(`'${R}' \uBC30\uCE58\uB97C \uBAA9\uB85D\uC5D0 \uC62C\uB838\uC2B5\uB2C8\uB2E4`),await y()}catch(v){t(N(v))}finally{f.disabled=!1}}),E.onclick=y,y(),{mark:I}}var Ke=n=>document.querySelector(n),qt=(n,e={},...t)=>{let i=Object.assign(document.createElement(n),e);return i.append(...t),i},Os=matchMedia("(max-width: 800px)"),IP=matchMedia("(pointer: coarse)").matches,RP=IP?{"3d":[["\uAC00\uAD6C \uB4DC\uB798\uADF8","\uC774\uB3D9"],["\uAC00\uAD6C \uB450 \uBC88 \uD0ED","90\xB0 \uD68C\uC804"],["\uBE48 \uACF3 \uB4DC\uB798\uADF8","\uC2DC\uC810 \uD68C\uC804"],["\uB450 \uC190\uAC00\uB77D \uB4DC\uB798\uADF8","\uC2DC\uC810 \uC774\uB3D9"],["\uB450 \uC190\uAC00\uB77D \uBC8C\uB9AC\uAE30","\uD655\uB300\xB7\uCD95\uC18C"]],plan:[["\uAC00\uAD6C \uB4DC\uB798\uADF8","\uC774\uB3D9"],["\uAC00\uAD6C \uB450 \uBC88 \uD0ED","90\xB0 \uD68C\uC804"],["\uBE48 \uACF3 \uB4DC\uB798\uADF8","\uD654\uBA74 \uC774\uB3D9"],["\uB450 \uC190\uAC00\uB77D \uBC8C\uB9AC\uAE30","\uD655\uB300\xB7\uCD95\uC18C"]],eye:[["\uBE48 \uACF3 \uB4DC\uB798\uADF8","\uB458\uB7EC\uBCF4\uAE30"],["\uBC14\uB2E5 \uD0ED","\uADF8 \uC790\uB9AC\uB85C \uC774\uB3D9"],["\uC67C\uCABD \uC870\uC774\uC2A4\uD2F1","\uAC77\uAE30"],["\uAC00\uAD6C \uB4DC\uB798\uADF8","\uC774\uB3D9"]]}:{"3d":[["\uAC00\uAD6C \uB4DC\uB798\uADF8","\uC774\uB3D9"],["\uAC00\uAD6C \uB354\uBE14\uD074\uB9AD","90\xB0 \uD68C\uC804"],["\uBE48 \uACF3 \uB4DC\uB798\uADF8","\uC2DC\uC810 \uD68C\uC804"],["Shift + \uBE48 \uACF3 \uB4DC\uB798\uADF8","\uC2DC\uC810 \uC774\uB3D9"],["\uC2A4\uD06C\uB864","\uD655\uB300\xB7\uCD95\uC18C"]],plan:[["\uAC00\uAD6C \uB4DC\uB798\uADF8","\uC774\uB3D9"],["\uAC00\uAD6C \uB354\uBE14\uD074\uB9AD","90\xB0 \uD68C\uC804"],["\uBE48 \uACF3 \uB4DC\uB798\uADF8","\uD654\uBA74 \uC774\uB3D9"],["\uC2A4\uD06C\uB864","\uD655\uB300\xB7\uCD95\uC18C"]],eye:[["\uBE48 \uACF3 \uB4DC\uB798\uADF8","\uB458\uB7EC\uBCF4\uAE30"],["\uBC14\uB2E5 \uD074\uB9AD","\uADF8 \uC790\uB9AC\uB85C \uC774\uB3D9"],["\uBC29\uD5A5\uD0A4 \xB7 \uC2A4\uD06C\uB864","\uAC77\uAE30"],["\uAC00\uAD6C \uB4DC\uB798\uADF8","\uC774\uB3D9"]]},CP=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD"],US="haksil-layout-v2",PP="haksil-layout-v1",Tf=1,FS=n=>n.map(e=>({...e,id:Tf++})),_a=()=>({items:FS(cm),carpet:"navy",molding:"01",decor:!0}),et,Nt=null,fa=[],fr=(n,e,t,i)=>Number.isFinite(+n)?Math.min(t,Math.max(e,+n)):i;function NP(n){return n.type!=="mattress"||!n.fold||n.ply===3?n:{...n,ply:3,...n.fold==="closed"?{w:Math.round(n.w*20/3)/10}:{},...n.estH?{h:n.fold==="open"?15:45}:{}}}function ya(n){if(!n||!Array.isArray(n.items))return null;let e=n.items.slice(0,80).filter(t=>t&&Object.hasOwn(ms,t.type)).map(NP).map(t=>({type:t.type,name:String(t.name??"\uAC00\uAD6C").slice(0,30),w:fr(t.w,5,400,50),d:fr(t.d,5,400,50),h:fr(t.h,5,260,50),x:fr(t.x,0,Ie.w,300),z:fr(t.z,0,Ie.d,150),rot:fr(t.rot,0,359,0),est:!!t.est,added:!!t.added,...Number.isFinite(t.alt)?{alt:fr(t.alt,5,260,33)}:{},...["open","closed"].includes(t.fold)?{fold:t.fold,ply:3,dir:Math.sign(fr(t.dir,-1,1,1))}:{},...t.estH?{estH:!0}:{},.../^#[0-9a-f]{6}$/i.test(t.color)?{color:t.color}:{}}));return{items:FS(e),carpet:Do.some(([t])=>t===n.carpet)?n.carpet:"navy",molding:Sc.some(([t])=>t===n.molding)?n.molding:"01",decor:n.decor!==!1}}var Tl=n=>JSON.stringify({...n,items:n.items.map(({id:e,...t})=>t)}),DP=n=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0)))),XF=matchMedia("(prefers-reduced-motion: reduce)"),Pl=n=>{try{return n()}catch{return null}},kS=n=>Pl(()=>ya(JSON.parse(localStorage.getItem(n)))),BS=kS(US),Cg=BS?null:kS(PP),Pg=location.hash.startsWith("#p=")?Pl(()=>DP(location.hash.slice(3))):null;et=BS||_a();var Bs=n=>Tl(ya(JSON.parse(Tl(n)))),LP={..._a(),items:cm.map(n=>n.fold?{...n,w:100,h:30,x:n.x===160?155:255,z:251,rot:0,ply:2}:n)};Bs(et)===Tl(ya(LP))&&(et=_a());var Nl={id:"now",title:"\uD604\uC7AC \uD559\uC2E4 \uBC30\uCE58",json:Bs(_a())},VS="haksil-origin",Ng="haksil-stash",pr=Pl(()=>{let n=JSON.parse(localStorage.getItem(VS));return n.id!=="now"&&n.json?{...n,json:Tl(ya(JSON.parse(n.json)))}:null})??Nl,Xi=Pl(()=>{let{s:n,o:e}=JSON.parse(localStorage.getItem(Ng)),t=ya(n);return t&&{s:t,o:e}}),Hg=()=>Bs(et)!==pr.json,Dl=()=>JSON.stringify({s:et,o:pr});function Al({s:n,o:e}){et=n,pr=e.id==="now"?Nl:e,Tf=Math.max(Tf,...et.items.map(t=>t.id+1)),Xi&&Bs(Xi.s)===Bs(et)&&(Xi=null)}Cg&&fa.push(JSON.stringify({s:Cg,o:Nl}));var Cf=n=>{fa.push(n),fa.length>60&&fa.shift()},Ll=()=>Pl(()=>{localStorage.setItem(US,JSON.stringify(et)),localStorage.setItem(VS,JSON.stringify(pr)),Xi?localStorage.setItem(Ng,JSON.stringify(Xi)):localStorage.removeItem(Ng)}),Qt=n=>et.items.find(e=>e.id===n),_t=Ke("#view"),Dg=window.visualViewport,Il=()=>Dg?.scale>1.01;if(Dg){let n=()=>document.body.classList.toggle("page-zoomed",Il());Dg.addEventListener("resize",n),window.addEventListener("pageshow",n),n()}{let n,e;document.addEventListener("touchstart",i=>{n=i.touches.length===1&&!Il()&&!i.target.closest("#view, #stick, input:not([type=checkbox]), textarea")?i.touches[0]:null,n||(e=null)},{passive:!0});let t=()=>{n=e=null};document.addEventListener("touchmove",i=>{if(!n)return;let r=i.touches[0];(i.touches.length!==1||Math.hypot(r.clientX-n.clientX,r.clientY-n.clientY)>5)&&t()},{passive:!0}),document.addEventListener("touchcancel",t),document.addEventListener("touchend",i=>{if(!n||i.touches.length||Il()||!i.cancelable||i.defaultPrevented)return t();let{clientX:r,clientY:s}=n;n=null;let o=e&&i.timeStamp-e.time<400&&Math.hypot(r-e.x,s-e.y)<30;if(e={x:r,y:s,time:i.timeStamp},!o)return;i.preventDefault();let a=i.target.closest("button, summary, label.check");a&&a.id!=="reset"&&a.id!=="grip"&&a.click()},{passive:!1})}var Xr;try{Xr=new Gh({canvas:_t,antialias:!0})}catch(n){throw Ke("#nogl").hidden=!1,Ke("#loading").hidden=!0,n}Xr.outputColorSpace=fn;var Lg=matchMedia("(pointer: coarse)").matches||innerWidth<800,$r=Yx(Xr,{small:Lg,redraw:()=>Bn()}),OP=new vo(hm.map(([n,e])=>new he(n,e))),Gg=new tn(new Qa(OP),new go({color:"#c8641e",transparent:!0,opacity:.22,side:ai,depthWrite:!1}));Gg.rotation.x=Math.PI/2;Gg.position.y=2;var Ht=new Dn(42,1,5,5e3),jn=new Eo(-1,1,1,-1,1,3e3);jn.up.set(0,0,-1);var Pn=new bc(Ht,_t),Ri=new bc(jn,_t);Object.assign(Pn,{maxPolarAngle:Math.PI*.62,minDistance:10,maxDistance:2600});Pn.touches.TWO=Ri.touches.TWO=-1;Ri.enableRotate=!1;Ri.enabled=!1;Ri.mouseButtons.LEFT=Oi.PAN;Ri.touches.ONE=Ui.PAN;Ri.screenSpacePanning=!0;var Xt="3d",Vs=()=>Xt==="plan"?jn:Ht,Ol=()=>Xt==="plan"?Ri:Pn,xa=!1,Yr={yaw:0,pitch:0},Ls=[],zS=()=>{Ht.rotation.set(Yr.pitch,Yr.yaw,0,"YXZ"),Bn()},Og=()=>Math.min(Jt.at==="low"&&!Jt.moving?Jt.base:Jt.shown,_t.clientHeight*.55),Af=()=>Os.matches?54:0,HS=()=>_t.clientHeight-Jt.base>_t.clientWidth*1.05;function Wg(){let n=_t.clientHeight,e=HS()?1:0,t=new L(...e?[640,620,230]:[45,515,620]).normalize();Pn.target.set(Ie.w/2,85,Ie.d/2+10);let i=300,r=2600;for(let s=0;s<14;s++){let o=(i+r)/2;Ht.position.copy(Pn.target).addScaledVector(t,o),Ht.lookAt(Pn.target),Ht.updateMatrixWorld();let a=Math.tan(Ht.fov*Math.PI/360),c=!0;for(let l of[0,Ie.w])for(let u of[0,Ie.h])for(let h of[0,Ie.d]){let d=new L(l,u,h).applyMatrix4(Ht.matrixWorldInverse);(Math.abs(d.x/-d.z)>a*Ht.aspect*.97||Math.abs(d.y/-d.z)>a*(Af()?.97:.9)*(n-Og()-Af())/n)&&(c=!1)}c?r=o:i=o}Ht.position.copy(Pn.target).addScaledVector(t,r)}Pn.addEventListener("start",()=>{xa=!0});function GS(n){Xt=n,Pn.enabled=n==="3d",Ri.enabled=n==="plan",Ls.length=0;let e=Ie.w/2,t=Ie.d/2;n==="plan"?(jn.position.set(e,1e3,t),Ri.target.set(e,0,t),jn.zoom=1):n==="eye"?(Ht.fov=68,Ht.position.set(662,160,215),Object.assign(Yr,{yaw:1.35,pitch:-.26})):(Ht.fov=42,xa=!1,Wg()),WS(),n==="eye"?zS():Ol().update(),Ke("#hint").replaceChildren(...RP[n].flatMap(([i,r])=>[qt("dt",{textContent:i}),qt("dd",{textContent:r})])),Ke("#stick").hidden=n==="plan",document.querySelectorAll("[data-mode]").forEach(i=>i.setAttribute("aria-pressed",i.dataset.mode===n)),qg()}function qg(){let n=Ke(".seg [aria-pressed=true]"),e=Ke("#thumb");n&&(e.style.width=`${n.offsetWidth}px`,e.style.transform=`translateX(${n.offsetLeft}px)`)}function Xg(){let n=_t.clientWidth,e=_t.clientHeight,t=e-Og()-Af(),i=HS(),r=(Og()-Af())/2;Ht.aspect=n/e,Ht.setViewOffset(n,e,0,r,n,e),jn.up.set(i?-1:0,0,i?0:-1);let[s,o]=i?[Ie.d+110,Ie.w+100]:[Ie.w+(n<600?70:90),Ie.d+110],a=Math.max(s/n,o/t)/2;Object.assign(jn,{left:-n*a,right:n*a,top:e*a,bottom:-e*a}),jn.setViewOffset(n,e,0,r,n,e),Xt==="plan"&&Ri.update()}function WS(){let n=_t.clientWidth,e=_t.clientHeight;!n||!e||(Mf=0,$S(0),Xg(),Xt==="3d"&&!xa&&(Wg(),Pn.update()),qg(),Bn())}var ha=new Map,Ug=new zn,Fg=new zn,qS=new br;qS.add(Gg,Ug,Fg);var Ig=n=>n.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()});function UP(n){let e=new zn;e.userData.id=n.id;let t=(i,r,s,o,a,c)=>{let l=new tn(new tr(i,r,s));l.position.set(o,a+r/2,c),e.add(l)};if(n.type==="lowTable"||n.type==="desk"){t(n.w,5,n.d,0,n.h-5,0);for(let i of[-1,1])for(let r of[-1,1])t(7,n.h,7,i*(n.w/2-9),0,r*(n.d/2-8))}else t(n.w,n.h,n.d,0,0,0);return e}var Zt=new Map,Fs=new Map,XS=n=>Fs.get(n.id).some(e=>e.includes("\uACB9\uCE68"))?[]:Mx(n,et.items,Zt).filter(e=>e.cm>=1);function zs(){Zt=Nr(et.items),Fs=dm(et.items,Zt);for(let[t,i]of ha)Qt(t)||(Ig(i),ha.delete(t));for(let t of et.items){let i=`${t.type}|${t.w}|${t.d}|${t.h}`,r=ha.get(t.id);(!r||r.userData.key!==i)&&(r&&Ig(r),r=UP(t),r.userData.key=i,ha.set(t.id,r)),r.position.set(t.x,Zt.get(t.id).y,t.z),r.rotation.y=t.rot*Math.PI/180,r.updateMatrixWorld()}for(let t of[Ug,Fg])Ig(t),t.clear();let n=(t,i)=>{let r=new _o(new Ha(new tr(t.w+1.5,t.h+1.5,t.d+1.5)),new os({color:i,depthTest:!1}));r.position.set(t.x,Zt.get(t.id).y+t.h/2,t.z),r.rotation.y=t.rot*Math.PI/180,r.renderOrder=5,Ug.add(r)};for(let t of et.items)Fs.get(t.id).length&&t.id!==Nt&&n(t,"#d4351c");let e=Qt(Nt);if(e){n(e,Fs.get(e.id).length?"#d4351c":"#ffb000");let t=Zt.get(e.id).y+3,i=[];for(let s of XS(e))i.push(new L(s.from[0],t,s.from[1]),new L(s.to[0],t,s.to[1]));let r=new _o(new Ot().setFromPoints(i),new os({color:"#ffb000",depthTest:!1}));r.renderOrder=5,Fg.add(r)}Bn(),$r.update(et,Zt)}var Ml=Ke("#labels"),Ns=new L;function FP(){let n=[],e=(u,h,d,m,g,x)=>n.push([u,h,d,m,g,x]),t=Qt(Nt),i=_t.clientWidth<600;if(Xt==="plan"){for(let u of et.items)if(Zt.get(u.id).base===null){let h=Dr(u.id,Zt).filter(m=>m!==Nt).map(m=>Qt(m).name),d=i?u.name.replace(/^접이식 /,""):u.name;e(u.x,0,u.z,i&&h.length?`${d} +${h.length}`:[d,...h].join(" + "),u.id===Nt?"name on":"name")}e((Yt.x0+Yt.x1)/2,0,-16,"\uCE74\uD3AB 512cm","dim"),e((Yt.x1+Ie.w)/2,0,-16,"153cm","dim"),i?e((Yt.x1+Ie.w)/2,0,Ie.d+28,"\uC138\uB85C 306cm","dim"):e(Ie.w+24,0,110,"306cm","dim"),e(Ie.w-34,0,(_n.z0+_n.z1)/2+10,"\uBB38","dim"),e(14,0,125,"\uCC3D\uD2C0","dim"),e((An.x0+An.x1)/2,0,(An.z0+An.z1)/2,"\uC138\uBA74\uB300","dim");for(let u of Cr)e((u.x0+u.x1)/2,0,(u.z0+u.z1)/2,"\uAE30\uB465","dim");t&&Zt.get(t.id).base!==null&&e(t.x,0,t.z,t.name,"name on")}else t&&e(t.x,Zt.get(t.id).y+t.h+8,t.z,t.name,"name");if(t)for(let u of XS(t))e((u.from[0]+u.to[0])/2,Zt.get(t.id).y+3,(u.from[1]+u.to[1])/2,`${Math.round(u.cm)}`,"gap",u);for(;Ml.children.length>n.length;)Ml.lastChild.remove();for(;Ml.children.length<n.length;)Ml.append(qt("span"));let r=_t.clientWidth,s=_t.clientHeight,o=(u,h,d)=>(Ns.set(u,h,d).project(Vs()),[(Ns.x+1)/2*r,(1-Ns.y)/2*s]),a=n.map(([u,h,d,m,g,x],_)=>{let f=Ml.children[_];if(x){let[E,P]=o(x.from[0],h,x.from[1]),[w,N]=o(x.to[0],h,x.to[1]),I=x.name.replace(/^접이식 /,"");Math.max(Math.abs(E-w),Math.abs(P-N)*2.5)>I.length*12+44&&(m=`${I}\uAE4C\uC9C0 ${m}`)}return Ns.set(u,h,d).project(Vs()),f.className!==g&&(f.className=g),f.textContent!==m&&(f.textContent=m),f.hidden=Ns.z>1,{e:f,cls:g,x:(Ns.x+1)/2*r,y:(1-Ns.y)/2*s}}),c=["gap","name on","name","dim"],l=[];for(let u of a.filter(h=>!h.e.hidden).sort((h,d)=>c.indexOf(h.cls)-c.indexOf(d.cls))){let h=u.e.offsetWidth/2,d=u.e.offsetHeight/2;if(u.x<0||u.x>r||u.y<0||u.y>s){u.e.hidden=!0;continue}let m=Math.min(r-h-2,Math.max(h+2,u.x)),g=P=>l.every(w=>Math.abs(w.x-m)>=w.hw+h+1||Math.abs(w.y-P)>=w.hh+d+1),x=d*2+2,_=u.cls==="dim"?[0]:[0,-1,1,-2,2],f=u.cls==="gap"?0:_.find(P=>g(u.y+P*x));if(f===void 0&&u.cls==="dim"){u.e.hidden=!0;continue}let E=u.y+(f??0)*x;l.push({x:m,y:E,hw:h,hh:d}),u.e.style.transform=`translate(${m-h}px,${E-d}px)`}}var IS=new URLSearchParams(location.search).get("perf")==="1",RS,Rg=!1,CS=0;function Bn(){Rg||(Rg=!0,requestAnimationFrame(n=>{if(Rg=!1,$r.lit()){let e=Ft.still;if(Ft.still=!1,$S(e?0:Ft.level),Xr.autoClear=!0,$r.render(Vs(),Xt==="plan",e||++Ft.frame%[1,2,4,4][Ft.level]===0),Xr.autoClear=!1,Xr.render(qS,Vs()),e||kP(n),IS){let t=$r.complete();t&&(IS=!1),requestAnimationFrame(()=>{RS??=performance.now(),t&&va(`\uCCAB \uD654\uBA74 ${(RS/1e3).toFixed(2)}\uCD08 \xB7 \uCD5C\uC885 \uD654\uC9C8 ${(performance.now()/1e3).toFixed(2)}\uCD08`,1e4)})}}FP()}))}var Ft={level:0,last:0,slow:[],before:0,fixed:!1,still:!1,frame:0},Mf=0;function $S(n){let e=Math.min(devicePixelRatio,n<3?Lg?3:2:Lg?2:1.25);e!==Mf&&(Mf=e,Xr.setPixelRatio(Mf),Xr.setSize(_t.clientWidth,_t.clientHeight,!1))}function kP(n){let e=n-Ft.last;if(Ft.last=n,e<200?Ft.slow.push(e):Ft.slow.length=0,Ft.slow.length>=14){let t=Ft.slow.sort((i,r)=>i-r)[7];Ft.slow.length=0,Ft.level===3&&Ft.before&&t>Ft.before*.85&&(Ft.level=2,Ft.fixed=!0),Ft.before=0,!Ft.fixed&&t>27&&Ft.level<3&&(Ft.level++,Ft.before=t)}clearTimeout(CS),Ft.level&&(CS=setTimeout(()=>{Ft.still=!0,Bn()},220))}Pn.addEventListener("change",Bn);Ri.addEventListener("change",Bn);var YS=new L(0,1,0),Ul=new sc,PS=new he,jS=new pn,pa=new L,it=null,Ds=null,If=n=>{let e=_t.getBoundingClientRect();PS.set((n.clientX-e.left)/e.width*2-1,1-(n.clientY-e.top)/e.height*2),Ul.setFromCamera(PS,Vs())},KS=()=>{let n=Ul.intersectObjects([...ha.values()],!0)[0]?.object;for(;n&&!n.userData.id;)n=n.parent;return n?.userData.id??null};_t.addEventListener("pointerdown",n=>{if(it||!n.isPrimary||n.button!==0)return;If(n);let e=KS(),t=e,i=Qt(Nt);if(e&&i&&Xt==="plan"&&Dr(Nt,Zt).includes(e)&&Qt(e).w*Qt(e).d>i.w*i.d*.8&&(e=Nt),!e){it={id:null,sx:n.clientX,sy:n.clientY,pointer:n.pointerId};return}Ol().enabled=!1;let r=Qt(e),s=Zt.get(e).y,o=Ul.intersectObject(ha.get(t),!0)[0].point;it={id:e,picked:t,lift:Math.max(0,o.y-s),pointer:n.pointerId,dx:r.x-o.x,dz:r.z-o.z,before:Dl(),moved:!1,sx:n.clientX,sy:n.clientY,with:Dr(e,Zt)},_t.setPointerCapture(n.pointerId),ga(e)},{capture:!0});_t.addEventListener("pointermove",n=>{if(!it){n.pointerType==="mouse"&&(If(n),_t.style.cursor=KS()?"grab":"");return}if(!it.id||n.pointerId!==it.pointer||!it.moved&&Math.hypot(n.clientX-it.sx,n.clientY-it.sy)<4)return;If(n);let e=Qt(it.id),i=vx(e,r=>Ul.ray.intersectPlane(jS.set(YS,-(r+it.lift)),pa)&&{x:pa.x+it.dx,z:pa.z+it.dz},et.items,Zt,it.with);if(i){if(!it.moved){it.moved=!0;let r=new Set([it.id,...it.with]);et.items=[...et.items.filter(s=>!r.has(s.id)),...et.items.filter(s=>r.has(s.id))]}_t.style.cursor="grabbing",ks(e,i.x,i.z,it.with,!n.altKey),Nr(et.items).get(e.id).y!==i.y&&ks(e,i.x,i.z,it.with,!1),zs(),iE()}});var JS=n=>{if(!(!it||n.pointerId!==it.pointer)){if(it.id){if(Ol().enabled=Xt!=="eye",it.moved)Cf(it.before),Ll(),mr(),Ds=null;else if(n.type==="pointerup"){ga(it.picked);let e=Ds&&Ds.id===it.picked&&n.timeStamp-Ds.t<350&&Math.hypot(n.clientX-Ds.x,n.clientY-Ds.y)<30;Ds=e?null:{id:it.picked,t:n.timeStamp,x:n.clientX,y:n.clientY},e&&Rf(90)}}else Math.hypot(n.clientX-it.sx,n.clientY-it.sy)<5&&!it.many&&(Xt==="eye"&&!Qt(Nt)&&n.type==="pointerup"?(If(n),VP()):ga(null));it=null,_t.style.cursor=""}};_t.addEventListener("pointerup",JS);_t.addEventListener("pointercancel",JS);var NS=(n,e)=>n>42&&n<Ie.w-28&&e>28&&e<Ie.d-28&&![...et.items.filter(t=>Zt.get(t.id).y+t.h>125).map(t=>rr(Pr(t))),...Cr].some(t=>n>t.x0-16&&n<t.x1+16&&e>t.z0-16&&e<t.z1+16);function ZS(n,e){let t=Ht.position;NS(t.x+n,t.z)&&(t.x+=n),NS(t.x,t.z+e)&&(t.z+=e),Bn()}var $g=(n,e)=>{let t=Math.sin(Yr.yaw),i=Math.cos(Yr.yaw);ZS(-n*t+e*i,-n*i-e*t)},Rl=new Set,wl=0,qr={x:0,y:0};function QS(n){let e=Math.min(50,n-wl)/1e3,t=(...s)=>s.some(o=>Rl.has(o))?1:0;wl=n;let i=t("KeyW","ArrowUp")-t("KeyS","ArrowDown")-qr.y,r=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft")+qr.x;if(i||r)Ls.length=0,Xt==="eye"?$g(i*170*e,r*170*e):eE(r*420*e,i*420*e);else if(Ls.length){let s=Ls[0],o=Ht.position,a=s.x-o.x,c=s.z-o.z,l=Math.min(1,260*e/Math.hypot(a,c)),u=o.x,h=o.z;ZS(a*l,c*l),(l===1||u===o.x&&h===o.z)&&(Ls.length=0)}qr.x||qr.y||Xt==="eye"&&(Rl.size||Ls.length)?requestAnimationFrame(QS):wl=0}function eE(n,e){let t=Ol(),i=Vs().position,r=Xt==="plan"?Vs().up.clone():t.target.clone().sub(i).setY(0).normalize(),s=Math.max(-150,Math.min(Ie.w+150,t.target.x+r.x*e-r.z*n))-t.target.x,o=Math.max(-150,Math.min(Ie.d+150,t.target.z+r.z*e+r.x*n))-t.target.z;xa=!0,t.target.x+=s,t.target.z+=o,i.x+=s,i.z+=o,t.update(),Bn()}function BP(n){if(Xt==="plan")return jn.zoom=Math.max(.6,Math.min(8,jn.zoom*n)),jn.updateProjectionMatrix(),Bn();let e=Ht.position.clone().sub(Pn.target),t=Math.max(120,Math.min(2400,e.length()/n));xa=!0,Ht.position.copy(Pn.target).add(e.setLength(t)),Pn.update(),Bn()}var Yg=()=>{wl||(wl=performance.now(),requestAnimationFrame(QS))};function VP(){if(!Ul.ray.intersectPlane(jS.set(YS,0),pa))return;let n=Ht.position;Ls[0]={x:n.x+(pa.x-n.x)*.92,z:n.z+(pa.z-n.z)*.92},Yg()}var ma=new Map,Wr=null;_t.addEventListener("pointerdown",n=>{ma.set(n.pointerId,[n.clientX,n.clientY]),Wr=null,!(ma.size<2||!it)&&(it.id&&it.moved&&(Al(JSON.parse(it.before)),zs(),mr()),it.id&&(Ol().enabled=Xt!=="eye"),it={id:null,many:!0,sx:0,sy:0,pointer:it.pointer})});_t.addEventListener("pointermove",n=>{let e=ma.get(n.pointerId);if(!e)return;let t=n.clientX-e[0],i=n.clientY-e[1];if(e[0]=n.clientX,e[1]=n.clientY,it?.id)return;if(ma.size>1){let[s,o]=[...ma.values()],a={d:Math.hypot(s[0]-o[0],s[1]-o[1]),x:(s[0]+o[0])/2,y:(s[1]+o[1])/2};if(Wr){let c=a.x-Wr.x,l=a.y-Wr.y;if(Xt==="eye")$g((a.d-Wr.d)*.6+l*.8,-c*.8);else{let u=Xt==="plan"?(jn.right-jn.left)/_t.clientWidth/jn.zoom:2*Ht.position.distanceTo(Pn.target)*Math.tan(Ht.fov*Math.PI/360)/_t.clientHeight;BP(a.d/Wr.d),eE(-c*u,l*u*(Xt==="plan"?1:1.3))}}Wr=a;return}if(Xt!=="eye"||it?.many)return;let r=Ht.fov*Math.PI/180/_t.clientHeight;Yr.yaw+=t*r,Yr.pitch=Math.max(-1.35,Math.min(1.2,Yr.pitch+i*r)),zS()});for(let n of["pointerup","pointercancel"])addEventListener(n,e=>{ma.delete(e.pointerId),Wr=null});{let n=Ke("#stick"),e=n.firstElementChild,t=25,i=s=>{let o=n.getBoundingClientRect(),a=(s.clientX-o.left-o.width/2)/t,c=(s.clientY-o.top-o.height/2)/t,l=Math.max(1,Math.hypot(a,c));a/=l,c/=l,qr.x=Math.abs(a)<.12?0:a,qr.y=Math.abs(c)<.12?0:c,e.style.transform=`translate(${a*t}px,${c*t}px)`,Yg()},r=()=>{qr.x=qr.y=0,e.style.transform=""};n.addEventListener("pointerdown",s=>{s.preventDefault(),n.setPointerCapture(s.pointerId),i(s)}),n.addEventListener("pointermove",s=>{n.hasPointerCapture(s.pointerId)&&i(s)});for(let s of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(s,r)}_t.addEventListener("wheel",n=>{Xt==="eye"&&(n.preventDefault(),$g(-Math.sign(n.deltaY)*Math.min(14,Math.abs(n.deltaY)*.22),0))},{passive:!1});addEventListener("keyup",n=>Rl.delete(n.code));addEventListener("blur",()=>Rl.clear());function ks(n,e,t,i,r){let s=fm(n,e,t,et.items,r),o=s.x-n.x,a=s.z-n.z;for(let c of[n.id,...i]){let l=Qt(c);l.x+=o,l.z+=a}}function hi(n){Cf(Dl()),n(),zs(),Ll(),mr()}function ga(n){Nt!==n&&(Nt=n,Ke("#size").open=!1,zs(),mr())}function Ef(n,e){let t=Qt(Nt);t&&hi(()=>ks(t,t.x+n,t.z+e,Dr(t.id,Zt),!1))}function Rf(n){let e=Qt(Nt);e&&hi(()=>{let t=n*Math.PI/180,i=Math.cos(t),r=Math.sin(t),s=Dr(e.id,Zt);for(let o of s){let a=Qt(o),c=a.x-e.x,l=a.z-e.z;a.x=e.x+c*i+l*r,a.z=e.z-c*r+l*i,a.rot=(a.rot+n+360)%360}e.rot=(e.rot+n+360)%360,ks(e,e.x,e.z,s,!1)})}function kg(){Qt(Nt)&&hi(()=>{et.items=et.items.filter(n=>n.id!==Nt),Nt=null})}function tE(n){hi(()=>{let e={x:330,z:150,rot:0,...n,id:Tf++};Object.assign(e,fm(e,e.x,e.z,et.items,!1)),et.items.push(e),Nt=e.id}),Jt.go("low")}function nE(){let n=fa.pop();for(;n===Dl();)n=fa.pop();if(!n)return va("\uB418\uB3CC\uB9B4 \uC791\uC5C5\uC774 \uC5C6\uC2B5\uB2C8\uB2E4");Al(JSON.parse(n)),Qt(Nt)||(Nt=null),zs(),Ll(),mr()}addEventListener("keydown",n=>{if(n.target.matches("input, textarea, select"))return;if((n.metaKey||n.ctrlKey)&&n.key.toLowerCase()==="z")return n.preventDefault(),nE();if(Xt==="eye"&&CP.includes(n.code)&&!n.metaKey&&!n.ctrlKey&&(!Qt(Nt)||n.code.startsWith("Key")))return n.preventDefault(),Rl.add(n.code),Yg();if(!Qt(Nt)||n.metaKey||n.ctrlKey)return;let e=n.shiftKey?10:1,t={ArrowLeft:()=>Ef(-e,0),ArrowRight:()=>Ef(e,0),ArrowUp:()=>Ef(0,-e),ArrowDown:()=>Ef(0,e),KeyR:()=>Rf(n.shiftKey?15:90),Delete:kg,Backspace:kg,Escape:()=>ga(null)}[n.code];t&&(n.preventDefault(),t())});var zP=n=>n.added?["\uC0C8 \uAC00\uAD6C","new"]:n.est?["\uCD94\uC815","est"]:["\uC2E4\uCE21","real"];function mr(){let n=Qt(Nt);if(Ke("#idle").hidden=Ke("#hint").hidden=!!n,Ke("#picked").hidden=Ke("#size").hidden=!n,n){let e=(o,a,c="")=>qt("button",{type:"button",textContent:o,onclick:a,className:c});Ke("#picked-name").textContent=n.name;let t=[e("\uD68C\uC804",()=>Rf(90)),e("\uBCF5\uC81C",()=>{let{id:o,...a}=n;tE({...a,x:n.x+20,z:n.z+20})})];(n.type==="foldedTable"||n.type==="lowTable")&&t.push(e(n.type==="foldedTable"?"\uD3BC\uCE58\uAE30":"\uC811\uC5B4\uC11C \uC138\uC6B0\uAE30",()=>hi(()=>{Object.assign(n,Sx(n)),ks(n,n.x,n.z,[],!1)}))),n.fold&&t.push(e(n.fold==="open"?"\uC811\uAE30":"\uD3BC\uCE58\uAE30",()=>hi(()=>{Object.assign(n,Ex(n,et.items)),ks(n,n.x,n.z,[],!1)}))),Ke("#actions").replaceChildren(...t,e("\uC0AD\uC81C",kg,"danger"));let i=(o,a,c)=>{let l=qt("input",{type:"number",value:n[a],min:5,max:c,inputMode:"decimal"});return l.addEventListener("change",()=>{let u=fr(l.value||NaN,5,c,n[a]);hi(()=>{n[a]=u,a==="h"&&delete n.estH,ks(n,n.x,n.z,[],!1)})}),qt("label",{},o,l)},r=qt("input",{type:"text",value:n.name,maxLength:30,ariaLabel:"\uAC00\uAD6C \uC774\uB984"});r.addEventListener("change",()=>hi(()=>{n.name=r.value.trim()||n.name}));let s=[qt("div",{className:"nums"},i("\uAC00\uB85C","w",400),i("\uC138\uB85C","d",400),i("\uB192\uC774","h",260))];n.est&&s.push(qt("p",{className:"note"},"\uC601\uC0C1 \uAE30\uC900 \uCD94\uC815 \uCE58\uC218\uC785\uB2C8\uB2E4. ",e("\uC2E4\uCE21\uC73C\uB85C \uBCC0\uACBD",()=>hi(()=>{n.est=!1}),"link"))),n.estH&&s.push(qt("p",{className:"note"},"\uB450\uAED8\uB294 \uCD94\uC815\uAC12\uC785\uB2C8\uB2E4. \uC2E4\uCE21 \uD6C4 \uB192\uC774\uB97C \uC218\uC815\uD558\uC138\uC694.")),s.push(qt("div",{className:"row"},qt("label",{},"\uC774\uB984",r),e("15\xB0 \uD68C\uC804",()=>Rf(15)))),Ke("#size-body").replaceChildren(...s)}Ke("#list").replaceChildren(...et.items.map(e=>{let[t,i]=zP(e),r=qt("button",{type:"button",onclick:()=>{ga(e.id),Jt.go("low")}},qt("span",{textContent:e.name}),qt("small",{textContent:`${e.w}\xD7${e.d}\xD7${e.h}`}),qt("span",{textContent:t,className:`badge ${i}`}));return r.dataset.id=e.id,r.setAttribute("aria-pressed",e.id===Nt),qt("li",{},r)})),Ke("#moldings").replaceChildren(...Sc.map(([e,t])=>{let i=qt("button",{type:"button",title:`PVC \uB9C8\uAC10\uC7AC ${e}`,ariaLabel:`\uBAB0\uB529 ${e}\uBC88`,onclick:()=>hi(()=>{et.molding=e})});return i.style.background=t,i.setAttribute("aria-pressed",e===et.molding),i})),Ke("#moldname").textContent=`${et.molding}\uBC88`,Ke("#carpets").replaceChildren(...Do.map(([e,t,i,r])=>{let s=qt("button",{type:"button",title:t,ariaLabel:`\uCE74\uD3AB ${t}`,onclick:()=>hi(()=>{et.carpet=e})});return s.style.background=`rgb(${i.map((o,a)=>Math.round(o*.2+r[a]*.8))})`,s.setAttribute("aria-pressed",e===et.carpet),s})),Ke("#carpetname").textContent=Do.find(([e])=>e===et.carpet)[1],Ke("#count").textContent=`${et.items.length}\uAC1C`,Ke("#decor").checked=et.decor,jg?.mark(),iE()}function iE(){Qt(Nt)&&(Ke("#warn").textContent=Fs.get(Nt).join(" \xB7 ")),document.querySelectorAll("#list button").forEach(t=>t.classList.toggle("bad",!!Fs.get(+t.dataset.id)?.length));let e=[...Fs.values()].filter(t=>t.length).length;Ke("#status").textContent=e?`\uBC30\uCE58 \uD655\uC778 \uD544\uC694 ${e}\uAC1C`:Hg()?"\uC791\uC5C5 \uC911\uC778 \uBC30\uCE58":pr.title,Ke("#status").className=e?"bad":""}var Jt={shown:0,base:0,moving:!1,at:"low",go:n=>{Os.matches&&da(n)}},Us=Ke("#panel"),wf=()=>({low:Ke("#head").offsetHeight,half:Math.round(innerHeight*.52),high:Math.round(innerHeight*.92)});function rE(n,e){Jt.shown=n,Jt.moving=!e,Us.classList.toggle("moving",!e),document.body.style.setProperty("--sheet",`${n}px`),Xg(),Xt==="3d"&&!xa&&(Wg(),Pn.update()),Bn()}function da(n){Jt.at=n,Us.dataset.at=n,Ke("#grip").setAttribute("aria-expanded",n!=="low"),Os.matches?(Jt.base=124,rE(wf()[n],!0)):(Jt.shown=Jt.base=0,document.body.style.removeProperty("--sheet"),Xg(),Bn())}{let n=null,e=(i,r)=>{let s=wf(),o=["low","half","high"];return Math.abs(r)>.45?(r>0?o.find(c=>s[c]>i):o.findLast(c=>s[c]<i))??(r>0?"high":"low"):o.reduce((a,c)=>Math.abs(s[c]-i)<Math.abs(s[a]-i)?c:a)},t=()=>{n?.on&&da(e(Jt.shown,n.v)),n=null};Us.addEventListener("touchstart",i=>{if(Il()||i.touches.length!==1)return t();if(Os.matches&&Ke("#head").contains(i.target)){let r=i.touches[0];n={x:r.clientX,y:r.clientY,from:Jt.shown,on:!1,ly:r.clientY,lt:i.timeStamp,v:0}}},{passive:!0}),Us.addEventListener("touchmove",i=>{if(!n)return;if(Il()||i.touches.length!==1)return t();let r=i.touches[0],s=n.y-r.clientY,o=r.clientX-n.x;if(!n.on){if(Math.hypot(o,s)<6)return;if(Math.abs(o)>Math.abs(s)){n=null;return}n.on=!0}i.preventDefault(),n.v=(n.ly-r.clientY)/Math.max(1,i.timeStamp-n.lt),n.ly=r.clientY,n.lt=i.timeStamp;let a=wf();rE(Math.max(a.low,Math.min(a.high,n.from+s)),!1)},{passive:!1});for(let i of["touchend","touchcancel"])Us.addEventListener(i,t);Ke("#grip").onclick=i=>{i.detail||da(Jt.at==="low"?"half":"low")},Us.addEventListener("focusin",i=>{Os.matches&&i.target.matches("input:not([type=checkbox])")&&da("high")}),Os.addEventListener("change",()=>da("low")),new ResizeObserver(()=>{!Os.matches||Jt.at!=="low"||Jt.moving||(Jt.shown=wf().low,document.body.style.setProperty("--sheet",`${Jt.shown}px`))}).observe(Ke("#head"))}Ke("#picked-close").onclick=()=>ga(null);Us.addEventListener("click",n=>{n.detail&&n.target.closest("button")?.blur()});var DS;function va(n,e=2600){let t=Ke("#toast");t.textContent=n,t.hidden=!1,clearTimeout(DS),DS=setTimeout(()=>{t.hidden=!0},e)}Ke("#catalog").append(..._x.map(([n,e,t,i,r])=>qt("button",{type:"button",onclick:()=>tE({type:n,name:e,w:t,d:i,h:r,added:!0})},e,qt("small",{textContent:`${t}\xD7${i}`}))));document.querySelectorAll("[data-mode]").forEach(n=>n.addEventListener("click",()=>GS(n.dataset.mode)));Ke("#undo").onclick=nE;Ke("#reset").onclick=()=>{if(jg)return oE();Cf(Dl()),Al({s:_a(),o:Nl}),Bg(),va("\uD604\uC7AC \uD559\uC2E4 \uBC30\uCE58\uB97C \uBD88\uB7EC\uC654\uC2B5\uB2C8\uB2E4. \uB418\uB3CC\uB9AC\uAE30\uB85C \uCDE8\uC18C\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4")};var jg;function Kg(n){if(Hg()){if(Xi&&!n.back&&!confirm("\uC774\uC804\uC5D0 \uBCF4\uAD00\uD55C \uC791\uC5C5\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC9C0\uAE08 \uC791\uC5C5\uC744 \uBCF4\uAD00\uD558\uBA74 \uC774\uC804 \uC791\uC5C5\uC740 \uC0AD\uC81C\uB429\uB2C8\uB2E4. \uACC4\uC18D\uD560\uAE4C\uC694?"))return;if(Cf(Dl()),Xi={s:et,o:pr},n.back)return Al(n),Bg()}else n.back&&(Xi=null);Al(n),Bg()}function Bg(){Nt=null,zs(),Ll(),mr()}var HP=()=>{let{s:n,o:e}=Xi;Kg({s:n,o:e,back:!0})};function sE(n,e,t){let i=ya(n);return i&&Kg({s:i,o:{id:e,title:t,json:Bs(i)}}),!!i}var oE=()=>Kg({s:_a(),o:Nl});function GP(n,e){pr={id:n,title:e,json:Bs(et)},Ll(),mr()}Ke("#decor").onchange=n=>hi(()=>{et.decor=n.target.checked});var Vg=Yt.x1-Yt.x0,Cl=Yt.z1-Yt.z0,zg=Math.floor(Vg/ps)*Math.floor(Cl/ps),LS=(n,e)=>n?Math.ceil(Math.ceil(e/ps)/Math.floor(ps/n)):0,OS=zg+LS(Vg%ps,Cl)+LS(Cl%ps,Vg);Ke("#tiles").textContent=`\uC628\uC7A5 ${zg}\uC7A5 + \uAC00\uC7A5\uC790\uB9AC \uC7AC\uB2E8\uC6A9 ${OS-zg}\uC7A5 = \uCD5C\uC18C ${OS}\uC7A5`;Ke("#pieces").textContent=`${Cl}cm \uAD6C\uAC04, 120cm\uC9DC\uB9AC ${Math.ceil(Cl/120)}\uAC1C`;Pg&&history.replaceState(null,"",location.pathname+location.search);new ResizeObserver(WS).observe(_t);zs();mr();da("low");GS("3d");Cg&&va("\uD559\uC2E4 \uAD6C\uC870\uAC00 \uBCC0\uACBD\uB418\uC5B4 \uC0C8 \uAE30\uBCF8 \uBC30\uCE58\uB85C \uC2DC\uC791\uD569\uB2C8\uB2E4. \uB418\uB3CC\uB9AC\uAE30\uB85C \uC774\uC804 \uBC30\uCE58\uB97C \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4");jg=AS({$:Ke,el:qt,toast:va,view:sE,showNow:oE,resume:HP,uploaded:GP,current:()=>({id:pr.id,title:pr.title,edited:Hg(),stash:Xi}),serialize:()=>Tl(et)});Pg&&sE(Pg,"shared","\uACF5\uC720\uBC1B\uC740 \uBC30\uCE58");mr();document.body.classList.remove("loading");qg();var aE=n=>{console.warn(n),Ke("#loading").hidden=!1,Ke("#loading").textContent="3D \uD654\uBA74\uC744 \uD45C\uC2DC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. Safari \uB610\uB294 Chrome\uC5D0\uC11C \uB2E4\uC2DC \uC5F4\uC5B4\uC8FC\uC138\uC694."};$r.prepare().then(async()=>{$r.update(et,Zt),await $r.first,Ke("#loading").hidden=!0,Bn(),Ag&&va("Safari \uB610\uB294 Chrome\uC5D0\uC11C \uB354 \uC548\uC815\uC801\uC73C\uB85C \uC774\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4",6e3)}).catch(aE);_t.addEventListener("webglcontextlost",()=>aE("\uADF8\uB798\uD53D \uBA54\uBAA8\uB9AC \uBD80\uC871"));_t.addEventListener("webglcontextrestored",()=>{$r.refresh(),Ke("#loading").hidden=!0,Bn()});addEventListener("hashchange",()=>{/^#[kp]=/.test(location.hash)&&location.reload()});})();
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
