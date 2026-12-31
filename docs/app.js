(()=>{var Bi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},J_=0,vp=1,Z_=2;var cc=1,Q_=2,Ro=3,Pr=0,Fn=1,li=2,ls=0,Co=1,lc=2,bp=3,Sp=4,ey=5;var us=100,ty=101,ny=102,iy=103,ry=104,sy=200,oy=201,ay=202,cy=203,Ep=204,Mp=205,ly=206,uy=207,hy=208,dy=209,fy=210,py=211,my=212,gy=213,_y=214,Su=0,Eu=1,Mu=2,co=3,wu=4,Tu=5,Au=6,Iu=7,wp=0,yy=1,xy=2,ui=0,Tp=1,Ap=2,Ip=3,uc=4,Rp=5,Cp=6,Pp=7;var Np=300,ar=301,Nr=302,hc=303,dc=304,lo=1e3,Fi=1001,Ru=1002,Bt=1003,nh=1004;var Dp=1005;var gn=1006,vy=1007;var Ti=1008;var ti=1009,Lp=1010,Op=1011,Po=1012,ih=1013,Ai=1014,Wn=1015,kn=1016,rh=1017,sh=1018,hs=1020,Up=35902,Fp=35899,kp=1021,Bp=1022,ni=1023,ki=1026,zi=1027,Vp=1028,oh=1029,Dr=1030,ah=1031;var ch=1033,fc=33776,pc=33777,mc=33778,gc=33779,lh=35840,uh=35841,hh=35842,dh=35843,fh=36196,ph=37492,mh=37496,gh=37488,_h=37489,_c=37490,yh=37491,xh=37808,vh=37809,bh=37810,Sh=37811,Eh=37812,Mh=37813,wh=37814,Th=37815,Ah=37816,Ih=37817,Rh=37818,Ch=37819,Ph=37820,Nh=37821,Dh=36492,Lh=36494,Oh=36495,Uh=36283,Fh=36284,yc=36285,kh=36286;var Da=2300,Cu=2301,vu=2302,lp=2303,up=2400,hp=2401,dp=2402;var by=3200;var Bh=0,Sy=1,hi="",pn="srgb",La="srgb-linear",Oa="linear",bt="srgb";var bu=7680;var Ey=519,My=512,wy=513,Ty=514,zp=515,Ay=516,Iy=517,Hp=518,Gp=519,Ry=35044,Wp=35048;var qp="300 es",ai=2e3,Ua=2001;function bE(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var SE={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(SE.Float16Array=Float16Array);function EE(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cy(){let n=Fa("canvas");return n.style.display="block",n}var p_={},uo=null;function Xp(...n){let e="THREE."+n.shift();uo?uo("log",e,...n):console.log(e,...n)}function Py(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=Py(n);let e="THREE."+n.shift();if(uo)uo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Xe(...n){n=Py(n);let e="THREE."+n.shift();if(uo)uo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ci(...n){let e=n.join(" ");e in p_||(p_[e]=!0,Ge(...n))}function Ny(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Dy={[Su]:Su,[Mu]:Au,[wu]:wu,[co]:Tu,[Eu]:Eu,[Au]:Mu,[Iu]:Iu,[Tu]:co},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],m_=1234567,so=Math.PI/180,ho=180/Math.PI;function ds(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function $p(n,e){return(n%e+e)%e}function ME(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function wE(n,e,t){return n!==e?(t-n)/(e-n):0}function Ca(n,e,t){return(1-t)*n+t*e}function TE(n,e,t,i){return Ca(n,e,1-Math.exp(-t*i))}function AE(n,e=1){return e-Math.abs($p(n,e*2)-e)}function IE(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function RE(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function CE(n,e){return n+Math.floor(Math.random()*(e-n+1))}function PE(n,e){return n+Math.random()*(e-n)}function NE(n){return n*(.5-Math.random())}function DE(n){n!==void 0&&(m_=n);let e=m_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function LE(n){return n*so}function OE(n){return n*ho}function UE(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function FE(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function xc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function kE(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),m=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*m,a*l);break;case"YXY":n.set(c*m,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*m,a*u,a*l);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Yp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ly(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Yp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Oy(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Yp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Vh={DEG2RAD:so,RAD2DEG:ho,generateUUID:ds,clamp:tt,euclideanModulo:$p,mapLinear:ME,inverseLerp:wE,lerp:Ca,damp:TE,pingpong:AE,smoothstep:IE,smootherstep:RE,randInt:CE,randFloat:PE,randFloatSpread:NE,seededRandom:DE,degToRad:LE,radToDeg:OE,isPowerOfTwo:UE,ceilPowerOfTwo:FE,floorPowerOfTwo:xc,setQuaternionFromProperEuler:kE,normalize:Oy,denormalize:Ly},le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],m=s[o+1],g=s[o+2],x=s[o+3];if(h!==x||c!==d||l!==m||u!==g){let _=c*d+l*m+u*g+h*x;_<0&&(d=-d,m=-m,g=-g,x=-x,_=-_);let f=1-a;if(_<.9995){let b=Math.acos(_),C=Math.sin(b);f=Math.sin(f*b)/C,a=Math.sin(a*b)/C,c=c*f+d*a,l=l*f+m*a,u=u*f+g*a,h=h*f+x*a}else{c=c*f+d*a,l=l*f+m*a,u=u*f+g*a,h=h*f+x*a;let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],d=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*m-l*d,e[t+1]=c*g+u*d+l*h-a*m,e[t+2]=l*g+u*m+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),d=c(i/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h-d*m*g;break;case"YXZ":this._x=d*u*h+l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h+d*m*g;break;case"ZXY":this._x=d*u*h-l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h-d*m*g;break;case"ZYX":this._x=d*u*h-l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h+d*m*g;break;case"YZX":this._x=d*u*h+l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h-d*m*g;break;case"XZY":this._x=d*u*h-l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h+d*m*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(g_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(g_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ff.copy(this).projectOnVector(e),this.sub(Ff)}reflect(e){return this.sub(Ff.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ff=new L,g_=new Ln,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],m=i[5],g=i[8],x=r[0],_=r[3],f=r[6],b=r[1],C=r[4],w=r[7],N=r[2],I=r[5],p=r[8];return s[0]=o*x+a*b+c*N,s[3]=o*_+a*C+c*I,s[6]=o*f+a*w+c*p,s[1]=l*x+u*b+h*N,s[4]=l*_+u*C+h*I,s[7]=l*f+u*w+h*p,s[2]=d*x+m*b+g*N,s[5]=d*_+m*C+g*I,s[8]=d*f+m*w+g*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,m=l*s-o*c,g=t*h+i*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=m*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kf.makeScale(e,t)),this}rotate(e){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kf.makeRotation(-e)),this}translate(e,t){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kf=new Je,__=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),y_=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function BE(){let n={enabled:!0,workingColorSpace:La,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===bt&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(r.r=oo(r.r),r.g=oo(r.g),r.b=oo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hi?Oa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[La]:{primaries:e,whitePoint:i,transfer:Oa,toXYZ:__,fromXYZ:y_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:__,fromXYZ:y_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),n}var lt=BE();function nr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function oo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xs,Pu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xs===void 0&&(Xs=Fa("canvas")),Xs.width=e.width,Xs.height=e.height;let r=Xs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Xs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=nr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(nr(t[i]/255)*255):t[i]=nr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},VE=0,fo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:VE++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Bf(r[o].image)):s.push(Bf(r[o]))}else s=Bf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Bf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var zE=0,Vf=new L,Gn=class n extends Ei{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Fi,r=Fi,s=gn,o=Ti,a=ni,c=ti,l=n.DEFAULT_ANISOTROPY,u=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zE++}),this.uuid=ds(),this.name="",this.source=new fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vf).x}get height(){return this.source.getSize(Vf).y}get depth(){return this.source.getSize(Vf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Np)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lo:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Ru:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lo:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Ru:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Np;Gn.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],m=c[5],g=c[9],x=c[2],_=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-_)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+_)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(l+1)/2,w=(m+1)/2,N=(f+1)/2,I=(u+d)/4,p=(h+x)/4,y=(g+_)/4;return C>w&&C>N?C<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(C),r=I/i,s=p/i):w>N?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=I/r,s=y/r):N<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),i=p/s,r=y/s),this.set(i,r,s,t),this}let b=Math.sqrt((_-g)*(_-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(_-g)/b,this.y=(h-x)/b,this.z=(d-u)/b,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nu=class extends Ei{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Gn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new fo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Nu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ka=class extends Gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Du=class extends Gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,c,l,u,h,d,m,g,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,d,m,g,x,_)}set(e,t,i,r,s,o,a,c,l,u,h,d,m,g,x,_){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=g,f[11]=x,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/$s.setFromMatrixColumn(e,0).length(),s=1/$s.setFromMatrixColumn(e,1).length(),o=1/$s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,m=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,m=c*h,g=l*u,x=l*h;t[0]=d+x*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,m=c*h,g=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,m=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-m,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(HE,e,GE)}lookAt(e,t,i){let r=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),br.crossVectors(i,Kn),br.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),br.crossVectors(i,Kn)),br.normalize(),Hl.crossVectors(Kn,br),r[0]=br.x,r[4]=Hl.x,r[8]=Kn.x,r[1]=br.y,r[5]=Hl.y,r[9]=Kn.y,r[2]=br.z,r[6]=Hl.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],m=i[13],g=i[2],x=i[6],_=i[10],f=i[14],b=i[3],C=i[7],w=i[11],N=i[15],I=r[0],p=r[4],y=r[8],S=r[12],E=r[1],T=r[5],R=r[9],v=r[13],k=r[2],B=r[6],W=r[10],z=r[14],ee=r[3],q=r[7],Q=r[11],he=r[15];return s[0]=o*I+a*E+c*k+l*ee,s[4]=o*p+a*T+c*B+l*q,s[8]=o*y+a*R+c*W+l*Q,s[12]=o*S+a*v+c*z+l*he,s[1]=u*I+h*E+d*k+m*ee,s[5]=u*p+h*T+d*B+m*q,s[9]=u*y+h*R+d*W+m*Q,s[13]=u*S+h*v+d*z+m*he,s[2]=g*I+x*E+_*k+f*ee,s[6]=g*p+x*T+_*B+f*q,s[10]=g*y+x*R+_*W+f*Q,s[14]=g*S+x*v+_*z+f*he,s[3]=b*I+C*E+w*k+N*ee,s[7]=b*p+C*T+w*B+N*q,s[11]=b*y+C*R+w*W+N*Q,s[15]=b*S+C*v+w*z+N*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],m=e[14],g=e[3],x=e[7],_=e[11],f=e[15],b=c*m-l*d,C=a*m-l*h,w=a*d-c*h,N=o*m-l*u,I=o*d-c*u,p=o*h-a*u;return t*(x*b-_*C+f*w)-i*(g*b-_*N+f*I)+r*(g*C-x*N+f*p)-s*(g*w-x*I+_*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],m=e[11],g=e[12],x=e[13],_=e[14],f=e[15],b=t*a-i*o,C=t*c-r*o,w=t*l-s*o,N=i*c-r*a,I=i*l-s*a,p=r*l-s*c,y=u*x-h*g,S=u*_-d*g,E=u*f-m*g,T=h*_-d*x,R=h*f-m*x,v=d*f-m*_,k=b*v-C*R+w*T+N*E-I*S+p*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/k;return e[0]=(a*v-c*R+l*T)*B,e[1]=(r*R-i*v-s*T)*B,e[2]=(x*p-_*I+f*N)*B,e[3]=(d*I-h*p-m*N)*B,e[4]=(c*E-o*v-l*S)*B,e[5]=(t*v-r*E+s*S)*B,e[6]=(_*w-g*p-f*C)*B,e[7]=(u*p-d*w+m*C)*B,e[8]=(o*R-a*E+l*y)*B,e[9]=(i*E-t*R-s*y)*B,e[10]=(g*I-x*w+f*b)*B,e[11]=(h*w-u*I-m*b)*B,e[12]=(a*S-o*T-c*y)*B,e[13]=(t*T-i*S+r*y)*B,e[14]=(x*C-g*N-_*b)*B,e[15]=(u*N-h*C+d*b)*B,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,m=s*u,g=s*h,x=o*u,_=o*h,f=a*h,b=c*l,C=c*u,w=c*h,N=i.x,I=i.y,p=i.z;return r[0]=(1-(x+f))*N,r[1]=(m+w)*N,r[2]=(g-C)*N,r[3]=0,r[4]=(m-w)*I,r[5]=(1-(d+f))*I,r[6]=(_+b)*I,r[7]=0,r[8]=(g+C)*p,r[9]=(_-b)*p,r[10]=(1-(d+x))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=$s.set(r[0],r[1],r[2]).length(),a=$s.set(r[4],r[5],r[6]).length(),c=$s.set(r[8],r[9],r[10]).length();s<0&&(o=-o),xi.copy(this);let l=1/o,u=1/a,h=1/c;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=h,xi.elements[9]*=h,xi.elements[10]*=h,t.setFromRotationMatrix(xi),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=ai,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),m=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===ai)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ua)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ai,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),m=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===ai)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ua)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},$s=new L,xi=new dt,HE=new L(0,0,0),GE=new L(1,1,1),br=new L,Hl=new L,Kn=new L,x_=new dt,v_=new Ln,Zn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return x_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(x_,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return v_.setFromEuler(this),this.setFromQuaternion(v_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},WE=0,b_=new L,Ys=new Ln,Ji=new dt,Gl=new L,Ma=new L,qE=new L,XE=new Ln,S_=new L(1,0,0),E_=new L(0,1,0),M_=new L(0,0,1),w_={type:"added"},$E={type:"removed"},js={type:"childadded",child:null},zf={type:"childremoved",child:null},Hf=!0,Gf=!0,Mi=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:WE++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Zn,i=new Ln,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new Je}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Hf,this.matrixWorldAutoUpdate=Gf,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(S_,e)}rotateY(e){return this.rotateOnAxis(E_,e)}rotateZ(e){return this.rotateOnAxis(M_,e)}translateOnAxis(e,t){return b_.copy(e).applyQuaternion(this.quaternion),this.position.add(b_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(S_,e)}translateY(e){return this.translateOnAxis(E_,e)}translateZ(e){return this.translateOnAxis(M_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Gl.copy(e):Gl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Ma,Gl,this.up):Ji.lookAt(Gl,Ma,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Ys.setFromRotationMatrix(Ji),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(w_),js.child=e,this.dispatchEvent(js),js.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($E),zf.child=e,this.dispatchEvent(zf),zf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(w_),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,e,qE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,XE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gf=e}};Mi.DEFAULT_UP=new L(0,1,0);var Hn=class extends Mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},YE={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let _=t.getJointPose(x,i),f=this._getHandJoint(l,x);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(YE)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Uy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},es={h:0,s:0,l:0};function Wf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=lt.workingColorSpace){if(e=$p(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Wf(o,s,e+1/3),this.g=Wf(o,s,e),this.b=Wf(o,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=pn){function i(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let i=Uy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return lt.workingToColorSpace(En.copy(this),e),Math.round(tt(En.r*255,0,255))*65536+Math.round(tt(En.g*255,0,255))*256+Math.round(tt(En.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(En.copy(this),t);let i=En.r,r=En.g,s=En.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=pn){lt.workingToColorSpace(En.copy(this),e);let t=En.r,i=En.g,r=En.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(es),vi.s===0&&(vi.h=es.h),es.s===0&&(es.h=vi.h);let i=Ca(vi.h,es.h,t),r=Ca(vi.s,es.s,t),s=Ca(vi.l,es.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new je;je.NAMES=Uy;var wr=class extends Mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new L,Zi=new L,qf=new L,Qi=new L,Ks=new L,Js=new L,T_=new L,Xf=new L,$f=new L,Yf=new L,jf=new St,Kf=new St,Jf=new St,go=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),bi.subVectors(e,t),r.cross(bi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){bi.subVectors(r,t),Zi.subVectors(i,t),qf.subVectors(e,t);let o=bi.dot(bi),a=bi.dot(Zi),c=bi.dot(qf),l=Zi.dot(Zi),u=Zi.dot(qf),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,m=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return jf.setScalar(0),Kf.setScalar(0),Jf.setScalar(0),jf.fromBufferAttribute(e,t),Kf.fromBufferAttribute(e,i),Jf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(jf,s.x),o.addScaledVector(Kf,s.y),o.addScaledVector(Jf,s.z),o}static isFrontFacing(e,t,i,r){return bi.subVectors(i,t),Zi.subVectors(e,t),bi.cross(Zi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),bi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ks.subVectors(r,i),Js.subVectors(s,i),Xf.subVectors(e,i);let c=Ks.dot(Xf),l=Js.dot(Xf);if(c<=0&&l<=0)return t.copy(i);$f.subVectors(e,r);let u=Ks.dot($f),h=Js.dot($f);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(Ks,o);Yf.subVectors(e,s);let m=Ks.dot(Yf),g=Js.dot(Yf);if(g>=0&&m<=g)return t.copy(s);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Js,a);let _=u*g-m*h;if(_<=0&&h-u>=0&&m-g>=0)return T_.subVectors(s,r),a=(h-u)/(h-u+(m-g)),t.copy(r).addScaledVector(T_,a);let f=1/(_+x+d);return o=x*f,a=d*f,t.copy(i).addScaledVector(Ks,o).addScaledVector(Js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tr=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(s,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wl.copy(i.boundingBox)),Wl.applyMatrix4(e.matrixWorld),this.union(Wl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wa),ql.subVectors(this.max,wa),Zs.subVectors(e.a,wa),Qs.subVectors(e.b,wa),eo.subVectors(e.c,wa),!Zf(jE,Zs,Qs,eo,ql)))return!1;Sr.subVectors(Qs,Zs),Er.subVectors(eo,Qs),ts.subVectors(Zs,eo);let t=[0,-Sr.z,Sr.y,0,-Er.z,Er.y,0,-ts.z,ts.y,Sr.z,0,-Sr.x,Er.z,0,-Er.x,ts.z,0,-ts.x,-Sr.y,Sr.x,0,-Er.y,Er.x,0,-ts.y,ts.x,0];return Zf(t,Zs,Qs,eo,ql)?(Xl.crossVectors(Sr,Er),t=[Xl.x,Xl.y,Xl.z],Zf(t,Zs,Qs,eo,ql)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},er=[new L,new L,new L,new L,new L,new L,new L,new L],Si=new L,Wl=new Tr,Zs=new L,Qs=new L,eo=new L,Sr=new L,Er=new L,ts=new L,wa=new L,ql=new L,Xl=new L,ns=new L,jE=[1,0,0,0,1,0,0,0,1];function Zf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ns.fromArray(n,s);let a=r.x*Math.abs(ns.x)+r.y*Math.abs(ns.y)+r.z*Math.abs(ns.z),c=e.dot(ns),l=t.dot(ns),u=i.dot(ns);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Kt=new L,$l=new le,KE=0,hn=class extends Ei{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:KE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ry,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?Yp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$l.fromBufferAttribute(this,t),$l.applyMatrix3(e),this.setXY(t,$l.x,$l.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ly(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Oy(e,this.array)}};var _o=class extends hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var yo=class extends hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends hn{constructor(e,t,i){super(new Float32Array(e),t,i)}},JE=new Tr,Ta=new L,Qf=new L,ss=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):JE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ta.subVectors(e,this.center);let t=Ta.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ta,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ta.copy(e.center).add(Qf)),this.expandByPoint(Ta.copy(e.center).sub(Qf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ZE=0,oi=new dt,ep=new Mi,to=new L,Jn=new Tr,Aa=new Tr,Oi=new L,Yl=new L,jl=new L,Lt=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ZE++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bE(e)?yo:_o)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return ep.lookAt(e),ep.updateMatrix(),this.applyMatrix4(ep.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yl.addVectors(this.boundingBox.min,Jn.min),jl.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Yl),this.boundingBox.expandByPoint(jl)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Aa.setFromBufferAttribute(a),this.morphTargetsRelative?(Yl.addVectors(Jn.min,Aa.min),jl.addVectors(Jn.max,Aa.max),Jn.expandByPoint(Yl),Jn.expandByPoint(jl)):(Jn.expandByPoint(Aa.min),Jn.expandByPoint(Aa.max))}Jn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Oi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Oi));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Oi.fromBufferAttribute(a,l),c&&(to.fromBufferAttribute(e,l),Oi.add(to)),r=Math.max(r,i.distanceToSquared(Oi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let S=0;S<i.count;S++)a[S]=new L,c[S]=new L;let u=new L,h=new L,d=new L,m=new le,g=new le,x=new le,_=new L,f=new L;function b(S,E,T){l[S]=l[E]=l[T]=1,u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,T),m.fromBufferAttribute(s,S),g.fromBufferAttribute(s,E),x.fromBufferAttribute(s,T),h.sub(u),d.sub(u),g.sub(m),x.sub(m);let R=1/(g.x*x.y-x.x*g.y);isFinite(R)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(R),f.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(R),a[S].add(_),a[E].add(_),a[T].add(_),c[S].add(f),c[E].add(f),c[T].add(f))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let S=0,E=C.length;S<E;++S){let T=C[S],R=T.start,v=T.count;for(let k=R,B=Math.min(e.count,R+v);k<B;k+=3)b(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let w=new L,N=new L,I=new L,p=new L;function y(S){I.fromBufferAttribute(r,S),p.copy(I);let E=a[S];w.copy(E),w.sub(I.multiplyScalar(I.dot(E))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),N.crossVectors(p,E);let R=N.dot(c[S])<0?-1:1;o.setXYZW(S,w.x,w.y,w.z,R)}for(let S=0,E=i.count;S<E;++S)l[S]&&y(S);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let r=new L,s=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),x=e.getX(d+1),_=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,_),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Oi.fromBufferAttribute(e,t),Oi.normalize(),e.setXYZ(t,Oi.x,Oi.y,Oi.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),m=0,g=0;for(let x=0,_=c.length;x<_;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*u;for(let f=0;f<u;f++)d[g++]=l[m++]}return new hn(d,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],m=e(d,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tp=new L,QE=new L,eM=new Je,mn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=tp.subVectors(i,t).cross(QE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(tp),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||eM.getNormalMatrix(e),r=this.coplanarPoint(tp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tM=0,ir=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tM++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Co,this.side=Pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ep,this.blendDst=Mp,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ey,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bu,this.stencilZFail=bu,this.stencilZPass=bu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var tr=new L,np=new L,Kl=new L,Jl=new L,Ar=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){np.copy(e).add(t).multiplyScalar(.5),Kl.copy(t).sub(e).normalize(),Jl.copy(this.origin).sub(np);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Kl),a=Jl.dot(this.direction),c=-Jl.dot(Kl),l=Jl.lengthSq(),u=Math.abs(1-o*o),h,d,m,g;if(u>0)if(h=o*c-a,d=o*a-c,g=s*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,m=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),m=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(np).addScaledVector(Kl,d),m}intersectSphere(e,t){if(e.radius<0)return null;tr.subVectors(e.center,this.origin);let i=tr.dot(this.direction),r=tr.dot(tr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,m=e.z-o.z,g=t.x-o.x,x=t.y-o.y,_=t.z-o.z,f=i.x-o.x,b=i.y-o.y,C=i.z-o.z,w=Math.abs(c),N=Math.abs(l),I=Math.abs(u),p,y,S,E,T,R,v,k,B,W,z,ee;if(w>=N&&w>=I?(S=c,R=h,B=g,ee=f,c>=0?(p=l,y=u,E=d,T=m,v=x,k=_,W=b,z=C):(p=u,y=l,E=m,T=d,v=_,k=x,W=C,z=b)):N>=I?(S=l,R=d,B=x,ee=b,l>=0?(p=u,y=c,E=m,T=h,v=_,k=g,W=C,z=f):(p=c,y=u,E=h,T=m,v=g,k=_,W=f,z=C)):(S=u,R=m,B=_,ee=C,u>=0?(p=c,y=l,E=h,T=d,v=g,k=x,W=f,z=b):(p=l,y=c,E=d,T=h,v=x,k=g,W=b,z=f)),S===0)return null;let q=p/S,Q=y/S,he=1/S,Te=E-q*R,Qe=T-Q*R,Z=v-q*B,de=k-Q*B,Ae=W-q*ee,Ue=z-Q*ee,pe=Ae*de-Ue*Z,qe=Te*Ue-Qe*Ae,wt=Z*Qe-de*Te;if(r){if(pe<0||qe<0||wt<0)return null}else if((pe<0||qe<0||wt<0)&&(pe>0||qe>0||wt>0))return null;let me=pe+qe+wt;if(me===0)return null;let Ce=he*(pe*R+qe*B+wt*ee);return(me>0?Ce<0:Ce>0)?null:this.at(Ce/me,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xo=class extends ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},A_=new dt,is=new Ar,Zl=new ss,I_=new L,Ql=new L,eu=new L,tu=new L,R_=new L,C_=new L,P_=new L,nu=new le,iu=new le,ru=new le,ip=new St,su=new St,N_=new L,ou=new L,nn=class extends Mi{constructor(e=new Lt,t=new xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){su.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&(ip.fromBufferAttribute(o[l],t),a?su.addScaledVector(ip,h):su.addScaledVector(ip.sub(i),h))}i.add(su)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zl.copy(i.boundingSphere),Zl.applyMatrix4(s),is.copy(e.ray).recast(e.near),!(Zl.containsPoint(is.origin)===!1&&(is.intersectSphere(Zl,I_)===null||is.origin.distanceToSquared(I_)>(e.far-e.near)**2))&&(A_.copy(s).invert(),is.copy(e.ray).applyMatrix4(A_),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let _=d[g],f=o[_.materialIndex],b=Math.max(_.start,m.start),C=Math.min(a.count,Math.min(_.start+_.count,m.start+m.count));for(let w=b,N=C;w<N;w+=3){let I=a.getX(w),p=a.getX(w+1),y=a.getX(w+2);r=au(this,f,e,i,l,u,h,I,p,y),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let _=g,f=x;_<f;_+=3){let b=a.getX(_),C=a.getX(_+1),w=a.getX(_+2);r=au(this,o,e,i,l,u,h,b,C,w),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let _=d[g],f=o[_.materialIndex],b=Math.max(_.start,m.start),C=Math.min(c.count,Math.min(_.start+_.count,m.start+m.count));for(let w=b,N=C;w<N;w+=3){let I=w,p=w+1,y=w+2;r=au(this,f,e,i,l,u,h,I,p,y),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let _=g,f=x;_<f;_+=3){let b=_,C=_+1,w=_+2;r=au(this,o,e,i,l,u,h,b,C,w),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function nM(n,e,t,i,r,s,o,a){let c;if(e.side===Fn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Pr,a),c===null)return null;ou.copy(a),ou.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ou);return l<t.near||l>t.far?null:{distance:l,point:ou.clone(),object:n}}function au(n,e,t,i,r,s,o,a,c,l){n.getVertexAttribute("position",a,Ql),n.getVertexAttribute("position",c,eu),n.getVertexAttribute("position",l,tu);let u=nM(n,e,t,i,Ql,eu,tu,N_);if(u){let h=new L;go.getBarycoord(N_,Ql,eu,tu,h),r&&(n.getVertexAttribute("uv",a,nu),n.getVertexAttribute("uv",c,iu),n.getVertexAttribute("uv",l,ru),u.uv=new le().addScaledVector(nu,h.x).addScaledVector(iu,h.y).addScaledVector(ru,h.z)),s&&(n.getVertexAttribute("uv1",a,nu),n.getVertexAttribute("uv1",c,iu),n.getVertexAttribute("uv1",l,ru),u.uv1=new le().addScaledVector(nu,h.x).addScaledVector(iu,h.y).addScaledVector(ru,h.z)),o&&(n.getVertexAttribute("normal",a,R_),n.getVertexAttribute("normal",c,C_),n.getVertexAttribute("normal",l,P_),u.normal=new L().addScaledVector(R_,h.x).addScaledVector(C_,h.y).addScaledVector(P_,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};go.getNormal(Ql,eu,tu,d.normal),u.face=d,u.barycoord=h}return u}var vo=class extends Gn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Bt,u=Bt,h,d){super(null,o,a,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rs=new ss,iM=new le(.5,.5),cu=new L,os=class{constructor(e=new mn,t=new mn,i=new mn,r=new mn,s=new mn,o=new mn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],m=s[7],g=s[8],x=s[9],_=s[10],f=s[11],b=s[12],C=s[13],w=s[14],N=s[15];if(r[0].setComponents(l-o,m-u,f-g,N-b).normalize(),r[1].setComponents(l+o,m+u,f+g,N+b).normalize(),r[2].setComponents(l+a,m+h,f+x,N+C).normalize(),r[3].setComponents(l-a,m-h,f-x,N-C).normalize(),i)r[4].setComponents(c,d,_,w).normalize(),r[5].setComponents(l-c,m-d,f-_,N-w).normalize();else if(r[4].setComponents(l-c,m-d,f-_,N-w).normalize(),t===ai)r[5].setComponents(l+c,m+d,f+_,N+w).normalize();else if(t===Ua)r[5].setComponents(c,d,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=iM.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(cu.x=r.normal.x>0?e.max.x:e.min.x,cu.y=r.normal.y>0?e.max.y:e.min.y,cu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},D_=new dt,Lu=class n{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];D_.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new os),i[r].setFromProjectionMatrix(D_,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new os),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var as=class extends ir{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ou=new L,Uu=new L,L_=new dt,Ia=new Ar,lu=new ss,rp=new L,O_=new L,Fu=class extends Mi{constructor(e=new Lt,t=new as){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ou.fromBufferAttribute(t,r-1),Uu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ou.distanceTo(Uu);e.setAttribute("lineDistance",new ut(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lu.copy(i.boundingSphere),lu.applyMatrix4(r),lu.radius+=s,e.ray.intersectsSphere(lu)===!1)return;L_.copy(r).invert(),Ia.copy(e.ray).applyMatrix4(L_);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=m,_=g-1;x<_;x+=l){let f=u.getX(x),b=u.getX(x+1),C=uu(this,e,Ia,c,f,b,x);C&&t.push(C)}if(this.isLineLoop){let x=u.getX(g-1),_=u.getX(m),f=uu(this,e,Ia,c,x,_,g-1);f&&t.push(f)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=m,_=g-1;x<_;x+=l){let f=uu(this,e,Ia,c,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=uu(this,e,Ia,c,g-1,m,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function uu(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(Ou.fromBufferAttribute(a,r),Uu.fromBufferAttribute(a,s),t.distanceSqToSegment(Ou,Uu,rp,O_)>i)return;rp.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(rp);if(!(l<e.near||l>e.far))return{distance:l,point:O_.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var U_=new L,F_=new L,bo=class extends Fu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)U_.fromBufferAttribute(t,r),F_.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+U_.distanceTo(F_);e.setAttribute("lineDistance",new ut(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ba=class extends Gn{constructor(e=[],t=ar,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var rr=class extends Gn{constructor(e,t,i=Ai,r,s,o,a=Bt,c=Bt,l,u=ki,h=1){if(u!==ki&&u!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Va=class extends rr{constructor(e,t=Ai,i=ar,r,s,o=Bt,a=Bt,c,l=ki){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},za=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sr=class n extends Lt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2));function g(x,_,f,b,C,w,N,I,p,y,S){let E=w/p,T=N/y,R=w/2,v=N/2,k=I/2,B=p+1,W=y+1,z=0,ee=0,q=new L;for(let Q=0;Q<W;Q++){let he=Q*T-v;for(let Te=0;Te<B;Te++){let Qe=Te*E-R;q[x]=Qe*b,q[_]=he*C,q[f]=k,l.push(q.x,q.y,q.z),q[x]=0,q[_]=0,q[f]=I>0?1:-1,u.push(q.x,q.y,q.z),h.push(Te/p),h.push(1-Q/y),z+=1}}for(let Q=0;Q<y;Q++)for(let he=0;he<p;he++){let Te=d+he+B*Q,Qe=d+he+B*(Q+1),Z=d+(he+1)+B*(Q+1),de=d+(he+1)+B*Q;c.push(Te,Qe,de),c.push(Qe,Z,de),ee+=6}a.addGroup(m,ee,S),m+=ee,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ha=class n extends Lt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],m=[],g=0,x=[],_=i/2,f=0;b(),o===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(m,2));function b(){let w=new L,N=new L,I=0,p=(t-e)/i;for(let y=0;y<=s;y++){let S=[],E=y/s,T=E*(t-e)+e;for(let R=0;R<=r;R++){let v=R/r,k=v*c+a,B=Math.sin(k),W=Math.cos(k);N.x=T*B,N.y=-E*i+_,N.z=T*W,h.push(N.x,N.y,N.z),w.set(B,p,W).normalize(),d.push(w.x,w.y,w.z),m.push(v,1-E),S.push(g++)}x.push(S)}for(let y=0;y<r;y++)for(let S=0;S<s;S++){let E=x[S][y],T=x[S+1][y],R=x[S+1][y+1],v=x[S][y+1];(e>0||S!==0)&&(u.push(E,T,v),I+=3),(t>0||S!==s-1)&&(u.push(T,R,v),I+=3)}l.addGroup(f,I,0),f+=I}function C(w){let N=g,I=new le,p=new L,y=0,S=w===!0?e:t,E=w===!0?1:-1;for(let R=1;R<=r;R++)h.push(0,_*E,0),d.push(0,E,0),m.push(.5,.5),g++;let T=g;for(let R=0;R<=r;R++){let k=R/r*c+a,B=Math.cos(k),W=Math.sin(k);p.x=S*W,p.y=_*E,p.z=S*B,h.push(p.x,p.y,p.z),d.push(0,E,0),I.x=B*.5+.5,I.y=W*.5*E+.5,m.push(I.x,I.y),g++}for(let R=0;R<r;R++){let v=N+R,k=T+R;w===!0?u.push(k,k+1,v):u.push(k+1,k,v),y+=3}l.addGroup(f,y,w===!0?1:2),f+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hu=new L,du=new L,sp=new L,fu=new go,Ga=class extends Lt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(so*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d=new Map,m=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:_,c:f}=fu;if(x.fromBufferAttribute(a,l[0]),_.fromBufferAttribute(a,l[1]),f.fromBufferAttribute(a,l[2]),fu.getNormal(sp),h[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,h[1]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let b=0;b<3;b++){let C=(b+1)%3,w=h[b],N=h[C],I=fu[u[b]],p=fu[u[C]],y=`${w}_${N}`,S=`${N}_${w}`,E=d.get(S);E?(sp.dot(E.normal)<=s&&(m.push(I.x,I.y,I.z),m.push(p.x,p.y,p.z)),d.set(S,null)):d.has(y)||d.set(y,{index0:l[b],index1:l[C],normal:sp.clone()})}}for(let g of d.values())if(g){let{index0:x,index1:_}=g;hu.fromBufferAttribute(a,x),du.fromBufferAttribute(a,_),m.push(hu.x,hu.y,hu.z),m.push(du.x,du.y,du.z)}this.setAttribute("position",new ut(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,m=(o-u)/d;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new le:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,r=[],s=[],o=[],a=new L,c=new dt;for(let m=0;m<=e;m++){let g=m/e;r[m]=this.getTangentAt(g,new L)}s[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(tt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(tt(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],m*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},So=class extends Qn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new le){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*u-m*h+this.aX,l=d*h+m*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ku=class extends So{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jp(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,m*=u,r(o,a,d,m)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var k_=new L,B_=new L,op=new jp,ap=new jp,cp=new jp,Eo=class extends Qn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(B_.subVectors(r[0],r[1]).add(r[0]),l=B_);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(k_.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=k_),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(u),m);x<1e-4&&(x=1),g<1e-4&&(g=x),_<1e-4&&(_=x),op.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,x,_),ap.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,x,_),cp.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,x,_)}else this.curveType==="catmullrom"&&(op.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),ap.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),cp.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(op.calc(c),ap.calc(c),cp.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function V_(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function rM(n,e){let t=1-n;return t*t*e}function sM(n,e){return 2*(1-n)*n*e}function oM(n,e){return n*n*e}function Pa(n,e,t,i){return rM(n,e)+sM(n,t)+oM(n,i)}function aM(n,e){let t=1-n;return t*t*t*e}function cM(n,e){let t=1-n;return 3*t*t*n*e}function lM(n,e){return 3*(1-n)*n*n*e}function uM(n,e){return n*n*n*e}function Na(n,e,t,i,r){return aM(n,e)+cM(n,t)+lM(n,i)+uM(n,r)}var Wa=class extends Qn{constructor(e=new le,t=new le,i=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new le){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Na(e,r.x,s.x,o.x,a.x),Na(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bu=class extends Qn{constructor(e=new L,t=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Na(e,r.x,s.x,o.x,a.x),Na(e,r.y,s.y,o.y,a.y),Na(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qa=class extends Qn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vu=class extends Qn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Qn{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Pa(e,r.x,s.x,o.x),Pa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Qn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Pa(e,r.x,s.x,o.x),Pa(e,r.y,s.y,o.y),Pa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(V_(a,c.x,l.x,u.x,h.x),V_(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new le().fromArray(r))}return this}},fp=Object.freeze({__proto__:null,ArcCurve:ku,CatmullRomCurve3:Eo,CubicBezierCurve:Wa,CubicBezierCurve3:Bu,EllipseCurve:So,LineCurve:qa,LineCurve3:Vu,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:$a,SplineCurve:Ya}),zu=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fp[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new fp[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ja=class extends zu{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new qa(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Xa(this.currentPoint.clone(),new le(e,t),new le(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Wa(this.currentPoint.clone(),new le(e,t),new le(i,r),new le(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ya(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new So(e,t,i,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mo=class extends ja{constructor(e){super(e),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ja().fromJSON(r))}return this}};function hM(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Fy(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=gM(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let u=a,h=c;for(let d=t;d<r;d+=t){let m=n[d],g=n[d+1];m<a&&(a=m),g<c&&(c=g),m>u&&(u=m),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Ka(s,o,t,a,c,l,0),o}function Fy(n,e,t,i,r){let s;if(r===AM(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=z_(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=z_(o/i|0,n[o],n[o+1],s);return s&&wo(s,s.next)&&(Za(s),s=s.next),s}function cs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(wo(t,t.next)||kt(t.prev,t,t.next)===0)){if(Za(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ka(n,e,t,i,r,s,o){if(!n)return;!o&&s&&bM(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?fM(n,i,r,s):dM(n)){e.push(c.i,n.i,l.i),Za(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=pM(cs(n),e),Ka(n,e,t,i,r,s,2)):o===2&&mM(n,e,t,i,r,s):Ka(cs(n),e,t,i,r,s,1);break}}}function dM(n){let e=n.prev,t=n,i=n.next;if(kt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),h=Math.min(a,c,l),d=Math.max(r,s,o),m=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=m&&Ra(r,a,s,c,o,l,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fM(n,e,t,i){let r=n.prev,s=n,o=n.next;if(kt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,d=o.y,m=Math.min(a,c,l),g=Math.min(u,h,d),x=Math.max(a,c,l),_=Math.max(u,h,d),f=pp(m,g,e,t,i),b=pp(x,_,e,t,i),C=n.prevZ,w=n.nextZ;for(;C&&C.z>=f&&w&&w.z<=b;){if(C.x>=m&&C.x<=x&&C.y>=g&&C.y<=_&&C!==r&&C!==o&&Ra(a,u,c,h,l,d,C.x,C.y)&&kt(C.prev,C,C.next)>=0||(C=C.prevZ,w.x>=m&&w.x<=x&&w.y>=g&&w.y<=_&&w!==r&&w!==o&&Ra(a,u,c,h,l,d,w.x,w.y)&&kt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;C&&C.z>=f;){if(C.x>=m&&C.x<=x&&C.y>=g&&C.y<=_&&C!==r&&C!==o&&Ra(a,u,c,h,l,d,C.x,C.y)&&kt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;w&&w.z<=b;){if(w.x>=m&&w.x<=x&&w.y>=g&&w.y<=_&&w!==r&&w!==o&&Ra(a,u,c,h,l,d,w.x,w.y)&&kt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function pM(n,e){let t=n;do{let i=t.prev,r=t.next.next;!wo(i,r)&&By(i,t,t.next,r)&&Ja(i,r)&&Ja(r,i)&&(e.push(i.i,t.i,r.i),Za(t),Za(t.next),t=n=r),t=t.next}while(t!==n);return cs(t)}function mM(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&MM(o,a)){let c=Vy(o,a);o=cs(o,o.next),c=cs(c,c.next),Ka(o,e,t,i,r,s,0),Ka(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function gM(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=Fy(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(EM(l))}r.sort(_M);for(let s=0;s<r.length;s++)t=yM(r[s],t);return t}function _M(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function yM(n,e){let t=xM(n,e);if(!t)return e;let i=Vy(t,n);return cs(i,i.next),cs(t,t.next)}function xM(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(wo(n,t))return t;do{if(wo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&ky(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);Ja(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&vM(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function vM(n,e){return kt(n.prev,n,e.prev)<0&&kt(e.next,n,n.next)<0}function bM(n,e,t,i){let r=n;do r.z===0&&(r.z=pp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,SM(r)}function SM(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function pp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function EM(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ky(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ra(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&ky(n,e,t,i,r,s,o,a)}function MM(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!wM(n,e)&&(Ja(n,e)&&Ja(e,n)&&TM(n,e)&&(kt(n.prev,n,e.prev)||kt(n,e.prev,e))||wo(n,e)&&kt(n.prev,n,n.next)>0&&kt(e.prev,e,e.next)>0)}function kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function wo(n,e){return n.x===e.x&&n.y===e.y}function By(n,e,t,i){let r=mu(kt(n,e,t)),s=mu(kt(n,e,i)),o=mu(kt(t,i,n)),a=mu(kt(t,i,e));return!!(r!==s&&o!==a||r===0&&pu(n,t,e)||s===0&&pu(n,i,e)||o===0&&pu(t,n,i)||a===0&&pu(t,e,i))}function pu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function mu(n){return n>0?1:n<0?-1:0}function wM(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&By(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ja(n,e){return kt(n.prev,n,n.next)<0?kt(n,e,n.next)>=0&&kt(n,n.prev,e)>=0:kt(n,e,n.prev)<0||kt(n,n.next,e)<0}function TM(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Vy(n,e){let t=mp(n.i,n.x,n.y),i=mp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function z_(n,e,t,i){let r=mp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Za(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function AM(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var gp=class{static triangulate(e,t,i=2){return hM(e,t,i)}},ao=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];H_(e),G_(i,e);let o=e.length;t.forEach(H_);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,G_(i,t[c]);let a=gp.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function H_(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function G_(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Qa=class n extends Lt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=tt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new L,d=new le,m=new L,g=new L,x=new L,_=0,f=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:_=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,m.x=f*1,m.y=-_,m.z=f*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:_=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,m.x=f*1,m.y=-_,m.z=f*0,g.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(g)}for(let b=0;b<=t;b++){let C=i+b*u*r,w=Math.sin(C),N=Math.cos(C);for(let I=0;I<=e.length-1;I++){h.x=e[I].x*w,h.y=e[I].y,h.z=e[I].x*N,o.push(h.x,h.y,h.z),d.x=b/t,d.y=I/(e.length-1),a.push(d.x,d.y);let p=c[3*I+0]*w,y=c[3*I+1],S=c[3*I+0]*N;l.push(p,y,S)}}for(let b=0;b<t;b++)for(let C=0;C<e.length-1;C++){let w=C+b*e.length,N=w,I=w+e.length,p=w+e.length+1,y=w+1;s.push(N,I,y),s.push(p,y,I)}this.setIndex(s),this.setAttribute("position",new ut(o,3)),this.setAttribute("uv",new ut(a,2)),this.setAttribute("normal",new ut(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var wi=class n extends Lt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,d=t/c,m=[],g=[],x=[],_=[];for(let f=0;f<u;f++){let b=f*d-o;for(let C=0;C<l;C++){let w=C*h-s;g.push(w,-b,0),x.push(0,0,1),_.push(C/a),_.push(1-f/c)}}for(let f=0;f<c;f++)for(let b=0;b<a;b++){let C=b+l*f,w=b+l*(f+1),N=b+1+l*(f+1),I=b+1+l*f;m.push(C,w,I),m.push(w,N,I)}this.setIndex(m),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ec=class n extends Lt{constructor(e=new Mo([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(s,3)),this.setAttribute("uv",new ut(o,2));function l(u){let h=r.length/3,d=u.extractPoints(t),m=d.shape,g=d.holes;ao.isClockWise(m)===!1&&(m=m.reverse());for(let _=0,f=g.length;_<f;_++){let b=g[_];ao.isClockWise(b)===!0&&(g[_]=b.reverse())}let x=ao.triangulateShape(m,g);for(let _=0,f=g.length;_<f;_++){let b=g[_];m=m.concat(b)}for(let _=0,f=m.length;_<f;_++){let b=m[_];r.push(b.x,b.y,0),s.push(0,0,1),o.push(b.x,b.y)}for(let _=0,f=x.length;_<f;_++){let b=x[_],C=b[0]+h,w=b[1]+h,N=b[2]+h;i.push(C,w,N),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return IM(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function IM(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var tc=class n extends Lt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new L,d=new L,m=[],g=[],x=[],_=[];for(let f=0;f<=i;f++){let b=[],C=f/i,w=o+C*a,N=e*Math.cos(w),I=Math.sqrt(e*e-N*N),p=0;f===0&&o===0?p=.5/t:f===i&&c===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){let S=y/t,E=r+S*s;h.x=-I*Math.cos(E),h.y=N,h.z=I*Math.sin(E),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),_.push(S+p,1-C),b.push(l++)}u.push(b)}for(let f=0;f<i;f++)for(let b=0;b<t;b++){let C=u[f][b+1],w=u[f][b],N=u[f+1][b],I=u[f+1][b+1];(f!==0||o>0)&&m.push(C,w,I),(f!==i-1||c<Math.PI)&&m.push(w,N,I)}this.setIndex(m),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var nc=class n extends Lt{constructor(e=new $a(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new le,u=new L,h=[],d=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(m,2));function x(){for(let C=0;C<t;C++)_(C);_(s===!1?t:0),b(),f()}function _(C){u=e.getPointAt(C/t,u);let w=o.normals[C],N=o.binormals[C];for(let I=0;I<=r;I++){let p=I/r*Math.PI*2,y=Math.sin(p),S=-Math.cos(p);c.x=S*w.x+y*N.x,c.y=S*w.y+y*N.y,c.z=S*w.z+y*N.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function f(){for(let C=1;C<=t;C++)for(let w=1;w<=r;w++){let N=(r+1)*(C-1)+(w-1),I=(r+1)*C+(w-1),p=(r+1)*C+w,y=(r+1)*(C-1)+w;g.push(N,I,y),g.push(I,p,y)}}function b(){for(let C=0;C<=t;C++)for(let w=0;w<=r;w++)l.x=C/t,l.y=w/r,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new fp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(W_(r))r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(W_(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=fs(n[t]);for(let r in i)e[r]=i[r]}return e}function W_(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function RM(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var zh={clone:fs,merge:Mn},CM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=CM,this.fragmentShader=PM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=RM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new je().setHex(r.value);break;case"v2":this.uniforms[i].value=new le().fromArray(r.value);break;case"v3":this.uniforms[i].value=new L().fromArray(r.value);break;case"v4":this.uniforms[i].value=new St().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Hu=class extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},To=class extends ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bh,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ic=class extends To{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Gu=class extends ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=by,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wu=class extends ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function no(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function gu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ir=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qu=class extends Ir{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:up,endingEnd:up}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case hp:s=e,a=2*t-i;break;case dp:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case hp:o=e,c=2*i-t;break;case dp:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-t)/(r-t),x=g*g,_=x*g,f=-d*_+2*d*x-d*g,b=(1+d)*_+(-1.5-2*d)*x+(-.5+d)*g+1,C=(-1-m)*_+(1.5+m)*x+.5*g,w=m*_-m*x;for(let N=0;N!==a;++N)s[N]=f*o[u+N]+b*o[l+N]+C*o[c+N]+w*o[h+N];return s}},Xu=class extends Ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[c+d]*u;return s}},$u=class extends Ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yu=class extends Ir{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-t)/(r-t),x=1-g;for(let _=0;_!==a;++_)s[_]=o[l+_]*x+o[c+_]*g;return s}let d=a*2,m=e-1;for(let g=0;g!==a;++g){let x=o[l+g],_=o[c+g],f=m*d+g*2,b=h[f],C=h[f+1],w=e*d+g*2,N=u[w],I=u[w+1],p=DM(i,t,b,N,r);s[g]=zy(p,x,C,I,_)}return s}};function zy(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function NM(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function DM(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=zy(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=NM(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var ei=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=no(t,this.TimeBufferType),this.values=no(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:no(e.times,Array),values:no(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),gu(e.settings)&&(i.settings={inTangents:no(e.settings.inTangents,Array),outTangents:no(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case Cu:t=this.InterpolantFactoryMethodLinear;break;case vu:t=this.InterpolantFactoryMethodSmooth;break;case lp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Cu;case this.InterpolantFactoryMethodSmooth:return vu;case this.InterpolantFactoryMethodBezier:return lp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;gu(this.settings)&&(q_(this.settings.inTangents,e),q_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;gu(this.settings)&&(X_(this.settings.inTangents,e),X_(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Xe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&EE(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===vu,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*i,d=h-i,m=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[h+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,gu(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function q_(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function X_(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Cu;var Rr=class extends ei{constructor(e,t,i){super(e,t,i)}};Rr.prototype.ValueTypeName="bool";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=Da;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var ju=class extends ei{constructor(e,t,i,r){super(e,t,i,r)}};ju.prototype.ValueTypeName="color";var Ku=class extends ei{constructor(e,t,i,r){super(e,t,i,r)}};Ku.prototype.ValueTypeName="number";var Ju=class extends Ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ln.slerpFlat(s,0,o,l-a,o,l,c);return s}},rc=class extends ei{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ju(this.times,this.values,this.getValueSize(),e)}};rc.prototype.ValueTypeName="quaternion";rc.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends ei{constructor(e,t,i){super(e,t,i)}};Cr.prototype.ValueTypeName="string";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=Da;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class extends ei{constructor(e,t,i,r){super(e,t,i,r)}};Zu.prototype.ValueTypeName="vector";var Qu=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let m=l[h],g=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hy=new Qu,eh=class{constructor(e){this.manager=e!==void 0?e:Hy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var _u=new L,yu=new Ln,Ui=new L,sc=class extends Mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_u,yu,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_u,yu,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(_u,yu,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_u,yu,Ui.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Mr=new L,$_=new le,Y_=new le,Dn=class extends sc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,$_,Y_),t.subVectors(Y_,$_)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(so*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ao=class extends sc{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var io=-90,ro=1,or=class extends Mi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Dn(io,ro,e,t);r.layers=this.layers,this.add(r);let s=new Dn(io,ro,e,t);s.layers=this.layers,this.add(s);let o=new Dn(io,ro,e,t);o.layers=this.layers,this.add(o);let a=new Dn(io,ro,e,t);a.layers=this.layers,this.add(a);let c=new Dn(io,ro,e,t);c.layers=this.layers,this.add(c);let l=new Dn(io,ro,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},th=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Jp="\\[\\]\\.:\\/",LM=new RegExp("["+Jp+"]","g"),Zp="[^"+Jp+"]",OM="[^"+Jp.replace("\\.","")+"]",UM=/((?:WC+[\/:])*)/.source.replace("WC",Zp),FM=/(WCOD+)?/.source.replace("WCOD",OM),kM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zp),BM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zp),VM=new RegExp("^"+UM+FM+kM+BM+"$"),zM=["material","materials","bones","map"],xu=["__proto__","constructor","prototype"],_p=class{constructor(e,t,i){let r=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(LM,"")}static parseTrackName(e){let t=VM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);zM.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(xu.includes(i)||xu.includes(t.objectIndex)||xu.includes(r)||xu.includes(s)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=_p;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l3=new Float32Array(1);var j_=new dt,oc=class{constructor(e,t,i=0,r=1/0){this.ray=new Ar(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return j_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(j_),this}intersectObject(e,t=!0,i=[]){return yp(e,this,i,t),i.sort(K_),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)yp(e[r],this,i,t);return i.sort(K_),i}};function K_(n,e){return n.distance-e.distance}function yp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)yp(s[o],e,t,!0)}}var Io=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var xp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var ac=class extends Ei{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Qp(n,e,t,i){let r=HM(i);switch(t){case kp:return n*e;case Vp:return n*e/r.components*r.byteLength;case oh:return n*e/r.components*r.byteLength;case Dr:return n*e*2/r.components*r.byteLength;case ah:return n*e*2/r.components*r.byteLength;case Bp:return n*e*3/r.components*r.byteLength;case ni:return n*e*4/r.components*r.byteLength;case ch:return n*e*4/r.components*r.byteLength;case fc:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mc:case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:case dh:return Math.max(n,16)*Math.max(e,8)/4;case lh:case hh:return Math.max(n,8)*Math.max(e,8)/2;case fh:case ph:case gh:case _h:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mh:case _c:case yh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Th:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Dh:case Lh:case Oh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Uh:case Fh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yc:case kh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function HM(n){switch(n){case ti:case Lp:return{byteLength:1,components:1};case Po:case Op:case kn:return{byteLength:2,components:1};case rh:case sh:return{byteLength:2,components:4};case Ai:case ih:case Wn:return{byteLength:4,components:1};case Up:case Fp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ux(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function KM(n){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,d=u.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,u,h),c.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,u){let h=l.array,d=l.updateRanges;if(n.bindBuffer(u,c),d.length===0)n.bufferSubData(u,0,h);else{d.sort(r);let m=0;for(let g=1;g<d.length;g++){let x=d[m],_=d[g];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++m,d[m]=_)}d.length=m+1;for(let g=0,x=d.length;g<x;g++){let _=d[g];n.bufferSubData(u,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:s,remove:o,update:a}}var JM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZM=`#ifdef USE_ALPHAHASH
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
#endif`,QM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ew=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iw=`#ifdef USE_AOMAP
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
#endif`,rw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sw=`#ifdef USE_BATCHING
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
#endif`,ow=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uw=`#ifdef USE_IRIDESCENCE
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
#endif`,hw=`#ifdef USE_BUMPMAP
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
#endif`,dw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_w=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vw=`#define PI 3.141592653589793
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
} // validated`,bw=`vec3 transformedNormal = objectNormal;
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
#endif`,Sw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ew=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ww=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Aw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iw=`#ifdef USE_ENVMAP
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
#endif`,Rw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cw=`#ifdef USE_ENVMAP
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
#endif`,Pw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nw=`#ifdef USE_ENVMAP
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
#endif`,Dw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ow=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fw=`#ifdef USE_GRADIENTMAP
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
}`,kw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hw=`#ifdef USE_ANISOTROPY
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
#endif`,Gw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ww=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$w=`PhysicalMaterial material;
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
#endif`,Yw=`uniform sampler2D dfgLUT;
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
}`,jw=`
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
#endif`,Kw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oT=`#if defined( USE_POINTS_UV )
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
#endif`,aT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uT=`#if defined( USE_MORPHCOLORS )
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
#endif`,hT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dT=`#ifdef USE_MORPHTARGETS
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
#endif`,fT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_T=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xT=`#ifdef USE_NORMALMAP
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
#endif`,vT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ST=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ET=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,TT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,PT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,NT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,OT=`float getShadowMask() {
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
}`,UT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,FT=`#ifdef USE_SKINNING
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
#endif`,kT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BT=`#ifdef USE_SKINNING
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
#endif`,VT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,HT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,WT=`#ifdef USE_TRANSMISSION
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
#endif`,qT=`#ifdef USE_TRANSMISSION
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
#endif`,XT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$T=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,KT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,JT=`uniform sampler2D t2D;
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
}`,ZT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QT=`uniform float backgroundBlurriness;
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`#include <common>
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
}`,i1=`#if DEPTH_PACKING == 3200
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
}`,r1=`#define DISTANCE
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
}`,s1=`#define DISTANCE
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`uniform float scale;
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
}`,l1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,h1=`uniform vec3 diffuse;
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
}`,d1=`#define LAMBERT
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
}`,f1=`#define LAMBERT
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
}`,p1=`#define MATCAP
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
}`,m1=`#define MATCAP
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
}`,g1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,x1=`#define PHONG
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
}`,v1=`#define STANDARD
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
}`,b1=`#define STANDARD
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
}`,S1=`#define TOON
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
}`,E1=`#define TOON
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
}`,M1=`uniform float size;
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
}`,w1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,A1=`uniform vec3 color;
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
}`,I1=`uniform float rotation;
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
}`,R1=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:JM,alphahash_pars_fragment:ZM,alphamap_fragment:QM,alphamap_pars_fragment:ew,alphatest_fragment:tw,alphatest_pars_fragment:nw,aomap_fragment:iw,aomap_pars_fragment:rw,batching_pars_vertex:sw,batching_vertex:ow,begin_vertex:aw,beginnormal_vertex:cw,bsdfs:lw,iridescence_fragment:uw,bumpmap_pars_fragment:hw,clipping_planes_fragment:dw,clipping_planes_pars_fragment:fw,clipping_planes_pars_vertex:pw,clipping_planes_vertex:mw,color_fragment:gw,color_pars_fragment:_w,color_pars_vertex:yw,color_vertex:xw,common:vw,defaultnormal_vertex:bw,displacementmap_pars_vertex:Sw,displacementmap_vertex:Ew,emissivemap_fragment:Mw,emissivemap_pars_fragment:ww,colorspace_fragment:Tw,colorspace_pars_fragment:Aw,envmap_fragment:Iw,envmap_common_pars_fragment:Rw,envmap_pars_fragment:Cw,envmap_pars_vertex:Pw,envmap_physical_pars_fragment:Hw,envmap_vertex:Nw,fog_vertex:Dw,fog_pars_vertex:Lw,fog_fragment:Ow,fog_pars_fragment:Uw,gradientmap_pars_fragment:Fw,lightmap_pars_fragment:kw,lights_lambert_fragment:Bw,lights_lambert_pars_fragment:Vw,lights_pars_begin:zw,lights_toon_fragment:Gw,lights_toon_pars_fragment:Ww,lights_phong_fragment:qw,lights_phong_pars_fragment:Xw,lights_physical_fragment:$w,lights_physical_pars_fragment:Yw,lights_fragment_begin:jw,lights_fragment_maps:Kw,lights_fragment_end:Jw,lightprobes_pars_fragment:Zw,logdepthbuf_fragment:Qw,logdepthbuf_pars_fragment:eT,logdepthbuf_pars_vertex:tT,logdepthbuf_vertex:nT,map_fragment:iT,map_pars_fragment:rT,map_particle_fragment:sT,map_particle_pars_fragment:oT,metalnessmap_fragment:aT,metalnessmap_pars_fragment:cT,morphinstance_vertex:lT,morphcolor_vertex:uT,morphnormal_vertex:hT,morphtarget_pars_vertex:dT,morphtarget_vertex:fT,normal_fragment_begin:pT,normal_fragment_maps:mT,normal_pars_fragment:gT,normal_pars_vertex:_T,normal_vertex:yT,normalmap_pars_fragment:xT,clearcoat_normal_fragment_begin:vT,clearcoat_normal_fragment_maps:bT,clearcoat_pars_fragment:ST,iridescence_pars_fragment:ET,opaque_fragment:MT,packing:wT,premultiplied_alpha_fragment:TT,project_vertex:AT,dithering_fragment:IT,dithering_pars_fragment:RT,roughnessmap_fragment:CT,roughnessmap_pars_fragment:PT,shadowmap_pars_fragment:NT,shadowmap_pars_vertex:DT,shadowmap_vertex:LT,shadowmask_pars_fragment:OT,skinbase_vertex:UT,skinning_pars_vertex:FT,skinning_vertex:kT,skinnormal_vertex:BT,specularmap_fragment:VT,specularmap_pars_fragment:zT,tonemapping_fragment:HT,tonemapping_pars_fragment:GT,transmission_fragment:WT,transmission_pars_fragment:qT,uv_pars_fragment:XT,uv_pars_vertex:$T,uv_vertex:YT,worldpos_vertex:jT,background_vert:KT,background_frag:JT,backgroundCube_vert:ZT,backgroundCube_frag:QT,cube_vert:e1,cube_frag:t1,depth_vert:n1,depth_frag:i1,distance_vert:r1,distance_frag:s1,equirect_vert:o1,equirect_frag:a1,linedashed_vert:c1,linedashed_frag:l1,meshbasic_vert:u1,meshbasic_frag:h1,meshlambert_vert:d1,meshlambert_frag:f1,meshmatcap_vert:p1,meshmatcap_frag:m1,meshnormal_vert:g1,meshnormal_frag:_1,meshphong_vert:y1,meshphong_frag:x1,meshphysical_vert:v1,meshphysical_frag:b1,meshtoon_vert:S1,meshtoon_frag:E1,points_vert:M1,points_frag:w1,shadow_vert:T1,shadow_frag:A1,sprite_vert:I1,sprite_frag:R1},ps=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ba(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sr(5,5,5),s=new Un({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:ls});s.uniforms.tEquirect.value=t;let o=new nn(r,s),a=t.minFilter;return t.minFilter===Ti&&(t.minFilter=gn),new or(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Wh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new or(1,10,null),this._boxMesh=new nn(new sr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ar||e.mapping===Nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wy(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gy(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qh(n,e,t){return new ps(n,{minFilter:Ti,generateMipmaps:e,type:kn,colorSpace:La,depthBuffer:t})}function Lo(n,e,t){return new Un({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Fn,blending:ls,depthTest:!1,depthWrite:!1})}function Gy(n){return Lo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wy(n){return Lo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var C1=256,qy=256,P1=512,nm=class{constructor(e){this._cubeMapGenerator=new Wh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(xc(6/s),16),C1),a=Math.min(2*o,qy),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=qh(o,!1,!1),i.texture.minFilter=gn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=N1());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===ar||e.mapping===Nr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(xc(r),qy),P1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function N1(){return Lo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Gi={basic:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Mn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Mn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Mn([Ee.points,Ee.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Mn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Mn([Ee.common,Ee.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Mn([Ee.sprite,Ee.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Mn([Ee.common,Ee.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Mn([Ee.lights,Ee.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Gi.physical={uniforms:Mn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Hh={r:0,b:0,g:0},D1=new dt,hx=new Je;hx.set(-1,0,0,0,1,0,0,0,1);function L1(n,e,t,i,r,s){let o=new je(0),a=r===!0?0:1,c,l,u=null,h=0,d=null,m=new WeakMap,g=null;function x(N){let I=N.isScene===!0?N.background:null;if(I&&I.isTexture){let p=I.mapping;(p===ar||p===Nr||p===hc||p===dc)&&N.backgroundBlurriness>0&&I.isPMREMTexture===!1?I=_(N):I=e.get(I)}return I}function _(N){let I=N.background,p=m.get(N);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(N,p));let y=N.backgroundBlurriness;if(p.texture!==I||p.version!==I.pmremVersion||p.blurriness!==y){let S=I.image;if(!(S&&(I.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;g===null&&(g=new nm(n)),p.renderTarget=g.fromTexture(I,y,p.renderTarget),p.texture!==I&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),I.addEventListener("dispose",p.onTextureDispose),p.texture=I),p.version=I.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function f(N){let I=!1,p=x(N);p===null?C(o,a):p&&p.isColor&&(C(p,1),I=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(N,I){let p=x(I);p&&p.isCubeTexture?(l===void 0&&(l=new nn(new sr(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:fs(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(D1.makeRotationFromEuler(I.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hx),l.material.toneMapped=lt.getTransfer(p.colorSpace)!==bt,(u!==p||h!==p.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=p,h=p.version,d=n.toneMapping),l.layers.enableAll(),N.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new nn(new wi(2,2),new Un({name:"BackgroundMaterial",uniforms:fs(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.toneMapped=lt.getTransfer(p.colorSpace)!==bt,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||h!==p.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=p,h=p.version,d=n.toneMapping),c.layers.enableAll(),N.unshift(c,c.geometry,c.material,0,0,null))}function C(N,I){N.getRGB(Hh,Kp(n)),t.buffers.color.setClear(Hh.r,Hh.g,Hh.b,I,s)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(N,I=1){o.set(N),a=I,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(N){a=N,C(o,a)},render:f,addToRenderList:b,dispose:w}}function O1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(T,R,v,k,B){let W=!1,z=h(T,k,v,R);s!==z&&(s=z,l(s.object)),W=m(T,k,v,B),W&&g(T,k,v,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,w(T,R,v,k),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function h(T,R,v,k){let B=k.wireframe===!0,W=i[R.id];W===void 0&&(W={},i[R.id]=W);let z=T.isInstancedMesh===!0?T.id:0,ee=W[z];ee===void 0&&(ee={},W[z]=ee);let q=ee[v.id];q===void 0&&(q={},ee[v.id]=q);let Q=q[B];return Q===void 0&&(Q=d(c()),q[B]=Q),Q}function d(T){let R=[],v=[],k=[];for(let B=0;B<t;B++)R[B]=0,v[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:v,attributeDivisors:k,object:T,attributes:{},index:null}}function m(T,R,v,k){let B=s.attributes,W=R.attributes,z=0,ee=v.getAttributes();for(let q in ee)if(ee[q].location>=0){let he=B[q],Te=W[q];if(Te===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(Te=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(Te=T.instanceColor)),he===void 0||he.attribute!==Te||Te&&he.data!==Te.data)return!0;z++}return s.attributesNum!==z||s.index!==k}function g(T,R,v,k){let B={},W=R.attributes,z=0,ee=v.getAttributes();for(let q in ee)if(ee[q].location>=0){let he=W[q];he===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(he=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(he=T.instanceColor));let Te={};Te.attribute=he,he&&he.data&&(Te.data=he.data),B[q]=Te,z++}s.attributes=B,s.attributesNum=z,s.index=k}function x(){let T=s.newAttributes;for(let R=0,v=T.length;R<v;R++)T[R]=0}function _(T){f(T,0)}function f(T,R){let v=s.newAttributes,k=s.enabledAttributes,B=s.attributeDivisors;v[T]=1,k[T]===0&&(n.enableVertexAttribArray(T),k[T]=1),B[T]!==R&&(n.vertexAttribDivisor(T,R),B[T]=R)}function b(){let T=s.newAttributes,R=s.enabledAttributes;for(let v=0,k=R.length;v<k;v++)R[v]!==T[v]&&(n.disableVertexAttribArray(v),R[v]=0)}function C(T,R,v,k,B,W,z){z===!0?n.vertexAttribIPointer(T,R,v,B,W):n.vertexAttribPointer(T,R,v,k,B,W)}function w(T,R,v,k){x();let B=k.attributes,W=v.getAttributes(),z=R.defaultAttributeValues;for(let ee in W){let q=W[ee];if(q.location>=0){let Q=B[ee];if(Q===void 0&&(ee==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),ee==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),Q!==void 0){let he=Q.normalized,Te=Q.itemSize,Qe=e.get(Q);if(Qe===void 0)continue;let Z=Qe.buffer,de=Qe.type,Ae=Qe.bytesPerElement,Ue=de===n.INT||de===n.UNSIGNED_INT||Q.gpuType===ih;if(Q.isInterleavedBufferAttribute){let pe=Q.data,qe=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,wt=Q.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let me=0;me<q.locationSize;me++)f(q.location+me,pe.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let me=0;me<q.locationSize;me++)_(q.location+me);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let me=0;me<q.locationSize;me++)C(q.location+me,Te/q.locationSize,de,he,qe*Ae,(wt+Te/q.locationSize*me)*Ae,Ue)}else{if(Q.isInstancedBufferAttribute){for(let pe=0;pe<q.locationSize;pe++)f(q.location+pe,Q.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pe=0;pe<q.locationSize;pe++)_(q.location+pe);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let pe=0;pe<q.locationSize;pe++)C(q.location+pe,Te/q.locationSize,de,he,Te*Ae,Te/q.locationSize*pe*Ae,Ue)}}else if(z!==void 0){let he=z[ee];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(q.location,he);break;case 3:n.vertexAttrib3fv(q.location,he);break;case 4:n.vertexAttrib4fv(q.location,he);break;default:n.vertexAttrib1fv(q.location,he)}}}}b()}function N(){S();for(let T in i){let R=i[T];for(let v in R){let k=R[v];for(let B in k){let W=k[B];for(let z in W)u(W[z].object),delete W[z];delete k[B]}}delete i[T]}}function I(T){if(i[T.id]===void 0)return;let R=i[T.id];for(let v in R){let k=R[v];for(let B in k){let W=k[B];for(let z in W)u(W[z].object),delete W[z];delete k[B]}}delete i[T.id]}function p(T){for(let R in i){let v=i[R];for(let k in v){let B=v[k];if(B[T.id]===void 0)continue;let W=B[T.id];for(let z in W)u(W[z].object),delete W[z];delete B[T.id]}}}function y(T){for(let R in i){let v=i[R],k=T.isInstancedMesh===!0?T.id:0,B=v[k];if(B!==void 0){for(let W in B){let z=B[W];for(let ee in z)u(z[ee].object),delete z[ee];delete B[W]}delete v[k],Object.keys(v).length===0&&delete i[R]}}}function S(){E(),o=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:S,resetDefaultState:E,dispose:N,releaseStatesOfGeometry:I,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:_,disableUnusedAttributes:b}}function U1(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let m=0;m<u;m++)d+=l[m];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function F1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(p){return!(p!==ni&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let y=p===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==ti&&p!==Wn&&!y&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ge("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=n.getParameter(n.MAX_SAMPLES),I=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:w,maxSamples:N,samples:I}}function k1(n){let e=this,t=null,i=0,r=!1,s=!1,o=new mn,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||i!==0||r;return r=d,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,m){let g=h.clippingPlanes,x=h.clipIntersection,_=h.clipShadows,f=n.get(h);if(!r||g===null||g.length===0||s&&!_)s?u(null):l();else{let b=s?0:i,C=b*4,w=f.clippingState||null;c.value=w,w=u(g,d,C,m);for(let N=0;N!==C;++N)w[N]=t[N];f.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,m,g){let x=h!==null?h.length:0,_=null;if(x!==0){if(_=c.value,g!==!0||_===null){let f=m+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(_===null||_.length<f)&&(_=new Float32Array(f));for(let C=0,w=m;C!==x;++C,w+=4)o.copy(h[C]).applyMatrix4(b,a),o.normal.toArray(_,w),_[w+3]=o.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}var Xy=256,B1=3,V1=20,dx=256,fx=16,z1=3,H1=new L,G1=new je,Do=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=H1}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(G1));let _=new or(i,r,u);return _.position.copy(a),_.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xy,xc(e))}_fromTexture(e,t){e.mapping===ar||e.mapping===Nr?this._setSize(e.image.length===0?Xy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=qh(e,!1,!1),i=Math.log2(e)-B1;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=W1(),this._integrationMaterial=q1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/fx);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-z1)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(dx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=X1());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function W1(){return Lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dx}u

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
	`)}function q1(){return Lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fx}},`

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
	`)}function X1(){return Lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V1}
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
	`)}function $1(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,m=!1){return d==null?null:m?o(d):s(d)}function s(d){if(d&&d.isTexture){let m=d.mapping;if(m===hc||m===dc)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new ps(g.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,g=m===hc||m===dc,x=m===ar||m===Nr;if(g||x){let _=t.get(d),f=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Do(n)),_=g?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{let b=d.image;return g&&b&&b.height>0||x&&b&&c(b)?(i===null&&(i=new Do(n)),_=g?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",u),_.texture):null}}}return d}function a(d,m){return m===hc?d.mapping=ar:m===dc&&(d.mapping=Nr),d}function c(d){let m=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&m++;return m===g}function l(d){let m=d.target;m.removeEventListener("dispose",l);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(d){let m=d.target;m.removeEventListener("dispose",u);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function Y1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ci("WebGLRenderer: "+i+" extension not supported."),r}}}function j1(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);let x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let _ in x)e.update(x[_],n.ARRAY_BUFFER)}function h(g){let x=g.index,_=g.attributes.position,f=0;if(_===void 0)return;let b=x!==null?x.count:_.count-1,C=_.count>=65535?yo:_o,w=new C(Math.ceil(b/3)*6,1),N=w.array;if(x!==null){let p=x.array;f=x.version;for(let y=0,S=0;y<b;y+=3){let E=p[y+0],T=p[y+1],R=p[y+2];N[S++]=E,N[S++]=T,N[S++]=T,N[S++]=R,N[S++]=R,N[S++]=E}}else{f=_.version;for(let p=0,y=0;p<b;p+=3){let S=p+0,E=p+1,T=p+2;N[y++]=S,N[y++]=E,N[y++]=E,N[y++]=T,N[y++]=T,N[y++]=S}}w.version=f;let I=s.get(g);I&&e.remove(I),s.set(g,w)}function d(g){let x=s.get(g);if(x){let _=g.index;_!==null&&x.version<_.version&&h(g)}else h(g);return s.get(g)}function m(){for(let g in r){let x=r[g].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:d,dispose:m}}function K1(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function l(h,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,h*o,m),t.update(d,i,m))}function u(h,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,m);let x=0;for(let _=0;_<m;_++)x+=d[_];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function J1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Z1(n,e,t){let i=new WeakMap,r=new St;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let S=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],C=0;m===!0&&(C=1),g===!0&&(C=2),x===!0&&(C=3);let w=a.attributes.position.count*C,N=1;w>e.maxTextureSize&&(N=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let I=new Float32Array(w*N*4*h),p=new ka(I,w,N,h);p.type=Wn,p.needsUpdate=!0;let y=C*4;for(let E=0;E<h;E++){let T=_[E],R=f[E],v=b[E],k=w*N*4*E;for(let B=0;B<T.count;B++){let W=B*y;m===!0&&(r.fromBufferAttribute(T,B),I[k+W+0]=r.x,I[k+W+1]=r.y,I[k+W+2]=r.z,I[k+W+3]=0),g===!0&&(r.fromBufferAttribute(R,B),I[k+W+4]=r.x,I[k+W+5]=r.y,I[k+W+6]=r.z,I[k+W+7]=0),x===!0&&(r.fromBufferAttribute(v,B),I[k+W+8]=r.x,I[k+W+9]=r.y,I[k+W+10]=r.z,I[k+W+11]=v.itemSize===4?r.w:1)}}d={count:h,texture:p,size:new le(w,N)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Q1(n,e,t,i,r){let s=new WeakMap;function o(l){let u=r.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return d}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var eA={[Tp]:"LINEAR_TONE_MAPPING",[Ap]:"REINHARD_TONE_MAPPING",[Ip]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[Cp]:"AGX_TONE_MAPPING",[Pp]:"NEUTRAL_TONE_MAPPING",[Rp]:"CUSTOM_TONE_MAPPING"};function tA(n,e,t,i,r,s){let o=new On(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Lt;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));let h=new Hu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nn(u,h),m=new Ao(-1,1,1,-1,0,1),g=null,x=null,_=!1,f,b=null,C=[],w=!1,N=performance.now();this.setSize=function(I,p){o.setSize(I,p),a!==null&&a.setSize(I,p),c!==null&&c.setSize(I,p);for(let y=0;y<C.length;y++){let S=C[y];S.setSize&&S.setSize(I,p)}},this.setEffects=function(I){C=I,w=C.length>0&&C[0].isRenderPass===!0;let p=o.width,y=o.height;C.length>0&&a===null&&(a=new On(p,y,{type:kn,depthBuffer:!1,stencilBuffer:!1}),c=new On(p,y,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&C.some(E=>E.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new rr(p,y),s===!0&&(l.format=zi,l.type=hs)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let E=0;E<C.length;E++){let T=C[E];T.setSize&&T.setSize(p,y),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(I,p){if(_||I.toneMapping===ui&&C.length===0)return!1;if(b=p,p!==null){let y=p.width,S=p.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return w===!1&&I.setRenderTarget(o),f=I.toneMapping,I.toneMapping=ui,!0},this.hasRenderPass=function(){return w},this.end=function(I){I.toneMapping=f,_=!0;let p=performance.now(),y=(p-N)/1e3;N=p;let S=o,E=a;for(let T=0;T<C.length;T++){let R=C[T];R.enabled!==!1&&(R.render(I,E,S,y),R.needsSwap!==!1&&(S=E,E=E===a?c:a))}if(g!==I.outputColorSpace||x!==I.toneMapping){g=I.outputColorSpace,x=I.toneMapping,h.defines={},lt.getTransfer(g)===bt&&(h.defines.SRGB_TRANSFER="");let T=eA[x];T&&(h.defines[T]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,I.setRenderTarget(b),I.render(d,m),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var px=new Gn,mx=new rr(1,1),gx=new Va(1),_x=new ka,yx=new Du,xx=new Ba,$y=[],Yy=[],jy=new Float32Array(16),Ky=new Float32Array(9),Jy=new Float32Array(4);function Oo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=$y[r];if(s===void 0&&(s=new Float32Array(r),$y[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function rn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $h(n,e){let t=Yy[e];t===void 0&&(t=new Int32Array(e),Yy[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function iA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function rA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function sA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function oA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,i))return;Jy.set(i),n.uniformMatrix2fv(this.addr,!1,Jy),sn(t,i)}}function aA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,i))return;Ky.set(i),n.uniformMatrix3fv(this.addr,!1,Ky),sn(t,i)}}function cA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,i))return;jy.set(i),n.uniformMatrix4fv(this.addr,!1,jy),sn(t,i)}}function lA(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function uA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function hA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function dA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function fA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function pA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function mA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function gA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function Yh(n){return n.version===0&&(n.compareFunction=Gp,n.needsUpdate=!0),n}function _A(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Yh(mx):s=px,t.setTexture2D(e||s,r)}function yA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||yx,r)}function xA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Yh(gx):s=xx,t.setTextureCube(e||s,r)}function vA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_x,r)}function bA(n){switch(n){case 5126:return nA;case 35664:return iA;case 35665:return rA;case 35666:return sA;case 35674:return oA;case 35675:return aA;case 35676:return cA;case 5124:case 35670:return lA;case 35667:case 35671:return uA;case 35668:case 35672:return hA;case 35669:case 35673:return dA;case 5125:return fA;case 36294:return pA;case 36295:return mA;case 36296:return gA;case 35678:case 36198:case 36298:case 36306:case 35682:return _A;case 35679:case 36299:case 36307:return yA;case 35680:case 36300:case 36308:case 36293:return xA;case 36289:case 36303:case 36311:case 36292:return vA}}function SA(n,e){n.uniform1fv(this.addr,e)}function EA(n,e){let t=Oo(e,this.size,2);n.uniform2fv(this.addr,t)}function MA(n,e){let t=Oo(e,this.size,3);n.uniform3fv(this.addr,t)}function wA(n,e){let t=Oo(e,this.size,4);n.uniform4fv(this.addr,t)}function TA(n,e){let t=Oo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function AA(n,e){let t=Oo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function IA(n,e){let t=Oo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function RA(n,e){n.uniform1iv(this.addr,e)}function CA(n,e){n.uniform2iv(this.addr,e)}function PA(n,e){n.uniform3iv(this.addr,e)}function NA(n,e){n.uniform4iv(this.addr,e)}function DA(n,e){n.uniform1uiv(this.addr,e)}function LA(n,e){n.uniform2uiv(this.addr,e)}function OA(n,e){n.uniform3uiv(this.addr,e)}function UA(n,e){n.uniform4uiv(this.addr,e)}function FA(n,e,t){let i=this.cache,r=e.length,s=$h(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Yh(mx):o=px;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function kA(n,e,t){let i=this.cache,r=e.length,s=$h(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||yx,s[o])}function BA(n,e,t){let i=this.cache,r=e.length,s=$h(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Yh(gx):o=xx;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function VA(n,e,t){let i=this.cache,r=e.length,s=$h(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||_x,s[o])}function zA(n){switch(n){case 5126:return SA;case 35664:return EA;case 35665:return MA;case 35666:return wA;case 35674:return TA;case 35675:return AA;case 35676:return IA;case 5124:case 35670:return RA;case 35667:case 35671:return CA;case 35668:case 35672:return PA;case 35669:case 35673:return NA;case 5125:return DA;case 36294:return LA;case 36295:return OA;case 36296:return UA;case 35678:case 36198:case 36298:case 36306:case 35682:return FA;case 35679:case 36299:case 36307:return kA;case 35680:case 36300:case 36308:case 36293:return BA;case 36289:case 36303:case 36311:case 36292:return VA}}var im=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bA(t.type)}},rm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zA(t.type)}},sm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},em=/(\w+)(\])?(\[|\.)?/g;function Zy(n,e){n.seq.push(e),n.map[e.id]=e}function HA(n,e,t){let i=n.name,r=i.length;for(em.lastIndex=0;;){let s=em.exec(i),o=em.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Zy(t,l===void 0?new im(a,n,e):new rm(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new sm(a),Zy(t,h)),t=h}}}var No=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);HA(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Qy(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var GA=37297,WA=0;function qA(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var ex=new Je;function XA(n){lt._getMatrix(ex,lt.workingColorSpace,n);let e=`mat3( ${ex.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Oa:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+qA(n.getShaderSource(e),a)}else return s}function $A(n,e){let t=XA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var YA={[Tp]:"Linear",[Ap]:"Reinhard",[Ip]:"Cineon",[uc]:"ACESFilmic",[Cp]:"AgX",[Pp]:"Neutral",[Rp]:"Custom"};function jA(n,e){let t=YA[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gh=new L;function KA(){lt.getLuminanceCoefficients(Gh);let n=Gh.x.toFixed(4),e=Gh.y.toFixed(4),t=Gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function JA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bc).join(`
`)}function ZA(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function QA(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function bc(n){return n!==""}function nx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ix(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var eI=/^[ \t]*#include +<([\w\d./]+)>/gm;function om(n){return n.replace(eI,tI)}function tI(n,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return om(t)}var nI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rx(n){return n.replace(nI,iI)}function iI(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function sx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var rI={[cc]:"SHADOWMAP_TYPE_PCF",[Ro]:"SHADOWMAP_TYPE_VSM"};function sI(n){return rI[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var oI={[Nr]:"ENVMAP_MODE_REFRACTION"};function aI(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":oI[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cI={[wp]:"ENVMAP_BLENDING_MULTIPLY",[yy]:"ENVMAP_BLENDING_MIX",[xy]:"ENVMAP_BLENDING_ADD"};function lI(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":cI[n.combine]||"ENVMAP_BLENDING_NONE"}function uI(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=sI(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=aI(t),h=lI(t),d=JA(t),m=ZA(s),g=r.createProgram(),x,_,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(bc).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(bc).join(`
`),_.length>0&&(_+=`
`)):(x=[sx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bc).join(`
`),_=[sx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?st.tonemapping_pars_fragment:"",t.toneMapping!==ui?jA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,$A("linearToOutputTexel",t.outputColorSpace),KA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bc).join(`
`)),o=om(o),o=nx(o,t),o=ix(o,t),a=om(a),a=nx(a,t),a=ix(a,t),o=rx(o),a=rx(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",t.glslVersion===qp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let b=f+x+o,C=f+_+a,w=Qy(r,r.VERTEX_SHADER,b),N=Qy(r,r.FRAGMENT_SHADER,C);r.attachShader(g,w),r.attachShader(g,N),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function I(E){if(n.debug.checkShaderErrors){let T=r.getProgramInfoLog(g)||"",R=r.getShaderInfoLog(w)||"",v=r.getShaderInfoLog(N)||"",k=T.trim(),B=R.trim(),W=v.trim(),z=!0,ee=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,w,N);else{let q=tx(r,w,"vertex"),Q=tx(r,N,"fragment");Xe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+q+`
`+Q)}else k!==""?Ge("WebGLProgram: Program Info Log:",k):(B===""||W==="")&&(ee=!1);ee&&(E.diagnostics={runnable:z,programLog:k,vertexShader:{log:B,prefix:x},fragmentShader:{log:W,prefix:_}})}r.deleteShader(w),r.deleteShader(N),p=new No(r,g),y=QA(r,g)}let p;this.getUniforms=function(){return p===void 0&&I(this),p};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(g,GA)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=WA++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=N,this}var hI=0,am=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new cm(e),t.set(e,i)),i}},cm=class{constructor(e){this.id=hI++,this.code=e,this.usedTimes=0}};function dI(n){return n===Dr||n===_c||n===yc}function fI(n,e,t,i,r,s){let o=new po,a=new am,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return c.add(p),p===0?"uv":`uv${p}`}function g(p,y,S,E,T,R){let v=E.fog,k=T.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,W=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||B,W),ee=d[p.type],q=i.precision;p.precision!==null&&(q=i.getMaxPrecision(p.precision),q!==p.precision&&Ge("WebGLProgram.getParameters:",p.precision,"not supported, using",q,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,he=Q!==void 0?Q.length:0,Te=0;k.morphAttributes.position!==void 0&&(Te=1),k.morphAttributes.normal!==void 0&&(Te=2),k.morphAttributes.color!==void 0&&(Te=3);let Qe,Z,de,Ae;if(ee){let _e=Gi[ee];Qe=_e.vertexShader,Z=_e.fragmentShader}else{Qe=p.vertexShader,Z=p.fragmentShader;let _e=a.getVertexShaderStage(p),et=a.getFragmentShaderStage(p);a.update(p,_e,et),de=_e.id,Ae=et.id}let Ue=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),qe=T.isInstancedMesh===!0,wt=T.isBatchedMesh===!0,me=!!p.map,Ce=!!p.matcap,be=!!z,Me=be&&z.isPMREMTexture===!0,it=!!p.aoMap,fe=!!p.lightMap,ot=!!p.bumpMap&&p.wireframe===!1,ke=!!p.normalMap,Ht=!!p.displacementMap,Tt=!!p.emissiveMap,Gt=!!p.metalnessMap,He=!!p.roughnessMap,Ke=p.anisotropy>0,O=p.clearcoat>0,mt=p.diffuseRoughness>0,Se=p.dispersion>0,Oe=p.retroreflectivity>0,oe=p.iridescence>0,Rt=p.sheen>0,Be=p.transmission>0,Y=Ke&&!!p.anisotropyMap,P=O&&!!p.clearcoatMap,M=O&&!!p.clearcoatNormalMap,F=O&&!!p.clearcoatRoughnessMap,$=mt&&!!p.diffuseRoughnessMap,j=oe&&!!p.iridescenceMap,ie=oe&&!!p.iridescenceThicknessMap,ue=Rt&&!!p.sheenColorMap,K=Rt&&!!p.sheenRoughnessMap,J=!!p.specularMap,ae=!!p.specularColorMap,ge=!!p.specularIntensityMap,D=Be&&!!p.transmissionMap,G=Be&&!!p.thicknessMap,te=!!p.gradientMap,re=!!p.alphaMap,ce=p.alphaTest>0,se=!!p.alphaHash,Ve=!!p.extensions,ne=ui;p.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ne=n.toneMapping);let $e=Me?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Pe={shaderID:ee,shaderType:p.type,shaderName:p.name,vertexShader:Qe,fragmentShader:Z,defines:p.defines,customVertexShaderID:de,customFragmentShaderID:Ae,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:q,batching:wt,batchingColor:wt&&T._colorsTexture!==null,instancing:qe,instancingColor:qe&&T.instanceColor!==null,instancingMorph:qe&&T.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:me,matcap:Ce,envMap:be,envMapMode:be&&z.mapping,envMapPMREM:Me,envMapMaxLod:Me?$e.length-1:null,envMapSize:Me?$e[0].width:null,aoMap:it,lightMap:fe,bumpMap:ot,normalMap:ke,displacementMap:Ht,emissiveMap:Tt,normalMapObjectSpace:ke&&p.normalMapType===Sy,normalMapTangentSpace:ke&&p.normalMapType===Bh,packedNormalMap:ke&&p.normalMapType===Bh&&dI(p.normalMap.format),metalnessMap:Gt,roughnessMap:He,anisotropy:Ke,anisotropyMap:Y,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:mt,diffuseRoughnessMap:$,dispersion:Se,retroreflection:Oe,iridescence:oe,iridescenceMap:j,iridescenceThicknessMap:ie,sheen:Rt,sheenColorMap:ue,sheenRoughnessMap:K,specularMap:J,specularColorMap:ae,specularIntensityMap:ge,transmission:Be,transmissionMap:D,thicknessMap:G,gradientMap:te,opaque:p.transparent===!1&&p.blending===Co&&p.alphaToCoverage===!1,alphaMap:re,alphaTest:ce,alphaHash:se,combine:p.combine,mapUv:me&&m(p.map.channel),aoMapUv:it&&m(p.aoMap.channel),lightMapUv:fe&&m(p.lightMap.channel),bumpMapUv:ot&&m(p.bumpMap.channel),normalMapUv:ke&&m(p.normalMap.channel),displacementMapUv:Ht&&m(p.displacementMap.channel),emissiveMapUv:Tt&&m(p.emissiveMap.channel),metalnessMapUv:Gt&&m(p.metalnessMap.channel),roughnessMapUv:He&&m(p.roughnessMap.channel),anisotropyMapUv:Y&&m(p.anisotropyMap.channel),clearcoatMapUv:P&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(p.sheenRoughnessMap.channel),specularMapUv:J&&m(p.specularMap.channel),specularColorMapUv:ae&&m(p.specularColorMap.channel),specularIntensityMapUv:ge&&m(p.specularIntensityMap.channel),transmissionMapUv:D&&m(p.transmissionMap.channel),thicknessMapUv:G&&m(p.thicknessMap.channel),alphaMapUv:re&&m(p.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ke||Ke),vertexNormals:!!k.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!k.attributes.uv&&(me||re),fog:!!v,useFog:p.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||k.attributes.normal===void 0&&ke===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Te,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:me&&p.map.isVideoTexture===!0&&lt.getTransfer(p.map.colorSpace)===bt,decodeVideoTextureEmissive:Tt&&p.emissiveMap.isVideoTexture===!0&&lt.getTransfer(p.emissiveMap.colorSpace)===bt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===li,flipSided:p.side===Fn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ve&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&p.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function x(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let S in p.defines)y.push(S),y.push(p.defines[S]);return p.isRawShaderMaterial===!1&&(_(y,p),f(y,p)),y.push(p.customProgramCacheKey),y.join()}function _(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function f(p,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function b(p){let y=d[p.type],S;if(y){let E=Gi[y];S=zh.clone(E.uniforms)}else S=p.uniforms;return S}function C(p,y){let S=u.get(y);return S!==void 0?++S.usedTimes:(S=new uI(n,y,p,r),l.push(S),u.set(y,S)),S}function w(p){if(--p.usedTimes===0){let y=l.indexOf(p);l[y]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function N(p){a.remove(p)}function I(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:b,acquireProgram:C,releaseProgram:w,releaseShaderCache:N,programs:l,dispose:I}}function pI(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function mI(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ox(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ax(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,g,x,_,f){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:m,material:g,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:_,group:f},n[e]=b):(b.id=d.id,b.object=d,b.geometry=m,b.material=g,b.materialVariant=o(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=_,b.group=f),e++,b}function c(d,m,g,x,_,f,b){b.reversedDepth===!0&&(_=-_);let C=a(d,m,g,x,_,f);g.transmission>0?i.push(C):g.transparent===!0?r.push(C):t.push(C)}function l(d,m,g,x,_,f){let b=a(d,m,g,x,_,f);g.transmission>0?i.unshift(b):g.transparent===!0?r.unshift(b):t.unshift(b)}function u(d,m){t.length>1&&t.sort(d||mI),i.length>1&&i.sort(m||ox),r.length>1&&r.sort(m||ox)}function h(){for(let d=e,m=n.length;d<m;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:h,sort:u}}function gI(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new ax,n.set(i,[o])):r>=s.length?(o=new ax,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function _I(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new je};break;case"SpotLight":t={position:new L,direction:new L,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function yI(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var xI=0;function vI(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bI(n){let e=new _I,t=yI(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new L,s=new dt,o=new dt;function a(l){let u=0,h=0,d=0,m=0,g=0,x=0,_=0,f=0,b=0,C=0,w=0,N=0,I=0,p=0,y=0,S=0;l.sort(vI);for(let T=0,R=l.length;T<R;T++){let v=l[T],k=v.color,B=v.intensity,W=v.distance,z=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===Dr?z=v.shadow.map.texture:z=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)u+=k.r*B,h+=k.g*B,d+=k.b*B;else if(v.isSunLight){let ee=e.get(v);if(ee.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let q=v.shadow,Q=t.get(v);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[g]=Q,i.sunShadowMap[g]=z;let he=q.getViewportCount();for(let Te=0;Te<he;Te++)i.sunShadowMatrix[x+Te]=q.getMatrix(Te),i.sunShadowCascade[x+Te]=q._cascadeData[Te];x+=he,g++}i.sun[m]=ee,m++}else if(v.isDirectionalLight){let ee=e.get(v);if(ee.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let q=v.shadow,Q=t.get(v);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[_]=Q,i.directionalShadowMap[_]=z,i.directionalShadowMatrix[_]=v.shadow.matrix,N++}i.directional[_]=ee,_++}else if(v.isSpotLight){let ee=e.get(v);ee.position.setFromMatrixPosition(v.matrixWorld),ee.color.copy(k).multiplyScalar(B),ee.distance=W,ee.coneCos=Math.cos(v.angle),ee.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),ee.decay=v.decay,i.spot[b]=ee;let q=v.shadow;if(v.map&&(i.spotLightMap[y]=v.map,y++,q.updateMatrices(v),v.castShadow&&S++),i.spotLightMatrix[b]=q.matrix,v.castShadow){let Q=t.get(v);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[b]=Q,i.spotShadowMap[b]=z,p++}b++}else if(v.isRectAreaLight){let ee=e.get(v);ee.color.copy(k).multiplyScalar(B),ee.halfWidth.set(v.width*.5,0,0),ee.halfHeight.set(0,v.height*.5,0),i.rectArea[C]=ee,C++}else if(v.isPointLight){let ee=e.get(v);if(ee.color.copy(v.color).multiplyScalar(v.intensity),ee.distance=v.distance,ee.decay=v.decay,v.castShadow){let q=v.shadow,Q=t.get(v);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[f]=Q,i.pointShadowMap[f]=z,i.pointShadowMatrix[f]=v.shadow.matrix,I++}i.point[f]=ee,f++}else if(v.isHemisphereLight){let ee=e.get(v);ee.skyColor.copy(v.color).multiplyScalar(B),ee.groundColor.copy(v.groundColor).multiplyScalar(B),i.hemi[w]=ee,w++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let E=i.hash;(E.sunLength!==m||E.directionalLength!==_||E.pointLength!==f||E.spotLength!==b||E.rectAreaLength!==C||E.hemiLength!==w||E.numSunShadows!==g||E.numDirectionalShadows!==N||E.numPointShadows!==I||E.numSpotShadows!==p||E.numSpotMaps!==y)&&(i.sun.length=m,i.directional.length=_,i.spot.length=b,i.rectArea.length=C,i.point.length=f,i.hemi.length=w,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=I,i.pointShadowMap.length=I,i.pointShadowMatrix.length=I,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+y-S,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=S,E.sunLength=m,E.directionalLength=_,E.pointLength=f,E.spotLength=b,E.rectAreaLength=C,E.hemiLength=w,E.numSunShadows=g,E.numDirectionalShadows=N,E.numPointShadows=I,E.numSpotShadows=p,E.numSpotMaps=y,i.version=xI++)}function c(l,u){let h=0,d=0,m=0,g=0,x=0,_=0,f=u.matrixWorldInverse;for(let b=0,C=l.length;b<C;b++){let w=l[b];if(w.isSunLight){let N=i.sun[h];N.direction.setFromMatrixPosition(w.matrixWorld),N.direction.transformDirection(f),h++}else if(w.isDirectionalLight){let N=i.directional[d];N.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(f),d++}else if(w.isSpotLight){let N=i.spot[g];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(f),N.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(f),g++}else if(w.isRectAreaLight){let N=i.rectArea[x];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(f),o.identity(),s.copy(w.matrixWorld),s.premultiply(f),o.extractRotation(s),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),N.halfWidth.applyMatrix4(o),N.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let N=i.point[m];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(f),m++}else if(w.isHemisphereLight){let N=i.hemi[_];N.direction.setFromMatrixPosition(w.matrixWorld),N.direction.transformDirection(f),_++}}}return{setup:a,setupView:c,state:i}}function cx(n){let e=new bI(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function c(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function SI(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new cx(n),e.set(r,[a])):s>=o.length?(a=new cx(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var EI=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MI=`uniform sampler2D shadow_pass;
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
}`,wI=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],TI=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],lx=new dt,vc=new L,tm=new L;function AI(n,e,t){let i=new os,r=new le,s=new le,o=new St,a=new Gu,c=new Wu,l={},u=t.maxTextureSize,h={[Pr]:Fn,[Fn]:Pr,[li]:li},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:EI,fragmentShader:MI}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nn(g,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let f=this.type;this.render=function(I,p,y){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||I.length===0)return;this.type===Q_&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cc);let S=n.getRenderTarget(),E=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),R=n.state;R.setBlending(ls),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let v=f!==this.type;v&&p.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(B=>B.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,B=I.length;k<B;k++){let W=I[k],z=W.shadow;if(z===void 0){Ge("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let ee=z.getFrameExtents();r.multiply(ee),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,z.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||v===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ro){if(W.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new On(r.x,r.y,{format:Dr,type:kn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new rr(r.x,r.y,Wn),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=ki,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Bt,z.map.depthTexture.magFilter=Bt}else W.isPointLight?(z.map=new ps(r.x),z.map.depthTexture=new Va(r.x,Ai)):(z.map=new On(r.x,r.y),z.map.depthTexture=new rr(r.x,r.y,Ai)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=ki,this.type===cc?(z.map.depthTexture.compareFunction=q?Hp:zp,z.map.depthTexture.minFilter=gn,z.map.depthTexture.magFilter=gn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Bt,z.map.depthTexture.magFilter=Bt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,y);let he=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let Te=0;Te<Q;Te++){let Qe=z.getCamera(Te);if(W.isPointLight){let Z=z.camera,de=z.matrix,Ae=W.distance||Z.far;Ae!==Z.far&&(Z.far=Ae,Z.updateProjectionMatrix()),vc.setFromMatrixPosition(W.matrixWorld),Z.position.copy(vc),tm.copy(Z.position),tm.add(wI[Te]),Z.up.copy(TI[Te]),Z.lookAt(tm),Z.updateMatrixWorld(),de.makeTranslation(-vc.x,-vc.y,-vc.z),lx.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(lx,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Te),n.clear();else{Te===0&&(n.setRenderTarget(z.map),n.clear());let Z=z.getViewport(Te);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),R.viewport(o)}i=z.getFrustum(Te),w(p,y,Qe,W,he,this.type)}z.isPointLightShadow!==!0&&this.type===Ro&&b(z,y),z.needsUpdate=!1}f=this.type,_.needsUpdate=!1,n.setRenderTarget(S,E,T)};function b(I,p){let y=e.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null?I.mapPass=new On(r.x,r.y,{format:Dr,type:kn}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),d.uniforms.shadow_pass.value=I.map.depthTexture,d.uniforms.resolution.value.set(I.map.width,I.map.height),d.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(p,null,y,d,x,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value.set(I.map.width,I.map.height),m.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(p,null,y,m,x,null)}function C(I,p,y,S){let E=null,T=y.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(T!==void 0)E=T;else if(E=y.isPointLight===!0?c:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let R=E.uuid,v=p.uuid,k=l[R];k===void 0&&(k={},l[R]=k);let B=k[v];B===void 0&&(B=E.clone(),k[v]=B,p.addEventListener("dispose",N)),E=B}if(E.visible=p.visible,E.wireframe=p.wireframe,S===Ro?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:h[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=n.properties.get(E);R.light=y}return E}function w(I,p,y,S,E,T){if(I.visible===!1)return;if(I.layers.test(E)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&T===Ro)&&(!I.frustumCulled||I.intersectsFrustum(i))){I.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,I.matrixWorld);let k=e.update(I),B=I.material;if(Array.isArray(B)){let W=k.groups;for(let z=0,ee=W.length;z<ee;z++){let q=W[z],Q=B[q.materialIndex];if(Q&&Q.visible){let he=C(I,Q,S,T);I.onBeforeShadow(n,I,p,y,k,he,q),n.renderBufferDirect(y,null,k,he,I,q),I.onAfterShadow(n,I,p,y,k,he,q)}}}else if(B.visible){let W=C(I,B,S,T);I.onBeforeShadow(n,I,p,y,k,W,null),n.renderBufferDirect(y,null,k,W,I,null),I.onAfterShadow(n,I,p,y,k,W,null)}}let v=I.children;for(let k=0,B=v.length;k<B;k++)w(v[k],p,y,S,E,T)}function N(I){I.target.removeEventListener("dispose",N);for(let y in l){let S=l[y],E=I.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}function II(n,e){function t(){let D=!1,G=new St,te=null,re=new St(0,0,0,0);return{setMask:function(ce){te!==ce&&!D&&(n.colorMask(ce,ce,ce,ce),te=ce)},setLocked:function(ce){D=ce},setClear:function(ce,se,Ve,ne,$e){$e===!0&&(ce*=ne,se*=ne,Ve*=ne),G.set(ce,se,Ve,ne),re.equals(G)===!1&&(n.clearColor(ce,se,Ve,ne),re.copy(G))},reset:function(){D=!1,te=null,re.set(-1,0,0,0)}}}function i(){let D=!1,G=!1,te=null,re=null,ce=null;return{setReversed:function(se){if(G!==se){let Ve=e.get("EXT_clip_control");se?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),G=se;let ne=ce;ce=null,this.setClear(ne)}},getReversed:function(){return G},setTest:function(se){se?pe(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(se){te!==se&&!D&&(n.depthMask(se),te=se)},setFunc:function(se){if(G&&(se=Dy[se]),re!==se){switch(se){case Su:n.depthFunc(n.NEVER);break;case Eu:n.depthFunc(n.ALWAYS);break;case Mu:n.depthFunc(n.LESS);break;case co:n.depthFunc(n.LEQUAL);break;case wu:n.depthFunc(n.EQUAL);break;case Tu:n.depthFunc(n.GEQUAL);break;case Au:n.depthFunc(n.GREATER);break;case Iu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=se}},setLocked:function(se){D=se},setClear:function(se){ce!==se&&(ce=se,G&&(se=1-se),n.clearDepth(se))},reset:function(){D=!1,te=null,re=null,ce=null,G=!1}}}function r(){let D=!1,G=null,te=null,re=null,ce=null,se=null,Ve=null,ne=null,$e=null;return{setTest:function(Pe){D||(Pe?pe(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Pe){G!==Pe&&!D&&(n.stencilMask(Pe),G=Pe)},setFunc:function(Pe,_e,et){(te!==Pe||re!==_e||ce!==et)&&(n.stencilFunc(Pe,_e,et),te=Pe,re=_e,ce=et)},setOp:function(Pe,_e,et){(se!==Pe||Ve!==_e||ne!==et)&&(n.stencilOp(Pe,_e,et),se=Pe,Ve=_e,ne=et)},setLocked:function(Pe){D=Pe},setClear:function(Pe){$e!==Pe&&(n.clearStencil(Pe),$e=Pe)},reset:function(){D=!1,G=null,te=null,re=null,ce=null,se=null,Ve=null,ne=null,$e=null}}}let s=new t,o=new i,a=new r,c={},l=new WeakMap,u={},h={},d={},m=new WeakMap,g=[],x=null,_=!1,f=null,b=null,C=null,w=null,N=null,I=null,p=null,y=new je(0,0,0),S=0,E=!1,T=null,R=null,v=null,k=null,B=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=ee>=1):q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=ee>=2);let Q=null,he={},Te=n.getParameter(n.SCISSOR_BOX),Qe=n.getParameter(n.VIEWPORT),Z=new St().fromArray(Te),de=new St().fromArray(Qe);function Ae(D,G,te,re){let ce=new Uint8Array(4),se=n.createTexture();n.bindTexture(D,se),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<te;Ve++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(G,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(G+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return se}let Ue={};Ue[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(n.DEPTH_TEST),o.setFunc(co),ke(!1),Ht(vp),pe(n.CULL_FACE),fe(ls);function pe(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function qe(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function wt(D,G){return D===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===G&&d[n.READ_FRAMEBUFFER]===G?!1:(n.bindFramebuffer(n.FRAMEBUFFER,G),d[n.DRAW_FRAMEBUFFER]=G,d[n.READ_FRAMEBUFFER]=G,!0):d[D]===G?!1:(n.bindFramebuffer(D,G),d[D]=G,!0)}function me(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),d[D]||null}function Ce(D,G){let te=g,re=!1;if(D){te=m.get(G),te===void 0&&(te=[],m.set(G,te));let ce=D.textures;if(te.length!==ce.length||te[0]!==n.COLOR_ATTACHMENT0){for(let se=0,Ve=ce.length;se<Ve;se++)te[se]=n.COLOR_ATTACHMENT0+se;te.length=ce.length,re=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,re=!0);re&&n.drawBuffers(te)}function be(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let Me={[us]:n.FUNC_ADD,[ty]:n.FUNC_SUBTRACT,[ny]:n.FUNC_REVERSE_SUBTRACT};Me[iy]=n.MIN,Me[ry]=n.MAX;let it={[sy]:n.ZERO,[oy]:n.ONE,[ay]:n.SRC_COLOR,[Ep]:n.SRC_ALPHA,[fy]:n.SRC_ALPHA_SATURATE,[hy]:n.DST_COLOR,[ly]:n.DST_ALPHA,[cy]:n.ONE_MINUS_SRC_COLOR,[Mp]:n.ONE_MINUS_SRC_ALPHA,[dy]:n.ONE_MINUS_DST_COLOR,[uy]:n.ONE_MINUS_DST_ALPHA,[py]:n.CONSTANT_COLOR,[my]:n.ONE_MINUS_CONSTANT_COLOR,[gy]:n.CONSTANT_ALPHA,[_y]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(D,G,te,re,ce,se,Ve,ne,$e,Pe){if(D===ls){_===!0&&(qe(n.BLEND),_=!1);return}if(_===!1&&(pe(n.BLEND),_=!0),D!==ey){if(D!==f||Pe!==E){if((b!==us||N!==us)&&(n.blendEquation(n.FUNC_ADD),b=us,N=us),Pe)switch(D){case Co:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lc:n.blendFunc(n.ONE,n.ONE);break;case bp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xe("WebGLState: Invalid blending: ",D);break}else switch(D){case Co:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case bp:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sp:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",D);break}C=null,w=null,I=null,p=null,y.set(0,0,0),S=0,f=D,E=Pe}return}ce=ce||G,se=se||te,Ve=Ve||re,(G!==b||ce!==N)&&(n.blendEquationSeparate(Me[G],Me[ce]),b=G,N=ce),(te!==C||re!==w||se!==I||Ve!==p)&&(n.blendFuncSeparate(it[te],it[re],it[se],it[Ve]),C=te,w=re,I=se,p=Ve),(ne.equals(y)===!1||$e!==S)&&(n.blendColor(ne.r,ne.g,ne.b,$e),y.copy(ne),S=$e),f=D,E=!1}function ot(D,G){D.side===li?qe(n.CULL_FACE):pe(n.CULL_FACE);let te=D.side===Fn;G&&(te=!te),ke(te),D.blending===Co&&D.transparent===!1?fe(ls):fe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let re=D.stencilWrite;a.setTest(re),re&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Gt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(D){T!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),T=D)}function Ht(D){D!==J_?(pe(n.CULL_FACE),D!==R&&(D===vp?n.cullFace(n.BACK):D===Z_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),R=D}function Tt(D){D!==v&&(z&&n.lineWidth(D),v=D)}function Gt(D,G,te){D?(pe(n.POLYGON_OFFSET_FILL),(k!==G||B!==te)&&(k=G,B=te,o.getReversed()&&(G=-G,te=-te),n.polygonOffset(G,te))):qe(n.POLYGON_OFFSET_FILL)}function He(D){D?pe(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function Ke(D){D===void 0&&(D=n.TEXTURE0+W-1),Q!==D&&(n.activeTexture(D),Q=D)}function O(D,G,te){te===void 0&&(Q===null?te=n.TEXTURE0+W-1:te=Q);let re=he[te];re===void 0&&(re={type:void 0,texture:void 0},he[te]=re),(re.type!==D||re.texture!==G)&&(Q!==te&&(n.activeTexture(te),Q=te),n.bindTexture(D,G||Ue[D]),re.type=D,re.texture=G)}function mt(){let D=he[Q];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Se(){try{n.compressedTexImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Oe(){try{n.compressedTexImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function oe(){try{n.texSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Rt(){try{n.texSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Be(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Y(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function P(){try{n.texStorage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function M(){try{n.texStorage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function F(){try{n.texImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function $(){try{n.texImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function j(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function ie(D,G){h[D]!==G&&(n.pixelStorei(D,G),h[D]=G)}function ue(D){Z.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function K(D){de.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),de.copy(D))}function J(D,G){let te=l.get(G);te===void 0&&(te=new WeakMap,l.set(G,te));let re=te.get(D);re===void 0&&(re=n.getUniformBlockIndex(G,D.name),n.uniformBlockBinding(G,re,re),te.set(D,re))}function ae(D,G,te){let ce=l.get(G).get(D);c[ce]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,te),c[ce]=te)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,he={},d={},c={},m=new WeakMap,g=[],x=null,_=!1,f=null,b=null,C=null,w=null,N=null,I=null,p=null,y=new je(0,0,0),S=0,E=!1,T=null,R=null,v=null,k=null,B=null,Z.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pe,disable:qe,bindFramebuffer:wt,getBoundFramebuffer:me,drawBuffers:Ce,useProgram:be,setBlending:fe,setMaterial:ot,setFlipSided:ke,setCullFace:Ht,setLineWidth:Tt,setPolygonOffset:Gt,setScissorTest:He,activeTexture:Ke,bindTexture:O,unbindTexture:mt,compressedTexImage2D:Se,compressedTexImage3D:Oe,texImage2D:F,texImage3D:$,pixelStorei:ie,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ae,texStorage2D:P,texStorage3D:M,texSubImage2D:oe,texSubImage3D:Rt,compressedTexSubImage2D:Be,compressedTexSubImage3D:Y,scissor:ue,viewport:K,reset:ge}}function RI(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,u=new WeakMap,h=new Set,d,m=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,M){return _?new OffscreenCanvas(P,M):Fa("canvas")}function b(P,M,F){let $=1,j=Y(P);if((j.width>F||j.height>F)&&($=F/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ie=Math.floor($*j.width),ue=Math.floor($*j.height);d===void 0&&(d=f(ie,ue));let K=M?f(ie,ue):d;return K.width=ie,K.height=ue,K.getContext("2d").drawImage(P,0,0,ie,ue),Ge("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ie+"x"+ue+")."),K}else return"data"in P&&Ge("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function C(P){return P.type===Wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function w(P){n.generateMipmap(P)}function N(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(P,M,F,$,j,ie=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ue;$&&(ue=e.get("EXT_texture_norm16"),ue||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===n.RED&&(F===n.FLOAT&&(K=n.R32F),F===n.HALF_FLOAT&&(K=n.R16F),F===n.UNSIGNED_BYTE&&(K=n.R8),F===n.UNSIGNED_SHORT&&ue&&(K=ue.R16_EXT),F===n.SHORT&&ue&&(K=ue.R16_SNORM_EXT)),M===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(K=n.R8UI),F===n.UNSIGNED_SHORT&&(K=n.R16UI),F===n.UNSIGNED_INT&&(K=n.R32UI),F===n.BYTE&&(K=n.R8I),F===n.SHORT&&(K=n.R16I),F===n.INT&&(K=n.R32I)),M===n.RG&&(F===n.FLOAT&&(K=n.RG32F),F===n.HALF_FLOAT&&(K=n.RG16F),F===n.UNSIGNED_BYTE&&(K=n.RG8),F===n.UNSIGNED_SHORT&&ue&&(K=ue.RG16_EXT),F===n.SHORT&&ue&&(K=ue.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(K=n.RG8UI),F===n.UNSIGNED_SHORT&&(K=n.RG16UI),F===n.UNSIGNED_INT&&(K=n.RG32UI),F===n.BYTE&&(K=n.RG8I),F===n.SHORT&&(K=n.RG16I),F===n.INT&&(K=n.RG32I)),M===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(K=n.RGB8UI),F===n.UNSIGNED_SHORT&&(K=n.RGB16UI),F===n.UNSIGNED_INT&&(K=n.RGB32UI),F===n.BYTE&&(K=n.RGB8I),F===n.SHORT&&(K=n.RGB16I),F===n.INT&&(K=n.RGB32I)),M===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),F===n.UNSIGNED_INT&&(K=n.RGBA32UI),F===n.BYTE&&(K=n.RGBA8I),F===n.SHORT&&(K=n.RGBA16I),F===n.INT&&(K=n.RGBA32I)),M===n.RGB&&(F===n.UNSIGNED_SHORT&&ue&&(K=ue.RGB16_EXT),F===n.SHORT&&ue&&(K=ue.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),M===n.RGBA){let J=ie?Oa:lt.getTransfer(j);F===n.FLOAT&&(K=n.RGBA32F),F===n.HALF_FLOAT&&(K=n.RGBA16F),F===n.UNSIGNED_BYTE&&(K=J===bt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&ue&&(K=ue.RGBA16_EXT),F===n.SHORT&&ue&&(K=ue.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function p(P,M){let F;return P?M===null||M===Ai||M===hs?F=n.DEPTH24_STENCIL8:M===Wn?F=n.DEPTH32F_STENCIL8:M===Po&&(F=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ai||M===hs?F=n.DEPTH_COMPONENT24:M===Wn?F=n.DEPTH_COMPONENT32F:M===Po&&(F=n.DEPTH_COMPONENT16),F}function y(P,M){return C(P)===!0||P.isFramebufferTexture&&P.minFilter!==Bt&&P.minFilter!==gn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function S(P){let M=new WeakRef(P);i.get(P).__ref=M,g.add(M),x.register(P,M,M)}function E(P){let M=i.get(P).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function T(P){v(P.target)}function R(P){k(P.target)}function v(P){P.removeEventListener("dispose",T),E(P),W(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function k(P){P.removeEventListener("dispose",R),E(P),ee(P)}function B(){for(let P of g){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?k(M):v(M))}g.clear(),h.clear()}function W(P){let M=i.get(P);if(M.__webglInit===void 0)return;let F=P.source,$=m.get(F);if($){let j=$[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(P),Object.keys($).length===0&&m.delete(F)}i.remove(P)}function z(P){let M=i.get(P);n.deleteTexture(M.__webglTexture);let F=P.source,$=m.get(F);delete $[M.__cacheKey],o.memory.textures--}function ee(P){let M=i.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=P.depthTexture;if(F&&F.renderTarget===P&&v(F),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let ie=0;ie<M.__webglFramebuffer[j].length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[j][ie]);else n.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)n.deleteFramebuffer(M.__webglFramebuffer[j]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let $=P.textures;for(let j=0,ie=$.length;j<ie;j++){let ue=i.get($[j]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove($[j])}i.remove(P)}let q=0;function Q(){q=0}function he(){return q}function Te(P){q=P}function Qe(){let P=q;return P>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,P}function Z(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function de(P,M){let F=i.get(P);if(P.isVideoTexture&&Rt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&F.__version!==P.version){let $=P.image;if($===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(F,P,M);return}}else P.isExternalTexture&&(F.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+M)}function Ae(P,M){let F=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&F.__version!==P.version){fe(F,P,M);return}else P.isExternalTexture&&(F.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+M)}function Ue(P,M){let F=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&F.__version!==P.version){fe(F,P,M);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+M)}function pe(P,M){let F=i.get(P);if(P.version>0&&F.__version!==P.version){ot(F,P,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+M)}let qe={[lo]:n.REPEAT,[Fi]:n.CLAMP_TO_EDGE,[Ru]:n.MIRRORED_REPEAT},wt={[Bt]:n.NEAREST,[nh]:n.NEAREST_MIPMAP_NEAREST,[Dp]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[vy]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},me={[My]:n.NEVER,[Gp]:n.ALWAYS,[wy]:n.LESS,[zp]:n.LEQUAL,[Ty]:n.EQUAL,[Hp]:n.GEQUAL,[Ay]:n.GREATER,[Iy]:n.NOTEQUAL};function Ce(P,M){let F=M.magFilter,$=M.minFilter;if(M.type===Wn&&M.format!==ki&&M.format!==zi&&e.has("OES_texture_float_linear")===!1&&((F!==Bt||$!==Bt&&$!==nh)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=Bt,$=$!==Bt&&$!==gn&&M.mipmaps.length>0?nh:Bt),n.texParameteri(P,n.TEXTURE_WRAP_S,qe[M.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,qe[M.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,qe[M.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,wt[F]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,wt[$]),M.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Bt||M.minFilter!==Dp&&M.minFilter!==Ti||M.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function be(P,M){let F=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",T),S(M));let $=M.source,j=m.get($);j===void 0&&(j={},m.set($,j));let ie=Z(M);if(ie!==P.__cacheKey){j[ie]===void 0&&(j[ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),j[ie].usedTimes++;let ue=j[P.__cacheKey];ue!==void 0&&(j[P.__cacheKey].usedTimes--,ue.usedTimes===0&&z(M)),P.__cacheKey=ie,P.__webglTexture=j[ie].texture}return F}function Me(P,M,F){return Math.floor(Math.floor(P/F)/M)}function it(P,M,F,$){let ie=P.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,F,$,M.data);else{ie.sort((ge,D)=>ge.start-D.start);let ue=0;for(let ge=1;ge<ie.length;ge++){let D=ie[ue],G=ie[ge],te=D.start+D.count,re=Me(G.start,M.width,4),ce=Me(D.start,M.width,4);G.start<=te+1&&re===ce&&Me(G.start+G.count-1,M.width,4)===re?D.count=Math.max(D.count,G.start+G.count-D.start):(++ue,ie[ue]=G)}ie.length=ue+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ge=0,D=ie.length;ge<D;ge++){let G=ie[ge],te=Math.floor(G.start/4),re=Math.ceil(G.count/4),ce=te%M.width,se=Math.floor(te/M.width),Ve=re,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,se),t.texSubImage2D(n.TEXTURE_2D,0,ce,se,Ve,ne,F,$,M.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,ae)}}function fe(P,M,F){let $=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=n.TEXTURE_3D);let j=be(P,M),ie=M.source;t.bindTexture($,P.__webglTexture,n.TEXTURE0+F);let ue=i.get(ie);if(ie.version!==ue.__version||j===!0){if(t.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ne=lt.getPrimaries(lt.workingColorSpace),$e=M.colorSpace===hi?null:lt.getPrimaries(M.colorSpace),Pe=M.colorSpace===hi||ne===$e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let J=b(M.image,!1,r.maxTextureSize);J=Be(M,J);let ae=s.convert(M.format,M.colorSpace),ge=s.convert(M.type),D=I(M.internalFormat,ae,ge,M.normalized,M.colorSpace,M.isVideoTexture);Ce($,M);let G,te=M.mipmaps,re=M.isVideoTexture!==!0,ce=ue.__version===void 0||j===!0,se=ie.dataReady,Ve=y(M,J);if(M.isDepthTexture)D=p(M.format===zi,M.type),ce&&(re?t.texStorage2D(n.TEXTURE_2D,1,D,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,D,J.width,J.height,0,ae,ge,null));else if(M.isDataTexture)if(te.length>0){re&&ce&&t.texStorage2D(n.TEXTURE_2D,Ve,D,te[0].width,te[0].height);for(let ne=0,$e=te.length;ne<$e;ne++)G=te[ne],re?se&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,G.width,G.height,ae,ge,G.data):t.texImage2D(n.TEXTURE_2D,ne,D,G.width,G.height,0,ae,ge,G.data);M.generateMipmaps=!1}else re?(ce&&t.texStorage2D(n.TEXTURE_2D,Ve,D,J.width,J.height),se&&it(M,J,ae,ge)):t.texImage2D(n.TEXTURE_2D,0,D,J.width,J.height,0,ae,ge,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){re&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,D,te[0].width,te[0].height,J.depth);for(let ne=0,$e=te.length;ne<$e;ne++)if(G=te[ne],M.format!==ni)if(ae!==null)if(re){if(se)if(M.layerUpdates.size>0){let Pe=Qp(G.width,G.height,M.format,M.type);for(let _e of M.layerUpdates){let et=G.data.subarray(_e*Pe/G.data.BYTES_PER_ELEMENT,(_e+1)*Pe/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,_e,G.width,G.height,1,ae,et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,G.width,G.height,J.depth,ae,G.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,D,G.width,G.height,J.depth,0,G.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,G.width,G.height,J.depth,ae,ge,G.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,D,G.width,G.height,J.depth,0,ae,ge,G.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{re&&ce&&t.texStorage2D(n.TEXTURE_2D,Ve,D,te[0].width,te[0].height);for(let ne=0,$e=te.length;ne<$e;ne++)G=te[ne],M.format!==ni?ae!==null?re?se&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,G.width,G.height,ae,G.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,D,G.width,G.height,0,G.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?se&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,G.width,G.height,ae,ge,G.data):t.texImage2D(n.TEXTURE_2D,ne,D,G.width,G.height,0,ae,ge,G.data)}else if(M.isDataArrayTexture)if(re){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,D,J.width,J.height,J.depth),se)if(M.layerUpdates.size>0){let ne=Qp(J.width,J.height,M.format,M.type);for(let $e of M.layerUpdates){let Pe=J.data.subarray($e*ne/J.data.BYTES_PER_ELEMENT,($e+1)*ne/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$e,J.width,J.height,1,ae,ge,Pe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ae,ge,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,ae,ge,J.data);else if(M.isData3DTexture)re?(ce&&t.texStorage3D(n.TEXTURE_3D,Ve,D,J.width,J.height,J.depth),se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ae,ge,J.data)):t.texImage3D(n.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,ae,ge,J.data);else if(M.isFramebufferTexture){if(ce)if(re)t.texStorage2D(n.TEXTURE_2D,Ve,D,J.width,J.height);else{let ne=J.width,$e=J.height;for(let Pe=0;Pe<Ve;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,D,ne,$e,0,ae,ge,null),ne>>=1,$e>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ne){ne.appendChild(J),h.add(M),ne.onpaint=et=>{let Ft=et.changedElements;for(let zn of h)Ft.includes(zn.image)&&(zn.needsUpdate=!0)},ne.requestPaint();return}let $e;try{$e=ne.getElementImageDefaultSize(J)}catch(et){if(et.name!=="InvalidStateError")throw et;ne.requestPaint();return}let Pe=Math.ceil($e.width),_e=Math.ceil($e.height);if(Pe===0||_e===0)return;(ce||P.__width!==Pe||P.__height!==_e)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pe,_e,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Pe,P.__height=_e),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Pe,height:_e}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(re&&ce){let ne=Y(te[0]);t.texStorage2D(n.TEXTURE_2D,Ve,D,ne.width,ne.height)}for(let ne=0,$e=te.length;ne<$e;ne++)G=te[ne],re?se&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ae,ge,G):t.texImage2D(n.TEXTURE_2D,ne,D,ae,ge,G);M.generateMipmaps=!1}else if(re){if(ce){let ne=Y(J);t.texStorage2D(n.TEXTURE_2D,Ve,D,ne.width,ne.height)}se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae,ge,J)}else t.texImage2D(n.TEXTURE_2D,0,D,ae,ge,J);C(M)&&M.mipmapsAutoUpdate===!0&&w($),ue.__version=ie.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ot(P,M,F){if(M.image.length!==6)return;let $=be(P,M),j=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+F);let ie=i.get(j);if(j.version!==ie.__version||$===!0){t.activeTexture(n.TEXTURE0+F);let ue=lt.getPrimaries(lt.workingColorSpace),K=M.colorSpace===hi?null:lt.getPrimaries(M.colorSpace),J=M.colorSpace===hi||ue===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ae=M.isCompressedTexture||M.image[0].isCompressedTexture,ge=M.image[0]&&M.image[0].isDataTexture,D=[];for(let _e=0;_e<6;_e++)!ae&&!ge?D[_e]=b(M.image[_e],!0,r.maxCubemapSize):D[_e]=ge?M.image[_e].image:M.image[_e],D[_e]=Be(M,D[_e]);let G=D[0],te=s.convert(M.format,M.colorSpace),re=s.convert(M.type),ce=I(M.internalFormat,te,re,M.normalized,M.colorSpace),se=M.isVideoTexture!==!0,Ve=ie.__version===void 0||$===!0,ne=j.dataReady,$e=y(M,G);Ce(n.TEXTURE_CUBE_MAP,M);let Pe;if(M.isDepthTexture){if(ce=p(M.format===zi,M.type),Ve)if(se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,G.width,G.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,G.width,G.height,0,te,re,null)}else if(ae){se&&Ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,ce,G.width,G.height);for(let _e=0;_e<6;_e++){Pe=D[_e].mipmaps;for(let et=0;et<Pe.length;et++){let Ft=Pe[et];M.format!==ni?te!==null?se?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,0,0,Ft.width,Ft.height,te,Ft.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,ce,Ft.width,Ft.height,0,Ft.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,0,0,Ft.width,Ft.height,te,re,Ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,ce,Ft.width,Ft.height,0,te,re,Ft.data)}}}else{if(Pe=M.mipmaps,se&&Ve){Pe.length>0&&$e++;let _e=Y(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,ce,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(ge){se?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,D[_e].width,D[_e].height,te,re,D[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,D[_e].width,D[_e].height,0,te,re,D[_e].data);for(let et=0;et<Pe.length;et++){let zn=Pe[et].image[_e].image;se?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,0,0,zn.width,zn.height,te,re,zn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,ce,zn.width,zn.height,0,te,re,zn.data)}}else{se?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,te,re,D[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,te,re,D[_e]);for(let et=0;et<Pe.length;et++){let Ft=Pe[et];se?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,0,0,te,re,Ft.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,ce,te,re,Ft.image[_e])}}}C(M)&&M.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ie.__version=j.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ke(P,M,F,$,j,ie){let ue=s.convert(F.format,F.colorSpace),K=s.convert(F.type),J=I(F.internalFormat,ue,K,F.normalized,F.colorSpace),ae=i.get(M),ge=i.get(F);if(ge.__renderTarget=M,!ae.__hasExternalTextures){let D=Math.max(1,M.width>>ie),G=Math.max(1,M.height>>ie);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,ie,J,D,G,M.depth,0,ue,K,null):t.texImage2D(j,ie,J,D,G,0,ue,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),oe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,j,ge.__webglTexture,0,Oe(M)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,j,ge.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(P,M,F){if(n.bindRenderbuffer(n.RENDERBUFFER,P),M.depthBuffer){let $=M.depthTexture,j=$&&$.isDepthTexture?$.type:null,ie=p(M.stencilBuffer,j),ue=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;oe(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe(M),ie,M.width,M.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe(M),ie,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ie,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,P)}else{let $=M.textures;for(let j=0;j<$.length;j++){let ie=$[j],ue=s.convert(ie.format,ie.colorSpace),K=s.convert(ie.type),J=I(ie.internalFormat,ue,K,ie.normalized,ie.colorSpace);oe(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe(M),J,M.width,M.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe(M),J,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,J,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tt(P,M,F){let $=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(M.depthTexture);j.__renderTarget=M;let ie=$?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||ie.width!==M.width||ie.height!==M.height)&&(ie.width=M.width,ie.height=M.height,M.depthTexture.needsUpdate=!0),$?pe(M.depthTexture,0):de(M.depthTexture,0);let ue=j.__webglTexture,K=Oe(M),J=$?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,ae=M.depthTexture.format===zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ki)oe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,J,ue,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ae,J,ue,0);else if(M.depthTexture.format===zi)oe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,J,ue,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ae,J,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(P){let M=i.get(P),F=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=$}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let $=0;$<6;$++)Tt(M.__webglFramebuffer[$],P,$);else P.texture.mipmaps.length>0?Tt(M.__webglFramebuffer[0],P,0):Tt(M.__webglFramebuffer,P,0);else if(F){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=n.createRenderbuffer(),Ht(M.__webglDepthbuffer[$],P,!1);else{let j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=M.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ie)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Ht(M.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(P,M,F){let $=i.get(P);M!==void 0&&ke($.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Gt(P)}function Ke(P){let M=P.texture,F=i.get(P),$=i.get(M);P.addEventListener("dispose",R),S(P);let j=P.textures,ie=P.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=M.version,o.memory.textures++),ie){F.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){F.__webglFramebuffer[K]=[];for(let J=0;J<M.mipmaps.length;J++)F.__webglFramebuffer[K][J]=n.createFramebuffer()}else F.__webglFramebuffer[K]=n.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)F.__webglFramebuffer[K]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(ue)for(let K=0,J=j.length;K<J;K++){let ae=i.get(j[K]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&oe(P)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let J=j[K];F.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[K]);let ae=s.convert(J.format,J.colorSpace),ge=s.convert(J.type),D=I(J.internalFormat,ae,ge,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),G=Oe(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,G,D,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,F.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(F.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ke(F.__webglFramebuffer[K][J],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else ke(F.__webglFramebuffer[K],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);C(M)?w(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let K=0,J=j.length;K<J;K++){let ae=j[K],ge=i.get(ae),D=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,ge.__webglTexture),Ce(D,ae),ke(F.__webglFramebuffer,P,ae,n.COLOR_ATTACHMENT0+K,D,0),C(ae)&&w(D)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,$.__webglTexture),Ce(K,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ke(F.__webglFramebuffer[J],P,M,n.COLOR_ATTACHMENT0,K,J);else ke(F.__webglFramebuffer,P,M,n.COLOR_ATTACHMENT0,K,0);C(M)?w(K):M.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Gt(P)}function O(P){let M=P.textures;for(let F=0,$=M.length;F<$;F++){let j=M[F];if(C(j)&&j.mipmapsAutoUpdate===!0){let ie=N(P),ue=i.get(j).__webglTexture;t.bindTexture(ie,ue),w(ie),t.unbindTexture()}}}let mt=[];function Se(P){if(P.samples>0){if(oe(P)===!1){let M=P.textures,F=P.width,$=P.height,j=n.COLOR_BUFFER_BIT,ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(P),K=M.length>1;if(K)for(let ae=0;ae<M.length;ae++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ae=0;ae<M.length;ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ae]);let ge=i.get(M[ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ge,0)}n.blitFramebuffer(0,0,F,$,0,0,F,$,j,n.NEAREST),c===!0&&(mt.length=0,mt.push(n.COLOR_ATTACHMENT0+ae),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&mt.push(ie),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let ae=0;ae<M.length;ae++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ae]);let ge=i.get(M[ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let M=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Oe(P){return Math.min(r.maxSamples,P.samples)}function oe(P){let M=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Rt(P){let M=o.render.frame;u.get(P)!==M&&(u.set(P,M),P.update())}function Be(P,M){let F=P.colorSpace,$=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||F!==La&&F!==hi&&(lt.getTransfer(F)===bt?($!==ni||j!==ti)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",F)),M}function Y(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Qe,this.resetTextureUnits=Q,this.getTextureUnits=he,this.setTextureUnits=Te,this.setTexture2D=de,this.setTexture2DArray=Ae,this.setTexture3D=Ue,this.setTextureCube=pe,this.rebindTextures=He,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=oe,this.dispose=B}function CI(n,e){function t(i,r=hi){let s,o=lt.getTransfer(r);if(i===ti)return n.UNSIGNED_BYTE;if(i===rh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Up)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lp)return n.BYTE;if(i===Op)return n.SHORT;if(i===Po)return n.UNSIGNED_SHORT;if(i===ih)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===kp)return n.ALPHA;if(i===Bp)return n.RGB;if(i===ni)return n.RGBA;if(i===ki)return n.DEPTH_COMPONENT;if(i===zi)return n.DEPTH_STENCIL;if(i===Vp)return n.RED;if(i===oh)return n.RED_INTEGER;if(i===Dr)return n.RG;if(i===ah)return n.RG_INTEGER;if(i===ch)return n.RGBA_INTEGER;if(i===fc||i===pc||i===mc||i===gc)if(o===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lh||i===uh||i===hh||i===dh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===lh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fh||i===ph||i===mh||i===gh||i===_h||i===_c||i===yh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===fh||i===ph)return o===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===mh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===gh)return s.COMPRESSED_R11_EAC;if(i===_h)return s.COMPRESSED_SIGNED_R11_EAC;if(i===_c)return s.COMPRESSED_RG11_EAC;if(i===yh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xh||i===vh||i===bh||i===Sh||i===Eh||i===Mh||i===wh||i===Th||i===Ah||i===Ih||i===Rh||i===Ch||i===Ph||i===Nh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===xh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Th)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ah)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ih)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ch)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ph)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dh||i===Lh||i===Oh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Dh)return o===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uh||i===Fh||i===yc||i===kh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Uh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Fh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var PI=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NI=`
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

}`,lm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Un({vertexShader:PI,fragmentShader:NI,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nn(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},um=class extends Ei{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,m=null,g=null,x=typeof XRWebGLBinding<"u",_=new lm,f={},b=t.getContextAttributes(),C=null,w=null,N=[],I=[],p=new le,y=null,S=null,E=new Dn;E.viewport=new St;let T=new Dn;T.viewport=new St;let R=[E,T],v=new th,k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let de=N[Z];return de===void 0&&(de=new mo,N[Z]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Z){let de=N[Z];return de===void 0&&(de=new mo,N[Z]=de),de.getGripSpace()},this.getHand=function(Z){let de=N[Z];return de===void 0&&(de=new mo,N[Z]=de),de.getHandSpace()};function W(Z){let de=I.indexOf(Z.inputSource);if(de===-1)return;let Ae=N[de];Ae!==void 0&&(Ae.update(Z.inputSource,Z.frame,l||o),Ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",ee);for(let Z=0;Z<N.length;Z++){let de=I[Z];de!==null&&(I[Z]=null,N[Z].disconnect(de))}k=null,B=null,_.reset();for(let Z in f)delete f[Z];if(e.setRenderTarget(C),m=null,d=null,h=null,r=null,w=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),S!==null){let Z=S.camera;Z.fov=S.fov,Z.zoom=S.zoom,Z.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",z),r.addEventListener("inputsourceschange",ee),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ue=null,pe=null;b.depth&&(pe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=b.stencil?zi:ki,Ue=b.stencil?hs:Ai);let qe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(qe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new On(d.textureWidth,d.textureHeight,{format:ni,type:ti,depthTexture:new rr(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ae={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,Ae),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new On(m.framebufferWidth,m.framebufferHeight,{format:ni,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Qe.setContext(r),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ee(Z){for(let de=0;de<Z.removed.length;de++){let Ae=Z.removed[de],Ue=I.indexOf(Ae);Ue>=0&&(I[Ue]=null,N[Ue].disconnect(Ae))}for(let de=0;de<Z.added.length;de++){let Ae=Z.added[de],Ue=I.indexOf(Ae);if(Ue===-1){for(let qe=0;qe<N.length;qe++)if(qe>=I.length){I.push(Ae),Ue=qe;break}else if(I[qe]===null){I[qe]=Ae,Ue=qe;break}if(Ue===-1)break}let pe=N[Ue];pe&&pe.connect(Ae)}}function q(Z,de){de===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(de.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let de=Z.near,Ae=Z.far;_.texture!==null&&(_.depthNear>0&&(de=_.depthNear),_.depthFar>0&&(Ae=_.depthFar)),v.near=T.near=E.near=de,v.far=T.far=E.far=Ae,(k!==v.near||B!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),k=v.near,B=v.far),v.layers.mask=Z.layers.mask|6,E.layers.mask=v.layers.mask&-5,T.layers.mask=v.layers.mask&-3;let Ue=Z.parent,pe=v.cameras;q(v,Ue);for(let qe=0;qe<pe.length;qe++)q(pe[qe],Ue);v.projectionMatrix.copy(E.projectionMatrix),v.projectionMatrixInverse.copy(E.projectionMatrixInverse),S===null&&Z.isPerspectiveCamera&&(S={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,v,Ue)};function Q(Z,de,Ae){Ae===null?Z.matrix.copy(de.matrixWorld):(Z.matrix.copy(Ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(de.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(de.projectionMatrix),Z.projectionMatrixInverse.copy(de.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ho*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)},this.getCameraTexture=function(Z){return f[Z]};let he=null;function Te(Z,de){if(u=de.getViewerPose(l||o),g=de,u!==null){let Ae=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let Ue=!1;Ae.length!==v.cameras.length&&(v.cameras.length=0,Ue=!0);for(let me=0;me<Ae.length;me++){let Ce=Ae[me],be=null;if(m!==null)be=m.getViewport(Ce);else{let it=h.getViewSubImage(d,Ce);be=it.viewport,me===0&&(e.setRenderTargetTextures(w,it.colorTexture,it.depthStencilTexture),e.setRenderTarget(w))}let Me=R[me];Me===void 0&&(Me=new Dn,Me.layers.enable(me),Me.viewport=new St,R[me]=Me),Me.matrix.fromArray(Ce.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ce.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(be.x,be.y,be.width,be.height),me===0&&(v.matrix.copy(Me.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Ue===!0&&v.cameras.push(Me)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let me=h.getDepthInformation(Ae[0]);me&&me.isValid&&me.texture&&_.init(me,r.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let me=0;me<Ae.length;me++){let Ce=Ae[me].camera;if(Ce){let be=f[Ce];be||(be=new za,f[Ce]=be);let Me=h.getCameraImage(Ce);be.sourceTexture=Me}}}}for(let Ae=0;Ae<N.length;Ae++){let Ue=I[Ae],pe=N[Ae];Ue!==null&&pe!==void 0&&pe.update(Ue,de,l||o)}he&&he(Z,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}let Qe=new ux;Qe.setAnimationLoop(Te),this.setAnimationLoop=function(Z){he=Z},this.dispose=function(){}}},DI=new dt,vx=new Je;vx.set(-1,0,0,0,1,0,0,0,1);function LI(n,e){function t(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,Kp(n)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function r(_,f,b,C,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(_,f):f.isMeshLambertMaterial?(s(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(_,f),h(_,f)):f.isMeshPhongMaterial?(s(_,f),u(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(_,f),d(_,f),f.isMeshPhysicalMaterial&&m(_,f,w)):f.isMeshMatcapMaterial?(s(_,f),g(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),x(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(o(_,f),f.isLineDashedMaterial&&a(_,f)):f.isPointsMaterial?c(_,f,b,C):f.isSpriteMaterial?l(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,t(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===Fn&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,t(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===Fn&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,t(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,t(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);let b=e.get(f),C=b.envMap,w=b.envMapRotation;C&&(_.envMap.value=C,_.envMapRotation.value.setFromMatrix4(DI.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(vx),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,_.aoMapTransform))}function o(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform))}function a(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function c(_,f,b,C){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*b,_.scale.value=C*.5,f.map&&(_.map.value=f.map,t(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function l(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function u(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function h(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function d(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function m(_,f,b){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fn&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=b.texture,_.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,f){f.matcap&&(_.matcap.value=f.matcap)}function x(_,f){let b=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(b.matrixWorld),_.nearDistance.value=b.shadow.camera.near,_.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function OI(n,e,t,i){let r={},s={};function o(b,C){let w=C.program;i.uniformBlockBinding(b,w,r[b.id])}function a(b,C){let w=r[b.id];w===void 0&&(g(b),w=c(b),r[b.id]=w,b.addEventListener("dispose",_));let N=C.program;i.updateUBOMapping(b,N);let I=e.render.frame;s[b.id]!==I&&(l(b),s[b.id]=I)}function c(b){let C=n.createBuffer(),w=b.__size,N=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,w,N),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function l(b){let C=r[b.id],w=b.uniforms,N=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let I=0,p=w.length;I<p;I++){let y=w[I];if(Array.isArray(y))for(let S=0,E=y.length;S<E;S++)u(y[S],I,S,N);else u(y,I,0,N)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,C,w,N){if(d(b,C,w,N)===!0){let I=b.__offset,p=b.value;if(Array.isArray(p)){let y=0;for(let S=0;S<p.length;S++){let E=p[S],T=x(E,!0);h(E,b.__data,y),y+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,I,b.__data)}}function h(b,C,w){typeof b=="number"||typeof b=="boolean"?C[w]=b:b.isMatrix3?(C[w]=b.elements[0],C[w+1]=b.elements[1],C[w+2]=b.elements[2],C[w+3]=0,C[w+4]=b.elements[3],C[w+5]=b.elements[4],C[w+6]=b.elements[5],C[w+7]=0,C[w+8]=b.elements[6],C[w+9]=b.elements[7],C[w+10]=b.elements[8],C[w+11]=0):ArrayBuffer.isView(b)?C.set(b.subarray(0,C.length-w),w):b.toArray(C,w)}function d(b,C,w,N){let I=b.value,p=C+"_"+w;if(Array.isArray(I)){N[p]===void 0&&(N[p]=[]);let y=N[p],S=!1;for(let E=0;E<I.length;E++)m(I[E],y,E)===!0&&(S=!0);return S}return m(I,N,p)}function m(b,C,w){if(C[w]===void 0)return typeof b=="number"||typeof b=="boolean"?C[w]=b:ArrayBuffer.isView(b)?C[w]=b.slice():C[w]=b.clone(),!0;{let N=C[w];if(typeof b=="number"||typeof b=="boolean"){if(N!==b)return C[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(N.equals(b)===!1)return N.copy(b),!0}}return!1}function g(b){let C=b.uniforms,w=0,N=16;for(let p=0,y=C.length;p<y;p++){let S=Array.isArray(C[p])?C[p]:[C[p]];for(let E=0,T=S.length;E<T;E++){let R=S[E],v=Array.isArray(R.value)?R.value:[R.value],k=Array.isArray(C[p])||Array.isArray(R.value),B=w;for(let z=0,ee=v.length;z<ee;z++){let q=v[z],Q=x(q,k),he=w%N,Te=he%Q.boundary,Qe=he+Te;w+=Te,Qe!==0&&N-Qe<Q.storage&&(w+=N-Qe),z===0&&(B=w),w+=Q.storage}let W=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new W((w-B)/Float32Array.BYTES_PER_ELEMENT),R.__offset=B}}let I=w%N;return I>0&&(w+=N-I),b.__size=w,b.__cache={},this}function x(b,C){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",b),C===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function _(b){let C=b.target;C.removeEventListener("dispose",_),n.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function f(){for(let b in r)n.deleteBuffer(r[b]);r={},s={}}return{bind:o,update:a,dispose:f}}var UI=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function FI(){return Hi===null&&(Hi=new vo(UI,16,16,Dr,kn),Hi.name="DFG_LUT",Hi.minFilter=gn,Hi.magFilter=gn,Hi.wrapS=Fi,Hi.wrapT=Fi,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Xh=class{constructor(e={}){let{canvas:t=Cy(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:m=ti}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=m,_=new Set([ch,ah,oh]),f=new Set([ti,Ai,Po,hs,rh,sh]),b=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,I=null,p=[],y=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,R=null,v=null,k=null,B=null;this._outputColorSpace=pn;let W=0,z=0,ee=null,q=-1,Q=null,he=new St,Te=new St,Qe=null,Z=new je(0),de=0,Ae=t.width,Ue=t.height,pe=1,qe=null,wt=null,me=new St(0,0,Ae,Ue),Ce=new St(0,0,Ae,Ue),be=!1,Me=new os,it=new Lu,fe=!1,ot=!1,ke=new dt,Ht=new L,Tt=new St,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Ke(){return ee===null?pe:1}let O=i;function mt(A,U){return t.getContext(A,U)}let Se,Oe,oe,Rt,Be,Y,P,M,F,$,j,ie,ue,K,J,ae,ge,D,G,te,re,ce,se;try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),O===null){let U="webgl2";if(O=mt(U,A),O===null)throw mt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(A){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Xe("WebGLRenderer: "+A.message),A}function Ve(){Se=new Y1(O),Se.init(),re=new CI(O,Se),Oe=new F1(O,Se,e,re),oe=new II(O,Se),Oe.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),v=O.createFramebuffer(),k=O.createFramebuffer(),B=O.createFramebuffer(),Rt=new J1(O),Be=new pI,Y=new RI(O,Se,oe,Be,Oe,re,Rt),P=new $1(E),M=new KM(O),ce=new O1(O,M),F=new j1(O,M,Rt,ce),$=new Q1(O,F,M,ce,Rt),D=new Z1(O,Oe,Y),J=new k1(Be),j=new fI(E,P,Se,Oe,ce,J),ie=new LI(E,Be),ue=new gI,K=new SI(Se),ge=new L1(E,P,oe,$,g,c),ae=new AI(E,$,Oe),se=new OI(O,Rt,Oe,oe),G=new U1(O,Se,Rt),te=new K1(O,Se,Rt),Rt.programs=j.programs,E.capabilities=Oe,E.extensions=Se,E.properties=Be,E.renderLists=ue,E.shadowMap=ae,E.state=oe,E.info=Rt}x!==ti&&(S=new tA(x,t.width,t.height,a,r,s));let ne=new um(E,O);this.xr=ne,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A===void 0||A===pe||(pe=A,this.setSize(Ae,Ue,!1))},this.getSize=function(A){return A.set(Ae,Ue)},this.setSize=function(A,U,X=!0){if(ne.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=A,Ue=U,t.width=Math.floor(A*pe),t.height=Math.floor(U*pe),X===!0&&(t.style.width=A+"px",t.style.height=U+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(Ae*pe,Ue*pe).floor()},this.setDrawingBufferSize=function(A,U,X){Ae=A,Ue=U,pe=X,t.width=Math.floor(A*X),t.height=Math.floor(U*X),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===ti){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(he)},this.getViewport=function(A){return A.copy(me)},this.setViewport=function(A,U,X,V){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,U,X,V),oe.viewport(he.copy(me).multiplyScalar(Ke()).round())},this.getScissor=function(A){return A.copy(Ce)},this.setScissor=function(A,U,X,V){A.isVector4?Ce.set(A.x,A.y,A.z,A.w):Ce.set(A,U,X,V),oe.scissor(Te.copy(Ce).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(A){oe.setScissorTest(be=A)},this.setOpaqueSort=function(A){qe=A},this.setTransparentSort=function(A){wt=A},this.getClearColor=function(A){return A.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,X=!0){let V=0;if(A){let H=!1;if(ee!==null){let ye=ee.texture.format;H=_.has(ye)}if(H){let ye=ee.texture.type,De=f.has(ye),xe=ge.getClearColor(),we=ge.getClearAlpha(),ze=xe.r,Ye=xe.g,ct=xe.b;De?(b[0]=ze,b[1]=Ye,b[2]=ct,b[3]=we,O.clearBufferuiv(O.COLOR,0,b)):(C[0]=ze,C[1]=Ye,C[2]=ct,C[3]=we,O.clearBufferiv(O.COLOR,0,C))}else V|=O.COLOR_BUFFER_BIT}U&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),R=A},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),S!==null&&S.dispose(),ge.dispose(),ue.dispose(),K.dispose(),Y.dispose(),Be.dispose(),P.dispose(),$.dispose(),F.dispose(),ce.dispose(),se.dispose(),j.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",r_),ne.removeEventListener("sessionend",s_),Jr.stop()};function $e(A){A.preventDefault(),Xp("WebGLRenderer: Context Lost."),T=!0}function Pe(){Xp("WebGLRenderer: Context Restored."),T=!1;let A=Rt.autoReset,U=ae.enabled,X=ae.autoUpdate,V=ae.needsUpdate,H=ae.type;Ve(),Rt.autoReset=A,ae.enabled=U,ae.autoUpdate=X,ae.needsUpdate=V,ae.type=H}function _e(A){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){let U=A.target;U.removeEventListener("dispose",et),Ft(U)}function Ft(A){zn(A),Be.remove(A)}function zn(A){let U=Be.get(A).programs;U!==void 0&&(U.forEach(function(X){j.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,X,V,H,ye){U===null&&(U=Gt);let De=H.isMesh&&H.matrixWorld.determinantAffine()<0,xe=yE(A,U,X,V,H);oe.setMaterial(V,De);let we=X.index,ze=1;if(V.wireframe===!0){if(we=F.getWireframeAttribute(X),we===void 0)return;ze=2}let Ye=X.drawRange,ct=X.attributes.position,Fe=Ye.start*ze,at=(Ye.start+Ye.count)*ze;ye!==null&&(Fe=Math.max(Fe,ye.start*ze),at=Math.min(at,(ye.start+ye.count)*ze)),we!==null?(Fe=Math.max(Fe,0),at=Math.min(at,we.count)):ct!=null&&(Fe=Math.max(Fe,0),at=Math.min(at,ct.count));let Wt=at-Fe;if(Wt<0||Wt===1/0)return;ce.setup(H,V,xe,X,we);let Ct,At=G;if(we!==null&&(Ct=M.get(we),At=te,At.setIndex(Ct)),H.isMesh)V.wireframe===!0?(oe.setLineWidth(V.wireframeLinewidth*Ke()),At.setMode(O.LINES)):At.setMode(O.TRIANGLES);else if(H.isLine){let vn=V.linewidth;vn===void 0&&(vn=1),oe.setLineWidth(vn*Ke()),H.isLineSegments?At.setMode(O.LINES):H.isLineLoop?At.setMode(O.LINE_LOOP):At.setMode(O.LINE_STRIP)}else H.isPoints?At.setMode(O.POINTS):H.isSprite&&At.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))At.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let vn=H._multiDrawStarts,Le=H._multiDrawCounts,Nn=H._multiDrawCount,xt=we?M.get(we).bytesPerElement:1,Zr=Be.get(V).currentProgram.getUniforms();for(let bn=0;bn<Nn;bn++)Zr.setValue(O,"_gl_DrawID",bn),At.render(vn[bn]/xt,Le[bn])}else if(H.isInstancedMesh)At.renderInstances(Fe,Wt,H.count);else if(X.isInstancedBufferGeometry){let vn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Le=Math.min(X.instanceCount,vn);At.renderInstances(Fe,Wt,Le)}else At.render(Fe,Wt)};function Sa(A,U,X,V){R!==null&&A.isNodeMaterial&&R.setObject(V,A),fe===!0&&J.setState(A,X,!1),A.transparent===!0&&A.side===li&&A.forceSinglePass===!1?(A.side=Fn,A.needsUpdate=!0,Ea(A,U,V),A.side=Pr,A.needsUpdate=!0,Ea(A,U,V),A.side=li):Ea(A,U,V)}this.compile=function(A,U,X=null){X===null&&(X=A),R!==null&&R.renderStart(A,U,X),I=K.get(X),I.init(U),y.push(I),X.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(I.pushLight(H),H.castShadow&&I.pushShadow(H))}),A!==X&&A.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(I.pushLight(H),H.castShadow&&I.pushShadow(H))}),I.setupLights(),R!==null&&R.updateLights(I.state.lightsArray),ot=this.localClippingEnabled,fe=J.init(this.clippingPlanes,ot),fe===!0&&J.setGlobalState(this.clippingPlanes,U),R!==null&&ae.render(I.state.shadowsArray,X,U);let V=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ye=H.material;if(ye)if(Array.isArray(ye))for(let De=0;De<ye.length;De++){let xe=ye[De];Sa(xe,X,U,H),V.add(xe)}else Sa(ye,X,U,H),V.add(ye)}),I=y.pop(),R!==null&&R.renderEnd(),V},this.compileAsync=function(A,U,X=null){let V=this.compile(A,U,X);return new Promise(H=>{function ye(){if(V.forEach(function(De){let we=Be.get(De).currentProgram;(we===void 0||we.isReady())&&V.delete(De)}),V.size===0){H(A);return}setTimeout(ye,10)}Se.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let qs=null;function gE(A){qs&&qs(A)}function r_(){Jr.stop()}function s_(){Jr.start()}let Jr=new ux;Jr.setAnimationLoop(gE),typeof self<"u"&&Jr.setContext(self),this.setAnimationLoop=function(A){qs=A,ne.setAnimationLoop(A),A===null?Jr.stop():Jr.start()},ne.addEventListener("sessionstart",r_),ne.addEventListener("sessionend",s_),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;R!==null&&R.renderStart(A,U);let X=ne.enabled===!0&&ne.isPresenting===!0,V=S!==null&&(ee===null||X)&&S.begin(E,ee);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,U,ee),I=K.get(A,y.length),I.init(U),I.state.textureUnits=Y.getTextureUnits(),y.push(I),ke.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?it.setFromArrayCamera(U):Me.setFromProjectionMatrix(ke,ai,U.reversedDepth),ot=this.localClippingEnabled,fe=J.init(this.clippingPlanes,ot),N=ue.get(A,p.length),N.init(),p.push(N),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let De=E.xr.getDepthSensingMesh();De!==null&&Uf(De,U,-1/0,E.sortObjects)}Uf(A,U,0,E.sortObjects),N.finish(),R!==null&&R.updateLights(I.state.lightsArray),E.sortObjects===!0&&N.sort(qe,wt),He=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,He&&ge.addToRenderList(N,A),this.info.autoReset===!0&&this.info.reset(),fe===!0&&J.beginShadows();let H=I.state.shadowsArray;if(ae.render(H,A,U),fe===!0&&J.endShadows(),(V&&S.hasRenderPass())===!1){let De=N.opaque,xe=N.transmissive;if(I.setupLights(),U.isArrayCamera){let we=U.cameras;if(xe.length>0)for(let ze=0,Ye=we.length;ze<Ye;ze++){let ct=we[ze];a_(De,xe,A,ct)}He&&ge.render(A);for(let ze=0,Ye=we.length;ze<Ye;ze++){let ct=we[ze];o_(N,A,ct,ct.viewport)}}else xe.length>0&&a_(De,xe,A,U),He&&ge.render(A),o_(N,A,U)}ee!==null&&z===0&&(Y.updateMultisampleRenderTarget(ee),Y.updateRenderTargetMipmap(ee)),V&&S.end(E),A.isScene===!0&&A.onAfterRender(E,A,U),ce.resetDefaultState(),q=-1,Q=null,y.pop(),y.length>0?(I=y[y.length-1],Y.setTextureUnits(I.state.textureUnits),fe===!0&&J.setGlobalState(E.clippingPlanes,I.state.camera)):I=null,p.pop(),p.length>0?N=p[p.length-1]:N=null,R!==null&&R.renderEnd()};function Uf(A,U,X,V){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)I.pushLight(A),A.castShadow&&I.pushShadow(A);else if(A.isSprite){let De=U.isArrayCamera?it:Me;if(!A.frustumCulled||A.intersectsFrustum(De)){V&&Tt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ke);let xe=$.update(A),we=A.material;we.visible&&N.push(A,xe,we,X,Tt.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let De=U.isArrayCamera?it:Me;if(!A.frustumCulled||A.intersectsFrustum(De)){let xe=$.update(A),we=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Tt.copy(A.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Tt.copy(xe.boundingSphere.center)),Tt.applyMatrix4(A.matrixWorld).applyMatrix4(ke)),Array.isArray(we)){let ze=xe.groups;for(let Ye=0,ct=ze.length;Ye<ct;Ye++){let Fe=ze[Ye],at=we[Fe.materialIndex];at&&at.visible&&N.push(A,xe,at,X,Tt.z,Fe,U)}}else we.visible&&N.push(A,xe,we,X,Tt.z,null,U)}}}let ye=A.children;for(let De=0,xe=ye.length;De<xe;De++)Uf(ye[De],U,X,V)}function o_(A,U,X,V){let{opaque:H,transmissive:ye,transparent:De}=A;I.setupLightsView(X),fe===!0&&J.setGlobalState(E.clippingPlanes,X),V&&oe.viewport(he.copy(V)),H.length>0&&Vl(H,U,X),ye.length>0&&Vl(ye,U,X),De.length>0&&Vl(De,U,X),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function a_(A,U,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[V.id]===void 0){let Fe=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[V.id]=new On(1,1,{generateMipmaps:!0,type:Fe?kn:ti,minFilter:Ti,samples:Math.max(4,Oe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let ye=I.state.transmissionRenderTarget[V.id],De=V.viewport||he;ye.setSize(De.z*E.transmissionResolutionScale,De.w*E.transmissionResolutionScale);let xe=E.getRenderTarget(),we=E.getActiveCubeFace(),ze=E.getActiveMipmapLevel();E.setRenderTarget(ye),E.getClearColor(Z),de=E.getClearAlpha(),de<1&&E.setClearColor(16777215,.5),E.clear(),He&&ge.render(X);let Ye=E.toneMapping;E.toneMapping=ui;let ct=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),I.setupLightsView(V),fe===!0&&J.setGlobalState(E.clippingPlanes,V),Vl(A,X,V),Y.updateMultisampleRenderTarget(ye),Y.updateRenderTargetMipmap(ye),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let at=0,Wt=U.length;at<Wt;at++){let Ct=U[at],{object:At,geometry:vn,material:Le,group:Nn}=Ct;if(Le.side===li&&At.layers.test(V.layers)){let xt=Le.side;Le.side=Fn,Le.needsUpdate=!0,c_(At,X,V,vn,Le,Nn),Le.side=xt,Le.needsUpdate=!0,Fe=!0}}Fe===!0&&(Y.updateMultisampleRenderTarget(ye),Y.updateRenderTargetMipmap(ye))}E.setRenderTarget(xe,we,ze),E.setClearColor(Z,de),ct!==void 0&&(V.viewport=ct),E.toneMapping=Ye}function Vl(A,U,X){let V=U.isScene===!0?U.overrideMaterial:null;for(let H=0,ye=A.length;H<ye;H++){let De=A[H],{object:xe,geometry:we,group:ze}=De,Ye=De.material;Ye.allowOverride===!0&&V!==null&&(Ye=V),xe.layers.test(X.layers)&&c_(xe,U,X,we,Ye,ze)}}function c_(A,U,X,V,H,ye){R!==null&&H.isNodeMaterial&&R.setObject(A,H),A.onBeforeRender(E,U,X,V,H,ye),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(E,U,X,V,A,ye),H.transparent===!0&&H.side===li&&H.forceSinglePass===!1?(H.side=Fn,H.needsUpdate=!0,E.renderBufferDirect(X,U,V,H,A,ye),H.side=Pr,H.needsUpdate=!0,E.renderBufferDirect(X,U,V,H,A,ye),H.side=li):E.renderBufferDirect(X,U,V,H,A,ye),A.onAfterRender(E,U,X,V,H,ye)}function l_(A){let U=0;for(let X of A)X.texture!==null&&U++;return U}function Ea(A,U,X){U.isScene!==!0&&(U=Gt);let V=Be.get(A),H=I.state.lights,ye=I.state.shadowsArray,De=H.state.version,xe=j.getParameters(A,H.state,ye,U,X,I.state.lightProbeGridArray),we=j.getProgramCacheKey(xe),ze=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Ye=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=P.get(A.envMap||V.environment,Ye),V.envMapRotation=V.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,ze===void 0&&(A.addEventListener("dispose",et),ze=new Map,V.programs=ze,V.programVariants=new Map);let ct=ze.get(we);if(ct!==void 0){if(V.currentProgram===ct&&V.lightsStateVersion===De)return h_(A,xe),ct}else xe.uniforms=j.getUniforms(A),R!==null&&A.isNodeMaterial&&R.build(A,X,xe),A.onBeforeCompile(xe,E),ct=j.acquireProgram(xe,we),ze.set(we,ct),V.uniforms=xe.uniforms;let Fe=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=J.uniform),h_(A,xe),V.needsLights=vE(A),V.lightsStateVersion=De,V.needsLights&&(Fe.ambientLightColor.value=H.state.ambient,Fe.sunLights.value=H.state.sun,Fe.sunLightShadows.value=H.state.sunShadow,Fe.directionalLights.value=H.state.directional,Fe.directionalLightShadows.value=H.state.directionalShadow,Fe.spotLights.value=H.state.spot,Fe.spotLightShadows.value=H.state.spotShadow,Fe.rectAreaLights.value=H.state.rectArea,Fe.ltc_1.value=H.state.rectAreaLTC1,Fe.ltc_2.value=H.state.rectAreaLTC2,Fe.pointLights.value=H.state.point,Fe.pointLightShadows.value=H.state.pointShadow,Fe.hemisphereLights.value=H.state.hemi,Fe.sunShadowMatrix.value=H.state.sunShadowMatrix,Fe.sunShadowCascade.value=H.state.sunShadowCascade,Fe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Fe.spotLightMatrix.value=H.state.spotLightMatrix,Fe.spotLightMap.value=H.state.spotLightMap,Fe.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=l_(I.state.lightProbeGridArray),V.currentProgram=ct,V.uniformsList=null,ct}function _E(A,U,X,V,H){let ye=Be.get(A),De=ye.currentProgram.id+","+V+","+H,xe=ye.programVariants.get(De);return xe===void 0?(xe=Ea(A,U,X),ye.programVariants.set(De,xe)):(ye.currentProgram=xe,ye.uniformsList=null,ye.outputColorSpace=V,ye.toneMapping=H),xe}function u_(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=No.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function h_(A,U){let X=Be.get(A);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function yE(A,U,X,V,H){U.isScene!==!0&&(U=Gt),Y.resetTextureUnits();let ye=U.fog,De=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,xe=ee===null?E.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:lt.workingColorSpace,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,ze=P.get(V.envMap||De,we),Ye=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ct=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!X.morphAttributes.position,at=!!X.morphAttributes.normal,Wt=!!X.morphAttributes.color,Ct=ui;V.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ct=E.toneMapping);let At=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vn=At!==void 0?At.length:0,Le=Be.get(V),Nn=I.state.lights;if(fe===!0&&(ot===!0||A!==Q)){let Nt=A===Q&&V.id===q;J.setState(V,A,Nt)}let xt=!1,Zr=!1;V.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Nn.state.version||H.isBatchedMesh&&Le.batching===!1||!H.isBatchedMesh&&Le.batching===!0||H.isBatchedMesh&&Le.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Le.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Le.instancing===!1||!H.isInstancedMesh&&Le.instancing===!0||H.isSkinnedMesh&&Le.skinning===!1||!H.isSkinnedMesh&&Le.skinning===!0||H.isInstancedMesh&&Le.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Le.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Le.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Le.instancingMorph===!1&&H.morphTexture!==null||Le.envMap!==ze||V.fog===!0&&Le.fog!==ye||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==J.numPlanes||Le.numIntersection!==J.numIntersection)||Le.vertexAlphas!==Ye||Le.vertexTangents!==ct||Le.morphTargets!==Fe||Le.morphNormals!==at||Le.morphColors!==Wt||Le.morphTargetsCount!==vn||Le.numLightProbeGrids!==l_(I.state.lightProbeGridArray)?xt=!0:(Le.outputColorSpace!==xe||Le.toneMapping!==Ct)&&(Zr=!0):(xt=!0,Le.__version=V.version);let bn=Le.currentProgram;(xt===!0||Zr===!0)&&(bn=Zr===!0?_E(V,U,H,xe,Ct):Ea(V,U,H),R&&V.isNodeMaterial&&R.onUpdateProgram(V,bn,Le));let zl=!1,vr=!1,Qr=!1,gt=bn.getUniforms(),un=Le.uniforms;if(oe.useProgram(bn.program)&&(zl=!0,vr=!0,Qr=!0),V.id!==q&&(q=V.id,vr=!0),zl||Q!==A){oe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(O,"projectionMatrix",A.projectionMatrix),gt.setValue(O,"viewMatrix",A.matrixWorldInverse);let tn=gt.map.cameraPosition;tn!==void 0&&tn.setValue(O,Ht.setFromMatrixPosition(A.matrixWorld)),Oe.logarithmicDepthBuffer&&gt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&gt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,vr=!0,Qr=!0)}if(Le.needsLights&&(Nn.state.sunShadowMap.length>0&&gt.setValue(O,"sunShadowMap",Nn.state.sunShadowMap,Y),Nn.state.directionalShadowMap.length>0&&gt.setValue(O,"directionalShadowMap",Nn.state.directionalShadowMap,Y),Nn.state.spotShadowMap.length>0&&gt.setValue(O,"spotShadowMap",Nn.state.spotShadowMap,Y),Nn.state.pointShadowMap.length>0&&gt.setValue(O,"pointShadowMap",Nn.state.pointShadowMap,Y)),H.isSkinnedMesh){gt.setOptional(O,H,"bindMatrix"),gt.setOptional(O,H,"bindMatrixInverse");let Nt=H.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),gt.setValue(O,"boneTexture",Nt.boneTexture,Y))}H.isBatchedMesh&&(gt.setOptional(O,H,"batchingTexture"),gt.setValue(O,"batchingTexture",H._matricesTexture,Y),gt.setOptional(O,H,"batchingIdTexture"),gt.setValue(O,"batchingIdTexture",H._indirectTexture,Y),gt.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&gt.setValue(O,"batchingColorTexture",H._colorsTexture,Y));let yi=X.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&D.update(H,X,bn),(vr||Le.receiveShadow!==H.receiveShadow)&&(Le.receiveShadow=H.receiveShadow,gt.setValue(O,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(un.envMapIntensity.value=U.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=FI()),vr){if(gt.setValue(O,"toneMappingExposure",E.toneMappingExposure),Le.needsLights&&xE(un,Qr),ye&&V.fog===!0&&ie.refreshFogUniforms(un,ye),ie.refreshMaterialUniforms(un,V,pe,Ue,I.state.transmissionRenderTarget[A.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Nt=w,tn=0;for(let Li of I.state.lightProbeGridArray)Li.texture!==null&&(Nt.textures[tn]=Li.texture,Nt.min[tn]=Li.boundingBox.min,Nt.max[tn]=Li.boundingBox.max,Nt.resolution[tn]=Li.resolution,Nt.intensity[tn]=Li.intensity,tn++);for(let Li in Nt)Nt[Li].length=tn;un.probesSH.value=Nt.textures,un.probesMin.value=Nt.min,un.probesMax.value=Nt.max,un.probesResolution.value=Nt.resolution,un.probesIntensity.value=Nt.intensity}No.upload(O,u_(Le),un,Y)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(No.upload(O,u_(Le),un,Y),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&gt.setValue(O,"center",H.center),gt.setValue(O,"modelViewMatrix",H.modelViewMatrix),gt.setValue(O,"normalMatrix",H.normalMatrix),gt.setValue(O,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let Nt=V.uniformsGroups;for(let tn=0,Li=Nt.length;tn<Li;tn++){let f_=Nt[tn];se.update(f_,bn),se.bind(f_,bn)}}return bn}function xE(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function vE(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(A,U,X){let V=Be.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Be.get(A.texture).__webglTexture=U,Be.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let X=Be.get(A);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,X=0){ee=A,W=U,z=X;let V=null,H=!1,ye=!1;if(A){let xe=Be.get(A);if(xe.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(O.FRAMEBUFFER,xe.__webglFramebuffer),he.copy(A.viewport),Te.copy(A.scissor),Qe=A.scissorTest,oe.viewport(he),oe.scissor(Te),oe.setScissorTest(Qe),q=-1;return}else if(xe.__webglFramebuffer===void 0)Y.setupRenderTarget(A);else if(xe.__hasExternalTextures)Y.rebindTextures(A,Be.get(A.texture).__webglTexture,Be.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ye=A.depthTexture;if(xe.__boundDepthTexture!==Ye){if(Ye!==null&&Be.has(Ye)&&(A.width!==Ye.image.width||A.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(A)}}let we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ye=!0);let ze=Be.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ze[U])?V=ze[U][X]:V=ze[U],H=!0):A.samples>0&&Y.useMultisampledRTT(A)===!1?V=Be.get(A).__webglMultisampledFramebuffer:Array.isArray(ze)?V=ze[X]:V=ze,he.copy(A.viewport),Te.copy(A.scissor),Qe=A.scissorTest}else he.copy(me).multiplyScalar(pe).round(),Te.copy(Ce).multiplyScalar(pe).round(),Qe=be;if(X!==0&&(V=v),oe.bindFramebuffer(O.FRAMEBUFFER,V)&&oe.drawBuffers(A,V),oe.viewport(he),oe.scissor(Te),oe.setScissorTest(Qe),H){let xe=Be.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,X)}else if(ye){let xe=U;for(let we=0;we<A.textures.length;we++){let ze=Be.get(A.textures[we]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+we,ze.__webglTexture,X,xe)}}else if(A!==null&&X!==0){let xe=Be.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,X)}q=-1};function d_(A){let U=Be.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Oe.textureFormatReadable(A.format),U.__typeReadable=Oe.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,X,V,H,ye,De,xe=0){if(!(A&&A.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(we=we[De]),Array.isArray(we)&&(we=we[0]),we){let ze=oe.getBoundFramebuffer(O.READ_FRAMEBUFFER);oe.bindFramebuffer(O.READ_FRAMEBUFFER,we);try{let Ye=A.textures[xe],ct=Ye.format,Fe=Ye.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let at=d_(Ye);if(at.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-V&&X>=0&&X<=A.height-H&&O.readPixels(U,X,V,H,re.convert(ct),re.convert(Fe),ye)}finally{oe.bindFramebuffer(O.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(A,U,X,V,H,ye,De,xe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(we=we[De]),Array.isArray(we)&&(we=we[0]),we)if(U>=0&&U<=A.width-V&&X>=0&&X<=A.height-H){let ze=oe.getBoundFramebuffer(O.READ_FRAMEBUFFER);oe.bindFramebuffer(O.READ_FRAMEBUFFER,we);let Ye=A.textures[xe],ct=Ye.format,Fe=Ye.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let at=d_(Ye);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Wt),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(U,X,V,H,re.convert(ct),re.convert(Fe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(O.READ_FRAMEBUFFER,ze);let Ct=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ny(O,Ct,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Wt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Wt),O.deleteSync(Ct),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,X=0){let V=Math.pow(2,-X),H=Math.floor(A.image.width*V),ye=Math.floor(A.image.height*V),De=U!==null?U.x:0,xe=U!==null?U.y:0;Y.setTexture2D(A,0),oe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,De,xe,H,ye),oe.unbindTexture()},this.copyTextureToTexture=function(A,U,X=null,V=null,H=0,ye=0){let De,xe,we,ze,Ye,ct,Fe,at,Wt,Ct=A.isCompressedTexture?A.mipmaps[ye]:A.image;if(X!==null)De=X.max.x-X.min.x,xe=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,ze=X.min.x,Ye=X.min.y,ct=X.isBox3?X.min.z:0;else{let gt=Math.pow(2,-H);De=Math.floor(A.width*gt),xe=Math.floor(A.height*gt),A.isDataArrayTexture?we=Ct.depth:A.isData3DTexture?we=Math.floor(Ct.depth*gt):we=1,ze=0,Ye=0,ct=0}V!==null?(Fe=V.x,at=V.y,Wt=V.z):(Fe=0,at=0,Wt=0);let At=re.convert(U.format),vn=re.convert(U.type),Le;U.isData3DTexture?(Y.setTexture3D(U,0),Le=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Y.setTexture2DArray(U,0),Le=O.TEXTURE_2D_ARRAY):(Y.setTexture2D(U,0),Le=O.TEXTURE_2D),oe.activeTexture(O.TEXTURE0),oe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),oe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),oe.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Nn=oe.getParameter(O.UNPACK_ROW_LENGTH),xt=oe.getParameter(O.UNPACK_IMAGE_HEIGHT),Zr=oe.getParameter(O.UNPACK_SKIP_PIXELS),bn=oe.getParameter(O.UNPACK_SKIP_ROWS),zl=oe.getParameter(O.UNPACK_SKIP_IMAGES);oe.pixelStorei(O.UNPACK_ROW_LENGTH,Ct.width),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ct.height),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,ze),oe.pixelStorei(O.UNPACK_SKIP_ROWS,Ye),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,ct);let vr=A.isDataArrayTexture||A.isData3DTexture,Qr=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let gt=Be.get(A),un=Be.get(U),yi=Be.get(gt.__renderTarget),Nt=Be.get(un.__renderTarget);oe.bindFramebuffer(O.READ_FRAMEBUFFER,yi.__webglFramebuffer),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let tn=0;tn<we;tn++)vr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.get(A).__webglTexture,H,ct+tn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.get(U).__webglTexture,ye,Wt+tn)),O.blitFramebuffer(ze,Ye,ze+De,Ye+xe,Fe,at,Fe+De,at+xe,O.DEPTH_BUFFER_BIT,O.NEAREST);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||Be.has(A)){let gt=Be.get(A),un=Be.get(U);oe.bindFramebuffer(O.READ_FRAMEBUFFER,k),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let yi=0;yi<we;yi++)vr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,gt.__webglTexture,H,ct+yi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,gt.__webglTexture,H),Qr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,un.__webglTexture,ye,Wt+yi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,un.__webglTexture,ye),H!==0?O.blitFramebuffer(ze,Ye,ze+De,Ye+xe,Fe,at,Fe+De,at+xe,O.COLOR_BUFFER_BIT,O.NEAREST):Qr?O.copyTexSubImage3D(Le,ye,Fe,at,Wt+yi,ze,Ye,De,xe):O.copyTexSubImage2D(Le,ye,Fe,at,ze,Ye,De,xe);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Qr?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Le,ye,Fe,at,Wt,De,xe,we,At,vn,Ct.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Le,ye,Fe,at,Wt,Ct.width,Ct.height,we,At,Ct.data):O.texSubImage3D(Le,ye,Fe,at,Wt,De,xe,we,At,vn,Ct):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,Fe,at,De,xe,At,vn,Ct.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,Fe,at,Ct.width,Ct.height,At,Ct.data):O.texSubImage2D(O.TEXTURE_2D,ye,Fe,at,De,xe,At,vn,Ct);oe.pixelStorei(O.UNPACK_ROW_LENGTH,Nn),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xt),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,Zr),oe.pixelStorei(O.UNPACK_SKIP_ROWS,bn),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,zl),ye===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Le),oe.unbindTexture()},this.initRenderTarget=function(A){Be.get(A).__webglFramebuffer===void 0&&Y.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Y.setTextureCube(A,0):A.isData3DTexture?Y.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Y.setTexture2DArray(A,0):Y.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){W=0,z=0,ee=null,oe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var bx={type:"change"},dm={type:"start"},Ex={type:"end"},Kh=new Ar,Sx=new mn,kI=Math.cos(70*Vh.DEG2RAD),on=new L,qn=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hm=1e-6,Sc=class extends ac{constructor(e,t=null){super(e,t),this.state=vt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bi.ROTATE,MIDDLE:Bi.DOLLY,RIGHT:Bi.PAN},this.touches={ONE:Vi.ROTATE,TWO:Vi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Ln,this._lastTargetPosition=new L,this._quat=new Ln().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Io,this._sphericalDelta=new Io,this._scale=1,this._panOffset=new L,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new L,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=VI.bind(this),this._onPointerDown=BI.bind(this),this._onPointerUp=zI.bind(this),this._onContextMenu=YI.bind(this),this._onMouseWheel=WI.bind(this),this._onKeyDown=qI.bind(this),this._onTouchStart=XI.bind(this),this._onTouchMove=$I.bind(this),this._onMouseDown=HI.bind(this),this._onMouseMove=GI.bind(this),this._interceptControlDown=jI.bind(this),this._interceptControlUp=KI.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=vt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(bx),this.update(),this.state=vt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;on.copy(t).sub(this.target),on.applyQuaternion(this._quat),this._spherical.setFromVector3(on),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=qn:i>Math.PI&&(i-=qn),r<-Math.PI?r+=qn:r>Math.PI&&(r-=qn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(on.setFromSpherical(this._spherical),on.applyQuaternion(this._quatInverse),t.copy(this.target).add(on),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=on.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=on.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Kh.origin.copy(this.object.position),Kh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kh.direction))<kI?this.object.lookAt(this.target):(Sx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kh.intersectPlane(Sx,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>hm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hm||this._lastTargetPosition.distanceToSquared(this.target)>hm?(this.dispatchEvent(bx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?qn/60*this.autoRotateSpeed*e:qn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){on.setFromMatrixColumn(t,0),on.multiplyScalar(-e),this._panOffset.add(on)}_panUp(e,t){this.screenSpacePanning===!0?on.setFromMatrixColumn(t,1):(on.setFromMatrixColumn(t,0),on.crossVectors(this.object.up,on)),on.multiplyScalar(e),this._panOffset.add(on)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;on.copy(r).sub(this.target);let s=on.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/t.clientHeight),this._rotateUp(qn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/t.clientHeight),this._rotateUp(qn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function BI(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function VI(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function zI(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ex),this.state=vt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function HI(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=vt.DOLLY;break;case Bi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=vt.ROTATE}break;case Bi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(dm)}function GI(n){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function WI(n){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(n.preventDefault(),this.dispatchEvent(dm),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ex))}function qI(n){this.enabled!==!1&&this._handleKeyDown(n)}function XI(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Vi.ROTATE:if(this.enableRotate===!1){this.state=vt.NONE;break}this._handleTouchStartRotate(n),this.state=vt.TOUCH_ROTATE;break;case Vi.PAN:if(this.enablePan===!1){this.state=vt.NONE;break}this._handleTouchStartPan(n),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case Vi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=vt.TOUCH_DOLLY_PAN;break;case Vi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(dm)}function $I(n){switch(this._trackPointer(n),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=vt.NONE}}function YI(n){this.enabled!==!1&&n.preventDefault()}function jI(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function KI(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ie={w:695,d:306,h:265},wn={x0:0,x1:30,z0:0,z1:291,h:80},Yt={x0:30,x1:542,z0:0,z1:306,h:1.4},Lr=[{x0:0,x1:65,z0:291,z1:306},{x0:636,x1:695,z0:289,z1:306}],Tn={z0:40,z1:210,y0:80,h:180},_n={z0:185,z1:275,h:210},An={x0:651,x1:695,z0:88,z1:142,h:82},ms=50,Uo=[["navy","\uB124\uC774\uBE44",[24,35,48],[86,106,130]],["ivory","\uC544\uC774\uBCF4\uB9AC",[169,156,143],[208,196,183]],["lightgray","\uB77C\uC774\uD2B8\uADF8\uB808\uC774",[71,68,66],[166,162,160]],["charcoal","\uCC28\uCF5C",[28,27,25],[98,96,94]],["beige","\uBCA0\uC774\uC9C0",[131,115,108],[190,176,169]]],Ec=[["01","#b07a48"],["02","#e9e6dc"],["03","#7b5f47"],["04","#a8623a"],["05","#6d5d52"],["06","#bdb7a3"],["07","#d0a463"],["08","#c3ad8c"],["10","#c9cccb"],["11","#a8adaa"],["12","#d9d5c4"]],Jh=["fridge","steelShelf","bookshelf","lowTable","desk","drawers","box","sill"],gs={fridge:{},steelShelf:{},bookshelf:{},lowTable:{},foldedTable:{},desk:{},chair:{},sofa:{},drawers:{},hanger:{},mattress:{on:["mattress"]},microwave:{on:Jh},cooler:{on:Jh},bin:{on:Jh},box:{on:Jh}},fm=[{type:"fridge",name:"\uB0C9\uC7A5\uACE0",w:50,d:47,h:125,x:56.5,z:33,rot:90},{type:"bookshelf",name:"\uB098\uBB34 \uCC45\uC7A5",w:80,d:40,h:190,x:50,z:251,rot:90},{type:"steelShelf",name:"\uCCA0\uC81C \uCC45\uC7A5",w:91,d:48,h:190,x:642.5,z:24,rot:0},{type:"lowTable",name:"\uC88C\uC2DD \uD14C\uC774\uBE14",w:150,d:75,h:33,x:215,z:75,rot:0,est:!0},{type:"mattress",name:"\uC811\uC774\uC2DD \uB9E4\uD2B8\uB9AC\uC2A4 1",w:66.7,d:110,h:45,x:160,z:272,rot:90,fold:"closed",ply:3,estH:!0},{type:"mattress",name:"\uC811\uC774\uC2DD \uB9E4\uD2B8\uB9AC\uC2A4 2",w:66.7,d:110,h:45,x:270,z:272,rot:90,fold:"closed",ply:3,estH:!0},{type:"microwave",name:"\uC804\uC790\uB808\uC778\uC9C0",w:47,d:36,h:28,x:56.5,z:33,rot:90,est:!0},{type:"cooler",name:"\uC544\uC774\uC2A4\uBC15\uC2A4",w:85,d:43,h:43,x:642.5,z:24,rot:0,est:!0},{type:"bin",name:"\uC218\uB0A9\uD568",w:40,d:55,h:30,x:52,z:90,rot:180,est:!0}],Mx=[["mattress","\uB9E4\uD2B8\uB9AC\uC2A4 \uC2F1\uAE00",200,100,20],["mattress","\uB9E4\uD2B8\uB9AC\uC2A4 \uC288\uD37C\uC2F1\uAE00",200,110,20],["mattress","\uB9E4\uD2B8\uB9AC\uC2A4 \uD038",200,150,20],["lowTable","\uC88C\uC2DD \uD14C\uC774\uBE14",120,60,33],["sofa","2\uC778 \uC18C\uD30C",140,80,78],["bookshelf","\uCC45\uC7A5",80,30,180],["drawers","\uC11C\uB78D\uC7A5",60,45,80],["box","\uC9C1\uC811 \uC785\uB825",60,60,60]];var pm=n=>[[n.x0,n.z0],[n.x1,n.z0],[n.x1,n.z1],[n.x0,n.z1]];function Or(n){let e=n.rot*Math.PI/180,t=Math.cos(e),i=Math.sin(e);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,s])=>{let o=r*n.w/2,a=s*n.d/2;return[n.x+o*t+a*i,n.z-o*i+a*t]})}function cr(n){let e=n.map(i=>i[0]),t=n.map(i=>i[1]);return{x0:Math.min(...e),x1:Math.max(...e),z0:Math.min(...t),z1:Math.max(...t)}}function mm(n,e,t=.5){for(let i of[n,e])for(let r=0;r<i.length;r++){let[s,o]=i[r],[a,c]=i[(r+1)%i.length],l=Math.hypot(a-s,c-o),u=(c-o)/l,h=(s-a)/l,d=n.map(g=>g[0]*u+g[1]*h),m=e.map(g=>g[0]*u+g[1]*h);if(Math.max(...d)-Math.min(...m)<=t||Math.max(...m)-Math.min(...d)<=t)return!1}return!0}var wx=(n,e,t)=>{let i=n.rot*Math.PI/180,r=e-n.x,s=t-n.z,o=r*Math.cos(i)-s*Math.sin(i),a=r*Math.sin(i)+s*Math.cos(i);return Math.abs(o)<=n.w/2&&Math.abs(a)<=n.d/2},gm=(()=>{let n=_n.z1-_n.z0,e=[[Ie.w,_n.z1]];for(let t=0;t<=12;t++){let i=t/12*(Math.PI/2);e.push([Ie.w-n*Math.sin(i),_n.z1-n*Math.cos(i)])}return e})(),Tx=[{name:"\uCC3D\uD2C0",poly:pm(wn),top:wn.h},{name:"\uC138\uBA74\uB300",poly:pm(An),top:An.h},...Lr.map(n=>({name:"\uAE30\uB465",poly:pm(n),top:Ie.h}))];function Ur(n){let e=new Map,t=[...n.filter(i=>!gs[i.type].on),...n.filter(i=>gs[i.type].on)];for(let i of t){let r=i.x<=Yt.x1?Yt.h:0,s=null,o=gs[i.type].on;if(o){for(let[a,c]of e){let l=c.y+c.it.h;o.includes(c.it.type)&&l>r&&wx(c.it,i.x,i.z)&&(r=l,s=a)}o.includes("sill")&&i.x<=wn.x1&&i.z<=wn.z1&&wn.h>r&&(r=wn.h,s=null)}e.set(i.id,{it:i,y:r,base:s})}return e}function Ax(n,e,t,i,r=[]){let s=gs[n.type].on??[],o=t.filter(c=>s.includes(c.type)&&c.id!==n.id&&!r.includes(c.id)).map(c=>({y:i.get(c.id).y+c.h,has:l=>wx(c,l.x,l.z)}));s.includes("sill")&&o.push({y:wn.h,has:c=>c.x>=wn.x0&&c.x<=wn.x1&&c.z>=wn.z0&&c.z<=wn.z1});for(let c of o.sort((l,u)=>u.y-l.y)){let l=e(c.y);if(l&&c.has(l))return{...l,y:c.y}}let a=e(Yt.h);return a&&{...a,y:a.x<=Yt.x1?Yt.h:0}}function Fr(n,e){let t=[];for(let[i,r]of e)r.base===n&&t.push(i,...Fr(i,e));return t}function _m(n,e=Ur(n)){let t=new Map(n.map(s=>[s.id,[]])),i=(s,o)=>{t.get(s).includes(o)||t.get(s).push(o)},r=new Map(n.map(s=>[s.id,Or(s)]));return n.forEach((s,o)=>{let a=r.get(s.id),c=e.get(s.id).y,l=cr(a);(l.x0<-.5||l.z0<-.5||l.x1>Ie.w+.5||l.z1>Ie.d+.5)&&i(s.id,"\uBCBD \uBC16\uC73C\uB85C \uB098\uAC10"),c+s.h>Ie.h&&i(s.id,"\uCC9C\uC7A5\uBCF4\uB2E4 \uB192\uC74C");for(let u of Tx)c<u.top-.5&&mm(a,u.poly)&&i(s.id,`${u.name} \uC790\uB9AC\uC640 \uACB9\uCE68`);c<_n.h&&mm(a,gm)&&i(s.id,"\uBB38 \uC5EC\uB294 \uACF5\uAC04\uC744 \uB9C9\uC74C");for(let u of n.slice(o+1)){let h=e.get(u.id).y;c<h+u.h-.5&&h<c+s.h-.5&&mm(a,r.get(u.id))&&(i(s.id,`${u.name} \uC790\uB9AC\uC640 \uACB9\uCE68`),i(u.id,`${s.name} \uC790\uB9AC\uC640 \uACB9\uCE68`))}}),t}var Ix=(n,e,t)=>{let i=t.get(n.id).y,r=new Set([n.id,...Fr(n.id,t)]);return[...Tx.filter(s=>i<s.top-.5).map(s=>({...cr(s.poly),name:s.name})),...e.filter(s=>{let o=t.get(s.id);return!r.has(s.id)&&o.y<i+n.h-.5&&i<o.y+s.h-.5}).map(s=>({...cr(Or(s)),name:s.name}))]},Rx=({type:n,w:e,d:t,h:i,alt:r})=>n==="foldedTable"?{type:"lowTable",w:Math.max(e,i),d:Math.min(e,i),h:r??33,alt:t}:{type:"foldedTable",w:Math.min(e,t),d:r??8,h:Math.min(260,Math.max(e,t)),alt:i};function Cx(n,e){let t=n.rot*Math.PI/180,i=c=>Math.round(c*10)/10,r=c=>({x:n.x+c*Math.cos(t),z:n.z-c*Math.sin(t)});if(n.fold==="open")return{fold:"closed",w:i(n.w/3),h:i(n.h*3),...r(-(n.dir??1)*n.w/3)};let s=[1,-1,0].map(c=>({fold:"open",w:Math.round(n.w*3),h:i(n.h/3),dir:c,...r(c*n.w)})),o=c=>{let l=e.map(d=>d.id===n.id?{...d,...c}:d),u=Ur(e),h=Ur(l);return!_m(l,h).get(n.id).length&&l.every(d=>u.get(d.id).y===h.get(d.id).y)},a=c=>{let l=cr(Or({...n,...c}));return l.x0>-1&&l.z0>-1&&l.x1<Ie.w+1&&l.z1<Ie.d+1};return s.find(o)??s.find(a)??s[2]}function Px(n,e,t=Ur(e)){let i=cr(Or(n)),r=Ix(n,e,t),s=(i.x0+i.x1)/2,o=(i.z0+i.z1)/2,a=(d,m)=>{let[g,x,_,f]=d==="x"?["x0","x1","z0","z1"]:["z0","z1","x0","x1"],b=d==="x"?o:s,C={at:m?d==="x"?Ie.w:Ie.d:0,name:"\uBCBD",side:b};for(let w of r){if(w[_]>=i[f]-.5||w[f]<=i[_]+.5)continue;let N=m?w[g]:w[x];if(m?N>=i[x]-.5&&N<C.at:N<=i[g]+.5&&N>C.at){let I=Math.max(w[_],i[_]),p=Math.min(w[f],i[f]);C={at:N,name:w.name,side:b>=I&&b<=p?b:(I+p)/2}}}return C},c=a("x",!1),l=a("x",!0),u=a("z",!1),h=a("z",!0);return[{dir:"\uCC3D\uBB38 \uCABD",name:c.name,from:[c.at,c.side],to:[i.x0,c.side]},{dir:"\uBB38 \uCABD",name:l.name,from:[i.x1,l.side],to:[l.at,l.side]},{dir:"\uAC8C\uC2DC\uD310 \uCABD",name:u.name,from:[u.side,u.at],to:[u.side,i.z0]},{dir:"\uD654\uC774\uD2B8\uBCF4\uB4DC \uCABD",name:h.name,from:[h.side,i.z1],to:[h.side,h.at]}].map(d=>({...d,cm:Math.max(0,Math.round((d.to[0]-d.from[0]+d.to[1]-d.from[1])*10)/10)}))}function ym(n,e,t,i,r=!0){let s={...n,x:Math.round(e),z:Math.round(t)},o=cr(Or(s));if(r){let c=Ur(i.map(h=>h.id===n.id?s:h)),l=Ix(s,i,c).filter(h=>h.x0<o.x1+6&&h.x1>o.x0-6&&h.z0<o.z1+6&&h.z1>o.z0-6),u=(h,d,m)=>{let g=0,x=5;for(let _ of m)for(let f of[_-h,_-d])Math.abs(f)<x&&(x=Math.abs(f),g=f);return g};s.x+=u(o.x0,o.x1,[0,Ie.w,...l.flatMap(h=>[h.x0,h.x1])]),s.z+=u(o.z0,o.z1,[0,Ie.d,...l.flatMap(h=>[h.z0,h.z1])]),o=cr(Or(s))}let a=(c,l,u)=>l-c>u?u/2-(c+l)/2:c<0?-c:l>u?u-l:0;return{x:s.x+a(o.x0,o.x1,Ie.w),z:s.z+a(o.z0,o.z1,Ie.d)}}var Mc=class n extends nn{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,r=t.color!==void 0?new je(t.color):new je(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new mn,h=new L,d=new L,m=new L,g=new dt,x=new L(0,0,-1),_=new St,f=new L,b=new L,C=new St,w=new dt,N=new On(s,o,{samples:l,type:kn}),I=new Un({name:c.name!==void 0?c.name:"unspecified",uniforms:zh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});I.uniforms.tDiffuse.value=N.texture,I.uniforms.color.value=r,I.uniforms.textureMatrix.value=w,this.material=I,this.onBeforeRender=function(p,y,S){let E=this.getReflectionCamera(S);if(d.setFromMatrixPosition(i.matrixWorld),m.setFromMatrixPosition(S.matrixWorld),g.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),f.subVectors(d,m),f.dot(h)>0===!0&&this.forceUpdate===!1)return;f.reflect(h).negate(),f.add(d),g.extractRotation(S.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(m),b.subVectors(d,x),b.reflect(h).negate(),b.add(d),E.position.copy(f),E.up.set(0,1,0),E.up.applyMatrix4(g),E.up.reflect(h),E.lookAt(b),E.far=S.far,E.updateMatrixWorld(),E.projectionMatrix.copy(S.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(E.projectionMatrix),w.multiply(E.matrixWorldInverse),w.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(E.matrixWorldInverse),_.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let R=E.projectionMatrix;E.isOrthographicCamera?(C.x=(Math.sign(_.x)+R.elements[8])/R.elements[0],C.y=(Math.sign(_.y)+R.elements[9])/R.elements[5],C.z=-S.far,C.w=1):(C.x=(Math.sign(_.x)+R.elements[8])/R.elements[0],C.y=(Math.sign(_.y)+R.elements[9])/R.elements[5],C.z=-1,C.w=(1+R.elements[10])/R.elements[14]),_.multiplyScalar(2/_.dot(C)),R.elements[2]=_.x,R.elements[6]=_.y,E.isOrthographicCamera?(R.elements[10]=_.z-a,R.elements[14]=_.w-1):(R.elements[10]=_.z+1-a,R.elements[14]=_.w),i.visible=!1;let v=p.getRenderTarget(),k=p.xr.enabled,B=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(N),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(y,E),p.xr.enabled=k,p.shadowMap.autoUpdate=B,p.setRenderTarget(v);let W=S.viewport;W!==void 0&&p.state.viewport(W),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return N},this.dispose=()=>{super.dispose(),N.dispose(),i.material.dispose()},this.getReflectionCamera=function(p){let y=this._reflectionCameras.get(p);return y===void 0&&(y=p.clone(),this._reflectionCameras.set(p,y)),y}}};Mc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Dx(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Lt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<n.length;++u){let h=n[u],d=0,m=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let m=n[d].index;for(let g=0;g<m.count;++g)h.push(m.getX(g)+u);u+=n[d].attributes.position.count}c.setIndex(h)}for(let u in s){let h=Nx(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let m=[];for(let x=0;x<o[u].length;++x)m.push(o[u][x][d]);let g=Nx(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function Nx(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Wn:u.gpuType;if(r===-1&&(r=h),r!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new hn(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,m=u.count;d<m;d++)for(let g=0;g<t;g++){let x=u.getComponent(d,g);a.setComponent(d+h,g,x)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var JI=new Float64Array(1),SL=new Int32Array(JI.buffer);var ZI=`
varying vec4 vBake, vTone; varying vec3 vAt; uniform float lift;
vec3 inRoom(vec3 p, vec3 d) { // \uBC29 \uBCBD\uAE4C\uC9C0\uC758 \uAC70\uB9AC\uB97C \uB530\uC838 \uBC18\uC0AC \uBC29\uD5A5\uC744 \uB9DE\uCD98\uB2E4
  vec3 hi = vec3(${Ie.w/100}, ${Ie.h/100}, ${Ie.d/100}), q = clamp(p, vec3(.01), hi - .01), e = d + vec3(1e-5), t = max(-q / e, (hi - q) / e);
  return normalize(q + d * min(t.x, min(t.y, t.z)) - vec3(3.6, 1.4, 1.55));
}
vec3 mirrored(vec3 v, vec3 n, float r) {
  vec3 d = normalize(mix(reflect(-v, n), n, r * r * r * r));
  return textureLod(envMap, envMapRotation * inRoom(vAt, transformDirectionByInverseViewMatrix(d, viewMatrix)), roughnessToMip(r)).rgb * envMapIntensity;
}`,QI=`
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
#endif`,vm={value:0};function bm(n){n.uniforms.lift=vm;let e=(t,i,r)=>t.replace(`#include <${i}>`,r);n.vertexShader=e(e(n.vertexShader,"common",`#include <common>
attribute vec4 bake, tone; varying vec4 vBake, vTone; varying vec3 vAt;`),"begin_vertex",`#include <begin_vertex>
vBake = bake; vTone = tone; vAt = (modelMatrix * vec4(position, 1.)).xyz * .01;`),n.fragmentShader=e(n.fragmentShader,"lights_physical_pars_fragment",`#include <lights_physical_pars_fragment>${ZI}`),n.fragmentShader=e(n.fragmentShader,"roughnessmap_fragment",`float roughnessFactor = roughness * vTone.a; diffuseColor.rgb *= vTone.rgb * vTone.rgb;
#ifdef USE_MAP
 roughnessFactor *= sampledDiffuseColor.a; diffuseColor.a = opacity;
#endif`),n.fragmentShader=e(n.fragmentShader,"lights_fragment_maps",QI)}var wc={dark:{value:new L},light:{value:new L}};function eR(n){bm(n),n.uniforms.yarnDark=wc.dark,n.uniforms.yarnLight=wc.light,n.fragmentShader=`uniform vec3 yarnDark, yarnLight;
${n.fragmentShader}`.replace("#include <map_fragment>","vec4 sampledDiffuseColor = texture2D(map, vMapUv); diffuseColor.rgb = pow(mix(yarnDark, yarnLight, sampledDiffuseColor.r) * sampledDiffuseColor.g, vec3(2.2));")}var tR=n=>{let e=n.map(([t,i,r,s])=>`(abs(vAt.x - ${t.toFixed(4)}) < ${r.toFixed(4)} && abs(vAt.z - ${i.toFixed(4)}) < ${s.toFixed(4)})`).join(" || ");return t=>{bm(t),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`if (${e}) discard;
#include <map_fragment>`)}};function Fx(n){let e=new Map,t=new Map,i=(d,m)=>(e.has(d)||e.set(d,m()),e.get(d)),r=(d,{px:m,py:g},x)=>{let _=new vo(d,m,g,ni);return _.colorSpace=x?pn:hi,_.wrapS=_.wrapT=lo,_.magFilter=gn,_.minFilter=Ti,_.generateMipmaps=!0,_.anisotropy=8,_.needsUpdate=!0,_},s=d=>(t.has(d)||t.set(d,{map:r(n[d].color,n[d],!0),normalMap:r(n[d].normal,n[d],!1)}),t.get(d)),o=(d,m=[1,1,1],g)=>{let x=new(d.clearcoat?ic:To)(d);x.onBeforeCompile=bm;let _=1-.7*x.metalness;return x.userData={size:g,tint:x.color.toArray().map((f,b)=>f*m[b]*_)},x},a=(d,m,g,x)=>i(`t:${d}:${g}:${x}`,()=>{let _=new je(g),f=m.userData.tint;return{base:m,tone:[..._.toArray().map(b=>Math.round(Math.sqrt(b)*255)),Math.round(x*255)],metalness:m.metalness,userData:{size:m.userData.size,tint:f.map((b,C)=>b*_.toArray()[C])}}}),c=(d,m={})=>i(`${d}:${JSON.stringify(m)}`,()=>o({...s(d),roughness:1,...m},n[d].tint,n[d].size)),l=(d,m=.5,g={})=>{let x=`p:${JSON.stringify(g)}`;return a(x,i(x,()=>o({...s("orangePeel"),roughness:1,normalScale:new le(.35,.35),...g},void 0,n.orangePeel.size)),d,Math.min(1,m/.9))},u=(d,m=.5,g={})=>{let x=`f:${JSON.stringify(g)}`;return a(x,i(x,()=>o({color:"#ffffff",roughness:1,...g})),d,m)},h=(d,m)=>a(d,c(d),m,1);return{paint:l,plain:u,postcards:()=>c("postcards"),carpet:()=>{let d=c("carpet");return d.map.colorSpace=hi,d.onBeforeCompile=eR,d},vinyl:()=>c("vinyl"),wall:()=>c("plaster"),pillar:()=>c("plaster",{transparent:!0}),pillarTop:()=>i("pillarTop",()=>o({color:"#000000",emissive:"#7d8487",transparent:!0})),ceiling:d=>{let m=c("ceiling");return m.onBeforeCompile=tR(d),m},cork:()=>c("cork"),quilt:()=>c("quilt"),card:(d="#ffffff")=>h("cardboard",d),steel:()=>c("brushed",{metalness:.92}),cloth:d=>h("fabric",d),walnut:()=>c("walnut",{clearcoat:.25,clearcoatRoughness:.35}),espresso:()=>c("espresso"),oak:()=>c("oak"),honey:()=>c("honey",{clearcoat:.3,clearcoatRoughness:.4}),orange:()=>c("orange",{clearcoat:.2}),molding:()=>c("molding"),chrome:()=>u("#d9dadb",.12,{metalness:1}),satin:()=>u("#b9babb",.32,{metalness:1}),rubber:()=>l("#2b2929",.7),black:()=>l("#161617",.45),white:()=>l("#eceae4",.42)}}var xm=new L,Lx=new L,Ox=new L,Ii=new L;function Ux(n,e,{turn:t=!1,shift:i=[0,0]}={}){let r=n.attributes.position,s=new Float32Array(r.count*2),o=[xm,Lx,Ox];for(let a=0;a<r.count;a+=3){o.forEach((h,d)=>h.fromBufferAttribute(r,a+d)),Ii.copy(Lx).sub(xm).cross(Ox.clone().sub(xm));let c=Math.abs(Ii.x),l=Math.abs(Ii.y),u=Math.abs(Ii.z);o.forEach((h,d)=>{let m,g;l>=c&&l>=u?(m=h.x,g=-h.z*Math.sign(Ii.y||1)):c>=u?(m=-h.z*Math.sign(Ii.x||1),g=h.y):(m=h.x*Math.sign(Ii.z||1),g=h.y),t&&([m,g]=[g,-m]),s[(a+d)*2]=m/e[0]+i[0],s[(a+d)*2+1]=g/e[1]+i[1]})}n.setAttribute("uv",new hn(s,2))}var nR=.08;function iR(n,e,t,i,r=nR){let s=[n/2,e/2,t/2],o=[],a=[],c=s.map(h=>{let d=i?i>.008?[-h,-h+i*.29,-h+i*.62]:[-h]:[],m=Math.max(1,Math.ceil(2*(h-i)/r));return[...d,...Array.from({length:m+1},(g,x)=>-h+i+2*(h-i)*x/m),...d.map(g=>-g).reverse()]}),l=(h,d,m)=>{let g=h.map((f,b)=>Math.max(-s[b]+i,Math.min(s[b]-i,f))),x=h.map((f,b)=>f-g[b]),_=Math.hypot(...x);if(i&&_>1e-9)a.push(x[0]/_,x[1]/_,x[2]/_),o.push(g[0]+x[0]/_*i,g[1]+x[1]/_*i,g[2]+x[2]/_*i);else{for(let f=0;f<3;f++)a.push(f===d?m:0);o.push(...h)}};for(let h=0;h<3;h++)for(let d of[-1,1]){let m=(h+1)%3,g=(h+2)%3,x=c[m],_=c[g];for(let f=0;f<x.length-1;f++)for(let b=0;b<_.length-1;b++){let C=(N,I)=>{let p=[0,0,0];return p[h]=d*s[h],p[m]=x[N],p[g]=_[I],p},w=d>0?[[f,b],[f+1,b],[f+1,b+1],[f,b],[f+1,b+1],[f,b+1]]:[[f,b],[f+1,b+1],[f+1,b],[f,b],[f,b+1],[f+1,b+1]];for(let[N,I]of w)l(C(N,I),h,d)}}let u=new Lt;return u.setAttribute("position",new ut(o,3)),u.setAttribute("normal",new ut(a,3)),u}var Fo=class{constructor(e,t=!0){this.m=e,this.solid=t,this.parts=new Map,this.blocks=[],this.grids=[]}add(e,t,i,r){let s=e.index?e.toNonIndexed():e;for(let c of Object.keys(s.attributes))["position","normal"].includes(c)||s.deleteAttribute(c);t.userData.size&&!r?.world?Ux(s,t.userData.size,r):s.setAttribute("uv",new hn(new Float32Array(s.attributes.position.count*2),2)),i&&s.applyMatrix4(i),r?.world&&Ux(s,t.userData.size,r);let o=new Uint8Array(s.attributes.position.count*4);if(t.tone)for(let c=0;c<o.length;c++)o[c]=t.tone[c&3];else o.fill(255);s.setAttribute("tone",new hn(o,4,!0));let a=t.base??t;return this.parts.has(a)||this.parts.set(a,[]),this.parts.get(a).push(s),s}block(e,t,i,r,s,o,a){this.blocks.push([r-e/2,s,o-i/2,r+e/2,s+t,o+i/2,...a.userData.tint])}box(e,t,i,r,s,o,a,c=.002,l={}){let u=Math.min(c,e/2-1e-5,t/2-1e-5,i/2-1e-5),h=new dt().makeRotationFromEuler(new Zn(...l.rot??[0,0,0])).setPosition(r,s+t/2,o);if(this.add(iR(e,t,i,u>4e-4?u:0,l.step),a,h,l),this.solid&&[e,t,i].sort((d,m)=>d-m)[1]>.04&&!l.ghost){let d=u>.02?u*.8:0;this.block(e-d,t-d,i-d,r,s+d/2,o,a)}}sheet(e,t,i,r,s,o){let a=Math.max(1,Math.round(e/i)),c=Math.max(1,Math.round(t/i)),l=this.add(new wi(e,t,a,c),r,s,o);this.grids.push({g:l,nx:a+1,ny:c+1,inv:s.clone().invert(),w:e,h:t})}rod(e,t,i,r,s=16){let o=new L(...e),a=new L(...t),c=a.clone().sub(o),l=c.length(),u=new dt().compose(o.clone().add(a).multiplyScalar(.5),new Ln().setFromUnitVectors(new L(0,1,0),c.normalize()),new L(1,1,1));this.add(new Ha(i,i,l,s,Math.max(1,Math.ceil(l/.2))),r,u)}tube(e,t,i,r=40){this.add(new nc(new Eo(e.map(s=>new L(...s)),!1,"catmullrom",.15),r,t,8),i)}lathe(e,t,i,r,s,o=[1,1,1],a=48){return this.add(new Qa(e.map(c=>new le(...c)),a),s,new dt().makeScale(...o).setPosition(t,i,r))}ball(e,t,i,r,s,o=[1,1,1]){this.add(new tc(e,14,10),s,new dt().makeScale(...o).setPosition(t,i,r))}build(){let e=[],t=new Map,i=[],r=[],s=new L,o=(...a)=>e.push(a)-1;for(let[a,c]of this.parts){let l=new Uint32Array(c.reduce((h,d)=>h+d.attributes.position.count,0)),u=0;for(let h of c){let d=h.attributes.position,m=h.attributes.normal,g=this.grids.find(x=>x.g===h);if(g){let x=e.length,{nx:_,ny:f,inv:b,w:C,h:w}=g,N=b.clone().invert();Ii.set(0,0,1).transformDirection(N);for(let I=0;I<f;I++)for(let p=0;p<_;p++)s.set((p/(_-1)-.5)*C,(.5-I/(f-1))*w,0),s.x*=1-.004/C,s.y*=1-.004/w,s.applyMatrix4(N),o(s.x,s.y,s.z,Ii.x,Ii.y,Ii.z,1+(p&3)+(I&3)*4);for(let I=0;I<d.count;I++)s.fromBufferAttribute(d,I).applyMatrix4(b),l[u++]=x+Math.round((s.x/C+.5)*(_-1))+Math.round((.5-s.y/w)*(f-1))*_;i.push([x,_,f])}else for(let x=0;x<d.count;x++){let _=[d.getX(x),d.getY(x),d.getZ(x)],f=[m.getX(x),m.getY(x),m.getZ(x)],b=`${_.map(C=>Math.round(C/.012))}|${f.map(C=>Math.round(C*1.4))}`;t.has(b)||t.set(b,o(..._,...f,0)),l[u++]=t.get(b)}}r.push({geo:c.length>1?Dx(c):c[0],mat:a,pick:l})}return{meshes:r,grids:i,points:new Float32Array(e.flat()),blocks:new Float32Array(this.blocks.flat())}}};var zx=n=>{let e=n;return()=>(e=(e*16807+11)%2147483647,e/2147483647)},IL=Math.PI*2,kx=["#e9e4d8","#27416d","#7c2329","#c39a35","#2f5a44","#4a3c63","#b9b4a8","#1f1f22","#a8512c","#d8d2c4","#3e6f8c","#6d2036"];function Sm(n,e,t,i,r,s,o){let a=zx(o),c=n.m.paint("#e8e1cf",.9),l=e;for(;l<e+t-.02;){let u=.012+a()*.026,h=Math.min(r-.015,.205+a()*.055),d=.15+a()*.03,m=a()*.008;if(l+u>e+t)break;let g=kx[Math.floor(a()*kx.length)],x=n.m.paint(g,.38+a()*.25),_=s-m-d/2,f=l+u/2;n.box(u-.001,h,.0035,f,i,s-m-.0018,x,.0015);for(let b of[-1,1])n.box(.0018,h,d,f+b*(u/2-.0014),i,_,x,0);if(n.box(u-.005,h-.006,d-.006,f,i+.003,_-.001,c,0),a()>.35){let b=n.m.paint(a()>.5?"#efe9da":"#c7a24a",.45);n.box(u-.004,.004+a()*.012,8e-4,f,i+h*(.12+a()*.1),s-m+2e-4,b,0),n.box(u-.007,h*(.18+a()*.2),8e-4,f,i+h*.5,s-m+2e-4,b,0)}l+=u+6e-4}}function Zh(n,e,t,i,r,s,o,a="#6d6d4c"){let c=n.m.paint(a,.55),l=.004;n.box(r,l,o,e,t,i,c),n.block(r-.04,s-.03,o-.04,e,t,i,c);let u=(h,d,m,g)=>{let x=(f,b,C,w,N=l)=>g?n.box(N,b,f,d,t+w,m+C,c,.0012):n.box(f,b,N,d+C,t+w,m,c,.0012);for(let[f,b]of[[0,.025],[s*.47,.022],[s-.032,.032]])x(h,b,0,f,l*1.6);let _=Math.max(4,Math.round(h/.026));for(let f=0;f<=_;f++)x(.009,s,-h/2+h*f/_+(f===0?.0045:f===_?-.0045:0),0);for(let f of[.14,.26,.6,.72])x(h,.008,0,s*f)};u(r,e,i+o/2-l,!1),u(r,e,i-o/2+l,!1),u(o,e-r/2+l,i,!0),u(o,e+r/2-l,i,!0)}function Tc(n,e,t,i,r,s,o,a){let c=n.m.card(a),l=n.m.plain("#b8935c",.28,{clearcoat:.5});n.box(r,s,o,e,t,i,c,.003),n.box(.045,6e-4,o*.99,e,t+s,i,l,0),n.box(.045,s*.22,6e-4,e,t+s*.78,i+o/2+2e-4,l,0),n.box(r*.36,s*.24,8e-4,e-r*.18,t+s*.36,i+o/2+4e-4,n.m.paint("#efece4",.8),0)}function kr(n,e,t,i,r,s,o,a,c="#f0efe9"){let l=n.m.paint(a,.42),u=n.m.paint(c,.4);n.box(r*.96,s*.86,o*.96,e,t,i,l,.012),n.box(r,s*.13,o,e,t+s*.86,i,u,.008);for(let h of[-1,1])n.box(.012,s*.2,o*.22,e+h*r*.49,t+s*.72,i,u,.003);n.box(r*.3,s*.2,.001,e,t+s*.4,i+o*.48+6e-4,n.m.paint("#f5f3ec",.75),0)}function Bx(n,e,t,i,r,s,o,a){let c=zx(a),l=t;for(let[u,h]of o){let d=.038+c()*.018,m=r*(.86+c()*.13),g=(c()-.5)*.012;n.box(m,d,s*.94,e+g,l,i,n.m.paint(u,.33,{clearcoat:.3}),.0015),n.box(m*.5,d*.42,8e-4,e+g-m*.12,l+d*.3,i+s*.47+4e-4,n.m.paint(h,.35),0),n.box(d*.6,d*.6,8e-4,e+g+m*.36,l+d*.2,i+s*.47+4e-4,n.m.paint("#f3efe4",.4),0),l+=d+4e-4}}function Vx(n,{w:e,d:t,h:i,added:r},s){let o=s?5:6,a=s?.022:.018,c=s?n.m.paint("#909685",.4,{metalness:.15}):n.m.espresso(),l=(i-a)/o;if(s){for(let w of[-1,1]){n.box(.0016,i,t,w*(e/2-.0016/2),0,0,c,0),n.box(.03,i,.0016,w*(e/2-.015),0,t/2-.0016/2,c,0),n.box(.03,i,.0016,w*(e/2-.015),0,-t/2+.0016/2,c,0),n.box(.0016,i,.014,w*(e/2-.03),0,t/2-.008,c,0);for(let N=.05;N<i-.03;N+=.025)n.box(8e-4,.011,.004,w*(e/2-.0312),N,t/2-.009,n.m.black(),0);for(let N of[-.32,.32])n.box(.0012,.006,.006,w*(e/2+3e-4),i*.94,N*t,n.m.black(),0)}n.box(e-.004,i,.0016,0,0,-t/2+.0016,c,0);for(let w=0;w<=o;w++){let N=w*l;n.box(e-.008,.0016,t-.006,0,N+a-.0016,0,c,0),n.box(e-.064,.02,.0016,0,N+a-.02,t/2-.004,c,6e-4)}}else{for(let b of[-1,1])n.box(a,i,t,b*(e/2-a/2),0,0,c,.0012,{turn:!0});n.box(e-2*a,i,.006,0,0,-t/2+.004,c,0);for(let b=0;b<=o;b++)n.box(e-2*a,a,t-.01,0,b*l,-.003,c,.001);n.box(e-2*a,.04,.012,0,0,t/2-.02,c,.001)}if(r)return;let u=e-2*(s?.034:a)-.01,h=-u/2,d=Math.min(t-.05,.36),m=t/2-.025,g=m-d/2,x=l-a,_=b=>b*l+a+3e-4,f=b=>Math.min(b,x-.02);if(s){Tc(n,h+u*.25,_(0),g,u*.46,f(.3),d,"#ffffff"),Tc(n,h+u*.74,_(0),g,u*.44,f(.27),d,"#f4e6d2");for(let b=0;b<3;b++)kr(n,h+u*(.17+b*.33),_(1),g,u*.31,f(.24),d,"#d9dcdc");kr(n,h+u*.25,_(2),g,u*.46,f(.22),d,"#2c4163","#33507c"),kr(n,h+u*.79,_(2),g,u*.36,f(.18),d,"#7c8288","#8d9399"),Tc(n,h+u*.22,_(3),g,u*.42,f(.25),d,"#ffffff"),Sm(n,h+u*.47,u*.52,_(3),x,m,77),Zh(n,h+u*.21,_(4),g,u*.4,f(.2),d),Zh(n,h+u*.63,_(4),g,u*.4,f(.2),d)}else Sm(n,h,u*.8,_(0),x,m,5),kr(n,h+u*.905,_(0),g,u*.17,f(.23),d*.8,"#2c4163","#33507c"),Sm(n,h,u*.6,_(1),x,m,19),kr(n,h+u*.81,_(1),g,u*.35,f(.17),d,"#dfe0dd"),Zh(n,h+u*.25,_(2),g,u*.485,f(.24),d),Zh(n,h+u*.75,_(2),g,u*.485,f(.24),d),kr(n,h+u*.23,_(3),g,u*.44,f(.25),d,"#eeeeea"),Tc(n,h+u*.77,_(3),g,u*.4,f(.19),d,"#ffffff"),Bx(n,h+u*.24,_(4),g,u*.44,d,[["#2a55a0","#f1d24a"],["#b12b2b","#f4efe2"],["#e0ad2f","#7a2222"],["#2f7a55","#f2e9cf"]],3),Bx(n,h+u*.76,_(4),g,u*.42,d,[["#4b3a66","#e9c14f"],["#cf6a28","#fff3dc"],["#2b6b85","#f3e6c4"]],8),kr(n,h+u*.18,_(5),g,u*.33,f(.17),d,"#7c8288","#8d9399"),kr(n,h+u*.52,_(5),g,u*.33,f(.17),d,"#7c8288","#8d9399")}var rR=(n,e,t,i,r,s,o=!0)=>{for(let a of[-1,1])for(let c of[-1,1])n.box(r,i-.012,r,a*(e/2-r),.012,c*(t/2-r),s,.004),o&&n.box(r+.006,.012,r+.006,a*(e/2-r),0,c*(t/2-r),n.m.paint("#d8d6cf",.6),.003)},sR={fridge(n,{w:e,d:t,h:i}){let r=n.m.paint("#5e5e5c",.36,{metalness:.35}),s=n.m.steel(),o=n.m.rubber(),a=i*.625,c=.052,l=t/2-c/2-.004;for(let u of[-1,1])for(let h of[-1,1])n.rod([u*(e/2-.05),0,h*(t/2-.09)],[u*(e/2-.05),.02,h*(t/2-.09)],.016,n.m.black());n.box(e,i-.02,t-c-.012,0,.018,-c/2-.004,r,.006),n.box(e-.02,i-.05,.012,0,.035,t/2-c-.009,o,.002),n.box(e,a-.06,c,0,.045,l,s,.007,{turn:!1}),n.box(e,i-a-.004,c,0,a+.004,l,s,.007),n.box(e*.985,.011,c*.8,0,a-.0125,l-.006,n.m.black(),.002),n.box(e*.8,.007,.008,0,a-.0215,t/2-.002,n.m.satin(),.002);for(let u of[i-.012,a-.006])n.box(.05,.014,.05,e/2-.04,u,t/2-.06,n.m.black(),.003);n.box(.034,.006,8e-4,e/2-.05,i-.075,t/2-.0036,n.m.chrome(),0)},microwave(n,{w:e,d:t,h:i}){let r=n.m.paint("#6f0a22",.24,{clearcoat:1,clearcoatRoughness:.08}),s=n.m.paint("#640b1f",.35,{clearcoat:.6}),o=t/2-.022;n.box(e,i-.014,t-.03,0,.012,-.015,s,.01),n.box(e,i-.012,.034,0,.012,o,r,.013);for(let d of[-1,1])for(let m of[-1,1])n.rod([d*e*.4,0,m*t*.36],[d*e*.4,.014,m*t*.36],.014,n.m.black());let a=-e*.12,c=i*.52,l=n.m.plain("#08080a",.06,{clearcoat:1,clearcoatRoughness:.03}),u=n.lathe([[1,0],[.985,.003],[.9,.0055],[0,.0065]],0,0,0,l);u.rotateX(Math.PI/2),u.scale(e*.3,i*.36,1),u.translate(a,c,t/2-.0052),n.box(.02,i*.62,.012,e*.235,i*.21,t/2+.018,n.m.chrome(),.006);for(let d of[i*.23,i*.78])n.box(.016,.016,.026,e*.235,d,t/2+.006,n.m.chrome(),.004);n.box(e*.13,i*.13,.002,e*.39,i*.72,t/2-.0048,l,.001);for(let d=0;d<4;d++)for(let m=0;m<3;m++)n.ball(.0055,e*(.35+m*.04),i*(.62-d*.075),t/2-.005,n.m.paint("#b9a3a8",.4),[1,1,.35]);let h=n.lathe([[.02,0],[.019,.009],[.016,.012],[0,.012]],0,0,0,n.m.satin());h.rotateX(Math.PI/2),h.translate(e*.39,i*.25,t/2-.006)},cooler(n,{w:e,d:t,h:i}){let r=n.m.paint("#365c86",.46),s=n.m.paint("#ecece8",.4),o=n.m.black(),a=i*.16;n.box(e*.95,i-a-.02,t*.93,0,.02,0,r,.03),n.box(e*.975,.03,t*.955,0,i-a-.032,0,r,.012),n.box(e*.985,a,t*.985,0,i-a,0,s,.018),n.box(e*.82,.008,t*.72,0,i-.006,0,s,.004);for(let c=0;c<3;c++)n.box(e*.34,.008,.006,e*.22,i*(.3+c*.05),t*.465,r,.003);n.box(.1,.045,.012,0,i-a-.03,t*.485,s,.005);for(let c of[-1,1]){let l=c*e*.482,u=i*.62;n.tube([[l,u+.05,-t*.26],[l+c*.014,u-.05,-t*.27],[l+c*.018,u-.16,-t*.24],[l+c*.02,u-.205,-t*.12],[l+c*.02,u-.205,t*.12],[l+c*.018,u-.16,t*.24],[l+c*.014,u-.05,t*.27],[l,u+.05,t*.26]],.0095,s);for(let h of[-1,1])n.box(.022,.05,.04,l,u+.03,h*t*.26,s,.006)}for(let c of[-1,1])n.rod([e*.42,.062,c*(t*.44)],[e*.42,.062,c*(t*.49)],.062,o,32),n.rod([e*.42,.062,c*(t*.488)],[e*.42,.062,c*(t*.496)],.03,s,24)},steelShelf:(n,e)=>Vx(n,e,!0),bookshelf:(n,e)=>Vx(n,e,!1),lowTable(n,{w:e,d:t,h:i}){let r=n.m.walnut(),s=n.m.paint("#e9e7e0",.36),o=.028;n.box(e,o,t,0,i-o,0,r,.0025),n.box(e-.08,.018,.03,0,i-o-.018,t/2-.075,n.m.paint("#cfccc4",.5),.002),n.box(e-.08,.018,.03,0,i-o-.018,-t/2+.075,n.m.paint("#cfccc4",.5),.002);for(let a of[-1,1]){n.box(.03,.02,t-.17,a*(e/2-.14),i-o-.03,0,s,.004);for(let c of[-1,1]){let l=a*(e/2-.115),u=c*(t/2-.09);n.box(.044,i-o-.022,.03,l,.012,u,s,.007,{rot:[0,0,a*.05]}),n.box(.052,.014,.038,l+a*.007,0,u,n.m.paint("#dcdad2",.6),.004)}}},foldedTable(n,{w:e,d:t,h:i}){n.box(e,i,t*.42,0,0,-t*.27,n.m.walnut(),.002,{turn:!0}),n.box(e*.94,i*.96,t*.12,0,i*.02,0,n.m.black(),.002);for(let r of[.1,.86])n.rod([-e*.42,i*r,t*.25],[e*.42,i*r,t*.25],.012,n.m.chrome())},mattress(n,{w:e,d:t,h:i,fold:r}){let s=n.m.quilt(),o=n.m.cloth("#4a4e5a"),a=(c,l,u=0,h=e)=>{n.box(h-.006,l-.004,t-.006,u,c+.002,0,s,Math.min(.032,l*.3),{shift:[c*2,u*2]});for(let d of[c+l*.13,c+l*.87]){let m=h/2-.004,g=t/2-.004,x=.03,_=[];for(let[f,b,C]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let w=0;w<=5;w++){let N=(C+w/5)*Math.PI/2;_.push([u+f*(m-x)+Math.cos(N)*x,d,b*(g-x)+Math.sin(N)*x])}_.push(_[0]),n.tube(_,.0036,o,120)}};if(r==="closed")for(let c=0;c<3;c++)a(i*c/3+.002,i/3-.004);else if(r)for(let c of[-1,0,1])a(0,i,c*e/3,e/3);else a(0,i)},bin(n,{w:e,d:t,h:i}){let r=n.m.paint("#ddd8c6",.44),s=.004,o=i*.48;n.box(e-.02,s,t-.02,0,.012,0,r);for(let a of[-1,1])n.box(s,i-.012,t-.01,a*(e/2-.008),.01,0,r,.0015),n.box(.016,.012,t,a*(e/2-.008),i-.012,0,r,.004),n.box(.007,i*.6,.012,a*(e/2-.004),.03,t*.2,r,.003),n.box(.007,i*.6,.012,a*(e/2-.004),.03,-t*.2,r,.003);n.box(e-.016,i-.012,s,0,.01,-t/2+.008,r,.0015),n.box(e,.012,.016,0,i-.012,-t/2+.008,r,.004),n.box(e-.016,o,s,0,.01,t/2-.008,r,.0015),n.box(e-.012,.012,.014,0,o,t/2-.008,r,.004);for(let a of[-1,1])for(let c of[-1,1])n.rod([a*e*.42,.012,c*t*.4-.008],[a*e*.42,.012,c*t*.4+.008],.012,n.m.black())},desk(n,{w:e,d:t,h:i}){n.box(e,.025,t,0,i-.025,0,n.m.oak(),.002);let r=n.m.paint("#2c2e31",.45,{metalness:.3});rR(n,e-.02,t-.04,i-.025,.03,r);for(let s of[-1,1])n.box(.025,.03,t-.1,s*(e/2-.04),i-.058,0,r,.002);n.box(e-.1,.03,.02,0,i-.058,-t/2+.05,r,.002)},chair(n,{w:e,d:t,h:i}){let r=Math.min(.45,i*.55),s=n.m.paint("#2b2d30",.4,{metalness:.4}),o=n.m.cloth("#6f7887");for(let a of[-1,1])n.rod([a*(e/2-.02),0,t/2-.03],[a*(e/2-.03),r-.03,t/2-.05],.011,s),n.tube([[a*(e/2-.02),0,-t/2+.02],[a*(e/2-.03),r,-t/2+.06],[a*(e/2-.035),i-.03,-t/2+.02]],.011,s);n.box(e-.03,.05,t-.05,0,r-.04,.01,o,.02),n.box(e-.07,(i-r)*.62,.035,0,r+(i-r)*.36,-t/2+.035,o,.015,{rot:[-.08,0,0]})},sofa(n,{w:e,d:t,h:i}){let r=n.m.cloth("#8a8178"),s=Math.min(.42,i*.55),o=.14,a=Math.max(1,Math.round((e-2*o)/.65)),c=(e-2*o)/a;n.box(e-.02,s*.55,t-.04,0,.05,0,r,.02),n.box(e-2*o,i-.12,.16,0,.1,-t/2+.09,r,.04);for(let l of[-1,1]){n.box(o,s+(i-s)*.42,t,l*(e/2-o/2),.05,0,r,.045);for(let u of[-1,1])n.box(.04,.05,.04,l*(e/2-.06),0,u*(t/2-.06),n.m.espresso(),.004)}for(let l=0;l<a;l++){let u=-e/2+o+c*(l+.5);n.box(c-.008,s*.42,t-.2,u,s*.62,.08,r,.045),n.box(c-.02,(i-s)*.86,.15,u,s+.02,-t/2+.24,r,.06,{rot:[-.14,0,0]})}},drawers(n,{w:e,d:t,h:i}){let r=n.m.paint("#ebe7dc",.4);n.box(e,i,t-.02,0,0,-.01,r,.004);for(let s=0;s<4;s++){let o=.03+s*(i-.045)/4;n.box(e-.02,(i-.045)/4-.006,.02,0,o,t/2-.01,r,.004),n.box(e*.28,.01,.018,0,o+(i-.045)/8,t/2+.009,n.m.satin(),.004)}},hanger(n,{w:e,d:t,h:i}){let r=n.m.paint("#26282b",.38,{metalness:.5});for(let s of[-1,1]){let o=s*(e/2-.015);n.rod([o,.02,0],[o,i,0],.012,r),n.rod([o,.02,-t/2],[o,.02,t/2],.012,r)}n.rod([-e/2,i-.02,0],[e/2,i-.02,0],.013,r),n.rod([-e/2+.015,.14,0],[e/2-.015,.14,0],.009,r)},box:(n,{w:e,d:t,h:i})=>Tc(n,0,0,0,e,i,t,"#ffffff")};function Hx(n,e){let t=new Fo(e);return sR[n.type](t,{...n,w:n.w/100,d:n.d/100,h:n.h/100}),t.build()}var ht=n=>n/100,Re=ht(Ie.w),Et=ht(Ie.d),_t=ht(Ie.h),Ot={xs:[1.35,3.45,5.65],w:1.194,d:.294,y:_t+.009,z:Et/2},Gx=[[2.35,.62],[4.55,2.42]],oR=[...Ot.xs.map(n=>[n,Ot.z,Ot.w/2,Ot.d/2]),...Gx.map(([n,e])=>[n,e,.2,.2])],Wx={x:-.061,y0:ht(Tn.y0),y1:ht(Tn.y0+Tn.h),z0:ht(Tn.z0),z1:ht(Tn.z1)},qx={x:Re-.0165,y0:1.095,y1:1.885,z0:ht(An.z0+An.z1)/2-.195,z1:ht(An.z0+An.z1)/2+.195};function Xx(n){let e={},t=(Y,P)=>e[Y]=new Fo(n,P),i=t("inner"),r=t("north"),s=t("south"),o=t("east"),a=t("west"),c=t("roof",!1),l=t("pillars"),u=t("northDecor",!1),h=t("southDecor",!1),d=t("eastDecor",!1),m=n.wall(),g=n.paint("#584d4c",.42),x=n.plain("#000000",1,{emissive:"#7d8487"}),_=n.pillarTop(),f=i,b=(Y,P,M,F,$,j=m,ie=.04,ue)=>Y.sheet(P,M,ie,j,new dt().makeRotationFromEuler(new Zn(...$)).setPosition(...F),ue),C=[0,0,0],w=[0,Math.PI,0],N=[0,-Math.PI/2,0],I=[0,Math.PI/2,0],p=[-Math.PI/2,0,0],y=ht(Yt.x0),S=ht(Yt.x1),E=ht(Yt.h),T=(Y,P,M,F,$)=>b(f,P-Y,Et,[(Y+P)/2,M,Et/2],p,F,.025,{shift:$,world:!0});T(y,S,E,n.carpet(),[1-S%1,0]),T(S-.02,Re,0,n.vinyl(),[.13,0]);let R=n.molding();for(let Y=0;Y<Et-.01;Y+=1.2){let P=Math.min(1.2,Et-Y)-6e-4;f.box(.029,E+.0035,P,S-.0085,0,Y+P/2,R,.0045,{turn:!0})}b(r,Re,_t,[Re/2,_t/2,0],C),b(s,Re,_t,[Re/2,_t/2,Et],w),b(o,Et,_t,[Re,_t/2,Et/2],N);let v=ht(Tn.z0),k=ht(Tn.z1),B=ht(Tn.y0),W=B+ht(Tn.h),z=(Y,P,M,F)=>b(a,P-Y,F-M,[0,(M+F)/2,(Y+P)/2],I);z(0,v,0,_t),z(k,Et,0,_t),z(v,k,W,_t),z(v,k,0,B);let ee=n.plain("#c9cdc8",.8);for(let Y of[0,Et]){f=Y?s:r;let P=Y?Et-3e-4:3e-4;for(let M=.92;M<Re;M+=.92)f.box(.0016,_t,5e-4,M,0,P,ee,0);f.box(Re,.0014,5e-4,Re/2,1.99,P,ee,0)}f=o,f.box(5e-4,.0014,Et,Re-3e-4,1.99,Et/2,ee,0);let q=(Y,P,M,F)=>f.box(Y,.09,P,M,0,F,g,.003);f=r,q(Re,.007,Re/2,.0035),f=s,q(Re,.007,Re/2,Et-.0035),f=o,q(.007,ht(_n.z0)-.05,Re-.0035,(ht(_n.z0)-.05)/2),q(.007,Et-ht(_n.z1)-.05,Re-.0035,(Et+ht(_n.z1)+.05)/2),f=l;for(let Y of Lr){let P=ht(Y.x1-Y.x0),M=ht(Y.z1-Y.z0),F=ht(Y.x0+Y.x1)/2,$=ht(Y.z0+Y.z1)/2;f.box(P,_t,M,F,0,$,n.pillar(),.004),q(P+.014,M+.014,F,$)}let Q=ht(wn.x1),he=ht(wn.z1),Te=ht(wn.h);f=i,f.box(Q,Te-.022,he,Q/2,0,he/2,m,.003),f.box(Q+.014,.022,he,(Q+.014)/2,Te-.022,he/2,n.paint("#e3e1d9",.32),.006,{step:.03}),q(.007,he,Q+.0035,he/2);let Qe=n.paint("#c4c8ca",.36,{metalness:.25}),Z=n.rubber();f=a;let de=(v+k)/2,Ae=B+.66,Ue=.09;for(let Y of[v,k])f.box(Ue,W-B,.004,-Ue/2,B,Y,m,0);f.box(Ue,.004,k-v,-Ue/2,W-.002,de,m,0),f.box(Ue,.004,k-v,-Ue/2,B-.002,de,n.paint("#e3e1d9",.32),0);let pe=(Y,P,M,F,$=-.045,j=.05)=>f.box(j,Y,P,$,M,F,Qe,.002);for(let Y of[v+.028,k-.028])pe(W-B,.056,B,Y);pe(W-B,.07,B,de,-.042,.058),pe(.05,k-v,B,de),pe(.05,k-v,W-.05,de),pe(.06,k-v,Ae,de,-.042,.058);for(let[Y,P]of[[v+.056,de-.035],[de+.035,k-.056]]){let M=P-Y,F=B+.05,$=Ae-F,j=(Y+P)/2;for(let ie of[Y+.021,P-.021])f.box(.03,$,.042,-.03,F,ie,Qe,.003);for(let ie of[F,F+$-.042])f.box(.03,.042,M,-.03,ie,j,Qe,.003);for(let ie of[Y+.044,P-.044])f.box(.006,$-.08,.004,-.044,F+.04,ie,Z,0);f.box(.018,.02,.09,-.008,F+.012,j,n.satin(),.005)}f.box(.075,.08,k-v+.06,.02,W-.075,de,n.paint("#d9d8d1",.42),.012),f.rod([.03,W-.1,v+.03],[.03,W-.1,k-.03],.017,n.cloth("#d8d5cb")),f=c,b(c,Re,Et,[Re/2,_t,Et/2],[Math.PI/2,0,0],n.ceiling(oR),.08);let qe=n.paint("#c9cccd",.4),{z:wt}=Ot,me=n.plain("#ffffff",.6,{emissive:"#e9f1ff",emissiveIntensity:.3});for(let Y of Ot.xs)for(let P of[-1,1])f.box(Ot.w+.03,.005,.016,Y,_t-.005,wt+P*(Ot.d/2+.007),qe,.0015),f.box(.016,.005,Ot.d,Y+P*(Ot.w/2+.007),_t-.005,wt,qe,.0015),f.box(Ot.w,.013,.002,Y,_t-.003,wt+P*Ot.d/2,me,0),f.box(.002,.013,Ot.d,Y+P*Ot.w/2,_t-.003,wt,me,0);let Ce=(Y,P,M,F,$,j,ie,ue)=>{let K=[],J=(ge,D,G)=>[Y+ge/2*[-1,1,1,-1][G],D,P+ge/2*[-1,-1,1,1][G]];for(let ge=0;ge<4;ge++){let D=(ge+1)%4;K.push(...J(M,F,ge),...J(M,F,D),...J($,j,D),...J(M,F,ge),...J($,j,D),...J($,j,ge))}if(ue)for(let ge=K.length/9-1;ge>=0;ge--){let D=K.slice(ge*9,ge*9+9);K.push(...D.slice(0,3),...D.slice(6,9),...D.slice(3,6))}let ae=new Lt;ae.setAttribute("position",new ut(K,3)),ae.computeVertexNormals(),f.add(ae,ie)},be=n.paint("#dcd7cb",.5);for(let[Y,P]of Gx){Ce(Y,P,.47,_t-.001,.46,_t-.006,be),Ce(Y,P,.46,_t-.006,.395,_t-.004,be);for(let M=0;M<3;M++){let F=.395-M*.105;Ce(Y,P,F,_t-.004+M*.003,F-.075,_t+.036,be,!0)}f.box(.095,.003,.095,Y,_t+.003,P,be,.001),f.box(.4,.001,.4,Y,_t+.037,P,n.black(),0)}let Me=n.paint("#ebebe8",.4),it=n.paint("#6f7274",.6);f.box(.46,.026,1.2,.38,_t-.026,1.2,Me,.012),f.box(.094,.001,1.014,.505,_t-.0268,1.2,it,0),f.box(.086,.004,1.006,.505,_t-.0295,1.2,Me,.0015);for(let Y of[.43,.265])f.box(.0025,.001,1.15,Y,_t-.0266,1.2,it,0);f.rod([6.3,_t-.035,2.62],[6.3,_t,2.62],.045,qe,28),f=o;let fe=ht(_n.z0),ot=ht(_n.z1),ke=ht(_n.h),Ht=(fe+ot)/2,Tt=ot-fe,Gt=n.orange(),He=n.paint("#cda551",.42,{clearcoat:.25,clearcoatRoughness:.45});for(let Y of[fe-.022,ot+.022])f.box(.05,ke+.045,.044,Re-.02,0,Y,Gt,.002,{turn:!0});f.box(.05,.044,Tt+.088,Re-.02,ke,Ht,Gt,.002),f.box(.03,ke-.01,Tt-.006,Re-.016,.007,Ht,He,.0015);let Ke=Re-.031,O=n.satin(),mt=n.black();for(let Y of[.25,1.05,1.86])f.rod([Ke-.002,Y,ot+.001],[Ke-.002,Y+.1,ot+.001],.007,O);f.box(.034,.07,.17,Ke-.017,1.17,fe+.085,n.paint("#17181a",.28,{clearcoat:.6}),.008),f.box(.002,.045,.07,Ke-.0345,1.183,fe+.11,n.plain("#050506",.08),0),f.rod([Ke,1.07,fe+.075],[Ke-.014,1.07,fe+.075],.017,O,24),f.rod([Ke,.965,fe+.075],[Ke-.009,.965,fe+.075],.026,O,28),f.rod([Ke,.965,fe+.075],[Ke-.05,.965,fe+.075],.009,O),f.tube([[Ke-.05,.965,fe+.07],[Ke-.052,.965,fe+.12],[Ke-.046,.962,fe+.19]],.009,O),f.box(.045,.055,.21,Ke-.0225,ke-.09,ot-.2,O,.01),f.box(.012,.008,.24,Ke-.05,ke-.03,ot-.28,O,.002,{rot:[0,.35,0]}),f.box(.012,.008,.2,Ke-.05,ke-.022,ot-.42,O,.002,{rot:[0,-.5,0]}),f.box(.045,.05,.24,Ke-.0225,ke-.055,fe+.14,O,.003),f.box(.13,.22,.3,Re-.065,2.3,fe+.1,n.paint("#7d8083",.5),.008),f.box(.012,.14,.02,Re-.006,2.16,fe+.12,qe,.002);for(let[Y,P,M,F]of[[1.55,.07,.1,"#ecece8"],[1.635,.062,.11,"#8f959b"],[1.725,.1,.095,"#ecece8"],[1.805,.045,.095,"#ecece8"]])f.box(.02,M,P,Re-.01,1.32,Y,n.paint(F,.38),.004);f.box(.001,.035,.066,Re-.0206,1.365,1.725,n.plain("#8d978c",.15),0),f.box(.001,.026,.045,Re-.0206,1.38,1.55,n.plain("#8d978c",.15),0),f.rod([Re-.018,1.375,1.635],[Re-.026,1.375,1.635],.02,mt,24),f=i;let Se=ht(An.z0+An.z1)/2,Oe=ht(An.h),oe=n.plain("#f3f3ef",.08,{clearcoat:1,clearcoatRoughness:.04}),Rt=[[0,-.175],[.3,-.172],[.62,-.145],[.86,-.085],[.97,-.03],[1,-.008],[.99,0],[.955,.001],[.93,-.006],[.86,-.05],[.72,-.095],[.45,-.125],[.14,-.134],[0,-.135]];f.lathe(Rt,Re-.235,Oe,Se,oe,[.205,1,.268],72),f.block(.3,.12,.42,Re-.235,Oe-.15,Se,oe),f.box(.115,.13,.46,Re-.058,Oe-.13,Se,oe,.025),f.rod([Re-.235,Oe-.1345,Se],[Re-.235,Oe-.1305,Se],.022,n.chrome(),28),f.rod([Re-.075,Oe-.002,Se],[Re-.075,Oe+.045,Se],.021,n.chrome(),28),f.tube([[Re-.075,Oe+.04,Se],[Re-.1,Oe+.075,Se],[Re-.15,Oe+.082,Se],[Re-.185,Oe+.062,Se]],.0115,n.chrome()),f.tube([[Re-.075,Oe+.045,Se],[Re-.07,Oe+.07,Se],[Re-.105,Oe+.115,Se]],.007,n.chrome()),f.rod([Re-.235,Oe-.17,Se],[Re-.235,Oe-.33,Se],.016,n.chrome(),24),f.tube([[Re-.235,Oe-.3,Se],[Re-.232,Oe-.38,Se],[Re-.18,Oe-.41,Se],[Re-.135,Oe-.38,Se],[Re-.13,Oe-.33,Se],[Re-.1,Oe-.31,Se],[Re,Oe-.31,Se]],.016,n.chrome(),60);for(let Y of[-.09,.09])f.rod([Re,.42,Se+Y],[Re-.04,.42,Se+Y],.011,n.chrome()),f.tube([[Re-.04,.42,Se+Y],[Re-.07,.5,Se+Y*.9],[Re-.075,Oe-.12,Se+Y*.4]],.006,n.satin());let Be=(Y,P,M,F)=>{f=M?s:r,f.box(.074,.118,.009,Y,P,M+F*.0045,n.white(),.003);for(let $ of[.03,.082]){f.rod([Y,P+$,M+F*.009],[Y,P+$,M+F*.0094],.0185,n.paint("#d5d3cc",.5),24);for(let j of[-.0085,.0085])f.rod([Y+j,P+$,M+F*.0094],[Y+j,P+$,M+F*.0098],.0026,mt)}};Be(1.78,.24,0,1),Be(5.05,.24,0,1),Be(.86,.32,Et,-1),Be(4.35,.3,Et,-1);{f=u;let Y=(D,G,te,re,ce,se,Ve,ne,$e,Pe)=>{let _e=(et,Ft,zn,Sa,qs)=>Pe?f.box(Ve,Ft,et,D+$e*Ve/2,Sa,te+zn,ne,se*.1,{turn:qs}):f.box(et,Ft,Ve,D+zn,Sa,te+$e*Ve/2,ne,se*.1,{turn:qs});_e(re,se,0,G),_e(re,se,0,G+ce-se),_e(se,ce-2*se+.001,-re/2+se/2,G+se-5e-4,!0),_e(se,ce-2*se+.001,re/2-se/2,G+se-5e-4,!0)},P=n.oak();f.block(.62,.9,.022,1.25,1.18,.011,P);for(let D of[2.9,4.25])f.block(1.15,.85,.02,D,1.35,.01,P);h.block(.94,.74,.018,2.5,1.1,Et-.009,P),h.block(.8,.01,.065,2.5,1.085,Et-.0325,P),d.block(.026,.88,.48,Re-.013,1.05,Se,P);let M=n.paint("#3d1826",.3,{clearcoat:.5}),F=n.plain("#f1f1ec",.22,{clearcoat:1,clearcoatRoughness:.12});Y(1.25,1.18,0,.62,.9,.042,.022,M,1),f.box(.55,.83,.006,1.25,1.215,.005,F,0);for(let[D,G,te,re,ce]of[[1.085,1.95,.16,.07,"#d9b93b"],[1.25,1.95,.15,.07,"#d9743a"],[1.415,1.95,.16,.07,"#a8203a"],[1.12,1.235,.23,.06,"#8c1d2e"],[1.38,1.235,.23,.06,"#232326"]])f.box(te,re,6e-4,D,G,.0083,n.plain(ce,.25,{clearcoat:1,clearcoatRoughness:.12}),0);for(let[D,G]of[[2.9,1],[4.25,2]]){Y(D,1.35,0,1.15,.85,.034,.02,n.oak(),1),f.box(1.09,.79,.008,D,1.38,.004,n.cork(),0,{shift:[G*.37,0]});let te=["#c02c2c","#e2bf3a","#2f62b5","#e8e8e4","#3c8a4e"];(G===1?[[-.36,1.76,-.07],[-.14,1.81,.03],[.1,1.77,-.03],[.35,1.82,.04],[-.33,1.49,.05],[-.08,1.53,-.04],[.18,1.48,.06]]:[[-.32,1.8,.04],[.12,1.74,-.06],[.34,1.51,.05]]).forEach(([ce,se,Ve],ne)=>{let $e=D+ce,Pe={rot:[0,0,Ve]};f.box(.165,.205,.001,$e,se,.009,n.paint("#f4f2ea",.85),0,Pe),f.box(.145,.145,.001,$e,se+.04,.0102,n.postcards(),0,{...Pe,shift:[((ne+G)%4+.5)/4,.5]}),f.ball(.006,$e,se+.196,.014,n.paint(te[ne%te.length],.25))});for(let[ce,se,Ve]of[[.41,1.43,"#f3e08a"],[-.43,1.66,"#b8cce7"],[.02,1.67,"#ecc7cb"]])f.box(.09,.09,.001,D+ce,se,.012,n.paint(Ve,.85),0,{rot:[0,0,ce*.3]})}f=h;let $=Et,j=n.satin();Y(2.5,1.1,$,.94,.74,.022,.018,j,-1),f.box(.9,.7,.008,2.5,1.12,$-.005,n.plain("#eceae2",.12,{clearcoat:1,clearcoatRoughness:.06}),0);for(let D of[-1,1])for(let G of[1.095,1.805])f.box(.045,.045,.022,2.5+D*.4525,G,$-.011,n.paint("#4c4d47",.5),.005);f.box(.8,.008,.06,2.5,1.086,$-.035,j,.002);for(let[D,G]of[[2.3,"#1b1b1d"],[2.46,"#1b1b1d"],[2.62,"#1f3f9a"],[2.77,"#1b1b1d"]])f.rod([D-.06,1.102,$-.036],[D+.045,1.102,$-.036],.0078,n.paint("#e9e9e6",.35)),f.rod([D+.045,1.102,$-.036],[D+.07,1.102,$-.036],.0085,n.paint(G,.35));let ie=n.honey(),ue=$-.018;for(let D=0;D<4;D++){let G=3.45+D*.2,te=G+.2;f.box(.262,.022,.011,(G+te)/2,1.689,ue,ie,.003,{rot:[0,0,.7]}),f.box(.262,.022,.011,(G+te)/2,1.689,ue+.011,ie,.003,{rot:[0,0,-.7]})}for(let D=0;D<=4;D++)for(let G of D===0||D===4?[1.615,1.785]:[1.615,1.785]){let te=3.45+D*.2;f.rod([te,G,$-.004],[te,G+.012,$-.085],.0085,ie),f.ball(.0145,te,G+.013,$-.088,ie)}f=d;let K=Se,J=1.05,ae=.48,ge=.88;Y(Re,J,K,ae,ge,.05,.026,n.honey(),-1,!0),Y(Re-.018,J+.036,K,ae-.072,ge-.072,.012,.012,n.paint("#a98247",.4,{metalness:.3}),-1,!0)}for(let[Y,P,M,F,$]of[[r,Re+.2,.1,Re/2,-.052],[s,Re+.2,.1,Re/2,Et+.052],[o,.1,Et,Re+.052,Et/2],[a,.1,Et,-.152,Et/2]])Y.box(P,.004,M,F,_t-.004,$,x,0,{ghost:!0});for(let Y of Lr)l.box(ht(Y.x1-Y.x0),.002,ht(Y.z1-Y.z0),ht(Y.x0+Y.x1)/2,_t-.001,ht(Y.z0+Y.z1)/2,_,0,{ghost:!0});return Object.fromEntries(Object.entries(e).map(([Y,P])=>[Y,P.build()]))}function jx(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var $x=n=>n*n*(3-2*n);function ii(n,e,t){let i=jx(t),r=new Float32Array(n*e);for(let s=0;s<r.length;s++)r[s]=i();return(s,o)=>{let a=s*n,c=o*e,l=Math.floor(a),u=Math.floor(c),h=$x(a-l),d=$x(c-u),m=(l%n+n)%n,g=m+1===n?0:m+1,x=(u%e+e)%e*n,_=x+n===r.length?0:x+n,f=r[x+m]*(1-h)+r[x+g]*h,b=r[_+m]*(1-h)+r[_+g]*h;return f*(1-d)+b*d}}function Jt(n,e,t,i){let r=Array.from({length:t},(s,o)=>ii(n<<o,e<<o,i+o*101));return(s,o)=>{let a=0,c=.5,l=0;for(let u of r)a+=u(s,o)*c,l+=c,c*=.5;return a/l}}var di=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Em=(n,e,t)=>n+(e-n)*t,Yx=new Map,Ic=n=>{let e=Yx.get(n);return e||Yx.set(n,e=[1,3,5].map(t=>parseInt(n.slice(t,t+2),16))),e},_s=(n,e,t)=>{let i=Ic(n),r=Ic(e);return[Em(i[0],r[0],t),Em(i[1],r[1],t),Em(i[2],r[2],t)]},aR=Float32Array.from({length:256},(n,e)=>(e/255)**2.2);function fi(n,e,t,i,r){let s=new Uint8Array(n*e*4),o=[0,0,0],a=new Float32Array(n*e),c=new Uint8Array(n*e*4);for(let h=0,d=0;h<e;h++)for(let m=0;m<n;m++,d++){let g=r((m+.5)/n,(h+.5)/e,m,h);for(let x=0;x<3;x++)s[d*4+x]=di(g.c[x],0,255),o[x]+=aR[s[d*4+x]];s[d*4+3]=di(g.r)*255,a[d]=g.h??0}let l=i*n/t[0]/2,u=i*e/t[1]/2;for(let h=0,d=0;h<e;h++)for(let m=0;m<n;m++,d++){let g=a[h*n+(m+n-1)%n],x=a[h*n+(m+1)%n],_=a[(h+e-1)%e*n+m],f=a[(h+1)%e*n+m],b=(g-x)*l,C=(_-f)*u,w=1/Math.sqrt(b*b+C*C+1);c[d*4]=(b*w*.5+.5)*255,c[d*4+1]=(C*w*.5+.5)*255,c[d*4+2]=(w*.5+.5)*255,c[d*4+3]=255}return{color:s,normal:c,px:n,py:e,size:t,tint:o.map(h=>h/(n*e))}}function cR(n){let t=Jt(6,6,3,11),i=ii(256,256,12),r=ii(512,512,13),s=[0,.05,-.04,.03],o=200;return fi(1024,1024,[1,1],.0028,(a,c)=>{let l=a*2,u=c*2,h=(l|0)+(u|0)*2,d=Math.min(l%1,1-l%1),m=Math.min(u%1,1-u%1),g=Math.min(d,m)*500,x=Math.floor(c*o),_=(i(a,c)-.5)*.25,f=Math.abs(Math.sin(Math.PI*(c*o+_))),b=.5+.5*Math.sin(Math.PI*2*(a*170+x%2*.5+i(c,a)*.6)),C=r(a,c),w=Math.pow(f,.7)*(.68+.2*b)+C*.12,N=di(1-g/.9);return{c:[di(.24+w*.5+(C-.5)*.5+(t(a,c)-.5)*.22+s[h])*255,(1-N*.55)*255,0],h:w*(1-N*.8),r:.96}})}function lR(n){let e=1024*n,t=Jt(3,3,5,21),i=ii(512,512,22),r=Jt(4,4,4,23);return fi(e,e,[.9,.9],6e-4,(s,o)=>{let a=s*2%1,c=o*2%1,l=(s*2|0)+(o*2|0)*2,u=Math.min(a,1-a,c,1-c)*450,h=di(1.4-u),d=di(.5+(t(s,o)-.5)*1.1+(i(s,o)-.5)*.28+[0,.05,-.05,.02][l]);return{c:_s("#b89d6f","#dcc89c",d).map(g=>g*(1-h*.6)),h:1-h+i(s,o)*.06,r:.34+r(s,o)*.22+h*.3}})}function uR(n){let e=1024*n,t=Jt(90,90,2,31),i=Jt(3,3,3,32),r=Jt(18,36,3,33);return fi(e,e,[1.6,1.6],7e-4,(s,o)=>{let a=i(s,o),c=t(s,o),l=Math.max(0,r(s,o)-.68)*Math.max(0,a-.42),u=.97+(a-.5)*.075+(c-.5)*.03-l*1.05;return{c:[236*u,235*u,230*u],h:c,r:.68+(a-.5)*.16}})}function hR(n){let e=1024*n,t=jx(41),i=new Float32Array(e*e),r=Jt(24,24,3,42),s=Jt(3,3,3,43);for(let o=0;o<2600;o++){let a=t()*e,c=t()*e,l=2+t()*9*n,u=t()*6.28,h=(.7+t()*1.5)*n;for(let d=0;d<l;d++){a+=Math.cos(u+(t()-.5)*1.8),c+=Math.sin(u+(t()-.5)*1.8);for(let m=-3;m<=3;m++)for(let g=-3;g<=3;g++){let x=Math.hypot(g,m)/h;if(x<1){let _=((c+m|0)+e)%e*e+((a+g|0)+e)%e;i[_]=Math.max(i[_],1-x*x)}}}}return fi(e,e,[1.2,1.2],.0022,(o,a,c,l)=>{let u=a*4,h=o*2+(u|0)%2*.5,d=Math.min(h%1,1-h%1)*600,m=Math.min(u%1,1-u%1)*300,g=di(1.7-Math.min(d,m)),x=i[l*e+c],_=.97+(s(o,a)-.5)*.05-x*.42-g*.35+(r(o,a)-.5)*.04;return{c:[236*_,238*_,241*_],h:1-x*.8-g+r(o,a)*.1,r:.92}})}function Qh(n,e,t,i,{plank:r=1,seed:s=51,gloss:o=.42}={}){let a=1024*n,c=512*n,l=Jt(3,4,3,s),u=ii(24,512,s+1),h=ii(64,512,s+2),d=Jt(2,7,4,s+3);return fi(a,c,[1.2,.6],4e-4,(m,g)=>{let x=Math.floor(g*8*r),_=r?x*.37%1:0,f=(m+_)%1,b=.5+.5*Math.sin((g*34+l(f,g)*6.5)*Math.PI*2*.5),C=di(b*.14+u(f,g)*.42+d(f,g)*.42-.02+(x*7%5-2)*.035*r),w=C<.5?_s(e,t,C*2):_s(t,i,C*2-1),N=h(f,g)>.86?.82:1;return{c:w.map(I=>I*N),h:u(f,g)*.6+(N<1?0:.4),r:o+(1-C)*.1}})}function dR(n){let e=1024*n,t=Jt(4,4,3,61),i=ii(512,512,62),r=Jt(40,40,2,63),s=Jt(6,2,3,64);return fi(e,e,[.5,.5],.0032,(o,a)=>{let c=s(o,a)-.5,l=Math.exp(-Math.pow(c*17,2))*t(o,a),u=a*5+c*.32+.22*Math.sin(o*Math.PI*2*2)+.1*Math.sin(o*Math.PI*2*5+1.3),h=Math.abs(u-Math.floor(u)-.5)*2,d=Math.sqrt(1-Math.pow(h,3)),m=h>.965&&Math.sin(o*Math.PI*2*90)>-.4?1:0,g=.5+.25*Math.sin(o*Math.PI*2*230)+.25*Math.sin(a*Math.PI*2*230),x=di(.35+d*.28+(i(o,a)-.5)*.4+(t(o,a)-.5)*.2);return{c:_s("#40434d","#6d717d",x).map(f=>f*(1-m*.1-l*.12)),h:c*.7-l*.36+d*.82+g*.035+r(o,a)*.03,r:.93}})}function fR(n){let e=1024*n,t=ii(150,150,71),i=ii(260,260,72),r=Jt(5,5,3,73);return fi(e,e,[.6,.6],.0012,(s,o)=>{let a=t(s,o),c=i(s,o),l=di(a*.55+c*.35+(r(s,o)-.5)*.4),u=a<.17?.55:1;return{c:_s("#7d5430","#c99a63",l).map(h=>h*u),h:a*.6+c*.4,r:.94}})}function pR(n){let e=512*n,t=ii(20,256,81),i=ii(256,256,82),r=Jt(3,3,3,83);return fi(e,e,[.5,.5],5e-4,(s,o)=>{let a=.5+.5*Math.sin(s*Math.PI*2*70),c=di(.45+(t(s,o)-.5)*.35+(i(s,o)-.5)*.3+(r(s,o)-.5)*.4+a*.05);return{c:_s("#94693f","#c79f70",c),h:a*.5+i(s,o)*.3,r:.88}})}function mR(n){let e=512*n,t=512*n,i=ii(512,5,91),r=Jt(3,3,3,92);return fi(e,t,[.5,.5],4e-5,(s,o)=>{let a=i(s,o),c=r(s,o)-.5,l=.96+a*.08+c*.1;return{c:[120*l,117*l,115*l],h:a,r:.15+a*.06+c*.21}})}function gR(n){let e=512*n,t=Jt(60,60,2,95),i=Jt(4,4,3,96);return fi(e,e,[.4,.4],3e-4,(r,s)=>({c:[255,255,255].map(o=>o*(.965+i(r,s)*.035)),h:t(r,s),r:.9+(i(r,s)-.5)*.2}))}function _R(n){let e=512*n,t=ii(256,256,97),i=Jt(4,4,3,98);return fi(e,e,[.2,.2],9e-4,(r,s)=>{let o=Math.sin(r*Math.PI*2*64),a=Math.sin(s*Math.PI*2*64),c=o*a>0?Math.abs(o):Math.abs(a),l=.72+c*.2+(t(r,s)-.5)*.2+(i(r,s)-.5)*.1;return{c:[255*l,255*l,255*l],h:c,r:.95}})}var Mm=(...n)=>e=>Qh(e,...n),Ac={gloss:.5,plank:0};function yR(){let n=[["#497bad","#f7c599","#685a76","#32394a"],["#985d78","#ffd493","#b75938","#502938"],["#75acbd","#f3edcb","#3c837b","#1d4343"],["#34395d","#da9895","#60517a","#28253d"]],e=Jt(24,4,5,165);return fi(512,128,[.6,.15],0,(t,i)=>{let r=Math.floor(t*4),s=t*4-r,[o,a,c,l]=n[r],u=_s(a,o,di((i-.4)*1.65)),h=r%2?.68:.32;return(s-h)**2+(i-.72)**2<.009&&(u=Ic("#fff5da")),i<.28+e(t,.25)*.44&&(u=Ic(c)),i<.06+e(t,.75)*.39&&(u=Ic(l)),{c:u,r:.46}})}var Kx={postcards:yR,carpet:cR,vinyl:lR,plaster:uR,ceiling:hR,quilt:dR,cork:fR,cardboard:pR,brushed:mR,orangePeel:gR,fabric:_R,walnut:Mm("#47291b","#6e4431","#885a43",{seed:51}),espresso:Mm("#3a3533","#4d4744","#5a5450",{...Ac,seed:57}),oak:n=>Qh(n/2,"#a97c4c","#cda371","#e2c398",{...Ac,seed:63}),honey:n=>Qh(n/2,"#4d3319","#6e4b28","#85603a",{...Ac,seed:66,gloss:.42}),orange:Mm("#9c5a14","#bd731f","#cf8a35",{...Ac,seed:68,gloss:.42}),molding:n=>Qh(n/2,"#9c9c9c","#d8d8d8","#ffffff",{...Ac,seed:71,gloss:.45})};var rd=Ie.w/100,Rc=Ie.h/100,Cc=Ie.d/100,Tm=.3,ed={xs:[1.35,3.45,5.65],w:1.194,d:.294,y:Rc-.003,z:Cc/2,color:[20.3,20.3,19.6]},td=Math.ceil(rd/Tm),nd=Math.ceil(Rc/Tm),id=Math.ceil(Cc/Tm),wm=[[nd,id],[nd,id],[td,id],[td,id],[td,nd],[td,nd]],lr=wm.reduce((n,[e,t])=>[...n,n[n.length-1]+e*t],[0]),sd=lr[6];function xR(n,e){let t=lr.findIndex((l,u)=>n<lr[u+1]),i=n-lr[t],r=wm[t][1],s=(Math.floor(i/r)+.5)/wm[t][0],o=(i%r+.5)/r,a=.004,c=t%2?-1:1;t<2?e.set([t?rd-a:a,s*Rc,o*Cc,c,0,0]):t<4?e.set([s*rd,t===3?Rc-a:.02,o*Cc,0,c,0]):e.set([s*rd,o*Rc,t===5?Cc-a:a,0,0,c])}function Jx(n){let e=new Float32Array(sd*3),t=new Float32Array(6);for(let i=0;i<sd;i++){xR(i,t);let r=t[0]*100,s=t[1]*100,o=t[2]*100;e.set(i<lr[1]&&o>Tn.z0&&o<Tn.z1&&s>Tn.y0&&s<Tn.y0+Tn.h?[.09,.1,.1]:i>=lr[2]&&i<lr[3]?r<Yt.x1?n.carpet:n.vinyl:i>=lr[3]&&i<lr[4]?n.ceiling:n.wall,i*3)}return e}var Br=24;function Zx(n,e,t){let i=t.length/3,r=new Float32Array(i*3),s=new Float32Array(i*3);for(let o=0;o<i;o++)for(let a=0;a<3;a++)r[o*3+a]=n[o*4+a]*t[o*3+a];for(let o=0;o<7;o++){for(let a=0;a<i;a++){let c=0,l=0,u=0;for(let h=a*Br;h<(a+1)*Br;h++){let d=e[h]*3;c+=r[d],l+=r[d+1],u+=r[d+2]}s[a*3]=(n[a*4]+c/Br)*t[a*3],s[a*3+1]=(n[a*4+1]+l/Br)*t[a*3+1],s[a*3+2]=(n[a*4+2]+u/Br)*t[a*3+2]}[r,s]=[s,r]}return r}function Qx(n,e){for(let t=0;t<n.length/4;t++){let i=.24;for(let r of ed.xs)i+=.4*Math.exp(-Math.hypot(Math.max(0,Math.abs(e[t*7]-r)-ed.w/2),Math.max(0,Math.abs(e[t*7+2]-ed.z)-ed.d/2))/.42);n[t*4]+=i*.95,n[t*4+1]+=i*.98,n[t*4+2]+=i*1.06}return n}function ev(n,e){for(let[o,a,c]of e)for(let[l,u,h,d]of[[4,a,a*4,c],[a*4,c,4,a]]){let m=new Float32Array(u*4);for(let g=0;g<d;g++){let x=o*4+g*h;for(let _=0;_<u;_++){let f=0,b=0,C=0,w=0,N=0;for(let I=-2;I<=2;I++){let p=_+I;if(p<0||p>=u)continue;let y=x+p*l;if(n[y+3]<0)continue;let S=I===2||I===-2?.5:1;f+=S,b+=n[y]*S,C+=n[y+1]*S,w+=n[y+2]*S,N+=n[y+3]*S}f?(m[_*4]=b/f,m[_*4+1]=C/f,m[_*4+2]=w/f,m[_*4+3]=N/f):m[_*4+3]=-1}for(let _=0;_<u;_++)for(let f=0;f<4;f++)n[x+_*l+f]=m[_*4+f]}}let t=0,i=0,r=0,s=0;for(let o=0;o<n.length;o+=4)n[o+3]>=0&&(t+=n[o],i+=n[o+1],r+=n[o+2],s++);for(let o=0;o<n.length;o+=4)n[o+3]<0&&(n[o]=t/s*.4,n[o+1]=i/s*.4,n[o+2]=r/s*.4,n[o+3]=.3);return n}var tv=`(()=>{function g0(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var w0=t=>t*t*(3-2*t);function L(t,e,n){let s=g0(n),a=new Float32Array(t*e);for(let c=0;c<a.length;c++)a[c]=s();return(c,o)=>{let r=c*t,f=o*e,u=Math.floor(r),l=Math.floor(f),i=w0(r-u),M=w0(f-l),x=(u%t+t)%t,d=x+1===t?0:x+1,h=(l%e+e)%e*t,m=h+t===a.length?0:h+t,p=a[h+x]*(1-i)+a[h+d]*i,y=a[m+x]*(1-i)+a[m+d]*i;return p*(1-M)+y*M}}function A(t,e,n,s){let a=Array.from({length:n},(c,o)=>L(t<<o,e<<o,s+o*101));return(c,o)=>{let r=0,f=.5,u=0;for(let l of a)r+=l(c,o)*f,u+=f,f*=.5;return r/u}}var D=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),l0=(t,e,n)=>t+(e-t)*n,b0=new Map,t0=t=>{let e=b0.get(t);return e||b0.set(t,e=[1,3,5].map(n=>parseInt(t.slice(n,n+2),16))),e},K=(t,e,n)=>{let s=t0(t),a=t0(e);return[l0(s[0],a[0],n),l0(s[1],a[1],n),l0(s[2],a[2],n)]},R0=Float32Array.from({length:256},(t,e)=>(e/255)**2.2);function C(t,e,n,s,a){let c=new Uint8Array(t*e*4),o=[0,0,0],r=new Float32Array(t*e),f=new Uint8Array(t*e*4);for(let i=0,M=0;i<e;i++)for(let x=0;x<t;x++,M++){let d=a((x+.5)/t,(i+.5)/e,x,i);for(let h=0;h<3;h++)c[M*4+h]=D(d.c[h],0,255),o[h]+=R0[c[M*4+h]];c[M*4+3]=D(d.r)*255,r[M]=d.h??0}let u=s*t/n[0]/2,l=s*e/n[1]/2;for(let i=0,M=0;i<e;i++)for(let x=0;x<t;x++,M++){let d=r[i*t+(x+t-1)%t],h=r[i*t+(x+1)%t],m=r[(i+e-1)%e*t+x],p=r[(i+1)%e*t+x],y=(d-h)*u,g=(m-p)*l,k=1/Math.sqrt(y*y+g*g+1);f[M*4]=(y*k*.5+.5)*255,f[M*4+1]=(g*k*.5+.5)*255,f[M*4+2]=(k*.5+.5)*255,f[M*4+3]=255}return{color:c,normal:f,px:t,py:e,size:n,tint:o.map(i=>i/(t*e))}}function F0(t){let n=A(6,6,3,11),s=L(256,256,12),a=L(512,512,13),c=[0,.05,-.04,.03],o=200;return C(1024,1024,[1,1],.0028,(r,f)=>{let u=r*2,l=f*2,i=(u|0)+(l|0)*2,M=Math.min(u%1,1-u%1),x=Math.min(l%1,1-l%1),d=Math.min(M,x)*500,h=Math.floor(f*o),m=(s(r,f)-.5)*.25,p=Math.abs(Math.sin(Math.PI*(f*o+m))),y=.5+.5*Math.sin(Math.PI*2*(r*170+h%2*.5+s(f,r)*.6)),g=a(r,f),k=Math.pow(p,.7)*(.68+.2*y)+g*.12,T=D(1-d/.9);return{c:[D(.24+k*.5+(g-.5)*.5+(n(r,f)-.5)*.22+c[i])*255,(1-T*.55)*255,0],h:k*(1-T*.8),r:.96}})}function L0(t){let e=1024*t,n=A(3,3,5,21),s=L(512,512,22),a=A(4,4,4,23);return C(e,e,[.9,.9],6e-4,(c,o)=>{let r=c*2%1,f=o*2%1,u=(c*2|0)+(o*2|0)*2,l=Math.min(r,1-r,f,1-f)*450,i=D(1.4-l),M=D(.5+(n(c,o)-.5)*1.1+(s(c,o)-.5)*.28+[0,.05,-.05,.02][u]);return{c:K("#b89d6f","#dcc89c",M).map(d=>d*(1-i*.6)),h:1-i+s(c,o)*.06,r:.34+a(c,o)*.22+i*.3}})}function q0(t){let e=1024*t,n=A(90,90,2,31),s=A(3,3,3,32),a=A(18,36,3,33);return C(e,e,[1.6,1.6],7e-4,(c,o)=>{let r=s(c,o),f=n(c,o),u=Math.max(0,a(c,o)-.68)*Math.max(0,r-.42),l=.97+(r-.5)*.075+(f-.5)*.03-u*1.05;return{c:[236*l,235*l,230*l],h:f,r:.68+(r-.5)*.16}})}function j0(t){let e=1024*t,n=g0(41),s=new Float32Array(e*e),a=A(24,24,3,42),c=A(3,3,3,43);for(let o=0;o<2600;o++){let r=n()*e,f=n()*e,u=2+n()*9*t,l=n()*6.28,i=(.7+n()*1.5)*t;for(let M=0;M<u;M++){r+=Math.cos(l+(n()-.5)*1.8),f+=Math.sin(l+(n()-.5)*1.8);for(let x=-3;x<=3;x++)for(let d=-3;d<=3;d++){let h=Math.hypot(d,x)/i;if(h<1){let m=((f+x|0)+e)%e*e+((r+d|0)+e)%e;s[m]=Math.max(s[m],1-h*h)}}}}return C(e,e,[1.2,1.2],.0022,(o,r,f,u)=>{let l=r*4,i=o*2+(l|0)%2*.5,M=Math.min(i%1,1-i%1)*600,x=Math.min(l%1,1-l%1)*300,d=D(1.7-Math.min(M,x)),h=s[u*e+f],m=.97+(c(o,r)-.5)*.05-h*.42-d*.35+(a(o,r)-.5)*.04;return{c:[236*m,238*m,241*m],h:1-h*.8-d+a(o,r)*.1,r:.92}})}function r0(t,e,n,s,{plank:a=1,seed:c=51,gloss:o=.42}={}){let r=1024*t,f=512*t,u=A(3,4,3,c),l=L(24,512,c+1),i=L(64,512,c+2),M=A(2,7,4,c+3);return C(r,f,[1.2,.6],4e-4,(x,d)=>{let h=Math.floor(d*8*a),m=a?h*.37%1:0,p=(x+m)%1,y=.5+.5*Math.sin((d*34+u(p,d)*6.5)*Math.PI*2*.5),g=D(y*.14+l(p,d)*.42+M(p,d)*.42-.02+(h*7%5-2)*.035*a),k=g<.5?K(e,n,g*2):K(n,s,g*2-1),T=i(p,d)>.86?.82:1;return{c:k.map(P=>P*T),h:l(p,d)*.6+(T<1?0:.4),r:o+(1-g)*.1}})}function D0(t){let e=1024*t,n=A(4,4,3,61),s=L(512,512,62),a=A(40,40,2,63),c=A(6,2,3,64);return C(e,e,[.5,.5],.0032,(o,r)=>{let f=c(o,r)-.5,u=Math.exp(-Math.pow(f*17,2))*n(o,r),l=r*5+f*.32+.22*Math.sin(o*Math.PI*2*2)+.1*Math.sin(o*Math.PI*2*5+1.3),i=Math.abs(l-Math.floor(l)-.5)*2,M=Math.sqrt(1-Math.pow(i,3)),x=i>.965&&Math.sin(o*Math.PI*2*90)>-.4?1:0,d=.5+.25*Math.sin(o*Math.PI*2*230)+.25*Math.sin(r*Math.PI*2*230),h=D(.35+M*.28+(s(o,r)-.5)*.4+(n(o,r)-.5)*.2);return{c:K("#40434d","#6d717d",h).map(p=>p*(1-x*.1-u*.12)),h:f*.7-u*.36+M*.82+d*.035+a(o,r)*.03,r:.93}})}function C0(t){let e=1024*t,n=L(150,150,71),s=L(260,260,72),a=A(5,5,3,73);return C(e,e,[.6,.6],.0012,(c,o)=>{let r=n(c,o),f=s(c,o),u=D(r*.55+f*.35+(a(c,o)-.5)*.4),l=r<.17?.55:1;return{c:K("#7d5430","#c99a63",u).map(i=>i*l),h:r*.6+f*.4,r:.94}})}function N0(t){let e=512*t,n=L(20,256,81),s=L(256,256,82),a=A(3,3,3,83);return C(e,e,[.5,.5],5e-4,(c,o)=>{let r=.5+.5*Math.sin(c*Math.PI*2*70),f=D(.45+(n(c,o)-.5)*.35+(s(c,o)-.5)*.3+(a(c,o)-.5)*.4+r*.05);return{c:K("#94693f","#c79f70",f),h:r*.5+s(c,o)*.3,r:.88}})}function U0(t){let e=512*t,n=512*t,s=L(512,5,91),a=A(3,3,3,92);return C(e,n,[.5,.5],4e-5,(c,o)=>{let r=s(c,o),f=a(c,o)-.5,u=.96+r*.08+f*.1;return{c:[120*u,117*u,115*u],h:r,r:.15+r*.06+f*.21}})}function W0(t){let e=512*t,n=A(60,60,2,95),s=A(4,4,3,96);return C(e,e,[.4,.4],3e-4,(a,c)=>({c:[255,255,255].map(o=>o*(.965+s(a,c)*.035)),h:n(a,c),r:.9+(s(a,c)-.5)*.2}))}function H0(t){let e=512*t,n=L(256,256,97),s=A(4,4,3,98);return C(e,e,[.2,.2],9e-4,(a,c)=>{let o=Math.sin(a*Math.PI*2*64),r=Math.sin(c*Math.PI*2*64),f=o*r>0?Math.abs(o):Math.abs(r),u=.72+f*.2+(n(a,c)-.5)*.2+(s(a,c)-.5)*.1;return{c:[255*u,255*u,255*u],h:f,r:.95}})}var i0=(...t)=>e=>r0(e,...t),v={gloss:.5,plank:0};function _0(){let t=[["#497bad","#f7c599","#685a76","#32394a"],["#985d78","#ffd493","#b75938","#502938"],["#75acbd","#f3edcb","#3c837b","#1d4343"],["#34395d","#da9895","#60517a","#28253d"]],e=A(24,4,5,165);return C(512,128,[.6,.15],0,(n,s)=>{let a=Math.floor(n*4),c=n*4-a,[o,r,f,u]=t[a],l=K(r,o,D((s-.4)*1.65)),i=a%2?.68:.32;return(c-i)**2+(s-.72)**2<.009&&(l=t0("#fff5da")),s<.28+e(n,.25)*.44&&(l=t0(f)),s<.06+e(n,.75)*.39&&(l=t0(u)),{c:l,r:.46}})}var y0={postcards:_0,carpet:F0,vinyl:L0,plaster:q0,ceiling:j0,quilt:D0,cork:C0,cardboard:N0,brushed:U0,orangePeel:W0,fabric:H0,walnut:i0("#47291b","#6e4431","#885a43",{seed:51}),espresso:i0("#3a3533","#4d4744","#5a5450",{...v,seed:57}),oak:t=>r0(t/2,"#a97c4c","#cda371","#e2c398",{...v,seed:63}),honey:t=>r0(t/2,"#4d3319","#6e4b28","#85603a",{...v,seed:66,gloss:.42}),orange:i0("#9c5a14","#bd731f","#cf8a35",{...v,seed:68,gloss:.42}),molding:t=>r0(t/2,"#9c9c9c","#d8d8d8","#ffffff",{...v,seed:71,gloss:.45})};var s0={w:695,d:306,h:265};var V=s0.w/100,G=s0.h/100,X=s0.d/100,x0=.3,W={xs:[1.35,3.45,5.65],w:1.194,d:.294,y:G-.003,z:X/2,color:[20.3,20.3,19.6]},Z=Math.ceil(V/x0),J=Math.ceil(G/x0),B=Math.ceil(X/x0),M0=[[J,B],[J,B],[Z,B],[Z,B],[Z,J],[Z,J]],Y=M0.reduce((t,[e,n])=>[...t,t[t.length-1]+e*n],[0]),B0=Y[6],Q=(t,e,n)=>Math.min(n-1,Math.max(0,Math.floor(t/e*n)));function G0(t,e,n,s){return t<2?Y[t]+Q(n,G,J)*B+Q(s,X,B):t<4?Y[t]+Q(e,V,Z)*B+Q(s,X,B):Y[t]+Q(e,V,Z)*J+Q(n,G,J)}function X0(t,e){let n=Y.findIndex((u,l)=>t<Y[l+1]),s=t-Y[n],a=M0[n][1],c=(Math.floor(s/a)+.5)/M0[n][0],o=(s%a+.5)/a,r=.004,f=n%2?-1:1;n<2?e.set([n?V-r:r,c*G,o*X,f,0,0]):n<4?e.set([c*V,n===3?G-r:.02,o*X,0,f,0]):e.set([c*V,o*G,n===5?X-r:r,0,0,f])}function z0(t){let e=t.length/9,n=Array.from({length:e},(o,r)=>r),s=[],a=[],c=(o,r)=>{let f=a.length/3,u=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let i=o;i<r;i++)for(let M=0;M<3;M++)u[M]=Math.min(u[M],t[n[i]*9+M]),l[M]=Math.max(l[M],t[n[i]*9+3+M]);if(s.push(...u,...l),a.push(0,0,0),r-o<=3)a[f*3+1]=o,a[f*3+2]=r;else{let i=[0,1,2].reduce((d,h)=>l[h]-u[h]>l[d]-u[d]?h:d,0),M=o+r>>1;n.slice(o,r).sort((d,h)=>t[d*9+i]+t[d*9+3+i]-t[h*9+i]-t[h*9+3+i]).forEach((d,h)=>{n[o+h]=d}),c(o,M),c(M,r)}a[f*3]=a.length/3};return e&&c(0,e),{n:e,blocks:t,order:new Int32Array(n),box:new Float32Array(s),info:new Int32Array(a),count:a.length/3}}var c0=0;function k0(t,e,n,s,a,c,o,r,f){let u=r;c0=-1;for(let l of t){let{tree:i}=l;if(!i.n)continue;let M=e-l.x,x=s-l.z,d=M*l.cos-x*l.sin,h=M*l.sin+x*l.cos,m=n-l.y,p=1/(a*l.cos-o*l.sin+1e-9),y=1/(a*l.sin+o*l.cos+1e-9),g=1/(c+1e-9),{box:k,info:T,blocks:P,order:_,count:U}=i;for(let O=0;O<U;){let H=O*6,w=(k[H]-d)*p,b=(k[H+3]-d)*p,z,S;if(w<b?(z=w,S=b):(z=b,S=w),w=(k[H+1]-m)*g,b=(k[H+4]-m)*g,w>b){let I=w;w=b,b=I}if(w>z&&(z=w),b<S&&(S=b),w=(k[H+2]-h)*y,b=(k[H+5]-h)*y,w>b){let I=w;w=b,b=I}if(w>z&&(z=w),b<S&&(S=b),z>S||S<0||z>u){O=T[O*3];continue}for(let I=T[O*3+1];I<T[O*3+2];I++){let R=_[I]*9,q=0;if(w=(P[R]-d)*p,b=(P[R+3]-d)*p,w<b?(z=w,S=b):(z=b,S=w),w=(P[R+1]-m)*g,b=(P[R+4]-m)*g,w>b){let j=w;w=b,b=j}if(w>z&&(z=w,q=1),b<S&&(S=b),w=(P[R+2]-h)*y,b=(P[R+5]-h)*y,w>b){let j=w;w=b,b=j}if(w>z&&(z=w,q=2),b<S&&(S=b),z>0&&z<=S&&z<u){if(f)return 0;u=z,c0=l.base+_[I]*6+q*2+((q?q===1?g:y:p)>0?0:1)}}O++}}return u}function K0(t,e,n,s){for(let a of t){let{tree:c}=a;if(!c.n)continue;let o=e-a.x,r=s-a.z,f=o*a.cos-r*a.sin,u=o*a.sin+r*a.cos,l=n-a.y,{box:i,info:M,blocks:x,order:d,count:h}=c;for(let m=0;m<h;){let p=m*6;if(f<i[p]||f>i[p+3]||l<i[p+1]||l>i[p+4]||u<i[p+2]||u>i[p+5]){m=M[m*3];continue}for(let y=M[m*3+1];y<M[m*3+2];y++){let g=d[y]*9;if(f>x[g]&&f<x[g+3]&&l>x[g+1]&&l<x[g+4]&&u>x[g+2]&&u<x[g+5])return!0}m++}}return!1}var d0=(t,e)=>(.5+t*(e?.5698402909980532:.7548776662466927))%1,h0=new Map;function J0(t){if(!h0.has(t)){let e=new Float32Array(t*3);for(let n=0;n<t;n++){let s=Math.sqrt((n+.5)/t),a=Math.PI*2*d0(n,0);e.set([s*Math.cos(a),s*Math.sin(a),Math.sqrt(1-s*s)],n*3)}h0.set(t,e)}return h0.get(t)}function A0(t,e,n,s,a,c,o,r,f,u,l,i,M,x,d){let h=e+a*.0025,m=n+c*.0025,p=s+o*.0025,y=r?r-1:0,g=0;for(let I of W.xs)for(let R=0;R<f;R++){let q=R+y*f,j=I+(d0(q,0)-.5)*W.w-h,N=W.z+(d0(q,1)-.5)*W.d-p,F=W.y-m,E=Math.sqrt(j*j+F*F+N*N),$=(j*a+F*c+N*o)/E;$>0&&F>0&&k0(t,h,m,p,j/E,F/E,N/E,E,!0)&&(g+=$*F/(E*E*E))}g*=W.w*W.d/f;let k=J0(u),T=y/16*Math.PI*2,P=Math.cos(T),_=Math.sin(T),U=o<0?-1:1,O=-1/(U+o),H=a*c*O,w=0,b=0,z=0,S=0;for(let I=0;I<u;I++){let R=k[I*3]*P-k[I*3+1]*_,q=k[I*3]*_+k[I*3+1]*P,j=k[I*3+2],N=R*(1+U*a*a*O)+q*H+j*a,F=R*U*H+q*(U+c*c*O)+j*c,E=-R*U*a-q*c+j*o,$=N>0?(V-h)/N:Math.max(-h,.03)/-N,p0=F>0?(G-m)/F:-m/F,O0=E>0?(X-p)/E:-p/E,f0=Math.min($,p0,O0),n0=k0(t,h,m,p,N,F,E,f0,!1),o0=c0>=0?c0:G0(f0===$?N>0?1:0:f0===p0?F>0?3:2:E>0?5:4,h+N*n0,m+F*n0,p+E*n0);l?(w+=l[o0*3],b+=l[o0*3+1],z+=l[o0*3+2],S+=Math.min(1,n0/.5)):x[d+I]=o0}i[M]=g*W.color[0]+w/u,i[M+1]=g*W.color[1]+b/u,i[M+2]=g*W.color[2]+z/u,i[M+3]=S/u}var u0=24;function I0(t,e,n){let s=new Float32Array((n-e)*4),a=new Int32Array((n-e)*u0),c=new Float32Array(6);for(let o=e;o<n;o++){if(o<B0)X0(o,c);else{let r=t.findLast(h=>h.base<=o),f=r.tree.blocks,u=o-r.base,l=Math.floor(u/6)*9,i=u%6>>1,M=u%2,x=[0,1,2].map(h=>h===i?f[l+h+M*3]:(f[l+h]+f[l+h+3])/2),d=[0,0,0];d[i]=M?1:-1,c.set([x[0]*r.cos+x[2]*r.sin+r.x,x[1]+r.y,-x[0]*r.sin+x[2]*r.cos+r.z,d[0]*r.cos+d[2]*r.sin,d[1],-d[0]*r.sin+d[2]*r.cos])}A0(t,c[0],c[1],c[2],c[3],c[4],c[5],0,6,u0,null,s,(o-e)*4,a,(o-e)*u0)}return{out:s,faces:a}}function S0(t,e,n,s,a,c,o,r){let f=new Float32Array((a-s)*4),{x:u,y:l,z:i,cos:M,sin:x}=e;for(let d=s;d<a;d++){let h=d*7,m=n[h],p=n[h+2],y=n[h+3],g=n[h+5],k=y*M+g*x,T=-y*x+g*M,P=m*M+p*x+u,_=n[h+1]+l,U=-m*x+p*M+i,O=(d-s)*4;if(K0(t,P+k*.0025,_+n[h+4]*.0025,U+T*.0025)){f[O+3]=-1;continue}A0(t,P,_,U,k,n[h+4],T,n[h+6],n[h+6]?Math.ceil(o/3):o,n[h+6]?Math.ceil(r/2):r,c,f,O)}return f}var a0=new Map,m0=new Map,e0=[],T0=null,P0=1;function E0(t){return new Promise(e=>{let n=t(),s=setTimeout(()=>e(null),1500);n.onsuccess=()=>{clearTimeout(s),e(n.result)},n.onerror=()=>{clearTimeout(s),e(null)}}).catch(()=>null)}var V0=E0(()=>{let t=indexedDB.open("haksil-textures",1);return t.onupgradeneeded=()=>t.result.createObjectStore("maps"),t});async function Y0(t,e){let n=await V0,s=[t,e];if(n){let c=await E0(()=>n.transaction("maps").objectStore("maps").get(s));if(c?.version===P0)return c.map}let a=y0[t](e);if(n)try{n.transaction("maps","readwrite").objectStore("maps").put({version:P0,map:a},s)}catch{}return a}var Q0={scene:({parts:t,fresh:e})=>{for(let s of e)a0.set(s.key,z0(s.blocks)),m0.set(s.key,s.points);let n=new Set(t.map(s=>s.key));for(let s of a0.keys())n.has(s)||(a0.delete(s),m0.delete(s));return e0=t.map(s=>({...s,tree:a0.get(s.key)})),[null,[]]},survey:({from:t,to:e})=>{let n=I0(e0,t,e);return[n,[n.out.buffer,n.faces.buffer]]},glow:t=>(T0=t.glow,[null,[]]),gather:({part:t,from:e,to:n,shadow:s,rays:a})=>{let c=e0[t],o=S0(c.key.endsWith("Decor")?e0.filter(r=>r!==c):e0,c,m0.get(c.key),e,n,T0,s,a);return[o,[o.buffer]]}};onmessage=({data:t})=>{if(t.job==="texture"){Y0(t.name,t.q).then(s=>postMessage(s,[s.color.buffer,s.normal.buffer])).catch(s=>{queueMicrotask(()=>{throw s})});return}let[e,n]=Q0[t.job](t);postMessage(e,n)};})();
`;function nv(n){let e=URL.createObjectURL(new Blob([tv],{type:"text/javascript"})),t=[],i=Array.from({length:n},()=>{let o={worker:new Worker(e),jobs:[]};return o.worker.onmessage=({data:a})=>{o.jobs.shift().ok(a),s(o)},o.worker.onerror=a=>{o.jobs.shift()?.fail(a),s(o)},o}),r=(o,a)=>new Promise((c,l)=>{o.jobs.push({ok:c,fail:l}),o.worker.postMessage(a)}),s=o=>{if(!o.jobs.length&&t.length){let{msg:a,ok:c,fail:l}=t.shift();r(o,a).then(c,l)}};return{size:n,run:o=>new Promise((a,c)=>{t.push({msg:o,ok:a,fail:c});let l=i.find(u=>!u.jobs.length);l&&s(l)}),all:o=>Promise.all(i.map(a=>r(a,o)))}}var $L=Ie.w/100,bR=Ie.h/100,YL=Ie.d/100,SR=["north","south","east","west"],iv={north:"northDecor",south:"southDecor",east:"eastDecor"};function rv(n,{small:e,redraw:t}){let i=nv(Math.max(2,Math.min(e?4:8,(navigator.hardwareConcurrency||4)-1))),r=new wr,s=new Hn;r.background=new je("#dfe3e6"),s.scale.setScalar(100),r.add(s);let o,a,c,l,u,h=null,d=null,m=!1,g=!1,x=!1,_=new Map,f=new Map,b=new Set,C=[],w=[],N=null,I=Promise.all(Object.keys(Kx).map(async me=>[me,await i.run({job:"texture",name:me,q:1})])),p=()=>N??=(async()=>{let me=Object.fromEntries(await I);o=Fx(me),u={vinyl:me.vinyl.tint,ceiling:me.ceiling.tint,wall:me.plaster.tint},a=Object.fromEntries(Object.entries(Xx(o)).map(([Ce,be])=>[Ce,y(`room:${Ce}`,be)]));for(let Ce of Ot.xs){let be=new nn(new wi(Ot.w,Ot.d),Pc),Me=new nn(new wi(Ot.w+1.6,Ot.d+1.6),ER);be.rotation.x=Me.rotation.x=Math.PI/2,be.position.set(Ce,Ot.y,Ot.z),Me.position.set(Ce,bR-.034,Ot.z),a.roof.group.add(be,Me),w.push(Me)}a.west.group.add(v(Wx,1,TR)),a.eastDecor.group.add(v(qx,-1,wR))})();function y(me,Ce){let be=new Hn,Me=Ce.meshes.map(({geo:it,mat:fe,pick:ot})=>{let ke=new Lt;for(let[Tt,Gt]of Object.entries(it.attributes))ke.setAttribute(Tt,Gt);ke.setAttribute("bake",new hn(new Float32Array(ot.length*4),4).setUsage(Wp)),ke.computeBoundingSphere();let Ht=new nn(ke,fe);return be.add(Ht),{bake:ke.attributes.bake,pick:ot}});return s.add(be),{key:me,shape:Ce,group:be,meshes:Me}}let S=me=>{s.remove(me.group),me.group.children.forEach(Ce=>Ce.geometry.deleteAttribute("position")&&Ce.geometry.dispose())},E=!1,T=!1,R=me=>C.forEach(({material:{uniforms:Ce}})=>{Ce.deep.value=me,Ce.around.value=me===1?k.texture:null});function v({x:me,y0:Ce,y1:be,z0:Me,z1:it},fe,ot){let ke=new Mc(new wi(it-Me,be-Ce),{textureWidth:512,textureHeight:512,multisample:4,shader:ot,clipBias:.001});ke.position.set(me,(Ce+be)/2,(Me+it)/2),ke.rotation.y=fe*Math.PI/2;let Ht=ke.onBeforeRender;return ke.onBeforeRender=(...Tt)=>{if(E||T)return;E=!0;let Gt=Object.values(a).map(He=>He.group.visible);Object.entries(a).forEach(([He,Ke])=>{Ke.group.visible=h.decor||!He.endsWith("Decor")}),R(1),Pc.uniforms.gain.value=21,w.forEach(He=>{He.visible=!1}),Ht.apply(ke,Tt),Pc.uniforms.gain.value=Am,w.forEach(He=>{He.visible=!0}),R(0),Object.values(a).forEach((He,Ke)=>{He.group.visible=Gt[Ke]}),E=!1},C.push(ke),ke}let k=new ps(e?128:256,{type:kn,generateMipmaps:!0,minFilter:Ti}),B=new or(4,2e3,k),W=new Do(n);B.position.set(360,140,155),r.add(B);let z=null;function ee(){let me=z;if(!me){let Me=new wr;Me.background=new je(.8,.8,.8),new or(1,10,k).update(n,Me),l=W.fromCubemap(k.texture),r.environment=l.texture}Ue(null),R(2),E=!0;let be=[...h.items.filter(Me=>Math.hypot(Me.x-360,Me.z-155)<Math.hypot(Me.w,Me.d)/2+20&&d.get(Me.id).y+Me.h>100).map(Me=>f.get(Me.id).group),...w];be.forEach(Me=>{Me.visible=!1}),Pc.uniforms.gain.value=21,B.update(n,r),Pc.uniforms.gain.value=Am,be.forEach(Me=>{Me.visible=!0}),z=W.fromCubemap(k.texture,me),r.environment=z.texture,R(0),E=!1}function q(me,Ce){if(h=me,d=Ce,!o)return;let[,,be,Me]=Uo.find(([fe])=>fe===h.carpet);wc.dark.value.fromArray(be.map(fe=>fe/255)),wc.light.value.fromArray(Me.map(fe=>fe/255)),c=Jx({...u,carpet:be.map((fe,ot)=>((fe+Me[ot])/510)**2.2)}),o.molding().color.set(Ec.find(([fe])=>fe===h.molding)[1]);for(let[fe,ot]of f)h.items.some(ke=>ke.id===fe)||(S(ot),f.delete(fe));for(let fe of h.items){let ot=[fe.type,fe.w,fe.d,fe.h,fe.fold,fe.type.includes("helf")&&fe.added].join("|"),ke=f.get(fe.id);ke?.key!==ot&&(ke&&S(ke),_.has(ot)||_.set(ot,Hx(fe,o)),ke=y(ot,_.get(ot)),f.set(fe.id,ke)),ke.group.position.set(fe.x/100,d.get(fe.id).y/100+6e-4,fe.z/100),ke.group.rotation.y=fe.rot*Math.PI/180}let it=h.items.map(fe=>[fe.id,fe.x,fe.z,fe.rot,d.get(fe.id).y,f.get(fe.id).key].join()).join("|")+h.decor+h.carpet;it!==Te&&(Te=it,g=!0,m||Q())}async function Q(){for(m=!0;g;){let me=performance.now(),Ce=Z?!1:!x||Qe;g=Z=!1;let be=[...Object.entries(a).filter(([He])=>h.decor||!He.endsWith("Decor")).map(([,He])=>He),...f.values()],Me=be.filter((He,Ke)=>!b.has(He.key)&&be.findIndex(O=>O.key===He.key)===Ke),it=sd,fe=be.map(He=>{let{x:Ke,y:O,z:mt}=He.group.position,Se=He.group.rotation.y,Oe={key:He.key,x:Ke,y:O,z:mt,cos:Math.cos(Se),sin:Math.sin(Se),base:it};return it+=He.shape.blocks.length/9*6,Oe});b.clear(),be.forEach(He=>b.add(He.key)),await i.all({job:"scene",parts:fe,fresh:Me.map(He=>({key:He.key,blocks:He.shape.blocks,points:He.shape.points}))});let ot=new Float32Array(it*4),ke=new Int32Array(it*Br),Ht=new Float32Array(it*3),Tt=Math.ceil(it/i.size);await Promise.all(Array.from({length:i.size},async(He,Ke)=>{let O=Ke*Tt,mt=Math.min(it,O+Tt);if(O>=mt)return;let Se=await i.run({job:"survey",from:O,to:mt});ot.set(Se.out,O*4),ke.set(Se.faces,O*Br)})),Ht.set(c),be.forEach((He,Ke)=>{let O=He.shape.blocks;for(let mt=0;mt<O.length/9;mt++)for(let Se=0;Se<6;Se++)for(let Oe=0;Oe<3;Oe++)Ht[(fe[Ke].base+mt*6+Se)*3+Oe]=O[mt*9+6+Oe]}),await i.all({job:"glow",glow:Zx(ot,ke,Ht)});let Gt=await Promise.all(be.map(async(He,Ke)=>{let O=He.shape.points.length/7,mt=new Float32Array(O*4),Se=3e3;return await Promise.all(Array.from({length:Math.ceil(O/Se)},async(Oe,oe)=>mt.set(await i.run({job:"gather",part:Ke,from:oe*Se,to:Math.min(O,(oe+1)*Se),shadow:Ce?4:12,rays:Ce?16:48}),oe*Se*4))),ev(mt,He.shape.grids),He===a.roof?Qx(mt,He.shape.points):mt}));be.forEach((He,Ke)=>He.meshes.forEach(({bake:O,pick:mt})=>{let Se=O.array,Oe=Gt[Ke];for(let oe=0;oe<mt.length;oe++){let Rt=oe*4,Be=mt[oe]*4;Se[Rt]=Oe[Be],Se[Rt+1]=Oe[Be+1],Se[Rt+2]=Oe[Be+2],Se[Rt+3]=Oe[Be+3]}O.needsUpdate=!0})),Ce?g||(g=Z=!0):Qe=performance.now()-me>250,he=!0,x=!0,de(),t()}m=!1}let he=!0,Te="",Qe=!1,Z=!1,de,Ae=new Promise(me=>{de=me});function Ue(me,Ce){let be=me?.position,Me={north:!be||be.z>0,south:!be||be.z<Ie.d,east:!be||be.x<Ie.w,west:!be||be.x>0};for(let it of SR){let fe=!Ce&&Me[it];a[it].group.visible=fe,iv[it]&&(a[iv[it]].group.visible=fe&&h.decor)}a.roof.group.visible=!be||!Ce&&be.y<Ie.h,vm.value=be&&(Ce||be.z>Ie.d||be.z<0||be.x<0||be.x>Ie.w||be.y>Ie.h)?.55:0,o.pillar().opacity=o.pillarTop().opacity=!Ce&&be&&be.z>Ie.d?.25:1}let pe=new le,qe=e?.6:.8;function wt(me,Ce,be){T=!be,n.toneMapping=uc,n.toneMappingExposure=1.85,he&&x&&(!m||!z)&&(he=!1,ee()),r.environment||ee(),Ue(me,Ce),n.getDrawingBufferSize(pe),C.forEach(Me=>Me.getRenderTarget().setSize(Math.round(pe.x*qe),Math.round(pe.y*qe))),n.render(r,me),n.toneMapping=ui}return{prepare:p,update:q,render:wt,first:Ae,lit:()=>x,refresh:()=>{he=!0}}}var Am=1.05,sv="varying vec2 vAt; varying vec3 vPos; void main() { vAt = position.xy; vPos = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",ov=`vec2(${(Ot.w/2).toFixed(4)}, ${(Ot.d/2).toFixed(4)})`,Pc=new Un({uniforms:{gain:{value:Am}},vertexShader:sv,fragmentShader:`uniform float gain; varying vec2 vAt; varying vec3 vPos;
void main() { vec2 e = ${ov} - abs(vAt); float rim = smoothstep(-.004, .05, min(e.x, e.y)), tilt = abs(normalize(cameraPosition - vPos).y);
  float cells = .5 + .25 * cos(vAt.x * 62.8) + .25 * cos(vAt.y * 62.8);
  gl_FragColor = vec4(vec3(.93, .975, 1.) * gain * mix(.34, 1., rim) * mix(.86, 1., cells) * mix(.55, 1., pow(tilt, .6)), 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),ER=new Un({transparent:!0,depthWrite:!1,blending:lc,toneMapped:!1,vertexShader:sv,fragmentShader:`varying vec2 vAt; varying vec3 vPos;
void main() { float d = length(max(abs(vAt) - ${ov}, 0.)); gl_FragColor = vec4(vec3(.78, .87, 1.) * (.10 * exp(-d * 6.) + .10 * exp(-d * 2.2)) * smoothstep(.8, .35, d), 1.); }`}),MR=`uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vPos;
void main() { vUv = textureMatrix * vec4(position, 1.); vPos = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,av=(n,e)=>({name:n,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},deep:{value:0},around:{value:null}},vertexShader:MR,fragmentShader:`uniform vec3 color; uniform sampler2D tDiffuse; uniform samplerCube around; uniform float deep; varying vec4 vUv; varying vec3 vPos;
void main() { vec3 seen = vec3(0.);
  if (deep < .5) seen = texture2DProj(tDiffuse, vUv).rgb;
  else if (deep < 1.5) { vec3 d = normalize(vPos - cameraPosition) * vec3(-1., 1., 1.) + 1e-5, p = clamp(vPos, vec3(1.), vec3(${Ie.w}., ${Ie.h}., ${Ie.d}.) - 1.), t = max(-p / d, (vec3(${Ie.w}., ${Ie.h}., ${Ie.d}.) - p) / d); seen = textureCube(around, p + d * min(t.x, min(t.y, t.z)) - vec3(360., 140., 155.)).rgb; }
  seen = clamp(seen, 0., 25.); ${e}
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),wR=av("mirror","gl_FragColor = vec4(seen * vec3(.86, .89, .88), 1.);"),TR=av("window","float c = min(1., abs(normalize(cameraPosition - vPos).x)); gl_FragColor = vec4(vec3(.022, .026, .028) + seen * (.09 + .85 * pow(1. - c, 5.)), 1.);");var cv=()=>{};var hv=function(n){let e=[],t=0;for(let i=0;i<n.length;i++){let r=n.charCodeAt(i);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&i+1<n.length&&(n.charCodeAt(i+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++i)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},AR=function(n){let e=[],t=0,i=0;for(;t<n.length;){let r=n[t++];if(r<128)e[i++]=String.fromCharCode(r);else if(r>191&&r<224){let s=n[t++];e[i++]=String.fromCharCode((r&31)<<6|s&63)}else if(r>239&&r<365){let s=n[t++],o=n[t++],a=n[t++],c=((r&7)<<18|(s&63)<<12|(o&63)<<6|a&63)-65536;e[i++]=String.fromCharCode(55296+(c>>10)),e[i++]=String.fromCharCode(56320+(c&1023))}else{let s=n[t++],o=n[t++];e[i++]=String.fromCharCode((r&15)<<12|(s&63)<<6|o&63)}}return e.join("")},dv={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let r=0;r<n.length;r+=3){let s=n[r],o=r+1<n.length,a=o?n[r+1]:0,c=r+2<n.length,l=c?n[r+2]:0,u=s>>2,h=(s&3)<<4|a>>4,d=(a&15)<<2|l>>6,m=l&63;c||(m=64,o||(d=64)),i.push(t[u],t[h],t[d],t[m])}return i.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(hv(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):AR(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let r=0;r<n.length;){let s=t[n.charAt(r++)],a=r<n.length?t[n.charAt(r)]:0;++r;let l=r<n.length?t[n.charAt(r)]:64;++r;let h=r<n.length?t[n.charAt(r)]:64;if(++r,s==null||a==null||l==null||h==null)throw new Cm;let d=s<<2|a>>4;if(i.push(d),l!==64){let m=a<<4&240|l>>2;if(i.push(m),h!==64){let g=l<<6&192|h;i.push(g)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Cm=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},IR=function(n){let e=hv(n);return dv.encodeByteArray(e,!0)},Nc=function(n){return IR(n).replace(/\./g,"")},od=function(n){try{return dv.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function RR(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var CR=()=>RR().__FIREBASE_DEFAULTS__,PR=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},NR=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,DR=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,lv=new Set;function Im(n){lv.has(n)||(lv.add(n),console.warn(`[@firebase/util] ${n}`))}function LR(n){if(typeof n!="string")return!1;let e=DR.exec(n);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function OR(n){if(!n||typeof n!="object"||Array.isArray(n))return;let e=n;if("forceEnvironment"in e&&(Im("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!NR.test(t))Im(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let i of Object.keys(e.emulatorHosts)){let r=e.emulatorHosts[i];LR(r)||(Im(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[i])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var UR=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&od(n[1]);return e?OR(JSON.parse(e)):void 0},Nm=()=>{try{return cv()||CR()||PR()||UR()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},fv=n=>Nm()?.emulatorHosts?.[n],pv=n=>{let e=fv(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let i=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),i]:[e.substring(0,t),i]},Dm=()=>Nm()?.config,mv=n=>Nm()?.[`_${n}`];var ko=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,i)=>{t?this.reject(t):this.resolve(i),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,i))}}};function gv(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},i=e||"demo-project",r=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o={iss:`https://securetoken.google.com/${i}`,aud:i,iat:r,exp:r+3600,auth_time:r,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Nc(JSON.stringify(t)),Nc(JSON.stringify(o)),""].join(".")}function $n(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function _v(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test($n())}function yv(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function xv(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function vv(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function bv(){let n=$n();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Sv(){try{return typeof indexedDB=="object"}catch{return!1}}function Ev(){return new Promise((n,e)=>{try{let t=!0,i="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(i);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(i),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{e(r.error?.message||"")}}catch(t){e(t)}})}var FR="FirebaseError",Xn=class n extends Error{constructor(e,t,i){super(t),this.code=e,this.customData=i,this.name=FR,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ur.prototype.create)}},ur=class{constructor(e,t,i){this.service=e,this.serviceName=t,this.errors=i}create(e,...t){let i=t[0]||{},r=`${this.service}/${e}`,s=this.errors[e],o=s?kR(s,i):"Error",a=`${this.serviceName}: ${o} (${r}).`;return new Xn(r,a,i)}};function kR(n,e){try{let t=0,i="";for(;t<n.length;){let r=n.indexOf("{$",t);if(r===-1){i+=n.substring(t);break}let s=n.indexOf("}",r+2);if(s===-1){i+=n.substring(t);break}let o=n.substring(r+2,s),a=e[o];i+=n.substring(t,r)+(a!=null?String(a):`<${o}?>`),t=s+1}return i}catch{return n}}function hr(n,e){if(n===e)return!0;let t=Object.keys(n),i=Object.keys(e);for(let r of t){if(!i.includes(r))return!1;let s=n[r],o=e[r];if(uv(s)&&uv(o)){if(!hr(s,o))return!1}else if(s!==o)return!1}for(let r of i)if(!t.includes(r))return!1;return!0}function uv(n){return n!==null&&typeof n=="object"}function ad(n){let e=[];for(let[t,i]of Object.entries(n))Array.isArray(i)?i.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(i));return e.length?"&"+e.join("&"):""}function Bo(n){let e={};return n.replace(/^\?/,"").split("&").forEach(i=>{if(i){let[r,s]=i.split("=");e[decodeURIComponent(r)]=decodeURIComponent(s)}}),e}function Vo(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Mv(n,e){let t=new Pm(n,e);return t.subscribe.bind(t)}var Pm=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(i=>{this.error(i)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,i){let r;if(e===void 0&&t===void 0&&i===void 0)throw new Error("Missing Observer.");BR(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:i},r.next===void 0&&(r.next=Rm),r.error===void 0&&(r.error=Rm),r.complete===void 0&&(r.complete=Rm);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(i){typeof console<"u"&&console.error&&console.error(i)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function BR(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Rm(){}var ZL=14400*1e3;function Yn(n){return n&&n._delegate?n._delegate:n}function zo(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Lm(n){return(await fetch(n,{credentials:"include"})).ok}var pi=class{constructor(e,t,i){this.name=e,this.instanceFactory=t,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var ys="[DEFAULT]";var Om=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let i=new ko;if(this.instancesDeferred.set(t,i),this.isInitialized(t)||this.shouldAutoInitialize())try{let r=this.getOrInitializeService({instanceIdentifier:t});r&&i.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),i=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(zR(e))try{this.getOrInitializeService({instanceIdentifier:ys})}catch{}for(let[t,i]of this.instancesDeferred.entries()){let r=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:r});i.resolve(s)}catch{}}}}clearInstance(e=ys){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=ys){return this.instances.has(e)}getOptions(e=ys){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,i=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let r=this.getOrInitializeService({instanceIdentifier:i,options:t});for(let[s,o]of this.instancesDeferred.entries()){let a=this.normalizeInstanceIdentifier(s);i===a&&o.resolve(r)}return r}onInit(e,t){let i=this.normalizeInstanceIdentifier(t),r=this.onInitCallbacks.get(i)??new Set;r.add(e),this.onInitCallbacks.set(i,r);let s=this.instances.get(i);return s&&e(s,i),()=>{r.delete(e)}}invokeOnInitCallbacks(e,t){let i=this.onInitCallbacks.get(t);if(i)for(let r of i)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let i=this.instances.get(e);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:VR(e),options:t}),this.instances.set(e,i),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(i,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,i)}catch{}return i||null}normalizeInstanceIdentifier(e=ys){return this.component?this.component.multipleInstances?e:ys:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function VR(n){return n===ys?void 0:n}function zR(n){return n.instantiationMode==="EAGER"}var cd=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Om(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var wv;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(wv||(wv={}));var Tv;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(Tv||(Tv={}));var HR=[],yt;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(yt||(yt={}));var GR={debug:yt.DEBUG,verbose:yt.VERBOSE,info:yt.INFO,warn:yt.WARN,error:yt.ERROR,silent:yt.SILENT},WR=yt.INFO,qR={[yt.DEBUG]:"log",[yt.VERBOSE]:"log",[yt.INFO]:"info",[yt.WARN]:"warn",[yt.ERROR]:"error"},XR=(n,e,...t)=>{if(e<n.logLevel)return;let i=new Date().toISOString(),r=qR[e];if(r)console[r](`[${i}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Vr=class{constructor(e){this.name=e,this._logLevel=WR,this._logHandler=XR,this._userLogHandler=null,HR.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in yt))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?GR[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,yt.DEBUG,...e),this._logHandler(this,yt.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,yt.VERBOSE,...e),this._logHandler(this,yt.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,yt.INFO,...e),this._logHandler(this,yt.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,yt.WARN,...e),this._logHandler(this,yt.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,yt.ERROR,...e),this._logHandler(this,yt.ERROR,...e)}};var $R=(n,e)=>e.some(t=>n instanceof t),Av,Iv;function YR(){return Av||(Av=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function jR(){return Iv||(Iv=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Rv=new WeakMap,Fm=new WeakMap,Cv=new WeakMap,Um=new WeakMap,Bm=new WeakMap;function KR(n){let e=new Promise((t,i)=>{let r=()=>{n.removeEventListener("success",s),n.removeEventListener("error",o)},s=()=>{t(Wi(n.result)),r()},o=()=>{i(n.error),r()};n.addEventListener("success",s),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Rv.set(t,n)}).catch(()=>{}),Bm.set(e,n),e}function JR(n){if(Fm.has(n))return;let e=new Promise((t,i)=>{let r=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",o),n.removeEventListener("abort",o)},s=()=>{t(),r()},o=()=>{i(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",s),n.addEventListener("error",o),n.addEventListener("abort",o)});Fm.set(n,e)}var km={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Fm.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Cv.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Wi(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Pv(n){km=n(km)}function ZR(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let i=n.call(ld(this),e,...t);return Cv.set(i,e.sort?e.sort():[e]),Wi(i)}:jR().includes(n)?function(...e){return n.apply(ld(this),e),Wi(Rv.get(this))}:function(...e){return Wi(n.apply(ld(this),e))}}function QR(n){return typeof n=="function"?ZR(n):(n instanceof IDBTransaction&&JR(n),$R(n,YR())?new Proxy(n,km):n)}function Wi(n){if(n instanceof IDBRequest)return KR(n);if(Um.has(n))return Um.get(n);let e=QR(n);return e!==n&&(Um.set(n,e),Bm.set(e,n)),e}var ld=n=>Bm.get(n);function Dv(n,e,{blocked:t,upgrade:i,blocking:r,terminated:s}={}){let o=indexedDB.open(n,e),a=Wi(o);return i&&o.addEventListener("upgradeneeded",c=>{i(Wi(o.result),c.oldVersion,c.newVersion,Wi(o.transaction),c)}),t&&o.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),a.then(c=>{s&&c.addEventListener("close",()=>s()),r&&c.addEventListener("versionchange",l=>r(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}var e2=["get","getKey","getAll","getAllKeys","count"],t2=["put","add","delete","clear"],Vm=new Map;function Nv(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Vm.get(e))return Vm.get(e);let t=e.replace(/FromIndex$/,""),i=e!==t,r=t2.includes(t);if(!(t in(i?IDBIndex:IDBObjectStore).prototype)||!(r||e2.includes(t)))return;let s=async function(o,...a){let c=this.transaction(o,r?"readwrite":"readonly"),l=c.store;return i&&(l=l.index(a.shift())),(await Promise.all([l[t](...a),r&&c.done]))[0]};return Vm.set(e,s),s}Pv(n=>({...n,get:(e,t,i)=>Nv(e,t)||n.get(e,t,i),has:(e,t)=>!!Nv(e,t)||n.has(e,t)}));var Hm=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(n2(t)){let i=t.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(t=>t).join(" ")}};function n2(n){return n.getComponent()?.type==="VERSION"}var Gm="@firebase/app",Lv="0.16.8";var qi=new Vr("@firebase/app"),i2="@firebase/app-compat",r2="@firebase/analytics-compat",s2="@firebase/analytics",o2="@firebase/app-check-compat",a2="@firebase/app-check",c2="@firebase/auth",l2="@firebase/auth-compat",u2="@firebase/crashlytics",h2="@firebase/database",d2="@firebase/data-connect",f2="@firebase/database-compat",p2="@firebase/functions",m2="@firebase/functions-compat",g2="@firebase/installations",_2="@firebase/installations-compat",y2="@firebase/messaging",x2="@firebase/messaging-compat",v2="@firebase/performance",b2="@firebase/performance-compat",S2="@firebase/remote-config",E2="@firebase/remote-config-compat",M2="@firebase/storage",w2="@firebase/storage-compat",T2="@firebase/firestore",A2="@firebase/ai",I2="@firebase/firestore-compat",R2="firebase",C2="13.5.0";var Wm="[DEFAULT]",P2={[Gm]:"fire-core",[i2]:"fire-core-compat",[s2]:"fire-analytics",[r2]:"fire-analytics-compat",[a2]:"fire-app-check",[o2]:"fire-app-check-compat",[c2]:"fire-auth",[l2]:"fire-auth-compat",[u2]:"fire-cls",[h2]:"fire-rtdb",[d2]:"fire-data-connect",[f2]:"fire-rtdb-compat",[p2]:"fire-fn",[m2]:"fire-fn-compat",[g2]:"fire-iid",[_2]:"fire-iid-compat",[y2]:"fire-fcm",[x2]:"fire-fcm-compat",[v2]:"fire-perf",[b2]:"fire-perf-compat",[S2]:"fire-rc",[E2]:"fire-rc-compat",[M2]:"fire-gcs",[w2]:"fire-gcs-compat",[T2]:"fire-fst",[I2]:"fire-fst-compat",[A2]:"fire-vertex","fire-js":"fire-js",[R2]:"fire-js-all"};var hd=new Map,N2=new Map,qm=new Map;function Ov(n,e){try{n.container.addComponent(e)}catch(t){qi.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function zr(n){let e=n.name;if(qm.has(e))return qi.debug(`There were multiple attempts to register component ${e}.`),!1;qm.set(e,n);for(let t of hd.values())Ov(t,n);for(let t of N2.values())Ov(t,n);return!0}function dd(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function mi(n){return n==null?!1:n.settings!==void 0}var D2={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},dr=new ur("app","Firebase",D2);var Xm=class{constructor(e,t,i){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new pi("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw dr.create("app-deleted",{appName:this._name})}};var Ho=C2;function Km(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let i={name:Wm,automaticDataCollectionEnabled:!0,...e},r=i.name;if(typeof r!="string"||!r)throw dr.create("bad-app-name",{appName:String(r)});if(t||(t=Dm()),!t)throw dr.create("no-options");let s=hd.get(r);if(s)if(hr(t,s.options)){if(hr(i,s.config))return s;throw dr.create("duplicate-app",{appName:r,mismatchedParam:"config",oldValue:JSON.stringify(s.config),newValue:JSON.stringify(i)})}else throw dr.create("duplicate-app",{appName:r,mismatchedParam:"options",oldValue:JSON.stringify(s.options),newValue:JSON.stringify(t)});let o=new cd(r);for(let c of qm.values())o.addComponent(c);let a=new Xm(t,i,o);return hd.set(r,a),a}function Jm(n=Wm){let e=hd.get(n);if(!e&&n===Wm&&Dm())return Km();if(!e)throw dr.create("no-app",{appName:n});return e}function Ri(n,e,t){let i=P2[n]??n;t&&(i+=`-${t}`);let r=i.match(/\s|\//),s=e.match(/\s|\//);if(r||s){let o=[`Unable to register library "${i}" with version "${e}":`];r&&o.push(`library name "${i}" contains illegal characters (whitespace or "/")`),r&&s&&o.push("and"),s&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),qi.warn(o.join(" "));return}zr(new pi(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var L2="firebase-heartbeat-database",O2=1,Dc="firebase-heartbeat-store",zm=null;function Bv(){return zm||(zm=Dv(L2,O2,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Dc)}catch(t){console.warn(t)}}}}).catch(n=>{throw dr.create("idb-open",{originalErrorMessage:n.message})})),zm}async function U2(n){try{let t=(await Bv()).transaction(Dc),i=await t.objectStore(Dc).get(Vv(n));return await t.done,i}catch(e){if(e instanceof Xn)qi.warn(e.message);else{let t=dr.create("idb-get",{originalErrorMessage:e?.message});qi.warn(t.message)}}}async function Uv(n,e){try{let i=(await Bv()).transaction(Dc,"readwrite");await i.objectStore(Dc).put(e,Vv(n)),await i.done}catch(t){if(t instanceof Xn)qi.warn(t.message);else{let i=dr.create("idb-set",{originalErrorMessage:t?.message});qi.warn(i.message)}}}function Vv(n){return`${n.name}!${n.options.appId}`}var F2=1024,k2=30,$m=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Ym(t),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Fv();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(r=>r.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:t}),this._heartbeatsCache.heartbeats.length>k2){let r=V2(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(r,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){qi.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=Fv(),{heartbeatsToSend:t,unsentEntries:i}=B2(this._heartbeatsCache.heartbeats),r=Nc(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(e){return qi.warn(e),""}}};function Fv(){return new Date().toISOString().substring(0,10)}function B2(n,e=F2){let t=[],i=n.slice();for(let r of n){let s=t.find(o=>o.agent===r.agent);if(s){if(s.dates.push(r.date),kv(t)>e){s.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),kv(t)>e){t.pop();break}i=i.slice(1)}return{heartbeatsToSend:t,unsentEntries:i}}var Ym=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Sv()?Ev().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await U2(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let i=await this.read();return Uv(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let i=await this.read();return Uv(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function kv(n){return Nc(JSON.stringify({version:2,heartbeats:n})).length}function V2(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let i=1;i<n.length;i++)n[i].date<t&&(t=n[i].date,e=i);return e}function z2(n){zr(new pi("platform-logger",e=>new Hm(e),"PRIVATE")),zr(new pi("heartbeat",e=>new $m(e),"PRIVATE")),Ri(Gm,Lv,n),Ri(Gm,Lv,"esm2020"),Ri("fire-js","")}var jm="firebase-js-sdk-policy",H2=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],ud,zv=!1;function Hv(n){if(!H2.some(t=>n.startsWith(t)&&(n.length===t.length||n.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${n}`);return n}function G2(){if(ud===void 0){ud=null;let n=typeof window<"u"?window.trustedTypes:void 0;if(n?.createPolicy)try{ud=n.createPolicy(jm,{createScriptURL:Hv})}catch{zv=!0}}return ud}function Gv(n,e){Hv(e);let t=G2();if(t){n.src=t.createScriptURL(e);return}try{n.src=e}catch(i){throw zv&&qi.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${jm}" Trusted Types policy. To fix this, add "${jm}" to the trusted-types directive of the page's Content-Security-Policy.`),i}}z2("");var W2="firebase",q2="13.5.1";Ri(W2,q2,"app");function ob(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var ab=ob,cb=new ur("auth","Firebase",ob());var gd=new Vr("@firebase/auth");function Uc(n,...e){gd.logLevel<=yt.WARN&&gd.warn(`Auth (${Ho}): ${n}`,...e)}function pd(n,...e){gd.logLevel<=yt.ERROR&&gd.error(`Auth (${Ho}): ${n}`,...e)}function Gr(n,...e){throw S0(n,...e)}function vs(n,...e){return S0(n,...e)}function _d(n,e,t){let i={...ab(),[e]:t};return new ur("auth","Firebase",i).create(e,{appName:n.name})}function bs(n){return _d(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function S0(n,...e){if(typeof n!="string"){let t=e[0],i=[...e.slice(1)];return i[0]&&(i[0].appName=n.name),n._errorFactory.create(t,...i)}return cb.create(n,...e)}function We(n,e,...t){if(!n)throw S0(e,...t)}function Xi(n){let e="INTERNAL ASSERTION FAILED: "+n;throw pd(e),new Error(e)}function Hc(n,e){n||Xi(e)}function X2(){return Wv()==="http:"||Wv()==="https:"}function Wv(){return typeof self<"u"&&self.location?.protocol||null}function $2(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(X2()||xv()||"connection"in navigator)?navigator.onLine:!0}function Y2(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var Ss=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Hc(t>e,"Short delay should be less than long delay!"),this.isMobile=_v()||vv()}get(){return $2()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function j2(n,e){Hc(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var yd=class{static initialize(e,t,i){this.fetchImpl=e,t&&(this.headersImpl=t),i&&(this.responseImpl=i)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Xi("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Xi("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Xi("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var K2={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var J2=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Z2=new Ss(3e4,6e4),lb=new WeakMap;function Q2(n){return n instanceof Xn?lb.get(n):void 0}function an(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function Bn(n,e,t,i,r={}){return ub(n,r,async()=>{let s={},o={};i&&(e==="GET"?o=i:s={body:JSON.stringify(i)});let a=ad({...o,key:n.config.apiKey}).slice(1),c=await n._getAdditionalHeaders();c["Content-Type"]="application/json",n.languageCode&&(c["X-Firebase-Locale"]=n.languageCode);let l={method:e,headers:c,...s};return yv()||(l.referrerPolicy="strict-origin-when-cross-origin"),n.emulatorConfig&&zo(n.emulatorConfig.host)&&(l.credentials="include"),yd.fetch()(await hb(n,n.config.apiHost,t,a),l)})}async function ub(n,e,t){n._canInitEmulator=!1;let i={...K2,...e};try{let r=new r0(n),s=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();let o=await s.json();if("needConfirmation"in o)throw Oc(n,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{let a=s.ok?o.errorMessage:o.error.message,[c,l]=a.split(" : "),u;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")u=Oc(n,"credential-already-in-use",o);else if(c==="EMAIL_EXISTS")u=Oc(n,"email-already-in-use",o);else if(c==="USER_DISABLED")u=Oc(n,"user-disabled",o);else{let h=i[c]||c.toLowerCase().replace(/[_\s]+/g,"-");u=l?_d(n,h,l):vs(n,h)}throw s.ok||lb.set(u,s.status),u}}catch(r){if(r instanceof Xn)throw r;Gr(n,"network-request-failed",{message:String(r)})}}async function Wr(n,e,t,i,r={}){let s=await Bn(n,e,t,i,r);return"mfaPendingCredential"in s&&Gr(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function hb(n,e,t,i){let r=`${e}${t}?${i}`,s=n,o=s.config.emulator?j2(n.config,r):`${n.config.apiScheme}://${r}`;return J2.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(o).toString():o}function eC(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var r0=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,i)=>{this.timer=setTimeout(()=>i(vs(this.auth,"network-request-failed")),Z2.get())})}};function Oc(n,e,t){let i={appName:n.name};t.email&&(i.email=t.email),t.phoneNumber&&(i.phoneNumber=t.phoneNumber);let r=vs(n,e,i);return r.customData._tokenResponse=t,r}function qv(n){return n!==void 0&&n.enterprise!==void 0}var xd=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return eC(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function db(n,e){return Bn(n,"GET","/v2/recaptchaConfig",an(n,e))}async function tC(n,e){return Bn(n,"POST","/v1/accounts:delete",e)}async function vd(n,e){return Bn(n,"POST","/v1/accounts:lookup",e)}function Fc(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function fb(n,e=!1){let t=Yn(n),i=await t.getIdToken(e),r=E0(i);We(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");let s=typeof r.firebase=="object"?r.firebase:void 0,o=s?.sign_in_provider;return{claims:r,token:i,authTime:Fc(Zm(r.auth_time)),issuedAtTime:Fc(Zm(r.iat)),expirationTime:Fc(Zm(r.exp)),signInProvider:o||null,signInSecondFactor:s?.sign_in_second_factor||null}}function Zm(n){return Number(n)*1e3}function E0(n){let[e,t,i]=n.split(".");if(e===void 0||t===void 0||i===void 0)return pd("JWT malformed, contained fewer than 3 sections"),null;try{let r=od(t);return r?JSON.parse(r):(pd("Failed to decode base64 JWT payload"),null)}catch(r){return pd("Caught error parsing JWT payload as JSON",r?.toString()),null}}function Xv(n){let e=E0(n);return We(e,"internal-error"),We(typeof e.exp<"u","internal-error"),We(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Gc(n,e,t=!1){if(t)return e;try{return await e}catch(i){throw M0(i)&&n.auth.currentUser===n&&await n.auth.signOut(),i}}function M0(n){return n instanceof Xn?n.code==="auth/user-disabled"||n.code==="auth/user-token-expired":!1}var s0=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let i=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let i=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},i)}isRetryableError(e){if(M0(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let i=Q2(e);return i!==void 0&&(i===429||i>=500&&i<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};var Wc=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Fc(this.lastLoginAt),this.creationTime=Fc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function bd(n){let e=n.auth,t=await n.getIdToken(),i=await Gc(n,vd(e,{idToken:t}));We(i?.users.length,e,"internal-error");let r=i.users[0];n._notifyReloadListener(r);let s=r.providerUserInfo?.length?mb(r.providerUserInfo):[],o=nC(n.providerData,s),a=n.isAnonymous,c=!(n.email&&r.passwordHash)&&!o?.length,l=a?c:!1,u={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:o,metadata:new Wc(r.createdAt,r.lastLoginAt),isAnonymous:l};Object.assign(n,u)}async function pb(n){let e=Yn(n);await bd(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function nC(n,e){return[...n.filter(i=>!e.some(r=>r.providerId===i.providerId)),...e]}function mb(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}async function iC(n,e){let t=await ub(n,{},async()=>{let i=ad({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:s}=n.config,o=await hb(n,r,"/v1/token",`key=${s}`),a=await n._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:a,body:i};return n.emulatorConfig&&zo(n.emulatorConfig.host)&&(c.credentials="include"),yd.fetch()(o,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function rC(n,e){return Bn(n,"POST","/v2/accounts:revokeToken",an(n,e))}var kc=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){We(e.idToken,"internal-error"),We(typeof e.idToken<"u","internal-error"),We(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Xv(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){We(e.length!==0,"internal-error");let t=Xv(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(We(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:i,refreshToken:r,expiresIn:s}=await iC(e,t);this.updateTokensAndExpiration(i,r,Number(s))}updateTokensAndExpiration(e,t,i){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+i*1e3}static fromJSON(e,t){let{refreshToken:i,accessToken:r,expirationTime:s}=t,o=new n;return i&&(We(typeof i=="string","internal-error",{appName:e}),o.refreshToken=i),r&&(We(typeof r=="string","internal-error",{appName:e}),o.accessToken=r),s&&(We(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return Xi("not implemented")}};function Hr(n,e){We(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var fr=class n{constructor({uid:e,auth:t,stsTokenManager:i,...r}){this.providerId="firebase",this.proactiveRefresh=new s0(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new Wc(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){let t=await Gc(this,this.stsTokenManager.getToken(this.auth,e));if(We(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(i){Uc(`Failed to persist refreshed token: ${i}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return fb(this,e)}reload(){return pb(this)}_assign(e){this!==e&&(We(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){We(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let i=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),i=!0),t&&await bd(this),await this.auth._persistUserIfCurrent(this),i&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(mi(this.auth.app))return Promise.reject(bs(this.auth));let e=await this.getIdToken();return await Gc(this,tC(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let i=t.displayName??void 0,r=t.email??void 0,s=t.phoneNumber??void 0,o=t.photoURL??void 0,a=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,u=t.lastLoginAt??void 0,{uid:h,emailVerified:d,isAnonymous:m,providerData:g,stsTokenManager:x}=t;We(h&&x,e,"internal-error");let _=kc.fromJSON(this.name,x);We(typeof h=="string",e,"internal-error"),Hr(i,e.name),Hr(r,e.name),We(typeof d=="boolean",e,"internal-error"),We(typeof m=="boolean",e,"internal-error"),Hr(s,e.name),Hr(o,e.name),Hr(a,e.name),Hr(c,e.name),Hr(l,e.name),Hr(u,e.name);let f=new n({uid:h,auth:e,email:r,emailVerified:d,displayName:i,isAnonymous:m,photoURL:o,phoneNumber:s,tenantId:a,stsTokenManager:_,createdAt:l,lastLoginAt:u});return g&&Array.isArray(g)&&(f.providerData=g.map(b=>({...b}))),c&&(f._redirectEventId=c),f}static async _fromIdTokenResponse(e,t,i=!1){let r=new kc;r.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:i});return await bd(s),s}static async _fromGetAccountInfoResponse(e,t,i){let r=t.users[0];We(r.localId!==void 0,"internal-error");let s=r.providerUserInfo!==void 0?mb(r.providerUserInfo):[],o=!(r.email&&r.passwordHash)&&!s?.length,a=new kc;a.updateFromIdToken(i);let c=new n({uid:r.localId,auth:e,stsTokenManager:a,isAnonymous:o}),l={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:s,metadata:new Wc(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!s?.length};return Object.assign(c,l),c}};var $v=new Map;function xs(n){Hc(n instanceof Function,"Expected a class definition");let e=$v.get(n);return e?(Hc(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,$v.set(n,e),e)}var Sd=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Sd.type="NONE";var o0=Sd;function Qm(n,e,t){return`firebase:${n}:${e}:${t}`}var Bc=class n{constructor(e,t,i,r=null){this.persistence=e,this.auth=t,this.userKey=i;let{config:s,name:o}=this.auth;this.fullUserKey=Qm(this.userKey,s.apiKey,o),this.fullPersistenceKey=Qm("persistence",s.apiKey,o),this.initialUser=r,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),r=>typeof r=="object"&&r!==null&&r.uid===e.uid);if(t.persisted)return{persisted:!0};let i=t.existingValue??null;if(!i||typeof i!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:fr._fromJSON(this.auth,i)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await vd(this.auth,{idToken:e}).catch(()=>{});return t?fr._fromGetAccountInfoResponse(this.auth,t,e):null}return fr._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,i="authUser"){if(!t.length)return new n(xs(o0),e,i);let r=Qm(i,e.config.apiKey,e.name),s=null,o=null,a=new Set;for(let g of t){let x=null;try{x=await g._get(r)}catch{a.add(g);continue}if(x)try{let _;if(typeof x=="string"){let f=await vd(e,{idToken:x}).catch(()=>{});if(!f)break;_=await fr._fromGetAccountInfoResponse(e,f,x)}else _=fr._fromJSON(e,x);s=_,o=g;break}catch{}}let c=new Set,l=(await Promise.all(t.map(async g=>{try{if(g._probeAvailability){let{available:x,timedOut:_}=await g._probeAvailability();if(x)return g;_&&(a.add(g),c.add(g));return}if(await g._isAvailable())return g}catch{return}}))).filter(g=>g),u=l[0]||xs(o0),h=null;o&&s&&(o!==u&&(h=s),u=o);let d=c.has(u)?s:null,m=l.filter(g=>g._shouldAllowMigration);return!u._shouldAllowMigration||!m.length&&!c.has(u)?new n(u,e,i,d):(c.has(u)||(u=m[0],h&&await u._set(r,h.toJSON())),await Promise.all(t.map(async g=>{if(g!==u&&!a.has(g))try{await g._remove(r)}catch{}})),new n(u,e,i,d))}};function Yv(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(gb(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(sC(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(yb(e))return"Blackberry";if(xb(e))return"Webos";if(oC(e))return"Safari";if((e.includes("chrome/")||aC(e))&&!e.includes("edge/"))return"Chrome";if(_b(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,i=n.match(t);if(i?.length===2)return i[1]}return"Other"}function sC(n=$n()){return/firefox\//i.test(n)}function oC(n=$n()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function aC(n=$n()){return/crios\//i.test(n)}function gb(n=$n()){return/iemobile/i.test(n)}function _b(n=$n()){return/android/i.test(n)}function yb(n=$n()){return/blackberry/i.test(n)}function xb(n=$n()){return/webos/i.test(n)}function cC(n=$n()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function lC(){return bv()&&document.documentMode===10}function uC(n=$n()){return cC(n)||_b(n)||xb(n)||yb(n)||/windows phone/i.test(n)||gb(n)}function vb(n,e=[]){let t;switch(n){case"Browser":t=Yv($n());break;case"Worker":t=`${Yv($n())}-${n}`;break;default:t=n}let i=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Ho}/${i}`}var a0=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let i=s=>new Promise((o,a)=>{try{let c=e(s);o(c)}catch(c){a(c)}});i.onAbort=t,this.queue.push(i);let r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let i of this.queue)await i(e),i.onAbort&&t.push(i.onAbort)}catch(i){t.reverse();for(let r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:i?.message})}}};async function hC(n,e={}){return Bn(n,"GET","/v2/passwordPolicy",an(n,e))}var dC=6,c0=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??dC,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let i=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;i&&(t.meetsMinPasswordLength=e.length>=i),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let i;for(let r=0;r<e.length;r++)i=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,i>="a"&&i<="z",i>="A"&&i<="Z",i>="0"&&i<="9",this.allowedNonAlphanumericCharacters.includes(i))}updatePasswordCharacterOptionsStatuses(e,t,i,r,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=i)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var l0=class{constructor(e,t,i,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=i,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Ed(this),this.idTokenSubscription=new Ed(this),this.beforeStateQueue=new a0(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=cb,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=xs(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Bc.create(this,e)}catch(i){Uc(`Failed to initialize persistence: ${i}`),this.persistenceManager=await Bc.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(i){Uc(`Failed to initialize current user: ${i}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let i=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){i!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&We(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await vd(this,{idToken:e}),i=await fr._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(i)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(mi(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),i=t?JSON.stringify(t.toJSON()):null,r=t,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=this.redirectUser?._redirectEventId,a=r?._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===a)&&c?.user&&(r=c.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r,r===t?i:null):this.directlySetCurrentUser(null)}return We(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r,!1,r===t):this.reloadAndSetCurrentUserOrClear(r,r===t?i:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await bd(e)}catch(s){if(M0(s))return this.directlySetCurrentUser(null)}let i=t!==null,r=i&&JSON.stringify(e.toJSON())===t;return!i||r?this.directlySetCurrentUser(e,!1,r):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=Y2()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(mi(this.app))return Promise.reject(bs(this));let t=e?Yn(e):null;return t&&We(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&We(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return mi(this.app)?Promise.reject(bs(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return mi(this.app)?Promise.reject(bs(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(xs(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await hC(this),t=new c0(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ur("auth","Firebase",e())}onAuthStateChanged(e,t,i){return this.registerStateListener(this.authStateSubscription,e,t,i)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,i){return this.registerStateListener(this.idTokenSubscription,e,t,i)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let i=this.onAuthStateChanged(()=>{i(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),i={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(i.tenantId=this.tenantId),await rC(this,i)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let i=await this.getOrInitRedirectPersistenceManager(t);return e===null?i.removeCurrentUser():i.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&xs(e)||this._popupRedirectResolver;We(t,this,"argument-error"),this.redirectPersistenceManager=await Bc.create(this,[xs(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(i){let r=i?.message||String(i),s=_d(this,"internal-error",`An internal AuthError has occurred: ${r}`);throw s.customData={originalError:i},s}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let i=t.storedUser??null;i&&We(this.tenantId===i.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(i,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,i,r){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),o=!1,a=this._isInitialized?Promise.resolve():this._initializationPromise;if(We(a,this,"internal-error"),a.then(()=>{o||s(this.currentUser)}).catch(c=>{if(!o)if(typeof t!="function"&&t.error)t.error(c);else if(i)i(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,i,r);return()=>{o=!0,c()}}else{let c=e.addObserver(t);return()=>{o=!0,c()}}}async directlySetCurrentUser(e,t=!1,i=!1){let r=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||i)&&r(),this.persistenceManager&&!i)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(s){let o=s?.message||String(s),a=_d(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw a.customData={originalError:s},a}if(t&&!i){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}r()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return We(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=vb(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let i=await this._getAppCheckToken();return i&&(e["X-Firebase-AppCheck"]=i),e}async _getAppCheckToken(){if(mi(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Uc(`Error while retrieving App Check token: ${e.error}`),e?.token}};function el(n){return Yn(n)}var Ed=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Mv(t=>this.observer=t)}get next(){return We(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var w0={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function fC(n){w0=n}function pC(n){return w0.loadJS(n)}function mC(){return w0.recaptchaEnterpriseScript}function gC(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var u0=class{constructor(){this.enterprise=new h0}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},h0=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var _C="recaptcha-enterprise",Vc="NO_RECAPTCHA",jv="onFirebaseAuthREInstanceReady",qc=class n{constructor(e){this.type=_C,this.auth=el(e)}async verify(e="verify",t=!1){async function i(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,a)=>{db(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{let l=new xd(c);return s.tenantId==null?s._agentRecaptchaConfig=l:s._tenantRecaptchaConfigs[s.tenantId]=l,o(l.siteKey)}}).catch(c=>{a(c)})})}function r(s,o,a){let c=window.grecaptcha;qv(c)?c.enterprise.ready(()=>{c.enterprise.execute(s,{action:e}).then(l=>{o(l)}).catch(()=>{o(Vc)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new u0().execute("siteKey",{action:"verify"}):new Promise((s,o)=>{i(this.auth).then(async a=>{if(!t&&qv(window.grecaptcha)&&n.scriptInjectionDeferred)await n.scriptInjectionDeferred.promise,r(a,s,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=mC();c.length!==0&&(c+=a+`&onload=${jv}`),n.scriptInjectionDeferred=new ko,window[jv]=()=>{n.scriptInjectionDeferred?.resolve()},pC(c).then(()=>n.scriptInjectionDeferred?.promise).then(()=>{r(a,s,o)}).catch(l=>{o(l)})}}).catch(a=>{o(a)})})}};qc.scriptInjectionDeferred=null;async function Lc(n,e,t,i=!1,r=!1){let s=new qc(n),o;if(r)o=Vc;else try{o=await s.verify(t)}catch{o=await s.verify(t,!0)}let a={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){let c=a.phoneEnrollmentInfo.phoneNumber,l=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){let c=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return i?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function zc(n,e,t,i,r){if(r==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await Lc(n,e,t,t==="getOobCode");return i(n,s)}else return i(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let o=await Lc(n,e,t,t==="getOobCode");return i(n,o)}else return Promise.reject(s)});else if(r==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let s=await Lc(n,e,t);return i(n,s).catch(async o=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(o.code==="auth/missing-recaptcha-token"||o.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let a=await Lc(n,e,t,!1,!0);return i(n,a)}return Promise.reject(o)})}else{let s=await Lc(n,e,t,!1,!0);return i(n,s)}else return Promise.reject(r+" provider is not supported.")}async function yC(n){let e=el(n),t=await db(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),i=new xd(t);e.tenantId==null?e._agentRecaptchaConfig=i:e._tenantRecaptchaConfigs[e.tenantId]=i,i.isAnyProviderEnabled()&&new qc(e).verify().catch(()=>{})}function T0(n,e){let t=dd(n,"auth");if(t.isInitialized()){let r=t.getImmediate(),s=t.getOptions();if(hr(s,e??{}))return r;Gr(r,"already-initialized")}return t.initialize({options:e})}function xC(n,e){let t=e?.persistence||[],i=(Array.isArray(t)?t:[t]).map(xs);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(i,e?.popupRedirectResolver)}var Es=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Xi("not implemented")}_getIdTokenResponse(e){return Xi("not implemented")}_linkToIdToken(e,t){return Xi("not implemented")}_getReauthenticationResolver(e){return Xi("not implemented")}};async function vC(n,e){return Bn(n,"POST","/v1/accounts:signUp",e)}async function bC(n,e){return Wr(n,"POST","/v1/accounts:signInWithPassword",an(n,e))}async function SC(n,e){return Wr(n,"POST","/v1/accounts:signInWithEmailLink",an(n,e))}async function EC(n,e){return Wr(n,"POST","/v1/accounts:signInWithEmailLink",an(n,e))}var Xc=class n extends Es{constructor(e,t,i,r=null){super("password",i),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,i=null){return new n(e,t,"emailLink",i)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return zc(e,t,"signInWithPassword",bC,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return SC(e,{email:this._email,oobCode:this._password});default:Gr(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let i={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return zc(e,i,"signUpPassword",vC,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return EC(e,{idToken:t,email:this._email,oobCode:this._password});default:Gr(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function Go(n,e){return Wr(n,"POST","/v1/accounts:signInWithIdp",an(n,e))}var MC="http://localhost",Ms=class n extends Es{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Gr("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:i,signInMethod:r,...s}=t;if(!i||!r)return null;let o=new n(i,r);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return Go(e,t)}_linkToIdToken(e,t){let i=this.buildRequest();return i.idToken=t,Go(e,i)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Go(e,t)}buildRequest(){let e={requestUri:MC,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=ad(t)}return e}};async function Kv(n,e){return Bn(n,"POST","/v1/accounts:sendVerificationCode",an(n,e))}async function wC(n,e){return Wr(n,"POST","/v1/accounts:signInWithPhoneNumber",an(n,e))}async function TC(n,e){let t=await Wr(n,"POST","/v1/accounts:signInWithPhoneNumber",an(n,e));if(t.temporaryProof)throw Oc(n,"account-exists-with-different-credential",t);return t}var AC={USER_NOT_FOUND:"user-not-found"};async function IC(n,e){let t={...e,operation:"REAUTH"};return Wr(n,"POST","/v1/accounts:signInWithPhoneNumber",an(n,t),AC)}var $c=class n extends Es{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return wC(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return TC(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return IC(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:i,verificationCode:r}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:i,code:r}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:i,phoneNumber:r,temporaryProof:s}=e;return!i&&!t&&!r&&!s?null:new n({verificationId:t,verificationCode:i,phoneNumber:r,temporaryProof:s})}};function RC(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function CC(n){let e=Bo(Vo(n)).link,t=e?Bo(Vo(e)).deep_link_id:null,i=Bo(Vo(n)).deep_link_id;return(i?Bo(Vo(i)).link:null)||i||t||e||n}var Md=class n{constructor(e){let t=Bo(Vo(e)),i=t.apiKey??null,r=t.oobCode??null,s=RC(t.mode??null);We(i&&r&&s,"argument-error"),this.apiKey=i,this.operation=s,this.code=r,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=CC(e);try{return new n(t)}catch{return null}}};var qo=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Xc._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let i=Md.parseLink(t);return We(i,"argument-error"),Xc._fromEmailAndCode(e,i.code,i.tenantId)}};qo.PROVIDER_ID="password";qo.EMAIL_PASSWORD_SIGN_IN_METHOD="password";qo.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var d0=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var Xo=class extends d0{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var Yc=class n extends Xo{constructor(){super("facebook.com")}static credential(e){return Ms._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Yc.FACEBOOK_SIGN_IN_METHOD="facebook.com";Yc.PROVIDER_ID="facebook.com";var jc=class n extends Xo{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Ms._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:i}=e;if(!t&&!i)return null;try{return n.credential(t,i)}catch{return null}}};jc.GOOGLE_SIGN_IN_METHOD="google.com";jc.PROVIDER_ID="google.com";var Kc=class n extends Xo{constructor(){super("github.com")}static credential(e){return Ms._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Kc.GITHUB_SIGN_IN_METHOD="github.com";Kc.PROVIDER_ID="github.com";var Jc=class n extends Xo{constructor(){super("twitter.com")}static credential(e,t){return Ms._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:i}=e;if(!t||!i)return null;try{return n.credential(t,i)}catch{return null}}};Jc.TWITTER_SIGN_IN_METHOD="twitter.com";Jc.PROVIDER_ID="twitter.com";async function PC(n,e){return Wr(n,"POST","/v1/accounts:signUp",an(n,e))}var ws=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,i,r=!1){let s=await fr._fromIdTokenResponse(e,i,r),o=Jv(i);return new n({user:s,providerId:o,_tokenResponse:i,operationType:t})}static async _forOperation(e,t,i){await e._updateTokensIfNecessary(i,!0);let r=Jv(i);return new n({user:e,providerId:r,_tokenResponse:i,operationType:t})}};function Jv(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}async function A0(n){if(mi(n.app))return Promise.reject(bs(n));let e=el(n);if(await e._initializationPromise,e.currentUser?.isAnonymous)return new ws({user:e.currentUser,providerId:null,operationType:"signIn"});let t=await PC(e,{returnSecureToken:!0}),i=await ws._fromIdTokenResponse(e,"signIn",t,!0);return await e._updateCurrentUser(i.user),i}var f0=class n extends Xn{constructor(e,t,i,r){super(t.code,t.message),this.operationType=i,this.user=r,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:i}}static _fromErrorAndOperation(e,t,i,r){return new n(e,t,i,r)}};function bb(n,e,t,i){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?f0._fromErrorAndOperation(n,s,e,i):s})}async function NC(n,e,t=!1){let i=await Gc(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return ws._forOperation(n,"link",i)}async function DC(n,e,t=!1){let{auth:i}=n;if(mi(i.app))return Promise.reject(bs(i));let r="reauthenticate";try{let s=await Gc(n,bb(i,r,e,n),t);We(s.idToken,i,"internal-error");let o=E0(s.idToken);We(o,i,"internal-error");let{sub:a}=o;return We(n.uid===a,i,"user-mismatch"),ws._forOperation(n,r,s)}catch(s){throw s?.code==="auth/user-not-found"&&Gr(i,"user-mismatch"),s}}async function LC(n,e,t=!1){if(mi(n.app))return Promise.reject(bs(n));let i="signIn",r=await bb(n,i,e),s=await ws._fromIdTokenResponse(n,i,r);return t||await n._updateCurrentUser(s.user),s}function Zv(n,e){return Bn(n,"POST","/v2/accounts/mfaEnrollment:start",an(n,e))}function OC(n,e){return Bn(n,"POST","/v2/accounts/mfaEnrollment:finalize",an(n,e))}function UC(n,e){return Bn(n,"POST","/v2/accounts/mfaEnrollment:start",an(n,e))}function FC(n,e){return Bn(n,"POST","/v2/accounts/mfaEnrollment:finalize",an(n,e))}var wd="__sak";var Td=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(wd,"1"),this.storage.removeItem(wd),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var kC=1e3,BC=10,Ad=class extends Td{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=uC(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let i=this.storage.getItem(t),r=this.localCache[t];i!==r&&e(t,r,i)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}let i=e.key;t?this.detachListener():this.stopPolling();let r=()=>{let o=this.storage.getItem(i);!t&&this.localCache[i]===o||this.notifyListeners(i,o)},s=this.storage.getItem(i);lC()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,BC):r()}notifyListeners(e,t){this.localCache[e]=t;let i=this.listeners[e];if(i)for(let r of Array.from(i))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,i)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:i}),!0)})},kC)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Ad.type="LOCAL";var I0=Ad;var VC=1e3;function e0(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function t0(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var p0=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=t0(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:e0(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let i=t0(e);document.cookie=`${i}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let i=t0(e);if(window.cookieStore){let a=(l=>{let u=l.changed.find(d=>d.name===i);u&&t(u.value),l.deleted.find(d=>d.name===i)&&t(null)}),c=()=>window.cookieStore.removeEventListener("change",a);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",a)}let r=e0(i),s=setInterval(()=>{let a=e0(i);a!==r&&(t(a),r=a)},VC),o=()=>clearInterval(s);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let i=this.listenerUnsubscribes.get(t);i&&(i(),this.listenerUnsubscribes.delete(t))}};p0.type="COOKIE";var m0=class extends Td{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};m0.type="SESSION";function zC(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Id=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;let i=new n(e);return this.receivers.push(i),i}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:i,eventType:r,data:s}=t.data,o=this.handlersMap[r];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:i,eventType:r});let a=Array.from(o).map(async l=>l(t.origin,s)),c=await zC(a);t.ports[0].postMessage({status:"done",eventId:i,eventType:r,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Id.receivers=[];function Sb(n="",e=10){let t="";for(let i=0;i<e;i++)t+=Math.floor(Math.random()*10);return n+t}var g0=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,i=50){let r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let s,o;return new Promise((a,c)=>{let l=Sb("",20);r.port1.start();let u=setTimeout(()=>{c(new Error("unsupported_event"))},i);o={messageChannel:r,onMessage(h){let d=h;if(d.data.eventId===l)switch(d.data.status){case"ack":clearTimeout(u),s=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),a(d.data.response);break;default:clearTimeout(u),clearTimeout(s),c(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[r.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};function Qv(){return window}function Eb(){return typeof Qv().WorkerGlobalScope<"u"&&typeof Qv().importScripts=="function"}async function HC(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function GC(){return navigator?.serviceWorker?.controller||null}function WC(){return Eb()?self:null}var Mb="firebaseLocalStorageDb",qC=1,$o="firebaseLocalStorage",Rd="fbase_key",eb="firebase:auth:idb",XC=800,$C=3,tb=800,tl=2500,Wo="DB_TIMEOUT",Ts=class{constructor(e){this.request=e}toPromise(e=tl){return new Promise((t,i)=>{let r=!1,s=setTimeout(()=>{if(!r){r=!0;try{this.request.transaction?.abort()}catch{}i(new Error(Wo))}},e);this.request.addEventListener("success",()=>{r||(r=!0,clearTimeout(s),t(this.request.result))}),this.request.addEventListener("error",()=>{r||(r=!0,clearTimeout(s),i(this.request.error))})})}};function Od(n,e){return n.transaction([$o],e?"readwrite":"readonly").objectStore($o)}function YC(){let n=indexedDB.deleteDatabase(Mb);return new Ts(n).toPromise()}function wb(){let n=indexedDB.open(Mb,qC);return new Promise((e,t)=>{let i=!1,r=setTimeout(()=>{i||(i=!0,t(new Error(Wo)))},tl);n.addEventListener("error",()=>{i||(i=!0,clearTimeout(r),t(n.error))}),n.addEventListener("upgradeneeded",()=>{let s=n.result;try{s.createObjectStore($o,{keyPath:Rd})}catch(o){i||(i=!0,clearTimeout(r),t(o))}}),n.addEventListener("success",async()=>{let s=n.result;if(i){s.close();return}if(clearTimeout(r),s.objectStoreNames.contains($o))i=!0,e(s);else{s.close();try{await YC();let o=await wb();i=!0,e(o)}catch(o){i||(i=!0,t(o))}}})})}async function jC(n,e,t,i=tl){let r=Od(n,!0).put({[Rd]:e,value:t});return new Ts(r).toPromise(i)}async function KC(n,e){let t=Od(n,!1).get(e),i=await new Ts(t).toPromise();return i===void 0?null:i.value}function JC(n,e,t=tl){let i=Od(n,!0).delete(e);return new Ts(i).toPromise(t)}function ZC(n){return n.error?n.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function nb(n,e){if(n===void 0)return!0;try{return JSON.stringify(n.value)!==JSON.stringify(e)}catch{return!0}}function n0(n,e,t,i=tl){let r=n.transaction([$o],"readwrite"),s=r.objectStore($o);return new Promise((o,a)=>{let c=!1,l=!1,u={changed:!0,skipped:!1,existingValue:null},h=setTimeout(()=>{if(!c){c=!0;try{r.abort()}catch{}a(new Error(Wo))}},i),d=g=>{c||(c=!0,clearTimeout(h),o(g))},m=g=>{c||(c=!0,clearTimeout(h),a(g))};try{r.addEventListener("complete",()=>{l&&d(u)}),r.addEventListener("error",()=>m(r.error??new Error("IndexedDB transaction error"))),r.addEventListener("abort",()=>m(ZC(r)));let g=s.get(e);g.addEventListener("error",()=>m(g.error)),g.addEventListener("success",()=>{if(!c)try{let x=g.result,_=x?.value??null,{request:f,changed:b}=t(s,x);if(!f){u={changed:!1,skipped:!0,existingValue:_},l=!0;return}u={changed:b,skipped:!1,existingValue:_},f.addEventListener("error",()=>m(f.error)),f.addEventListener("success",()=>{l=!0})}catch(x){try{r.abort()}catch{}m(x)}})}catch(g){m(g)}})}var _0=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=wb();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let i=0;for(;;){if(!t())return;let r,s=null;try{let o=this._openDb();return s=this.dbPromise,r=await o,t()?await e(r):void 0}catch(o){if(r)r.close(),s&&this.dbPromise===s&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===s){let c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(o instanceof Error&&o.message===Wo||!t()||i++>$C)throw o}}}async initializeServiceWorkerMessaging(){return Eb()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Id._getInstance(WC()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await HC(),!this.activeServiceWorker)return;this.sender=new g0(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||GC()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await jC(e,wd,"1",tb),await JC(e,wd,tb)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Wo}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let r=await this._withRetries(s=>n0(s,e,(o,a)=>({changed:nb(a,t),request:o.put({[Rd]:e,value:t})})));return this.localCache[e]=t,r})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,i){let r=await this._withPendingWrite(async()=>{let s=await this._withRetries(o=>n0(o,e,(a,c)=>{let l=c?.value??null;return i(l)?{changed:nb(c,t),request:a.put({[Rd]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=s.skipped?s.existingValue:t,s});return r.skipped?{persisted:!1,existingValue:r.existingValue}:(r.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(i=>KC(i,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Wo&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let i=await this._withRetries(r=>n0(r,e,(s,o)=>({changed:o!==void 0,request:s.delete(e)})));return delete this.localCache[e],i})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(s=>{let o=Od(s,!1).getAll();return new Ts(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let i=[],r=new Set;if(t.length!==0)for(let{fbase_key:s,value:o}of t)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(o)&&(this.notifyListeners(s,o),i.push(s));for(let s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),i.push(s));return i}catch(t){return!this.isClosing&&e===this.pollGeneration&&Uc(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let i=this.listeners[e];if(i)for(let r of Array.from(i))r(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(eb);return e.onmessage=t=>{let i=t.data?.key;typeof i=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,i)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(eb);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},XC)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};_0.type="LOCAL";function ib(n,e){return Bn(n,"POST","/v2/accounts/mfaSignIn:start",an(n,e))}function QC(n,e){return Bn(n,"POST","/v2/accounts/mfaSignIn:finalize",an(n,e))}function eP(n,e){return Bn(n,"POST","/v2/accounts/mfaSignIn:finalize",an(n,e))}var wO=gC("rcb"),TO=new Ss(3e4,6e4);var md="recaptcha";async function tP(n,e,t){if(!n._getRecaptchaConfig())try{await yC(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let r=i.session;if("phoneNumber"in i){We(r.type==="enroll",n,"internal-error");let s={idToken:r.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await zc(n,s,"mfaSmsEnrollment",async(l,u)=>{if(u.phoneEnrollmentInfo.captchaResponse===Vc){We(t?.type===md,l,"argument-error");let h=await i0(l,u,t);return Zv(l,h)}return Zv(l,u)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{We(r.type==="signin",n,"internal-error");let s=i.multiFactorHint?.uid||i.multiFactorUid;We(s,n,"missing-multi-factor-info");let o={mfaPendingCredential:r.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await zc(n,o,"mfaSmsSignIn",async(u,h)=>{if(h.phoneSignInInfo.captchaResponse===Vc){We(t?.type===md,u,"argument-error");let d=await i0(u,h,t);return ib(u,d)}return ib(u,h)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).phoneResponseInfo.sessionInfo}}else{let r={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await zc(n,r,"sendVerificationCode",async(c,l)=>{if(l.captchaResponse===Vc){We(t?.type===md,c,"argument-error");let u=await i0(c,l,t);return Kv(c,u)}return Kv(c,l)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t?._reset()}}async function i0(n,e,t){We(t.type===md,n,"argument-error");let i=await t.verify();We(typeof i=="string",n,"argument-error");let r={...e};if("phoneEnrollmentInfo"in r){let s=r.phoneEnrollmentInfo.phoneNumber,o=r.phoneEnrollmentInfo.captchaResponse,a=r.phoneEnrollmentInfo.clientType,c=r.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(r,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:i,captchaResponse:o,clientType:a,recaptchaVersion:c}}),r}else if("phoneSignInInfo"in r){let s=r.phoneSignInInfo.captchaResponse,o=r.phoneSignInInfo.clientType,a=r.phoneSignInInfo.recaptchaVersion;return Object.assign(r,{phoneSignInInfo:{recaptchaToken:i,captchaResponse:s,clientType:o,recaptchaVersion:a}}),r}else return Object.assign(r,{recaptchaToken:i}),r}var Zc=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=el(e)}verifyPhoneNumber(e,t){return tP(this.auth,e,Yn(t))}static credential(e,t){return $c._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:i}=e;return t&&i?$c._fromTokenResponse(t,i):null}};Zc.PROVIDER_ID="phone";Zc.PHONE_SIGN_IN_METHOD="phone";var Qc=class extends Es{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Go(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Go(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Go(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function nP(n){return LC(n.auth,new Qc(n),n.bypassAuthState)}function iP(n){let{auth:e,user:t}=n;return We(t,e,"internal-error"),DC(t,new Qc(n),n.bypassAuthState)}async function rP(n){let{auth:e,user:t}=n;return We(t,e,"internal-error"),NC(t,new Qc(n),n.bypassAuthState)}var y0=class{constructor(e,t,i,r,s=!1){this.auth=e,this.resolver=i,this.user=r,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(i){this.reject(i)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:i,postBody:r,tenantId:s,error:o,type:a}=e;if(o){this.reject(o);return}let c={auth:this.auth,requestUri:t,sessionId:i,tenantId:s||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(a)(c)}catch(u){this.reject(u);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return nP;case"linkViaPopup":case"linkViaRedirect":return rP;case"reauthViaPopup":case"reauthViaRedirect":return iP;default:Gr(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};var sP=new Ss(2e3,1e4);var x0=class n extends y0{constructor(e,t,i,r,s){super(e,t,r,s),this.provider=i,this.authWindow=null,this.pollId=null,this.pollStopped=!1,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return We(e,this.auth,"internal-error"),e}async onExecution(){Hc(this.filter.length===1,"Popup operations only handle one event");let e=Sb();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(vs(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(vs(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,n.currentPopupAction===this&&(n.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(vs(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,sP.get())}};e()}};x0.currentPopupAction=null;var AO=600*1e3;var IO=new Ss(3e4,6e4);var RO=new Ss(5e3,15e3);var CO=encodeURIComponent("fac");var Cd=class{constructor(e){this.factorId=e}_process(e,t,i){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,i);case"signin":return this._finalizeSignIn(e,t.credential);default:return Xi("unexpected MultiFactorSessionType")}}},v0=class n extends Cd{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,i){return OC(e,{idToken:t,displayName:i,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return QC(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Pd=class{constructor(){}static assertion(e){return v0._fromCredential(e)}};Pd.FACTOR_ID="phone";var Nd=class{static assertionForEnrollment(e,t){return Dd._fromSecret(e,t)}static assertionForSignIn(e,t){return Dd._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;We(typeof t.user?.auth<"u","internal-error");let i=await UC(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Ld._fromStartTotpMfaEnrollmentResponse(i,t.user.auth)}};Nd.FACTOR_ID="totp";var Dd=class n extends Cd{constructor(e,t,i){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=i}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,i){return We(typeof this.secret<"u",e,"argument-error"),FC(e,{idToken:t,displayName:i,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){We(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let i={verificationCode:this.otp};return eP(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:i})}},Ld=class n{constructor(e,t,i,r,s,o,a){this.sessionInfo=o,this.auth=a,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=i,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let i=!1;return(fd(e)||fd(t))&&(i=!0),i&&(fd(e)&&(e=this.auth.currentUser?.email||"unknownuser"),fd(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function fd(n){return typeof n>"u"||n?.length===0}var rb="@firebase/auth",sb="1.13.13";var b0=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(i=>{e(i?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){We(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function oP(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function aP(n){zr(new pi("auth",(e,{options:t})=>{let i=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=i.options;We(o&&!o.includes(":"),"invalid-api-key",{appName:i.name});let c={apiKey:o,authDomain:a,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:vb(n)},l=new l0(i,r,s,c);return xC(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,i)=>{e.getProvider("auth-internal").initialize()})),zr(new pi("auth-internal",e=>{let t=el(e.getProvider("auth").getImmediate());return(i=>new b0(i))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ri(rb,sb,oP(n)),Ri(rb,sb,"esm2020")}function cP(){return document.getElementsByTagName("head")?.[0]??document}function lP(n){return new Promise((e,t)=>{let i=document.createElement("script");try{Gv(i,n)}catch(r){t(r);return}i.onload=e,i.onerror=r=>{let s=vs("internal-error");s.customData=r,t(s)},i.type="text/javascript",i.charset="UTF-8",cP().appendChild(i)})}var uP=300,PO=mv("authIdTokenMaxAge")||uP;fC({loadJS:lP,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});aP("Browser");var Tb=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Ab={};var R0,hP;(function(){var n;function e(p,y){function S(){}S.prototype=y.prototype,p.F=y.prototype,p.prototype=new S,p.prototype.constructor=p,p.D=function(E,T,R){for(var v=Array(arguments.length-2),k=2;k<arguments.length;k++)v[k-2]=arguments[k];return y.prototype[T].apply(E,v)}}function t(){this.blockSize=-1}function i(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(i,t),i.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(p,y,S){S||(S=0);let E=Array(16);if(typeof y=="string")for(var T=0;T<16;++T)E[T]=y.charCodeAt(S++)|y.charCodeAt(S++)<<8|y.charCodeAt(S++)<<16|y.charCodeAt(S++)<<24;else for(T=0;T<16;++T)E[T]=y[S++]|y[S++]<<8|y[S++]<<16|y[S++]<<24;y=p.g[0],S=p.g[1],T=p.g[2];let R=p.g[3],v;v=y+(R^S&(T^R))+E[0]+3614090360&4294967295,y=S+(v<<7&4294967295|v>>>25),v=R+(T^y&(S^T))+E[1]+3905402710&4294967295,R=y+(v<<12&4294967295|v>>>20),v=T+(S^R&(y^S))+E[2]+606105819&4294967295,T=R+(v<<17&4294967295|v>>>15),v=S+(y^T&(R^y))+E[3]+3250441966&4294967295,S=T+(v<<22&4294967295|v>>>10),v=y+(R^S&(T^R))+E[4]+4118548399&4294967295,y=S+(v<<7&4294967295|v>>>25),v=R+(T^y&(S^T))+E[5]+1200080426&4294967295,R=y+(v<<12&4294967295|v>>>20),v=T+(S^R&(y^S))+E[6]+2821735955&4294967295,T=R+(v<<17&4294967295|v>>>15),v=S+(y^T&(R^y))+E[7]+4249261313&4294967295,S=T+(v<<22&4294967295|v>>>10),v=y+(R^S&(T^R))+E[8]+1770035416&4294967295,y=S+(v<<7&4294967295|v>>>25),v=R+(T^y&(S^T))+E[9]+2336552879&4294967295,R=y+(v<<12&4294967295|v>>>20),v=T+(S^R&(y^S))+E[10]+4294925233&4294967295,T=R+(v<<17&4294967295|v>>>15),v=S+(y^T&(R^y))+E[11]+2304563134&4294967295,S=T+(v<<22&4294967295|v>>>10),v=y+(R^S&(T^R))+E[12]+1804603682&4294967295,y=S+(v<<7&4294967295|v>>>25),v=R+(T^y&(S^T))+E[13]+4254626195&4294967295,R=y+(v<<12&4294967295|v>>>20),v=T+(S^R&(y^S))+E[14]+2792965006&4294967295,T=R+(v<<17&4294967295|v>>>15),v=S+(y^T&(R^y))+E[15]+1236535329&4294967295,S=T+(v<<22&4294967295|v>>>10),v=y+(T^R&(S^T))+E[1]+4129170786&4294967295,y=S+(v<<5&4294967295|v>>>27),v=R+(S^T&(y^S))+E[6]+3225465664&4294967295,R=y+(v<<9&4294967295|v>>>23),v=T+(y^S&(R^y))+E[11]+643717713&4294967295,T=R+(v<<14&4294967295|v>>>18),v=S+(R^y&(T^R))+E[0]+3921069994&4294967295,S=T+(v<<20&4294967295|v>>>12),v=y+(T^R&(S^T))+E[5]+3593408605&4294967295,y=S+(v<<5&4294967295|v>>>27),v=R+(S^T&(y^S))+E[10]+38016083&4294967295,R=y+(v<<9&4294967295|v>>>23),v=T+(y^S&(R^y))+E[15]+3634488961&4294967295,T=R+(v<<14&4294967295|v>>>18),v=S+(R^y&(T^R))+E[4]+3889429448&4294967295,S=T+(v<<20&4294967295|v>>>12),v=y+(T^R&(S^T))+E[9]+568446438&4294967295,y=S+(v<<5&4294967295|v>>>27),v=R+(S^T&(y^S))+E[14]+3275163606&4294967295,R=y+(v<<9&4294967295|v>>>23),v=T+(y^S&(R^y))+E[3]+4107603335&4294967295,T=R+(v<<14&4294967295|v>>>18),v=S+(R^y&(T^R))+E[8]+1163531501&4294967295,S=T+(v<<20&4294967295|v>>>12),v=y+(T^R&(S^T))+E[13]+2850285829&4294967295,y=S+(v<<5&4294967295|v>>>27),v=R+(S^T&(y^S))+E[2]+4243563512&4294967295,R=y+(v<<9&4294967295|v>>>23),v=T+(y^S&(R^y))+E[7]+1735328473&4294967295,T=R+(v<<14&4294967295|v>>>18),v=S+(R^y&(T^R))+E[12]+2368359562&4294967295,S=T+(v<<20&4294967295|v>>>12),v=y+(S^T^R)+E[5]+4294588738&4294967295,y=S+(v<<4&4294967295|v>>>28),v=R+(y^S^T)+E[8]+2272392833&4294967295,R=y+(v<<11&4294967295|v>>>21),v=T+(R^y^S)+E[11]+1839030562&4294967295,T=R+(v<<16&4294967295|v>>>16),v=S+(T^R^y)+E[14]+4259657740&4294967295,S=T+(v<<23&4294967295|v>>>9),v=y+(S^T^R)+E[1]+2763975236&4294967295,y=S+(v<<4&4294967295|v>>>28),v=R+(y^S^T)+E[4]+1272893353&4294967295,R=y+(v<<11&4294967295|v>>>21),v=T+(R^y^S)+E[7]+4139469664&4294967295,T=R+(v<<16&4294967295|v>>>16),v=S+(T^R^y)+E[10]+3200236656&4294967295,S=T+(v<<23&4294967295|v>>>9),v=y+(S^T^R)+E[13]+681279174&4294967295,y=S+(v<<4&4294967295|v>>>28),v=R+(y^S^T)+E[0]+3936430074&4294967295,R=y+(v<<11&4294967295|v>>>21),v=T+(R^y^S)+E[3]+3572445317&4294967295,T=R+(v<<16&4294967295|v>>>16),v=S+(T^R^y)+E[6]+76029189&4294967295,S=T+(v<<23&4294967295|v>>>9),v=y+(S^T^R)+E[9]+3654602809&4294967295,y=S+(v<<4&4294967295|v>>>28),v=R+(y^S^T)+E[12]+3873151461&4294967295,R=y+(v<<11&4294967295|v>>>21),v=T+(R^y^S)+E[15]+530742520&4294967295,T=R+(v<<16&4294967295|v>>>16),v=S+(T^R^y)+E[2]+3299628645&4294967295,S=T+(v<<23&4294967295|v>>>9),v=y+(T^(S|~R))+E[0]+4096336452&4294967295,y=S+(v<<6&4294967295|v>>>26),v=R+(S^(y|~T))+E[7]+1126891415&4294967295,R=y+(v<<10&4294967295|v>>>22),v=T+(y^(R|~S))+E[14]+2878612391&4294967295,T=R+(v<<15&4294967295|v>>>17),v=S+(R^(T|~y))+E[5]+4237533241&4294967295,S=T+(v<<21&4294967295|v>>>11),v=y+(T^(S|~R))+E[12]+1700485571&4294967295,y=S+(v<<6&4294967295|v>>>26),v=R+(S^(y|~T))+E[3]+2399980690&4294967295,R=y+(v<<10&4294967295|v>>>22),v=T+(y^(R|~S))+E[10]+4293915773&4294967295,T=R+(v<<15&4294967295|v>>>17),v=S+(R^(T|~y))+E[1]+2240044497&4294967295,S=T+(v<<21&4294967295|v>>>11),v=y+(T^(S|~R))+E[8]+1873313359&4294967295,y=S+(v<<6&4294967295|v>>>26),v=R+(S^(y|~T))+E[15]+4264355552&4294967295,R=y+(v<<10&4294967295|v>>>22),v=T+(y^(R|~S))+E[6]+2734768916&4294967295,T=R+(v<<15&4294967295|v>>>17),v=S+(R^(T|~y))+E[13]+1309151649&4294967295,S=T+(v<<21&4294967295|v>>>11),v=y+(T^(S|~R))+E[4]+4149444226&4294967295,y=S+(v<<6&4294967295|v>>>26),v=R+(S^(y|~T))+E[11]+3174756917&4294967295,R=y+(v<<10&4294967295|v>>>22),v=T+(y^(R|~S))+E[2]+718787259&4294967295,T=R+(v<<15&4294967295|v>>>17),v=S+(R^(T|~y))+E[9]+3951481745&4294967295,p.g[0]=p.g[0]+y&4294967295,p.g[1]=p.g[1]+(T+(v<<21&4294967295|v>>>11))&4294967295,p.g[2]=p.g[2]+T&4294967295,p.g[3]=p.g[3]+R&4294967295}i.prototype.v=function(p,y){y===void 0&&(y=p.length);let S=y-this.blockSize,E=this.C,T=this.h,R=0;for(;R<y;){if(T==0)for(;R<=S;)r(this,p,R),R+=this.blockSize;if(typeof p=="string"){for(;R<y;)if(E[T++]=p.charCodeAt(R++),T==this.blockSize){r(this,E),T=0;break}}else for(;R<y;)if(E[T++]=p[R++],T==this.blockSize){r(this,E),T=0;break}}this.h=T,this.o+=y},i.prototype.A=function(){var p=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);p[0]=128;for(var y=1;y<p.length-8;++y)p[y]=0;y=this.o*8;for(var S=p.length-8;S<p.length;++S)p[S]=y&255,y/=256;for(this.v(p),p=Array(16),y=0,S=0;S<4;++S)for(let E=0;E<32;E+=8)p[y++]=this.g[S]>>>E&255;return p};function s(p,y){var S=a;return Object.prototype.hasOwnProperty.call(S,p)?S[p]:S[p]=y(p)}function o(p,y){this.h=y;let S=[],E=!0;for(let T=p.length-1;T>=0;T--){let R=p[T]|0;E&&R==y||(S[T]=R,E=!1)}this.g=S}var a={};function c(p){return-128<=p&&p<128?s(p,function(y){return new o([y|0],y<0?-1:0)}):new o([p|0],p<0?-1:0)}function l(p){if(isNaN(p)||!isFinite(p))return h;if(p<0)return _(l(-p));let y=[],S=1;for(let E=0;p>=S;E++)y[E]=p/S|0,S*=4294967296;return new o(y,0)}function u(p,y){if(p.length==0)throw Error("number format error: empty string");if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(p.charAt(0)=="-")return _(u(p.substring(1),y));if(p.indexOf("-")>=0)throw Error('number format error: interior "-" character');let S=l(Math.pow(y,8)),E=h;for(let R=0;R<p.length;R+=8){var T=Math.min(8,p.length-R);let v=parseInt(p.substring(R,R+T),y);T<8?(T=l(Math.pow(y,T)),E=E.j(T).add(l(v))):(E=E.j(S),E=E.add(l(v)))}return E}var h=c(0),d=c(1),m=c(16777216);n=o.prototype,n.m=function(){if(x(this))return-_(this).m();let p=0,y=1;for(let S=0;S<this.g.length;S++){let E=this.i(S);p+=(E>=0?E:4294967296+E)*y,y*=4294967296}return p},n.toString=function(p){if(p=p||10,p<2||36<p)throw Error("radix out of range: "+p);if(g(this))return"0";if(x(this))return"-"+_(this).toString(p);let y=l(Math.pow(p,6));var S=this;let E="";for(;;){let T=w(S,y).g;S=f(S,T.j(y));let R=((S.g.length>0?S.g[0]:S.h)>>>0).toString(p);if(S=T,g(S))return R+E;for(;R.length<6;)R="0"+R;E=R+E}},n.i=function(p){return p<0?0:p<this.g.length?this.g[p]:this.h};function g(p){if(p.h!=0)return!1;for(let y=0;y<p.g.length;y++)if(p.g[y]!=0)return!1;return!0}function x(p){return p.h==-1}n.l=function(p){return p=f(this,p),x(p)?-1:g(p)?0:1};function _(p){let y=p.g.length,S=[];for(let E=0;E<y;E++)S[E]=~p.g[E];return new o(S,~p.h).add(d)}n.abs=function(){return x(this)?_(this):this},n.add=function(p){let y=Math.max(this.g.length,p.g.length),S=[],E=0;for(let T=0;T<=y;T++){let R=E+(this.i(T)&65535)+(p.i(T)&65535),v=(R>>>16)+(this.i(T)>>>16)+(p.i(T)>>>16);E=v>>>16,R&=65535,v&=65535,S[T]=v<<16|R}return new o(S,S[S.length-1]&-2147483648?-1:0)};function f(p,y){return p.add(_(y))}n.j=function(p){if(g(this)||g(p))return h;if(x(this))return x(p)?_(this).j(_(p)):_(_(this).j(p));if(x(p))return _(this.j(_(p)));if(this.l(m)<0&&p.l(m)<0)return l(this.m()*p.m());let y=this.g.length+p.g.length,S=[];for(var E=0;E<2*y;E++)S[E]=0;for(E=0;E<this.g.length;E++)for(let T=0;T<p.g.length;T++){let R=this.i(E)>>>16,v=this.i(E)&65535,k=p.i(T)>>>16,B=p.i(T)&65535;S[2*E+2*T]+=v*B,b(S,2*E+2*T),S[2*E+2*T+1]+=R*B,b(S,2*E+2*T+1),S[2*E+2*T+1]+=v*k,b(S,2*E+2*T+1),S[2*E+2*T+2]+=R*k,b(S,2*E+2*T+2)}for(p=0;p<y;p++)S[p]=S[2*p+1]<<16|S[2*p];for(p=y;p<2*y;p++)S[p]=0;return new o(S,0)};function b(p,y){for(;(p[y]&65535)!=p[y];)p[y+1]+=p[y]>>>16,p[y]&=65535,y++}function C(p,y){this.g=p,this.h=y}function w(p,y){if(g(y))throw Error("division by zero");if(g(p))return new C(h,h);if(x(p))return y=w(_(p),y),new C(_(y.g),_(y.h));if(x(y))return y=w(p,_(y)),new C(_(y.g),y.h);if(p.g.length>30){if(x(p)||x(y))throw Error("slowDivide_ only works with positive integers.");for(var S=d,E=y;E.l(p)<=0;)S=N(S),E=N(E);var T=I(S,1),R=I(E,1);for(E=I(E,2),S=I(S,2);!g(E);){var v=R.add(E);v.l(p)<=0&&(T=T.add(S),R=v),E=I(E,1),S=I(S,1)}return y=f(p,T.j(y)),new C(T,y)}for(T=h;p.l(y)>=0;){for(S=Math.max(1,Math.floor(p.m()/y.m())),E=Math.ceil(Math.log(S)/Math.LN2),E=E<=48?1:Math.pow(2,E-48),R=l(S),v=R.j(y);x(v)||v.l(p)>0;)S-=E,R=l(S),v=R.j(y);g(R)&&(R=d),T=T.add(R),p=f(p,v)}return new C(T,p)}n.B=function(p){return w(this,p).h},n.and=function(p){let y=Math.max(this.g.length,p.g.length),S=[];for(let E=0;E<y;E++)S[E]=this.i(E)&p.i(E);return new o(S,this.h&p.h)},n.or=function(p){let y=Math.max(this.g.length,p.g.length),S=[];for(let E=0;E<y;E++)S[E]=this.i(E)|p.i(E);return new o(S,this.h|p.h)},n.xor=function(p){let y=Math.max(this.g.length,p.g.length),S=[];for(let E=0;E<y;E++)S[E]=this.i(E)^p.i(E);return new o(S,this.h^p.h)};function N(p){let y=p.g.length+1,S=[];for(let E=0;E<y;E++)S[E]=p.i(E)<<1|p.i(E-1)>>>31;return new o(S,p.h)}function I(p,y){let S=y>>5;y%=32;let E=p.g.length-S,T=[];for(let R=0;R<E;R++)T[R]=y>0?p.i(R+S)>>>y|p.i(R+S+1)<<32-y:p.i(R+S);return new o(T,p.h)}i.prototype.digest=i.prototype.A,i.prototype.reset=i.prototype.u,i.prototype.update=i.prototype.v,hP=Ab.Md5=i,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=l,o.fromString=u,R0=Ab.Integer=o}).apply(typeof Tb<"u"?Tb:typeof self<"u"?self:typeof window<"u"?window:{});function dn(n,e,t,i){if(t==="a"&&!i)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?n!==e||!i:!e.has(n))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?i:t==="a"?i.call(n):i?i.value:e.get(n)}var Rn=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Rn.UNAUTHENTICATED=new Rn(null),Rn.GOOGLE_CREDENTIALS=new Rn("google-credentials-uid"),Rn.FIRST_PARTY=new Rn("first-party-uid"),Rn.MOCK_USER=new Rn("mock-user");var ha="13.5.0";function jb(n){ha=n}var Zo=new Vr("@firebase/firestore");function ol(n,...e){if(Zo.logLevel<=yt.DEBUG){let t=e.map(_g);Zo.debug(`Firestore (${ha}): ${n}`,...t)}}function Sf(n,...e){if(Zo.logLevel<=yt.ERROR){let t=e.map(_g);Zo.error(`Firestore (${ha}): ${n}`,...t)}}function Kb(n,...e){if(Zo.logLevel<=yt.WARN){let t=e.map(_g);Zo.warn(`Firestore (${ha}): ${n}`,...t)}}function _g(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function Vt(n,e,t){let i="Unexpected state";typeof e=="string"?i=e:t=e,Jb(n,i,t)}function Jb(n,e,t){let i=`FIRESTORE (${ha}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{i+=" CONTEXT: "+JSON.stringify(t)}catch{i+=" CONTEXT: "+t}throw Sf(i),new Error(i)}function ri(n,e,t,i){let r="Unexpected state";typeof t=="string"?r=t:i=t,n||Jb(e,r,i)}function El(n,e){return n}var ve={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},Ne=class extends Xn{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var Hd=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},D0=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Rn.UNAUTHENTICATED))}shutdown(){}},L0=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},Gd=class{constructor(e){this.auth=null,e.onInit(t=>{this.auth=t})}getToken(){return this.auth?this.auth.getToken().then(e=>e?(ri(typeof e.accessToken=="string",42297,{fe:e}),new Hd(e.accessToken,new Rn(this.auth.getUid()))):null):Promise.resolve(null)}invalidateToken(){}start(e,t){}shutdown(){}},O0=class{constructor(e,t,i){this.he=e,this.de=t,this.me=i,this.type="FirstParty",this.user=Rn.FIRST_PARTY,this.Ee=new Map}Ve(){return this.me?this.me():null}get headers(){this.Ee.set("X-Goog-AuthUser",this.he);let e=this.Ve();return e&&this.Ee.set("Authorization",e),this.de&&this.Ee.set("X-Goog-Iam-Authorization-Token",this.de),this.Ee}},U0=class{constructor(e,t,i){this.he=e,this.de=t,this.me=i}getToken(){return Promise.resolve(new O0(this.he,this.de,this.me))}start(e,t){e.enqueueRetryable(()=>t(Rn.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Wd=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},qd=class{constructor(e,t){this.Te=t,this.appCheck=null,this.Ie=null,mi(e)&&e.settings.appCheckToken&&(this.Ie=e.settings.appCheckToken),t.onInit(i=>{this.appCheck=i})}getToken(){return this.Ie?Promise.resolve(new Wd(this.Ie)):this.appCheck?this.appCheck.getToken().then(e=>e?(ri(typeof e.token=="string",3470,{tokenResult:e}),new Wd(e.token)):null):Promise.resolve(null)}invalidateToken(){}start(e,t){}shutdown(){}};var F0=class{constructor(e,t,i,r,s,o,a,c,l,u,h,d,m){this.databaseId=e,this.appId=t,this.persistenceKey=i,this.host=r,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=c,this.useFetchStreams=l,this.isUsingEmulator=u,this.apiKey=h,this._customHeaders=d,this.grpcFlowControlWindow=m}},k0="(default)",Xd=class n{constructor(e,t){this.projectId=e,this.database=t||k0}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===k0}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};function Zb(n,e){if(!Object.prototype.hasOwnProperty.apply(n.options,["projectId"]))throw new Ne(ve.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Xd(n.options.projectId,e)}function dP(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let i=0;i<n;i++)t[i]=Math.floor(256*Math.random());return t}var B0=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),i="";for(;i.length<20;){let r=dP(40);for(let s=0;s<r.length;++s)i.length<20&&r[s]<t&&(i+=e.charAt(r[s]%62))}return i}};function qt(n,e){return n<e?-1:n>e?1:0}function al(n,e){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++){let r=n.charAt(i),s=e.charAt(i);if(r!==s)return C0(r)===C0(s)?qt(r,s):C0(r)?1:-1}return qt(n.length,e.length)}var fP=55296,pP=57343;function C0(n){let e=n.charCodeAt(0);return e>=fP&&e<=pP}function Qb(n,e,t){return n.length===e.length&&n.every((i,r)=>t(i,e[r]))}var Ib="__name__",$d=class n{constructor(e,t,i){t===void 0?t=0:t>e.length&&Vt(637,{offset:t,range:e.length}),i===void 0?i=e.length-t:i>e.length-t&&Vt(1746,{length:i,range:e.length-t}),this.segments=e,this.offset=t,this.len=i}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(i=>{t.push(i)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,i=this.limit();t<i;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let i=Math.min(e.length,t.length);for(let r=0;r<i;r++){let s=n.compareSegments(e.get(r),t.get(r));if(s!==0)return s}return qt(e.length,t.length)}static compareSegments(e,t){let i=n.isNumericId(e),r=n.isNumericId(t);return i&&!r?-1:!i&&r?1:i&&r?n.extractNumericId(e).compare(n.extractNumericId(t)):al(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return R0.fromString(e.substring(4,e.length-2))}},cn=class n extends $d{construct(e,t,i){return new n(e,t,i)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let i of e){if(i.indexOf("//")>=0)throw new Ne(ve.INVALID_ARGUMENT,`Invalid segment (${i}). Paths must not contain // in them.`);t.push(...i.split("/").filter(r=>r.length>0))}return new n(t)}static emptyPath(){return new n([])}},mP=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Xr=class Yo extends $d{construct(e,t,i){return new Yo(e,t,i)}static isValidIdentifier(e){return mP.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Yo.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Ib}static keyField(){return new Yo([Ib])}static fromServerFormat(e){let t=[],i="",r=0,s=()=>{if(i.length===0)throw new Ne(ve.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(i),i=""},o=!1;for(;r<e.length;){let a=e[r];if(a==="\\"){if(r+1===e.length)throw new Ne(ve.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let c=e[r+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new Ne(ve.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);i+=c,r+=2}else a==="`"?(o=!o,r++):a!=="."||o?(i+=a,r++):(s(),r++)}if(s(),o)throw new Ne(ve.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Yo(t)}static emptyPath(){return new Yo([])}};var Cn=class n{constructor(e){this.path=e}static fromPath(e){return new n(cn.fromString(e))}static fromName(e){return new n(cn.fromString(e).popFirst(5))}static empty(){return new n(cn.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&cn.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return cn.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new cn(e.slice()))}};function eS(n,e,t){if(!t)throw new Ne(ve.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Rb(n){if(!Cn.isDocumentKey(n))throw new Ne(ve.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Cb(n){if(Cn.isDocumentKey(n))throw new Ne(ve.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function tS(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Ef(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(i){return i.constructor?i.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":Vt(12329,{type:typeof n})}function da(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new Ne(ve.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Ef(n);throw new Ne(ve.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function gP(n,e){if(e<=0)throw new Ne(ve.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}function nS(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var Ud=null;function _P(){return Ud===null?Ud=(function(){return 268435456+Math.round(2147483648*Math.random())})():Ud++,"0x"+Ud.toString(16)}function iS(n){return n==null}function Yd(n){return n===0&&1/n==-1/0}var P0="RestConnection",yP={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},V0=class{get Ae(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.Re=t+"://"+e.host,this.Pe=`projects/${i}/databases/${r}`,this.ye=this.databaseId.database===k0?`project_id=${i}`:`project_id=${i}&database_id=${r}`}be(e,t,i,r,s){let o=_P(),a=this.we(e,t.toUriEncodedString());ol(P0,`Sending RPC '${e}' ${o}:`,a,i);let c={"google-cloud-resource-prefix":this.Pe,"x-goog-request-params":this.ye};this.ge(c,r,s);let{host:l}=new URL(a),u=zo(l);return this.Fe(e,a,c,i,u).then(h=>(ol(P0,`Received RPC '${e}' ${o}: `,h),h),h=>{throw Kb(P0,`RPC '${e}' ${o} failed with error: `,h,"url: ",a,"request:",i),h})}ve(e,t,i,r,s,o){return this.be(e,t,i,r,s)}ge(e,t,i){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ha})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((r,s)=>e[s]=r),i&&i.headers.forEach((r,s)=>e[s]=r),this.databaseInfo._customHeaders)for(let r of Object.keys(this.databaseInfo._customHeaders))e[r]=this.databaseInfo._customHeaders[r]}we(e,t){let i=yP[e],r=`${this.Re}/v1/${t}:${i}`;return this.databaseInfo.apiKey&&(r=`${r}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),r}terminate(){}};var Pb,ft,fn,Ko,z0,kd,Bd,nl;function Nb(n){if(n===void 0)return Sf("RPC_ERROR","HTTP error has no status"),ve.UNKNOWN;switch(n){case 200:return ve.OK;case 400:return ve.FAILED_PRECONDITION;case 401:return ve.UNAUTHENTICATED;case 403:return ve.PERMISSION_DENIED;case 404:return ve.NOT_FOUND;case 409:return ve.ABORTED;case 416:return ve.OUT_OF_RANGE;case 429:return ve.RESOURCE_EXHAUSTED;case 499:return ve.CANCELLED;case 500:return ve.UNKNOWN;case 501:return ve.UNIMPLEMENTED;case 503:return ve.UNAVAILABLE;case 504:return ve.DEADLINE_EXCEEDED;default:return n>=200&&n<300?ve.OK:n>=400&&n<500?ve.FAILED_PRECONDITION:n>=500&&n<600?ve.INTERNAL:ve.UNKNOWN}}(ft=Pb||(Pb={}))[ft.OK=0]="OK",ft[ft.CANCELLED=1]="CANCELLED",ft[ft.UNKNOWN=2]="UNKNOWN",ft[ft.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ft[ft.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ft[ft.NOT_FOUND=5]="NOT_FOUND",ft[ft.ALREADY_EXISTS=6]="ALREADY_EXISTS",ft[ft.PERMISSION_DENIED=7]="PERMISSION_DENIED",ft[ft.UNAUTHENTICATED=16]="UNAUTHENTICATED",ft[ft.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ft[ft.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ft[ft.ABORTED=10]="ABORTED",ft[ft.OUT_OF_RANGE=11]="OUT_OF_RANGE",ft[ft.UNIMPLEMENTED=12]="UNIMPLEMENTED",ft[ft.INTERNAL=13]="INTERNAL",ft[ft.UNAVAILABLE=14]="UNAVAILABLE",ft[ft.DATA_LOSS=15]="DATA_LOSS";var H0=class extends V0{xe(e,t){throw new Error("Not supported by FetchConnection")}async Fe(e,t,i,r,s){let o=JSON.stringify(r),a;try{let c={method:"POST",headers:i,body:o};s&&(c.credentials="include"),a=await fetch(t,c)}catch(c){let l=c,u=l?.message,h=l?.cause?String(l.cause):void 0,d=(u&&h?`${u} (${h})`:u??h)??l?.statusText??String(c);throw new Ne(Nb(l?.status),`Request failed with error: ${d}`)}if(!a.ok){let c=await a.json();Array.isArray(c)&&(c=c[0]);let l=c?.error?.message;throw new Ne(Nb(a.status),`Request failed with error: ${l??a.statusText}`)}return a.json()}};var G0=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Pi=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(r){try{return atob(r)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new G0("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(r){let s="";for(let o=0;o<r.length;++o)s+=String.fromCharCode(r[o]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let i=new Uint8Array(t.length);for(let r=0;r<t.length;r++)i[r]=t.charCodeAt(r);return i})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return qt(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};function cl(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Mf(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}Pi.EMPTY_BYTE_STRING=new Pi("");var jt=class n{constructor(){this.exponent=0,this.De=0n,this.Ne=0n,this.Se=new Array(4).fill(0n),this.Ce=new Array(6).fill(0n),this.Be=new Array(6).fill(0n),this.Qe=new Array(6).fill(0n),this.Oe=new Array(12).fill(0n)}static Me(e,t){let i=new n;return i.parse(e,t),i}parse(e,t){t+=e.length-1,this.exponent=0,this.De=0n,this.Ne=0n;let i=this.Qe,r=this.qe(e,i);if(r==0&&this.isEmpty(i)||(t+=r)<n.Le)return;if(t>n.Ue)return void(this.exponent=Number(n.$e));let s=this.ke(t,i);this.je(t,s,i)}qe(e,t){for(let s=0;s<6;s++)t[s]=0n;let i=0;for(;i<e.length&&e[i]==0;)i+=1;if(i==e.length)return 0;let r=-i;if(e.length-i>n.Ke){let s=e[n.Ke]>=5,o=new Array(n.Ke).fill(0);for(let a=0;a<n.Ke;a++)o[a]=e[a+i];s&&(r+=this.ze(o)),e=o,i=0}for(let s=e.length-1;s>=i;s--)t[0]|=BigInt(e[s])<<32n,this.We(t);return r}We(e){let t=e.length;for(let i=0;i<t;i++){let r=e[i]%10n;e[i]=e[i]/10n,i+1<t&&(e[i+1]+=r<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}ze(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}ke(e,t){let i=t[0]<<31n|t[1]>>1n,r=Number(i)/n.Ge;return Math.floor(Number(e)*n.Je+this.log2(r))}log2(e){return n.He*Math.log(e)}je(e,t,i){let r=this.Se;this.Ye(-t,r);let s=this.Oe;this.Xe(i,r,s),this.Ze(s),BigInt(r[0])!=BigInt(-e)&&this.Ze(s),t+=this.et(s),(t+=n.tt)<=0||(t+=this.rt(s),BigInt(t)>=n.$e?this.exponent=Number(n.$e):(this.exponent=Number(t),this.De=(s[0]<<32n)+s[1]&0xffffffffffffffffn,this.Ne=(s[2]<<32n)+s[3]&0xffffffffffffffffn))}Ye(e,t){if(e==0)return void this.nt(n.it[0],t);let i=n.it;e<0&&(e=-e,i=n.st);let r=n.ot,s=32,o=!0;for(;e>0;)e>=r&&(o?(this.nt(i[s],t),o=!1):this.ut(t,i[s],t),e-=r),s-=1,r*=.5}nt(e,t){for(let i=0;i<t.length;i++)t[i]=e[i]}ut(e,t,i){this._t(e,t,this.Oe);let r=this.ct(this.Oe);this.lt(this.Oe,i),i[0]=e[0]+t[0]+BigInt(r)}_t(e,t,i){for(let r=0;r<i.length;r++)i[r]=0n;this.ft(e,this.Ce),this.ft(t,this.Be);for(let r=5;r>=0;r--)for(let s=5;s>=0;s--){let o=this.Ce[r]*this.Be[s];i[s+r+1]=i[s+r+1]+(o&n.ht)&0xffffffffffffffffn,i[s+r]=i[s+r]+(o>>32n)&0xffffffffffffffffn}for(let r=11;r>=1;r--)i[r-1]=i[r-1]+(i[r]>>32n)&0xffffffffffffffffn,i[r]&=n.ht}ct(e){let t=0;for(;this.dt(e);)this.Ze(e),t-=1;return t}dt(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}Xe(e,t,i){for(let o=0;o<i.length;o++)i[o]=0n;let r=this.Be;this.ft(t,r);let s=e.length;for(let o=s-1;o>=0;o--)for(let a=s-1;a>=0;a--){let c=e[o]*r[a];i[a+o+1]=i[a+o+1]+(c&n.ht)&0xffffffffffffffffn,i[a+o]=i[a+o]+(c>>32n)&0xffffffffffffffffn}for(let o=11;o>=1;o--)i[o-1]=i[o-1]+(i[o]>>32n)&0xffffffffffffffffn,i[o]&=n.ht}Ze(e){let t=e.length-1;e[0]&=n.ht,e[t]*=10n;for(let i=t-1;i>=0;i--)e[i]=10n*e[i]+(e[i+1]>>32n)&0xffffffffffffffffn,e[i+1]&=n.ht}et(e){let t=31-n.Et(e[0]);return t!=0&&this.Vt(e,t),t}rt(e){return this.Tt(e,5,100n),this.Tt(e,4,0x80000000n),(e[0]&n.It<<1n)!=0n?(this.Vt(e,1),1):0}lt(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ft(e,t){t[0]=e[1]>>32n,t[1]=e[1]&n.ht,t[2]=e[2]>>32n,t[3]=e[2]&n.ht,t[4]=e[3]>>32n,t[5]=e[3]&n.ht}Vt(e,t){let i=e.length-1,r=BigInt(32-Math.abs(t));if(t>0){let s=BigInt(t);for(let o=i+1-1;o>=1;o--)e[o]=e[o]>>s|e[o-1]<<r&n.ht;e[0]=e[0]>>s}else if(t<0){let s=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<s|e[1]>>r);for(let o=1;o<i;o++)e[o]=0xffffffffffffffffn&(e[o]<<s&n.ht|e[o+1]>>r);e[i]=e[i]<<s&n.ht}}Tt(e,t,i){let r=t;e[r]=e[r]+i&0xffffffffffffffffn;for(let s=r+1-1;s>=1&&(e[s]&n.It)!=0n;s--)e[s]&=n.ht,e[s-1]+=1n}static Et(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};jt.Ke=59,jt.Ue=646456993,jt.Le=-646457032,jt.Ge=0xccccccccccccd00,jt.At=0x8000000000000000n,jt.ot=2147483648,jt.ht=0x00000000ffffffffn,jt.It=0xffffffff00000000n,jt.Je=Math.log(10)/Math.log(2),jt.He=1/Math.log(2),jt.tt=2147483647,jt.$e=0xffffffffn,jt.it=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],jt.st=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var Mt=class n{constructor(e,t,i,r){this.negative=e,this.Rt=t,this.De=i,this.Ne=r}exponent(){return this.Rt-jt.tt}Pt(){return this.Rt===0&&this.De===0n&&this.Ne===0n}yt(){return this.Rt===dn(n,fn,"f",Ko)&&this.De===0n&&this.Ne===0n}isNaN(){return this.Rt===dn(n,fn,"f",Ko)&&!(this.De===0n&&this.Ne===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,i;if(this.negative){if(!e.negative)return-1;t=1,i=-1}else{if(e.negative)return 1;t=-1,i=1}return this.Rt<e.Rt?t:this.Rt>e.Rt?i:this.De<e.De?t:this.De>e.De?i:this.Ne<e.Ne?t:this.Ne>e.Ne?i:0}debug(){return(this.negative?"+":"-")+dn(n,fn,"m",z0).call(n,this.De)+dn(n,fn,"m",z0).call(n,this.Ne)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return n.NaN;if(!isFinite(e))return e<0?n.bt:n.wt;if(e===0)return Math.sign(1/e)>0?n.gt:n.Ft;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let i=t.getBigUint64(0),r=BigInt.asUintN(64,i<<12n),s=2047&Number(i>>52n);if(s===0){let o=jt.Et(r);r=o<63?r<<BigInt(o+1):0n,s=-o}return new n(e<0,dn(n,fn,"m",nl).call(n,s-1023),r,0n)}static fromString(e){if(e==="NaN")return n.NaN;if(e==="-Infinity")return n.bt;if(e==="Infinity"||e==="+Infinity")return n.wt;let t=new Array(e.length).fill(0),i=0,r=0,s=0,o=!1;for(e[i]==="-"?(o=!0,i++):e[i]==="+"&&i++;dn(n,fn,"m",kd).call(n,e,i);)t[r++]=dn(n,fn,"m",Bd).call(n,e,i++);if(e[i]==="."){let c=++i;for(;dn(n,fn,"m",kd).call(n,e,i);)t[r++]=dn(n,fn,"m",Bd).call(n,e,i++);s=c-i}if(e[i]==="e"||e[i]==="E"){let c=0;i++;let l=1;e[i]==="-"?(l=-1,i++):e[i]==="+"&&i++;let u=i;for(;dn(n,fn,"m",kd).call(n,e,i);)if(c=10*c+dn(n,fn,"m",Bd).call(n,e,i++),i-u>9)throw new Error("Exponent too large "+e);if(i===u)throw new Error("Invalid number "+e);s+=c*l}if(r===0||i!==e.length)throw new Error("Invalid number "+e);let a=jt.Me(t.slice(0,r),s);return new n(o,a.exponent,a.De,a.Ne)}};fn=Mt,z0=function(e){return e.toString(16).padStart(16,"0")},kd=function(e,t){let i=e.codePointAt(t);return i!==void 0&&i>=48&&i<=57},Bd=function(e,t){return e.codePointAt(t)-48},nl=function(e){return e+jt.tt},Ko={value:Number(jt.$e)},Mt.gt=new Mt(!1,0,0n,0n),Mt.Ft=new Mt(!0,0,0n,0n),Mt.NaN=new Mt(!1,dn(Mt,fn,"f",Ko),1n<<63n,0n),Mt.bt=new Mt(!0,dn(Mt,fn,"f",Ko),0n,0n),Mt.wt=new Mt(!1,dn(Mt,fn,"f",Ko),0n,0n),new Mt(!0,dn(Mt,fn,"m",nl).call(Mt,63),0n,0n),new Mt(!1,dn(Mt,fn,"m",nl).call(Mt,0),0n,0n),new Mt(!0,dn(Mt,fn,"m",nl).call(Mt,0),0n,0n);var xP=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Is(n){if(ri(!!n,39018),typeof n=="string"){let e=0,t=xP.exec(n);if(ri(!!t,46558,{timestamp:n}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}let i=new Date(n);return{seconds:Math.floor(i.getTime()/1e3),nanos:e}}return{seconds:yn(n.seconds),nanos:yn(n.nanos)}}function yn(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function jd(n){return typeof n=="string"?Pi.fromBase64String(n):Pi.fromUint8Array(n)}function si(n,e){let t={typeString:n};return e&&(t.value=e),t}function Ml(n,e){if(!tS(n))throw new Ne(ve.INVALID_ARGUMENT,"JSON must be an object");let t;for(let i in e)if(e[i]){let r=e[i].typeString,s="value"in e[i]?{value:e[i].value}:void 0,o=e[i].optional;if(!(i in n)){if(o)continue;t=`JSON missing required field: '${i}'`;break}let a=n[i];if(r&&typeof a!==r){t=`JSON field '${i}' must be a ${r}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${i}' field to equal '${s.value}'`;break}}if(t)throw new Ne(ve.INVALID_ARGUMENT,t);return!0}var Db=-62135596800,Lb=1e6,xn=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),i=Math.floor((e-1e3*t)*Lb);return new n(t,i)}static fromInstant(e){if(!e||typeof e.vt!="bigint")throw new Ne(ve.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return n._fromEpochNanoseconds(e.vt)}static _fromEpochNanoseconds(e){let t,i;if(e>=0n)t=Number(e/1000000000n),i=Number(e%1000000000n);else{let r=e%1000000000n;r===0n?(t=Number(e/1000000000n),i=0):(t=Number(e/1000000000n-1n),i=Number(r+1000000000n))}return new n(t,i)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new Ne(ve.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new Ne(ve.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Db)throw new Ne(ve.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Ne(ve.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Lb}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new Ne(ve.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?qt(this.nanoseconds,e.nanoseconds):qt(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Ml(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Db;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};xn._jsonSchemaVersion="firestore/timestamp/1.0",xn._jsonSchema={type:si("string",xn._jsonSchemaVersion),seconds:si("number"),nanoseconds:si("number")};function vP(n){return(n?.mapValue?.fields||{}).__type__?.stringValue==="server_timestamp"}function rS(n){let e=n.mapValue.fields.__previous_value__;return vP(e)?rS(e):e}function ll(n){let e=Is(n.mapValue.fields.__local_write_time__.timestampValue);return new xn(e.seconds,e.nanos)}var sS="__type__",oS="__vector__",Kd="value",bP="server_timestamp",aS="__min__",yg="__max__",qr="__regex__",Jd="pattern",Zd="options",ul="__oid__",wl="__int__",Qo="__decimal128__",As="__request_timestamp__",Qd="seconds",ef="increment",wf="__binary__",Fd={},It,gi;(gi=It||(It={})).xt="regexValue",gi.Dt="bsonObjectIdValue",gi.Nt="int32Value",gi.St="decimal128Value",gi.Ct="bsonTimestampValue",gi.Bt="bsonBinaryValue",gi.Qt="minKeyValue",gi.Ot="maxKeyValue",gi.Mt="maxValue",gi.qt="vectorValue",gi.Lt="serverTimestampValue",gi.Ut="regularMapValue";var Ob={[oS]:It.qt,[yg]:It.Mt,[bP]:It.Lt},cS={[qr]:It.xt,[ul]:It.Dt,[wl]:It.Nt,[Qo]:It.St,[As]:It.Ct,[wf]:It.Bt,[aS]:It.Qt,[yg]:It.Ot};function Rs(n){if("nullValue"in n)return 0;if("booleanValue"in n)return 2;if("integerValue"in n||"doubleValue"in n)return 3;if("timestampValue"in n)return 4;if("stringValue"in n)return 7;if("bytesValue"in n)return 8;if("referenceValue"in n)return 9;if("geoPointValue"in n)return 11;if("arrayValue"in n)return 13;if(!("mapValue"in n))return Vt(28295,{value:n});switch((function(i){if(!i.mapValue?.fields)return It.Ut;let r=i.mapValue.fields,s=r[sS]?.stringValue;if(s&&Ob[s])return Ob[s];if(cl(r)===1){let o=Object.keys(r);return cS[o[0]]??It.Ut}return It.Ut})(n)){case It.Lt:return 6;case It.Mt:return 9007199254740991;case It.qt:return 14;case It.xt:return 12;case It.Dt:return 10;case It.Nt:case It.St:return 3;case It.Ct:return 5;case It.Bt:return 8;case It.Qt:return 1;case It.Ot:return 16;default:return 15}}function tf(n,e,t){if(n===e)return!0;let i=Rs(n);if(i!==Rs(e))return!1;switch(i){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return n.booleanValue===e.booleanValue;case 6:return ll(n).isEqual(ll(e));case 4:return(function(s,o){if(typeof s.timestampValue=="string"&&typeof o.timestampValue=="string"&&s.timestampValue.length===o.timestampValue.length)return s.timestampValue===o.timestampValue;let a=Is(s.timestampValue),c=Is(o.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 7:return n.stringValue===e.stringValue;case 8:return(function(s,o){return dS(s,o)===0})(n,e);case 9:return n.referenceValue===e.referenceValue;case 11:return(function(s,o){return yn(s.geoPointValue.latitude)===yn(o.geoPointValue.latitude)&&yn(s.geoPointValue.longitude)===yn(o.geoPointValue.longitude)})(n,e);case 3:return(function(s,o,a){if(Cs(s)&&Cs(o))return uS(s,o)===0;if("integerValue"in s&&"integerValue"in o||rf(s)&&rf(o))return dl(s)===dl(o);let c,l;return!("doubleValue"in s)||!("doubleValue"in o)?!1:(c=yn(s.doubleValue),l=yn(o.doubleValue),c===l?Yd(c)===Yd(l):!!(a===void 0||a.kt)&&isNaN(c)&&isNaN(l))})(n,e,t);case 13:return Qb(n.arrayValue.values||[],e.arrayValue.values||[],(r,s)=>tf(r,s,t));case 14:case 15:return(function(s,o,a){let c=s.mapValue.fields||{},l=o.mapValue.fields||{};if(cl(c)!==cl(l))return!1;for(let u in c)if(c.hasOwnProperty(u)&&(l[u]===void 0||!tf(c[u],l[u],a)))return!1;return!0})(n,e,t);case 5:return hS(n,e)===0;case 12:return fS(n,e)===0;case 10:return pS(n,e)===0;default:return Vt(52216,{left:n})}}function hl(n,e){return(n.values||[]).find(t=>tf(t,e))!==void 0}function nf(n,e){if(n===e)return 0;let t=Rs(n),i=Rs(e);if(t!==i)return qt(t,i);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return qt(n.booleanValue,e.booleanValue);case 3:return W0(n,e);case 4:return Fb(n.timestampValue,e.timestampValue);case 6:return Fb(ll(n),ll(e));case 7:return al(n.stringValue,e.stringValue);case 8:return dS(n,e);case 9:return(function(s,o){let a=s.split("/"),c=o.split("/");for(let l=0;l<a.length&&l<c.length;l++){let u=qt(a[l],c[l]);if(u!==0)return u}return qt(a.length,c.length)})(n.referenceValue,e.referenceValue);case 11:return(function(s,o){let a=qt(yn(s.latitude),yn(o.latitude));return a!==0?a:qt(yn(s.longitude),yn(o.longitude))})(n.geoPointValue,e.geoPointValue);case 13:return kb(n.arrayValue,e.arrayValue);case 14:return(function(s,o){let a=s.fields||{},c=o.fields||{},l=a[Kd]?.arrayValue,u=c[Kd]?.arrayValue,h=qt(l?.values?.length||0,u?.values?.length||0);return h!==0?h:kb(l,u)})(n.mapValue,e.mapValue);case 15:return(function(s,o){if(s===Fd&&o===Fd)return 0;if(s===Fd)return 1;if(o===Fd)return-1;let a=s.fields||{},c=Object.keys(a),l=o.fields||{},u=Object.keys(l);c.sort(),u.sort();for(let h=0;h<c.length&&h<u.length;++h){let d=al(c[h],u[h]);if(d!==0)return d;let m=nf(a[c[h]],l[u[h]]);if(m!==0)return m}return qt(c.length,u.length)})(n.mapValue,e.mapValue);case 5:return hS(n,e);case 12:return fS(n,e);case 10:return pS(n,e);default:throw Vt(23264,{jt:t})}}function dl(n){let e;return e=rf(n)?n.mapValue.fields[wl].integerValue:n.integerValue||n.doubleValue,yn(e)}function lS(n){return n.mapValue.fields[Qo].stringValue}function W0(n,e){if(Cs(n)||Cs(e))return uS(n,e);let t=dl(n),i=dl(e);return isNaN(t)?isNaN(i)?0:-1:isNaN(i)?1:qt(t,i)}function uS(n,e){let t=Ub(n),i=Ub(e);return t.Pt()&&i.Pt()?0:t.isNaN()?i.isNaN()?0:-1:i.isNaN()?1:t.compareTo(i)}function Ub(n){return Cs(n)?Mt.fromString(lS(n)):Mt.fromNumber(dl(n))}function Fb(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return qt(n,e);let t=Is(n),i=Is(e),r=qt(t.seconds,i.seconds);return r!==0?r:qt(t.nanos,i.nanos)}function kb(n,e){let t=n.values||[],i=e.values||[];for(let r=0;r<t.length&&r<i.length;++r){let s=nf(t[r],i[r]);if(s!==void 0&&s!==0)return s}return qt(t.length,i.length)}function hS(n,e){let t=n.mapValue.fields?.[As].mapValue?.fields?.[Qd],i=e.mapValue.fields?.[As].mapValue?.fields?.[Qd],r=n.mapValue.fields?.[As].mapValue?.fields?.[ef],s=e.mapValue.fields?.[As].mapValue?.fields?.[ef],o=W0(t,i);return o!==0?o:W0(r,s)}function Bb(n){if("bytesValue"in n)return{subtype:0,bytes:jd(n.bytesValue)};let e=n.mapValue?.fields,t=e?.[wf],i=t?.bytesValue;if(!i)throw new Error("Received incorrect value for BsonBinaryData");let r=jd(i).toUint8Array();if(r.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let s=r[0],o=r.slice(1);return{subtype:s,bytes:Pi.fromUint8Array(o)}}function dS(n,e){let t=Bb(n),i=Bb(e);return t.subtype!==i.subtype?t.subtype<i.subtype?-1:1:t.bytes.compareTo(i.bytes)}function fS(n,e){let t=n.mapValue.fields,i=t?.[qr]?.mapValue?.fields?.[Jd]?.stringValue??"",r=t?.[qr]?.mapValue?.fields?.[Zd]?.stringValue??"",s=e.mapValue.fields,o=s?.[qr]?.mapValue?.fields?.[Jd]?.stringValue??"",a=s?.[qr]?.mapValue?.fields?.[Zd]?.stringValue??"",c=al(i,o);return c!==0?c:qt(r,a)}function pS(n,e){return al(n.mapValue.fields?.[ul]?.stringValue??"",e.mapValue.fields?.[ul]?.stringValue??"")}function Vb(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Cs(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return cl(e)===1&&e[Qo]&&!!e[Qo].stringValue}function rf(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return cl(e)===1&&e[wl]?.integerValue!==void 0}function mS(n){return!!n&&"arrayValue"in n}function zb(n){return!!n&&"nullValue"in n}function Hb(n){return!(!(function(t){return!!t&&"doubleValue"in t})(n)||!isNaN(Number(n.doubleValue)))||!(!Cs(n)||lS(n)!=="NaN")}function N0(n){return!!n&&"mapValue"in n}function il(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return Mf(n.mapValue.fields,(t,i)=>e.mapValue.fields[t]=il(i)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=il(n.arrayValue.values[t]);return e}return{...n}}new Set(Object.values(cS));var sf=class{constructor(e,t){this.position=e,this.inclusive=t}};var of=class{},Ni=class n extends of{constructor(e,t,i){super(),this.field=e,this.op=t,this.value=i}static create(e,t,i){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,i):new q0(e,t,i):t==="array-contains"?new Y0(e,i):t==="in"?new j0(e,i):t==="not-in"?new K0(e,i):t==="array-contains-any"?new J0(e,i):new n(e,t,i)}static createKeyFieldInFilter(e,t,i){return t==="in"?new X0(e,i):new $0(e,i)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(nf(t,this.value)):t!==null&&Rs(this.value)===Rs(t)&&this.matchesComparison(nf(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Vt(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},fl=class n extends of{constructor(e,t){super(),this.filters=e,this.op=t,this.Kt=null}static create(e,t){return new n(e,t)}matches(e){return(function(i){return i.op==="and"})(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Kt!==null||(this.Kt=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Kt}getFilters(){return Object.assign([],this.filters)}};var q0=class extends Ni{constructor(e,t,i){super(e,t,i),this.key=Cn.fromName(i.referenceValue)}matches(e){let t=Cn.comparator(e.key,this.key);return this.matchesComparison(t)}},X0=class extends Ni{constructor(e,t){super(e,"in",t),this.keys=gS("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},$0=class extends Ni{constructor(e,t){super(e,"not-in",t),this.keys=gS("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function gS(n,e){return(e.arrayValue?.values||[]).map(t=>Cn.fromName(t.referenceValue))}var Y0=class extends Ni{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return mS(t)&&hl(t.arrayValue,this.value)}},j0=class extends Ni{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&hl(this.value.arrayValue,t)}},K0=class extends Ni{constructor(e,t){super(e,"not-in",t)}matches(e){if(hl(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!hl(this.value.arrayValue,t)}},J0=class extends Ni{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!mS(t)||!t.arrayValue.values)&&t.arrayValue.values.some(i=>hl(this.value.arrayValue,i))}};var ea=class{constructor(e,t="asc"){this.field=e,this.dir=t}};var In=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new xn(0,0))}static max(){return new n(new xn(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var Z0=class n{constructor(e,t){this.comparator=e,this.root=t||$i.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,$i.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,$i.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let i=this.comparator(e,t.key);if(i===0)return t.value;i<0?t=t.left:i>0&&(t=t.right)}return null}indexOf(e){let t=0,i=this.root;for(;!i.isEmpty();){let r=this.comparator(e,i.key);if(r===0)return t+i.left.size;r<0?i=i.left:(t+=i.left.size+1,i=i.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,i)=>(e(t,i),!1))}toString(){let e=[];return this.inorderTraversal((t,i)=>(e.push(`${t}:${i}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Jo(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Jo(this.root,e,this.comparator,!1)}getReverseIterator(){return new Jo(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Jo(this.root,e,this.comparator,!0)}},Jo=class{constructor(e,t,i,r){this.isReverse=r,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?i(e.key,t):1,t&&r&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},$i=class n{constructor(e,t,i,r,s){this.key=e,this.value=t,this.color=i??n.RED,this.left=r??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,i,r,s){return new n(e??this.key,t??this.value,i??this.color,r??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,i){let r=this,s=i(e,r.key);return r=s<0?r.copy(null,null,null,r.left.insert(e,t,i),null):s===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,i)),r.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let i,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return n.EMPTY;i=r.right.min(),r=r.copy(i.key,i.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Vt(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Vt(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw Vt(27949);return e+(this.isRed()?0:1)}};$i.EMPTY=null,$i.RED=!0,$i.BLACK=!1;$i.EMPTY=new class{constructor(){this.size=0}get key(){throw Vt(57766)}get value(){throw Vt(16141)}get color(){throw Vt(16727)}get left(){throw Vt(29726)}get right(){throw Vt(36894)}copy(e,t,i,r,s){return this}insert(e,t,i){return new $i(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var af=class n{constructor(e){this.comparator=e,this.data=new Z0(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,i)=>(e(t),!1))}forEachInRange(e,t){let i=this.data.getIteratorFrom(e[0]);for(;i.hasNext();){let r=i.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let i;for(i=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();i.hasNext();)if(!e(i.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new cf(this.data.getIterator())}getIteratorFrom(e){return new cf(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(i=>{t=t.add(i)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),i=e.data.getIterator();for(;t.hasNext();){let r=t.getNext().key,s=i.getNext().key;if(this.comparator(r,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},cf=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var lf=class n{constructor(e){this.fields=e,e.sort(Xr.comparator)}static empty(){return new n([])}unionWith(e){let t=new af(Xr.comparator);for(let i of this.fields)t=t.add(i);for(let i of e)t=t.add(i);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Qb(this.fields,e.fields,(t,i)=>t.isEqual(i))}};var Ci=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let i=0;i<e.length-1;++i)if(t=(t.mapValue.fields||{})[e.get(i)],!N0(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=il(t)}setAll(e){let t=Xr.emptyPath(),i={},r=[];e.forEach((o,a)=>{if(!t.isImmediateParentOf(a)){let c=this.getFieldsMap(t);this.applyChanges(c,i,r),i={},r=[],t=a.popLast()}o?i[a.lastSegment()]=il(o):r.push(a.lastSegment())});let s=this.getFieldsMap(t);this.applyChanges(s,i,r)}delete(e){let t=this.field(e.popLast());N0(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return tf(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let i=0;i<e.length;++i){let r=t.mapValue.fields[e.get(i)];N0(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(i)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,i){Mf(t,(r,s)=>e[r]=s);for(let r of i)delete e[r]}clone(){return new n(il(this.value))}};var pl=class n{constructor(e,t,i,r,s,o,a){this.key=e,this.documentType=t,this.version=i,this.readTime=r,this.createTime=s,this.data=o,this.documentState=a}static newInvalidDocument(e){return new n(e,0,In.min(),In.min(),In.min(),Ci.empty(),0)}static newFoundDocument(e,t,i,r){return new n(e,1,t,In.min(),i,r,0)}static newNoDocument(e,t){return new n(e,2,t,In.min(),In.min(),Ci.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,In.min(),In.min(),Ci.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(In.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ci.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ci.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=In.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var Q0=class{constructor(e,t=null,i=[],r=[],s=null,o=null,a=null){this.path=e,this.collectionGroup=t,this.orderBy=i,this.filters=r,this.limit=s,this.startAt=o,this.endAt=a,this.zt=null}};function Gb(n,e=null,t=[],i=[],r=null,s=null,o=null){return new Q0(n,e,t,i,r,s,o)}var ta=class{constructor(e,t=null,i=[],r=[],s=null,o="F",a=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=i,this.filters=r,this.limit=s,this.limitType=o,this.startAt=a,this.endAt=c,this.Wt=null,this.Gt=null,this.Jt=null,this.startAt,this.endAt}};function SP(n){return n.collectionGroup!==null}function EP(n){let e=El(n);if(e.Wt===null){e.Wt=[];let t=new Set;for(let s of e.explicitOrderBy)e.Wt.push(s),t.add(s.field.canonicalString());let i=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let a=new af(Xr.comparator);return o.filters.forEach(c=>{c.getFlattenedFilters().forEach(l=>{l.isInequality()&&(a=a.add(l.field))})}),a})(e).forEach(s=>{t.has(s.canonicalString())||s.isKeyField()||e.Wt.push(new ea(s,i))}),t.has(Xr.keyField().canonicalString())||e.Wt.push(new ea(Xr.keyField(),i))}return e.Wt}function MP(n){let e=El(n);return e.Gt||(e.Gt=wP(e,EP(n))),e.Gt}function wP(n,e){if(n.limitType==="F")return Gb(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(r=>{let s=r.dir==="desc"?"asc":"desc";return new ea(r.field,s)});let t=n.endAt?new sf(n.endAt.position,n.endAt.inclusive):null,i=n.startAt?new sf(n.startAt.position,n.startAt.inclusive):null;return Gb(n.path,n.collectionGroup,e,n.filters,n.limit,t,i)}}function eg(n,e){let t=n.filters.concat([e]);return new ta(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function _S(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Yd(e)?"-0":e}}function Vd(n){return{integerValue:""+n}}function TP(n,e,t){return(function(r){return typeof r=="number"&&Number.isInteger(r)&&!Yd(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER})(e)?Vd(e):_S(n,e)}var na=class{constructor(){this._=void 0}},uf=class extends na{},tg=class extends na{constructor(e){super(),this.elements=e}},ng=class extends na{constructor(e){super(),this.elements=e}},ml=class extends na{constructor(e,t){super(),this.serializer=e,this.Ht=t}},ig=class extends ml{},rg=class extends ml{},sg=class extends ml{};var og=class{constructor(e,t){this.field=e,this.transform=t}},gl=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}},ia=class{},hf=class extends ia{constructor(e,t,i,r=[]){super(),this.key=e,this.value=t,this.precondition=i,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}},df=class extends ia{constructor(e,t,i,r,s=[]){super(),this.key=e,this.data=t,this.fieldMask=i,this.precondition=r,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}},_l=class extends ia{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},ff=class extends ia{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var AP={asc:"ASCENDING",desc:"DESCENDING"},IP={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},RP={and:"AND",or:"OR"},ag=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function zd(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Wb(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function CP(n,e){return zd(n,e.toTimestamp())}function rl(n){return ri(!!n,49232),In.fromTimestamp((function(t){let i=Is(t);return new xn(i.seconds,i.nanos)})(n))}function xg(n,e){return cg(n,e).canonicalString()}function cg(n,e){let t=(function(r){return new cn(["projects",r.projectId,"databases",r.database])})(n).child("documents");return e===void 0?t:t.child(e)}function pf(n,e){return xg(n.databaseId,e.path)}function lg(n,e){let t=(function(r){let s=cn.fromString(r);return ri(xS(s),10190,{key:s.toString()}),s})(e);if(t.get(1)!==n.databaseId.projectId)throw new Ne(ve.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new Ne(ve.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new Cn((function(r){return ri(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)})(t))}function qb(n,e,t){return{name:pf(n,e),fields:t.value.mapValue.fields}}function PP(n,e){return"found"in e?(function(i,r){ri(!!r.found,43571),r.found.name,r.found.updateTime;let s=lg(i,r.found.name),o=rl(r.found.updateTime),a=r.found.createTime?rl(r.found.createTime):In.min(),c=new Ci({mapValue:{fields:r.found.fields}});return pl.newFoundDocument(s,o,a,c)})(n,e):"missing"in e?(function(i,r){ri(!!r.missing,3894),ri(!!r.readTime,22933);let s=lg(i,r.missing),o=rl(r.readTime);return pl.newNoDocument(s,o)})(n,e):Vt(7234,{result:e})}function NP(n,e){let t;if(e instanceof hf)t={update:qb(n,e.key,e.value)};else if(e instanceof _l)t={delete:pf(n,e.key)};else if(e instanceof df)t={update:qb(n,e.key,e.data),updateMask:FP(e.fieldMask)};else{if(!(e instanceof ff))return Vt(16599,{Yt:e.type});t={verify:pf(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(i=>(function(s,o){let a=o.transform;if(a instanceof uf)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof tg)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof ng)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof ig)return{fieldPath:o.field.canonicalString(),increment:a.Ht};if(a instanceof rg)return{fieldPath:o.field.canonicalString(),minimum:a.Ht};if(a instanceof sg)return{fieldPath:o.field.canonicalString(),maximum:a.Ht};throw Vt(20930,{transform:o.transform})})(0,i))),e.precondition.isNone||(t.currentDocument=(function(r,s){return s.updateTime!==void 0?{updateTime:CP(r,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:Vt(27497)})(n,e.precondition)),t}function DP(n,e){let t={structuredQuery:{}},i=e.path,r;e.collectionGroup!==null?(r=i,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=i.popLast(),t.structuredQuery.from=[{collectionId:i.lastSegment()}]),t.parent=(function(l,u){return xg(l.databaseId,u)})(n,r);let s=(function(l){if(l.length!==0)return yS(fl.create(l,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let o=(function(l){if(l.length!==0)return l.map(u=>(function(d){return{field:jo(d.field),direction:LP(d.dir)}})(u))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);let a=(function(l,u){return l.useProto3Json||iS(u)?u:{value:u}})(n,e.limit);return a!==null&&(t.structuredQuery.limit=a),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{Xt:t,parent:r}}function LP(n){return AP[n]}function OP(n){return IP[n]}function UP(n){return RP[n]}function jo(n){return{fieldPath:n.canonicalString()}}function yS(n){return n instanceof Ni?(function(t){if(t.op==="=="){if(Hb(t.value))return{unaryFilter:{field:jo(t.field),op:"IS_NAN"}};if(zb(t.value))return{unaryFilter:{field:jo(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Hb(t.value))return{unaryFilter:{field:jo(t.field),op:"IS_NOT_NAN"}};if(zb(t.value))return{unaryFilter:{field:jo(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:jo(t.field),op:OP(t.op),value:t.value}}})(n):n instanceof fl?(function(t){let i=t.getFilters().map(r=>yS(r));return i.length===1?i[0]:{compositeFilter:{op:UP(t.op),filters:i}}})(n):Vt(54877,{filter:n})}function FP(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function xS(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}function vS(n){return!!n&&typeof n._toProto=="function"&&n._protoValueType==="ProtoValue"}function vg(n){return new ag(n,!0)}var ug=class{},hg=class extends ug{constructor(e,t,i,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=i,this.serializer=r,this.Zt=!1}er(){if(this.Zt)throw new Ne(ve.FAILED_PRECONDITION,"The client has already been terminated.")}be(e,t,i,r){return this.er(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.be(e,cg(t,i),r,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===ve.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new Ne(ve.UNKNOWN,s.toString())})}ve(e,t,i,r,s){return this.er(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.ve(e,cg(t,i),r,o,a,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===ve.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new Ne(ve.UNKNOWN,o.toString())})}terminate(){this.Zt=!0,this.connection.terminate()}};async function bg(n,e){let t=El(n),i={writes:e.map(r=>NP(t.serializer,r))};await t.be("Commit",t.serializer.databaseId,cn.emptyPath(),i)}async function bS(n,e){let t=El(n),i={documents:e.map(a=>pf(t.serializer,a))},r=await t.ve("BatchGetDocuments",t.serializer.databaseId,cn.emptyPath(),i,e.length),s=new Map;r.forEach(a=>{let c=PP(t.serializer,a);s.set(c.key.toString(),c)});let o=[];return e.forEach(a=>{let c=s.get(a.toString());ri(!!c,55234,{key:a}),o.push(c)}),o}async function kP(n,e){let t=El(n),{Xt:i,parent:r}=DP(t.serializer,MP(e));return(await t.ve("RunQuery",t.serializer.databaseId,r,{structuredQuery:i.structuredQuery})).filter(s=>!!s.document).map(s=>(function(a,c,l){let u=lg(a,c.name),h=rl(c.updateTime),d=c.createTime?rl(c.createTime):In.min(),m=new Ci({mapValue:{fields:c.fields}}),g=pl.newFoundDocument(u,h,d,m);return l?g.setHasCommittedMutations():g})(t.serializer,s.document,void 0))}var SS="ComponentProvider",sl=new Map;function Tl(n){if(n._terminated)throw new Ne(ve.FAILED_PRECONDITION,"The client has already been terminated.");if(!sl.has(n)){ol(SS,"Initializing Datastore");let e=(function(s){return new H0(s)})((function(s,o,a,c,l){return new F0(s,o,a,l.host,l.ssl,l.experimentalForceLongPolling,l.experimentalAutoDetectLongPolling,nS(l.experimentalLongPollingOptions),l.useFetchStreams,l.isUsingEmulator,c,l._customHeaders,l.grpcFlowControlWindow)})(n._databaseId,n.app.options.appId||"",n._persistenceKey,n.app.options.apiKey,n._freezeSettings())),t=vg(n._databaseId),i=(function(s,o,a,c){return new hg(s,o,a,c)})(n._authCredentials,n._appCheckCredentials,e,t);sl.set(n,i)}return sl.get(n)}var BP=1048576,ES="firestore.googleapis.com",Xb=!0,mf=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Ne(ve.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=ES,this.ssl=Xb}else this.host=e.host,this.ssl=e.ssl??Xb;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<BP)throw new Ne(ve.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if((function(i,r,s,o){if(r===!0&&o===!0)throw new Ne(ve.INVALID_ARGUMENT,`${i} and ${s} cannot be used together.`)})("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=nS(e.experimentalLongPollingOptions??{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new Ne(ve.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new Ne(ve.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new Ne(ve.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new Ne(ve.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(i,r){return i.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(i,r){if(i===r)return!0;if(!i||!r)return!1;let s=Object.keys(i),o=Object.keys(r);if(s.length!==o.length)return!1;for(let a of s)if(i[a]!==r[a])return!1;return!0})(this._customHeaders,e._customHeaders)}},Ps=class{constructor(e,t,i,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=i,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new mf({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Ne(ve.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Ne(ve.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new mf(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(i){if(!i)return new D0;switch(i.type){case"firstParty":return new U0(i.sessionIndex||"0",i.iamToken||null,i.authTokenFactory||null);case"provider":return i.client;default:throw new Ne(ve.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let i=sl.get(t);i&&(ol(SS,"Removing Datastore"),sl.delete(t),i.terminate())})(this),Promise.resolve()}};function Sg(n,e){let t=typeof n=="object"?n:Jm(),i=typeof n=="string"?n:e||"(default)",r=dd(t,"firestore/lite").getImmediate({identifier:i});if(!r._initialized){let s=pv("firestore");s&&MS(r,...s)}return r}function MS(n,e,t,i={}){n=da(n,Ps);let r=zo(e),s=n._getSettings(),o={...s,emulatorOptions:n._getEmulatorOptions()},a=`${e}:${t}`;r&&Lm(`https://${a}`),s.host!==ES&&s.host!==a&&Kb("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let c={...s,host:a,ssl:r,emulatorOptions:i};if(!hr(c,o)&&(n._setSettings(c),i.mockUserToken)){let l,u;if(typeof i.mockUserToken=="string")l=i.mockUserToken,u=Rn.MOCK_USER;else{l=gv(i.mockUserToken,n._app?.options.projectId);let h=i.mockUserToken.sub||i.mockUserToken.user_id;if(!h)throw new Ne(ve.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");u=new Rn(h)}n._authCredentials=new L0(new Hd(l,u))}}var gr=class n{constructor(e,t,i){this.converter=t,this._query=i,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},ln=class n{constructor(e,t,i){this.converter=t,this._key=i,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new pr(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,i){if(Ml(t,n._jsonSchema))return new n(e,i||null,new Cn(cn.fromString(t.referencePath)))}};ln._jsonSchemaVersion="firestore/documentReference/1.0",ln._jsonSchema={type:si("string",ln._jsonSchemaVersion),referencePath:si("string")};var pr=class n extends gr{constructor(e,t,i){super(e,t,(function(s){return new ta(s)})(i)),this._path=i,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new ln(this.firestore,null,new Cn(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function Eg(n,e,...t){if(n=Yn(n),eS("collection","path",e),n instanceof Ps){let i=cn.fromString(e,...t);return Cb(i),new pr(n,null,i)}{if(!(n instanceof ln||n instanceof pr))throw new Ne(ve.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let i=n._path.child(cn.fromString(e,...t));return Cb(i),new pr(n.firestore,null,i)}}function Tf(n,e,...t){if(n=Yn(n),arguments.length===1&&(e=B0.newId()),eS("doc","path",e),n instanceof Ps){let i=cn.fromString(e,...t);return Rb(i),new ln(n,null,new Cn(i))}{if(!(n instanceof ln||n instanceof pr))throw new Ne(ve.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let i=n._path.child(cn.fromString(e,...t));return Rb(i),new ln(n.firestore,n instanceof pr?n.converter:null,new Cn(i))}}var Yi=class n{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new Ne(ve.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new n(Pi.fromBase64String(e),t)}catch(i){throw new Ne(ve.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+i)}}static fromUint8Array(e,t=0){return new n(Pi.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:n._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(Ml(e,n._jsonSchema)){let t=e.subtype??0;return n.fromBase64String(e.bytes,t)}}};Yi._jsonSchemaVersion="firestore/bytes/1.0",Yi._jsonSchema={type:si("string",Yi._jsonSchemaVersion),bytes:si("string"),subtype:{...si("number"),optional:!0}};var yl=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new Ne(ve.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Xr(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var ra=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};var sa=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};var oa=class{constructor(e){this.stringValue=e,this.value=Mt.fromString(e)}isEqual(e){return!(!this.value.Pt()||!e.value.Pt())||this.value.compareTo(e.value)===0}toJSON(){return{rr:{stringValue:this.stringValue}}}};var aa=class{constructor(e){this._methodName=e}};var mr=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new Ne(ve.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new Ne(ve.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return qt(this._lat,e._lat)||qt(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Ml(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};mr._jsonSchemaVersion="firestore/geoPoint/1.0",mr._jsonSchema={type:si("string",mr._jsonSchemaVersion),latitude:si("number"),longitude:si("number")};var ca=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};var Ns=class n{constructor(){this.type="MaxKey"}static instance(){return n.MAX_KEY_VALUE_INSTANCE||(n.MAX_KEY_VALUE_INSTANCE=new n),n.MAX_KEY_VALUE_INSTANCE}};Ns.MAX_KEY_VALUE_INSTANCE=null;var Ds=class n{constructor(){this.type="MinKey"}static instance(){return n.MIN_KEY_VALUE_INSTANCE||(n.MIN_KEY_VALUE_INSTANCE=new n),n.MIN_KEY_VALUE_INSTANCE}};Ds.MIN_KEY_VALUE_INSTANCE=null;var la=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};var ji=class n{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(i,r){if(i.length!==r.length)return!1;for(let s=0;s<i.length;++s)if(i[s]!==r[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Ml(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new n(e.vectorValues);throw new Ne(ve.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};ji._jsonSchemaVersion="firestore/vectorValue/1.0",ji._jsonSchema={type:si("string",ji._jsonSchemaVersion),vectorValues:si("object")};var VP=/^__.*__$/,dg=class{constructor(e,t,i){this.data=e,this.fieldMask=t,this.fieldTransforms=i}toMutation(e,t){return this.fieldMask!==null?new df(e,this.data,this.fieldMask,t,this.fieldTransforms):new hf(e,this.data,t,this.fieldTransforms)}};function wS(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Vt(40011,{dataSource:n})}}var fg=class n{constructor(e,t,i,r,s,o){this.settings=e,this.databaseId=t,this.serializer=i,this.ignoreUndefinedProperties=r,s===void 0&&this.validatePath(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),i=this.contextWith({path:t,arrayElement:!1});return i.validatePathSegment(e),i}childContextForFieldPath(e){let t=this.path?.child(e),i=this.contextWith({path:t,arrayElement:!1});return i.validatePath(),i}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return gf(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(wS(this.dataSource)&&VP.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},pg=class{constructor(e,t,i){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=i||vg(e)}createContext(e,t,i,r=!1){return new fg({dataSource:e,methodName:t,targetDoc:i,path:Xr.emptyPath(),arrayElement:!1,hasConverter:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Mg(n){let e=n._freezeSettings(),t=vg(n._databaseId);return new pg(n._databaseId,!!e.ignoreUndefinedProperties,t)}function TS(n,e,t,i,r,s={}){let o=n.createContext(s.merge||s.mergeFields?2:0,e,t,r);CS("Data must be an object, but it was:",o,i);let a=AS(i,o),c,l;if(s.merge)c=new lf(o.fieldMask),l=o.fieldTransforms;else if(s.mergeFields){let u=[];for(let h of s.mergeFields){let d=Af(e,h,t);if(!o.contains(d))throw new Ne(ve.INVALID_ARGUMENT,`Field '${d}' is specified in your field mask but missing from your input data.`);WP(u,d)||u.push(d)}c=new lf(u),l=o.fieldTransforms.filter(h=>c.covers(h.field))}else c=null,l=o.fieldTransforms;return new dg(new Ci(a),c,l)}var mg=class n extends aa{_toFieldTransform(e){return new og(e.path,new uf)}isEqual(e){return e instanceof n}};function zP(n,e,t,i=!1){return wg(t,n.createContext(i?4:3,e))}function wg(n,e,t){if(RS(n=Yn(n)))return CS("Unsupported field value:",e,n),AS(n,e);if(n instanceof aa)return(function(r,s){if(!wS(s.dataSource))throw s.createError(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.createError(`${r._methodName}() is not currently supported inside arrays`);let o=r._toFieldTransform(s);o&&s.fieldTransforms.push(o)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(r,s){let o=[],a=0;for(let c of r){let l=wg(c,s.childContextForArray(a));l==null&&(l={nullValue:"NULL_VALUE"}),o.push(l),a++}return{arrayValue:{values:o}}})(n,e)}return(function(r,s,o){if((r=Yn(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return TP(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let a=xn.fromDate(r);return{timestampValue:zd(s.serializer,a)}}if(r instanceof xn){let a=new xn(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:zd(s.serializer,a)}}if(IS(r)){let a=xn.fromInstant(r),c=new xn(a.seconds,1e3*Math.floor(a.nanoseconds/1e3));return{timestampValue:zd(s.serializer,c)}}if(r instanceof mr)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Yi)return r.subtype===0?{bytesValue:Wb(s.serializer,r._byteString)}:(function(c,l){let u=l.toUint8Array(),h=new Uint8Array(u.length+1);return h[0]=l.subtype,h.set(u,1),{mapValue:{fields:{[wf]:{bytesValue:Wb(c,Pi.fromUint8Array(h))}}}}})(s.serializer,r);if(r instanceof ln){let a=s.databaseId,c=r.firestore._databaseId;if(!c.isEqual(a))throw s.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${a.projectId}/${a.database}`);return{referenceValue:xg(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof ji)return(function(c,l){let u=c instanceof ji?c.toArray():c;return{mapValue:{fields:{[sS]:{stringValue:oS},[Kd]:{arrayValue:{values:u.map(d=>{if(typeof d!="number")throw l.createError("VectorValues must only contain numeric values.");return _S(l.serializer,d)})}}}}}})(r,s);if(r instanceof la)return(function(c){return{mapValue:{fields:{[qr]:{mapValue:{fields:{[Jd]:{stringValue:c.pattern},[Zd]:{stringValue:c.options}}}}}}}})(r);if(r instanceof ra)return(function(c){return{mapValue:{fields:{[ul]:{stringValue:c.value}}}}})(r);if(r instanceof ca)return(function(c){return{mapValue:{fields:{[wl]:Vd(c.value)}}}})(r);if(r instanceof oa)return(function(c){return{mapValue:{fields:{[Qo]:{stringValue:c.stringValue}}}}})(r);if(r instanceof sa)return(function(c){return{mapValue:{fields:{[As]:{mapValue:{fields:{[Qd]:Vd(c.seconds),[ef]:Vd(c.increment)}}}}}}})(r);if(r instanceof Ds)return(function(){return{mapValue:{fields:{[aS]:{nullValue:"NULL_VALUE"}}}}})();if(r instanceof Ns)return(function(){return{mapValue:{fields:{[yg]:{nullValue:"NULL_VALUE"}}}}})();if(vS(r))return r._toProto(s.serializer);throw s.createError(`Unsupported field value: ${Ef(r)}`)})(n,e)}function AS(n,e){let t={};return(function(r){for(let s in r)if(Object.prototype.hasOwnProperty.call(r,s))return!1;return!0})(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Mf(n,(i,r)=>{let s=wg(r,e.childContextForField(i));s!=null&&(t[i]=s)}),{mapValue:{fields:t}}}function IS(n){if(typeof n!="object"||n===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&n instanceof Temporal.Instant)return!0;let e=n;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.vt=="bigint"}function RS(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof xn||n instanceof mr||n instanceof Yi||n instanceof ln||n instanceof aa||n instanceof ji||n instanceof Ds||n instanceof Ns||n instanceof ca||n instanceof oa||n instanceof la||n instanceof ra||n instanceof sa||IS(n)||vS(n))}function CS(n,e,t){if(!RS(t)||!tS(t)){let i=Ef(t);throw i==="an object"?e.createError(n+" a custom object"):e.createError(n+" "+i)}}function Af(n,e,t){if((e=Yn(e))instanceof yl)return e._internalPath;if(typeof e=="string")return GP(n,e);throw gf("Field path arguments must be of type string or ",n,!1,void 0,t)}var HP=new RegExp("[~\\*/\\[\\]]");function GP(n,e,t){if(e.search(HP)>=0)throw gf(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new yl(...e.split("."))._internalPath}catch{throw gf(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function gf(n,e,t,i,r){let s=i&&!i.isEmpty(),o=r!==void 0,a=`Function ${e}() called with invalid data`;t&&(a+=" (via `toFirestore()`)"),a+=". ";let c="";return(s||o)&&(c+=" (found",s&&(c+=` in field ${i}`),o&&(c+=` in document ${r}`),c+=")"),new Ne(ve.INVALID_ARGUMENT,a+n+c)}function WP(n,e){return n.some(t=>t.isEqual(e))}var xl=class{constructor(e,t,i,r,s){this._firestore=e,this._userDataWriter=t,this._key=i,this._document=r,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new ln(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new vl(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(Af("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},vl=class extends xl{data(){return super.data()}},_f=class{constructor(e,t){this._docs=t,this.query=e}get docs(){return[...this._docs]}get size(){return this.docs.length}get empty(){return this.docs.length===0}forEach(e,t){this._docs.forEach(e,t)}};var bl=class{},ua=class extends bl{};function Tg(n,e,...t){let i=[];e instanceof bl&&i.push(e),i=i.concat(t),(function(s){let o=s.filter(c=>c instanceof xf).length,a=s.filter(c=>c instanceof yf).length;if(o>1||o>0&&a>0)throw new Ne(ve.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(i);for(let r of i)n=r._apply(n);return n}var yf=class n extends ua{constructor(e,t,i){super(),this._field=e,this._op=t,this._value=i,this.type="where"}static _create(e,t,i){return new n(e,t,i)}_apply(e){let t=this._parse(e);return PS(e._query,t),new gr(e.firestore,e.converter,eg(e._query,t))}_parse(e){let t=Mg(e.firestore);return(function(s,o,a,c,l,u,h){let d;if((function(x,_){if(typeof x=="number"&&isNaN(x)&&_!=="=="&&_!=="!="&&_!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(x===null&&_!=="=="&&_!=="!="&&_!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(h,u),l.isKeyField()){if(u==="array-contains"||u==="array-contains-any")throw new Ne(ve.INVALID_ARGUMENT,`Invalid Query. You can't perform '${u}' queries on documentId().`);if(u==="in"||u==="not-in"){Yb(h,u);let g=[];for(let x of h)g.push($b(c,s,x));d={arrayValue:{values:g}}}else d=$b(c,s,h)}else u!=="in"&&u!=="not-in"&&u!=="array-contains-any"||Yb(h,u),d=zP(a,o,h,u==="in"||u==="not-in");return Ni.create(l,u,d)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};var xf=class n extends bl{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map(i=>i._parse(e)).filter(i=>i.getFilters().length>0);return t.length===1?t[0]:fl.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(r,s){let o=r,a=s.getFlattenedFilters();for(let c of a)PS(o,c),o=eg(o,c)})(e._query,t),new gr(e.firestore,e.converter,eg(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var vf=class n extends ua{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new n(e,t)}_apply(e){let t=(function(r,s,o){if(r.startAt!==null)throw new Ne(ve.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(r.endAt!==null)throw new Ne(ve.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new ea(s,o)})(e._query,this._field,this._direction);return new gr(e.firestore,e.converter,(function(r,s){let o=r.explicitOrderBy.concat([s]);return new ta(r.path,r.collectionGroup,o,r.filters.slice(),r.limit,r.limitType,r.startAt,r.endAt)})(e._query,t))}};function Ag(n,e="asc"){let t=e,i=Af("orderBy",n);return vf._create(i,t)}var bf=class n extends ua{constructor(e,t,i){super(),this.type=e,this._limit=t,this._limitType=i}static _create(e,t,i){return new n(e,t,i)}_apply(e){return new gr(e.firestore,e.converter,(function(i,r,s){return new ta(i.path,i.collectionGroup,i.explicitOrderBy.slice(),i.filters.slice(),r,s,i.startAt,i.endAt)})(e._query,this._limit,this._limitType))}};function Ig(n){return gP("limit",n),bf._create("limit",n,"F")}function $b(n,e,t){if(typeof(t=Yn(t))=="string"){if(t==="")throw new Ne(ve.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!SP(e)&&t.indexOf("/")!==-1)throw new Ne(ve.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let i=e.path.child(cn.fromString(t));if(!Cn.isDocumentKey(i))throw new Ne(ve.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${i}' is not because it has an odd number of segments (${i.length}).`);return Vb(n,new Cn(i))}if(t instanceof ln)return Vb(n,t._key);throw new Ne(ve.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Ef(t)}.`)}function Yb(n,e){if(!Array.isArray(n)||n.length===0)throw new Ne(ve.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function PS(n,e){let t=(function(r,s){for(let o of r)for(let a of o.getFlattenedFilters())if(s.indexOf(a.op)>=0)return a.op;return null})(n.filters,(function(r){switch(r){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new Ne(ve.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new Ne(ve.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var gg=class{convertValue(e,t="none"){switch(Rs(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(rf(e))return this.convertToInt32Value(e.mapValue);if(Cs(e))return this.convertToDecimal128Value(e.mapValue)}return yn(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(jd(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return Ns.instance();case 1:return Ds.instance();default:throw Vt(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let i={};return Mf(e,(r,s)=>{i[r]=this.convertValue(s,t)}),i}convertVectorValue(e){let t=e.fields?.[Kd].arrayValue?.values?.map(i=>yn(i.doubleValue));return new ji(t)}convertToBsonObjectId(e){let t=e.fields?.[ul]?.stringValue??"";return new ra(t)}convertToBytesWithSubtype(e){let t=e.fields?.[wf],i=t?.bytesValue;if(!i)throw new Error("Received incorrect bytesValue for Bytes with subtype");let r=jd(i).toUint8Array();if(r.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let s=r[0],o=r.slice(1);return new Yi(Pi.fromUint8Array(o),s)}convertToBsonTimestamp(e){let t=e.fields?.[As],i=Number(t?.mapValue?.fields?.[Qd]?.integerValue),r=Number(t?.mapValue?.fields?.[ef]?.integerValue);return new sa(i,r)}convertToRegexValue(e){let t=e.fields?.[qr]?.mapValue?.fields?.[Jd]?.stringValue??"",i=e.fields?.[qr]?.mapValue?.fields?.[Zd]?.stringValue??"";return new la(t,i)}convertToInt32Value(e){let t=Number(e.fields?.[wl]?.integerValue);return new ca(t)}convertToDecimal128Value(e){let t=e.fields?.[Qo]?.stringValue??"";return new oa(t)}convertGeoPoint(e){return new mr(yn(e.latitude),yn(e.longitude))}convertArray(e,t){return(e.values||[]).map(i=>this.convertValue(i,t))}convertServerTimestamp(e,t){switch(t){case"previous":let i=rS(e);return i==null?null:this.convertValue(i,t);case"estimate":return this.convertTimestamp(ll(e));default:return null}}convertTimestamp(e){let t=Is(e);return new xn(t.seconds,t.nanos)}convertDocumentKey(e,t){let i=cn.fromString(e);ri(xS(i),9688,{name:e});let r=new Xd(i.get(1),i.get(3)),s=new Cn(i.popFirst(5));return r.isEqual(t)||Sf(`A document reference to ${s} refers to a different database (${r.projectId}/${r.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function NS(n,e,t){let i;return i=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,i}var Sl=class extends gg{constructor(e){super(),this.firestore=e}convertBytes(e){return new Yi(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new ln(this.firestore,null,t)}};function Rg(n){let e=Tl((n=da(n,ln)).firestore),t=new Sl(n.firestore);return bS(e,[n._key]).then(i=>{ri(i.length===1,15618);let r=i[0];return new xl(n.firestore,t,n._key,r.isFoundDocument()?r:null,n.converter)})}function Cg(n){(function(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new Ne(ve.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")})((n=da(n,gr))._query);let e=Tl(n.firestore),t=new Sl(n.firestore);return kP(e,n._query).then(i=>{let r=i.map(s=>new vl(n.firestore,t,s.key,s,n.converter));return n._query.limitType==="L"&&r.reverse(),new _f(n,r)})}function Pg(n,e,t){let i=NS((n=da(n,ln)).converter,e,t),r=TS(Mg(n.firestore),"setDoc",n._key,i,n.converter!==null,t);return bg(Tl(n.firestore),[r.toMutation(n._key,gl.none())])}function Ng(n){return bg(Tl((n=da(n,ln)).firestore),[new _l(n._key,gl.none())])}function Dg(){return new mg("serverTimestamp")}var DS="4.21.0";(function(){jb(`${Ho}_lite`),zr(new pi("firestore/lite",(e,{instanceIdentifier:t,options:i})=>{let r=e.getProvider("app").getImmediate(),s=new Ps(new Gd(e.getProvider("auth-internal")),new qd(r,e.getProvider("app-check-internal")),Zb(r,t),r);return i&&s._setSettings(i),s},"PUBLIC").setMultipleInstances(!0)),Ri("firestore-lite",DS,""),Ri("firestore-lite",DS,"esm2020")})();var Lg={apiKey:"AIzaSyCNopk3Q1HkbHhTiML53yUuyh8lUkt2h4U",projectId:"haksil-simulator",appId:"1:1039577455432:web:958ee2e8c02db47839317d"};var LS="haksil-board-key",OS={get:n=>{try{return localStorage.getItem(n)}catch{return null}},set:(n,e)=>{try{localStorage.setItem(n,e)}catch{}}},Og=/KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|Line\/|everytime/i.test(navigator.userAgent);function qP(){let n=location.hash.match(/^#k=([\w-]{20,100})$/);return n?(OS.set(LS,n[1]),Og||history.replaceState(null,"",location.pathname+location.search),n[1]):OS.get(LS)}var US=n=>n.normalize("NFC").trim().replace(/\s+/g," "),XP=async n=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n.toLowerCase())))].map(e=>e.toString(16).padStart(2,"0")).join("");function FS({$:n,el:e,toast:t,serialize:i,view:r,showNow:s,resume:o,uploaded:a,current:c}){if(!Lg)return;let l=qP();if(!l)return;n("#board").hidden=n("#board-help").hidden=!1;try{localStorage.removeItem("haksil-board-author")}catch{}let u=Km(Lg),h=T0(u,{persistence:I0}),d=Sg(u),m=Eg(d,"boards",l,"layouts"),g=n("#board-list"),x=n("#board-note"),_=n("#board-form"),f=_.querySelector("button"),b=n("#board-refresh"),C=[],w=T=>!!T.code?.includes("permission-denied"),N=T=>w(T)?"\uBAA9\uB85D\uC5D0 \uC811\uADFC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uACF5\uC720\uBC1B\uC740 \uC8FC\uC18C\uB85C \uB2E4\uC2DC \uC811\uC18D\uD574 \uC8FC\uC138\uC694.":"\uC5F0\uACB0\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uB124\uD2B8\uC6CC\uD06C\uB97C \uD655\uC778\uD55C \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.";function I(){let{id:T,title:R,edited:v,stash:k}=c(),B=(z,ee,q,Q)=>{let he=e("button",{type:"button",onclick:Q},e("span",{textContent:z}),e("small",{textContent:ee}));return he.setAttribute("aria-pressed",q),e("li",{},he)},W=[B("\uD604\uC7AC \uD559\uC2E4 \uBC30\uCE58","\uAE30\uBCF8 \uBC30\uCE58",!v&&T==="now",s)];v&&W.push(B("\uC791\uC5C5 \uC911\uC778 \uBC30\uCE58",`\u2018${R}\u2019\uC5D0\uC11C \uBCC0\uACBD \xB7 \uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uB428`,!0,null)),k&&W.push(B(v?"\uC774\uC804 \uC791\uC5C5":"\uC791\uC5C5 \uC911\uC778 \uBC30\uCE58",`\u2018${k.o.title}\u2019\uC5D0\uC11C \uBCC0\uACBD \xB7 \uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uB428`,!1,o)),n("#board-here").replaceChildren(...W),g.querySelectorAll("[data-id]").forEach(z=>z.setAttribute("aria-pressed",!v&&z.dataset.id===T))}function p(T){let{title:R,data:v,uid:k,at:B}=T.data(),W=k===h.currentUser?.uid,z=B.toDate().toLocaleDateString("ko-KR",{month:"long",day:"numeric"}),ee=e("button",{type:"button",onclick:()=>{let Q=null;try{Q=JSON.parse(v)}catch{}r(Q,T.id,R)||t("\uC774 \uBC30\uCE58\uB294 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4")}},e("span",{textContent:R}),e("small",{textContent:W?`${z} \xB7 \uC774 \uAE30\uAE30\uC5D0\uC11C \uC62C\uB9BC`:z}));ee.dataset.id=T.id;let q=e("li",{},ee);return W&&q.append(e("button",{type:"button",className:"danger",textContent:"\uC0AD\uC81C",ariaLabel:`${R} \uC0AD\uC81C`,onclick:async()=>{if(confirm(`'${R}' \uBC30\uCE58\uB97C \uC0AD\uC81C\uD560\uAE4C\uC694? \uBAA8\uB4E0 \uC0AC\uC6A9\uC790\uC758 \uBAA9\uB85D\uC5D0\uC11C \uC0AD\uC81C\uB418\uBA70 \uBCF5\uAD6C\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.`))try{await Ng(Tf(m,T.id)),await y()}catch(Q){t(N(Q))}}})),q}async function y(){x.textContent="\uBD88\uB7EC\uC624\uB294 \uC911",b.classList.add("spin");try{await h.authStateReady();let{docs:T}=await Cg(Tg(m,Ag("at","desc"),Ig(100)));C=T.map(R=>R.data().title),g.replaceChildren(...T.map(p)),_.hidden=!1,x.textContent=T.length?"":"\uACF5\uC720\uB41C \uBC30\uCE58\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",I()}catch(T){x.textContent=N(T),_.hidden=w(T)}b.classList.remove("spin")}let S=T=>C.some(R=>US(R).toLowerCase()===T.toLowerCase()),E=T=>{t(`'${T}'\uC740(\uB294) \uC774\uBBF8 \uC0AC\uC6A9 \uC911\uC778 \uC774\uB984\uC785\uB2C8\uB2E4`),_.title.focus()};return _.addEventListener("submit",async T=>{T.preventDefault();let R=US(_.title.value);if(!R)return t("\uBC30\uCE58 \uC774\uB984\uC744 \uC785\uB825\uD574 \uC8FC\uC138\uC694");if(!c().edited)return t("\uBCC0\uACBD\uB41C \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uAC00\uAD6C\uB97C \uC62E\uAE34 \uB4A4 \uC62C\uB824\uC8FC\uC138\uC694");if(S(R))return E(R);f.disabled=!0;try{let v=(h.currentUser??(await A0(h)).user).uid,k=await XP(R),B=Tf(m,k);try{await Pg(B,{title:R,data:i(),uid:v,at:Dg()})}catch(W){if(w(W)&&(await Rg(B)).exists())return await y(),E(R);throw W}_.title.value="",a(k,R),t(`'${R}' \uBC30\uCE58\uB97C \uBAA9\uB85D\uC5D0 \uC62C\uB838\uC2B5\uB2C8\uB2E4`),await y()}catch(v){t(N(v))}finally{f.disabled=!1}}),b.onclick=y,y(),{mark:I}}var Ze=n=>document.querySelector(n),Xt=(n,e={},...t)=>{let i=Object.assign(document.createElement(n),e);return i.append(...t),i},Fs=matchMedia("(max-width: 800px)"),$P=matchMedia("(pointer: coarse)").matches,YP=$P?{"3d":[["\uAC00\uAD6C \uB4DC\uB798\uADF8","\uC774\uB3D9"],["\uAC00\uAD6C \uB450 \uBC88 \uD0ED","90\xB0 \uD68C\uC804"],["\uBE48 \uACF3 \uB4DC\uB798\uADF8","\uC2DC\uC810 \uD68C\uC804"],["\uB450 \uC190\uAC00\uB77D \uB4DC\uB798\uADF8","\uC2DC\uC810 \uC774\uB3D9"],["\uB450 \uC190\uAC00\uB77D \uBC8C\uB9AC\uAE30","\uD655\uB300\xB7\uCD95\uC18C"]],plan:[["\uAC00\uAD6C \uB4DC\uB798\uADF8","\uC774\uB3D9"],["\uAC00\uAD6C \uB450 \uBC88 \uD0ED","90\xB0 \uD68C\uC804"],["\uBE48 \uACF3 \uB4DC\uB798\uADF8","\uD654\uBA74 \uC774\uB3D9"],["\uB450 \uC190\uAC00\uB77D \uBC8C\uB9AC\uAE30","\uD655\uB300\xB7\uCD95\uC18C"]],eye:[["\uBE48 \uACF3 \uB4DC\uB798\uADF8","\uB458\uB7EC\uBCF4\uAE30"],["\uBC14\uB2E5 \uD0ED","\uADF8 \uC790\uB9AC\uB85C \uC774\uB3D9"],["\uC67C\uCABD \uC870\uC774\uC2A4\uD2F1","\uAC77\uAE30"],["\uAC00\uAD6C \uB4DC\uB798\uADF8","\uC774\uB3D9"]]}:{"3d":[["\uAC00\uAD6C \uB4DC\uB798\uADF8","\uC774\uB3D9"],["\uAC00\uAD6C \uB354\uBE14\uD074\uB9AD","90\xB0 \uD68C\uC804"],["\uBE48 \uACF3 \uB4DC\uB798\uADF8","\uC2DC\uC810 \uD68C\uC804"],["Shift + \uBE48 \uACF3 \uB4DC\uB798\uADF8","\uC2DC\uC810 \uC774\uB3D9"],["\uC2A4\uD06C\uB864","\uD655\uB300\xB7\uCD95\uC18C"]],plan:[["\uAC00\uAD6C \uB4DC\uB798\uADF8","\uC774\uB3D9"],["\uAC00\uAD6C \uB354\uBE14\uD074\uB9AD","90\xB0 \uD68C\uC804"],["\uBE48 \uACF3 \uB4DC\uB798\uADF8","\uD654\uBA74 \uC774\uB3D9"],["\uC2A4\uD06C\uB864","\uD655\uB300\xB7\uCD95\uC18C"]],eye:[["\uBE48 \uACF3 \uB4DC\uB798\uADF8","\uB458\uB7EC\uBCF4\uAE30"],["\uBC14\uB2E5 \uD074\uB9AD","\uADF8 \uC790\uB9AC\uB85C \uC774\uB3D9"],["\uBC29\uD5A5\uD0A4 \xB7 \uC2A4\uD06C\uB864","\uAC77\uAE30"],["\uAC00\uAD6C \uB4DC\uB798\uADF8","\uC774\uB3D9"]]},jP=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD"],WS="haksil-layout-v2",KP="haksil-layout-v1",Pf=1,qS=n=>n.map(e=>({...e,id:Pf++})),xa=()=>({items:qS(fm),carpet:"navy",molding:"01",decor:!0}),nt,Pt=null,ma=[],_r=(n,e,t,i)=>Number.isFinite(+n)?Math.min(t,Math.max(e,+n)):i;function JP(n){return n.type!=="mattress"||!n.fold||n.ply===3?n:{...n,ply:3,...n.fold==="closed"?{w:Math.round(n.w*20/3)/10}:{},...n.estH?{h:n.fold==="open"?15:45}:{}}}function va(n){if(!n||!Array.isArray(n.items))return null;let e=n.items.slice(0,80).filter(t=>t&&Object.hasOwn(gs,t.type)).map(JP).map(t=>({type:t.type,name:String(t.name??"\uAC00\uAD6C").slice(0,30),w:_r(t.w,5,400,50),d:_r(t.d,5,400,50),h:_r(t.h,5,260,50),x:_r(t.x,0,Ie.w,300),z:_r(t.z,0,Ie.d,150),rot:_r(t.rot,0,359,0),est:!!t.est,added:!!t.added,...Number.isFinite(t.alt)?{alt:_r(t.alt,5,260,33)}:{},...["open","closed"].includes(t.fold)?{fold:t.fold,ply:3,dir:Math.sign(_r(t.dir,-1,1,1))}:{},...t.estH?{estH:!0}:{},.../^#[0-9a-f]{6}$/i.test(t.color)?{color:t.color}:{}}));return{items:qS(e),carpet:Uo.some(([t])=>t===n.carpet)?n.carpet:"navy",molding:Ec.some(([t])=>t===n.molding)?n.molding:"01",decor:n.decor!==!1}}var Rl=n=>JSON.stringify({...n,items:n.items.map(({id:e,...t})=>t)}),ZP=n=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0)))),c4=matchMedia("(prefers-reduced-motion: reduce)"),Dl=n=>{try{return n()}catch{return null}},XS=n=>Dl(()=>va(JSON.parse(localStorage.getItem(n)))),$S=XS(WS),kg=$S?null:XS(KP),Bg=location.hash.startsWith("#p=")?Dl(()=>ZP(location.hash.slice(3))):null;nt=$S||xa();var Hs=n=>Rl(va(JSON.parse(Rl(n)))),QP={...xa(),items:fm.map(n=>n.fold?{...n,w:100,h:30,x:n.x===160?155:255,z:251,rot:0,ply:2}:n)};Hs(nt)===Rl(va(QP))&&(nt=xa());var Ll={id:"now",title:"\uD604\uC7AC \uD559\uC2E4 \uBC30\uCE58",json:Hs(xa())},YS="haksil-origin",Vg="haksil-stash",yr=Dl(()=>{let n=JSON.parse(localStorage.getItem(YS));return n.id!=="now"&&n.json?{...n,json:Rl(va(JSON.parse(n.json)))}:null})??Ll,Ki=Dl(()=>{let{s:n,o:e}=JSON.parse(localStorage.getItem(Vg)),t=va(n);return t&&{s:t,o:e}}),jg=()=>Hs(nt)!==yr.json,Ol=()=>JSON.stringify({s:nt,o:yr});function Cl({s:n,o:e}){nt=n,yr=e.id==="now"?Ll:e,Pf=Math.max(Pf,...nt.items.map(t=>t.id+1)),Ki&&Hs(Ki.s)===Hs(nt)&&(Ki=null)}kg&&ma.push(JSON.stringify({s:kg,o:Ll}));var Of=n=>{ma.push(n),ma.length>60&&ma.shift()},Ul=()=>Dl(()=>{localStorage.setItem(WS,JSON.stringify(nt)),localStorage.setItem(YS,JSON.stringify(yr)),Ki?localStorage.setItem(Vg,JSON.stringify(Ki)):localStorage.removeItem(Vg)}),en=n=>nt.items.find(e=>e.id===n),pt=Ze("#view"),jr;try{jr=new Xh({canvas:pt,antialias:!0})}catch(n){throw Ze("#nogl").hidden=!1,Ze("#loading").hidden=!0,n}jr.outputColorSpace=pn;var zg=matchMedia("(pointer: coarse)").matches||innerWidth<800,Bs=rv(jr,{small:zg,redraw:()=>Vn()}),e3=new Mo(gm.map(([n,e])=>new le(n,e))),Kg=new nn(new ec(e3),new xo({color:"#c8641e",transparent:!0,opacity:.22,side:li,depthWrite:!1}));Kg.rotation.x=Math.PI/2;Kg.position.y=2;var zt=new Dn(42,1,5,5e3),jn=new Ao(-1,1,1,-1,1,3e3);jn.up.set(0,0,-1);var Pn=new Sc(zt,pt),Di=new Sc(jn,pt);Object.assign(Pn,{maxPolarAngle:Math.PI*.62,minDistance:10,maxDistance:2600});Pn.touches.TWO=Di.touches.TWO=-1;Di.enableRotate=!1;Di.enabled=!1;Di.mouseButtons.LEFT=Bi.PAN;Di.touches.ONE=Vi.PAN;Di.screenSpacePanning=!0;var $t="3d",Gs=()=>$t==="plan"?jn:zt,Fl=()=>$t==="plan"?Di:Pn,ba=!1,Kr={yaw:0,pitch:0},Us=[],jS=()=>{zt.rotation.set(Kr.pitch,Kr.yaw,0,"YXZ"),Vn()},Hg=()=>Math.min(Zt.at==="low"&&!Zt.moving?Zt.base:Zt.shown,pt.clientHeight*.55),Nf=()=>Fs.matches?54:0,KS=()=>pt.clientHeight-Zt.base>pt.clientWidth*1.05;function Jg(){let n=pt.clientHeight,e=KS()?1:0,t=new L(...e?[640,620,230]:[45,515,620]).normalize();Pn.target.set(Ie.w/2,85,Ie.d/2+10);let i=300,r=2600;for(let s=0;s<14;s++){let o=(i+r)/2;zt.position.copy(Pn.target).addScaledVector(t,o),zt.lookAt(Pn.target),zt.updateMatrixWorld();let a=Math.tan(zt.fov*Math.PI/360),c=!0;for(let l of[0,Ie.w])for(let u of[0,Ie.h])for(let h of[0,Ie.d]){let d=new L(l,u,h).applyMatrix4(zt.matrixWorldInverse);(Math.abs(d.x/-d.z)>a*zt.aspect*.97||Math.abs(d.y/-d.z)>a*(Nf()?.97:.9)*(n-Hg()-Nf())/n)&&(c=!1)}c?r=o:i=o}zt.position.copy(Pn.target).addScaledVector(t,r)}Pn.addEventListener("start",()=>{ba=!0});function JS(n){$t=n,Pn.enabled=n==="3d",Di.enabled=n==="plan",Us.length=0;let e=Ie.w/2,t=Ie.d/2;n==="plan"?(jn.position.set(e,1e3,t),Di.target.set(e,0,t),jn.zoom=1):n==="eye"?(zt.fov=68,zt.position.set(662,160,215),Object.assign(Kr,{yaw:1.35,pitch:-.26})):(zt.fov=42,ba=!1,Jg()),ZS(),n==="eye"?jS():Fl().update(),Ze("#hint").replaceChildren(...YP[n].flatMap(([i,r])=>[Xt("dt",{textContent:i}),Xt("dd",{textContent:r})])),Ze("#stick").hidden=n==="plan",document.querySelectorAll("[data-mode]").forEach(i=>i.setAttribute("aria-pressed",i.dataset.mode===n)),Zg()}function Zg(){let n=Ze(".seg [aria-pressed=true]"),e=Ze("#thumb");n&&(e.style.width=`${n.offsetWidth}px`,e.style.transform=`translateX(${n.offsetLeft}px)`)}function Qg(){let n=pt.clientWidth,e=pt.clientHeight,t=e-Hg()-Nf(),i=KS(),r=(Hg()-Nf())/2;zt.aspect=n/e,zt.setViewOffset(n,e,0,r,n,e),jn.up.set(i?-1:0,0,i?0:-1);let[s,o]=i?[Ie.d+110,Ie.w+100]:[Ie.w+(n<600?70:90),Ie.d+110],a=Math.max(s/n,o/t)/2;Object.assign(jn,{left:-n*a,right:n*a,top:e*a,bottom:-e*a}),jn.setViewOffset(n,e,0,r,n,e),$t==="plan"&&Di.update()}function ZS(){let n=pt.clientWidth,e=pt.clientHeight;!n||!e||(Rf=0,tE(0),Qg(),$t==="3d"&&!ba&&(Jg(),Pn.update()),Zg(),Vn())}var fa=new Map,Gg=new Hn,Wg=new Hn,QS=new wr;QS.add(Kg,Gg,Wg);var Ug=n=>n.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()});function t3(n){let e=new Hn;e.userData.id=n.id;let t=(i,r,s,o,a,c)=>{let l=new nn(new sr(i,r,s));l.position.set(o,a+r/2,c),e.add(l)};if(n.type==="lowTable"||n.type==="desk"){t(n.w,5,n.d,0,n.h-5,0);for(let i of[-1,1])for(let r of[-1,1])t(7,n.h,7,i*(n.w/2-9),0,r*(n.d/2-8))}else t(n.w,n.h,n.d,0,0,0);return e}var Qt=new Map,Vs=new Map,eE=n=>Vs.get(n.id).some(e=>e.includes("\uACB9\uCE68"))?[]:Px(n,nt.items,Qt).filter(e=>e.cm>=1);function Ws(){Qt=Ur(nt.items),Vs=_m(nt.items,Qt);for(let[t,i]of fa)en(t)||(Ug(i),fa.delete(t));for(let t of nt.items){let i=`${t.type}|${t.w}|${t.d}|${t.h}`,r=fa.get(t.id);(!r||r.userData.key!==i)&&(r&&Ug(r),r=t3(t),r.userData.key=i,fa.set(t.id,r)),r.position.set(t.x,Qt.get(t.id).y,t.z),r.rotation.y=t.rot*Math.PI/180,r.updateMatrixWorld()}for(let t of[Gg,Wg])Ug(t),t.clear();let n=(t,i)=>{let r=new bo(new Ga(new sr(t.w+1.5,t.h+1.5,t.d+1.5)),new as({color:i,depthTest:!1}));r.position.set(t.x,Qt.get(t.id).y+t.h/2,t.z),r.rotation.y=t.rot*Math.PI/180,r.renderOrder=5,Gg.add(r)};for(let t of nt.items)Vs.get(t.id).length&&t.id!==Pt&&n(t,"#d4351c");let e=en(Pt);if(e){n(e,Vs.get(e.id).length?"#d4351c":"#ffb000");let t=Qt.get(e.id).y+3,i=[];for(let s of eE(e))i.push(new L(s.from[0],t,s.from[1]),new L(s.to[0],t,s.to[1]));let r=new bo(new Lt().setFromPoints(i),new as({color:"#ffb000",depthTest:!1}));r.renderOrder=5,Wg.add(r)}Vn(),Bs.update(nt,Qt)}var Al=Ze("#labels"),Ls=new L;function n3(){let n=[],e=(u,h,d,m,g,x)=>n.push([u,h,d,m,g,x]),t=en(Pt),i=pt.clientWidth<600;if($t==="plan"){for(let u of nt.items)if(Qt.get(u.id).base===null){let h=Fr(u.id,Qt).filter(m=>m!==Pt).map(m=>en(m).name),d=i?u.name.replace(/^접이식 /,""):u.name;e(u.x,0,u.z,i&&h.length?`${d} +${h.length}`:[d,...h].join(" + "),u.id===Pt?"name on":"name")}e((Yt.x0+Yt.x1)/2,0,-16,"\uCE74\uD3AB 512cm","dim"),e((Yt.x1+Ie.w)/2,0,-16,"153cm","dim"),i?e((Yt.x1+Ie.w)/2,0,Ie.d+28,"\uC138\uB85C 306cm","dim"):e(Ie.w+24,0,110,"306cm","dim"),e(Ie.w-34,0,(_n.z0+_n.z1)/2+10,"\uBB38","dim"),e(14,0,125,"\uCC3D\uD2C0","dim"),e((An.x0+An.x1)/2,0,(An.z0+An.z1)/2,"\uC138\uBA74\uB300","dim");for(let u of Lr)e((u.x0+u.x1)/2,0,(u.z0+u.z1)/2,"\uAE30\uB465","dim");t&&Qt.get(t.id).base!==null&&e(t.x,0,t.z,t.name,"name on")}else t&&e(t.x,Qt.get(t.id).y+t.h+8,t.z,t.name,"name");if(t)for(let u of eE(t))e((u.from[0]+u.to[0])/2,Qt.get(t.id).y+3,(u.from[1]+u.to[1])/2,`${Math.round(u.cm)}`,"gap",u);for(;Al.children.length>n.length;)Al.lastChild.remove();for(;Al.children.length<n.length;)Al.append(Xt("span"));let r=pt.clientWidth,s=pt.clientHeight,o=(u,h,d)=>(Ls.set(u,h,d).project(Gs()),[(Ls.x+1)/2*r,(1-Ls.y)/2*s]),a=n.map(([u,h,d,m,g,x],_)=>{let f=Al.children[_];if(x){let[b,C]=o(x.from[0],h,x.from[1]),[w,N]=o(x.to[0],h,x.to[1]),I=x.name.replace(/^접이식 /,"");Math.max(Math.abs(b-w),Math.abs(C-N)*2.5)>I.length*12+44&&(m=`${I}\uAE4C\uC9C0 ${m}`)}return Ls.set(u,h,d).project(Gs()),f.className!==g&&(f.className=g),f.textContent!==m&&(f.textContent=m),f.hidden=Ls.z>1,{e:f,cls:g,x:(Ls.x+1)/2*r,y:(1-Ls.y)/2*s}}),c=["gap","name on","name","dim"],l=[];for(let u of a.filter(h=>!h.e.hidden).sort((h,d)=>c.indexOf(h.cls)-c.indexOf(d.cls))){let h=u.e.offsetWidth/2,d=u.e.offsetHeight/2;if(u.x<0||u.x>r||u.y<0||u.y>s){u.e.hidden=!0;continue}let m=Math.min(r-h-2,Math.max(h+2,u.x)),g=C=>l.every(w=>Math.abs(w.x-m)>=w.hw+h+1||Math.abs(w.y-C)>=w.hh+d+1),x=d*2+2,_=u.cls==="dim"?[0]:[0,-1,1,-2,2],f=u.cls==="gap"?0:_.find(C=>g(u.y+C*x));if(f===void 0&&u.cls==="dim"){u.e.hidden=!0;continue}let b=u.y+(f??0)*x;l.push({x:m,y:b,hw:h,hh:d}),u.e.style.transform=`translate(${m-h}px,${b-d}px)`}}var Fg=!1,kS=0;function Vn(){Fg||(Fg=!0,requestAnimationFrame(n=>{if(Fg=!1,Bs.lit()){let e=Ut.still;Ut.still=!1,tE(e?0:Ut.level),jr.autoClear=!0,Bs.render(Gs(),$t==="plan",e||++Ut.frame%[1,2,4,4][Ut.level]===0),jr.autoClear=!1,jr.render(QS,Gs()),e||i3(n)}n3()}))}var Ut={level:0,last:0,slow:[],before:0,fixed:!1,still:!1,frame:0},Rf=0;function tE(n){let e=Math.min(devicePixelRatio,n<3?zg?3:2:zg?2:1.25);e!==Rf&&(Rf=e,jr.setPixelRatio(Rf),jr.setSize(pt.clientWidth,pt.clientHeight,!1))}function i3(n){let e=n-Ut.last;if(Ut.last=n,e<200?Ut.slow.push(e):Ut.slow.length=0,Ut.slow.length>=14){let t=Ut.slow.sort((i,r)=>i-r)[7];Ut.slow.length=0,Ut.level===3&&Ut.before&&t>Ut.before*.85&&(Ut.level=2,Ut.fixed=!0),Ut.before=0,!Ut.fixed&&t>27&&Ut.level<3&&(Ut.level++,Ut.before=t)}clearTimeout(kS),Ut.level&&(kS=setTimeout(()=>{Ut.still=!0,Vn()},220))}Pn.addEventListener("change",Vn);Di.addEventListener("change",Vn);var nE=new L(0,1,0),kl=new oc,BS=new le,iE=new mn,ga=new L,rt=null,Os=null,Df=n=>{let e=pt.getBoundingClientRect();BS.set((n.clientX-e.left)/e.width*2-1,1-(n.clientY-e.top)/e.height*2),kl.setFromCamera(BS,Gs())},rE=()=>{let n=kl.intersectObjects([...fa.values()],!0)[0]?.object;for(;n&&!n.userData.id;)n=n.parent;return n?.userData.id??null};pt.addEventListener("pointerdown",n=>{if(rt||!n.isPrimary||n.button!==0)return;Df(n);let e=rE(),t=e,i=en(Pt);if(e&&i&&$t==="plan"&&Fr(Pt,Qt).includes(e)&&en(e).w*en(e).d>i.w*i.d*.8&&(e=Pt),!e){rt={id:null,sx:n.clientX,sy:n.clientY,pointer:n.pointerId};return}Fl().enabled=!1;let r=en(e),s=Qt.get(e).y,o=kl.intersectObject(fa.get(t),!0)[0].point;rt={id:e,picked:t,lift:Math.max(0,o.y-s),pointer:n.pointerId,dx:r.x-o.x,dz:r.z-o.z,before:Ol(),moved:!1,sx:n.clientX,sy:n.clientY,with:Fr(e,Qt)},pt.setPointerCapture(n.pointerId),ya(e)},{capture:!0});pt.addEventListener("pointermove",n=>{if(!rt){n.pointerType==="mouse"&&(Df(n),pt.style.cursor=rE()?"grab":"");return}if(!rt.id||n.pointerId!==rt.pointer||!rt.moved&&Math.hypot(n.clientX-rt.sx,n.clientY-rt.sy)<4)return;Df(n);let e=en(rt.id),i=Ax(e,r=>kl.ray.intersectPlane(iE.set(nE,-(r+rt.lift)),ga)&&{x:ga.x+rt.dx,z:ga.z+rt.dz},nt.items,Qt,rt.with);if(i){if(!rt.moved){rt.moved=!0;let r=new Set([rt.id,...rt.with]);nt.items=[...nt.items.filter(s=>!r.has(s.id)),...nt.items.filter(s=>r.has(s.id))]}pt.style.cursor="grabbing",zs(e,i.x,i.z,rt.with,!n.altKey),Ur(nt.items).get(e.id).y!==i.y&&zs(e,i.x,i.z,rt.with,!1),Ws(),hE()}});var sE=n=>{if(!(!rt||n.pointerId!==rt.pointer)){if(rt.id){if(Fl().enabled=$t!=="eye",rt.moved)Of(rt.before),Ul(),xr(),Os=null;else if(n.type==="pointerup"){ya(rt.picked);let e=Os&&Os.id===rt.picked&&n.timeStamp-Os.t<350&&Math.hypot(n.clientX-Os.x,n.clientY-Os.y)<30;Os=e?null:{id:rt.picked,t:n.timeStamp,x:n.clientX,y:n.clientY},e&&Lf(90)}}else Math.hypot(n.clientX-rt.sx,n.clientY-rt.sy)<5&&!rt.many&&($t==="eye"&&!en(Pt)&&n.type==="pointerup"?(Df(n),s3()):ya(null));rt=null,pt.style.cursor=""}};pt.addEventListener("pointerup",sE);pt.addEventListener("pointercancel",sE);var VS=(n,e)=>n>42&&n<Ie.w-28&&e>28&&e<Ie.d-28&&![...nt.items.filter(t=>Qt.get(t.id).y+t.h>125).map(t=>cr(Or(t))),...Lr].some(t=>n>t.x0-16&&n<t.x1+16&&e>t.z0-16&&e<t.z1+16);function oE(n,e){let t=zt.position;VS(t.x+n,t.z)&&(t.x+=n),VS(t.x,t.z+e)&&(t.z+=e),Vn()}var e_=(n,e)=>{let t=Math.sin(Kr.yaw),i=Math.cos(Kr.yaw);oE(-n*t+e*i,-n*i-e*t)},Pl=new Set,Il=0,Yr={x:0,y:0};function aE(n){let e=Math.min(50,n-Il)/1e3,t=(...s)=>s.some(o=>Pl.has(o))?1:0;Il=n;let i=t("KeyW","ArrowUp")-t("KeyS","ArrowDown")-Yr.y,r=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft")+Yr.x;if(i||r)Us.length=0,$t==="eye"?e_(i*170*e,r*170*e):cE(r*420*e,i*420*e);else if(Us.length){let s=Us[0],o=zt.position,a=s.x-o.x,c=s.z-o.z,l=Math.min(1,260*e/Math.hypot(a,c)),u=o.x,h=o.z;oE(a*l,c*l),(l===1||u===o.x&&h===o.z)&&(Us.length=0)}Yr.x||Yr.y||$t==="eye"&&(Pl.size||Us.length)?requestAnimationFrame(aE):Il=0}function cE(n,e){let t=Fl(),i=Gs().position,r=$t==="plan"?Gs().up.clone():t.target.clone().sub(i).setY(0).normalize(),s=Math.max(-150,Math.min(Ie.w+150,t.target.x+r.x*e-r.z*n))-t.target.x,o=Math.max(-150,Math.min(Ie.d+150,t.target.z+r.z*e+r.x*n))-t.target.z;ba=!0,t.target.x+=s,t.target.z+=o,i.x+=s,i.z+=o,t.update(),Vn()}function r3(n){if($t==="plan")return jn.zoom=Math.max(.6,Math.min(8,jn.zoom*n)),jn.updateProjectionMatrix(),Vn();let e=zt.position.clone().sub(Pn.target),t=Math.max(120,Math.min(2400,e.length()/n));ba=!0,zt.position.copy(Pn.target).add(e.setLength(t)),Pn.update(),Vn()}var t_=()=>{Il||(Il=performance.now(),requestAnimationFrame(aE))};function s3(){if(!kl.ray.intersectPlane(iE.set(nE,0),ga))return;let n=zt.position;Us[0]={x:n.x+(ga.x-n.x)*.92,z:n.z+(ga.z-n.z)*.92},t_()}var _a=new Map,$r=null;pt.addEventListener("pointerdown",n=>{_a.set(n.pointerId,[n.clientX,n.clientY]),$r=null,!(_a.size<2||!rt)&&(rt.id&&rt.moved&&(Cl(JSON.parse(rt.before)),Ws(),xr()),rt.id&&(Fl().enabled=$t!=="eye"),rt={id:null,many:!0,sx:0,sy:0,pointer:rt.pointer})});pt.addEventListener("pointermove",n=>{let e=_a.get(n.pointerId);if(!e)return;let t=n.clientX-e[0],i=n.clientY-e[1];if(e[0]=n.clientX,e[1]=n.clientY,rt?.id)return;if(_a.size>1){let[s,o]=[..._a.values()],a={d:Math.hypot(s[0]-o[0],s[1]-o[1]),x:(s[0]+o[0])/2,y:(s[1]+o[1])/2};if($r){let c=a.x-$r.x,l=a.y-$r.y;if($t==="eye")e_((a.d-$r.d)*.6+l*.8,-c*.8);else{let u=$t==="plan"?(jn.right-jn.left)/pt.clientWidth/jn.zoom:2*zt.position.distanceTo(Pn.target)*Math.tan(zt.fov*Math.PI/360)/pt.clientHeight;r3(a.d/$r.d),cE(-c*u,l*u*($t==="plan"?1:1.3))}}$r=a;return}if($t!=="eye"||rt?.many)return;let r=zt.fov*Math.PI/180/pt.clientHeight;Kr.yaw+=t*r,Kr.pitch=Math.max(-1.35,Math.min(1.2,Kr.pitch+i*r)),jS()});for(let n of["pointerup","pointercancel"])addEventListener(n,e=>{_a.delete(e.pointerId),$r=null});{let n=Ze("#stick"),e=n.firstElementChild,t=25,i=s=>{let o=n.getBoundingClientRect(),a=(s.clientX-o.left-o.width/2)/t,c=(s.clientY-o.top-o.height/2)/t,l=Math.max(1,Math.hypot(a,c));a/=l,c/=l,Yr.x=Math.abs(a)<.12?0:a,Yr.y=Math.abs(c)<.12?0:c,e.style.transform=`translate(${a*t}px,${c*t}px)`,t_()},r=()=>{Yr.x=Yr.y=0,e.style.transform=""};n.addEventListener("pointerdown",s=>{s.preventDefault(),n.setPointerCapture(s.pointerId),i(s)}),n.addEventListener("pointermove",s=>{n.hasPointerCapture(s.pointerId)&&i(s)});for(let s of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(s,r)}pt.addEventListener("wheel",n=>{$t==="eye"&&(n.preventDefault(),e_(-Math.sign(n.deltaY)*Math.min(14,Math.abs(n.deltaY)*.22),0))},{passive:!1});addEventListener("keyup",n=>Pl.delete(n.code));addEventListener("blur",()=>Pl.clear());function zs(n,e,t,i,r){let s=ym(n,e,t,nt.items,r),o=s.x-n.x,a=s.z-n.z;for(let c of[n.id,...i]){let l=en(c);l.x+=o,l.z+=a}}function _i(n){Of(Ol()),n(),Ws(),Ul(),xr()}function ya(n){Pt!==n&&(Pt=n,Ze("#size").open=!1,Ws(),xr())}function If(n,e){let t=en(Pt);t&&_i(()=>zs(t,t.x+n,t.z+e,Fr(t.id,Qt),!1))}function Lf(n){let e=en(Pt);e&&_i(()=>{let t=n*Math.PI/180,i=Math.cos(t),r=Math.sin(t),s=Fr(e.id,Qt);for(let o of s){let a=en(o),c=a.x-e.x,l=a.z-e.z;a.x=e.x+c*i+l*r,a.z=e.z-c*r+l*i,a.rot=(a.rot+n+360)%360}e.rot=(e.rot+n+360)%360,zs(e,e.x,e.z,s,!1)})}function qg(){en(Pt)&&_i(()=>{nt.items=nt.items.filter(n=>n.id!==Pt),Pt=null})}function lE(n){_i(()=>{let e={x:330,z:150,rot:0,...n,id:Pf++};Object.assign(e,ym(e,e.x,e.z,nt.items,!1)),nt.items.push(e),Pt=e.id}),Zt.go("low")}function uE(){let n=ma.pop();for(;n===Ol();)n=ma.pop();if(!n)return Bl("\uB418\uB3CC\uB9B4 \uC791\uC5C5\uC774 \uC5C6\uC2B5\uB2C8\uB2E4");Cl(JSON.parse(n)),en(Pt)||(Pt=null),Ws(),Ul(),xr()}addEventListener("keydown",n=>{if(n.target.matches("input, textarea, select"))return;if((n.metaKey||n.ctrlKey)&&n.key.toLowerCase()==="z")return n.preventDefault(),uE();if($t==="eye"&&jP.includes(n.code)&&!n.metaKey&&!n.ctrlKey&&(!en(Pt)||n.code.startsWith("Key")))return n.preventDefault(),Pl.add(n.code),t_();if(!en(Pt)||n.metaKey||n.ctrlKey)return;let e=n.shiftKey?10:1,t={ArrowLeft:()=>If(-e,0),ArrowRight:()=>If(e,0),ArrowUp:()=>If(0,-e),ArrowDown:()=>If(0,e),KeyR:()=>Lf(n.shiftKey?15:90),Delete:qg,Backspace:qg,Escape:()=>ya(null)}[n.code];t&&(n.preventDefault(),t())});var o3=n=>n.added?["\uC0C8 \uAC00\uAD6C","new"]:n.est?["\uCD94\uC815","est"]:["\uC2E4\uCE21","real"];function xr(){let n=en(Pt);if(Ze("#idle").hidden=Ze("#hint").hidden=!!n,Ze("#picked").hidden=Ze("#size").hidden=!n,n){let e=(o,a,c="")=>Xt("button",{type:"button",textContent:o,onclick:a,className:c});Ze("#picked-name").textContent=n.name;let t=[e("\uD68C\uC804",()=>Lf(90)),e("\uBCF5\uC81C",()=>{let{id:o,...a}=n;lE({...a,x:n.x+20,z:n.z+20})})];(n.type==="foldedTable"||n.type==="lowTable")&&t.push(e(n.type==="foldedTable"?"\uD3BC\uCE58\uAE30":"\uC811\uC5B4\uC11C \uC138\uC6B0\uAE30",()=>_i(()=>{Object.assign(n,Rx(n)),zs(n,n.x,n.z,[],!1)}))),n.fold&&t.push(e(n.fold==="open"?"\uC811\uAE30":"\uD3BC\uCE58\uAE30",()=>_i(()=>{Object.assign(n,Cx(n,nt.items)),zs(n,n.x,n.z,[],!1)}))),Ze("#actions").replaceChildren(...t,e("\uC0AD\uC81C",qg,"danger"));let i=(o,a,c)=>{let l=Xt("input",{type:"number",value:n[a],min:5,max:c,inputMode:"decimal"});return l.addEventListener("change",()=>{let u=_r(l.value||NaN,5,c,n[a]);_i(()=>{n[a]=u,a==="h"&&delete n.estH,zs(n,n.x,n.z,[],!1)})}),Xt("label",{},o,l)},r=Xt("input",{type:"text",value:n.name,maxLength:30,ariaLabel:"\uAC00\uAD6C \uC774\uB984"});r.addEventListener("change",()=>_i(()=>{n.name=r.value.trim()||n.name}));let s=[Xt("div",{className:"nums"},i("\uAC00\uB85C","w",400),i("\uC138\uB85C","d",400),i("\uB192\uC774","h",260))];n.est&&s.push(Xt("p",{className:"note"},"\uC601\uC0C1 \uAE30\uC900 \uCD94\uC815 \uCE58\uC218\uC785\uB2C8\uB2E4. ",e("\uC2E4\uCE21\uC73C\uB85C \uBCC0\uACBD",()=>_i(()=>{n.est=!1}),"link"))),n.estH&&s.push(Xt("p",{className:"note"},"\uB450\uAED8\uB294 \uCD94\uC815\uAC12\uC785\uB2C8\uB2E4. \uC2E4\uCE21 \uD6C4 \uB192\uC774\uB97C \uC218\uC815\uD558\uC138\uC694.")),s.push(Xt("div",{className:"row"},Xt("label",{},"\uC774\uB984",r),e("15\xB0 \uD68C\uC804",()=>Lf(15)))),Ze("#size-body").replaceChildren(...s)}Ze("#list").replaceChildren(...nt.items.map(e=>{let[t,i]=o3(e),r=Xt("button",{type:"button",onclick:()=>{ya(e.id),Zt.go("low")}},Xt("span",{textContent:e.name}),Xt("small",{textContent:`${e.w}\xD7${e.d}\xD7${e.h}`}),Xt("span",{textContent:t,className:`badge ${i}`}));return r.dataset.id=e.id,r.setAttribute("aria-pressed",e.id===Pt),Xt("li",{},r)})),Ze("#moldings").replaceChildren(...Ec.map(([e,t])=>{let i=Xt("button",{type:"button",title:`PVC \uB9C8\uAC10\uC7AC ${e}`,ariaLabel:`\uBAB0\uB529 ${e}\uBC88`,onclick:()=>_i(()=>{nt.molding=e})});return i.style.background=t,i.setAttribute("aria-pressed",e===nt.molding),i})),Ze("#moldname").textContent=`${nt.molding}\uBC88`,Ze("#carpets").replaceChildren(...Uo.map(([e,t,i,r])=>{let s=Xt("button",{type:"button",title:t,ariaLabel:`\uCE74\uD3AB ${t}`,onclick:()=>_i(()=>{nt.carpet=e})});return s.style.background=`rgb(${i.map((o,a)=>Math.round(o*.2+r[a]*.8))})`,s.setAttribute("aria-pressed",e===nt.carpet),s})),Ze("#carpetname").textContent=Uo.find(([e])=>e===nt.carpet)[1],Ze("#count").textContent=`${nt.items.length}\uAC1C`,Ze("#decor").checked=nt.decor,n_?.mark(),hE()}function hE(){en(Pt)&&(Ze("#warn").textContent=Vs.get(Pt).join(" \xB7 ")),document.querySelectorAll("#list button").forEach(t=>t.classList.toggle("bad",!!Vs.get(+t.dataset.id)?.length));let e=[...Vs.values()].filter(t=>t.length).length;Ze("#status").textContent=e?`\uBC30\uCE58 \uD655\uC778 \uD544\uC694 ${e}\uAC1C`:jg()?"\uC791\uC5C5 \uC911\uC778 \uBC30\uCE58":yr.title,Ze("#status").className=e?"bad":""}var Zt={shown:0,base:0,moving:!1,at:"low",go:n=>{Fs.matches&&pa(n)}},ks=Ze("#panel"),Cf=()=>({low:Ze("#head").offsetHeight,half:Math.round(innerHeight*.52),high:Math.round(innerHeight*.92)});function dE(n,e){Zt.shown=n,Zt.moving=!e,ks.classList.toggle("moving",!e),document.body.style.setProperty("--sheet",`${n}px`),Qg(),$t==="3d"&&!ba&&(Jg(),Pn.update()),Vn()}function pa(n){Zt.at=n,ks.dataset.at=n,Ze("#grip").setAttribute("aria-expanded",n!=="low"),Fs.matches?(Zt.base=124,dE(Cf()[n],!0)):(Zt.shown=Zt.base=0,document.body.style.removeProperty("--sheet"),Qg(),Vn())}{let n=null,e=(t,i)=>{let r=Cf(),s=["low","half","high"];return Math.abs(i)>.45?(i>0?s.find(a=>r[a]>t):s.findLast(a=>r[a]<t))??(i>0?"high":"low"):s.reduce((o,a)=>Math.abs(r[a]-t)<Math.abs(r[o]-t)?a:o)};ks.addEventListener("touchstart",t=>{if(Fs.matches&&t.touches.length===1&&Ze("#head").contains(t.target)){let i=t.touches[0];n={x:i.clientX,y:i.clientY,from:Zt.shown,on:!1,ly:i.clientY,lt:t.timeStamp,v:0}}},{passive:!0}),ks.addEventListener("touchmove",t=>{if(!n)return;let i=t.touches[0],r=n.y-i.clientY,s=i.clientX-n.x;if(!n.on){if(Math.hypot(s,r)<6)return;if(Math.abs(s)>Math.abs(r)){n=null;return}n.on=!0}t.preventDefault(),n.v=(n.ly-i.clientY)/Math.max(1,t.timeStamp-n.lt),n.ly=i.clientY,n.lt=t.timeStamp;let o=Cf();dE(Math.max(o.low,Math.min(o.high,n.from+r)),!1)},{passive:!1});for(let t of["touchend","touchcancel"])ks.addEventListener(t,()=>{n?.on&&pa(e(Zt.shown,n.v)),n=null});Ze("#grip").onclick=t=>{t.detail||pa(Zt.at==="low"?"half":"low")},ks.addEventListener("focusin",t=>{Fs.matches&&t.target.matches("input:not([type=checkbox])")&&pa("high")}),Fs.addEventListener("change",()=>pa("low")),new ResizeObserver(()=>{!Fs.matches||Zt.at!=="low"||Zt.moving||(Zt.shown=Cf().low,document.body.style.setProperty("--sheet",`${Zt.shown}px`))}).observe(Ze("#head"))}Ze("#picked-close").onclick=()=>ya(null);ks.addEventListener("click",n=>{n.detail&&n.target.closest("button")?.blur()});var zS;function Bl(n,e=2600){let t=Ze("#toast");t.textContent=n,t.hidden=!1,clearTimeout(zS),zS=setTimeout(()=>{t.hidden=!0},e)}Ze("#catalog").append(...Mx.map(([n,e,t,i,r])=>Xt("button",{type:"button",onclick:()=>lE({type:n,name:e,w:t,d:i,h:r,added:!0})},e,Xt("small",{textContent:`${t}\xD7${i}`}))));document.querySelectorAll("[data-mode]").forEach(n=>n.addEventListener("click",()=>JS(n.dataset.mode)));Ze("#undo").onclick=uE;Ze("#reset").onclick=()=>{if(n_)return pE();Of(Ol()),Cl({s:xa(),o:Ll}),Xg(),Bl("\uD604\uC7AC \uD559\uC2E4 \uBC30\uCE58\uB97C \uBD88\uB7EC\uC654\uC2B5\uB2C8\uB2E4. \uB418\uB3CC\uB9AC\uAE30\uB85C \uCDE8\uC18C\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4")};var n_;function i_(n){if(jg()){if(Ki&&!n.back&&!confirm("\uC774\uC804\uC5D0 \uBCF4\uAD00\uD55C \uC791\uC5C5\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC9C0\uAE08 \uC791\uC5C5\uC744 \uBCF4\uAD00\uD558\uBA74 \uC774\uC804 \uC791\uC5C5\uC740 \uC0AD\uC81C\uB429\uB2C8\uB2E4. \uACC4\uC18D\uD560\uAE4C\uC694?"))return;if(Of(Ol()),Ki={s:nt,o:yr},n.back)return Cl(n),Xg()}else n.back&&(Ki=null);Cl(n),Xg()}function Xg(){Pt=null,Ws(),Ul(),xr()}var a3=()=>{let{s:n,o:e}=Ki;i_({s:n,o:e,back:!0})};function fE(n,e,t){let i=va(n);return i&&i_({s:i,o:{id:e,title:t,json:Hs(i)}}),!!i}var pE=()=>i_({s:xa(),o:Ll});function c3(n,e){yr={id:n,title:e,json:Hs(nt)},Ul(),xr()}Ze("#decor").onchange=n=>_i(()=>{nt.decor=n.target.checked});var $g=Yt.x1-Yt.x0,Nl=Yt.z1-Yt.z0,Yg=Math.floor($g/ms)*Math.floor(Nl/ms),HS=(n,e)=>n?Math.ceil(Math.ceil(e/ms)/Math.floor(ms/n)):0,GS=Yg+HS($g%ms,Nl)+HS(Nl%ms,$g);Ze("#tiles").textContent=`\uC628\uC7A5 ${Yg}\uC7A5 + \uAC00\uC7A5\uC790\uB9AC \uC7AC\uB2E8\uC6A9 ${GS-Yg}\uC7A5 = \uCD5C\uC18C ${GS}\uC7A5`;Ze("#pieces").textContent=`${Nl}cm \uAD6C\uAC04, 120cm\uC9DC\uB9AC ${Math.ceil(Nl/120)}\uAC1C`;Bg&&history.replaceState(null,"",location.pathname+location.search);new ResizeObserver(ZS).observe(pt);Ws();xr();pa("low");JS("3d");kg&&Bl("\uD559\uC2E4 \uAD6C\uC870\uAC00 \uBCC0\uACBD\uB418\uC5B4 \uC0C8 \uAE30\uBCF8 \uBC30\uCE58\uB85C \uC2DC\uC791\uD569\uB2C8\uB2E4. \uB418\uB3CC\uB9AC\uAE30\uB85C \uC774\uC804 \uBC30\uCE58\uB97C \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4");n_=FS({$:Ze,el:Xt,toast:Bl,view:fE,showNow:pE,resume:a3,uploaded:c3,current:()=>({id:yr.id,title:yr.title,edited:jg(),stash:Ki}),serialize:()=>Rl(nt)});Bg&&fE(Bg,"shared","\uACF5\uC720\uBC1B\uC740 \uBC30\uCE58");xr();document.body.classList.remove("loading");Zg();var mE=n=>{console.warn(n),Ze("#loading").hidden=!1,Ze("#loading").textContent="3D \uD654\uBA74\uC744 \uD45C\uC2DC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. Safari \uB610\uB294 Chrome\uC5D0\uC11C \uB2E4\uC2DC \uC5F4\uC5B4\uC8FC\uC138\uC694."};Bs.prepare().then(async()=>{Bs.update(nt,Qt),await Bs.first,Ze("#loading").hidden=!0,Vn(),Og&&Bl("Safari \uB610\uB294 Chrome\uC5D0\uC11C \uB354 \uC548\uC815\uC801\uC73C\uB85C \uC774\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4",6e3)}).catch(mE);pt.addEventListener("webglcontextlost",()=>mE("\uADF8\uB798\uD53D \uBA54\uBAA8\uB9AC \uBD80\uC871"));pt.addEventListener("webglcontextrestored",()=>{Bs.refresh(),Ze("#loading").hidden=!0,Vn()});addEventListener("hashchange",()=>{/^#[kp]=/.test(location.hash)&&location.reload()});})();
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
