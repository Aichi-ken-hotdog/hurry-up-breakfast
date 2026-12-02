var bm=0,Gu=1,Sm=2;var ff=0,pf=1,lh=2,Jn=3,gn=0,tn=1,jt=2,Ti=0,Fs=1,Wu=2,Xu=3,$u=4,Em=5,Ji=100,Tm=101,wm=102,Am=103,Rm=104,Cm=200,Im=201,Pm=202,Lm=203,Vc=204,Gc=205,Dm=206,Nm=207,Um=208,Om=209,Fm=210,km=211,Bm=212,zm=213,Hm=214,Wc=0,Xc=1,$c=2,Hs=3,qc=4,Yc=5,Kc=6,Zc=7,mf=0,Vm=1,Gm=2,wi=0,Wm=1,Xm=2,$m=3,hh=4,qm=5,Ym=6,Km=7,qu="attached",Zm="detached",gf=300,Vs=301,Gs=302,Jc=303,jc=304,Ia=306,ni=1e3,Qn=1001,Pr=1002,$t=1003,uh=1004;var Us=1005;var en=1006,Tr=1007;var Fn=1008;var ii=1009,xf=1010,yf=1011,Lr=1012,dh=1013,Qi=1014,Pn=1015,Wr=1016,fh=1017,ph=1018,Ws=1020,_f=35902,vf=1021,Mf=1022,mn=1023,bf=1024,Sf=1025,ks=1026,Xs=1027,mh=1028,gh=1029,Ef=1030,xh=1031;var yh=1033,Xo=33776,$o=33777,qo=33778,Yo=33779,Qc=35840,el=35841,tl=35842,nl=35843,il=36196,sl=37492,rl=37496,ol=37808,al=37809,cl=37810,ll=37811,hl=37812,ul=37813,dl=37814,fl=37815,pl=37816,ml=37817,gl=37818,xl=37819,yl=37820,_l=37821,Ko=36492,vl=36494,Ml=36495,Tf=36283,bl=36284,Sl=36285,El=36286;var $s=2300,qs=2301,oc=2302,Yu=2400,Ku=2401,Zu=2402,Jm=2500;var wf=0,Pa=1,Xr=2,jm=3200,Qm=3201;var Af=0,e0=1,bi="",gt="srgb",qt="srgb-linear",La="linear",at="srgb";var gs=7680;var Ju=519,t0=512,n0=513,i0=514,Rf=515,s0=516,r0=517,o0=518,a0=519,Tl=35044;var ju="300 es",ei=2e3,Zo=2001,Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qu=1234567,wr=Math.PI/180,Ys=180/Math.PI;function Ln(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function _h(i,e){return(i%e+e)%e}function c0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function l0(i,e,t){return i!==e?(t-i)/(e-i):0}function Ar(i,e,t){return(1-t)*i+t*e}function h0(i,e,t,n){return Ar(i,e,1-Math.exp(-t*n))}function u0(i,e=1){return e-Math.abs(_h(i,e*2)-e)}function d0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function f0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function p0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function m0(i,e){return i+Math.random()*(e-i)}function g0(i){return i*(.5-Math.random())}function x0(i){i!==void 0&&(Qu=i);let e=Qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function y0(i){return i*wr}function _0(i){return i*Ys}function v0(i){return(i&i-1)===0&&i!==0}function M0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function b0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function S0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function In(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Cf={DEG2RAD:wr,RAD2DEG:Ys,generateUUID:Ln,clamp:Lt,euclideanModulo:_h,mapLinear:c0,inverseLerp:l0,lerp:Ar,damp:h0,pingpong:u0,smoothstep:d0,smootherstep:f0,randInt:p0,randFloat:m0,randFloatSpread:g0,seededRandom:x0,degToRad:y0,radToDeg:_0,isPowerOfTwo:v0,ceilPowerOfTwo:M0,floorPowerOfTwo:b0,setQuaternionFromProperEuler:S0,normalize:ot,denormalize:In},se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],g=s[0],m=s[3],p=s[6],b=s[1],E=s[4],v=s[7],P=s[2],A=s[5],C=s[8];return r[0]=o*g+a*b+c*P,r[3]=o*m+a*E+c*A,r[6]=o*p+a*v+c*C,r[1]=l*g+h*b+u*P,r[4]=l*m+h*E+u*A,r[7]=l*p+h*v+u*C,r[2]=d*g+f*b+x*P,r[5]=d*m+f*E+x*A,r[8]=d*p+f*v+x*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,x=t*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(s*l-h*n)*g,e[2]=(a*n-s*o)*g,e[3]=d*g,e[4]=(h*t-s*c)*g,e[5]=(s*r-a*t)*g,e[6]=f*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ac.makeScale(e,t)),this}rotate(e){return this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ac=new ze;function If(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function E0(){let i=Dr("canvas");return i.style.display="block",i}var ed={};function Sr(i){i in ed||(ed[i]=!0,console.warn(i))}function T0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function w0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function A0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var qe={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(i.r=Bs(i.r),i.g=Bs(i.g),i.b=Bs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?La:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var td=[.64,.33,.3,.6,.15,.06],nd=[.2126,.7152,.0722],id=[.3127,.329],sd=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe.define({[qt]:{primaries:td,whitePoint:id,transfer:La,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:nd,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:td,whitePoint:id,transfer:at,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:nd,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}});var xs,wl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xs===void 0&&(xs=Dr("canvas")),xs.width=e.width,xs.height=e.height;let n=xs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=xs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},R0=0,Jo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cc(s[o].image)):r.push(cc(s[o]))}else r=cc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var C0=0,kt=class i extends Ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=en,o=Fn,a=mn,c=ii,l=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Ln(),this.name="",this.source=new Jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ni:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ni:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=gf;kt.DEFAULT_ANISOTROPY=1;var nt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,v=(f+1)/2,P=(p+1)/2,A=(h+d)/4,C=(u+g)/4,R=(x+m)/4;return E>v&&E>P?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=C/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=R/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=C/r,s=R/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(u-g)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends Ai{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Jo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jo=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],x=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(u!==g||c!==d||l!==f||h!==x){let m=1-a,p=c*d+l*f+h*x+u*g,b=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let P=Math.sqrt(E),A=Math.atan2(P,p*b);m=Math.sin(m*A)/P,a=Math.sin(a*A)/P}let v=a*b;if(c=c*m+d*v,l=l*m+f*v,h=h*m+x*v,u=u*m+g*v,m===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+h*u+c*f-l*d,e[t+1]=c*x+h*d+l*u-a*f,e[t+2]=l*x+h*f+a*d-c*u,e[t+3]=h*x-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lc.copy(this).projectOnVector(e),this.sub(lc)}reflect(e){return this.sub(lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new w,od=new Dn,nn=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),mo.subVectors(this.max,dr),ys.subVectors(e.a,dr),_s.subVectors(e.b,dr),vs.subVectors(e.c,dr),gi.subVectors(_s,ys),xi.subVectors(vs,_s),Wi.subVectors(ys,vs);let t=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Wi.z,Wi.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Wi.z,0,-Wi.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Wi.y,Wi.x,0];return!hc(t,ys,_s,vs,mo)||(t=[1,0,0,0,1,0,0,0,1],!hc(t,ys,_s,vs,mo))?!1:(go.crossVectors(gi,xi),t=[go.x,go.y,go.z],hc(t,ys,_s,vs,mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xn=[new w,new w,new w,new w,new w,new w,new w,new w],An=new w,po=new nn,ys=new w,_s=new w,vs=new w,gi=new w,xi=new w,Wi=new w,dr=new w,mo=new w,go=new w,Xi=new w;function hc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xi.fromArray(i,r);let a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),c=e.dot(Xi),l=t.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var I0=new nn,fr=new w,uc=new w,ln=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):I0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(uc)),this.expandByPoint(fr.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new w,dc=new w,xo=new w,yi=new w,fc=new w,yo=new w,pc=new w,Ks=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dc.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(dc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xo),a=yi.dot(this.direction),c=-yi.dot(xo),l=yi.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dc).addScaledVector(xo,d),f}intersectSphere(e,t){$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,s,r){fc.subVectors(t,e),yo.subVectors(n,e),pc.crossVectors(fc,yo);let o=this.direction.dot(pc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,e);let c=a*this.direction.dot(yo.crossVectors(yi,yo));if(c<0)return null;let l=a*this.direction.dot(fc.cross(yi));if(l<0||c+l>o)return null;let h=-a*yi.dot(pc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,x,g,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,x=a*h,g=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+x*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=x+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,x=l*h,g=l*u;t[0]=d+g*a,t[4]=x*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-x,t[6]=g+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,x=l*h,g=l*u;t[0]=d-g*a,t[4]=-o*u,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,x=a*h,g=a*u;t[0]=c*h,t[4]=x*l-f,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=f*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=g-d*u,t[8]=x*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+x,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*c,f=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=o*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(P0,e,L0)}lookAt(e,t,n){let s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),_i.crossVectors(n,an),_i.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),_i.crossVectors(n,an)),_i.normalize(),_o.crossVectors(an,_i),s[0]=_i.x,s[4]=_o.x,s[8]=an.x,s[1]=_i.y,s[5]=_o.y,s[9]=an.y,s[2]=_i.z,s[6]=_o.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],g=n[6],m=n[10],p=n[14],b=n[3],E=n[7],v=n[11],P=n[15],A=s[0],C=s[4],R=s[8],y=s[12],_=s[1],I=s[5],F=s[9],k=s[13],G=s[2],K=s[6],X=s[10],ee=s[14],$=s[3],ae=s[7],fe=s[11],Te=s[15];return r[0]=o*A+a*_+c*G+l*$,r[4]=o*C+a*I+c*K+l*ae,r[8]=o*R+a*F+c*X+l*fe,r[12]=o*y+a*k+c*ee+l*Te,r[1]=h*A+u*_+d*G+f*$,r[5]=h*C+u*I+d*K+f*ae,r[9]=h*R+u*F+d*X+f*fe,r[13]=h*y+u*k+d*ee+f*Te,r[2]=x*A+g*_+m*G+p*$,r[6]=x*C+g*I+m*K+p*ae,r[10]=x*R+g*F+m*X+p*fe,r[14]=x*y+g*k+m*ee+p*Te,r[3]=b*A+E*_+v*G+P*$,r[7]=b*C+E*I+v*K+P*ae,r[11]=b*R+E*F+v*X+P*fe,r[15]=b*y+E*k+v*ee+P*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+g*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],g=e[13],m=e[14],p=e[15],b=u*m*l-g*d*l+g*c*f-a*m*f-u*c*p+a*d*p,E=x*d*l-h*m*l-x*c*f+o*m*f+h*c*p-o*d*p,v=h*g*l-x*u*l+x*a*f-o*g*f-h*a*p+o*u*p,P=x*u*c-h*g*c-x*a*d+o*g*d+h*a*m-o*u*m,A=t*b+n*E+s*v+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=b*C,e[1]=(g*d*r-u*m*r-g*s*f+n*m*f+u*s*p-n*d*p)*C,e[2]=(a*m*r-g*c*r+g*s*l-n*m*l-a*s*p+n*c*p)*C,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*C,e[4]=E*C,e[5]=(h*m*r-x*d*r+x*s*f-t*m*f-h*s*p+t*d*p)*C,e[6]=(x*c*r-o*m*r-x*s*l+t*m*l+o*s*p-t*c*p)*C,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*C,e[8]=v*C,e[9]=(x*u*r-h*g*r-x*n*f+t*g*f+h*n*p-t*u*p)*C,e[10]=(o*g*r-x*a*r+x*n*l-t*g*l-o*n*p+t*a*p)*C,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*C,e[12]=P*C,e[13]=(h*g*s-x*u*s+x*n*d-t*g*d-h*n*m+t*u*m)*C,e[14]=(x*a*s-o*g*s-x*n*c+t*g*c+o*n*m-t*a*m)*C,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,x=r*u,g=o*h,m=o*u,p=a*u,b=c*l,E=c*h,v=c*u,P=n.x,A=n.y,C=n.z;return s[0]=(1-(g+p))*P,s[1]=(f+v)*P,s[2]=(x-E)*P,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(d+p))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(x+E)*C,s[9]=(m-b)*C,s[10]=(1-(d+g))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Rn.copy(this);let l=1/r,h=1/o,u=1/a;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ei){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,x;if(a===ei)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Zo)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ei){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*l,f=(n+s)*h,x,g;if(a===ei)x=(o+r)*u,g=-2*u;else if(a===Zo)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=g,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ms=new w,Rn=new Ne,P0=new w(0,0,0),L0=new w(1,1,1),_i=new w,_o=new w,an=new w,ad=new Ne,cd=new Dn,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cd.setFromEuler(this),this.setFromQuaternion(cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},D0=0,ld=new w,bs=new Dn,qn=new Ne,vo=new w,pr=new w,N0=new w,U0=new Dn,hd=new w(1,0,0),ud=new w(0,1,0),dd=new w(0,0,1),fd={type:"added"},O0={type:"removed"},Ss={type:"childadded",child:null},mc={type:"childremoved",child:null},xt=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new kn,n=new Dn,s=new w(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new ze}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(hd,e)}rotateY(e){return this.rotateOnAxis(ud,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return ld.copy(e).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hd,e)}translateY(e){return this.translateOnAxis(ud,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vo.copy(e):vo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(pr,vo,this.up):qn.lookAt(vo,pr,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(qn),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fd),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O0),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fd),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,N0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,U0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};xt.DEFAULT_UP=new w(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new w,Yn=new w,gc=new w,Kn=new w,Es=new w,Ts=new w,pd=new w,xc=new w,yc=new w,_c=new w,vc=new nt,Mc=new nt,bc=new nt,Si=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),Yn.subVectors(n,t),gc.subVectors(e,t);let o=Cn.dot(Cn),a=Cn.dot(Yn),c=Cn.dot(gc),l=Yn.dot(Yn),h=Yn.dot(gc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return vc.setScalar(0),Mc.setScalar(0),bc.setScalar(0),vc.fromBufferAttribute(e,t),Mc.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vc,r.x),o.addScaledVector(Mc,r.y),o.addScaledVector(bc,r.z),o}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),Yn.subVectors(e,t),Cn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Cn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,n),Ts.subVectors(r,n),xc.subVectors(e,n);let c=Es.dot(xc),l=Ts.dot(xc);if(c<=0&&l<=0)return t.copy(n);yc.subVectors(e,s);let h=Es.dot(yc),u=Ts.dot(yc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Es,o);_c.subVectors(e,r);let f=Es.dot(_c),x=Ts.dot(_c);if(x>=0&&f<=x)return t.copy(r);let g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(Ts,a);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return pd.subVectors(r,s),a=(u-h)/(u-h+(f-x)),t.copy(s).addScaledVector(pd,a);let p=1/(m+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(Es,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Sc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=_h(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Sc(o,r,e+1/3),this.g=Sc(o,r,e),this.b=Sc(o,r,e-1/3)}return qe.toWorkingColorSpace(this,s),this}setStyle(e,t=gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=Pf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return qe.fromWorkingColorSpace(Xt.copy(this),e),Math.round(Lt(Xt.r*255,0,255))*65536+Math.round(Lt(Xt.g*255,0,255))*256+Math.round(Lt(Xt.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=gt){qe.fromWorkingColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Mo);let n=Ar(vi.h,Mo.h,t),s=Ar(vi.s,Mo.s,t),r=Ar(vi.l,Mo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new we;we.NAMES=Pf;var F0=0,sn=class extends Ai{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Ln(),this.name="",this.blending=Fs,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Gc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(n.blending=this.blending),this.side!==gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vc&&(n.blendSrc=this.blendSrc),this.blendDst!==Gc&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ju&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mt=class extends sn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new w,bo=new se,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tl,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tl&&(e.usage=this.usage),e}};var ea=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ta=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},k0=0,pn=new Ne,Ec=new xt,ws=new w,cn=new nn,mr=new nn,Ft=new w,vt=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(If(e)?ta:ea)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return Ec.lookAt(e),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(cn.min,mr.min),cn.expandByPoint(Ft),Ft.addVectors(cn.max,mr.max),cn.expandByPoint(Ft)):(cn.expandByPoint(mr.min),cn.expandByPoint(mr.max))}cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ft.fromBufferAttribute(a,l),c&&(ws.fromBufferAttribute(e,l),Ft.add(ws)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new w,c[R]=new w;let l=new w,h=new w,u=new w,d=new se,f=new se,x=new se,g=new w,m=new w;function p(R,y,_){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,y),x.fromBufferAttribute(r,_),h.sub(l),u.sub(l),f.sub(d),x.sub(d);let I=1/(f.x*x.y-x.x*f.y);isFinite(I)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(I),a[R].add(g),a[y].add(g),a[_].add(g),c[R].add(m),c[y].add(m),c[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,y=b.length;R<y;++R){let _=b[R],I=_.start,F=_.count;for(let k=I,G=I+F;k<G;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let E=new w,v=new w,P=new w,A=new w;function C(R){P.fromBufferAttribute(s,R),A.copy(P);let y=a[R];E.copy(y),E.sub(P.multiplyScalar(P.dot(y))).normalize(),v.crossVectors(A,y);let I=v.dot(c[R])<0?-1:1;o.setXYZW(R,E.x,E.y,E.z,I)}for(let R=0,y=b.length;R<y;++R){let _=b[R],I=_.start,F=_.count;for(let k=I,G=I+F;k<G;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new w,r=new w,o=new w,a=new w,c=new w,l=new w,h=new w,u=new w;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*h;for(let p=0;p<h;p++)d[x++]=l[f++]}return new Et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},md=new Ne,$i=new Ks,So=new ln,gd=new w,Eo=new w,To=new w,wo=new w,Tc=new w,Ao=new w,xd=new w,Ro=new w,Q=class extends xt{constructor(e=new vt,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Tc.fromBufferAttribute(u,e),o?Ao.addScaledVector(Tc,h):Ao.addScaledVector(Tc.sub(t),h))}t.add(Ao)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(So.containsPoint($i.origin)===!1&&($i.intersectSphere(So,gd)===null||$i.origin.distanceToSquared(gd)>(e.far-e.near)**2))&&(md.copy(r).invert(),$i.copy(e.ray).applyMatrix4(md),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=o[m.materialIndex],b=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,P=E;v<P;v+=3){let A=a.getX(v),C=a.getX(v+1),R=a.getX(v+2);s=Co(this,p,e,n,l,h,u,A,C,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let b=a.getX(m),E=a.getX(m+1),v=a.getX(m+2);s=Co(this,o,e,n,l,h,u,b,E,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=o[m.materialIndex],b=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,P=E;v<P;v+=3){let A=v,C=v+1,R=v+2;s=Co(this,p,e,n,l,h,u,A,C,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let b=m,E=m+1,v=m+2;s=Co(this,o,e,n,l,h,u,b,E,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function B0(i,e,t,n,s,r,o,a){let c;if(e.side===tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===gn,a),c===null)return null;Ro.copy(a),Ro.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ro);return l<t.near||l>t.far?null:{distance:l,point:Ro.clone(),object:i}}function Co(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Eo),i.getVertexPosition(c,To),i.getVertexPosition(l,wo);let h=B0(i,e,t,n,Eo,To,wo,xd);if(h){let u=new w;Si.getBarycoord(xd,Eo,To,wo,u),s&&(h.uv=Si.getInterpolatedAttribute(s,a,c,l,u,new se)),r&&(h.uv1=Si.getInterpolatedAttribute(r,a,c,l,u,new se)),o&&(h.normal=Si.getInterpolatedAttribute(o,a,c,l,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new w,materialIndex:0};Si.getNormal(Eo,To,wo,d.normal),h.face=d,h.barycoord=u}return h}var Rt=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function x(g,m,p,b,E,v,P,A,C,R,y){let _=v/C,I=P/R,F=v/2,k=P/2,G=A/2,K=C+1,X=R+1,ee=0,$=0,ae=new w;for(let fe=0;fe<X;fe++){let Te=fe*I-k;for(let We=0;We<K;We++){let ct=We*_-F;ae[g]=ct*b,ae[m]=Te*E,ae[p]=G,l.push(ae.x,ae.y,ae.z),ae[g]=0,ae[m]=0,ae[p]=A>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(We/C),u.push(1-fe/R),ee+=1}}for(let fe=0;fe<R;fe++)for(let Te=0;Te<C;Te++){let We=d+Te+K*fe,ct=d+Te+K*(fe+1),Y=d+(Te+1)+K*(fe+1),ie=d+(Te+1)+K*fe;c.push(We,ct,ie),c.push(ct,Y,ie),$+=6}a.addGroup(f,$,y),f+=$,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=Zs(i[t]);for(let s in n)e[s]=n[s]}return e}function z0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var H0={clone:Zs,merge:Jt},V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends sn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},na=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new w,yd=new se,_d=new se,Dt=class extends na{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,yd,_d),t.subVectors(_d,yd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},As=-90,Rs=1,Cl=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(As,Rs,e,t);s.layers=this.layers,this.add(s);let r=new Dt(As,Rs,e,t);r.layers=this.layers,this.add(r);let o=new Dt(As,Rs,e,t);o.layers=this.layers,this.add(o);let a=new Dt(As,Rs,e,t);a.layers=this.layers,this.add(a);let c=new Dt(As,Rs,e,t);c.layers=this.layers,this.add(c);let l=new Dt(As,Rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ia=class extends kt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Vs,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Il=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rt(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Ti});r.uniforms.tEquirect.value=t;let o=new Q(s,r),a=t.minFilter;return t.minFilter===Fn&&(t.minFilter=en),new Cl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},wc=new w,W0=new w,X0=new ze,jn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wc.subVectors(n,t).cross(W0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||X0.getNormalMatrix(e),s=this.coplanarPoint(wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new ln,Io=new w,Nr=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],x=s[9],g=s[10],m=s[11],p=s[12],b=s[13],E=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,m-f,v-p).normalize(),n[1].setComponents(c+r,d+l,m+f,v+p).normalize(),n[2].setComponents(c+o,d+h,m+x,v+b).normalize(),n[3].setComponents(c-o,d-h,m-x,v-b).normalize(),n[4].setComponents(c-a,d-u,m-g,v-E).normalize(),t===ei)n[5].setComponents(c+a,d+u,m+g,v+E).normalize();else if(t===Zo)n[5].setComponents(a,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Io.x=s.normal.x>0?e.max.x:e.min.x,Io.y=s.normal.y>0?e.max.y:e.min.y,Io.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Df(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let g=u[f];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ct=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let b=p*d-o;for(let E=0;E<l;E++){let v=E*u-r;x.push(v,-b,0),g.push(0,0,1),m.push(E/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let E=b+l*p,v=b+l*(p+1),P=b+1+l*(p+1),A=b+1+l*p;f.push(E,v,A),f.push(v,P,A)}this.setIndex(f),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(g,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},q0=`#ifdef USE_ALPHAHASH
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
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q0=`#ifdef USE_AOMAP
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
#endif`,eg=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,og=`#ifdef USE_IRIDESCENCE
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
#endif`,ag=`#ifdef USE_BUMPMAP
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gg=`#define PI 3.141592653589793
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
} // validated`,xg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
	
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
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
}`,Ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Og=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kg=`uniform bool receiveShadow;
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
#endif`,Bg=`#ifdef USE_ENVMAP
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
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wg=`PhysicalMaterial material;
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
#endif`,Xg=`struct PhysicalMaterial {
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
}`,$g=`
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
#endif`,Kg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ex=`#ifdef USE_MAP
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
#endif`,nx=`#if defined( USE_POINTS_UV )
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
#endif`,ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ox=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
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
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dx=`#ifndef FLAT_SHADED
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
#endif`,px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mx=`#ifdef USE_NORMALMAP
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
#endif`,gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tx=`#ifdef DITHERING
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
#endif`,Ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Px=`float getShadowMask() {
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
}`,Lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bx=`#ifndef saturate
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
#endif`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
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
}`,Kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zx=`varying vec3 vWorldDirection;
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
}`,jx=`#include <common>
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
}`,Qx=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ey=`#define DISTANCE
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
}`,ty=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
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
}`,ry=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ay=`uniform vec3 diffuse;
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
}`,cy=`#define LAMBERT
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
}`,ly=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,uy=`#define MATCAP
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
}`,dy=`#define NORMAL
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
}`,fy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,gy=`#define STANDARD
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
}`,xy=`#define STANDARD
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
}`,yy=`#define TOON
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
}`,_y=`#define TOON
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
}`,vy=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,Sy=`uniform vec3 color;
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
}`,Ey=`uniform float rotation;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:q0,alphahash_pars_fragment:Y0,alphamap_fragment:K0,alphamap_pars_fragment:Z0,alphatest_fragment:J0,alphatest_pars_fragment:j0,aomap_fragment:Q0,aomap_pars_fragment:eg,batching_pars_vertex:tg,batching_vertex:ng,begin_vertex:ig,beginnormal_vertex:sg,bsdfs:rg,iridescence_fragment:og,bumpmap_pars_fragment:ag,clipping_planes_fragment:cg,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:hg,clipping_planes_vertex:ug,color_fragment:dg,color_pars_fragment:fg,color_pars_vertex:pg,color_vertex:mg,common:gg,cube_uv_reflection_fragment:xg,defaultnormal_vertex:yg,displacementmap_pars_vertex:_g,displacementmap_vertex:vg,emissivemap_fragment:Mg,emissivemap_pars_fragment:bg,colorspace_fragment:Sg,colorspace_pars_fragment:Eg,envmap_fragment:Tg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Ag,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:Bg,envmap_vertex:Cg,fog_vertex:Ig,fog_pars_vertex:Pg,fog_fragment:Lg,fog_pars_fragment:Dg,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Ug,lights_lambert_fragment:Og,lights_lambert_pars_fragment:Fg,lights_pars_begin:kg,lights_toon_fragment:zg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Gg,lights_physical_fragment:Wg,lights_physical_pars_fragment:Xg,lights_fragment_begin:$g,lights_fragment_maps:qg,lights_fragment_end:Yg,logdepthbuf_fragment:Kg,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:jg,map_fragment:Qg,map_pars_fragment:ex,map_particle_fragment:tx,map_particle_pars_fragment:nx,metalnessmap_fragment:ix,metalnessmap_pars_fragment:sx,morphinstance_vertex:rx,morphcolor_vertex:ox,morphnormal_vertex:ax,morphtarget_pars_vertex:cx,morphtarget_vertex:lx,normal_fragment_begin:hx,normal_fragment_maps:ux,normal_pars_fragment:dx,normal_pars_vertex:fx,normal_vertex:px,normalmap_pars_fragment:mx,clearcoat_normal_fragment_begin:gx,clearcoat_normal_fragment_maps:xx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:_x,opaque_fragment:vx,packing:Mx,premultiplied_alpha_fragment:bx,project_vertex:Sx,dithering_fragment:Ex,dithering_pars_fragment:Tx,roughnessmap_fragment:wx,roughnessmap_pars_fragment:Ax,shadowmap_pars_fragment:Rx,shadowmap_pars_vertex:Cx,shadowmap_vertex:Ix,shadowmask_pars_fragment:Px,skinbase_vertex:Lx,skinning_pars_vertex:Dx,skinning_vertex:Nx,skinnormal_vertex:Ux,specularmap_fragment:Ox,specularmap_pars_fragment:Fx,tonemapping_fragment:kx,tonemapping_pars_fragment:Bx,transmission_fragment:zx,transmission_pars_fragment:Hx,uv_pars_fragment:Vx,uv_pars_vertex:Gx,uv_vertex:Wx,worldpos_vertex:Xx,background_vert:$x,background_frag:qx,backgroundCube_vert:Yx,backgroundCube_frag:Kx,cube_vert:Zx,cube_frag:Jx,depth_vert:jx,depth_frag:Qx,distanceRGBA_vert:ey,distanceRGBA_frag:ty,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ry,meshbasic_vert:oy,meshbasic_frag:ay,meshlambert_vert:cy,meshlambert_frag:ly,meshmatcap_vert:hy,meshmatcap_frag:uy,meshnormal_vert:dy,meshnormal_frag:fy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:xy,meshtoon_vert:yy,meshtoon_frag:_y,points_vert:vy,points_frag:My,shadow_vert:by,shadow_frag:Sy,sprite_vert:Ey,sprite_frag:Ty},re={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},On={basic:{uniforms:Jt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Jt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new we(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Jt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Jt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Jt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new we(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Jt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Jt([re.points,re.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Jt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Jt([re.common,re.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Jt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Jt([re.sprite,re.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Jt([re.common,re.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Jt([re.lights,re.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};On.physical={uniforms:Jt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Po={r:0,b:0,g:0},Yi=new kn,wy=new Ne;function Ay(i,e,t,n,s,r,o){let a=new we(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function x(b){let E=b.isScene===!0?b.background:null;return E&&E.isTexture&&(E=(b.backgroundBlurriness>0?t:e).get(E)),E}function g(b){let E=!1,v=x(b);v===null?p(a,c):v&&v.isColor&&(p(v,1),E=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,E){let v=x(E);v&&(v.isCubeTexture||v.mapping===Ia)?(h===void 0&&(h=new Q(new Rt(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Zs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Yi.copy(E.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wy.makeRotationFromEuler(Yi)),h.material.toneMapped=qe.getTransfer(v.colorSpace)!==at,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Q(new Ct(2,2),new Bn({name:"BackgroundMaterial",uniforms:Zs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=qe.getTransfer(v.colorSpace)!==at,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,E){b.getRGB(Po,Lf(i)),n.buffers.color.setClear(Po.r,Po.g,Po.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(b,E=1){a.set(b),c=E,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:g,addToRenderList:m}}function Ry(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(_,I,F,k,G){let K=!1,X=u(k,F,I);r!==X&&(r=X,l(r.object)),K=f(_,k,F,G),K&&x(_,k,F,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(_,I,F,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,I,F){let k=F.wireframe===!0,G=n[_.id];G===void 0&&(G={},n[_.id]=G);let K=G[I.id];K===void 0&&(K={},G[I.id]=K);let X=K[k];return X===void 0&&(X=d(c()),K[k]=X),X}function d(_){let I=[],F=[],k=[];for(let G=0;G<t;G++)I[G]=0,F[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:k,object:_,attributes:{},index:null}}function f(_,I,F,k){let G=r.attributes,K=I.attributes,X=0,ee=F.getAttributes();for(let $ in ee)if(ee[$].location>=0){let fe=G[$],Te=K[$];if(Te===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(Te=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(Te=_.instanceColor)),fe===void 0||fe.attribute!==Te||Te&&fe.data!==Te.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function x(_,I,F,k){let G={},K=I.attributes,X=0,ee=F.getAttributes();for(let $ in ee)if(ee[$].location>=0){let fe=K[$];fe===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(fe=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(fe=_.instanceColor));let Te={};Te.attribute=fe,fe&&fe.data&&(Te.data=fe.data),G[$]=Te,X++}r.attributes=G,r.attributesNum=X,r.index=k}function g(){let _=r.newAttributes;for(let I=0,F=_.length;I<F;I++)_[I]=0}function m(_){p(_,0)}function p(_,I){let F=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;F[_]=1,k[_]===0&&(i.enableVertexAttribArray(_),k[_]=1),G[_]!==I&&(i.vertexAttribDivisor(_,I),G[_]=I)}function b(){let _=r.newAttributes,I=r.enabledAttributes;for(let F=0,k=I.length;F<k;F++)I[F]!==_[F]&&(i.disableVertexAttribArray(F),I[F]=0)}function E(_,I,F,k,G,K,X){X===!0?i.vertexAttribIPointer(_,I,F,G,K):i.vertexAttribPointer(_,I,F,k,G,K)}function v(_,I,F,k){g();let G=k.attributes,K=F.getAttributes(),X=I.defaultAttributeValues;for(let ee in K){let $=K[ee];if($.location>=0){let ae=G[ee];if(ae===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor)),ae!==void 0){let fe=ae.normalized,Te=ae.itemSize,We=e.get(ae);if(We===void 0)continue;let ct=We.buffer,Y=We.type,ie=We.bytesPerElement,Me=Y===i.INT||Y===i.UNSIGNED_INT||ae.gpuType===dh;if(ae.isInterleavedBufferAttribute){let ce=ae.data,Pe=ce.stride,Ue=ae.offset;if(ce.isInstancedInterleavedBuffer){for(let Xe=0;Xe<$.locationSize;Xe++)p($.location+Xe,ce.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Xe=0;Xe<$.locationSize;Xe++)m($.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Xe=0;Xe<$.locationSize;Xe++)E($.location+Xe,Te/$.locationSize,Y,fe,Pe*ie,(Ue+Te/$.locationSize*Xe)*ie,Me)}else{if(ae.isInstancedBufferAttribute){for(let ce=0;ce<$.locationSize;ce++)p($.location+ce,ae.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ce=0;ce<$.locationSize;ce++)m($.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let ce=0;ce<$.locationSize;ce++)E($.location+ce,Te/$.locationSize,Y,fe,Te*ie,Te/$.locationSize*ce*ie,Me)}}else if(X!==void 0){let fe=X[ee];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv($.location,fe);break;case 3:i.vertexAttrib3fv($.location,fe);break;case 4:i.vertexAttrib4fv($.location,fe);break;default:i.vertexAttrib1fv($.location,fe)}}}}b()}function P(){R();for(let _ in n){let I=n[_];for(let F in I){let k=I[F];for(let G in k)h(k[G].object),delete k[G];delete I[F]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let F in I){let k=I[F];for(let G in k)h(k[G].object),delete k[G];delete I[F]}delete n[_.id]}function C(_){for(let I in n){let F=n[I];if(F[_.id]===void 0)continue;let k=F[_.id];for(let G in k)h(k[G].object),delete k[G];delete F[_.id]}}function R(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function Cy(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Iy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==mn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let R=C===Wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ii&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Pn&&!R)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=x>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:v,vertexTextures:P,maxSamples:A}}function Py(i){let e=this,t=null,n=0,s=!1,r=!1,o=new jn,a=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,E=b*4,v=p.clippingState||null;c.value=v,v=h(x,d,E,f);for(let P=0;P!==E;++P)v[P]=t[P];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let p=f+g*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,v=f;E!==g;++E,v+=4)o.copy(u[E]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Ly(i){let e=new WeakMap;function t(o,a){return a===Jc?o.mapping=Vs:a===jc&&(o.mapping=Gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jc||a===jc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Il(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Js=class extends na{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Os=4,vd=[.125,.215,.35,.446,.526,.582],ji=20,Ac=new Js,Md=new we,Rc=null,Cc=0,Ic=0,Pc=!1,Zi=(1+Math.sqrt(5))/2,Cs=1/Zi,bd=[new w(-Zi,Cs,0),new w(Zi,Cs,0),new w(-Cs,0,Zi),new w(Cs,0,Zi),new w(0,Zi,-Cs),new w(0,Zi,Cs),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],sa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Rc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rc,Cc,Ic),this._renderer.xr.enabled=Pc,e.scissorTest=!1,Lo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Wr,format:mn,colorSpace:qt,depthBuffer:!1},s=Sd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dy(r)),this._blurMaterial=Ny(r,e,t)}return s}_compileMaterial(e){let t=new Q(this._lodPlanes[0],e);this._renderer.compile(t,Ac)}_sceneToCubeUV(e,t,n,s){let a=new Dt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Md),h.toneMapping=wi,h.autoClear=!1;let f=new mt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),x=new Q(new Rt,f),g=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,g=!0):(f.color.copy(Md),g=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let E=this._cubeSize;Lo(s,b*E,p>2?E:0,E,E),h.setRenderTarget(s),g&&h.render(x,a),h.render(e,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Vs||e.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ed());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Q(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Lo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ac)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bd[(s-r-1)%bd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Q(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ji-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):ji;m>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);let p=[],b=0;for(let C=0;C<ji;++C){let R=C/g,y=Math.exp(-R*R/2);p.push(y),C===0?b+=y:C<m&&(b+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:E}=this;d.dTheta.value=x,d.mipInt.value=E-n;let v=this._sizeLods[s],P=3*v*(s>E-Os?s-E+Os:0),A=4*(this._cubeSize-v);Lo(t,P,A,3*v,2*v),c.setRenderTarget(t),c.render(u,Ac)}};function Dy(i){let e=[],t=[],n=[],s=i,r=i-Os+1+vd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Os?c=vd[o-i+Os-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,b=new Float32Array(g*x*f),E=new Float32Array(m*x*f),v=new Float32Array(p*x*f);for(let A=0;A<f;A++){let C=A%3*2/3-1,R=A>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];b.set(y,g*x*A),E.set(d,m*x*A);let _=[A,A,A,A,A,A];v.set(_,p*x*A)}let P=new vt;P.setAttribute("position",new Et(b,g)),P.setAttribute("uv",new Et(E,m)),P.setAttribute("faceIndex",new Et(v,p)),e.push(P),s>Os&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sd(i,e,t){let n=new si(i,e,t);return n.texture.mapping=Ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ny(i,e,t){let n=new Float32Array(ji),s=new w(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vh(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Ed(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Td(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function vh(){return`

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
	`}function Uy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Jc||c===jc,h=c===Vs||c===Gs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new sa(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new sa(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Oy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fy(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let x in d)e.update(d[x],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let g=f[x];for(let m=0,p=g.length;m<p;m++)e.update(g[m],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let b=f.array;g=f.version;for(let E=0,v=b.length;E<v;E+=3){let P=b[E+0],A=b[E+1],C=b[E+2];d.push(P,A,A,C,C,P)}}else if(x!==void 0){let b=x.array;g=x.version;for(let E=0,v=b.length/3-1;E<v;E+=3){let P=E+0,A=E+1,C=E+2;d.push(P,A,A,C,C,P)}}else return;let m=new(If(d)?ta:ea)(d,1);m.version=g;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ky(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,d*o,x),t.update(f,n,x))}function h(d,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];t.update(m,n,1)}function u(d,f,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,x);let p=0;for(let b=0;b<x;b++)p+=f[b]*g[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function By(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zy(i,e,t){let n=new WeakMap,s=new nt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],E=0;f===!0&&(E=1),x===!0&&(E=2),g===!0&&(E=3);let v=a.attributes.position.count*E,P=1;v>e.maxTextureSize&&(P=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*P*4*u),C=new jo(A,v,P,u);C.type=Pn,C.needsUpdate=!0;let R=E*4;for(let _=0;_<u;_++){let I=m[_],F=p[_],k=b[_],G=v*P*4*_;for(let K=0;K<I.count;K++){let X=K*R;f===!0&&(s.fromBufferAttribute(I,K),A[G+X+0]=s.x,A[G+X+1]=s.y,A[G+X+2]=s.z,A[G+X+3]=0),x===!0&&(s.fromBufferAttribute(F,K),A[G+X+4]=s.x,A[G+X+5]=s.y,A[G+X+6]=s.z,A[G+X+7]=0),g===!0&&(s.fromBufferAttribute(k,K),A[G+X+8]=s.x,A[G+X+9]=s.y,A[G+X+10]=s.z,A[G+X+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new se(v,P)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Hy(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ra=class extends kt{constructor(e,t,n,s,r,o,a,c,l,h=ks){if(h!==ks&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ks&&(n=Qi),n===void 0&&h===Xs&&(n=Ws),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:$t,this.minFilter=c!==void 0?c:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Nf=new kt,wd=new ra(1,1),Uf=new jo,Of=new Rl,Ff=new ia,Ad=[],Rd=[],Cd=new Float32Array(16),Id=new Float32Array(9),Pd=new Float32Array(4);function tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Da(i,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function Wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function $y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Pd.set(n),i.uniformMatrix2fv(this.addr,!1,Pd),Ut(t,n)}}function qy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Id.set(n),i.uniformMatrix3fv(this.addr,!1,Id),Ut(t,n)}}function Yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),Ut(t,n)}}function Ky(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function Qy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function i_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wd.compareFunction=Rf,r=wd):r=Nf,t.setTexture2D(e||r,s)}function s_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Of,s)}function r_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ff,s)}function o_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Uf,s)}function a_(i){switch(i){case 5126:return Vy;case 35664:return Gy;case 35665:return Wy;case 35666:return Xy;case 35674:return $y;case 35675:return qy;case 35676:return Yy;case 5124:case 35670:return Ky;case 35667:case 35671:return Zy;case 35668:case 35672:return Jy;case 35669:case 35673:return jy;case 5125:return Qy;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}function c_(i,e){i.uniform1fv(this.addr,e)}function l_(i,e){let t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function h_(i,e){let t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function u_(i,e){let t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function d_(i,e){let t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function f_(i,e){let t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function p_(i,e){let t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function m_(i,e){i.uniform1iv(this.addr,e)}function g_(i,e){i.uniform2iv(this.addr,e)}function x_(i,e){i.uniform3iv(this.addr,e)}function y_(i,e){i.uniform4iv(this.addr,e)}function __(i,e){i.uniform1uiv(this.addr,e)}function v_(i,e){i.uniform2uiv(this.addr,e)}function M_(i,e){i.uniform3uiv(this.addr,e)}function b_(i,e){i.uniform4uiv(this.addr,e)}function S_(i,e,t){let n=this.cache,s=e.length,r=Da(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Nf,r[o])}function E_(i,e,t){let n=this.cache,s=e.length,r=Da(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Of,r[o])}function T_(i,e,t){let n=this.cache,s=e.length,r=Da(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ff,r[o])}function w_(i,e,t){let n=this.cache,s=e.length,r=Da(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Uf,r[o])}function A_(i){switch(i){case 5126:return c_;case 35664:return l_;case 35665:return h_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return __;case 36294:return v_;case 36295:return M_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return w_}}var Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=a_(t.type)}},Ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A_(t.type)}},Dl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function Ld(i,e){i.seq.push(e),i.map[e.id]=e}function R_(i,e,t){let n=i.name,s=n.length;for(Lc.lastIndex=0;;){let r=Lc.exec(n),o=Lc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ld(t,l===void 0?new Pl(a,i,e):new Ll(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Dl(a),Ld(t,u)),t=u}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);R_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Dd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var C_=37297,I_=0;function P_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Nd=new ze;function L_(i){qe._getMatrix(Nd,qe.workingColorSpace,i);let e=`mat3( ${Nd.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case La:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ud(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+P_(i.getShaderSource(e),o)}else return s}function D_(i,e){let t=L_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function N_(i,e){let t;switch(e){case Wm:t="Linear";break;case Xm:t="Reinhard";break;case $m:t="Cineon";break;case hh:t="ACESFilmic";break;case Ym:t="AgX";break;case Km:t="Neutral";break;case qm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Do=new w;function U_(){qe.getLuminanceCoefficients(Do);let i=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function F_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function k_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Er(i){return i!==""}function Od(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var B_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(B_,H_)}var z_=new Map;function H_(i,e){let t=Ve[e];if(t===void 0){let n=z_.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nl(t)}var V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(i){return i.replace(V_,G_)}function G_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function W_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function X_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vs:case Gs:e="ENVMAP_TYPE_CUBE";break;case Ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Gs&&(e="ENVMAP_MODE_REFRACTION"),e}function q_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mf:e="ENVMAP_BLENDING_MULTIPLY";break;case Vm:e="ENVMAP_BLENDING_MIX";break;case Gm:e="ENVMAP_BLENDING_ADD";break}return e}function Y_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function K_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=W_(t),l=X_(t),h=$_(t),u=q_(t),d=Y_(t),f=O_(t),x=F_(r),g=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Er).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Er).join(`
`),p.length>0&&(p+=`
`)):(m=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),p=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?Ve.tonemapping_pars_fragment:"",t.toneMapping!==wi?N_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,D_("linearToOutputTexel",t.outputColorSpace),U_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Er).join(`
`)),o=Nl(o),o=Od(o,t),o=Fd(o,t),a=Nl(a),a=Od(a,t),a=Fd(a,t),o=kd(o),a=kd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=b+m+o,v=b+p+a,P=Dd(s,s.VERTEX_SHADER,E),A=Dd(s,s.FRAGMENT_SHADER,v);s.attachShader(g,P),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(I){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g).trim(),k=s.getShaderInfoLog(P).trim(),G=s.getShaderInfoLog(A).trim(),K=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,P,A);else{let ee=Ud(s,P,"vertex"),$=Ud(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+ee+`
`+$)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||G==="")&&(X=!1);X&&(I.diagnostics={runnable:K,programLog:F,vertexShader:{log:k,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(P),s.deleteShader(A),R=new zs(s,g),y=k_(s,g)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(g,C_)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=A,this}var Z_=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ol(e),t.set(e,n)),n}},Ol=class{constructor(e){this.id=Z_++,this.code=e,this.usedTimes=0}};function J_(i,e,t,n,s,r,o){let a=new Qo,c=new Ul,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,_,I,F,k){let G=F.fog,K=k.geometry,X=y.isMeshStandardMaterial?F.environment:null,ee=(y.isMeshStandardMaterial?t:e).get(y.envMap||X),$=ee&&ee.mapping===Ia?ee.image.height:null,ae=x[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let fe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Te=fe!==void 0?fe.length:0,We=0;K.morphAttributes.position!==void 0&&(We=1),K.morphAttributes.normal!==void 0&&(We=2),K.morphAttributes.color!==void 0&&(We=3);let ct,Y,ie,Me;if(ae){let rt=On[ae];ct=rt.vertexShader,Y=rt.fragmentShader}else ct=y.vertexShader,Y=y.fragmentShader,c.update(y),ie=c.getVertexShaderID(y),Me=c.getFragmentShaderID(y);let ce=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Ue=k.isInstancedMesh===!0,Xe=k.isBatchedMesh===!0,yt=!!y.map,je=!!y.matcap,St=!!ee,U=!!y.aoMap,dn=!!y.lightMap,Ke=!!y.bumpMap,Ze=!!y.normalMap,Ce=!!y.displacementMap,dt=!!y.emissiveMap,Re=!!y.metalnessMap,T=!!y.roughnessMap,M=y.anisotropy>0,z=y.clearcoat>0,Z=y.dispersion>0,j=y.iridescence>0,q=y.sheen>0,Se=y.transmission>0,le=M&&!!y.anisotropyMap,pe=z&&!!y.clearcoatMap,Qe=z&&!!y.clearcoatNormalMap,te=z&&!!y.clearcoatRoughnessMap,ge=j&&!!y.iridescenceMap,Ie=j&&!!y.iridescenceThicknessMap,Le=q&&!!y.sheenColorMap,xe=q&&!!y.sheenRoughnessMap,Je=!!y.specularMap,He=!!y.specularColorMap,lt=!!y.specularIntensityMap,L=Se&&!!y.transmissionMap,oe=Se&&!!y.thicknessMap,W=!!y.gradientMap,J=!!y.alphaMap,de=y.alphaTest>0,he=!!y.alphaHash,ke=!!y.extensions,_t=wi;y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Gt={shaderID:ae,shaderType:y.type,shaderName:y.name,vertexShader:ct,fragmentShader:Y,defines:y.defines,customVertexShaderID:ie,customFragmentShaderID:Me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Xe,batchingColor:Xe&&k._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&k.instanceColor!==null,instancingMorph:Ue&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:qt,alphaToCoverage:!!y.alphaToCoverage,map:yt,matcap:je,envMap:St,envMapMode:St&&ee.mapping,envMapCubeUVHeight:$,aoMap:U,lightMap:dn,bumpMap:Ke,normalMap:Ze,displacementMap:d&&Ce,emissiveMap:dt,normalMapObjectSpace:Ze&&y.normalMapType===e0,normalMapTangentSpace:Ze&&y.normalMapType===Af,metalnessMap:Re,roughnessMap:T,anisotropy:M,anisotropyMap:le,clearcoat:z,clearcoatMap:pe,clearcoatNormalMap:Qe,clearcoatRoughnessMap:te,dispersion:Z,iridescence:j,iridescenceMap:ge,iridescenceThicknessMap:Ie,sheen:q,sheenColorMap:Le,sheenRoughnessMap:xe,specularMap:Je,specularColorMap:He,specularIntensityMap:lt,transmission:Se,transmissionMap:L,thicknessMap:oe,gradientMap:W,opaque:y.transparent===!1&&y.blending===Fs&&y.alphaToCoverage===!1,alphaMap:J,alphaTest:de,alphaHash:he,combine:y.combine,mapUv:yt&&g(y.map.channel),aoMapUv:U&&g(y.aoMap.channel),lightMapUv:dn&&g(y.lightMap.channel),bumpMapUv:Ke&&g(y.bumpMap.channel),normalMapUv:Ze&&g(y.normalMap.channel),displacementMapUv:Ce&&g(y.displacementMap.channel),emissiveMapUv:dt&&g(y.emissiveMap.channel),metalnessMapUv:Re&&g(y.metalnessMap.channel),roughnessMapUv:T&&g(y.roughnessMap.channel),anisotropyMapUv:le&&g(y.anisotropyMap.channel),clearcoatMapUv:pe&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:xe&&g(y.sheenRoughnessMap.channel),specularMapUv:Je&&g(y.specularMap.channel),specularColorMapUv:He&&g(y.specularColorMap.channel),specularIntensityMapUv:lt&&g(y.specularIntensityMap.channel),transmissionMapUv:L&&g(y.transmissionMap.channel),thicknessMapUv:oe&&g(y.thicknessMap.channel),alphaMapUv:J&&g(y.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ze||M),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!K.attributes.uv&&(yt||J),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pe,skinning:k.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:We,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:yt&&y.map.isVideoTexture===!0&&qe.getTransfer(y.map.colorSpace)===at,decodeVideoTextureEmissive:dt&&y.emissiveMap.isVideoTexture===!0&&qe.getTransfer(y.emissiveMap.colorSpace)===at,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===jt,flipSided:y.side===tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ke&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&y.extensions.multiDraw===!0||Xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function p(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)_.push(I),_.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(b(_,y),E(_,y),_.push(i.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function b(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function E(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let _=x[y.type],I;if(_){let F=On[_];I=H0.clone(F.uniforms)}else I=y.uniforms;return I}function P(y,_){let I;for(let F=0,k=h.length;F<k;F++){let G=h[F];if(G.cacheKey===_){I=G,++I.usedTimes;break}}return I===void 0&&(I=new K_(i,_,y,r),h.push(I)),I}function A(y){if(--y.usedTimes===0){let _=h.indexOf(y);h[_]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:R}}function j_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Q_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,x,g,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function a(u,d,f,x,g,m){let p=o(u,d,f,x,g,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,x,g,m){let p=o(u,d,f,x,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Q_),n.length>1&&n.sort(d||zd),s.length>1&&s.sort(d||zd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ev(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Hd,i.set(n,[o])):s>=r.length?(o=new Hd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new we};break;case"SpotLight":t={position:new w,direction:new w,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new w,halfWidth:new w,halfHeight:new w};break}return i[e.id]=t,t}}}function nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var iv=0;function sv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rv(i){let e=new tv,t=nv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);let s=new w,r=new Ne,o=new Ne;function a(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,b=0,E=0,v=0,P=0,A=0,C=0;l.sort(sv);for(let y=0,_=l.length;y<_;y++){let I=l[y],F=I.color,k=I.intensity,G=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=F.r*k,u+=F.g*k,d+=F.b*k;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],k);C++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ee=I.shadow,$=t.get(I);$.shadowIntensity=ee.intensity,$.shadowBias=ee.bias,$.shadowNormalBias=ee.normalBias,$.shadowRadius=ee.radius,$.shadowMapSize=ee.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=I.shadow.matrix,b++}n.directional[f]=X,f++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(F).multiplyScalar(k),X.distance=G,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[g]=X;let ee=I.shadow;if(I.map&&(n.spotLightMap[P]=I.map,P++,ee.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[g]=ee.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=ee.intensity,$.shadowBias=ee.bias,$.shadowNormalBias=ee.normalBias,$.shadowRadius=ee.radius,$.shadowMapSize=ee.mapSize,n.spotShadow[g]=$,n.spotShadowMap[g]=K,v++}g++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(F).multiplyScalar(k),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=X,m++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let ee=I.shadow,$=t.get(I);$.shadowIntensity=ee.intensity,$.shadowBias=ee.bias,$.shadowNormalBias=ee.normalBias,$.shadowRadius=ee.radius,$.shadowMapSize=ee.mapSize,$.shadowCameraNear=ee.camera.near,$.shadowCameraFar=ee.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=K,n.pointShadowMatrix[x]=I.shadow.matrix,E++}n.point[x]=X,x++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(k),X.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==E||R.numSpotShadows!==v||R.numSpotMaps!==P||R.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=v+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,R.directionalLength=f,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=E,R.numSpotShadows=v,R.numSpotMaps=P,R.numLightProbes=C,n.version=iv++)}function c(l,h){let u=0,d=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let E=l[p];if(E.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(E.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(E.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Vd(i){let e=new rv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ov(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Vd(i),e.set(s,[a])):r>=o.length?(a=new Vd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fl=class extends sn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kl=class extends sn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
}`;function lv(i,e,t){let n=new Nr,s=new se,r=new se,o=new nt,a=new Fl({depthPacking:Qm}),c=new kl,l={},h=t.maxTextureSize,u={[gn]:tn,[tn]:gn,[jt]:jt},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:av,fragmentShader:cv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new vt;x.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Q(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pf;let p=this.type;this.render=function(A,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let y=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ti),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=p!==Jn&&this.type===Jn,G=p===Jn&&this.type!==Jn;for(let K=0,X=A.length;K<X;K++){let ee=A[K],$=ee.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ae=$.getFrameExtents();if(s.multiply(ae),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,$.mapSize.y=r.y)),$.map===null||k===!0||G===!0){let Te=this.type!==Jn?{minFilter:$t,magFilter:$t}:{};$.map!==null&&$.map.dispose(),$.map=new si(s.x,s.y,Te),$.map.texture.name=ee.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let fe=$.getViewportCount();for(let Te=0;Te<fe;Te++){let We=$.getViewport(Te);o.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),F.viewport(o),$.updateMatrices(ee,Te),n=$.getFrustum(),v(C,R,$.camera,ee,this.type)}$.isPointLightShadow!==!0&&this.type===Jn&&b($,R),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,_,I)};function b(A,C){let R=e.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new si(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,R,d,g,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,R,f,g,null)}function E(A,C,R,y){let _=null,I=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)_=I;else if(_=R.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let F=_.uuid,k=C.uuid,G=l[F];G===void 0&&(G={},l[F]=G);let K=G[k];K===void 0&&(K=_.clone(),G[k]=K,C.addEventListener("dispose",P)),_=K}if(_.visible=C.visible,_.wireframe=C.wireframe,y===Jn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let F=i.properties.get(_);F.light=R}return _}function v(A,C,R,y,_){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let k=e.update(A),G=A.material;if(Array.isArray(G)){let K=k.groups;for(let X=0,ee=K.length;X<ee;X++){let $=K[X],ae=G[$.materialIndex];if(ae&&ae.visible){let fe=E(A,ae,y,_);A.onBeforeShadow(i,A,C,R,k,fe,$),i.renderBufferDirect(R,null,k,fe,A,$),A.onAfterShadow(i,A,C,R,k,fe,$)}}}else if(G.visible){let K=E(A,G,y,_);A.onBeforeShadow(i,A,C,R,k,K,null),i.renderBufferDirect(R,null,k,K,A,null),A.onAfterShadow(i,A,C,R,k,K,null)}}let F=A.children;for(let k=0,G=F.length;k<G;k++)v(F[k],C,R,y,_)}function P(A){A.target.removeEventListener("dispose",P);for(let R in l){let y=l[R],_=A.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}var hv={[Wc]:Xc,[$c]:Kc,[qc]:Zc,[Hs]:Yc,[Xc]:Wc,[Kc]:$c,[Zc]:qc,[Yc]:Hs};function uv(i,e){function t(){let L=!1,oe=new nt,W=null,J=new nt(0,0,0,0);return{setMask:function(de){W!==de&&!L&&(i.colorMask(de,de,de,de),W=de)},setLocked:function(de){L=de},setClear:function(de,he,ke,_t,Gt){Gt===!0&&(de*=_t,he*=_t,ke*=_t),oe.set(de,he,ke,_t),J.equals(oe)===!1&&(i.clearColor(de,he,ke,_t),J.copy(oe))},reset:function(){L=!1,W=null,J.set(-1,0,0,0)}}}function n(){let L=!1,oe=!1,W=null,J=null,de=null;return{setReversed:function(he){if(oe!==he){let ke=e.get("EXT_clip_control");oe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);let _t=de;de=null,this.setClear(_t)}oe=he},getReversed:function(){return oe},setTest:function(he){he?ce(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(he){W!==he&&!L&&(i.depthMask(he),W=he)},setFunc:function(he){if(oe&&(he=hv[he]),J!==he){switch(he){case Wc:i.depthFunc(i.NEVER);break;case Xc:i.depthFunc(i.ALWAYS);break;case $c:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case qc:i.depthFunc(i.EQUAL);break;case Yc:i.depthFunc(i.GEQUAL);break;case Kc:i.depthFunc(i.GREATER);break;case Zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=he}},setLocked:function(he){L=he},setClear:function(he){de!==he&&(oe&&(he=1-he),i.clearDepth(he),de=he)},reset:function(){L=!1,W=null,J=null,de=null,oe=!1}}}function s(){let L=!1,oe=null,W=null,J=null,de=null,he=null,ke=null,_t=null,Gt=null;return{setTest:function(rt){L||(rt?ce(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(rt){oe!==rt&&!L&&(i.stencilMask(rt),oe=rt)},setFunc:function(rt,Tn,Gn){(W!==rt||J!==Tn||de!==Gn)&&(i.stencilFunc(rt,Tn,Gn),W=rt,J=Tn,de=Gn)},setOp:function(rt,Tn,Gn){(he!==rt||ke!==Tn||_t!==Gn)&&(i.stencilOp(rt,Tn,Gn),he=rt,ke=Tn,_t=Gn)},setLocked:function(rt){L=rt},setClear:function(rt){Gt!==rt&&(i.clearStencil(rt),Gt=rt)},reset:function(){L=!1,oe=null,W=null,J=null,de=null,he=null,ke=null,_t=null,Gt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,b=null,E=null,v=null,P=null,A=null,C=new we(0,0,0),R=0,y=!1,_=null,I=null,F=null,k=null,G=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ee=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec($)[1]),X=ee>=1):$.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=ee>=2);let ae=null,fe={},Te=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),ct=new nt().fromArray(Te),Y=new nt().fromArray(We);function ie(L,oe,W,J){let de=new Uint8Array(4),he=i.createTexture();i.bindTexture(L,he),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<W;ke++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(oe+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return he}let Me={};Me[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Hs),Ke(!1),Ze(Gu),ce(i.CULL_FACE),U(Ti);function ce(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Pe(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ue(L,oe){return u[L]!==oe?(i.bindFramebuffer(L,oe),u[L]=oe,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Xe(L,oe){let W=f,J=!1;if(L){W=d.get(oe),W===void 0&&(W=[],d.set(oe,W));let de=L.textures;if(W.length!==de.length||W[0]!==i.COLOR_ATTACHMENT0){for(let he=0,ke=de.length;he<ke;he++)W[he]=i.COLOR_ATTACHMENT0+he;W.length=de.length,J=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,J=!0);J&&i.drawBuffers(W)}function yt(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let je={[Ji]:i.FUNC_ADD,[Tm]:i.FUNC_SUBTRACT,[wm]:i.FUNC_REVERSE_SUBTRACT};je[Am]=i.MIN,je[Rm]=i.MAX;let St={[Cm]:i.ZERO,[Im]:i.ONE,[Pm]:i.SRC_COLOR,[Vc]:i.SRC_ALPHA,[Fm]:i.SRC_ALPHA_SATURATE,[Um]:i.DST_COLOR,[Dm]:i.DST_ALPHA,[Lm]:i.ONE_MINUS_SRC_COLOR,[Gc]:i.ONE_MINUS_SRC_ALPHA,[Om]:i.ONE_MINUS_DST_COLOR,[Nm]:i.ONE_MINUS_DST_ALPHA,[km]:i.CONSTANT_COLOR,[Bm]:i.ONE_MINUS_CONSTANT_COLOR,[zm]:i.CONSTANT_ALPHA,[Hm]:i.ONE_MINUS_CONSTANT_ALPHA};function U(L,oe,W,J,de,he,ke,_t,Gt,rt){if(L===Ti){g===!0&&(Pe(i.BLEND),g=!1);return}if(g===!1&&(ce(i.BLEND),g=!0),L!==Em){if(L!==m||rt!==y){if((p!==Ji||v!==Ji)&&(i.blendEquation(i.FUNC_ADD),p=Ji,v=Ji),rt)switch(L){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wu:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $u:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $u:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,E=null,P=null,A=null,C.set(0,0,0),R=0,m=L,y=rt}return}de=de||oe,he=he||W,ke=ke||J,(oe!==p||de!==v)&&(i.blendEquationSeparate(je[oe],je[de]),p=oe,v=de),(W!==b||J!==E||he!==P||ke!==A)&&(i.blendFuncSeparate(St[W],St[J],St[he],St[ke]),b=W,E=J,P=he,A=ke),(_t.equals(C)===!1||Gt!==R)&&(i.blendColor(_t.r,_t.g,_t.b,Gt),C.copy(_t),R=Gt),m=L,y=!1}function dn(L,oe){L.side===jt?Pe(i.CULL_FACE):ce(i.CULL_FACE);let W=L.side===tn;oe&&(W=!W),Ke(W),L.blending===Fs&&L.transparent===!1?U(Ti):U(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let J=L.stencilWrite;a.setTest(J),J&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),dt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(L){_!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),_=L)}function Ze(L){L!==bm?(ce(i.CULL_FACE),L!==I&&(L===Gu?i.cullFace(i.BACK):L===Sm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),I=L}function Ce(L){L!==F&&(X&&i.lineWidth(L),F=L)}function dt(L,oe,W){L?(ce(i.POLYGON_OFFSET_FILL),(k!==oe||G!==W)&&(i.polygonOffset(oe,W),k=oe,G=W)):Pe(i.POLYGON_OFFSET_FILL)}function Re(L){L?ce(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function T(L){L===void 0&&(L=i.TEXTURE0+K-1),ae!==L&&(i.activeTexture(L),ae=L)}function M(L,oe,W){W===void 0&&(ae===null?W=i.TEXTURE0+K-1:W=ae);let J=fe[W];J===void 0&&(J={type:void 0,texture:void 0},fe[W]=J),(J.type!==L||J.texture!==oe)&&(ae!==W&&(i.activeTexture(W),ae=W),i.bindTexture(L,oe||Me[L]),J.type=L,J.texture=oe)}function z(){let L=fe[ae];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Qe(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ge(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ie(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Le(L){ct.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ct.copy(L))}function xe(L){Y.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function Je(L,oe){let W=l.get(oe);W===void 0&&(W=new WeakMap,l.set(oe,W));let J=W.get(L);J===void 0&&(J=i.getUniformBlockIndex(oe,L.name),W.set(L,J))}function He(L,oe){let J=l.get(oe).get(L);c.get(oe)!==J&&(i.uniformBlockBinding(oe,J,L.__bindingPointIndex),c.set(oe,J))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ae=null,fe={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,b=null,E=null,v=null,P=null,A=null,C=new we(0,0,0),R=0,y=!1,_=null,I=null,F=null,k=null,G=null,ct.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Pe,bindFramebuffer:Ue,drawBuffers:Xe,useProgram:yt,setBlending:U,setMaterial:dn,setFlipSided:Ke,setCullFace:Ze,setLineWidth:Ce,setPolygonOffset:dt,setScissorTest:Re,activeTexture:T,bindTexture:M,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:j,texImage2D:ge,texImage3D:Ie,updateUBOMapping:Je,uniformBlockBinding:He,texStorage2D:Qe,texStorage3D:te,texSubImage2D:q,texSubImage3D:Se,compressedTexSubImage2D:le,compressedTexSubImage3D:pe,scissor:Le,viewport:xe,reset:lt}}function Gd(i,e,t,n){let s=dv(n);switch(t){case vf:return i*e;case bf:return i*e;case Sf:return i*e*2;case mh:return i*e/s.components*s.byteLength;case gh:return i*e/s.components*s.byteLength;case Ef:return i*e*2/s.components*s.byteLength;case xh:return i*e*2/s.components*s.byteLength;case Mf:return i*e*3/s.components*s.byteLength;case mn:return i*e*4/s.components*s.byteLength;case yh:return i*e*4/s.components*s.byteLength;case Xo:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:case nl:return Math.max(i,16)*Math.max(e,8)/4;case Qc:case tl:return Math.max(i,8)*Math.max(e,8)/2;case il:case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ko:case vl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tf:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sl:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dv(i){switch(i){case ii:case xf:return{byteLength:1,components:1};case Lr:case yf:case Wr:return{byteLength:2,components:1};case fh:case ph:return{byteLength:2,components:4};case Qi:case dh:case Pn:return{byteLength:4,components:1};case _f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function fv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,M){return f?new OffscreenCanvas(T,M):Dr("canvas")}function g(T,M,z){let Z=1,j=Re(T);if((j.width>z||j.height>z)&&(Z=z/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let q=Math.floor(Z*j.width),Se=Math.floor(Z*j.height);u===void 0&&(u=x(q,Se));let le=M?x(q,Se):u;return le.width=q,le.height=Se,le.getContext("2d").drawImage(T,0,0,q,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+Se+")."),le}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,M,z,Z,j=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=M;if(M===i.RED&&(z===i.FLOAT&&(q=i.R32F),z===i.HALF_FLOAT&&(q=i.R16F),z===i.UNSIGNED_BYTE&&(q=i.R8)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.R8UI),z===i.UNSIGNED_SHORT&&(q=i.R16UI),z===i.UNSIGNED_INT&&(q=i.R32UI),z===i.BYTE&&(q=i.R8I),z===i.SHORT&&(q=i.R16I),z===i.INT&&(q=i.R32I)),M===i.RG&&(z===i.FLOAT&&(q=i.RG32F),z===i.HALF_FLOAT&&(q=i.RG16F),z===i.UNSIGNED_BYTE&&(q=i.RG8)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RG8UI),z===i.UNSIGNED_SHORT&&(q=i.RG16UI),z===i.UNSIGNED_INT&&(q=i.RG32UI),z===i.BYTE&&(q=i.RG8I),z===i.SHORT&&(q=i.RG16I),z===i.INT&&(q=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(q=i.RGB16UI),z===i.UNSIGNED_INT&&(q=i.RGB32UI),z===i.BYTE&&(q=i.RGB8I),z===i.SHORT&&(q=i.RGB16I),z===i.INT&&(q=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),z===i.UNSIGNED_INT&&(q=i.RGBA32UI),z===i.BYTE&&(q=i.RGBA8I),z===i.SHORT&&(q=i.RGBA16I),z===i.INT&&(q=i.RGBA32I)),M===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),M===i.RGBA){let Se=j?La:qe.getTransfer(Z);z===i.FLOAT&&(q=i.RGBA32F),z===i.HALF_FLOAT&&(q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(q=Se===at?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(T,M){let z;return T?M===null||M===Qi||M===Ws?z=i.DEPTH24_STENCIL8:M===Pn?z=i.DEPTH32F_STENCIL8:M===Lr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qi||M===Ws?z=i.DEPTH_COMPONENT24:M===Pn?z=i.DEPTH_COMPONENT32F:M===Lr&&(z=i.DEPTH_COMPONENT16),z}function P(T,M){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==$t&&T.minFilter!==en?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function A(T){let M=T.target;M.removeEventListener("dispose",A),R(M),M.isVideoTexture&&h.delete(M)}function C(T){let M=T.target;M.removeEventListener("dispose",C),_(M)}function R(T){let M=n.get(T);if(M.__webglInit===void 0)return;let z=T.source,Z=d.get(z);if(Z){let j=Z[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&y(T),Object.keys(Z).length===0&&d.delete(z)}n.remove(T)}function y(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let z=T.source,Z=d.get(z);delete Z[M.__cacheKey],o.memory.textures--}function _(T){let M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let j=0;j<M.__webglFramebuffer[Z].length;j++)i.deleteFramebuffer(M.__webglFramebuffer[Z][j]);else i.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[Z]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let z=T.textures;for(let Z=0,j=z.length;Z<j;Z++){let q=n.get(z[Z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(z[Z])}n.remove(T)}let I=0;function F(){I=0}function k(){let T=I;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),I+=1,T}function G(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function K(T,M){let z=n.get(T);if(T.isVideoTexture&&Ce(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,T,M);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function X(T,M){let z=n.get(T);if(T.version>0&&z.__version!==T.version){Y(z,T,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function ee(T,M){let z=n.get(T);if(T.version>0&&z.__version!==T.version){Y(z,T,M);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function $(T,M){let z=n.get(T);if(T.version>0&&z.__version!==T.version){ie(z,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let ae={[ni]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Pr]:i.MIRRORED_REPEAT},fe={[$t]:i.NEAREST,[uh]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Tr]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},Te={[t0]:i.NEVER,[a0]:i.ALWAYS,[n0]:i.LESS,[Rf]:i.LEQUAL,[i0]:i.EQUAL,[o0]:i.GEQUAL,[s0]:i.GREATER,[r0]:i.NOTEQUAL};function We(T,M){if(M.type===Pn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===en||M.magFilter===Tr||M.magFilter===Us||M.magFilter===Fn||M.minFilter===en||M.minFilter===Tr||M.minFilter===Us||M.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ae[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ae[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ae[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,fe[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,fe[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Te[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===$t||M.minFilter!==Us&&M.minFilter!==Fn||M.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ct(T,M){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",A));let Z=M.source,j=d.get(Z);j===void 0&&(j={},d.set(Z,j));let q=G(M);if(q!==T.__cacheKey){j[q]===void 0&&(j[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[q].usedTimes++;let Se=j[T.__cacheKey];Se!==void 0&&(j[T.__cacheKey].usedTimes--,Se.usedTimes===0&&y(M)),T.__cacheKey=q,T.__webglTexture=j[q].texture}return z}function Y(T,M,z){let Z=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=i.TEXTURE_3D);let j=ct(T,M),q=M.source;t.bindTexture(Z,T.__webglTexture,i.TEXTURE0+z);let Se=n.get(q);if(q.version!==Se.__version||j===!0){t.activeTexture(i.TEXTURE0+z);let le=qe.getPrimaries(qe.workingColorSpace),pe=M.colorSpace===bi?null:qe.getPrimaries(M.colorSpace),Qe=M.colorSpace===bi||le===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let te=g(M.image,!1,s.maxTextureSize);te=dt(M,te);let ge=r.convert(M.format,M.colorSpace),Ie=r.convert(M.type),Le=E(M.internalFormat,ge,Ie,M.colorSpace,M.isVideoTexture);We(Z,M);let xe,Je=M.mipmaps,He=M.isVideoTexture!==!0,lt=Se.__version===void 0||j===!0,L=q.dataReady,oe=P(M,te);if(M.isDepthTexture)Le=v(M.format===Xs,M.type),lt&&(He?t.texStorage2D(i.TEXTURE_2D,1,Le,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Le,te.width,te.height,0,ge,Ie,null));else if(M.isDataTexture)if(Je.length>0){He&&lt&&t.texStorage2D(i.TEXTURE_2D,oe,Le,Je[0].width,Je[0].height);for(let W=0,J=Je.length;W<J;W++)xe=Je[W],He?L&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,xe.width,xe.height,ge,Ie,xe.data):t.texImage2D(i.TEXTURE_2D,W,Le,xe.width,xe.height,0,ge,Ie,xe.data);M.generateMipmaps=!1}else He?(lt&&t.texStorage2D(i.TEXTURE_2D,oe,Le,te.width,te.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te.width,te.height,ge,Ie,te.data)):t.texImage2D(i.TEXTURE_2D,0,Le,te.width,te.height,0,ge,Ie,te.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){He&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Le,Je[0].width,Je[0].height,te.depth);for(let W=0,J=Je.length;W<J;W++)if(xe=Je[W],M.format!==mn)if(ge!==null)if(He){if(L)if(M.layerUpdates.size>0){let de=Gd(xe.width,xe.height,M.format,M.type);for(let he of M.layerUpdates){let ke=xe.data.subarray(he*de/xe.data.BYTES_PER_ELEMENT,(he+1)*de/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,he,xe.width,xe.height,1,ge,ke)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,xe.width,xe.height,te.depth,ge,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Le,xe.width,xe.height,te.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,xe.width,xe.height,te.depth,ge,Ie,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,Le,xe.width,xe.height,te.depth,0,ge,Ie,xe.data)}else{He&&lt&&t.texStorage2D(i.TEXTURE_2D,oe,Le,Je[0].width,Je[0].height);for(let W=0,J=Je.length;W<J;W++)xe=Je[W],M.format!==mn?ge!==null?He?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,xe.width,xe.height,ge,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,W,Le,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?L&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,xe.width,xe.height,ge,Ie,xe.data):t.texImage2D(i.TEXTURE_2D,W,Le,xe.width,xe.height,0,ge,Ie,xe.data)}else if(M.isDataArrayTexture)if(He){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Le,te.width,te.height,te.depth),L)if(M.layerUpdates.size>0){let W=Gd(te.width,te.height,M.format,M.type);for(let J of M.layerUpdates){let de=te.data.subarray(J*W/te.data.BYTES_PER_ELEMENT,(J+1)*W/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,ge,Ie,de)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,Ie,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,te.width,te.height,te.depth,0,ge,Ie,te.data);else if(M.isData3DTexture)He?(lt&&t.texStorage3D(i.TEXTURE_3D,oe,Le,te.width,te.height,te.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,Ie,te.data)):t.texImage3D(i.TEXTURE_3D,0,Le,te.width,te.height,te.depth,0,ge,Ie,te.data);else if(M.isFramebufferTexture){if(lt)if(He)t.texStorage2D(i.TEXTURE_2D,oe,Le,te.width,te.height);else{let W=te.width,J=te.height;for(let de=0;de<oe;de++)t.texImage2D(i.TEXTURE_2D,de,Le,W,J,0,ge,Ie,null),W>>=1,J>>=1}}else if(Je.length>0){if(He&&lt){let W=Re(Je[0]);t.texStorage2D(i.TEXTURE_2D,oe,Le,W.width,W.height)}for(let W=0,J=Je.length;W<J;W++)xe=Je[W],He?L&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ge,Ie,xe):t.texImage2D(i.TEXTURE_2D,W,Le,ge,Ie,xe);M.generateMipmaps=!1}else if(He){if(lt){let W=Re(te);t.texStorage2D(i.TEXTURE_2D,oe,Le,W.width,W.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Ie,te)}else t.texImage2D(i.TEXTURE_2D,0,Le,ge,Ie,te);m(M)&&p(Z),Se.__version=q.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ie(T,M,z){if(M.image.length!==6)return;let Z=ct(T,M),j=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);let q=n.get(j);if(j.version!==q.__version||Z===!0){t.activeTexture(i.TEXTURE0+z);let Se=qe.getPrimaries(qe.workingColorSpace),le=M.colorSpace===bi?null:qe.getPrimaries(M.colorSpace),pe=M.colorSpace===bi||Se===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Qe=M.isCompressedTexture||M.image[0].isCompressedTexture,te=M.image[0]&&M.image[0].isDataTexture,ge=[];for(let J=0;J<6;J++)!Qe&&!te?ge[J]=g(M.image[J],!0,s.maxCubemapSize):ge[J]=te?M.image[J].image:M.image[J],ge[J]=dt(M,ge[J]);let Ie=ge[0],Le=r.convert(M.format,M.colorSpace),xe=r.convert(M.type),Je=E(M.internalFormat,Le,xe,M.colorSpace),He=M.isVideoTexture!==!0,lt=q.__version===void 0||Z===!0,L=j.dataReady,oe=P(M,Ie);We(i.TEXTURE_CUBE_MAP,M);let W;if(Qe){He&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Je,Ie.width,Ie.height);for(let J=0;J<6;J++){W=ge[J].mipmaps;for(let de=0;de<W.length;de++){let he=W[de];M.format!==mn?Le!==null?He?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,0,0,he.width,he.height,Le,he.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,Je,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,0,0,he.width,he.height,Le,xe,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,Je,he.width,he.height,0,Le,xe,he.data)}}}else{if(W=M.mipmaps,He&&lt){W.length>0&&oe++;let J=Re(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Je,J.width,J.height)}for(let J=0;J<6;J++)if(te){He?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ge[J].width,ge[J].height,Le,xe,ge[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Je,ge[J].width,ge[J].height,0,Le,xe,ge[J].data);for(let de=0;de<W.length;de++){let ke=W[de].image[J].image;He?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,0,0,ke.width,ke.height,Le,xe,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,Je,ke.width,ke.height,0,Le,xe,ke.data)}}else{He?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Le,xe,ge[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Je,Le,xe,ge[J]);for(let de=0;de<W.length;de++){let he=W[de];He?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,0,0,Le,xe,he.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,Je,Le,xe,he.image[J])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),q.__version=j.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Me(T,M,z,Z,j,q){let Se=r.convert(z.format,z.colorSpace),le=r.convert(z.type),pe=E(z.internalFormat,Se,le,z.colorSpace),Qe=n.get(M),te=n.get(z);if(te.__renderTarget=M,!Qe.__hasExternalTextures){let ge=Math.max(1,M.width>>q),Ie=Math.max(1,M.height>>q);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,q,pe,ge,Ie,M.depth,0,Se,le,null):t.texImage2D(j,q,pe,ge,Ie,0,Se,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Ze(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,j,te.__webglTexture,0,Ke(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,j,te.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(T,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let Z=M.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,q=v(M.stencilBuffer,j),Se=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=Ke(M);Ze(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,q,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,T)}else{let Z=M.textures;for(let j=0;j<Z.length;j++){let q=Z[j],Se=r.convert(q.format,q.colorSpace),le=r.convert(q.type),pe=E(q.internalFormat,Se,le,q.colorSpace),Qe=Ke(M);z&&Ze(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,pe,M.width,M.height):Ze(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,pe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,pe,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),K(M.depthTexture,0);let j=Z.__webglTexture,q=Ke(M);if(M.depthTexture.format===ks)Ze(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(M.depthTexture.format===Xs)Ze(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ue(T){let M=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let Z=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=Z}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Pe(M.__webglFramebuffer,T)}else if(z){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=i.createRenderbuffer(),ce(M.__webglDepthbuffer[Z],T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ce(M.__webglDepthbuffer,T,!1);else{let Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(T,M,z){let Z=n.get(T);M!==void 0&&Me(Z.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ue(T)}function yt(T){let M=T.texture,z=n.get(T),Z=n.get(M);T.addEventListener("dispose",C);let j=T.textures,q=T.isWebGLCubeRenderTarget===!0,Se=j.length>1;if(Se||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=M.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let le=0;le<6;le++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[le]=[];for(let pe=0;pe<M.mipmaps.length;pe++)z.__webglFramebuffer[le][pe]=i.createFramebuffer()}else z.__webglFramebuffer[le]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let le=0;le<M.mipmaps.length;le++)z.__webglFramebuffer[le]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Se)for(let le=0,pe=j.length;le<pe;le++){let Qe=n.get(j[le]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Ze(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let le=0;le<j.length;le++){let pe=j[le];z.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[le]);let Qe=r.convert(pe.format,pe.colorSpace),te=r.convert(pe.type),ge=E(pe.internalFormat,Qe,te,pe.colorSpace,T.isXRRenderTarget===!0),Ie=Ke(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,ge,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,z.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),We(i.TEXTURE_CUBE_MAP,M);for(let le=0;le<6;le++)if(M.mipmaps&&M.mipmaps.length>0)for(let pe=0;pe<M.mipmaps.length;pe++)Me(z.__webglFramebuffer[le][pe],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,pe);else Me(z.__webglFramebuffer[le],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let le=0,pe=j.length;le<pe;le++){let Qe=j[le],te=n.get(Qe);t.bindTexture(i.TEXTURE_2D,te.__webglTexture),We(i.TEXTURE_2D,Qe),Me(z.__webglFramebuffer,T,Qe,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,0),m(Qe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(le=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Z.__webglTexture),We(le,M),M.mipmaps&&M.mipmaps.length>0)for(let pe=0;pe<M.mipmaps.length;pe++)Me(z.__webglFramebuffer[pe],T,M,i.COLOR_ATTACHMENT0,le,pe);else Me(z.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,le,0);m(M)&&p(le),t.unbindTexture()}T.depthBuffer&&Ue(T)}function je(T){let M=T.textures;for(let z=0,Z=M.length;z<Z;z++){let j=M[z];if(m(j)){let q=b(T),Se=n.get(j).__webglTexture;t.bindTexture(q,Se),p(q),t.unbindTexture()}}}let St=[],U=[];function dn(T){if(T.samples>0){if(Ze(T)===!1){let M=T.textures,z=T.width,Z=T.height,j=i.COLOR_BUFFER_BIT,q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(T),le=M.length>1;if(le)for(let pe=0;pe<M.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let pe=0;pe<M.length;pe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);let Qe=n.get(M[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,z,Z,0,0,z,Z,j,i.NEAREST),c===!0&&(St.length=0,U.length=0,St.push(i.COLOR_ATTACHMENT0+pe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(St.push(q),U.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let pe=0;pe<M.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);let Qe=n.get(M[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ke(T){return Math.min(s.maxSamples,T.samples)}function Ze(T){let M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ce(T){let M=o.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function dt(T,M){let z=T.colorSpace,Z=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==qt&&z!==bi&&(qe.getTransfer(z)===at?(Z!==mn||j!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function Re(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=X,this.setTexture3D=ee,this.setTextureCube=$,this.rebindTextures=Xe,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Ze}function pv(i,e){function t(n,s=bi){let r,o=qe.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===fh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_f)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xf)return i.BYTE;if(n===yf)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===dh)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Wr)return i.HALF_FLOAT;if(n===vf)return i.ALPHA;if(n===Mf)return i.RGB;if(n===mn)return i.RGBA;if(n===bf)return i.LUMINANCE;if(n===Sf)return i.LUMINANCE_ALPHA;if(n===ks)return i.DEPTH_COMPONENT;if(n===Xs)return i.DEPTH_STENCIL;if(n===mh)return i.RED;if(n===gh)return i.RED_INTEGER;if(n===Ef)return i.RG;if(n===xh)return i.RG_INTEGER;if(n===yh)return i.RGBA_INTEGER;if(n===Xo||n===$o||n===qo||n===Yo)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qc||n===el||n===tl||n===nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===il||n===sl)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ol||n===al||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===yl||n===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===vl||n===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ko)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tf||n===bl||n===Sl||n===El)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Bl=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ge=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},mv={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bn({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Q(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hl=class extends Ai{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,g=new zl,m=t.getContextAttributes(),p=null,b=null,E=[],v=[],P=new se,A=null,C=new Dt;C.viewport=new nt;let R=new Dt;R.viewport=new nt;let y=[C,R],_=new Bl,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ie=E[Y];return ie===void 0&&(ie=new Rr,E[Y]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Y){let ie=E[Y];return ie===void 0&&(ie=new Rr,E[Y]=ie),ie.getGripSpace()},this.getHand=function(Y){let ie=E[Y];return ie===void 0&&(ie=new Rr,E[Y]=ie),ie.getHandSpace()};function k(Y){let ie=v.indexOf(Y.inputSource);if(ie===-1)return;let Me=E[ie];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,l||o),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let Y=0;Y<E.length;Y++){let ie=v[Y];ie!==null&&(v[Y]=null,E[Y].disconnect(ie))}I=null,F=null,g.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new si(f.framebufferWidth,f.framebufferHeight,{format:mn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,Me=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?Xs:ks,Me=m.stencil?Ws:Qi);let Pe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new si(d.textureWidth,d.textureHeight,{format:mn,type:ii,depthTexture:new ra(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Y){for(let ie=0;ie<Y.removed.length;ie++){let Me=Y.removed[ie],ce=v.indexOf(Me);ce>=0&&(v[ce]=null,E[ce].disconnect(Me))}for(let ie=0;ie<Y.added.length;ie++){let Me=Y.added[ie],ce=v.indexOf(Me);if(ce===-1){for(let Ue=0;Ue<E.length;Ue++)if(Ue>=v.length){v.push(Me),ce=Ue;break}else if(v[Ue]===null){v[Ue]=Me,ce=Ue;break}if(ce===-1)break}let Pe=E[ce];Pe&&Pe.connect(Me)}}let X=new w,ee=new w;function $(Y,ie,Me){X.setFromMatrixPosition(ie.matrixWorld),ee.setFromMatrixPosition(Me.matrixWorld);let ce=X.distanceTo(ee),Pe=ie.projectionMatrix.elements,Ue=Me.projectionMatrix.elements,Xe=Pe[14]/(Pe[10]-1),yt=Pe[14]/(Pe[10]+1),je=(Pe[9]+1)/Pe[5],St=(Pe[9]-1)/Pe[5],U=(Pe[8]-1)/Pe[0],dn=(Ue[8]+1)/Ue[0],Ke=Xe*U,Ze=Xe*dn,Ce=ce/(-U+dn),dt=Ce*-U;if(ie.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(dt),Y.translateZ(Ce),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Pe[10]===-1)Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Re=Xe+Ce,T=yt+Ce,M=Ke-dt,z=Ze+(ce-dt),Z=je*yt/T*Re,j=St*yt/T*Re;Y.projectionMatrix.makePerspective(M,z,Z,j,Re,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ae(Y,ie){ie===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ie.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ie=Y.near,Me=Y.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),_.near=R.near=C.near=ie,_.far=R.far=C.far=Me,(I!==_.near||F!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),I=_.near,F=_.far),C.layers.mask=Y.layers.mask|2,R.layers.mask=Y.layers.mask|4,_.layers.mask=C.layers.mask|R.layers.mask;let ce=Y.parent,Pe=_.cameras;ae(_,ce);for(let Ue=0;Ue<Pe.length;Ue++)ae(Pe[Ue],ce);Pe.length===2?$(_,C,R):_.projectionMatrix.copy(C.projectionMatrix),fe(Y,_,ce)};function fe(Y,ie,Me){Me===null?Y.matrix.copy(ie.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ie.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ys*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(_)};let Te=null;function We(Y,ie){if(h=ie.getViewerPose(l||o),x=ie,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ce=!1;Me.length!==_.cameras.length&&(_.cameras.length=0,ce=!0);for(let Ue=0;Ue<Me.length;Ue++){let Xe=Me[Ue],yt=null;if(f!==null)yt=f.getViewport(Xe);else{let St=u.getViewSubImage(d,Xe);yt=St.viewport,Ue===0&&(e.setRenderTargetTextures(b,St.colorTexture,d.ignoreDepthValues?void 0:St.depthStencilTexture),e.setRenderTarget(b))}let je=y[Ue];je===void 0&&(je=new Dt,je.layers.enable(Ue),je.viewport=new nt,y[Ue]=je),je.matrix.fromArray(Xe.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Xe.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(yt.x,yt.y,yt.width,yt.height),Ue===0&&(_.matrix.copy(je.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ce===!0&&_.cameras.push(je)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){let Ue=u.getDepthInformation(Me[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(e,Ue,s.renderState)}}for(let Me=0;Me<E.length;Me++){let ce=v[Me],Pe=E[Me];ce!==null&&Pe!==void 0&&Pe.update(ce,ie,l||o)}Te&&Te(Y,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),x=null}let ct=new Df;ct.setAnimationLoop(We),this.setAnimationLoop=function(Y){Te=Y},this.dispose=function(){}}},Ki=new kn,yv=new Ne;function _v(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Lf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,E,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),E=b.envMap,v=b.envMapRotation;E&&(m.envMap.value=E,Ki.copy(v),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),m.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(Ki)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,E){let v=E.program;n.uniformBlockBinding(b,v)}function l(b,E){let v=s[b.id];v===void 0&&(x(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));let P=E.program;n.updateUBOMapping(b,P);let A=e.render.frame;r[b.id]!==A&&(d(b),r[b.id]=A)}function h(b){let E=u();b.__bindingPointIndex=E;let v=i.createBuffer(),P=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let E=s[b.id],v=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,C=v.length;A<C;A++){let R=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,_=R.length;y<_;y++){let I=R[y];if(f(I,A,y,P)===!0){let F=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],G=0;for(let K=0;K<k.length;K++){let X=k[K],ee=g(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,F+G,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,G),G+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,E,v,P){let A=b.value,C=E+"_"+v;if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:P[C]=A.clone(),!0;{let R=P[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return P[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function x(b){let E=b.uniforms,v=0,P=16;for(let C=0,R=E.length;C<R;C++){let y=Array.isArray(E[C])?E[C]:[E[C]];for(let _=0,I=y.length;_<I;_++){let F=y[_],k=Array.isArray(F.value)?F.value:[F.value];for(let G=0,K=k.length;G<K;G++){let X=k[G],ee=g(X),$=v%P,ae=$%ee.boundary,fe=$+ae;v+=ae,fe!==0&&P-fe<ee.storage&&(v+=P-fe),F.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=ee.storage}}}let A=v%P;return A>0&&(v+=P-A),b.__size=v,b.__cache={},this}function g(b){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),E}function m(b){let E=b.target;E.removeEventListener("dispose",m);let v=o.indexOf(E.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var oa=class{constructor(e={}){let{canvas:t=E0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,b=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gt,this.toneMapping=wi,this.toneMappingExposure=1;let v=this,P=!1,A=0,C=0,R=null,y=-1,_=null,I=new nt,F=new nt,k=null,G=new we(0),K=0,X=t.width,ee=t.height,$=1,ae=null,fe=null,Te=new nt(0,0,X,ee),We=new nt(0,0,X,ee),ct=!1,Y=new Nr,ie=!1,Me=!1,ce=new Ne,Pe=new Ne,Ue=new w,Xe=new nt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function St(){return R===null?$:1}let U=n;function dn(S,D){return t.getContext(S,D)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",he,!1),U===null){let D="webgl2";if(U=dn(D,S),U===null)throw dn(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ke,Ze,Ce,dt,Re,T,M,z,Z,j,q,Se,le,pe,Qe,te,ge,Ie,Le,xe,Je,He,lt,L;function oe(){Ke=new Oy(U),Ke.init(),He=new pv(U,Ke),Ze=new Iy(U,Ke,e,He),Ce=new uv(U,Ke),Ze.reverseDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),dt=new By(U),Re=new j_,T=new fv(U,Ke,Ce,Re,Ze,He,dt),M=new Ly(v),z=new Uy(v),Z=new $0(U),lt=new Ry(U,Z),j=new Fy(U,Z,dt,lt),q=new Hy(U,j,Z,dt),Le=new zy(U,Ze,T),te=new Py(Re),Se=new J_(v,M,z,Ke,Ze,lt,te),le=new _v(v,Re),pe=new ev,Qe=new ov(Ke),Ie=new Ay(v,M,z,Ce,q,f,c),ge=new lv(v,q,Ze),L=new vv(U,dt,Ze,Ce),xe=new Cy(U,Ke,dt),Je=new ky(U,Ke,dt),dt.programs=Se.programs,v.capabilities=Ze,v.extensions=Ke,v.properties=Re,v.renderLists=pe,v.shadowMap=ge,v.state=Ce,v.info=dt}oe();let W=new Hl(v,U);this.xr=W,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=Ke.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ke.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(S){S!==void 0&&($=S,this.setSize(X,ee,!1))},this.getSize=function(S){return S.set(X,ee)},this.setSize=function(S,D,H=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,ee=D,t.width=Math.floor(S*$),t.height=Math.floor(D*$),H===!0&&(t.style.width=S+"px",t.style.height=D+"px"),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(X*$,ee*$).floor()},this.setDrawingBufferSize=function(S,D,H){X=S,ee=D,$=H,t.width=Math.floor(S*H),t.height=Math.floor(D*H),this.setViewport(0,0,S,D)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Te)},this.setViewport=function(S,D,H,V){S.isVector4?Te.set(S.x,S.y,S.z,S.w):Te.set(S,D,H,V),Ce.viewport(I.copy(Te).multiplyScalar($).round())},this.getScissor=function(S){return S.copy(We)},this.setScissor=function(S,D,H,V){S.isVector4?We.set(S.x,S.y,S.z,S.w):We.set(S,D,H,V),Ce.scissor(F.copy(We).multiplyScalar($).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(S){Ce.setScissorTest(ct=S)},this.setOpaqueSort=function(S){ae=S},this.setTransparentSort=function(S){fe=S},this.getClearColor=function(S){return S.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(S=!0,D=!0,H=!0){let V=0;if(S){let N=!1;if(R!==null){let ne=R.texture.format;N=ne===yh||ne===xh||ne===gh}if(N){let ne=R.texture.type,ue=ne===ii||ne===Qi||ne===Lr||ne===Ws||ne===fh||ne===ph,ye=Ie.getClearColor(),_e=Ie.getClearAlpha(),De=ye.r,Be=ye.g,ve=ye.b;ue?(x[0]=De,x[1]=Be,x[2]=ve,x[3]=_e,U.clearBufferuiv(U.COLOR,0,x)):(g[0]=De,g[1]=Be,g[2]=ve,g[3]=_e,U.clearBufferiv(U.COLOR,0,g))}else V|=U.COLOR_BUFFER_BIT}D&&(V|=U.DEPTH_BUFFER_BIT),H&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",he,!1),pe.dispose(),Qe.dispose(),Re.dispose(),M.dispose(),z.dispose(),q.dispose(),lt.dispose(),L.dispose(),Se.dispose(),W.dispose(),W.removeEventListener("sessionstart",Uu),W.removeEventListener("sessionend",Ou),Gi.stop()};function J(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let S=dt.autoReset,D=ge.enabled,H=ge.autoUpdate,V=ge.needsUpdate,N=ge.type;oe(),dt.autoReset=S,ge.enabled=D,ge.autoUpdate=H,ge.needsUpdate=V,ge.type=N}function he(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ke(S){let D=S.target;D.removeEventListener("dispose",ke),_t(D)}function _t(S){Gt(S),Re.remove(S)}function Gt(S){let D=Re.get(S).programs;D!==void 0&&(D.forEach(function(H){Se.releaseProgram(H)}),S.isShaderMaterial&&Se.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,H,V,N,ne){D===null&&(D=yt);let ue=N.isMesh&&N.matrixWorld.determinant()<0,ye=_m(S,D,H,V,N);Ce.setMaterial(V,ue);let _e=H.index,De=1;if(V.wireframe===!0){if(_e=j.getWireframeAttribute(H),_e===void 0)return;De=2}let Be=H.drawRange,ve=H.attributes.position,tt=Be.start*De,ht=(Be.start+Be.count)*De;ne!==null&&(tt=Math.max(tt,ne.start*De),ht=Math.min(ht,(ne.start+ne.count)*De)),_e!==null?(tt=Math.max(tt,0),ht=Math.min(ht,_e.count)):ve!=null&&(tt=Math.max(tt,0),ht=Math.min(ht,ve.count));let ft=ht-tt;if(ft<0||ft===1/0)return;lt.setup(N,V,ye,H,_e);let Qt,it=xe;if(_e!==null&&(Qt=Z.get(_e),it=Je,it.setIndex(Qt)),N.isMesh)V.wireframe===!0?(Ce.setLineWidth(V.wireframeLinewidth*St()),it.setMode(U.LINES)):it.setMode(U.TRIANGLES);else if(N.isLine){let Ee=V.linewidth;Ee===void 0&&(Ee=1),Ce.setLineWidth(Ee*St()),N.isLineSegments?it.setMode(U.LINES):N.isLineLoop?it.setMode(U.LINE_LOOP):it.setMode(U.LINE_STRIP)}else N.isPoints?it.setMode(U.POINTS):N.isSprite&&it.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)it.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))it.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ee=N._multiDrawStarts,Wn=N._multiDrawCounts,st=N._multiDrawCount,wn=_e?Z.get(_e).bytesPerElement:1,ms=Re.get(V).currentProgram.getUniforms();for(let on=0;on<st;on++)ms.setValue(U,"_gl_DrawID",on),it.render(Ee[on]/wn,Wn[on])}else if(N.isInstancedMesh)it.renderInstances(tt,ft,N.count);else if(H.isInstancedBufferGeometry){let Ee=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Wn=Math.min(H.instanceCount,Ee);it.renderInstances(tt,ft,Wn)}else it.render(tt,ft)};function rt(S,D,H){S.transparent===!0&&S.side===jt&&S.forceSinglePass===!1?(S.side=tn,S.needsUpdate=!0,fo(S,D,H),S.side=gn,S.needsUpdate=!0,fo(S,D,H),S.side=jt):fo(S,D,H)}this.compile=function(S,D,H=null){H===null&&(H=S),p=Qe.get(H),p.init(D),E.push(p),H.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),S!==H&&S.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let V=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ne=N.material;if(ne)if(Array.isArray(ne))for(let ue=0;ue<ne.length;ue++){let ye=ne[ue];rt(ye,H,N),V.add(ye)}else rt(ne,H,N),V.add(ne)}),E.pop(),p=null,V},this.compileAsync=function(S,D,H=null){let V=this.compile(S,D,H);return new Promise(N=>{function ne(){if(V.forEach(function(ue){Re.get(ue).currentProgram.isReady()&&V.delete(ue)}),V.size===0){N(S);return}setTimeout(ne,10)}Ke.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Tn=null;function Gn(S){Tn&&Tn(S)}function Uu(){Gi.stop()}function Ou(){Gi.start()}let Gi=new Df;Gi.setAnimationLoop(Gn),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(S){Tn=S,W.setAnimationLoop(S),S===null?Gi.stop():Gi.start()},W.addEventListener("sessionstart",Uu),W.addEventListener("sessionend",Ou),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(D),D=W.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,D,R),p=Qe.get(S,E.length),p.init(D),E.push(p),Pe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Y.setFromProjectionMatrix(Pe),Me=this.localClippingEnabled,ie=te.init(this.clippingPlanes,Me),m=pe.get(S,b.length),m.init(),b.push(m),W.enabled===!0&&W.isPresenting===!0){let ne=v.xr.getDepthSensingMesh();ne!==null&&rc(ne,D,-1/0,v.sortObjects)}rc(S,D,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ae,fe),je=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,je&&Ie.addToRenderList(m,S),this.info.render.frame++,ie===!0&&te.beginShadows();let H=p.state.shadowsArray;ge.render(H,S,D),ie===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,N=m.transmissive;if(p.setupLights(),D.isArrayCamera){let ne=D.cameras;if(N.length>0)for(let ue=0,ye=ne.length;ue<ye;ue++){let _e=ne[ue];ku(V,N,S,_e)}je&&Ie.render(S);for(let ue=0,ye=ne.length;ue<ye;ue++){let _e=ne[ue];Fu(m,S,_e,_e.viewport)}}else N.length>0&&ku(V,N,S,D),je&&Ie.render(S),Fu(m,S,D);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(v,S,D),lt.resetDefaultState(),y=-1,_=null,E.pop(),E.length>0?(p=E[E.length-1],ie===!0&&te.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function rc(S,D,H,V){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){V&&Xe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Pe);let ue=q.update(S),ye=S.material;ye.visible&&m.push(S,ue,ye,H,Xe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){let ue=q.update(S),ye=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Xe.copy(S.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Xe.copy(ue.boundingSphere.center)),Xe.applyMatrix4(S.matrixWorld).applyMatrix4(Pe)),Array.isArray(ye)){let _e=ue.groups;for(let De=0,Be=_e.length;De<Be;De++){let ve=_e[De],tt=ye[ve.materialIndex];tt&&tt.visible&&m.push(S,ue,tt,H,Xe.z,ve)}}else ye.visible&&m.push(S,ue,ye,H,Xe.z,null)}}let ne=S.children;for(let ue=0,ye=ne.length;ue<ye;ue++)rc(ne[ue],D,H,V)}function Fu(S,D,H,V){let N=S.opaque,ne=S.transmissive,ue=S.transparent;p.setupLightsView(H),ie===!0&&te.setGlobalState(v.clippingPlanes,H),V&&Ce.viewport(I.copy(V)),N.length>0&&uo(N,D,H),ne.length>0&&uo(ne,D,H),ue.length>0&&uo(ue,D,H),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function ku(S,D,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new si(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?Wr:ii,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let ne=p.state.transmissionRenderTarget[V.id],ue=V.viewport||I;ne.setSize(ue.z,ue.w);let ye=v.getRenderTarget();v.setRenderTarget(ne),v.getClearColor(G),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),je&&Ie.render(H);let _e=v.toneMapping;v.toneMapping=wi;let De=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),ie===!0&&te.setGlobalState(v.clippingPlanes,V),uo(S,H,V),T.updateMultisampleRenderTarget(ne),T.updateRenderTargetMipmap(ne),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ve=0,tt=D.length;ve<tt;ve++){let ht=D[ve],ft=ht.object,Qt=ht.geometry,it=ht.material,Ee=ht.group;if(it.side===jt&&ft.layers.test(V.layers)){let Wn=it.side;it.side=tn,it.needsUpdate=!0,Bu(ft,H,V,Qt,it,Ee),it.side=Wn,it.needsUpdate=!0,Be=!0}}Be===!0&&(T.updateMultisampleRenderTarget(ne),T.updateRenderTargetMipmap(ne))}v.setRenderTarget(ye),v.setClearColor(G,K),De!==void 0&&(V.viewport=De),v.toneMapping=_e}function uo(S,D,H){let V=D.isScene===!0?D.overrideMaterial:null;for(let N=0,ne=S.length;N<ne;N++){let ue=S[N],ye=ue.object,_e=ue.geometry,De=V===null?ue.material:V,Be=ue.group;ye.layers.test(H.layers)&&Bu(ye,D,H,_e,De,Be)}}function Bu(S,D,H,V,N,ne){S.onBeforeRender(v,D,H,V,N,ne),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(v,D,H,V,S,ne),N.transparent===!0&&N.side===jt&&N.forceSinglePass===!1?(N.side=tn,N.needsUpdate=!0,v.renderBufferDirect(H,D,V,N,S,ne),N.side=gn,N.needsUpdate=!0,v.renderBufferDirect(H,D,V,N,S,ne),N.side=jt):v.renderBufferDirect(H,D,V,N,S,ne),S.onAfterRender(v,D,H,V,N,ne)}function fo(S,D,H){D.isScene!==!0&&(D=yt);let V=Re.get(S),N=p.state.lights,ne=p.state.shadowsArray,ue=N.state.version,ye=Se.getParameters(S,N.state,ne,D,H),_e=Se.getProgramCacheKey(ye),De=V.programs;V.environment=S.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(S.isMeshStandardMaterial?z:M).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,De===void 0&&(S.addEventListener("dispose",ke),De=new Map,V.programs=De);let Be=De.get(_e);if(Be!==void 0){if(V.currentProgram===Be&&V.lightsStateVersion===ue)return Hu(S,ye),Be}else ye.uniforms=Se.getUniforms(S),S.onBeforeCompile(ye,v),Be=Se.acquireProgram(ye,_e),De.set(_e,Be),V.uniforms=ye.uniforms;let ve=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ve.clippingPlanes=te.uniform),Hu(S,ye),V.needsLights=Mm(S),V.lightsStateVersion=ue,V.needsLights&&(ve.ambientLightColor.value=N.state.ambient,ve.lightProbe.value=N.state.probe,ve.directionalLights.value=N.state.directional,ve.directionalLightShadows.value=N.state.directionalShadow,ve.spotLights.value=N.state.spot,ve.spotLightShadows.value=N.state.spotShadow,ve.rectAreaLights.value=N.state.rectArea,ve.ltc_1.value=N.state.rectAreaLTC1,ve.ltc_2.value=N.state.rectAreaLTC2,ve.pointLights.value=N.state.point,ve.pointLightShadows.value=N.state.pointShadow,ve.hemisphereLights.value=N.state.hemi,ve.directionalShadowMap.value=N.state.directionalShadowMap,ve.directionalShadowMatrix.value=N.state.directionalShadowMatrix,ve.spotShadowMap.value=N.state.spotShadowMap,ve.spotLightMatrix.value=N.state.spotLightMatrix,ve.spotLightMap.value=N.state.spotLightMap,ve.pointShadowMap.value=N.state.pointShadowMap,ve.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Be,V.uniformsList=null,Be}function zu(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=zs.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Hu(S,D){let H=Re.get(S);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function _m(S,D,H,V,N){D.isScene!==!0&&(D=yt),T.resetTextureUnits();let ne=D.fog,ue=V.isMeshStandardMaterial?D.environment:null,ye=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:qt,_e=(V.isMeshStandardMaterial?z:M).get(V.envMap||ue),De=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Be=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ve=!!H.morphAttributes.position,tt=!!H.morphAttributes.normal,ht=!!H.morphAttributes.color,ft=wi;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ft=v.toneMapping);let Qt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,it=Qt!==void 0?Qt.length:0,Ee=Re.get(V),Wn=p.state.lights;if(ie===!0&&(Me===!0||S!==_)){let fn=S===_&&V.id===y;te.setState(V,S,fn)}let st=!1;V.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Wn.state.version||Ee.outputColorSpace!==ye||N.isBatchedMesh&&Ee.batching===!1||!N.isBatchedMesh&&Ee.batching===!0||N.isBatchedMesh&&Ee.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ee.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ee.instancing===!1||!N.isInstancedMesh&&Ee.instancing===!0||N.isSkinnedMesh&&Ee.skinning===!1||!N.isSkinnedMesh&&Ee.skinning===!0||N.isInstancedMesh&&Ee.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ee.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ee.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ee.instancingMorph===!1&&N.morphTexture!==null||Ee.envMap!==_e||V.fog===!0&&Ee.fog!==ne||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==te.numPlanes||Ee.numIntersection!==te.numIntersection)||Ee.vertexAlphas!==De||Ee.vertexTangents!==Be||Ee.morphTargets!==ve||Ee.morphNormals!==tt||Ee.morphColors!==ht||Ee.toneMapping!==ft||Ee.morphTargetsCount!==it)&&(st=!0):(st=!0,Ee.__version=V.version);let wn=Ee.currentProgram;st===!0&&(wn=fo(V,D,N));let ms=!1,on=!1,hr=!1,pt=wn.getUniforms(),Un=Ee.uniforms;if(Ce.useProgram(wn.program)&&(ms=!0,on=!0,hr=!0),V.id!==y&&(y=V.id,on=!0),ms||_!==S){Ce.buffers.depth.getReversed()?(ce.copy(S.projectionMatrix),w0(ce),A0(ce),pt.setValue(U,"projectionMatrix",ce)):pt.setValue(U,"projectionMatrix",S.projectionMatrix),pt.setValue(U,"viewMatrix",S.matrixWorldInverse);let pi=pt.map.cameraPosition;pi!==void 0&&pi.setValue(U,Ue.setFromMatrixPosition(S.matrixWorld)),Ze.logarithmicDepthBuffer&&pt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&pt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),_!==S&&(_=S,on=!0,hr=!0)}if(N.isSkinnedMesh){pt.setOptional(U,N,"bindMatrix"),pt.setOptional(U,N,"bindMatrixInverse");let fn=N.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),pt.setValue(U,"boneTexture",fn.boneTexture,T))}N.isBatchedMesh&&(pt.setOptional(U,N,"batchingTexture"),pt.setValue(U,"batchingTexture",N._matricesTexture,T),pt.setOptional(U,N,"batchingIdTexture"),pt.setValue(U,"batchingIdTexture",N._indirectTexture,T),pt.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&pt.setValue(U,"batchingColorTexture",N._colorsTexture,T));let ur=H.morphAttributes;if((ur.position!==void 0||ur.normal!==void 0||ur.color!==void 0)&&Le.update(N,H,wn),(on||Ee.receiveShadow!==N.receiveShadow)&&(Ee.receiveShadow=N.receiveShadow,pt.setValue(U,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Un.envMap.value=_e,Un.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&(Un.envMapIntensity.value=D.environmentIntensity),on&&(pt.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ee.needsLights&&vm(Un,hr),ne&&V.fog===!0&&le.refreshFogUniforms(Un,ne),le.refreshMaterialUniforms(Un,V,$,ee,p.state.transmissionRenderTarget[S.id]),zs.upload(U,zu(Ee),Un,T)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(zs.upload(U,zu(Ee),Un,T),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&pt.setValue(U,"center",N.center),pt.setValue(U,"modelViewMatrix",N.modelViewMatrix),pt.setValue(U,"normalMatrix",N.normalMatrix),pt.setValue(U,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let fn=V.uniformsGroups;for(let pi=0,mi=fn.length;pi<mi;pi++){let Vu=fn[pi];L.update(Vu,wn),L.bind(Vu,wn)}}return wn}function vm(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function Mm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,D,H){Re.get(S.texture).__webglTexture=D,Re.get(S.depthTexture).__webglTexture=H;let V=Re.get(S);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,D){let H=Re.get(S);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,H=0){R=S,A=D,C=H;let V=!0,N=null,ne=!1,ue=!1;if(S){let _e=Re.get(S);if(_e.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(U.FRAMEBUFFER,null),V=!1;else if(_e.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(_e.__hasExternalTextures)T.rebindTextures(S,Re.get(S.texture).__webglTexture,Re.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ve=S.depthTexture;if(_e.__boundDepthTexture!==ve){if(ve!==null&&Re.has(ve)&&(S.width!==ve.image.width||S.height!==ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let De=S.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ue=!0);let Be=Re.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Be[D])?N=Be[D][H]:N=Be[D],ne=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?N=Re.get(S).__webglMultisampledFramebuffer:Array.isArray(Be)?N=Be[H]:N=Be,I.copy(S.viewport),F.copy(S.scissor),k=S.scissorTest}else I.copy(Te).multiplyScalar($).floor(),F.copy(We).multiplyScalar($).floor(),k=ct;if(Ce.bindFramebuffer(U.FRAMEBUFFER,N)&&V&&Ce.drawBuffers(S,N),Ce.viewport(I),Ce.scissor(F),Ce.setScissorTest(k),ne){let _e=Re.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,_e.__webglTexture,H)}else if(ue){let _e=Re.get(S.texture),De=D||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,_e.__webglTexture,H||0,De)}y=-1},this.readRenderTargetPixels=function(S,D,H,V,N,ne,ue){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ue!==void 0&&(ye=ye[ue]),ye){Ce.bindFramebuffer(U.FRAMEBUFFER,ye);try{let _e=S.texture,De=_e.format,Be=_e.type;if(!Ze.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-V&&H>=0&&H<=S.height-N&&U.readPixels(D,H,V,N,He.convert(De),He.convert(Be),ne)}finally{let _e=R!==null?Re.get(R).__webglFramebuffer:null;Ce.bindFramebuffer(U.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(S,D,H,V,N,ne,ue){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ue!==void 0&&(ye=ye[ue]),ye){let _e=S.texture,De=_e.format,Be=_e.type;if(!Ze.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=S.width-V&&H>=0&&H<=S.height-N){Ce.bindFramebuffer(U.FRAMEBUFFER,ye);let ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ve),U.bufferData(U.PIXEL_PACK_BUFFER,ne.byteLength,U.STREAM_READ),U.readPixels(D,H,V,N,He.convert(De),He.convert(Be),0);let tt=R!==null?Re.get(R).__webglFramebuffer:null;Ce.bindFramebuffer(U.FRAMEBUFFER,tt);let ht=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await T0(U,ht,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ne),U.deleteBuffer(ve),U.deleteSync(ht),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,D=null,H=0){S.isTexture!==!0&&(Sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,S=arguments[1]);let V=Math.pow(2,-H),N=Math.floor(S.image.width*V),ne=Math.floor(S.image.height*V),ue=D!==null?D.x:0,ye=D!==null?D.y:0;T.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,H,0,0,ue,ye,N,ne),Ce.unbindTexture()},this.copyTextureToTexture=function(S,D,H=null,V=null,N=0){S.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1],D=arguments[2],N=arguments[3]||0,H=null);let ne,ue,ye,_e,De,Be,ve,tt,ht,ft=S.isCompressedTexture?S.mipmaps[N]:S.image;H!==null?(ne=H.max.x-H.min.x,ue=H.max.y-H.min.y,ye=H.isBox3?H.max.z-H.min.z:1,_e=H.min.x,De=H.min.y,Be=H.isBox3?H.min.z:0):(ne=ft.width,ue=ft.height,ye=ft.depth||1,_e=0,De=0,Be=0),V!==null?(ve=V.x,tt=V.y,ht=V.z):(ve=0,tt=0,ht=0);let Qt=He.convert(D.format),it=He.convert(D.type),Ee;D.isData3DTexture?(T.setTexture3D(D,0),Ee=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(T.setTexture2DArray(D,0),Ee=U.TEXTURE_2D_ARRAY):(T.setTexture2D(D,0),Ee=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Wn=U.getParameter(U.UNPACK_ROW_LENGTH),st=U.getParameter(U.UNPACK_IMAGE_HEIGHT),wn=U.getParameter(U.UNPACK_SKIP_PIXELS),ms=U.getParameter(U.UNPACK_SKIP_ROWS),on=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ft.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ft.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,_e),U.pixelStorei(U.UNPACK_SKIP_ROWS,De),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Be);let hr=S.isDataArrayTexture||S.isData3DTexture,pt=D.isDataArrayTexture||D.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Un=Re.get(S),ur=Re.get(D),fn=Re.get(Un.__renderTarget),pi=Re.get(ur.__renderTarget);Ce.bindFramebuffer(U.READ_FRAMEBUFFER,fn.__webglFramebuffer),Ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let mi=0;mi<ye;mi++)hr&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.get(S).__webglTexture,N,Be+mi),S.isDepthTexture?(pt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.get(D).__webglTexture,N,ht+mi),U.blitFramebuffer(_e,De,ne,ue,ve,tt,ne,ue,U.DEPTH_BUFFER_BIT,U.NEAREST)):pt?U.copyTexSubImage3D(Ee,N,ve,tt,ht+mi,_e,De,ne,ue):U.copyTexSubImage2D(Ee,N,ve,tt,ht+mi,_e,De,ne,ue);Ce.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else pt?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Ee,N,ve,tt,ht,ne,ue,ye,Qt,it,ft.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ee,N,ve,tt,ht,ne,ue,ye,Qt,ft.data):U.texSubImage3D(Ee,N,ve,tt,ht,ne,ue,ye,Qt,it,ft):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,ve,tt,ne,ue,Qt,it,ft.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,ve,tt,ft.width,ft.height,Qt,ft.data):U.texSubImage2D(U.TEXTURE_2D,N,ve,tt,ne,ue,Qt,it,ft);U.pixelStorei(U.UNPACK_ROW_LENGTH,Wn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,st),U.pixelStorei(U.UNPACK_SKIP_PIXELS,wn),U.pixelStorei(U.UNPACK_SKIP_ROWS,ms),U.pixelStorei(U.UNPACK_SKIP_IMAGES,on),N===0&&D.generateMipmaps&&U.generateMipmap(Ee),Ce.unbindTexture()},this.copyTextureToTexture3D=function(S,D,H=null,V=null,N=0){return S.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,S=arguments[2],D=arguments[3],N=arguments[4]||0),Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,D,H,V,N)},this.initRenderTarget=function(S){Re.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),Ce.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,Ce.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}},aa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ca=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tl,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new w,es=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=In(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=In(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=In(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=In(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ur=class extends sn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Is,gr=new w,Ps=new w,Ls=new w,Ds=new se,xr=new se,kf=new Ne,No=new w,yr=new w,Uo=new w,Wd=new se,Dc=new se,Xd=new se,la=class extends xt{constructor(e=new Ur){if(super(),this.isSprite=!0,this.type="Sprite",Is===void 0){Is=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new js(t,5);Is.setIndex([0,1,2,0,2,3]),Is.setAttribute("position",new es(n,3,0,!1)),Is.setAttribute("uv",new es(n,2,3,!1))}this.geometry=Is,this.material=e,this.center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),kf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Oo(No.set(-.5,-.5,0),Ls,o,Ps,s,r),Oo(yr.set(.5,-.5,0),Ls,o,Ps,s,r),Oo(Uo.set(.5,.5,0),Ls,o,Ps,s,r),Wd.set(0,0),Dc.set(1,0),Xd.set(1,1);let a=e.ray.intersectTriangle(No,yr,Uo,!1,gr);if(a===null&&(Oo(yr.set(-.5,.5,0),Ls,o,Ps,s,r),Dc.set(0,1),a=e.ray.intersectTriangle(No,Uo,yr,!1,gr),a===null))return;let c=e.ray.origin.distanceTo(gr);c<e.near||c>e.far||t.push({distance:c,point:gr.clone(),uv:Si.getInterpolation(gr,No,yr,Uo,Wd,Dc,Xd,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Oo(i,e,t,n,s,r){Ds.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(xr.x=r*Ds.x-s*Ds.y,xr.y=s*Ds.x+r*Ds.y):xr.copy(Ds),i.copy(e),i.x+=xr.x,i.y+=xr.y,i.applyMatrix4(kf)}var $d=new w,qd=new nt,Yd=new nt,Mv=new w,Kd=new Ne,Fo=new w,Nc=new ln,Zd=new Ne,Uc=new Ks,ha=class extends Q{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qu,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fo),this.boundingBox.expandByPoint(Fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fo),this.boundingSphere.expandByPoint(Fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nc.copy(this.boundingSphere),Nc.applyMatrix4(s),e.ray.intersectsSphere(Nc)!==!1&&(Zd.copy(s).invert(),Uc.copy(e.ray).applyMatrix4(Zd),!(this.boundingBox!==null&&Uc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;qd.fromBufferAttribute(s.attributes.skinIndex,e),Yd.fromBufferAttribute(s.attributes.skinWeight,e),$d.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Yd.getComponent(r);if(o!==0){let a=qd.getComponent(r);Kd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Mv.copy($d).applyMatrix4(Kd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Or=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ua=class extends kt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=$t,h=$t,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jd=new Ne,bv=new Ne,da=class i{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:bv;Jd.multiplyMatrices(a,t[r]),Jd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ua(t,e,e,mn,Pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Or),this.bones.push(o),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ts=class extends Et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ns=new Ne,jd=new Ne,ko=[],Qd=new nn,Sv=new Ne,_r=new Q,vr=new ln,fa=class extends Q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),Qd.copy(e.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Qd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),vr.copy(e.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),e.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),jd.multiplyMatrices(n,Ns),_r.matrixWorld=jd,_r.raycast(e,ko);for(let o=0,a=ko.length;o<a;o++){let c=ko[o];c.instanceId=r,c.object=this,t.push(c)}ko.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ua(new Float32Array(s*this.count),s,this.count,mh,Pn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Qs=class extends sn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pa=new w,ma=new w,ef=new Ne,Mr=new Ks,Bo=new ln,Oc=new w,tf=new w,Ri=class extends xt{constructor(e=new vt,t=new Qs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)pa.fromBufferAttribute(t,s-1),ma.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=pa.distanceTo(ma);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,e.ray.intersectsSphere(Bo)===!1)return;ef.copy(s).invert(),Mr.copy(e.ray).applyMatrix4(ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=l){let p=h.getX(g),b=h.getX(g+1),E=zo(this,e,Mr,c,p,b);E&&t.push(E)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(f),p=zo(this,e,Mr,c,g,m);p&&t.push(p)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=l){let p=zo(this,e,Mr,c,g,g+1);p&&t.push(p)}if(this.isLineLoop){let g=zo(this,e,Mr,c,x-1,f);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zo(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(pa.fromBufferAttribute(o,s),ma.fromBufferAttribute(o,r),t.distanceSqToSegment(pa,ma,Oc,tf)>n)return;Oc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Oc);if(!(c<e.near||c>e.far))return{distance:c,point:tf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var nf=new w,sf=new w,ga=class extends Ri{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)nf.fromBufferAttribute(t,s),sf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nf.distanceTo(sf);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},xa=class extends Ri{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fr=class extends sn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rf=new Ne,Vl=new Ks,Ho=new ln,Vo=new w,ya=class extends xt{constructor(e=new vt,t=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,e.ray.intersectsSphere(Ho)===!1)return;rf.copy(s).invert(),Vl.copy(e.ray).applyMatrix4(rf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let x=d,g=f;x<g;x++){let m=l.getX(x);Vo.fromBufferAttribute(u,m),of(Vo,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let x=d,g=f;x<g;x++)Vo.fromBufferAttribute(u,x),of(Vo,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function of(i,e,t,n,s,r,o){let a=Vl.distanceSqToPoint(i);if(a<t){let c=new w;Vl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ns=class extends kt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new se:new w);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new w,s=[],r=[],o=[],a=new w,c=new Ne;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new w)}r[0]=new w,o[0]=new w;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},kr=class extends xn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gl=class extends kr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Go=new w,Fc=new Mh,kc=new Mh,Bc=new Mh,Wl=class extends xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new w){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Go.subVectors(s[0],s[1]).add(s[0]),l=Go);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Go.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Go),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Fc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,g,m),kc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,g,m),Bc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),kc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Bc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Fc.calc(c),kc.calc(c),Bc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new w().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function af(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Ev(i,e){let t=1-i;return t*t*e}function Tv(i,e){return 2*(1-i)*i*e}function wv(i,e){return i*i*e}function Cr(i,e,t,n){return Ev(i,e)+Tv(i,t)+wv(i,n)}function Av(i,e){let t=1-i;return t*t*t*e}function Rv(i,e){let t=1-i;return 3*t*t*i*e}function Cv(i,e){return 3*(1-i)*i*i*e}function Iv(i,e){return i*i*i*e}function Ir(i,e,t,n,s){return Av(i,e)+Rv(i,t)+Cv(i,n)+Iv(i,s)}var _a=class extends xn{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(e,s.x,r.x,o.x,a.x),Ir(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xl=class extends xn{constructor(e=new w,t=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new w){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(e,s.x,r.x,o.x,a.x),Ir(e,s.y,r.y,o.y,a.y),Ir(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends xn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends xn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends xn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends xn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y),Cr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(af(a,c.x,l.x,h.x,u.x),af(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},cf=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:Wl,CubicBezierCurve:_a,CubicBezierCurve3:Xl,EllipseCurve:kr,LineCurve:va,LineCurve3:$l,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:ql,SplineCurve:ba}),Yl=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new cf[s.type]().fromJSON(s))}return this}},Kl=class extends Yl{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new va(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ma(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new _a(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ba(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new kr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zl=class i extends vt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Lt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new w,d=new se,f=new w,x=new w,g=new w,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),c.push(f.x,f.y,f.z),g.copy(x)}for(let b=0;b<=t;b++){let E=n+b*h*s,v=Math.sin(E),P=Math.cos(E);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*v,u.y=e[A].y,u.z=e[A].x*P,o.push(u.x,u.y,u.z),d.x=b/t,d.y=A/(e.length-1),a.push(d.x,d.y);let C=c[3*A+0]*v,R=c[3*A+1],y=c[3*A+0]*P;l.push(C,R,y)}}for(let b=0;b<t;b++)for(let E=0;E<e.length-1;E++){let v=E+b*e.length,P=v,A=v+e.length,C=v+e.length+1,R=v+1;r.push(P,A,R),r.push(C,R,A)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Br=class i extends Zl{constructor(e=1,t=1,n=4,s=8){let r=new Kl;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},ri=class i extends vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new w,h=new se;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},It=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,g=[],m=n/2,p=0;b(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function b(){let v=new w,P=new w,A=0,C=(t-e)/n;for(let R=0;R<=r;R++){let y=[],_=R/r,I=_*(t-e)+e;for(let F=0;F<=s;F++){let k=F/s,G=k*c+a,K=Math.sin(G),X=Math.cos(G);P.x=I*K,P.y=-_*n+m,P.z=I*X,u.push(P.x,P.y,P.z),v.set(K,C,X).normalize(),d.push(v.x,v.y,v.z),f.push(k,1-_),y.push(x++)}g.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){let _=g[y][R],I=g[y+1][R],F=g[y+1][R+1],k=g[y][R+1];(e>0||y!==0)&&(h.push(_,I,k),A+=3),(t>0||y!==r-1)&&(h.push(I,F,k),A+=3)}l.addGroup(p,A,0),p+=A}function E(v){let P=x,A=new se,C=new w,R=0,y=v===!0?e:t,_=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),x++;let I=x;for(let F=0;F<=s;F++){let G=F/s*c+a,K=Math.cos(G),X=Math.sin(G);C.x=y*X,C.y=m*_,C.z=y*K,u.push(C.x,C.y,C.z),d.push(0,_,0),A.x=K*.5+.5,A.y=X*.5*_+.5,f.push(A.x,A.y),x++}for(let F=0;F<s;F++){let k=P+F,G=I+F;v===!0?h.push(G,G+1,k):h.push(G+1,G,k),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oi=class i extends It{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jl=class i extends vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let E=new w,v=new w,P=new w;for(let A=0;A<t.length;A+=3)f(t[A+0],E),f(t[A+1],v),f(t[A+2],P),c(E,v,P,b)}function c(b,E,v,P){let A=P+1,C=[];for(let R=0;R<=A;R++){C[R]=[];let y=b.clone().lerp(v,R/A),_=E.clone().lerp(v,R/A),I=A-R;for(let F=0;F<=I;F++)F===0&&R===A?C[R][F]=y:C[R][F]=y.clone().lerp(_,F/I)}for(let R=0;R<A;R++)for(let y=0;y<2*(A-R)-1;y++){let _=Math.floor(y/2);y%2===0?(d(C[R][_+1]),d(C[R+1][_]),d(C[R][_])):(d(C[R][_+1]),d(C[R+1][_+1]),d(C[R+1][_]))}}function l(b){let E=new w;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(b),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){let b=new w;for(let E=0;E<r.length;E+=3){b.x=r[E+0],b.y=r[E+1],b.z=r[E+2];let v=m(b)/2/Math.PI+.5,P=p(b)/Math.PI+.5;o.push(v,1-P)}x(),u()}function u(){for(let b=0;b<o.length;b+=6){let E=o[b+0],v=o[b+2],P=o[b+4],A=Math.max(E,v,P),C=Math.min(E,v,P);A>.9&&C<.1&&(E<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),P<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,E){let v=b*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function x(){let b=new w,E=new w,v=new w,P=new w,A=new se,C=new se,R=new se;for(let y=0,_=0;y<r.length;y+=9,_+=6){b.set(r[y+0],r[y+1],r[y+2]),E.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),A.set(o[_+0],o[_+1]),C.set(o[_+2],o[_+3]),R.set(o[_+4],o[_+5]),P.copy(b).add(E).add(v).divideScalar(3);let I=m(P);g(A,_+0,b,I),g(C,_+2,E,I),g(R,_+4,v,I)}}function g(b,E,v,P){P<0&&b.x===1&&(o[E]=b.x-1),v.x===0&&v.z===0&&(o[E]=P/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var zr=class i extends Jl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Hr=class i extends vt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new w,x=new se;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let g=0;g<s;g++){let m=g*(n+1);for(let p=0;p<n;p++){let b=p+m,E=b,v=b+n+1,P=b+n+2,A=b+1;a.push(E,v,A),a.push(v,P,A)}}this.setIndex(a),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Bt=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new w,d=new w,f=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let b=[],E=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let P=0;P<=t;P++){let A=P/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+E*a),u.y=e*Math.cos(o+E*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+E*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(A+v,1-E),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let E=h[p][b+1],v=h[p][b],P=h[p+1][b],A=h[p+1][b+1];(p!==0||o>0)&&f.push(E,v,A),(p!==n-1||c<Math.PI)&&f.push(v,P,A)}this.setIndex(f),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(g,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var is=class i extends vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new w,u=new w,d=new w;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){let g=x/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){let g=(s+1)*f+x-1,m=(s+1)*(f-1)+x-1,p=(s+1)*(f-1)+x,b=(s+1)*f+x;o.push(g,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Tt=class extends sn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Af,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hn=class extends Tt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Sa=class extends Qs{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Wo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function lf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Bf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jl=class extends Ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yu,endingEnd:Yu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ku:r=e,a=2*t-n;break;case Zu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ku:o=e,c=2*n-t;break;case Zu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,b=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,E=(-1-f)*m+(1.5+f)*g+.5*x,v=f*m-f*g;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+b*o[l+P]+E*o[c+P]+v*o[u+P];return r}},Ql=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},eh=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wo(t,this.TimeBufferType),this.values=Wo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wo(e.times,Array),values:Wo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Pv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[d+x]||g!==t[f+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=qs;var Ii=class extends yn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=$s;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends yn{};Ea.prototype.ValueTypeName="color";var ai=class extends yn{};ai.prototype.ValueTypeName="number";var th=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ci=class extends yn{InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}};ci.prototype.ValueTypeName="quaternion";ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends yn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=$s;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends yn{};li.prototype.ValueTypeName="vector";var Ta=class{constructor(e="",t=-1,n=[],s=Jm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ln(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Nv(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Lv(c);c=lf(c,1,h),l=lf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ai(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,x,g){if(f.length!==0){let m=[],p=[];Bf(f,m,p,x),m.length!==0&&g.push(new u(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},x;for(x=0;x<d.length;x++)if(d[x].morphTargets)for(let g=0;g<d[x].morphTargets.length;g++)f[d[x].morphTargets[g]]=-1;for(let g in f){let m=[],p=[];for(let b=0;b!==d[x].morphTargets.length;++b){let E=d[x];m.push(E.time),p.push(E.morphTarget===g?1:0)}s.push(new ai(".morphTargetInfluence["+g+"]",m,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(li,f+".position",d,"pos",s),n(ci,f+".quaternion",d,"rot",s),n(li,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Dv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ai;case"vector":case"vector2":case"vector3":case"vector4":return li;case"color":return Ea;case"quaternion":return ci;case"bool":case"boolean":return Ii;case"string":return Pi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Nv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Dv(i.type);if(i.times===void 0){let t=[],n=[];Bf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ei={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},nh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},Uv=new nh,hi=class{constructor(e){this.manager=e!==void 0?e:Uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn={},ih=class extends Error{constructor(e,t){super(e),this.response=t}},Vr=class extends hi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ei.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Zn[e]!==void 0){Zn[e].push({onLoad:t,onProgress:n,onError:s});return}Zn[e]=[],Zn[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Zn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,g=0,m=new ReadableStream({start(p){b();function b(){u.read().then(({done:E,value:v})=>{if(E)p.close();else{g+=v.byteLength;let P=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:f});for(let A=0,C=h.length;A<C;A++){let R=h[A];R.onProgress&&R.onProgress(P)}p.enqueue(v),b()}},E=>{p.error(E)})}}});return new Response(m)}else throw new ih(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(x=>f.decode(x))}}}).then(l=>{Ei.add(e,l);let h=Zn[e];delete Zn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Zn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Zn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var sh=class extends hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ei.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Dr("img");function c(){h(),Ei.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var wa=class extends hi{constructor(e){super(e)}load(e,t,n,s){let r=new kt,o=new sh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},er=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Aa=class extends er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zc=new Ne,hf=new w,uf=new w,Gr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(hf),uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uf),t.updateMatrixWorld(),zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rh=class extends Gr{constructor(){super(new Dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ra=class extends er{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new rh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},df=new Ne,br=new w,Hc=new w,oh=class extends Gr{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),br.setFromMatrixPosition(e.matrixWorld),n.position.copy(br),Hc.copy(n.position),Hc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hc),n.updateMatrixWorld(),s.makeTranslation(-br.x,-br.y,-br.z),df.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(df)}},Li=class extends er{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new oh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ah=class extends Gr{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new ah}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Di=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ca=class extends hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ei.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ei.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ei.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ei.add(e,c),r.manager.itemStart(e)}};var bh="\\[\\]\\.:\\/",Ov=new RegExp("["+bh+"]","g"),Sh="[^"+bh+"]",Fv="[^"+bh.replace("\\.","")+"]",kv=/((?:WC+[\/:])*)/.source.replace("WC",Sh),Bv=/(WCOD+)?/.source.replace("WCOD",Fv),zv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),Hv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),Vv=new RegExp("^"+kv+Bv+zv+Hv+"$"),Gv=["material","materials","bones","map"],ch=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ov,"")}static parseTrackName(e){let t=Vv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=ch;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var _n={prep:30,rush:150,startCash:120,customerStep:6,patienceStep:5,rentStep:10,utilities:10,prepSkip:!0},rn={easy:{key:"easy",name:"\u60A0\u95F2",tag:"\u6162\u4E00\u70B9\uFF0C\u4E5F\u80FD\u6D3B",desc:"\u5BA2\u4EBA\u5C11\u56DB\u5206\u4E4B\u4E00\uFF0C\u8010\u5FC3\u591A\u4E24\u6210\uFF0C\u98DF\u7269\u53D8\u8D28\u6162\u4E00\u534A\uFF0C\u6253\u626B\u4E0D\u6263\u58F0\u671B\u3002\u9002\u5408\u7B2C\u4E00\u6B21\u6446\u644A\u3002",customers:.75,patience:1.2,rent:.85,tip:1.15,burn:1.5,cleanPenalty:0},normal:{key:"normal",name:"\u6807\u51C6",tag:"\u539F\u6C41\u539F\u5473\u7684\u65E9\u9AD8\u5CF0",desc:"\u6309\u8FD9\u4E2A\u5730\u533A\u672C\u6765\u7684\u8282\u594F\u8425\u4E1A\uFF0C\u5BA2\u4EBA\u548C\u623F\u79DF\u90FD\u4E0D\u6253\u6298\u3002",customers:1,patience:1,rent:1,tip:1,burn:1,cleanPenalty:1},hard:{key:"hard",name:"\u786C\u6838",tag:"\u4E00\u79D2\u90FD\u4E0D\u80FD\u505C",desc:"\u5BA2\u4EBA\u591A\u56DB\u5206\u4E4B\u4E00\uFF0C\u8010\u5FC3\u53EA\u5269\u516B\u6210\uFF0C\u623F\u79DF\u66F4\u8D35\u2014\u2014\u4F46\u5C0F\u8D39\u4E5F\u66F4\u9AD8\u3002",customers:1.25,patience:.8,rent:1.15,tip:1.4,burn:1,cleanPenalty:1}},vn={short:{key:"short",name:"\u77ED\u573A",tag:"2 \u5206\u949F",rush:90,rent:.9,desc:"\u5907\u6599 30 \u79D2 + \u65E9\u9AD8\u5CF0 90 \u79D2\u3002\u9002\u5408\u6478\u7D22\u64CD\u4F5C\u3002"},normal:{key:"normal",name:"\u6807\u51C6",tag:"3 \u5206\u949F",rush:150,rent:1,desc:"\u5907\u6599 30 \u79D2 + \u65E9\u9AD8\u5CF0 150 \u79D2\u3002\u9ED8\u8BA4\u8282\u594F\u3002"},long:{key:"long",name:"\u957F\u573A",tag:"5 \u5206\u949F",rush:270,rent:1.2,desc:"\u5907\u6599 30 \u79D2 + \u65E9\u9AD8\u5CF0 270 \u79D2\u3002\u5BA2\u4EBA\u66F4\u4ECE\u5BB9\uFF0C\u623F\u79DF\u4E5F\u66F4\u9AD8\u3002"}},zf=2,Mn={rain:{key:"rain",name:"\u96E8\u5929",icon:"\u{1F327}",weight:30,customers:.85,patience:1,tipAdd:1,rent:1,stainEvery:25,teaser:"\u660E\u5929\u6709\u96E8\uFF0C\u8857\u4E0A\u4EBA\u4F1A\u5C11\uFF0C\u8FDB\u5E97\u7684\u591A\u534A\u613F\u610F\u591A\u7ED9\u4E00\u5757\u3002",short:"\u4EBA\u5C11\uFF0C\u4F46\u5C0F\u8D39 +1"},school:{key:"school",name:"\u5B66\u6821\u5F00\u5B66",icon:"\u{1F3EB}",weight:30,customers:1.3,patience:.85,tipAdd:0,rent:1,stainEvery:0,teaser:"\u660E\u5929\u5F00\u5B66\uFF0C\u5B66\u751F\u8D76\u65F6\u95F4\uFF0C\u4EBA\u591A\u4F46\u7B49\u4E0D\u4E86\u3002",short:"\u4EBA\u591A\uFF0C\u4F46\u7B49\u4E0D\u4E86"},metro:{key:"metro",name:"\u5730\u94C1\u68C0\u4FEE",icon:"\u{1F687}",weight:25,customers:.7,patience:1.25,tipAdd:0,rent:.9,stainEvery:0,teaser:"\u660E\u5929\u4E09\u53F7\u7EBF\u505C\u8FD0\uFF0C\u6765\u7684\u4EBA\u5C11\uFF0C\u4E0D\u8FC7\u90FD\u4E0D\u7740\u6025\u3002",short:"\u4EBA\u5C11\uFF0C\u623F\u79DF\u4FBF\u5B9C\u4E00\u70B9"},inspect:{key:"inspect",name:"\u536B\u751F\u68C0\u67E5",icon:"\u{1F9F9}",weight:15,customers:1,patience:1,tipAdd:0,rent:1,stainEvery:0,finePerStain:6,repPerStain:3,teaser:"\u660E\u5929\u6709\u4EBA\u6765\u68C0\u67E5\uFF0C\u5730\u9762\u522B\u7559\u6C61\u6E0D\u3002",short:"\u6C61\u6E0D\u7F5A\u6B3E\uFF0C\u8BB0\u5F97\u6253\u626B"}},zt={speed:7.2,lift:4,gravity:18,floorPenalty:2,trashReward:1,dirtyRepPenalty:3},Mt={soy:{id:"soy",name:"\u8C46\u6D46",role:"drink",kind:"cup",price:3,cost:.8,cook:8,capacity:4,burn:45,burnLabel:"\u51C9\u4E86",color:16050898},baozi:{id:"baozi",name:"\u5305\u5B50",role:"steam",kind:"bun",price:3,cost:1,cook:10,capacity:5,burn:100,burnLabel:"\u6CE1\u70C2\u4E86",color:16312776},youtiao:{id:"youtiao",name:"\u6CB9\u6761",role:"fry",kind:"stick",price:2,cost:.6,cook:6,capacity:4,burn:30,burnLabel:"\u70B8\u7CCA\u4E86",color:14262335},teaegg:{id:"teaegg",name:"\u8336\u53F6\u86CB",role:"boil",kind:"egg",price:2,cost:.5,cook:5,capacity:6,burn:120,burnLabel:"\u716E\u8001\u4E86",color:9067067},yacai:{id:"yacai",name:"\u82BD\u83DC\u5305\u5B50",role:"steam",kind:"bun",price:4,cost:1.2,cook:11,capacity:5,burn:90,burnLabel:"\u584C\u4E86",color:15983555},tangyou:{id:"tangyou",name:"\u7CD6\u6CB9\u679C\u5B50",role:"fry",kind:"ball",price:4,cost:.9,cook:7,capacity:4,burn:30,burnLabel:"\u7126\u4E86",color:11031852},dandan:{id:"dandan",name:"\u62C5\u62C5\u9762",role:"boil",kind:"bowl",price:8,cost:2.2,cook:9,capacity:3,burn:60,burnLabel:"\u5768\u4E86",color:12603439},changfen:{id:"changfen",name:"\u80A0\u7C89",role:"steam",kind:"roll",price:6,cost:1.6,cook:9,capacity:4,burn:70,burnLabel:"\u84B8\u70C2\u4E86",color:16249572},congee:{id:"congee",name:"\u8247\u4ED4\u7CA5",role:"boil",kind:"bowl",price:6,cost:1.4,cook:12,capacity:4,burn:55,burnLabel:"\u71AC\u5E72\u4E86",color:15392968},hongdou:{id:"hongdou",name:"\u94B5\u4ED4\u7CD5",role:"fry",kind:"ball",price:3,cost:.7,cook:8,capacity:5,burn:30,burnLabel:"\u714E\u8001\u4E86",color:11027258},yenai:{id:"yenai",name:"\u6930\u5976",role:"drink",kind:"cup",price:4,cost:1.1,cook:7,capacity:4,burn:50,burnLabel:"\u9178\u4E86",color:16511192},yezi:{id:"yezi",name:"\u6930\u5B50\u996D",role:"steam",kind:"bun",price:5,cost:1.6,cook:12,capacity:4,burn:120,burnLabel:"\u786C\u4E86",color:16183257},jiandui:{id:"jiandui",name:"\u714E\u5806",role:"fry",kind:"ball",price:3,cost:.8,cook:6,capacity:4,burn:30,burnLabel:"\u7126\u4E86",color:12945983},hainanfen:{id:"hainanfen",name:"\u6D77\u5357\u7C89",role:"boil",kind:"bowl",price:7,cost:1.9,cook:8,capacity:3,burn:55,burnLabel:"\u5768\u4E86",color:13350287},shandongbao:{id:"shandongbao",name:"\u5C71\u4E1C\u5927\u5305",role:"steam",kind:"bun",price:5,cost:1.4,cook:12,capacity:5,burn:110,burnLabel:"\u51C9\u4E86",color:15984335},jianbing:{id:"jianbing",name:"\u714E\u997C",role:"fry",kind:"bing",price:6,cost:1.2,cook:9,capacity:3,burn:30,burnLabel:"\u7CCA\u4E86",color:14263361},sangtang:{id:"sangtang",name:"\u7CC1\u6C64",role:"boil",kind:"bowl",price:8,cost:2,cook:10,capacity:4,burn:60,burnLabel:"\u51C9\u4E86",color:11565124},xiaolong:{id:"xiaolong",name:"\u5C0F\u7B3C\u5305",role:"steam",kind:"bun",price:6,cost:1.5,cook:11,capacity:5,burn:100,burnLabel:"\u51C9\u4E86",color:16182488},shengjian:{id:"shengjian",name:"\u751F\u714E",role:"fry",kind:"pan",price:5,cost:1.1,cook:8,capacity:4,burn:30,burnLabel:"\u7126\u4E86",color:14463859},duckblood:{id:"duckblood",name:"\u9E2D\u8840\u7C89\u4E1D\u6C64",role:"boil",kind:"bowl",price:9,cost:2.2,cook:9,capacity:4,burn:55,burnLabel:"\u5768\u4E86",color:9060143}},Hf=[{id:"drink",type:"machine",role:"drink",pos:[-2.4,-3.05]},{id:"steam",type:"machine",role:"steam",pos:[-.3,-3]},{id:"fry",type:"machine",role:"fry",pos:[2,-3]},{id:"boil",type:"machine",role:"boil",pos:[4.15,-3]},{id:"serve",type:"serve",name:"\u51FA\u9910\u7A97\u53E3",pos:[3.1,2.5]},{id:"trash",type:"trash",name:"\u5783\u573E\u6876",pos:[-4.3,1.7]}],Wv={key:"base",patienceMul:1,name:"\u5DF7\u53E3\u65E9\u9910",sub:"\u5DF7\u53E3\u65E9\u9910 \xB7 THREE.JS \u5782\u76F4\u5207\u7247 v0.14",tagline:"\u8C46\u6D46\u3001\u5305\u5B50\u3001\u6CB9\u6761\uFF0C\u6700\u7A33\u7684\u4E00\u53E3\u3002",desc:"\u516D\u70B9\u56DB\u5341\u4E94\uFF0C\u5377\u5E18\u95E8\u62C9\u5F00\u3002\u56DB\u53E3\u9505\u3001\u4E00\u4E2A\u7A97\u53E3\u3001\u4E00\u6761\u8857\u7684\u56F0\u610F\u2014\u2014\u90FD\u7B49\u7740\u4F60\u5582\u9971\u3002",goal:"\u76EE\u6807\uFF1A\u6491\u8FC7 18 \u4F4D\u5BA2\u4EBA\u7684\u65E9\u9AD8\u5CF0\uFF0C\u4EA4\u5B8C\u623F\u79DF\u6C34\u7535\uFF0C\u522B\u8BA9\u73B0\u91D1\u53D8\u6210\u8D1F\u6570\u3002",difficulty:"\u6807\u51C6",sign:{title:"\u5DF7\u53E3\u65E9\u9910",sub:"ZAO GAO FENG \xB7 6:00\u20149:30",bg:"#a9382b"},awning:["#f2e3c8","#b8463a"],broth:7031338,menu:["soy","baozi","youtiao","teaegg"],stationNames:{drink:"\u8C46\u6D46\u673A",steam:"\u84B8\u7B3C",fry:"\u6CB9\u9505",boil:"\u6C64\u9505"},stationRecipes:{drink:"soy",steam:"baozi",fry:"youtiao",boil:"teaegg"},day:{customers:18,patience:60,rent:60},hint:"\u5907\u6599\u65F6\u95F4\uFF1A\u5148\u5728\u84B8\u7B3C\u3001\u6CB9\u9505\u3001\u8C46\u6D46\u673A\u3001\u6C64\u9505\u524D\u6309 E \u63D0\u524D\u505A\u4E00\u6279\uFF0C\u5BA2\u4EBA 7 \u70B9\u5C31\u5230\u3002"},wt={base:Wv,sichuan:{key:"sichuan",patienceMul:.95,name:"\u8700\u9999\u65E9\u70B9",sub:"\u56DB\u5DDD\u65E9\u9910 \xB7 \u7EA2\u6CB9\u4E0E\u82B1\u6912\u5473\u7684\u6E05\u6668",tagline:"\u82BD\u83DC\u5305\u5B50\u914D\u62C5\u62C5\u9762\uFF0C\u7EA2\u6CB9\u8981\u4EAE\u3002",desc:"\u6210\u90FD\u5DF7\u5B50\u91CC\u7684\u6E05\u6668\uFF1A\u84B8\u7B3C\u767D\u6C7D\u6DF7\u7740\u7EA2\u6CB9\u9999\uFF0C\u4E00\u7897\u62C5\u62C5\u9762\u4E0B\u809A\uFF0C\u624D\u6709\u529B\u6C14\u6324\u65E9\u9AD8\u5CF0\u3002",goal:"\u76EE\u6807\uFF1A20 \u4F4D\u5BA2\u4EBA\u5634\u66F4\u6025\u3001\u8010\u5FC3\u66F4\u77ED\uFF0C\u4F46\u5BA2\u5355\u4EF7\u66F4\u9AD8\u3002",difficulty:"\u504F\u96BE \xB7 \u5BA2\u5355\u4EF7\u9AD8",sign:{title:"\u8700\u9999\u65E9\u70B9",sub:"SHU XIANG \xB7 6:00\u20149:30",bg:"#9e3524"},awning:["#f4e2c2","#a33b2b"],broth:8007455,menu:["soy","yacai","tangyou","dandan"],stationNames:{drink:"\u8C46\u6D46\u673A",steam:"\u84B8\u7B3C",fry:"\u6CB9\u9505",boil:"\u9762\u9505"},stationRecipes:{drink:"soy",steam:"yacai",fry:"tangyou",boil:"dandan"},day:{customers:20,patience:60,rent:66},hint:"\u56DB\u5DDD\u7684\u5BA2\u4EBA\u6027\u5B50\u6025\uFF1A\u5148\u5907\u4E00\u9505\u62C5\u62C5\u9762\uFF0C\u82BD\u83DC\u5305\u5B50\u4E5F\u522B\u65AD\u6863\u3002"},hainan:{key:"hainan",patienceMul:1.1,patienceTag:"\u8010\u5FC3 +10%",name:"\u6930\u57CE\u65E9\u8336",sub:"\u6D77\u5357\u65E9\u9910 \xB7 \u6930\u5976\u4E0E\u7C89\u7684\u6162\u6E05\u6668",tagline:"\u6930\u5976\u3001\u6930\u5B50\u996D\u3001\u6D77\u5357\u7C89\uFF0C\u6162\u6162\u5403\u3002",desc:"\u6D77\u53E3\u9A91\u697C\u4E0B\u7684\u65E9\u8336\u644A\uFF1A\u4E00\u7897\u814C\u7C89\u3001\u4E00\u676F\u6930\u5976\uFF0C\u5BA2\u4EBA\u7684\u8010\u5FC3\u6BD4\u522B\u5904\u90FD\u957F\u3002",goal:"\u76EE\u6807\uFF1A16 \u4F4D\u5BA2\u4EBA\uFF0C\u8010\u5FC3\u66F4\u8DB3\u3001\u5B9A\u4EF7\u66F4\u9AD8\uFF0C\u9002\u5408\u7EC3\u624B\u3002",difficulty:"\u8F7B\u677E \xB7 \u5BA2\u5355\u4EF7\u9AD8",sign:{title:"\u6930\u57CE\u65E9\u8336",sub:"YE CHENG \xB7 6:00\u20149:30",bg:"#1f6f6a"},awning:["#eaf0e3","#2c7d73"],broth:9067050,menu:["yenai","yezi","jiandui","hainanfen"],stationNames:{drink:"\u6930\u5976\u644A",steam:"\u84B8\u7B3C",fry:"\u6CB9\u9505",boil:"\u7C89\u9505"},stationRecipes:{drink:"yenai",steam:"yezi",fry:"jiandui",boil:"hainanfen"},day:{customers:16,patience:60,rent:56},hint:"\u6D77\u5357\u5BA2\u4EBA\u4E0D\u8D76\u65F6\u95F4\uFF1A\u5148\u628A\u6930\u5B50\u996D\u548C\u6D77\u5357\u7C89\u5907\u4E0A\uFF0C\u6162\u6162\u4EA4\u4ED8\u3002"},shandong:{key:"shandong",patienceMul:.95,name:"\u9F50\u9C81\u65E9\u70B9",sub:"\u5C71\u4E1C\u65E9\u9910 \xB7 \u93CA\u5B50\u4E0A\u7684\u6C82\u8499\u6E05\u6668",tagline:"\u714E\u997C\u5377\u5927\u8471\u3001\u7CC1\u6C64\u914D\u5927\u5305\uFF0C\u5B9E\u5B9E\u5728\u5728\u3002",desc:"\u6D4E\u5357\u8001\u5DF7\u7684\u6E05\u6668\uFF1A\u93CA\u5B50\u4E00\u644A\uFF0C\u714E\u997C\u8FB9\u89D2\u7FD8\u8D77\u7126\u9999\uFF1B\u7CC1\u6C64\u6EDA\u7740\u80E1\u6912\u5473\uFF0C\u4E00\u7897\u4E0B\u809A\u80FD\u9876\u5230\u664C\u5348\u3002",goal:"\u76EE\u6807\uFF1A21 \u4F4D\u5BA2\u4EBA\u3001\u5206\u91CF\u66F4\u5927\uFF0C\u714E\u997C\u5F97\u73B0\u644A\u73B0\u5377\u624D\u597D\u5403\u3002",difficulty:"\u504F\u96BE \xB7 \u91CF\u5927\u5B9E\u5728",sign:{title:"\u9F50\u9C81\u65E9\u70B9",sub:"QI LU \xB7 6:00\u20149:30",bg:"#26536b"},awning:["#eef0e6","#2f5d7c"],broth:9067051,menu:["soy","shandongbao","jianbing","sangtang"],stationNames:{drink:"\u8C46\u6D46\u673A",steam:"\u84B8\u7B3C",fry:"\u93CA\u5B50",boil:"\u7CC1\u6C64\u9505"},stationRecipes:{drink:"soy",steam:"shandongbao",fry:"jianbing",boil:"sangtang"},day:{customers:21,patience:60,rent:64},hint:"\u5C71\u4E1C\u5BA2\u4EBA\u8981\u5B9E\u5728\uFF1A\u5148\u644A\u51E0\u5F20\u714E\u997C\u3001\u84B8\u4E00\u7B3C\u5927\u5305\uFF0C\u7CC1\u6C64\u522B\u65AD\u706B\u3002"},guangdong:{key:"guangdong",patienceMul:1.1,patienceTag:"\u8010\u5FC3 +10%",name:"\u6995\u57CE\u65E9\u8336",sub:"\u5E7F\u4E1C\u65E9\u9910 \xB7 \u4E00\u76C5\u4E24\u4EF6\u7684\u9A91\u697C\u6E05\u6668",tagline:"\u80A0\u7C89\u3001\u8247\u4ED4\u7CA5\u3001\u94B5\u4ED4\u7CD5\uFF0C\u914D\u4E00\u676F\u8C46\u6D46\u3002",desc:"\u8001\u57CE\u9A91\u697C\u4E0B\uFF0C\u84B8\u67DC\u5192\u7740\u767D\u6C7D\uFF0C\u80A0\u7C89\u4E00\u62C9\u5C31\u8584\u3002\u963F\u5A46\u8981\u4E00\u7897\u8247\u4ED4\u7CA5\uFF0C\u540E\u751F\u4ED4\u53FC\u7740\u94B5\u4ED4\u7CD5\u8D76\u5DF4\u58EB\u3002",goal:"\u76EE\u6807\uFF1A22 \u4F4D\u5BA2\u4EBA\u3001\u70B9\u5355\u82B1\u6837\u591A\uFF0C\u522B\u8BA9\u84B8\u67DC\u7A7A\u7740\u3002",difficulty:"\u504F\u96BE \xB7 \u70B9\u5355\u82B1\u6837\u591A",sign:{title:"\u6995\u57CE\u65E9\u8336",sub:"RONG CHENG \xB7 6:00\u20149:30",bg:"#2f6b4f"},awning:["#f2f0e2","#3b7a58"],broth:9071162,menu:["soy","changfen","congee","hongdou"],stationNames:{drink:"\u8C46\u6D46\u673A",steam:"\u80A0\u7C89\u67DC",fry:"\u714E\u6863",boil:"\u7CA5\u9505"},stationRecipes:{drink:"soy",steam:"changfen",fry:"hongdou",boil:"congee"},day:{customers:22,patience:60,rent:63},hint:"\u5E7F\u4E1C\u5BA2\u4EBA\u8BB2\u65B0\u9C9C\uFF1A\u80A0\u7C89\u73B0\u62C9\u73B0\u51FA\uFF0C\u7CA5\u522B\u65AD\u706B\uFF0C\u94B5\u4ED4\u7CD5\u4E00\u6B21\u591A\u714E\u51E0\u4E2A\u3002"},jiangsu:{key:"jiangsu",patienceMul:1,name:"\u91D1\u9675\u65E9\u70B9",sub:"\u6C5F\u82CF\u65E9\u9910 \xB7 \u79E6\u6DEE\u6CB3\u8FB9\u7684\u65E9\u5E02",tagline:"\u5C0F\u7B3C\u5305\u3001\u751F\u714E\u3001\u9E2D\u8840\u7C89\u4E1D\u6C64\uFF0C\u6C64\u6C34\u8981\u70EB\u3002",desc:"\u5357\u4EAC\u7684\u6E05\u6668\uFF1A\u79E6\u6DEE\u6CB3\u4E0A\u96FE\u8FD8\u6CA1\u6563\uFF0C\u5C0F\u7B3C\u5305\u7684\u6C64\u5148\u70EB\u4E86\u5634\uFF0C\u9E2D\u8840\u7C89\u4E1D\u6C64\u6EDA\u7740\u9E2D\u6CB9\u9999\u3002",goal:"\u76EE\u6807\uFF1A20 \u4F4D\u5BA2\u4EBA\uFF0C\u6C64\u6C34\u8BB2\u7A76\u3001\u5BA2\u5355\u4EF7\u9AD8\uFF0C\u522B\u8BA9\u5C0F\u7B3C\u5305\u51C9\u5728\u7B3C\u91CC\u3002",difficulty:"\u6807\u51C6 \xB7 \u6C64\u6C34\u8BB2\u7A76",sign:{title:"\u91D1\u9675\u65E9\u70B9",sub:"JIN LING \xB7 6:00\u20149:30",bg:"#3b4a7a"},awning:["#eef0e6","#3d4f7d"],broth:8010287,menu:["soy","xiaolong","shengjian","duckblood"],stationNames:{drink:"\u8C46\u6D46\u673A",steam:"\u84B8\u7B3C",fry:"\u751F\u714E\u9505",boil:"\u9E2D\u8840\u6C64\u9505"},stationRecipes:{drink:"soy",steam:"xiaolong",fry:"shengjian",boil:"duckblood"},day:{customers:20,patience:60,rent:62},hint:"\u6C5F\u82CF\u5BA2\u4EBA\u8BB2\u7A76\u6C64\u6C34\uFF1A\u5C0F\u7B3C\u5305\u548C\u751F\u714E\u522B\u65AD\u6863\uFF0C\u9E2D\u8840\u7C89\u4E1D\u6C64\u8981\u70ED\u3002"}},Eh={speed:4.4,sprintSpeed:7.4,staminaMax:100,drain:14,regen:10,regenDelay:.5,radius:.34},nr={url:"./assets/player.glb",height:1.72,rotationY:-Math.PI/2},rs=[{id:"naia",name:"\u5976\u5A03",sub:"\u9ED8\u8BA4\u5E97\u4E3B",model:"./assets/player.glb",height:1.72,rotationY:-Math.PI/2},{id:"baolaoshi",name:"\u5305\u8001\u5E08",sub:"\u4E00\u4F4D\u8001\u5E08",model:"./assets/player3.glb",height:1.72,rotationY:0},{id:"dounai",name:"\u8C46\u5976",sub:"\u7EA2\u56F4\u8116\u540D\u5A9B",model:"./assets/player2.glb",height:1.72,rotationY:-Math.PI/2},{id:"locked4",name:"\uFF1F\uFF1F\uFF1F",sub:"\u672A\u89E3\u9501",locked:!0}],Ua={height:1.5,tints:["#ffffff","#cfe4ff","#ffdccf","#e6d6ff","#d2ffdf"]},$r={maxActive:3,tipMax:3,repWin:1,repTimeout:-3},Oa=[{from:0,to:.3,label:"\u7B2C\u4E00\u6CE2"},{from:.27,to:.73,label:"\u9AD8\u5CF0"},{from:.7,to:.98,label:"\u6536\u5C3E"}],ir=[4943242,10115919,6258522,9071258,11569738,5599354];var Oe=(i,e={})=>new Tt({color:i,roughness:.82,metalness:.04,...e});function Ni(i,e,t,n=1,s=1){let r=document.createElement("canvas");r.width=i,r.height=e;let o=r.getContext("2d");t(o,i,e);let a=new ns(r);return a.colorSpace=gt,a.wrapS=a.wrapT=ni,a.repeat.set(n,s),a.anisotropy=4,a}function Xv(i,e="",t="#a9382b",n="#f7e7c6"){return Ni(1024,320,(s,r,o)=>{s.fillStyle=t,s.fillRect(0,0,r,o),s.strokeStyle="rgba(255,240,210,0.55)",s.lineWidth=10,s.strokeRect(18,18,r-36,o-36),s.fillStyle=n,s.font='bold 150px "Microsoft YaHei", "PingFang SC", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i,r/2,o/2-(e?26:0)),e&&(s.font='52px "Microsoft YaHei", sans-serif',s.fillStyle="rgba(247,231,198,0.8)",s.fillText(e,r/2,o-62))})}function Ui(i,e=1.15,t=.34){let n=Ni(512,160,(r,o,a)=>{r.fillStyle="rgba(42,30,22,0.82)",r.beginPath(),r.roundRect(4,4,o-8,a-8,22),r.fill(),r.fillStyle="#f6e3bf",r.font='bold 86px "Microsoft YaHei", sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(i,o/2,a/2+4)}),s=new Q(new Ct(e,t),new mt({map:n,transparent:!0,depthWrite:!1}));return s.renderOrder=3,s}function be(i,e,t,n,s,r,o,a,c={}){let l=new Q(new Rt(e,t,n),Oe(a,c));return l.position.set(s,r,o),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function Fe(i,e,t,n,s,r,o,a,c=16,l={}){let h=new Q(new It(e,t,n,c),Oe(a,l));return h.position.set(s,r,o),h.castShadow=!0,h.receiveShadow=!0,i.add(h),h}function $v(i){let e=Ni(512,512,(r,o,a)=>{r.fillStyle="#c99a67",r.fillRect(0,0,o,a);for(let c=0;c<900;c++)r.fillStyle=`rgba(${120+Math.random()*50},${80+Math.random()*40},${45+Math.random()*30},0.10)`,r.fillRect(Math.random()*o,Math.random()*a,3,3);r.strokeStyle="rgba(88,56,32,0.45)",r.lineWidth=8,r.strokeRect(0,0,o,a)},5,4),t=new Q(new Ct(10.2,7.4),new Tt({map:e,roughness:.75}));t.rotation.x=-Math.PI/2,t.position.set(0,0,0),t.receiveShadow=!0,i.add(t);let n=Ni(256,256,(r,o,a)=>{r.fillStyle="#e9ddc6",r.fillRect(0,0,o,a),r.strokeStyle="rgba(120,100,76,0.35)",r.lineWidth=4,r.strokeRect(0,0,o/2,a/2),r.strokeRect(o/2,0,o/2,a/2),r.strokeRect(0,a/2,o/2,a/2),r.strokeRect(o/2,a/2,o/2,a/2)},8,2),s=new Q(new Ct(10,1.3),new Tt({map:n,roughness:.6}));s.position.set(0,.65,-3.48),i.add(s)}function qv(i,e){let t=Oe("#e7d7ba",{roughness:.95}),n=new Q(new Rt(10.4,4.4,.24),t);n.position.set(0,2.2,-3.62),n.receiveShadow=!0,i.add(n);let s=new Rt(.24,4.4,7.6),r=new Q(s,t);r.position.set(-5.12,2.2,-.1),r.receiveShadow=!0,i.add(r);let o=r.clone();o.position.x=5.12,i.add(o);let a=new Q(new Ct(3.6,1.12),new mt({map:Xv(e.sign.title,e.sign.sub,e.sign.bg)}));a.position.set(0,3.55,-3.47),i.add(a);let c=Ni(256,64,(d,f,x)=>{for(let g=0;g<8;g++)d.fillStyle=g%2?e.awning[0]:e.awning[1],d.fillRect(g*f/8,0,f/8,x);d.fillStyle="rgba(0,0,0,0.06)";for(let g=0;g<8;g++)d.fillRect(g*f/8,x*.6,f/8,x*.4)},3,1),l=new Q(new Ct(10.1,2.5),new Tt({map:c,side:gn,roughness:.9}));l.position.set(0,3.45,2.4),l.rotation.x=Math.PI/2-.32,l.castShadow=!0,i.add(l),be(i,.26,3.3,.26,-5,1.65,2.05,"#8a5b3f"),be(i,.26,3.3,.26,5,1.65,2.05,"#8a5b3f");let h=Oe("#3c4548",{metalness:.4,roughness:.5}),u=new mt({color:16766874});for(let d of[-3,0,3]){let f=new Q(new It(.012,.012,.7,6),Oe("#2a2622"));f.position.set(d,3.95,-1),i.add(f);let x=new Q(new oi(.34,.28,16,1,!0),h);x.position.set(d,3.55,-1),i.add(x);let g=new Q(new Bt(.1,12,8),u);g.position.set(d,3.46,-1),i.add(g)}Kv(i,e)}function Yv(i,e){let t=new Q(new Ct(80,80),Oe("#57534d",{roughness:1}));t.rotation.x=-Math.PI/2,t.position.set(0,-.06,0),t.receiveShadow=!0,i.add(t);let n=be(i,34,.12,6.4,0,-.02,4.6,"#9c9384");n.receiveShadow=!0;let s=be(i,34,.16,.22,0,-.02,7.7,"#b3a893");for(let l of[-2.6,.2]){be(i,.9,.06,.9,l,.62,6.2,"#8d6b4a");for(let[h,u]of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])be(i,.06,.62,.06,l+h,.31,6.2+u,"#6f5238");for(let h of[-1,1])Fe(i,.17,.17,.08,l+h*.75,.4,6.2,"#b8463a",12),Fe(i,.04,.04,.36,l+h*.75,.2,6.2,"#6f5238",8)}Fe(i,.09,.12,6.2,-7.4,3.1,5.6,"#6d6a63",8),be(i,1.6,.1,.1,-7.4,5.4,5.6,"#585550");let r=new Ge;be(r,.28,.32,1.25,0,.55,0,"#3f6a72"),be(r,.3,.5,.18,0,.75,-.5,"#3f6a72"),Fe(r,.24,.24,.09,0,.28,-.55,"#2b2723",16).rotation.z=Math.PI/2,Fe(r,.24,.24,.09,0,.28,.55,"#2b2723",16).rotation.z=Math.PI/2,be(r,.5,.04,.1,0,.95,-.5,"#22201d"),r.position.set(-6.4,0,5.2),r.rotation.y=.5,i.add(r);let o=Ni(256,512,(l,h,u)=>{l.fillStyle="#8d7f70",l.fillRect(0,0,h,u);for(let d=40;d<u-40;d+=88)for(let f=26;f<h-40;f+=78)l.fillStyle=Math.random()>.35?"#e8c98a":"#4d4a45",l.fillRect(f,d,44,54),l.fillStyle="rgba(0,0,0,0.25)",l.fillRect(f,d+46,44,8)},1,1),a=new Tt({map:o,emissive:16763001,emissiveIntensity:.18,emissiveMap:o,roughness:.9}),c=[[-17,-10,10,6],[-10,-13,12,7],[-3.5,-11,11,8],[4,-14,13,8],[11,-11,10,7],[18,-13,12,8],[-24,-12,11,7]];for(let[l,h,u,d]of c){let f=new Q(new Rt(d,u,6),a);f.position.set(l,u/2-.1,h),i.add(f)}for(let[l,h,u]of[[-9,-7,1.4],[8.6,-8,1.1],[16,-7,1.6]]){Fe(i,.12,.18,2.4,l,1.2,h,"#5a4632",7);let d=new Q(new zr(1.6*u,0),Oe("#4e6647",{roughness:1}));d.position.set(l,3,h),i.add(d)}Zv(i,e)}function Kv(i,e){let t=Ni(512,360,(d,f,x)=>{d.fillStyle="#2f3d35",d.fillRect(0,0,f,x),d.strokeStyle="rgba(244,230,200,0.55)",d.lineWidth=8,d.strokeRect(12,12,f-24,x-24),d.fillStyle="#f6e8c8",d.textAlign="center",d.font='bold 44px "Microsoft YaHei", sans-serif',d.fillText("\u4ECA\u65E5\u83DC\u5355",f/2,64),d.font='27px "Microsoft YaHei", sans-serif',e.menu.forEach((g,m)=>{let p=Mt[g];d.textAlign="left",d.fillStyle="#ead8b2",d.fillText(p.name,40,126+m*50),d.textAlign="right",d.fillStyle="#ffd58a",d.fillText(`${p.price} \u5143`,f-40,126+m*50)})}),n=new Q(new Ct(1.2,.84),Oe("#ffffff",{map:t,roughness:.9}));n.position.set(3.95,2.55,-3.44),i.add(n);let s=new Q(new ri(.26,24),Oe("#f5ead4"));s.position.set(2.55,2.2,-3.435),i.add(s);let r=new Q(new is(.27,.022,6,24),Oe("#5a4b3c"));r.position.copy(s.position),i.add(r);let o=be(i,.022,.13,.012,2.55,2.25,-3.428,"#3a3028");o.rotation.z=-.5;let a=be(i,.018,.18,.012,2.55,2.26,-3.426,"#3a3028");a.rotation.z=1.9,be(i,1.3,.05,.3,-2.95,2.25,-3.34,"#9a744d"),be(i,.05,.16,.28,-3.52,2.17,-3.35,"#7a5a3a"),be(i,.05,.16,.28,-2.38,2.17,-3.35,"#7a5a3a");for(let[d,f,x]of[[-3.42,"#c7a45f",.24],[-3.16,"#7d3f2e",.2],[-2.9,"#6d8a4e",.26],[-2.62,"#c7a45f",.18]])Fe(i,.09,.08,x,d,2.28+x/2,-3.34,f,10),Fe(i,.085,.085,.03,d,2.28+x+.02,-3.34,"#8f6e4c",10);let c=Fe(i,.018,.018,1.1,1.55,2.28,-3.36,"#4a4038",6);c.rotation.z=Math.PI/2;for(let[d,f]of[[1.2,!0],[1.55,!1],[1.9,!0]])if(Fe(i,.012,.012,.34,d,2.1,-3.36,"#6b6258",5),f){let x=new Q(new Bt(.07,10,8,0,Math.PI*2,0,Math.PI/2),Oe("#9aa1a0",{metalness:.4,roughness:.5}));x.rotation.x=Math.PI,x.position.set(d,1.93,-3.36),i.add(x)}else be(i,.14,.03,.02,d,1.93,-3.36,"#9aa1a0");for(let[d,f,x]of[[2.55,2.35,3],[2.74,2.58,2],[3.45,2.32,3]])for(let g=0;g<x;g++)Fe(i,.11,.08,.05,d,1.08+g*.05,f,"#f1e7d2",14);for(let[d,f,x]of[[3.6,2.52,"#7a2e22"],[3.73,2.38,"#c8902e"],[3.5,2.64,"#3d5a3a"]])Fe(i,.045,.055,.18,d,1.14,f,x,10),Fe(i,.02,.02,.05,d,1.25,f,"#e8dcc2",8);let l=new Ge;Fe(l,.18,.13,.28,0,.14,0,"#a3563f",12);for(let d=0;d<5;d++){let f=new Q(new oi(.09,.5,5),Oe("#4f7346"));f.position.set(Math.cos(d*1.25)*.12,.5,Math.sin(d*1.25)*.12),f.rotation.z=Math.cos(d*1.25)*.35,f.rotation.x=Math.sin(d*1.25)*.35,l.add(f)}l.position.set(4.72,0,.9),i.add(l);let h=new Q(new Ct(1.9,.9),Oe("#7d4636",{roughness:1}));h.rotation.x=-Math.PI/2,h.position.set(0,.006,1.5),i.add(h);let u=new Q(new Ct(1.6,.66),Oe("#9c6048",{roughness:1}));u.rotation.x=-Math.PI/2,u.position.set(0,.008,1.5),i.add(u)}function Zv(i,e){for(let[s,r,o]of[[-4.55,3.5,1],[4.5,3.45,.9]]){let a=new Ge;Fe(a,.3,.22,.5,0,.25,0,"#a66a4a",12);for(let c=0;c<5;c++){let l=new Q(new oi(.13,.7,5),Oe("#557a4a"));l.position.set(Math.cos(c*1.3)*.16,.65,Math.sin(c*1.3)*.16),l.rotation.z=Math.cos(c*1.3)*.3,l.rotation.x=Math.sin(c*1.3)*.3,a.add(l)}a.position.set(s,0,r),a.scale.setScalar(o),i.add(a)}for(let[s,r,o]of[[4.3,3.05,.4],[-4.6,3.95,-.3]]){let a=new Ge;Fe(a,.19,.17,.06,0,.42,0,"#b8463a",14);for(let[c,l]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]])be(a,.04,.4,.04,c,.2,l,"#8f3a30");a.position.set(s,0,r),a.rotation.y=o,i.add(a)}for(let[s,r,o]of[[-4.62,.16,3.15],[-4.32,.16,2.98],[-4.47,.44,3.06]])be(i,.5,.32,.42,s,r,o,"#b08352");let t=Ni(256,360,(s,r,o)=>{s.fillStyle="#2e4539",s.fillRect(0,0,r,o),s.strokeStyle="rgba(243,236,215,0.5)",s.lineWidth=6,s.strokeRect(10,10,r-20,o-20),s.fillStyle="#f3ecd7",s.textAlign="center",s.font='bold 32px "Microsoft YaHei", sans-serif',s.fillText("\u4ECA\u65E5\u63A8\u8350",r/2,58),s.font='24px "Microsoft YaHei", sans-serif',e.menu.slice(0,3).forEach((a,c)=>{let l=Mt[a];s.textAlign="left",s.fillText(l.name,28,126+c*58),s.textAlign="right",s.fillStyle="#ffd58a",s.fillText(`${l.price} \u5143`,r-28,126+c*58),s.fillStyle="#f3ecd7"})}),n=new Ge;for(let[s,r]of[[-.09,-.18],[.09,.18]]){let o=new Q(new Ct(.64,.9),new Tt({map:t,roughness:.95,side:jt}));o.position.set(0,.5,s),o.rotation.x=r,o.castShadow=!0,n.add(o)}be(n,.7,.05,.34,0,.02,.02,"#6f5238"),n.position.set(-3.85,0,3.45),n.rotation.y=.45,i.add(n),Fe(i,.16,.26,2.4,-6.35,1.2,4.9,"#6b4c34",8);for(let[s,r,o,a]of[[0,2.8,0,1.05],[-.8,2.5,.2,.72],[.7,2.95,-.3,.68]]){let c=new Q(new zr(a,0),Oe("#557a4a",{roughness:1}));c.position.set(-6.35+s,r,4.9+o),i.add(c)}for(let[s,r,o]of[[-.5,.3,2.1],[.3,-.2,1.9],[.6,.4,2.2]])Fe(i,.02,.02,o,-6.35+s,o/2,4.9+r,"#5f4632",5);for(let s=0;s<3;s++)Fe(i,.24,.24,.1,-2.9,.7+s*.11,6.15,"#d3b07c",18);Fe(i,.26,.28,.08,-2.9,1.02,6.15,"#c19a67",18),Fe(i,.1,.14,.12,-2.25,.71,6.25,"#7d8a6a",12),be(i,.16,.02,.03,-2.12,.76,6.25,"#7d8a6a")}function Jv(i){let e=new Ge;be(e,1.25,2,.75,0,1,0,"#dfe6e2",{roughness:.4,metalness:.2}),be(e,1.1,.02,.68,0,1.25,.02,"#b9c3bf"),be(e,1.1,.02,.68,0,.62,.02,"#b9c3bf"),be(e,.05,.5,.05,-.44,1.55,.4,"#7d8884"),be(e,.5,.3,.4,-.25,2.15,0,"#c9a06a"),be(e,.36,.24,.3,.3,2.12,.05,"#b58c55"),e.position.set(-4.28,0,-3),i.add(e);let t=Ui("\u51B0\u67DC");return t.position.set(-4.28,2.45,-2.6),i.add(t),e}function jv(i,e){let t=new Ge;be(t,1.05,.16,.8,0,.08,0,"#8f9b94"),be(t,.95,1.05,.7,0,.68,0,"#eef1ec",{roughness:.5,metalness:.1}),be(t,.55,.34,.05,0,.95,.36,"#3f4d48");let n=new Q(new ri(.035,12),new mt({color:9306032}));n.position.set(.16,.98,.39),t.add(n);let s=n.clone();s.material=new mt({color:16743786}),s.position.x=-.16,t.add(s),Fe(t,.3,.3,.16,0,1.28,0,"#cfd8d1",20),be(t,.12,.1,.22,0,1.05,.42,"#b9c3bf"),Fe(t,.07,.06,.18,.24,1.36,.1,"#f7f3e6",12),t.position.set(-2.4,0,-3.05),i.add(t);let r=Ui(e);return r.position.set(-2.4,1.72,-2.75),i.add(r),t}function Qv(i,e){let t=new Ge;be(t,1.5,.82,.95,0,.41,0,"#8a6a4a"),be(t,1.56,.06,1,0,.83,0,"#6f5238");for(let s=0;s<3;s++)Fe(t,.48,.48,.14,0,.93+s*.16,0,"#d3b07c",22),Fe(t,.47,.47,.05,0,.93+s*.16+.07,0,"#b58c55",22);Fe(t,.5,.54,.1,0,1.4,0,"#c19a67",22),Fe(t,.06,.06,.06,0,1.48,0,"#7c5c38",10),t.position.set(-.3,0,-3),i.add(t);let n=Ui(e);return n.position.set(-.3,1.85,-2.75),i.add(n),t}function eM(i,e){let t=new Ge;if(e.key==="shandong")be(t,1.5,.8,.95,0,.4,0,"#5d5348",{roughness:.72}),be(t,1.5,.08,.95,0,.82,0,"#3a332c",{roughness:.6}),Fe(t,.68,.64,.06,0,.88,-.02,"#2f2b27",32,{metalness:.5,roughness:.5}),Fe(t,.52,.52,.012,0,.915,-.02,"#e6c98f",30),be(t,.4,.025,.035,.3,.96,.32,"#c9a46a"),be(t,.03,.02,.16,.49,.97,.3,"#b08a52"),Fe(t,.2,.16,.16,-.5,.9,.28,"#d9d2c2",16),Fe(t,.17,.17,.015,-.5,.985,.28,"#e8d5a8",16),be(t,.32,.03,.03,.4,.87,-.32,"#5f8a4a");else if(e.key==="jiangsu"){be(t,1.5,.8,.95,0,.4,0,"#5f6462",{roughness:.5,metalness:.35}),be(t,1.5,.08,.95,0,.82,0,"#3c4240",{metalness:.4}),Fe(t,.58,.54,.14,0,.9,-.02,"#2e3230",28,{metalness:.5,roughness:.5}),Fe(t,.5,.5,.012,0,.975,-.02,"#c9a865",28);for(let[s,r]of[[-.22,.1],[.05,-.12],[.26,.08]]){let o=new Q(new Bt(.1,12,9),Oe("#efe2c6"));o.scale.set(1,.62,1),o.position.set(s,1,r),o.castShadow=!0,t.add(o),be(t,.04,.012,.04,s+.02,1.06,r-.02,"#5f8a4a")}Fe(t,.6,.58,.05,0,1.09,.52,"#3a3f3d",24)}else{be(t,1.5,.8,.95,0,.4,0,"#6e7472",{roughness:.45,metalness:.45}),be(t,1.42,.1,.86,0,.84,0,"#4a4f4d",{metalness:.6});let s=new Q(new Ct(1.12,.56),new Tt({color:9069600,roughness:.18,metalness:.1}));s.rotation.x=-Math.PI/2,s.position.set(0,.86,0),t.add(s),be(t,.5,.04,.3,.36,.94,-.18,"#3c403e"),be(t,.04,.16,.04,.36,1,-.18,"#3c403e"),be(t,.34,.05,.06,-.34,.9,-.2,"#e0c795")}t.position.set(2,0,-3),i.add(t);let n=Ui(e.stationNames.fry);return n.position.set(2,1.32,-2.75),i.add(n),t}function tM(i,e){let t=new Ge;be(t,1.42,.8,.95,0,.4,0,"#6d7470",{roughness:.45,metalness:.4}),be(t,1.48,.07,1,0,.83,0,"#3f4542"),Fe(t,.55,.46,.34,0,1.03,0,"#9aa2a0",26,{metalness:.45,roughness:.4});let n=new Q(new ri(.47,26),Oe(e.broth,{roughness:.3}));n.rotation.x=-Math.PI/2,n.position.set(0,1.2,0),t.add(n);let s=Fe(t,.028,.028,.62,.48,1.34,-.08,"#c8c2b2",8);s.rotation.z=.42,Fe(t,.1,.08,.05,.66,1.5,-.08,"#8f948e",12),Fe(t,.08,.08,.12,-.48,1.2,.1,"#7a807c",10),t.position.set(4.15,0,-3),i.add(t);let r=Ui(e.stationNames.boil);return r.position.set(4.15,1.62,-2.7),i.add(r),t}function nM(i){let e=new Ge;be(e,3.5,1.02,.8,0,.51,0,"#b08756"),be(e,3.6,.07,.9,0,1.05,0,"#d2ac79"),be(e,3.5,.3,.06,0,.86,-.38,"#8a6238"),Fe(e,.05,.07,.05,1.3,1.11,.1,"#d8c27a",14),Fe(e,.09,.09,.05,1.3,1.15,.1,"#e6d493",14),be(e,.3,.38,.12,-1.35,1.24,.12,"#d8c9a8"),e.position.set(3.1,0,2.5),i.add(e);let t=Ui("\u51FA\u9910\u7A97\u53E3",1.4,.4);return t.position.set(3.1,1.75,2.35),i.add(t),e}function iM(i){let e=new Ge,t=new Q(new Rt(.34,.26,.26),Oe("#3b3027",{roughness:.62}));t.castShadow=!0,e.add(t);let n=Oe("#171310",{roughness:.85});for(let c of[.055,-.055]){let l=new Q(new It(.068,.084,.035,18),n);l.rotation.z=Math.PI/2,l.position.set(.155,c,0),e.add(l);let h=new Q(new is(.082,.008,8,20),Oe("#6b5a45",{roughness:.5}));h.rotation.y=Math.PI/2,h.position.set(.168,c,0),e.add(h)}let s=new Tt({color:4860432,emissive:16756823,emissiveIntensity:1.8,roughness:.4}),r=new Q(new Bt(.018,10,8),s);r.position.set(.16,.085,.085),e.add(r),e.userData.lamp=r;let o=new Q(new Rt(.12,.04,.44),Oe("#4a3424",{roughness:.9}));o.position.set(-.1,-.14,0),e.add(o),e.position.set(-4.78,1.32,-.18),e.rotation.y=Math.PI/2,i.add(e);let a=Ui("\u266A \u97F3\u7BB1",.72,.24);return a.position.set(-4.62,1.72,-.18),i.add(a),e}function sM(i){let e=new Ge;Fe(e,.36,.32,.9,0,.45,0,"#3f5f4c",18),Fe(e,.4,.4,.08,0,.94,0,"#2f4a3a",18),be(e,.1,.06,.1,.3,1,.12,"#25392d"),e.position.set(-4.3,0,1.7),i.add(e);let t=Ui("\u5783\u573E\u6876",.9,.28);return t.position.set(-4.3,1.42,1.7),i.add(t),e}function Vf(i,e){$v(i),qv(i,e),Yv(i,e),Jv(i);let t={drink:jv(i,e.stationNames.drink),steam:Qv(i,e.stationNames.steam),fry:eM(i,e),boil:tM(i,e),serve:nM(i),trash:sM(i),speaker:iM(i)},n=Hf.map(r=>({...r,name:r.name||e.stationNames[r.role]||r.id,worldPos:new w(r.pos[0],0,r.pos[1]),mesh:t[r.id],radius:r.type==="serve"?1.2:r.type==="trash"?.9:1.1}));n.push({id:"speaker",type:"speaker",name:"\u5C0F\u97F3\u7BB1",worldPos:new w(-4.78,0,-.18),mesh:t.speaker,radius:1}),n.push({id:"fridge",type:"fridge",name:"\u51B0\u67DC",worldPos:new w(-4.28,0,-3),mesh:null,radius:1.05});let s=[{minX:-5.25,maxX:-5,minZ:-3.9,maxZ:3.8,top:4.4},{minX:5,maxX:5.25,minZ:-3.9,maxZ:3.8,top:4.4},{minX:-5.2,maxX:5.2,minZ:-3.75,maxZ:-3.5,top:4.4},{minX:-5.2,maxX:5.2,minZ:2.03,maxZ:2.2,top:.12},{minX:-4.78,maxX:-3.78,minZ:-3.45,maxZ:-2.6,top:2.9},{minX:-4.65,maxX:-3.95,minZ:1.35,maxZ:2.05,top:.95},{minX:1.95,maxX:4.25,minZ:2.05,maxZ:2.95,top:1.3}];for(let r of n)r.type==="machine"&&s.push({minX:r.worldPos.x-.56,maxX:r.worldPos.x+.56,minZ:r.worldPos.z-.45,maxZ:r.worldPos.z+.42,top:1.55});return{stations:n,colliders:s,bounds:{minX:-5,maxX:5,minZ:-3.5,maxZ:2.05},playerStart:new w(.2,0,1.1),customerSlots:[new w(2,0,4.1),new w(2.9,0,4.1),new w(3.8,0,4.1)],customerSpawn:new w(3.1,0,9.5)}}function Gf(i=null){let e=new Ge,t=new Ge;t.position.set(0,1.02,.34);let n=null,s=null;if(i)i.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),e.add(i),e.add(t);else{let a=Oe("#d9a06a"),c=Oe("#c9463c",{roughness:.9}),l=Oe("#f0e3c8"),h=Oe("#3e4a58");for(let m of[-.12,.12])be(e,.16,.5,.18,m,.27,0,"#3e4a58"),be(e,.18,.08,.26,m,.04,.04,"#2b2622");n=new Q(new It(.28,.34,.72,14),c),n.position.y=.84,n.castShadow=!0,e.add(n);let u=new Q(new Rt(.44,.5,.08),l);u.position.set(0,.82,.3),e.add(u),s=new Q(new Bt(.22,16,12),a),s.position.y=1.36,s.castShadow=!0,e.add(s);let d=new Q(new Bt(.225,16,10,0,Math.PI*2,0,Math.PI/2),Oe("#2e2621"));d.position.y=1.38,e.add(d);let f=new Q(new It(.24,.2,.26,16),Oe("#f7f1e2"));f.position.y=1.62,f.castShadow=!0,e.add(f);let x=new Q(new It(.245,.24,.05,16),Oe("#c9463c"));x.position.y=1.5,e.add(x);for(let m of[-.34,.34]){let p=new Q(new Br(.07,.36,4,8),c);p.position.set(m,.92,.02),p.rotation.z=m>0?-.18:.18,e.add(p)}for(let m of[-.075,.075]){let p=new Q(new Bt(.025,6,6),new mt({color:2103830}));p.position.set(m,1.38,.195),e.add(p)}let g=new Q(new Bt(.028,6,6),Oe("#c98d59"));g.position.set(0,1.33,.21),e.add(g),e.add(t)}let r=new Ge;r.position.y=.9;let o=new Ge;for(o.position.y=-.9;e.children.length;)o.add(e.children[0]);return r.add(o),e.add(r),e.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),{group:e,anchor:t,body:n,head:s,pivot:r,custom:!!i,animator:i?i.userData.animator:null}}function Wf(i,e=!1){let t=Mt[i.id],n=new Ge,s=e||i.burnt,r=s?3814188:t?t.color:16777215,o=Oe(r,{roughness:.7}),a=t?t.kind:"cup";if(a==="cup"){let c=new Q(new It(.085,.07,.2,14),Oe(s?5918789:16118244));c.position.y=.1,n.add(c);let l=new Q(new It(.09,.09,.025,14),o);l.position.y=.21,n.add(l)}else if(a==="bun"){let c=new Q(new Bt(.12,14,10),o);c.scale.set(1,.82,1),c.position.y=.1,n.add(c);let l=new Q(new oi(.02,.05,6),Oe(s?2762015:15259053));l.position.y=.19,n.add(l)}else if(a==="stick"){let c=new Q(new Rt(.4,.06,.06),o);c.position.y=.08,c.rotation.z=.12,n.add(c);let l=c.clone();l.position.z=.07,l.rotation.z=-.1,n.add(l)}else if(a==="ball")for(let[c,l,h]of[[0,.1,0],[-.075,.09,.05],[.07,.09,-.045]]){let u=new Q(new Bt(.07,10,8),o);u.position.set(c,l,h),n.add(u)}else if(a==="bing"){let c=new Q(new It(.17,.17,.028,20),o);c.position.y=.08,n.add(c);let l=new Q(new Rt(.3,.03,.1),o);l.position.set(.02,.1,.02),l.rotation.y=.5,n.add(l);let h=new Q(new It(.02,.02,.22,6),Oe("#5f8a4a"));h.rotation.z=Math.PI/2,h.rotation.y=.4,h.position.set(.1,.13,.03),n.add(h)}else if(a==="pan"){let c=new Q(new Bt(.13,14,10),o);c.scale.set(1,.66,1),c.position.y=.09,n.add(c);let l=new Q(new It(.1,.1,.03,14),Oe(s?2762015:13081166));l.position.y=.03,n.add(l),be(n,.04,.012,.04,.03,.16,.02,"#5f8a4a")}else if(a==="roll"){let c=new Q(new Br(.075,.24,6,12),o);c.rotation.z=Math.PI/2,c.position.y=.09,n.add(c);let l=new Q(new It(.17,.17,.02,18),Oe(s?4867388:16052710,{roughness:.6}));l.position.y=.03,n.add(l);let h=new Q(new Rt(.2,.008,.05),Oe(s?3812124:5911576));h.position.set(.02,.045,.05),n.add(h),be(n,.04,.012,.04,-.06,.05,-.06,"#5f8a4a")}else if(a==="bowl"){let c=new Q(new It(.16,.11,.11,16),Oe(s?4537652:15985368,{roughness:.5}));c.position.y=.055,n.add(c);let l=new Q(new ri(.125,18),o);l.rotation.x=-Math.PI/2,l.position.y=.112,n.add(l);let h=new Q(new Rt(.34,.012,.012),Oe("#8a7052"));h.position.set(.08,.16,.02),h.rotation.z=.18,n.add(h)}else{let c=new Q(new Bt(.095,12,9),o);c.scale.set(1,.88,1),c.position.y=.095,n.add(c)}return n.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),n}function Xf(i){let e=new Ge,t=ir[i%ir.length],n=Oe("#dfae7d"),s=new Q(new It(.23,.3,.78,12),Oe(t));s.position.y=.75,s.castShadow=!0,e.add(s);for(let a of[-.1,.1])be(e,.14,.4,.16,a,.22,0,"#3a3f4a");let r=new Q(new Bt(.2,14,10),n);r.position.y=1.3,r.castShadow=!0,e.add(r);let o=new Q(new Bt(.205,14,8,0,Math.PI*2,0,Math.PI/2),Oe("#28221d"));o.position.y=1.32,e.add(o);for(let a of[-.07,.07]){let c=new Q(new Bt(.022,6,6),new mt({color:2103830}));c.position.set(a,1.33,.18),e.add(c)}return e}var $f="zaogaofeng.audio.v1",Fa=class{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.ambient=null,this.lastAlarm=0,this.bgm=null,this.bgmVolume=.45,this.bgmOn=!0,this.readMusicPrefs()}readMusicPrefs(){try{let e=localStorage.getItem($f),t=e?JSON.parse(e):null;t&&(typeof t.volume=="number"&&(this.bgmVolume=Math.min(1,Math.max(0,t.volume))),typeof t.on=="boolean"&&(this.bgmOn=t.on))}catch{}}saveMusicPrefs(){try{localStorage.setItem($f,JSON.stringify({volume:this.bgmVolume,on:this.bgmOn}))}catch{}}initBgm(e="./assets/bgm.mp3"){if(this.bgm)return this.bgm;let t=new Audio(e);return t.loop=!0,t.preload="auto",t.volume=this.bgmOn?this.bgmVolume:0,this.bgm=t,t}playBgm(){if(!this.bgmOn)return;let e=this.initBgm();e.volume=this.bgmVolume;let t=e.play();t&&t.catch&&t.catch(()=>{})}stopBgm(){this.bgm&&(this.bgm.pause(),this.bgm.currentTime=0)}setBgmVolume(e){this.bgmVolume=Math.min(1,Math.max(0,e)),this.bgm&&(this.bgm.volume=this.bgmOn?this.bgmVolume:0),this.saveMusicPrefs()}setBgmOn(e){this.bgmOn=!!e,this.bgm&&(this.bgm.volume=this.bgmOn?this.bgmVolume:0),this.bgmOn?this.playBgm():this.bgm&&this.bgm.pause(),this.saveMusicPrefs()}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.28,this.master.connect(this.ctx.destination),this.startAmbient())}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:.28,this.ctx.currentTime,.05)}startAmbient(){let e=this.ctx,t=e.sampleRate*3,n=e.createBuffer(1,t,e.sampleRate),s=n.getChannelData(0),r=0;for(let l=0;l<t;l++)r=(r+(Math.random()*2-1)*.02)*.995,s[l]=r;let o=e.createBufferSource();o.buffer=n,o.loop=!0;let a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=500;let c=e.createGain();c.gain.value=.5,o.connect(a).connect(c).connect(this.master),o.start(),this.ambient={src:o,gain:c}}tone(e,t=.12,n="sine",s=.5,r=null){let o=this.ctx;if(!o)return;let a=o.currentTime,c=o.createOscillator(),l=o.createGain();c.type=n,c.frequency.setValueAtTime(e,a),r&&c.frequency.exponentialRampToValueAtTime(Math.max(20,r),a+t),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(s,a+.008),l.gain.exponentialRampToValueAtTime(1e-4,a+t),c.connect(l).connect(this.master),c.start(a),c.stop(a+t+.02)}noise(e=.12,t=.3,n=1800){let s=this.ctx;if(!s)return;let r=s.currentTime,o=Math.floor(s.sampleRate*e),a=s.createBuffer(1,o,s.sampleRate),c=a.getChannelData(0);for(let d=0;d<o;d++)c[d]=(Math.random()*2-1)*(1-d/o);let l=s.createBufferSource();l.buffer=a;let h=s.createBiquadFilter();h.type="lowpass",h.frequency.value=n;let u=s.createGain();u.gain.value=t,l.connect(h).connect(u).connect(this.master),l.start()}pickup(){this.tone(520,.06,"triangle",.18,620)}drop(){this.tone(330,.08,"triangle",.15,260)}startCook(){this.noise(.25,.18,900),this.tone(180,.2,"sine",.1,120)}ready(){this.tone(660,.09,"sine",.3),setTimeout(()=>this.tone(880,.12,"sine",.3),90)}serve(){this.tone(784,.09,"sine",.32),setTimeout(()=>this.tone(1046,.14,"sine",.28),80),setTimeout(()=>this.noise(.12,.12,3200),40)}error(){this.tone(150,.18,"square",.2,110)}coin(){this.tone(1180,.05,"square",.12),setTimeout(()=>this.tone(1560,.08,"square",.1),55)}burn(){let e=performance.now();e-this.lastAlarm<900||(this.lastAlarm=e,this.tone(240,.12,"sawtooth",.18,200),setTimeout(()=>this.tone(240,.12,"sawtooth",.18,200),180))}clean(){this.noise(.16,.08,1800),this.tone(520,.08,"sine",.08,760)}trash(){this.noise(.18,.22,700)}throw(){this.noise(.14,.12,2600),this.tone(420,.12,"triangle",.14,760)}jump(){this.tone(300,.12,"triangle",.2,620)}flip(){this.noise(.42,.09,1500),this.tone(240,.4,"sine",.12,760)}land(){this.noise(.09,.12,380),this.tone(120,.08,"sine",.16,90)}dance(){this.tone(523,.1,"triangle",.22),setTimeout(()=>this.tone(659,.1,"triangle",.22),90),setTimeout(()=>this.tone(784,.16,"triangle",.2),180)}dayEnd(){this.tone(523,.15,"sine",.3),setTimeout(()=>this.tone(659,.15,"sine",.3),140),setTimeout(()=>this.tone(784,.3,"sine",.3),280)}click(){this.tone(440,.04,"triangle",.12)}};var qr=["\u6447\u6446","\u8F6C\u5708","\u673A\u68B0\u821E","\u592A\u7A7A\u6B65","\u6367\u8179\u5927\u7B11"],qf=["Digit1","Digit2","Digit3","Digit4","Digit5"],Th="zaogaofeng.dancekeys.v1",Yf={Space:"\u7A7A\u683C",Escape:"Esc",Enter:"Enter",Tab:"Tab",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"\u5DE6Shift",ShiftRight:"\u53F3Shift",ControlLeft:"\u5DE6Ctrl",ControlRight:"\u53F3Ctrl",AltLeft:"\u5DE6Alt",AltRight:"\u53F3Alt"};function Yr(i){return i?Yf[i]?Yf[i]:i.startsWith("Digit")?i.slice(5):i.startsWith("Key")?i.slice(3):i.startsWith("Numpad")?`\u5C0F\u952E\u76D8${i.slice(6)}`:i:"\u672A\u7ED1\u5B9A"}function Kr(){try{let i=localStorage.getItem(Th);if(i){let e=JSON.parse(i);if(Array.isArray(e)&&e.length===qf.length&&e.every(t=>typeof t=="string"&&t))return e.slice()}}catch{}return qf.slice()}function Kf(i){try{localStorage.setItem(Th,JSON.stringify(i))}catch{}}function Zf(){try{localStorage.removeItem(Th)}catch{}}function wh(i,e){if(e===wf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xr||e===Pa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Xr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ka=class extends hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new qh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Di.extractUrlBase(e);o=Di.resolveURL(l,this.path)}else o=Di.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Vr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===tp){try{o[$e.KHR_BINARY_GLTF]=new Yh(e)}catch(u){s&&s(u);return}r=JSON.parse(o[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new tu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case $e.KHR_MATERIALS_UNLIT:o[u]=new Ph;break;case $e.KHR_DRACO_MESH_COMPRESSION:o[u]=new Kh(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:o[u]=new Zh;break;case $e.KHR_MESH_QUANTIZATION:o[u]=new Jh;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function rM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ih=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new we(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],qt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ss(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Li(h),l.distance=u;break;case"spot":l=new Ra(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Ph=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return mt}extendParams(e,t,n){let s=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,gt))}return Promise.all(s)}},Lh=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Dh=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(a,a)}return Promise.all(r)}},Nh=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Uh=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Oh=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,gt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Fh=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},kh=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(a[0],a[1],a[2],qt),Promise.all(r)}},Bh=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},zh=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(a[0],a[1],a[2],qt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,gt)),Promise.all(r)}},Hh=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Vh=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Gh=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Wh=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Xh=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},$h=class{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},qh=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==bn.TRIANGLES&&l.mode!==bn.TRIANGLE_STRIP&&l.mode!==bn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let x of u){let g=new Ne,m=new w,p=new Dn,b=new w(1,1,1),E=new fa(x.geometry,x.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&b.fromBufferAttribute(c.SCALE,v),E.setMatrixAt(v,g.compose(m,p,b));for(let v in c)if(v==="_COLOR_0"){let P=c[v];E.instanceColor=new ts(P.array,P.itemSize,P.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&x.geometry.setAttribute(v,c[v]);xt.prototype.copy.call(E,x),this.parser.assignFinalMaterial(E),f.push(E)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},tp="glTF",Zr=12,Jf={JSON:1313821514,BIN:5130562},Yh=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Zr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Zr,r=new DataView(e,Zr),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Jf.JSON){let l=new Uint8Array(e,Zr+o,a);this.content=n.decode(l)}else if(c===Jf.BIN){let l=Zr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Kh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Qh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Qh[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=sr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let x in f.attributes){let g=f.attributes[x],m=c[x];m!==void 0&&(g.normalized=m)}u(f)},a,l,qt,d)})})}},Zh=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Jh=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},Ba=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,x=e*l,g=x-l,m=-2*f+3*d,p=f-d,b=1-m,E=p-d+u;for(let v=0;v!==a;v++){let P=o[g+v+a],A=o[g+v+c]*h,C=o[x+v+a],R=o[x+v]*h;r[v]=b*P+E*A+m*C+p*R}return r}},oM=new Dn,jh=class extends Ba{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return oM.fromArray(r).normalize().toArray(r),r}},bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},sr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jf={9728:$t,9729:en,9984:uh,9985:Tr,9986:Us,9987:Fn},Qf={33071:Qn,33648:Pr,10497:ni},Ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Oi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},aM={CUBICSPLINE:void 0,LINEAR:qs,STEP:$s},Rh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gn})),i.DefaultMaterial}function os(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ui(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function lM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function hM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uM(i){let e,t=i.extensions&&i.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ch(t.attributes):e=i.indices+":"+Ch(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ch(i.targets[n]);return e}function Ch(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function eu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var fM=new Ne,tu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new rM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new wa(this.options.manager):this.textureLoader=new Ca(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return os(r,a,s),ui(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Di.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ah[s.type],a=sr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Et(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Ah[s.type],l=sr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,g,m;if(f&&f!==u){let p=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,E=t.cache.get(b);E||(g=new l(a,p*f,s.count*f/h),E=new js(g,f/h),t.cache.add(b,E)),m=new es(E,c,d%f/h,x)}else a===null?g=new l(s.count*c):g=new l(a,d,s.count*c),m=new Et(g,c,x);if(s.sparse!==void 0){let p=Ah.SCALAR,b=sr[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,P=new b(o[1],E,s.sparse.count*p),A=new l(o[2],v,s.sparse.count*c);a!==null&&(m=new Et(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,R=P.length;C<R;C++){let y=P[C];if(m.setX(y,A[C*c]),c>=2&&m.setY(y,A[C*c+1]),c>=3&&m.setZ(y,A[C*c+2]),c>=4&&m.setW(y,A[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=jf[d.magFilter]||en,h.minFilter=jf[d.minFilter]||Fn,h.wrapS=Qf[d.wrapS]||ni,h.wrapT=Qf[d.wrapT]||ni,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$t&&h.minFilter!==en,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new kt(g);m.needsUpdate=!0,d(m)}),t.load(Di.resolveURL(u,r.path),x,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),ui(u,o),u.userData.mimeType=o.mimeType||dM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Fr,sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Qs,sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Tt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[$e.KHR_MATERIALS_UNLIT]){let u=s[$e.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new we(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],qt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,gt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=jt);let h=r.alphaMode||Rh.OPAQUE;if(h===Rh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Rh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==mt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==mt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==mt){let u=r.emissiveFactor;a.emissive=new we().setRGB(u[0],u[1],u[2],qt)}return r.emissiveTexture!==void 0&&o!==mt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,gt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ui(u,r),t.associations.set(u,{materials:e}),r.extensions&&os(s,u,r),u})}createUniqueName(e){let t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ep(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=uM(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=ep(new vt,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?cM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,x=h.length;f<x;f++){let g=h[f],m=o[f],p,b=l[f];if(m.mode===bn.TRIANGLES||m.mode===bn.TRIANGLE_STRIP||m.mode===bn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ha(g,b):new Q(g,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===bn.TRIANGLE_STRIP?p.geometry=wh(p.geometry,Pa):m.mode===bn.TRIANGLE_FAN&&(p.geometry=wh(p.geometry,Xr));else if(m.mode===bn.LINES)p=new ga(g,b);else if(m.mode===bn.LINE_STRIP)p=new Ri(g,b);else if(m.mode===bn.LINE_LOOP)p=new xa(g,b);else if(m.mode===bn.POINTS)p=new ya(g,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&hM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ui(p,r),m.extensions&&os(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,x=u.length;f<x;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&os(s,u[0],r),u[0];let d=new Ge;r.extensions&&os(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,x=u.length;f<x;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Dt(Cf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Js(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ui(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ne;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new da(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],x=s.samplers[f.sampler],g=f.target,m=g.node,p=s.parameters!==void 0?s.parameters[x.input]:x.input,b=s.parameters!==void 0?s.parameters[x.output]:x.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(x),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],x=u[2],g=u[3],m=u[4],p=[];for(let b=0,E=d.length;b<E;b++){let v=d[b],P=f[b],A=x[b],C=g[b],R=m[b];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let y=n._createAnimationTracks(v,P,A,C,R);if(y)for(let _=0;_<y.length;_++)p.push(y[_])}return new Ta(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,fM)});for(let f=0,x=u.length;f<x;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Or:l.length>1?h=new Ge:l.length===1?h=l[0]:h=new xt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ui(h,r),r.extensions&&os(n,h,r),r.matrix!==void 0){let u=new Ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ge;n.name&&(r.name=s.createUniqueName(n.name)),ui(r,n),n.extensions&&os(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof sn||d instanceof kt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Oi[r.path]===Oi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Oi[r.path]){case Oi.weights:l=ai;break;case Oi.rotation:l=ci;break;case Oi.position:case Oi.scale:l=li;break;default:n.itemSize===1?l=ai:l=li;break}let h=s.interpolation!==void 0?aM[s.interpolation]:qs,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let x=new l(c[d]+"."+Oi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=eu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ci?jh:Ba;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function pM(i,e,t){let n=e.attributes,s=new nn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new w(c[0],c[1],c[2]),new w(l[0],l[1],l[2])),a.normalized){let h=eu(sr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new w,c=new w;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let g=eu(sr[d.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new ln;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function ep(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Qh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return qe.workingColorSpace!==qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),ui(i,e),pM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?lM(i,e.targets,t):i})}function nu(i){let e=new Map,t=new Map,n=i.clone();return np(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function np(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)np(i.children[n],e.children[n],t)}function ip(i){let e={};i.traverse(R=>{R.isBone&&(e[R.name]=R)});let t={Hip:"DEF-spine",Spine01:"DEF-spine003",Spine02:"DEF-spine004",Neck:"DEF-spine005",Head:"DEF-spine006",L_Clavicle:"DEF-shoulderL",R_Clavicle:"DEF-shoulderR",L_Upperarm:"DEF-upper_armL",R_Upperarm:"DEF-upper_armR",L_Forearm:"DEF-forearmL",R_Forearm:"DEF-forearmR",L_Hand:"DEF-handL",R_Hand:"DEF-handR",L_Thigh:"DEF-thighL",R_Thigh:"DEF-thighR",L_Calf:"DEF-shinL",R_Calf:"DEF-shinR",L_Foot:"DEF-footL",R_Foot:"DEF-footR",L_ToeBase:"DEF-toeL",R_ToeBase:"DEF-toeR"},n=!e.L_Thigh&&!!e["DEF-thighL"];if(n)for(let[R,y]of Object.entries(t))e[y]&&(e[R]=e[y]);let s=n?-1:1,r=new Map;for(let R of Object.values(e))r.set(R,{q:R.quaternion.clone(),p:R.position.clone()});let o=0,a=0,c=0,l=Object.keys(e).length===0,h=i.position.clone(),u=i.rotation.clone(),d=0,f=0;function x(){for(let[R,y]of r)R.quaternion.copy(y.q),R.position.copy(y.p)}function g(R,y=0,_=0,I=0){let F=e[R];F&&(y&&F.rotateX(y),_&&F.rotateY(_),I&&F.rotateZ(I))}function m(){n&&(g("L_Upperarm",0,0,-1.12),g("R_Upperarm",0,0,1.12),g("L_Forearm",0,0,-.12),g("R_Forearm",0,0,.12))}function p(R){let y=Math.sin(R*1.5);g("Spine01",(.015+y*.012)*s),g("Head",0,Math.sin(R*.6)*.05,Math.sin(R*.9)*.02),g("L_Upperarm",0,0,.05+y*.02),g("R_Upperarm",0,0,-.05-y*.02)}function b(R,y,_){let I=Math.sin(R),F=.55+.3*y,k=_?.55:1;if(g("L_Thigh",F*I*k),g("R_Thigh",-F*I*k),g("L_Calf",-Math.max(0,-I)*.85*k),g("R_Calf",-Math.max(0,I)*.85*k),g("Spine01",(-.16-y*.1)*s),g("Head",.1),!_){let G=n?.5:1;g("L_Upperarm",-F*.8*I*G,0,.08),g("R_Upperarm",F*.8*I*G,0,-.08),g("L_Forearm",(n?.5:.25)+Math.max(0,-I)*.25),g("R_Forearm",(n?.5:.25)+Math.max(0,I)*.25)}}function E(){if(n){g("L_Upperarm",.45),g("R_Upperarm",.45),g("L_Forearm",.9),g("R_Forearm",.9),g("Spine01",.05*s);return}g("L_Upperarm",1.05,0,.22),g("R_Upperarm",1.05,0,-.22),g("L_Forearm",.5,0,.18),g("R_Forearm",.5,0,-.18),g("Spine01",.05*s)}function v(R){let y=Math.sin(Math.min(1,R)*Math.PI);g("L_Thigh",.55*y),g("R_Thigh",.4*y),g("L_Calf",-.95*y),g("R_Calf",-.8*y),n?(g("L_Upperarm",-.25*y,0,.3*y),g("R_Upperarm",-.25*y,0,-.3*y),g("L_Forearm",.45*y),g("R_Forearm",.45*y)):(g("L_Upperarm",.5*y,0,1*y+.1),g("R_Upperarm",.5*y,0,-1*y-.1),g("L_Forearm",.25*y),g("R_Forearm",.25*y)),g("Spine01",-.06*y*s)}let P=qr;function A(R,y){let _=Math.sin(y*6.4),I=Math.sin(y*3.2);if(R===1)g("Hip",0,0,_*.3),g("Spine01",0,0,-_*.22),g("Spine02",0,Math.sin(y*3.2)*.25,0),g("Head",0,I*.2,-_*.12),g("L_Upperarm",.25,0,.75+_*.4),g("R_Upperarm",.25,0,-.75+_*.4),g("L_Forearm",.35+_*.3),g("R_Forearm",.35-_*.3);else if(R===2)g("Spine01",.04*s),g("Head",.1,0,0),g("L_Upperarm",.2,0,1.15+_*.08),g("R_Upperarm",.2,0,-1.15-_*.08),g("L_Forearm",.2),g("R_Forearm",.2);else if(R===3){let F=Math.floor(y/.16)%4,k=[1.35,.25,1,.25][F],G=[.25,1.35,.25,1][F];g("L_Upperarm",k,0,.2),g("R_Upperarm",G,0,-.2),g("L_Forearm",.55*(F%2)),g("R_Forearm",.55*((F+1)%2)),g("Head",0,F%2?.45:-.45,0),g("Hip",0,0,F%2?.08:-.08)}else if(R===4)g("Spine01",.1*s),g("Head",-.04),g("L_Thigh",-.3+_*.3),g("R_Thigh",-.3-_*.3),g("L_Calf",-.4-Math.max(0,_)*.35),g("R_Calf",-.4-Math.max(0,-_)*.35),g("L_Upperarm",_*.3,0,.12),g("R_Upperarm",-_*.3,0,-.12);else if(R===5){let F=Math.sin(y*12);g("Spine01",(.16+F*.03)*s),g("Head",.3+F*.05,0,F*.05),n?(g("L_Upperarm",.25),g("R_Upperarm",.25),g("L_Upperarm",0,0,.3),g("R_Upperarm",0,0,-.3),g("L_Upperarm",0,1.3,0),g("R_Upperarm",0,-1.3,0),g("L_Forearm",1.2),g("R_Forearm",1.2),g("L_Forearm",0,.4,0),g("R_Forearm",0,-.4,0)):(g("L_Upperarm",.9,0,.15),g("R_Upperarm",.9,0,-.15),g("L_Forearm",1.15),g("R_Forearm",1.15)),g("Hip",0,0,F*.035)}}function C(R,y){let _=y.t||0,I=y.speed01||0,F=y.dance|0,k=Math.sin(_*1.6)*.005,G=0,K=Math.sin(_*1.1)*.008,X=0;if(F===5){let ee=Math.sin(_*12);k=Math.abs(ee)*.03,K=ee*.05,G=.06+ee*.02,X=0}else F>0?(k=Math.abs(Math.sin(_*6))*.045,K=Math.sin(_*6)*.09,G=-.04,X=F===2?0:Math.sin(_*2.2)*.12):y.airborne?(G=-.14,k=0):y.moving?(d+=R*(6+I*5),k=Math.abs(Math.sin(d))*(.03+.03*I),K=Math.sin(d)*(.045+.05*I),G=-(.09+.1*I),y.carrying&&(k*=.5,K*=.35,G=.03)):y.carrying&&(G=.025,k=Math.sin(_*1.8)*.004,K*=.5);if(f>0){f=Math.max(0,f-R);let ee=Math.sin((1-f/.28)*Math.PI);k-=ee*.055,G+=ee*.2}i.position.set(h.x+Math.sin(_*.9)*.003,h.y+k,h.z),i.rotation.set(u.x+G,u.y+X,u.z+K)}return{styles:P,root:i,rigid:l,pulse(){f=.28},update(R,y){if(l){C(R,y);return}x(),m();let _=y.dance|0;_!==c&&(a=0,c=_),_>0?(a+=R,A(_,a)):y.airborne?v(y.jump01||.5):y.moving?(o+=R*(7.5+(y.speed01||0)*7),b(o,y.speed01||0,y.carrying)):p(y.t),y.carrying&&!y.airborne&&!_&&E();let I=e.Hip;I&&!y.airborne&&!n&&(I.position.y+=Math.sin(y.t*1.8)*.008)}}}var iu=new Map;function sp(i){if(iu.has(i))return iu.get(i);let e=new Promise(t=>{let n=!1,s=a=>{if(n)return;if(n=!0,clearTimeout(r),!a)return t(null);a.updateWorldMatrix(!0,!0);let c=new nn().setFromObject(a);t({scene:a,box:c})},r=setTimeout(()=>{console.info(`[model] ${i} \u8F7D\u5165\u8D85\u65F6`),s(null)},8e3);new ka().load(i,a=>s(a.scene),void 0,()=>{console.info(`[model] \u6CA1\u6709\u627E\u5230 ${i}`),s(null)})});return iu.set(i,e),e}async function rp(i,{height:e=nr.height,rotationY:t=nr.rotationY}={}){if(!i)return null;let n=await sp(i);if(!n)return null;try{let s=nu(n.scene),r=cp(s,n.box,e,t);return r.userData.animator=ip(s),r}catch(s){return console.warn("[player] \u6A21\u578B\u5904\u7406\u5931\u8D25\uFF1A",s),null}}async function op(i){return i?sp(i):null}function ap(i,e){if(!i)return null;let t=nu(i.scene),n=cp(t,i.box,Ua.height),s=new Ge;s.add(n);let r=Ua.tints[e%Ua.tints.length];return s.traverse(o=>{if(!o.isMesh)return;let c=(Array.isArray(o.material)?o.material:[o.material]).map(l=>{if(!l)return l;let h=l.clone();return h.color&&h.color.multiply(new we(r)),h.envMapIntensity=.6,h});o.material=Array.isArray(o.material)?c:c[0],o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1}),s}function cp(i,e,t,n=nr.rotationY){let s=e.getSize(new w),r=e.getCenter(new w),o=t/Math.max(.001,s.y);i.scale.multiplyScalar(o),i.position.set(-r.x*o,-e.min.y*o,-r.z*o);let a=new Ge;return a.rotation.y=n||0,a.add(i),a.traverse(c=>{if(!c.isMesh)return;c.castShadow=!0,c.receiveShadow=!0,c.frustumCulled=!1;let l=Array.isArray(c.material)?c.material:[c.material];for(let h of l)h&&"envMapIntensity"in h&&(h.envMapIntensity=.6)}),a}var hp="zaogaofeng.save.v2",lp="zaogaofeng.save.v1",up=[1,2,3];function za(){return{v:2,auto:null,manual:{1:null,2:null,3:null}}}function as(i){if(!i||typeof i!="object"||!wt[i.region]||!Number.isFinite(i.day)||!Number.isFinite(i.cash))return null;let e=rn[i.difficulty]?i.difficulty:"normal",t=vn[i.durationKey]?i.durationKey:"normal";return{v:2,region:i.region,difficulty:e,durationKey:t,day:Math.max(1,Math.round(i.day)),cash:Math.round(i.cash*10)/10,rep:Number.isFinite(i.rep)?i.rep:50,totalServed:Number.isFinite(i.totalServed)?i.totalServed:0,updatedAt:Number.isFinite(i.updatedAt)?i.updatedAt:Date.now(),snap:i.snap&&typeof i.snap=="object"?i.snap:null}}function rr(){try{let i=localStorage.getItem(hp);if(i){let t=JSON.parse(i);return!t||t.v!==2?za():{v:2,auto:as(t.auto),manual:{1:as(t.manual&&t.manual[1]),2:as(t.manual&&t.manual[2]),3:as(t.manual&&t.manual[3])}}}let e=localStorage.getItem(lp);if(e){let t=JSON.parse(e),n=za();return n.auto=as({...t,difficulty:"normal",updatedAt:t.updatedAt||Date.now()}),Jr(n),localStorage.removeItem(lp),n}return za()}catch{return za()}}function Jr(i){try{return localStorage.setItem(hp,JSON.stringify(i)),!0}catch{return!1}}function cs(){return rr().auto}function dp(){let i=rr();return{auto:i.auto,manual:i.manual}}function fp(i){let e=rr();return e.auto=as({...i,updatedAt:Date.now(),snap:null}),Jr(e)}function pp(i,e){let t=Number(i);if(!up.includes(t))return!1;let n=as({...e,updatedAt:Date.now()});if(!n)return!1;let s=rr();return s.manual[t]=n,Jr(s)}function Ha(){let i=rr();i.auto=null,Jr(i)}function mp(i){let e=Number(i);if(!up.includes(e))return;let t=rr();t.manual[e]=null,Jr(t)}var ls={fresh:0,slightly_long:15,long:40,overtime:80},Nn={fresh:["\u8FD9\u662F\u795E\u5417","\u6211\u8D76\u65F6\u95F4\uFF0C\u5FEB\u70B9\u513F\u54C8\u3002","\u524D\u9762\u8FD8\u6709\u51E0\u4F4D\uFF1F","\u4ECA\u5929\u4EBA\u4E5F\u592A\u591A\u4E86\u3002","\u8C46\u6D46\u5148\u6765\u4E00\u53E3\u4E5F\u884C\u3002","\u6211\u770B\u770B\u5403\u5565\u3002","\u8FD9\u961F\u6392\u5F97\u503C\u3002","\u8001\u677F\u65E9\u554A\u3002"],slightly_long:["\u6211\u7684\u597D\u4E86\u6CA1\uFF1F","\u8001\u677F\uFF0C\u522B\u5FD8\u4E86\u6211\u7684\u3002","\u8FD8\u8981\u591A\u4E45\u5440\uFF1F","\u6211\u5FEB\u8FDF\u5230\u4E86\u3002","\u5148\u7ED9\u6211\u88C5\u4E2A\u5305\u5B50\uFF1F","\u8C46\u6D46\u4E0D\u8981\u7CD6\uFF01","\u6211\u7684\u6CB9\u6761\u522B\u51C9\u4E86\u3002","\u524D\u9762\u597D\u4E86\u5417\uFF1F","\u5FEB\u70B9\u5FEB\u70B9\u3002","\u6211\u5730\u94C1\u8981\u8D76\u4E0D\u4E0A\u4E86\u3002"],long:["\u8001\u677F\uFF0C\u6211\u7684\u5355\u5462\uFF1F","\u518D\u7B49\u5C31\u8FDF\u5230\u4E86\u3002","\u8981\u4E0D\u6211\u5148\u4ED8\u94B1\uFF1F","\u8FD9\u9505\u8FD8\u6CA1\u597D\u5417\uFF1F","\u6211\u90FD\u7B49\u4E24\u8F6E\u4E86\u3002","\u6211\u90FD\u7B49{wait}\u79D2\u4E86\u3002","\u5148\u7ED9\u6211\u4E2A\u80FD\u62FF\u7684\u3002","\u540E\u9762\u90FD\u62FF\u8D70\u4E86\u3002","\u662F\u4E0D\u662F\u6F0F\u5355\u4E86\uFF1F","\u6211\u4E0A\u73ED\u8981\u6253\u5361\u7684\u3002"],overtime:["\u6211\u6211\u6211\u6211\u6211\u6211\u53BB\u3002","\u6211\u771F\u6765\u4E0D\u53CA\u4E86\u3002","\u9000\u4E86\u5427\u3002","\u4E0B\u6B21\u518D\u6765\u3002","\u8001\u677F\uFF0C\u6211\u7684\u8FD8\u6CA1\u505A\uFF1F","\u6211\u7B49\u4E0D\u4E86\u4E86\u3002","\u5148\u7ED9\u6211\u9000\u94B1\u5427\u3002","\u6211\u8D76\u8F66\uFF0C\u5148\u8D70\u4E86\u3002","\u8FD9\u5355\u4E0D\u8981\u4E86\u3002","\u54CE\uFF0C\u7B97\u4E86\u7B97\u4E86\u3002"],office:["\u6253\u5361\u8981\u8FDF\u5230\u4E86\u3002","\u80FD\u6253\u5305\u5FEB\u70B9\u5417\uFF1F","\u6211\u5730\u94C1\u8FD8\u67095\u5206\u949F\u3002","\u5496\u5561\u4E0D\u7528\u4E86\uFF0C\u8C46\u6D46\u5C31\u884C\u3002","\u8001\u677F\uFF0C\u6211\u8D76\u4F1A\u3002"],student:["\u4E0A\u8BFE\u8981\u8FDF\u5230\u4E86\u3002","\u963F\u59E8\uFF0C\u6211\u7684\u5FEB\u70B9\u3002","\u6211\u8BFE\u95F4\u5C3110\u5206\u949F\u3002","\u540C\u5B66\u5E2E\u6211\u5360\u5EA7\u5462\u3002","\u5305\u5B50\u5148\u7ED9\u6211\u5427\u3002"],elder:["\u4E0D\u6025\uFF0C\u6162\u6162\u6765\u3002","\u6211\u7684\u7CA5\u522B\u592A\u70EB\u3002","\u59D1\u5A18\uFF0C\u6211\u7684\u597D\u4E86\u5417\uFF1F","\u6211\u7B49\u4F1A\u513F\u6CA1\u4E8B\u3002","\u6CB9\u6761\u8981\u8106\u70B9\u3002"],parent:["\u5B69\u5B50\u997F\u4E86\u3002","\u5148\u7ED9\u4E2A\u5305\u5B50\u884C\u5417\uFF1F","\u5B9D\u5B9D\u522B\u6025\uFF0C\u9A6C\u4E0A\u597D\u3002","\u8C46\u6D46\u6E29\u4E00\u70B9\u3002","\u6211\u4EEC\u6253\u5305\u5E26\u8D70\u3002"],regular:["\u8001\u89C4\u77E9\uFF0C\u4F60\u61C2\u7684\u3002","\u4ECA\u5929\u8FD8\u662F\u90A3\u51E0\u6837\u3002","\u6211\u4FE1\u4F60\u5BB6\u901F\u5EA6\u3002","\u8001\u677F\uFF0C\u7ED9\u6211\u7559\u4E2A\u8336\u53F6\u86CB\u3002","\u4E0D\u6025\uFF0C\u5148\u5FD9\u522B\u4EBA\u7684\u3002"],rider:["\u53D6\u9910\uFF0C\u51E0\u53F7\u597D\u4E86\uFF1F","\u6211\u8FD9\u5355\u8981\u8D85\u65F6\u4E86\u3002","\u5148\u7ED9\u6211\u88C5\u4E00\u4E0B\u5427\u3002","\u8FD8\u6709\u51E0\u5206\u949F\uFF1F","\u6211\u8F66\u5728\u5916\u9762\u7B49\u7740\u3002"],dish_bun:["\u5305\u5B50\u597D\u4E86\u5417\uFF1F","\u7ED9\u6211\u62FF\u4FE9\u8089\u5305\u3002","\u5305\u5B50\u522B\u62FF\u51C9\u7684\u3002","\u83DC\u5305\u8FD8\u6709\u5417\uFF1F","\u9992\u5934\u5148\u88C5\u3002"],dish_drink:["\u8C46\u6D46\u4E0D\u8981\u7CD6\u3002","\u7CA5\u6E29\u4E00\u70B9\u3002","\u8C46\u6D46\u522B\u6D12\u4E86\u3002","\u518D\u6765\u6839\u5438\u7BA1\u3002","\u7CA5\u597D\u4E86\u6211\u5148\u7AEF\u3002"],dish_fried:["\u6CB9\u6761\u8981\u8106\u7684\u3002","\u714E\u997C\u5C11\u8FA3\u3002","\u6CB9\u6761\u522B\u8F6F\u4E86\u3002","\u714E\u997C\u52A0\u4E2A\u86CB\u3002","\u6211\u7684\u6CB9\u6761\u5462\uFF1F"],dish_side:["\u8336\u53F6\u86CB\u7ED9\u6211\u7559\u4E00\u4E2A\u3002","\u5C0F\u83DC\u591A\u6765\u70B9\u3002","\u86CB\u5165\u5473\u4E86\u5417\uFF1F","\u54B8\u83DC\u5C11\u4E00\u70B9\u3002","\u5148\u7ED9\u6211\u4E2A\u86CB\u3002"],easter:["\u5E97\u4E3B\u600E\u4E48\u662F\u5976\u5A03\uFF1F","\u6211\u6211\u6211\u6211\u6211\u2026\u2026\u6211\u53BB\uFF0C\u53C8\u5728\u5708\u7C73\uFF1F","kskbl\uFF0Czdjd","\u8FD9\u5E97\u957F\u4E5F\u592A\u9EC4\u4E86\u5427\u3002","\u5976\u5A03\u8FD8\u4F1A\u98A0\u52FA\uFF1F","\u5706\u6EDA\u6EDA\u7684\uFF0C\u624B\u591F\u5F97\u7740\u9505\u5417\uFF1F","\u6211\u4ECA\u5929\u8981\u662F\u8FDF\u5230\uFF0C\u5C31\u662F\u88AB\u8FD9\u53EA\u5976\u5A03\u5BB3\u7684\u3002","zdjd\uFF0C\u8FD9\u961F\u6392\u5F97\u6211\u6000\u7591\u4EBA\u751F\u3002","kskbl\uFF0C\u53C8\u6CA1\u8D76\u4E0A\u70ED\u4E4E\u7684\u3002","\u5B83\u7B11\u4EC0\u4E48\u554A\uFF0C\u6211\u7684\u5355\u8FD8\u6CA1\u597D\u3002","\u5708\u7C73\u5F52\u5708\u7C73\uFF0C\u5305\u5B50\u662F\u771F\u9999\u3002","\u5976\u5A03\u8001\u677F\u662F\u4E0D\u662F\u4E0D\u4F1A\u8BF4\u8BDD\uFF1F"],happy:["\u4F60\u5BB6\u5305\u5B50\u771F\u9999\u3002","\u660E\u5929\u8FD8\u6765\u3002","\u8001\u677F\u725B\u798F","\u8FD9\u901F\u5EA6\u53EF\u4EE5\u3002","\u8C46\u6D46\u771F\u4E0D\u9519\u3002","\u6392\u961F\u4E5F\u503C\u4E86\u3002"],meme:{fresh:["\u6765\u4E86\u6765\u4E86\uFF0C\u5DF2\u5C31\u4F4D\u3002","\u6765\u4E86\u8001\u5F1F\u2014\u2014\u54E6\u4E0D\u5BF9\uFF0C\u662F\u8001\u677F\u3002","1.67676767\u3002"],slightly_long:["\u5148\u7ED9\u6211\u4E00\u4EFD\uFF0C\u6211\u4FDD\u8BC1\u4E0D\u8FDF\u5230\u3002","\u6211\u5FEB\u8FDF\u5230\u4E86\uFF0C\u4F46\u6211\u9009\u62E9\u518D\u7B49\u4E00\u5206\u949F\u3002","\u8FD9\u6CE2\u4E0D\u4E8F\u2026\u2026\u5427\uFF1F","\u8001\u677F\u4F60\u52A8\u9759\u80FD\u4E0D\u80FD\u5927\u4E00\u70B9\uFF0C\u8BA9\u6211\u6709\u70B9\u76FC\u5934\u3002","\u6709\u6CA1\u6709\u4E00\u79CD\u53EF\u80FD\uFF0C\u6211\u8FD9\u4EFD\u8FD8\u6CA1\u4E0B\u9505\u3002","\u6211\u5DF2\u7ECF\u628A\u6253\u5361App\u6253\u5F00\u4E86\u3002"],long:["\u7EF7\u4E0D\u4F4F\u4E86\u3002","\u6211\u7684\u9910\u8FD8\u6CA1\u597D\uFF0C\u6211\u5148\u6C89\u9ED8\u4E00\u4F1A\u513F\u3002","\u8FD9\u662F\u78B3\u57FA\u8001\u677F\u80FD\u505A\u5230\u7684\u901F\u5EA6\u5417\u3002","\u6211\u7684\u8010\u5FC3\u6B63\u5728\u65AD\u5D16\u5F0F\u4E0B\u8DCC\u3002"],overtime:["\u4E0D\u505A\u4E86\u4E0D\u505A\u4E86\uFF0C\u9000\u4E86\u5427\u3002","\u8FD9\u6CE2\uFF0C\u8FD9\u6CE2\u6211\u53EA\u80FD\u6E9C\u4E86\u3002","\u4ECA\u5929\u7B97\u662F\u767D\u6765\u4E86\uFF08\u8D1F\u60C5\u7EEA\u4EF7\u503C\uFF09\u3002","\u8001\u677F\uFF0C\u6211\u609F\u4E86\uFF0C\u6211\u4E0D\u5403\u4E86\u3002","\u5DF2\u8FDF\u5230\uFF0C\u8FD9\u5C40\u6211\u9000\u51FA\u3002","\u6211\u8FD9\u4E2A\u73ED\uFF0C\u4ECA\u5929\u5C31\u5F53\u6CA1\u4E0A\u3002","\u518D\u7B49\u4E0B\u53BB\uFF0C\u6211\u5C31\u8981\u5F00\u59CB\u601D\u8003\u4EBA\u751F\u4E86\u3002","\u5148\u8D70\u4E86\uFF0C\u4E0B\u6B21\u4E00\u5B9A\u3002","\u6211\u7684\u5FC3\u5DF2\u7ECF\u51C9\u4E86\uFF0C\u548C\u8FD9\u9505\u7CA5\u4E00\u6837\u3002","\u4E0D\u662F\u6211\u4E0D\u7B49\uFF0C\u662F\u6211\u771F\u7684\u7B49\u4E0D\u4E86\u3002"],happy:["\u96F7\u9706\u53E3\u5473\u7206\u8D5E","\u8FD9\u4E00\u53E3\uFF0C\u542B\u91D1\u91CF\u62C9\u6EE1\u3002","\u8001\u677F\uFF0C\u4F60\u662F\u61C2\u65E9\u9910\u7684\u3002","\u8FD9\u6CE2\u6211\u76F4\u63A5\u7ED9\u6EE1\u5206\u3002","\u597D\u5BB6\u4F19\uFF0C\u8FD9\u4E5F\u592A\u9999\u4E86\u3002","\u660E\u5929\u6211\u8FD8\u6765\uFF0C\u4E3B\u6253\u4E00\u4E2A\u7A33\u5B9A\u3002","\u8FD9\u5BB6\u5E97\uFF0C\u6211\u5148\u5173\u6CE8\u4E86\u3002","\u6765\u4E86\u8001\u5F1F\uFF0C\u554A\u4E0D\u662F\uFF0C\u8001\u677F\u518D\u6765\u4E00\u4EFD\u3002","\u6211\u5BA3\u5E03\uFF0C\u4ECA\u5929\u4ECE\u8FD9\u5BB6\u65E9\u9910\u5E97\u5F00\u59CB\u3002","\u4E0D\u5377\u4E86\uFF0C\u5148\u5E72\u996D\u3002"]},event_rain:["\u4E0B\u96E8\u5929\uFF0C\u8FD8\u80FD\u5403\u5230\u70ED\u7684\uFF0C\u8D62\u9EBB\u4E86\u3002","\u8FD9\u96E8\u4E0B\u5F97\uFF0C\u6211\u7684\u978B\u5DF2\u7ECF\u5728\u8868\u6F14\u6C34\u4E0A\u6F02\u4E86\u3002","\u96E8\u5929\u52A0\u4E00\u5757\u5C0F\u8D39\uFF0C\u6211\u662F\u61C2\u611F\u6069\u7684\u3002","\u5916\u9762\u96E8\u8FD9\u4E48\u5927\uFF0C\u4F60\u5C45\u7136\u8FD8\u5F00\u7740\uFF0C\u8001\u677F\u662F\u4E2A\u72E0\u4EBA\u3002","\u6211\u8FD9\u628A\u4F1E\uFF0C\u6BD4\u6211\u7684\u8010\u5FC3\u8FD8\u6491\u4E0D\u4F4F\u3002"],event_school:["\u5F00\u5B66\u7B2C\u4E00\u5929\uFF0C\u6211\u7CBE\u795E\u72B6\u6001\u826F\u597D\uFF08\u5E76\u6CA1\u6709\uFF09\u3002","\u5B66\u6821\u5F00\u5B66\u4E86\uFF0C\u6211\u7684\u4EBA\u751F\u4E5F\u5F00\u5B66\u4E86\u3002","\u518D\u7B49\u4E0B\u53BB\uFF0C\u6211\u5C31\u8981\u6210\u4E3A\u8FDF\u5230\u7684\u4F20\u5947\u4E86\u3002","\u963F\u59E8\u5FEB\u70B9\uFF0C\u6211\u4E0D\u60F3\u5F53\u5F00\u5B66\u7B2C\u4E00\u5929\u7684\u53CD\u9762\u6559\u6750\u3002","\u8FD9\u6CE2\u4EBA\u6F6E\uFF0C\u5B66\u6821\u662F\u4E0D\u662F\u53D1\u514D\u8D39\u65E9\u9910\u4E86\u3002"],event_metro:["\u5730\u94C1\u68C0\u4FEE\uFF0C\u4ECA\u5929\u53EA\u80FD\u8D70\u8DEF\u4E0A\u73ED\u4E86\u3002","\u5730\u94C1\u505C\u4E86\uFF0C\u6211\u7684\u4EBA\u6CA1\u505C\uFF08\u8D70\u6765\u7684\uFF09\u3002","\u4E0D\u6025\u4E0D\u6025\uFF0C\u53CD\u6B63\u4E5F\u8FDF\u5230\u4E86\u3002","\u4E09\u53F7\u7EBF\u4E00\u68C0\u4FEE\uFF0C\u5168\u57CE\u90FD\u5728\u7B49\u6211\u8FD9\u4EFD\u65E9\u9910\u3002","\u8D70\u6765\u7684\uFF0C\u997F\u6B7B\u4E86\uFF0C\u968F\u4FBF\u7ED9\u6211\u6765\u70B9\u3002"],event_inspect:["\u4ECA\u5929\u5730\u4E0A\u633A\u5E72\u51C0\uFF0C\u662F\u6709\u68C0\u67E5\u5427\uFF1F","\u8001\u677F\u522B\u614C\uFF0C\u6211\u5C31\u662F\u6765\u5403\u70B9\u4E1C\u897F\uFF08\u771F\u4E0D\u662F\u6765\u67E5\u7684\uFF09\u3002","\u8FD9\u5730\u64E6\u5F97\u6709\u70B9\u4E1C\u897F\u3002","\u68C0\u67E5\u7684\u521A\u8D70\uFF0C\u6211\u6765\u8865\u4E00\u987F\u3002","\u4ECA\u5929\u8FD9\u5E97\u9762\uFF0C\u5E72\u51C0\u5F97\u8BA9\u4EBA\u4E0D\u592A\u4E60\u60EF\u3002"]};var su="zaogaofeng.stats.v1",Fi=[{id:"first_order",name:"\u5F00\u95E8\u5927\u5409",desc:"\u5B8C\u6210\u7B2C\u4E00\u7B14\u8BA2\u5355",rarity:"\u94DC",points:5,reward:"",goal:1,stat:"orders"},{id:"newbie",name:"\u65E9\u9910\u65B0\u624B",desc:"\u7D2F\u8BA1\u5B8C\u6210 20 \u5355",rarity:"\u94DC",points:5,reward:"",goal:20,stat:"orders"},{id:"hundred",name:"\u767E\u5355\u5C0F\u5E97",desc:"\u7D2F\u8BA1\u5B8C\u6210 100 \u5355",rarity:"\u94F6",points:15,reward:"",goal:100,stat:"orders"},{id:"thousand",name:"\u5343\u5355\u8001\u5E97",desc:"\u7D2F\u8BA1\u5B8C\u6210 1000 \u5355",rarity:"\u91D1",points:40,reward:"\u79F0\u53F7\u300C\u65E9\u9910\u8001\u5B57\u53F7\u300D",goal:1e3,stat:"orders"},{id:"menu5",name:"\u83DC\u5355\u521D\u63A2",desc:"\u89E3\u9501 5 \u79CD\u65E9\u9910",rarity:"\u94DC",points:5,reward:"",goal:5,stat:"dishes"},{id:"menu15",name:"\u83DC\u5355\u5C0F\u6210",desc:"\u89E3\u9501 15 \u79CD\u65E9\u9910",rarity:"\u94F6",points:15,reward:"\u88C5\u9970\uFF1A\u83DC\u5355\u677F\u52A0\u6302\u300C\u672C\u5E97\u62DB\u724C\u300D",goal:15,stat:"dishes"},{id:"combo10",name:"\u5957\u9910\u5F00\u5356",desc:"\u7D2F\u8BA1\u552E\u51FA 10 \u4EFD\u5957\u9910\uFF08\u4E00\u4EFD\u8BA2\u5355\u4EA4\u9F50 2 \u6837\uFF09",rarity:"\u94DC",points:5,reward:"",goal:10,stat:"combos"},{id:"good10",name:"\u597D\u8BC4\u521D\u6765",desc:"\u7D2F\u8BA1\u6536\u5230 10 \u6761\u597D\u8BC4",rarity:"\u94DC",points:5,reward:"",goal:10,stat:"praises"},{id:"good200",name:"\u597D\u8BC4\u5982\u6F6E",desc:"\u7D2F\u8BA1\u6536\u5230 200 \u6761\u597D\u8BC4",rarity:"\u94F6",points:15,reward:"",goal:200,stat:"praises"},{id:"fast",name:"\u51FA\u9910\u5FEB\u624B",desc:"\u5355\u65E5\u51FA\u9910 30 \u5355\uFF0C\u4E14\u5E73\u5747\u51FA\u9910\u4E0D\u8D85\u8FC7 20 \u79D2",rarity:"\u94F6",points:15,reward:"",goal:1,stat:"fastDays"},{id:"regular3",name:"\u719F\u5BA2\u6765\u4E86",desc:"3 \u4F4D\u719F\u5BA2\u597D\u611F\u6EE1\u7EA7",rarity:"\u94F6",points:15,reward:"\u88C5\u9970\uFF1A\u95E8\u53E3\u6302\u300C\u719F\u5BA2\u5E38\u6765\u300D",goal:3,stat:"regulars"},{id:"brave",name:"\u52C7\u54E5\u521B\u4E1A\u8BF4",desc:"\u4E00\u5929\u4E2D\u5B8C\u6210 0 \u4E2A\u8BA2\u5355",rarity:"\u91D1",points:0,coin:688,reward:"688 \u91D1\u5E01",goal:1,stat:"zeroDays"},{id:"destroyer",name:"\u98DF\u7269\u6BC1\u706D\u8005",desc:"\u4E00\u5929\u4E2D\u7D2F\u8BA1\u629B\u6295 10 \u4E2A\u98DF\u7269",rarity:"\u94DC",points:0,coin:100,reward:"100 \u91D1\u5E01",goal:1,stat:"throwDays"},{id:"soycp",name:"\u8C46\u6D46\u6CB9\u6761 CP",desc:"\u540C\u4E00\u4F4D\u987E\u5BA2\u8FDE\u7EED 3 \u5929\u4E70\u8C46\u6D46 + \u6CB9\u6761",rarity:"\u91D1",points:30,reward:"\u5F69\u86CB\u88C5\u9970\uFF1A\u95E8\u53E3\u5899\u4E0A\u6302\u4E00\u5757\u300C\u8C46\u6D46\u6CB9\u6761\u300D\u6728\u724C",hidden:!0,goal:1,stat:"cpDone"}];function mM(){return{v:1,orders:0,dishes:[],combos:0,praises:0,fastDays:0,zeroDays:0,throwDays:0,pendingCoins:0,cpDone:0,cpStreak:{},regulars:{},unlocked:{},points:0,today:{orders:0,waitSum:0}}}var or=null;function Sn(){if(or)return or;let i=mM();try{let e=localStorage.getItem(su);if(e){let t=JSON.parse(e);t&&t.v===1&&(Object.assign(i,t),i.dishes=Array.isArray(t.dishes)?t.dishes:[],i.cpStreak=t.cpStreak&&typeof t.cpStreak=="object"?t.cpStreak:{},i.regulars=t.regulars&&typeof t.regulars=="object"?t.regulars:{},i.unlocked=t.unlocked&&typeof t.unlocked=="object"?t.unlocked:{},i.today=t.today||{orders:0,waitSum:0})}}catch{}return or=i,i}function hs(i){or=i;try{localStorage.setItem(su,JSON.stringify(i))}catch{}}function ru(){return or=null,Sn()}function ou(i,e=Sn()){if(i.id==="fast")return e.fastDays||0;let t=e[i.stat];return i.stat==="dishes"?t.length:i.stat==="regulars"?Object.values(e.regulars).filter(n=>n>=100).length:i.id==="soycp"?e.cpDone||0:t||0}function ar(i){let e=[];for(let t of Fi){if(i.unlocked[t.id])continue;ou(t,i)>=t.goal&&(i.unlocked[t.id]={at:Date.now()},i.points+=t.points,t.coin&&(i.pendingCoins=(i.pendingCoins||0)+t.coin),e.push(t))}return e}function gp({dishes:i=[],waited:e=0,isCombo:t=!1}={}){let n=Sn();n.orders+=1,n.today.orders+=1,n.today.waitSum+=Math.max(0,e),t&&(n.combos+=1);for(let r of i)n.dishes.includes(r)||n.dishes.push(r);let s=ar(n);return hs(n),s}function xp(){let i=Sn();i.praises+=1;let e=ar(i);return hs(i),e}function yp(i,e){let t=Sn(),n=Math.min(100,(t.regulars[i]||0)+e);t.regulars[i]=n;let s=ar(t);return hs(t),s}function _p(i,e){let t=Sn(),n=e.includes("soy"),s=e.includes("youtiao");if(n&&s){let o=(t.cpStreak[i]||0)+1;t.cpStreak[i]=o,o>=3&&!t.cpDone&&(t.cpDone=1)}else t.cpStreak[i]=0;let r=ar(t);return hs(t),r}function vp(){let i=Sn();i.today.orders>=30&&i.today.waitSum/i.today.orders<=20&&(i.fastDays=(i.fastDays||0)+1),i.today={orders:0,waitSum:0};let e=ar(i);return hs(i),e}function Mp({served:i=0,thrown:e=0}={}){let t=Sn();i===0&&(t.zeroDays=1),e>=10&&(t.throwDays=1);let n=ar(t);return hs(t),n}function bp(){let i=Sn(),e=i.pendingCoins||0;return e&&(i.pendingCoins=0,hs(i)),e}function Sp(){or=null;try{localStorage.removeItem(su)}catch{}}var wp="zaogaofeng.coins.v1",Ep={easy:1,normal:1.3,hard:1.6},Tp={short:.8,normal:1,long:1.3},gM=5,xM=2;function yM(){return{v:1,balance:0,earned:0,spent:0}}function un(){try{let i=localStorage.getItem(wp);if(i){let e=JSON.parse(i);if(e&&e.v===1)return{v:1,balance:Math.max(0,Math.floor(Number(e.balance)||0)),earned:Math.max(0,Math.floor(Number(e.earned)||0)),spent:Math.max(0,Math.floor(Number(e.spent)||0))}}}catch{}return yM()}function Ap(i){try{localStorage.setItem(wp,JSON.stringify(i))}catch{}return i.balance}function jr(i){let e=Math.floor(Number(i)||0);if(e<=0)return un().balance;let t=un();return t.balance+=e,t.earned+=e,Ap(t)}function cr(i){let e=Math.floor(Number(i)||0);if(e<=0)return un().balance;let t=un(),n=Math.min(e,t.balance);return t.balance-=n,t.spent+=n,Ap(t)}function Rp({served:i=0,net:e=0,difficultyKey:t="normal",durationKey:n="normal",survived:s=!0}){let r=Math.max(0,Math.floor(Number(i)||0)),o=Math.floor(Math.max(0,Number(e)||0)/10),a=Ep[t]??Ep.normal,c=Tp[n]??Tp.normal,l=s?gM:xM;return{base:r,revenue:o,ratio:a*c,survival:l,total:Math.round((r+o)*a*c)+l}}var Pp="zaogaofeng.upgrades.v1",Hi=3,Va=3,di=200,Ga=.7,Qr=[0,120,300],eo=[0,200,480],ki=600,au=[{key:"pantry",name:"\u98DF\u6750\u7BB1",desc:"\u4E00\u6B21\u80FD\u4ECE\u51B0\u67DC\u591A\u62FF\u51E0\u4EFD\uFF0C\u7BB1\u5B50\u4E5F\u66F4\u80FD\u88C5"},{key:"warmer",name:"\u4FDD\u6E29\u57AB",desc:"\u51FA\u9505\u540E\u53D8\u8D28\u66F4\u6162\uFF08\u4E0E\u60A0\u95F2\u96BE\u5EA6\u53E0\u52A0\uFF09"},{key:"bin",name:"\u5927\u5783\u573E\u6876",desc:"\u6295\u4E2D\u5224\u5B9A\u66F4\u5BBD\uFF1BLv3 \u6BCF\u6B21\u6295\u4E2D\u8FD8\u989D\u5916\u7ED9\u91D1\u5E01"},{key:"mop",name:"\u62D6\u628A",desc:"\u6253\u626B\u66F4\u5FEB\uFF1BLv3 \u4E00\u6B21\u62D6\u6389\u4E00\u5C0F\u7247"}],Wa=[{key:"drink",name:"\u996E\u54C1\u9505"},{key:"steam",name:"\u84B8\u7B3C"},{key:"fry",name:"\u6CB9\u9505"},{key:"boil",name:"\u6C64\u9505"}],Lp=i=>Math.min(Hi,Math.max(1,Math.floor(Number(i)||1))),Xa={stamina:[0,100,260,520],speed:[0,120,300,560],service:[0,120,300,580],craft:[0,140,320,620]},cu=[{key:"stamina",name:"\u4F53\u529B",desc:"\u8DD1\u5F97\u66F4\u4E45\uFF0C\u5598\u5F97\u66F4\u5C11",levels:["\u4F53\u529B\u4E0A\u9650 100","\u4F53\u529B\u4E0A\u9650 120","\u51B2\u523A\u66F4\u7701\u529B\uFF0814 \u2192 11/\u79D2\uFF09","\u529B\u7AED\u540E\u4ECD\u80FD\u5FEB\u8DD1\u4E00\u622A"]},{key:"speed",name:"\u624B\u901F",desc:"\u8D70\u8DEF\u66F4\u5FEB\uFF0C\u6536\u62FE\u66F4\u5229\u7D22",levels:["\u79FB\u901F 4.4 \u7C73/\u79D2","\u79FB\u901F 4.7 \u7C73/\u79D2","\u4EA4\u4E92\u51B7\u5374 0.16 \u2192 0.10 \u79D2","10% \u6982\u7387\u987A\u624B\u591A\u6536 1 \u5143\u5C0F\u8D39"]},{key:"service",name:"\u670D\u52A1",desc:"\u5BA2\u4EBA\u66F4\u613F\u610F\u7B49\uFF0C\u597D\u8BC4\u66F4\u503C\u94B1",levels:["\u8010\u5FC3 \u6807\u51C6","\u5BA2\u4EBA\u8010\u5FC3 +5 \u79D2","\u597D\u8BC4\u58F0\u671B +1 \u2192 +2","\u5F00\u95E8\u5C31\u6709\u5BA2\u4EBA\u7B49\u7740"]},{key:"craft",name:"\u53A8\u827A",desc:"\u66F4\u4F1A\u770B\u706B\uFF0C\u4E5F\u66F4\u4F1A\u7B97\u8D26",levels:["\u53D8\u8D28\u65F6\u95F4 \u6807\u51C6","\u53D8\u8D28\u65F6\u95F4 +10%","\u7CCA\u9910\u534A\u4EF7\u5356\u7ED9\u6361\u6F0F\u5BA2\u4EBA\uFF08\u6BCF\u5C40 3 \u6B21\uFF09","\u6BCF\u5C40\u524D 3 \u9505\u514D\u98DF\u6750\u514D\u6210\u672C"]}],_M=i=>Math.min(Va,Math.max(0,Math.floor(Number(i)||0)));function Cp(){return{v:1,items:{},kitchen:{},skills:{}}}function zn(){try{let i=JSON.parse(localStorage.getItem(Pp)||"null");return!i||i.v!==1?Cp():{v:1,items:i.items&&typeof i.items=="object"?i.items:{},kitchen:i.kitchen&&typeof i.kitchen=="object"?i.kitchen:{},skills:i.skills&&typeof i.skills=="object"?i.skills:{}}}catch{return Cp()}}function to(i){try{return localStorage.setItem(Pp,JSON.stringify(i)),!0}catch{return!1}}function Bi(i,e,t){let n=i.items&&i.items[e]||{};return Lp(n[t]??1)}function us(i,e,t){let n=i.kitchen&&i.kitchen[e]||{};return Lp(n[t]??1)}function Dp(i,e){let t=0;for(let n of au)for(let s=2;s<=Bi(i,e,n.key);s+=1)t+=Qr[s-1];for(let n of Wa)for(let s=2;s<=us(i,e,n.key);s+=1)t+=eo[s-1];return no(i,e)&&(t+=ki),t}function no(i,e){let t=i.kitchen&&i.kitchen[e]||{};return Number(t.extra)>=1}function Np(i){let e=zn();if(no(e,i))return{ok:!1,reason:"max"};let t=un().balance;return t<ki?{ok:!1,reason:"poor",need:ki-t}:(cr(ki),e.kitchen[i]={...e.kitchen[i]||{},extra:1},to(e)?{ok:!0,paid:ki}:{ok:!1,reason:"write"})}function Up(i,e){let t=zn(),n=Bi(t,i,e);if(n>=Hi)return{ok:!1,reason:"max",level:n};let s=Qr[n],r=un().balance;return r<s?{ok:!1,reason:"poor",need:s-r,level:n}:(cr(s),t.items[i]={...t.items[i]||{},[e]:n+1},to(t)?{ok:!0,level:n+1,paid:s}:{ok:!1,reason:"write",level:n})}function Op(i,e){let t=zn(),n=us(t,i,e);if(n>=Hi)return{ok:!1,reason:"max",level:n};let s=eo[n],r=un().balance;return r<s?{ok:!1,reason:"poor",need:s-r,level:n}:(cr(s),t.kitchen[i]={...t.kitchen[i]||{},[e]:n+1},to(t)?{ok:!0,level:n+1,paid:s}:{ok:!1,reason:"write",level:n})}function zi(i,e){return _M((i.skills||{})[e])}function $a(i){let e=0;for(let t of cu){let n=Xa[t.key];for(let s=1;s<=zi(i,t.key);s+=1)e+=n[s]}return e}function Fp(i){let e=Xa[i];if(!e)return{ok:!1,reason:"unknown"};let t=zn(),n=zi(t,i);if(n>=Va)return{ok:!1,reason:"max",level:n};let s=e[n+1],r=un().balance;return r<s?{ok:!1,reason:"poor",need:s-r,level:n}:(cr(s),t.skills={...t.skills||{},[i]:n+1},to(t)?{ok:!0,level:n+1,paid:s}:{ok:!1,reason:"write",level:n})}function kp(){let i=zn(),e=$a(i);if(e<=0)return{ok:!1,reason:"empty"};let t=un().balance;if(t<di)return{ok:!1,reason:"poor",need:di-t};let n=Math.floor(e*Ga);return cr(di),jr(n),i.skills={},to(i)?{ok:!0,paid:di,refund:n,spent:e}:{ok:!1,reason:"write"}}var vM=[6,6,10,16],MM=[3,3,5,8],bM=[1,1,1.2,1.4],SM=[1,1,1.25,1.25],EM=[0,0,0,.5],TM=[.9,.9,.6,.4],wM=[0,0,0,1.2],AM=[1,1,.85,.75],RM=[0,0,0,1],CM=[100,120,120,120],IM=[14,14,11,11],PM=[0,0,0,.8],Ip=[4.4,4.7,4.7,4.7],LM=[.16,.16,.1,.1],DM=[0,0,0,.1],NM=[0,5,5,5],UM=[1,1,2,2],OM=[0,0,0,1],FM=[1,1.1,1.1,1.1],kM=[0,0,3,3],BM=[0,0,0,3];function qa(i,e=null){let t=e||zn(),n=Bi(t,i,"pantry"),s=Bi(t,i,"warmer"),r=Bi(t,i,"bin"),o=Bi(t,i,"mop"),a={};for(let l of Wa){let h=us(t,i,l.key);a[l.key]={level:h,cookMul:AM[h],servingsAdd:RM[h]}}let c={stamina:zi(t,"stamina"),speed:zi(t,"speed"),service:zi(t,"service"),craft:zi(t,"craft")};return{regionKey:i,items:{pantry:n,warmer:s,bin:r,mop:o},pantryCap:vM[n],pantryTake:MM[n],spoilMul:bM[s]*FM[c.craft],binRangeMul:SM[r],binBonus:EM[r],mopTime:TM[o],mopRadius:wM[o],kitchen:a,extraStove:no(t,i),skills:c,staminaMax:CM[c.stamina],drain:IM[c.stamina],exhaustSprint:PM[c.stamina],moveSpeed:Ip[c.speed],sprintSpeed:7.4*(Ip[c.speed]/4.4),interactCd:LM[c.speed],tipLuck:DM[c.speed],patienceBonus:NM[c.service],repWin:UM[c.service],preOrder:!!OM[c.service],burntSell:kM[c.craft],freePots:BM[c.craft]}}function Bp(){return Object.values(wt).map(i=>({key:i.key,name:i.name}))}var zp="zaogaofeng.events.v1";function lu(){return{v:1,days:{}}}function Hp(i){if(!i||i.v!==1||typeof i.days!="object"||!i.days)return lu();let e={};for(let[t,n]of Object.entries(i.days)){let s=Number(t);Number.isFinite(s)&&Mn[n]&&(e[String(Math.round(s))]=n)}return{v:1,days:e}}function Vp(){try{let i=localStorage.getItem(zp);return i?Hp(JSON.parse(i)):lu()}catch{return lu()}}function zM(i){try{return localStorage.setItem(zp,JSON.stringify(Hp(i))),!0}catch{return!1}}function hu(i){let t=Vp().days[String(Math.round(Number(i)||0))];return t?Mn[t]:null}function Gp(i,e){if(!Mn[e])return!1;let t=Vp();t.days[String(Math.round(Number(i)))]=e;let n=Object.keys(t.days).map(Number).sort((s,r)=>s-r);for(let s of n.slice(0,Math.max(0,n.length-30)))delete t.days[String(s)];return zM(t)}function Wp(i,e=null,t=Math.random){if(!Number.isFinite(i)||i<zf)return null;let n=Object.values(Mn).filter(o=>o.key!==e),s=n.reduce((o,a)=>o+a.weight,0);if(s<=0)return null;let r=t()*s;for(let o of n)if(r-=o.weight,r<=0)return o.key;return n[n.length-1].key}var Xp="zaogaofeng.tutorial.v1",io=[{key:"move",title:"\u5148\u52A8\u8D77\u6765",text:{pc:"\u6309\u4F4F W A S D \u8D70\u4E24\u6B65\uFF0C\u8D70\u5230\u5DE6\u8FB9\u51B0\u67DC\u65C1\u8FB9\u3002",touch:"\u63A8\u5DE6\u4E0B\u89D2\u7684\u6447\u6746\u8D70\u4E24\u6B65\uFF0C\u8D70\u5230\u5DE6\u8FB9\u51B0\u67DC\u65C1\u8FB9\u3002"}},{key:"cook",title:"\u5F00\u4E00\u9505",text:{pc:"\u5BF9\u7740\u51B0\u67DC\u6309 E \u62FF\u98DF\u6750\uFF0C\u518D\u8D70\u5230\u7076\u53F0\u6309 E \u5F00\u9505\u3002",touch:"\u8D70\u5230\u51B0\u67DC\u70B9\u300C\u4E92\u52A8\u300D\u62FF\u98DF\u6750\uFF0C\u518D\u5230\u7076\u53F0\u70B9\u300C\u4E92\u52A8\u300D\u5F00\u9505\u3002"}},{key:"serve",title:"\u628A\u9910\u9012\u51FA\u53BB",text:{pc:"\u505A\u597D\u540E\u8D70\u5230\u51FA\u9910\u7A97\u53E3\uFF0C\u5BF9\u7740\u5BA2\u4EBA\u6309 E \u4EA4\u4ED8\u3002",touch:"\u505A\u597D\u540E\u8D70\u5230\u51FA\u9910\u7A97\u53E3\uFF0C\u70B9\u300C\u4E92\u52A8\u300D\u4EA4\u4ED8\u3002"}},{key:"trash",title:"\u5783\u573E\u8981\u6254\u6876\u91CC",text:{pc:"\u7AEF\u7740\u4E0D\u8981\u7684\u4E1C\u897F\uFF0C\u5BF9\u51C6\u5783\u573E\u6876\u6309 Q \u6254\u8FDB\u53BB\u3002",touch:"\u7AEF\u7740\u4E0D\u8981\u7684\u4E1C\u897F\uFF0C\u70B9\u300C\u629B\u6295\u300D\u6254\u8FDB\u5783\u573E\u6876\u3002"}}],fi=io.length;function uu(){return{v:1,done:!1,step:0}}function du(){try{let i=localStorage.getItem(Xp);if(!i)return uu();let e=JSON.parse(i);if(!e||e.v!==1)return uu();let t=Math.max(0,Math.min(fi,Math.round(Number(e.step)||0)));return{v:1,done:!!e.done||t>=fi,step:t}}catch{return uu()}}function Ya(i){let e=du(),t=Math.max(0,Math.min(fi,Math.round(Number(i.step??e.step)||0))),n={v:1,done:i.done??e.done??t>=fi,step:t};try{localStorage.setItem(Xp,JSON.stringify(n))}catch{}return n}function $p(){return Ya({step:fi,done:!0})}function qp(){return Ya({step:0,done:!1})}var Yp=["office","student","elder","parent","regular","rider"],fu=30,Yt=(i,e,t)=>Math.max(e,Math.min(t,i)),HM=(i,e,t)=>{let n=e-i;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return i+n*t};function VM(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);return t.addColorStop(0,"rgba(255,255,255,0.9)"),t.addColorStop(.5,"rgba(255,255,255,0.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new ns(i)}var pu=class{constructor(e,t=18){this.tex=VM(),this.items=[];for(let n=0;n<t;n++){let s=new Ur({map:this.tex,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),r=new la(s);r.visible=!1,r.scale.set(.4,.4,1),e.add(r),this.items.push({s:r,life:0,max:1,vy:0,size:.4,vx:0,vz:0})}this.cursor=0}emit(e,t,n,s,r=1){for(let o=0;o<r;o++){let a=this.items[this.cursor];this.cursor=(this.cursor+1)%this.items.length,a.s.position.set(e+(Math.random()-.5)*.3,t,n+(Math.random()-.5)*.3),a.s.material.color.set(s),a.s.material.opacity=.5,a.s.visible=!0,a.life=a.max=.9+Math.random()*.5,a.vy=.35+Math.random()*.3,a.vx=(Math.random()-.5)*.16,a.vz=(Math.random()-.5)*.16,a.size=.28+Math.random()*.16,a.s.scale.set(a.size,a.size,1)}}update(e){for(let t of this.items){if(t.life<=0)continue;if(t.life-=e,t.life<=0){t.s.visible=!1,t.s.material.opacity=0;continue}let n=t.life/t.max;t.s.position.x+=t.vx*e,t.s.position.z+=t.vz*e,t.s.position.y+=t.vy*e,t.s.material.opacity=.42*n;let s=t.size*(1.7-n*.7);t.s.scale.set(s,s,1)}}},Ka=class{constructor({scene:e,camera:t,world:n,sound:s,ui:r,regionKey:o="base",difficultyKey:a="normal",durationKey:c="normal",resume:l=null,playerModel:h=null,customerTemplate:u=null,upgrades:d=null}){this.scene=e,this.camera=t,this.world=n,this.sound=s,this.ui=r,this.region=wt[o]||wt.base,this.menu=this.region.menu.map(f=>Mt[f]),this.difficultyKey=rn[a]?a:"normal",this.difficulty=rn[this.difficultyKey],this.durationKey=vn[c]?c:"normal",this.duration=vn[this.durationKey],this.up=qa(this.region.key,d),this.resume=l,this.paused=!1,this.time=0,this.day=l?.day??1,this.cash=l?.cash??_n.startCash,this.rep=l?.rep??50,this.totalServed=l?.totalServed??0,this.stamina=this.up.staminaMax,this.phase="intro",this.prepTime=0,this.rushTime=0,this.served=0,this.revenue=0,this.ingredientCost=0,this.complaints=0,this.waste=0,this.lostOrders=0,this.orders=[],this.customers=[],this.schedule=[],this.spawnIndex=0,this.held=null,this.heldMesh=null,this.ingredients=0,this.pantryCap=this.up.pantryCap,this.pantryTake=this.up.pantryTake,this.extraStove=null,this.extraStoveUsed=!1,this.projectiles=[],this.throwCd=0,this.throwCount=0,this.lastCoins=0,this.lastCoinReward=null,this.stains=[],this.cleanT=0,this.cleanTarget=null,this.faceDir=new w(0,0,0),this.keys={},this.interactCd=0,this.near=null,this.regenCd=0,this.exhausted=!1,this.jumpY=0,this.jumpVel=0,this.jumpT=0,this.flipT=0,this.flipDur=.88,this.dance=0,this.danceKeys=Kr(),this.touch={x:0,z:0,sprint:!1},this.moving=!1,this.speed01=0,this.dayStart={cash:this.cash,rep:this.rep},this.toastAt={},this.hudAt=0,this.hintFlags={},this.steam=new pu(e,20),this.murmurAt=0,this.dayMenu={},this.cpStreak={},this.event=hu(this.day),this.nextEventKey=null,this.rainStainT=0,this.finePaid=0,this.tutStep=-1,this.tutWalk=0,this.customerTemplate=u,this.player=Gf(h),this.animator=this.player.animator||null,this.player.group.position.copy(n.playerStart),this.player.group.position.y=0,e.add(this.player.group),this.buildStations(),this.updateSpeakerLamp(),this.buildRing(),this.buildThrowArc(),this.bindInput()}buildStations(){let e={drink:1.78,steam:1.95,fry:1.32,boil:1.62};this.stations=this.world.stations.map(t=>{let n=t.role?this.region.stationRecipes[t.role]:null,s=n?Mt[n]:null,r=s?this.up.kitchen[t.role]:null,o=s?s.capacity+(r?r.servingsAdd:0):0,a={...t,recipe:s,state:"empty",progress:0,ready:0,burnt:0,readyAge:0,baseCapacity:o,capacity:o,cook:s?s.cook*(r?r.cookMul:1):0,burn:s?s.burn*(this.difficulty.burn??1)*this.up.spoilMul:0,steamAcc:Math.random()};if(t.type==="machine"){let c=this.makeBar(t,e[t.id]||1.8);a.bar=c,a.warn=this.makeWarn(t,(e[t.id]||1.8)+.32)}return a})}makeBar(e,t){let n=new Ge,s=new Q(new Ct(1.12,.15),new mt({color:2168850,transparent:!0,opacity:.7,depthTest:!1}));s.renderOrder=20;let r=new Ct(1.04,.09);r.translate(.52,0,.001);let o=new Q(r,new mt({color:15773770,depthTest:!1}));return o.position.x=-.52,o.scale.x=.001,o.renderOrder=21,n.add(s),n.add(o),n.position.set(e.worldPos.x,t,e.worldPos.z+.28),n.visible=!1,this.scene.add(n),{group:n,fill:o}}makeWarn(e,t){let n=document.createElement("canvas");n.width=256,n.height=128;let s=n.getContext("2d");s.fillStyle="rgba(120,20,14,0.9)",s.beginPath(),s.roundRect(6,6,244,116,18),s.fill(),s.fillStyle="#ffe9c9",s.font='bold 64px "Microsoft YaHei", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText("\u7CCA\u4E86\uFF01",128,68);let r=new ns(n);r.colorSpace=gt;let o=new Q(new Ct(.62,.31),new mt({map:r,transparent:!0,depthTest:!1}));return o.position.set(e.worldPos.x,t,e.worldPos.z+.3),o.renderOrder=22,o.visible=!1,this.scene.add(o),o}buildRing(){let e=new Hr(.42,.56,32);e.rotateX(-Math.PI/2),this.ring=new Q(e,new mt({color:16765562,transparent:!0,opacity:.85,depthWrite:!1})),this.ring.position.y=.02,this.ring.visible=!1,this.scene.add(this.ring)}bindInput(){window.addEventListener("keydown",e=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault(),e.repeat){this.keys[e.code]=!0;return}this.keys[e.code]=!0,e.code==="KeyE"&&this.interact(),e.code==="KeyQ"&&this.throwHeld(),e.code==="KeyV"&&this.cleanStain(),e.code==="Space"&&this.jump(),e.code==="KeyF"&&this.backflip();let t=this.danceKeys.indexOf(e.code);t>=0&&this.toggleDance(t+1)}),window.addEventListener("keyup",e=>{this.keys[e.code]=!1}),window.addEventListener("blur",()=>{this.keys={},this.touch.x=0,this.touch.z=0,this.touch.sprint=!1})}setTouchAxis(e,t){this.touch.x=e,this.touch.z=t}setTouchSprint(e){this.touch.sprint=!!e}nextTouchDance(){this.toggleDance(this.dance%5+1)}startNewRun(){this.day=1,this.cash=_n.startCash,this.rep=50,this.totalServed=0,this.startDay(!0)}continueRun(){this.resume?.snap?this.restoreRun(this.resume.snap):this.startDay(!1)}startDay(e=!1){this.removeExtraStove(!1),this.extraStoveUsed=!1,this.clearEntities(),this.player.group.position.copy(this.world.playerStart),this.player.group.rotation.y=Math.PI,this.stamina=this.up.staminaMax,this.exhausted=!1,this.served=0,this.revenue=0,this.ingredientCost=0,this.complaints=0,this.waste=0,this.lostOrders=0,this.ingredients=0,this.throwCount=0,this.freePotsLeft=this.up.freePots,this.burntSellLeft=this.up.burntSell,this.lastCoins=0,this.lastCoinReward=null,this.clearStains(),this.cleanT=0,this.cleanTarget=null;for(let t of this.projectiles)this.scene.remove(t.mesh);this.projectiles=[],this.rushTime=0,this.spawnIndex=0,this.prepTime=_n.prep,this.schedule=[],this.phase="prep",this.dayStart={cash:this.cash,rep:this.rep,totalServed:this.totalServed};for(let t of this.stations)t.state="empty",t.progress=0,t.ready=0,t.burnt=0,t.readyAge=0,t.capacity=t.baseCapacity,t.bar&&(t.bar.group.visible=!1),t.warn&&(t.warn.visible=!1);this.hintFlags={},this.murmurAt=0,this.event=hu(this.day),this.rainStainT=this.event?.stainEvery||0,this.finePaid=0,this.startTutorial(),this.ui.setScreen(null),this.ui.region(this.region.name,this.day,this.difficulty.name),this.ui.hint((this.event?`\u3010${this.event.name}\u3011${this.event.short}\u3002`:"")+"\u5148\u5230\u5DE6\u8FB9\u51B0\u67DC\u6309 E \u62FF\u98DF\u6750\uFF0C\u518D\u5230\u7076\u53F0\u5F00\u9505\uFF1B\u5907\u6599\u7ED3\u675F\u524D\u5C3D\u91CF\u591A\u505A\u51E0\u9505\u3002"),this.hintTimeout=9,this.sound.init(),this.persist()}startTutorial(){let e=du();if(e.done||this.day!==1){this.tutStep=-1,this.ui.tutorial?.(null);return}this.tutStep=e.step,this.tutWalk=0,this.ui.tutorial?.(this.tutStep)}advanceTut(e){if(this.tutStep!==e)return;let t=e+1;this.tutStep=t,Ya({step:t,done:t>=fi}),this.ui.tutorial?.(t>=fi?null:t),t>=fi&&this.toast("\u65B0\u624B\u5F15\u5BFC\u770B\u5B8C\u4E86\uFF0C\u63A5\u4E0B\u6765\u968F\u4F60\u6298\u817E\u3002","ok")}dropRainStain(){let e=this.world.bounds,t=this.player.group.position,n=Math.max(-4.2,e.minX+.6),s=Math.min(4.2,e.maxX-.6),r=Math.max(-3.4,e.minZ+.6),o=Math.min(2,e.maxZ-.6);for(let a=0;a<8;a+=1){let c=n+Math.random()*Math.max(.2,s-n),l=r+Math.random()*Math.max(.2,o-r);if(!(Math.hypot(c-t.x,l-t.z)<1.2)&&!this.stains.some(h=>Math.hypot(h.x-c,h.z-l)<.8))return this.addStain(c,l),!0}return!1}persist(){fp({region:this.region.key,difficulty:this.difficultyKey,durationKey:this.durationKey,day:this.day,cash:this.cash,rep:this.rep,totalServed:this.totalServed})}snapshot(){return{v:1,phase:this.phase,prepTime:this.prepTime,rushTime:this.rushTime,schedule:this.schedule.slice(),spawnIndex:this.spawnIndex,stamina:this.stamina,ingredients:this.ingredients,dayMenu:{...this.dayMenu},durationKey:this.durationKey,dayStart:{...this.dayStart},stats:{served:this.served,revenue:this.revenue,ingredientCost:this.ingredientCost,complaints:this.complaints,waste:this.waste,lostOrders:this.lostOrders},stains:this.stains.map(e=>({x:+e.x.toFixed(2),z:+e.z.toFixed(2)})),player:{x:this.player.group.position.x,z:this.player.group.position.z,rot:this.player.group.rotation.y},held:this.held?{id:this.held.id,burnt:!!this.held.burnt}:null,extraUsed:this.extraStoveUsed,stations:this.stations.filter(e=>e.type==="machine"&&!e.extra).map(e=>({id:e.id,state:e.state,progress:e.progress,ready:e.ready,burnt:e.burnt,readyAge:e.readyAge,capacity:e.capacity})),orders:this.orders.map(e=>({id:e.id,lines:e.lines.map(t=>({id:t.id,need:t.need,done:t.done})),patience:e.patience,max:e.max,colorIdx:e.customer?e.customer.colorIdx:0}))}}saveToSlot(e){return this.phase!=="prep"&&this.phase!=="rush"?!1:pp(e,{region:this.region.key,difficulty:this.difficultyKey,day:this.day,cash:this.cash,rep:this.rep,totalServed:this.totalServed,snap:this.snapshot()})}canManualSave(){return this.phase==="prep"||this.phase==="rush"}restoreRun(e){this.clearEntities(),this.dayStart=e.dayStart?{cash:Number.isFinite(e.dayStart.cash)?e.dayStart.cash:this.cash,rep:Number.isFinite(e.dayStart.rep)?e.dayStart.rep:this.rep,totalServed:e.dayStart.totalServed||0}:{cash:this.cash,rep:this.rep,totalServed:this.totalServed},this.phase=e.phase==="rush"?"rush":"prep",this.prepTime=Number.isFinite(e.prepTime)?e.prepTime:_n.prep,this.rushTime=Number.isFinite(e.rushTime)?e.rushTime:0,this.schedule=Array.isArray(e.schedule)?e.schedule.slice():[],this.spawnIndex=Number.isFinite(e.spawnIndex)?e.spawnIndex:0,this.stamina=Math.min(this.up.staminaMax,Number.isFinite(e.stamina)?e.stamina:this.up.staminaMax),this.freePotsLeft=this.up.freePots,this.burntSellLeft=this.up.burntSell,this.extraStoveUsed=!!e.extraUsed,this.ingredients=Math.min(this.pantryCap,Number.isFinite(e.ingredients)?e.ingredients:0);let t=e.stats||{};this.served=t.served||0,this.revenue=t.revenue||0,this.ingredientCost=t.ingredientCost||0,this.complaints=t.complaints||0,this.waste=t.waste||0,this.lostOrders=t.lostOrders||0,this.clearStains();for(let o of e.stains||[])Number.isFinite(o.x)&&Number.isFinite(o.z)&&this.addStain(o.x,o.z);let n=e.player||{},s=Number.isFinite(n.x)?n.x:this.world.playerStart.x,r=Number.isFinite(n.z)?n.z:this.world.playerStart.z;this.player.group.position.set(s,0,r),this.player.group.rotation.y=Number.isFinite(n.rot)?n.rot:Math.PI;for(let o of this.stations){o.state="empty",o.progress=0,o.ready=0,o.burnt=0,o.readyAge=0,o.capacity=o.baseCapacity,o.bar&&(o.bar.group.visible=!1),o.warn&&(o.warn.visible=!1);let a=(e.stations||[]).find(c=>c.id===o.id);!a||o.type!=="machine"||(o.state=a.state||"empty",o.progress=a.progress||0,o.ready=a.ready||0,o.burnt=a.burnt||0,o.readyAge=a.readyAge||0,Number.isFinite(a.capacity)&&(o.capacity=a.capacity))}this.up.extraStove&&!this.extraStoveUsed&&this.phase==="rush"&&this.rushTime<=fu&&this.spawnExtraStove();for(let o of e.orders||[]){if(this.orders.length>=$r.maxActive)break;let a=this.orders.length,c={id:o.id||"o"+Math.random().toString(36).slice(2,8),lines:(o.lines||[]).map(u=>({id:u.id,need:Math.max(1,Math.round(u.need||1)),done:Math.min(Math.round(u.done||0),Math.max(1,Math.round(u.need||1)))})),patience:Number.isFinite(o.patience)?o.patience:this.patienceForDay(),max:Number.isFinite(o.max)?o.max:this.patienceForDay(),customer:null};if(!c.lines.length)continue;let l=this.makeCustomer(a,o.colorIdx),h=this.world.customerSlots[a%this.world.customerSlots.length];l.group.position.set(h.x,0,h.z),c.customer=l,l.order=c,this.orders.push(c)}e.held&&this.giveItem({...e.held}),this.dance=0,this.ui.setScreen(null),this.ui.region(this.region.name,this.day,this.difficulty.name),this.ui.hint(`\u7EE7\u7EED\u8425\u4E1A\uFF1A\u7B2C ${this.day} \u5929 \xB7 ${this.phase==="rush"?"\u65E9\u9AD8\u5CF0":"\u5907\u6599"} \xB7 ${this.difficulty.name}\u96BE\u5EA6`),this.hintTimeout=5,this.sound.init(),this.setHandUI(),e.dayMenu&&(this.dayMenu={...e.dayMenu})}clearEntities(){for(let e of this.orders)e.customer&&this.scene.remove(e.customer.group);for(let e of this.customers)this.scene.remove(e.group);this.orders=[],this.customers=[],this.clearHeld(),this.setHandUI()}beginRush(){this.phase==="prep"&&(this.phase="rush",this.rushTime=0,this.schedule=this.buildSchedule(this.customersForDay()),this.spawnIndex=0,this.ui.hint("\u5F00\u95E8\uFF01\u8BA2\u5355\u4ECE\u7A97\u53E3\u9012\u8FDB\u6765\uFF1A\u505A\u597D\u4E00\u6837\u5C31\u5728\u51FA\u9910\u7A97\u53E3\u6309 E \u4EA4\u4ED8\u3002"),this.hintTimeout=8,this.sound.tone(880,.12,"sine",.3),setTimeout(()=>this.sound.tone(1174,.2,"sine",.3),120),this.up.preOrder&&this.spawnOrder(),this.up.extraStove&&!this.extraStoveUsed&&this.spawnExtraStove())}spawnExtraStove(){if(this.extraStove)return;let e=this.region.menu.map(o=>Mt[o]).filter(Boolean);if(!e.length)return;let t=e.reduce((o,a)=>a.price>o.price?a:o,e[0]),n=new w(3.08,0,-2.5),s={id:"extra",type:"machine",role:"extra",name:`\u4E34\u65F6\u7076\uFF08${t.name}\uFF09`,worldPos:n,mesh:this.buildTempStove(t),radius:1.05},r={...s,extra:!0,recipe:t,state:"empty",progress:0,ready:0,burnt:0,readyAge:0,baseCapacity:t.capacity,capacity:t.capacity,cook:t.cook,burn:t.burn*(this.difficulty.burn??1)*this.up.spoilMul,steamAcc:Math.random()};r.bar=this.makeBar(s,1.52),r.warn=this.makeWarn(s,1.84),this.stations.push(r),this.extraStove=r,this.toast(`\u4E34\u65F6\u7076\u652F\u8D77\u6765\u4E86\uFF1A30 \u79D2\u5185\u5F00\u9505\uFF0C\u53EA\u80FD\u505A${t.name}\u3002`,"ok")}buildTempStove(e){let t=new Ge,n=new Q(new Rt(1,.86,.6),new Tt({color:3354668,roughness:.72,metalness:.3}));n.position.y=.43,n.castShadow=!0,n.receiveShadow=!0,t.add(n);let s=new Q(new Rt(1.04,.06,.64),new Tt({color:9407106,roughness:.5,metalness:.45}));s.position.y=.89,t.add(s);let r=new Q(new is(.2,.035,8,20),new Tt({color:1841688,roughness:.9}));r.rotation.x=-Math.PI/2,r.position.set(0,.93,0),t.add(r);let o=new Q(new It(.24,.2,.2,18),new Tt({color:12170154,roughness:.35,metalness:.7}));o.position.set(0,1.03,0),o.castShadow=!0,t.add(o);let a=new Q(new oi(.17,.22,12),new mt({color:6279423,transparent:!0,opacity:.85}));a.position.set(0,.98,0),a.visible=!1,t.add(a);let c=new Li(6736127,0,1.6);return c.position.set(0,1.15,0),t.add(c),t.position.copy(new w(3.08,0,-2.5)),t.userData.extra={pot:o,fire:a,lamp:c,recipe:e},this.scene.add(t),t}removeExtraStove(e=!0){let t=this.extraStove;t&&(this.stations=this.stations.filter(n=>n!==t),t.mesh&&this.scene.remove(t.mesh),t.bar&&this.scene.remove(t.bar.group),t.warn&&this.scene.remove(t.warn),this.near===t&&(this.near=null),this.extraStove=null,e&&(this.extraStoveUsed=!0))}skipPrep(){this.phase==="prep"&&(this.prepTime=0,this.beginRush())}customersForDay(){let e=this.region.day.customers+(this.day-1)*_n.customerStep;return Math.max(4,Math.round(e*this.difficulty.customers*(this.event?.customers??1)))}patienceForDay(){let e=this.region.day.patience-(this.day-1)*_n.patienceStep,t=this.region.patienceMul??1,n=this.event?.patience??1;return Yt(Math.round(e*t*this.difficulty.patience*n),30,220)+this.up.patienceBonus}rentForDay(){let e=this.region.day.rent+(this.day-1)*_n.rentStep;return Math.round(e*this.difficulty.rent*(this.duration?.rent??1)*(this.event?.rent??1))}rushForDay(){return this.duration?.rush??_n.rush}buildSchedule(e){let t=this.rushForDay(),n=Oa.map(c=>c.to-c.from),s=n.reduce((c,l)=>c+l,0),r=[],o=0,a=Math.min(4,t*.03);return Oa.forEach((c,l)=>{let h=l===Oa.length-1?e-o:Math.max(1,Math.round(n[l]/s*e));o+=h;let u=c.from*t,d=Math.max(1,(c.to-c.from)*t);for(let f=0;f<h;f++){let x=u+d*(f+.5)/h+(Math.random()-.5)*a;r.push(Yt(x,1,t*.78))}}),r.sort((c,l)=>c-l)}endDay(){if(this.phase!=="rush")return;this.phase="settle";let e=this.rentForDay(),t=_n.utilities;this.lostOrders=this.orders.length;for(let x of this.orders)this.dismissCustomer(x,!1);this.orders=[],this.clearHeld(),this.lastDirty=this.stains.length;let n=this.revenue-this.ingredientCost-e-t,s=this.event?.finePerStain?this.lastDirty*this.event.finePerStain:0,r=Math.min(s,Math.max(0,this.cash+n)),o=n-r;this.finePaid=r,this.cash+=o,this.totalServed+=this.served;let a=[],c=Sn();a.push(...vp());let l=Object.values(c.regulars||{}).filter(x=>x>=100).length,h=null,u=0;for(let[x,g]of Object.entries(this.dayMenu)){if(!g.includes("soy")||!g.includes("youtiao"))continue;let m=(this.cpStreak[x]||0)+1;m>u&&(u=m,h=x)}h&&(this.cpStreak[h]=u,a.push(..._p(h,this.dayMenu[h])));for(let x of Object.keys(this.dayMenu))a.push(...yp(x,6));a.push(...Mp({served:this.served,thrown:this.throwCount}));let d=bp();this.lastCoins=d,d>0&&this.toast(`\u6210\u5C31\u5956\u52B1 ${d} \u91D1\u5E01\u5DF2\u5B58\u5165\u94B1\u5305`,"ok"),this.dayMenu={};let f=Object.values(Sn().regulars||{}).filter(x=>x>=100).length;if(this.lastDirty=this.stains.length,this.lastDirty>0){let x=this.difficulty.cleanPenalty??1;this.rep=Yt(this.rep-this.lastDirty*zt.dirtyRepPenalty*x,0,100),this.event?.repPerStain&&(this.rep=Yt(this.rep-this.lastDirty*this.event.repPerStain,0,100))}this.clearStains(),this.nextEventKey=Wp(this.day+1,this.event?.key??null),this.nextEventKey&&Gp(this.day+1,this.nextEventKey),this.lastSettle={rent:e,utilities:t,net:o,fine:this.finePaid},this.lastCoinReward=Rp({served:this.served,net:o,difficultyKey:this.difficultyKey,durationKey:this.durationKey,survived:this.cash>=0}),this.cash<0?this.showGameOver():(this.ui.showSettle(this.settleData(o,e,t),a,{regulars:f,cp:u,regularsBefore:l}),this.sound.dayEnd()),this.ui.hint("");for(let x of a)this.ui.achievement?.(x)}settleData(e,t,n){let s=[e>=90+this.day*20,this.complaints<=1&&this.lostOrders===0,this.rep>=65&&this.stamina>=40];return{day:this.day,revenue:this.revenue,cost:this.ingredientCost,rent:t,utilities:n,net:e,served:this.served,complaints:this.complaints,lost:this.lostOrders,waste:this.waste,dirty:this.lastDirty||0,dirtyRep:(this.lastDirty||0)*(zt.dirtyRepPenalty*(this.difficulty.cleanPenalty??1)+(this.event?.repPerStain??0)),fined:this.finePaid||0,event:this.event?this.event.key:null,eventName:this.event?this.event.name:null,nextEvent:this.nextEventKey||null,coins:this.lastCoinReward?this.lastCoinReward.total:0,coinsBreakdown:this.lastCoinReward,achCoins:this.lastCoins||0,rep:this.rep,stamina:Math.round(this.stamina),cash:this.cash,stars:s.map(r=>r?"\u2605":"\u2606").join(" "),verdict:e>=80?"\u4ECA\u5929\u8D5A\u5230\u4E86\uFF0C\u660E\u5929\u623F\u79DF\u6709\u7740\u843D\u3002":e>=0?"\u521A\u591F\u7CCA\u53E3\uFF0C\u660E\u5929\u5F97\u518D\u5FEB\u4E00\u70B9\u3002":"\u5012\u8D34\u94B1\u7684\u4E00\u5929\u3002"}}nextDay(){this.day+=1,this.rep=Yt(this.rep,0,100),this.startDay()}retryDay(){this.cash=this.dayStart.cash,this.rep=this.dayStart.rep,this.totalServed=this.dayStart.totalServed,this.finePaid=0,this.startDay()}showGameOver(){this.phase="over",Ha(),this.ui.showGameOver({day:this.day,cash:this.cash,served:this.totalServed,complaints:this.complaints,rep:this.rep,region:this.region.name,coinReward:this.lastCoinReward})}interact(){if(this.paused||this.phase!=="prep"&&this.phase!=="rush"||this.interactCd>0)return;this.interactCd=this.up.interactCd;let e=this.near;if(e){if(e.type==="machine")return this.useMachine(e);if(e.type==="serve")return this.useServe();if(e.type==="trash")return this.useTrash();if(e.type==="fridge")return this.takeIngredients();if(e.type==="speaker")return this.toggleSpeaker()}}toggleSpeaker(){let e=!this.sound.bgmOn;this.sound.setBgmOn(e),this.sound.click(),this.updateSpeakerLamp(),this.ui.music?.(e),this.toast(e?"\u5C0F\u97F3\u7BB1\uFF1A\u80CC\u666F\u97F3\u4E50\u6253\u5F00":"\u5C0F\u97F3\u7BB1\uFF1A\u80CC\u666F\u97F3\u4E50\u5173\u95ED",e?"ok":"info")}updateSpeakerLamp(){let e=this.stations.find(s=>s.type==="speaker"),t=e&&e.mesh&&e.mesh.userData.lamp;if(!t)return;let n=!!this.sound.bgmOn;t.material.emissiveIntensity=n?2.2:.05,t.material.color.setHex(n?6961682:2759184)}takeIngredients(){if(this.ingredients>=this.pantryCap)return this.toast(`\u98DF\u6750\u7BB1\u5DF2\u7ECF\u6EE1\u6EE1\u5F53\u5F53\uFF08\u4E0A\u9650 ${this.pantryCap} \u4EFD\uFF09\u3002`,"info");this.ingredients=Math.min(this.pantryCap,this.ingredients+this.pantryTake),this.animator?.pulse?.(),this.sound.pickup(),this.toast(`\u4ECE\u51B0\u67DC\u62FF\u4E86 ${this.pantryTake} \u4EFD\u98DF\u6750\uFF08\u5171 ${this.ingredients} / ${this.pantryCap} \u4EFD\uFF09`,"ok"),this.ui.pantry(this.ingredients,this.pantryCap)}useMachine(e){if(e.state==="empty"){if(this.held)return this.toast("\u624B\u4E0A\u8FD8\u6709\u4E1C\u897F\uFF0C\u5148\u9001\u51FA\u53BB\u3002","warn");if(e.extra&&this.rushTime>fu)return this.toast("\u4E34\u65F6\u7076\u7684\u706B\u5DF2\u7ECF\u64A4\u4E86\u3002","info");let t=this.freePotsLeft>0;if(!t&&this.ingredients<=0)return this.ui.hint("\u9505\u662F\u7A7A\u7684\uFF1A\u5148\u53BB\u5DE6\u8FB9\u51B0\u67DC\u6309 E \u53D6\u98DF\u6750\u3002"),this.hintTimeout=4,this.toast("\u6CA1\u6709\u98DF\u6750\uFF0C\u5148\u53BB\u51B0\u67DC\u62FF\u3002","warn");t?this.freePotsLeft-=1:(this.ingredients-=1,this.ui.pantry(this.ingredients,this.pantryCap)),e.state="cooking",e.progress=0,e.capacity=e.baseCapacity,t||(this.cash-=e.recipe.cost*e.capacity,this.ingredientCost+=e.recipe.cost*e.capacity),this.advanceTut(1),this.sound.startCook(),this.toast(`\u5F00\u59CB\u505A ${e.recipe.name} \xD7${e.capacity}\uFF08${e.cook} \u79D2\uFF09${t?"\uFF0C\u8FD9\u9505\u514D\u8D39":""}`,"ok");return}if(e.state==="cooking"){let t=Math.max(0,e.cook-e.progress);return this.toast(`${e.recipe.name}\u8FD8\u8981 ${t.toFixed(1)} \u79D2`,"info")}if(this.held)return this.toast("\u624B\u4E0A\u8FD8\u6709\u4E1C\u897F\u3002","warn");e.ready>0?(e.ready-=1,this.giveItem({id:e.recipe.id,burnt:!1}),this.sound.pickup(),this.toast(`\u62FF\u8D77 ${e.recipe.name}`,"ok")):e.burnt>0&&(e.burnt-=1,this.giveItem({id:e.recipe.id,burnt:!0}),this.sound.pickup(),this.toast(`${e.recipe.burnLabel}\uFF0C\u5F97\u6254\u6389`,"warn")),e.ready<=0&&e.burnt<=0&&(e.state="empty"),e.extra&&e.ready<=0&&e.burnt<=0&&this.removeExtraStove(!0)}useServe(){if(!this.held)return this.toast("\u5148\u628A\u505A\u597D\u7684\u9910\u62FF\u8FC7\u6765\u3002","info");let e=this.held,t=e.burnt&&e.id==="soy",n=null;for(let o of this.orders)if(o.lines.some(a=>a.id===e.id&&a.done<a.need)){n=o;break}if(e.burnt&&!t){if(this.burntSellLeft>0&&n){this.burntSellLeft-=1;let o=n.lines.find(c=>c.id===e.id&&c.done<c.need);o.done+=1;let a=Mt[e.id].price*.5;this.cash+=a,this.revenue+=a,this.served+=1,this.clearHeld(),this.serveFx(n),this.sound.serve(),this.toast(`\u534A\u4EF7\u6536\u4E0B\u4E86 ${Mt[e.id].name}\uFF08${a} \u5143\uFF09\uFF0C\u4ECA\u5929\u8FD8\u80FD\u8FD9\u4E48\u5356 ${this.burntSellLeft} \u6B21`,"info"),n.lines.every(c=>c.done>=c.need)&&this.completeOrder(n);return}return this.toast("\u8FD9\u4EFD\u5DF2\u7ECF\u574F\u4E86\uFF0C\u62FF\u53BB\u5783\u573E\u6876\u3002","warn")}if(!n)return this.toast("\u6CA1\u6709\u5BA2\u4EBA\u70B9\u8FD9\u4E2A\u3002","warn");let s=n.lines.find(o=>o.id===e.id&&o.done<o.need);s.done+=1;let r=Mt[e.id].price-(t?1:0);this.cash+=r,this.revenue+=r,this.served+=1,this.advanceTut(2),this.clearHeld(),this.serveFx(n),this.sound.serve(),this.toast(t?`\u8C46\u6D46\u51C9\u4E86\uFF0C\u6309 ${r} \u5143\u6536`:`\u4EA4\u4ED8 ${Mt[e.id].name} +${r} \u5143`,"ok"),n.lines.every(o=>o.done>=o.need)&&this.completeOrder(n)}useTrash(){if(!this.held)return this.toast("\u5783\u573E\u6876\uFF1A\u624B\u91CC\u6CA1\u4E1C\u897F\u3002","info");let e=this.held.burnt;this.waste+=1,this.clearHeld(),this.sound.trash(),this.toast(e?"\u6254\u6389\u4E86\u7CCA\u6389\u7684\u9910\u3002":"\u628A\u597D\u597D\u7684\u9910\u6254\u4E86\uFF0C\u6D6A\u8D39\u3002",e?"info":"warn")}throwHeld(){if(this.paused||this.phase!=="prep"&&this.phase!=="rush"||this.throwCd>0)return;if(!this.held||!this.heldMesh)return this.toast("\u624B\u4E0A\u6CA1\u4E1C\u897F\u53EF\u6254\u3002","info");this.throwCd=.35;let e=this.heldMesh;this.player.anchor.remove(e),this.player.anchor.getWorldPosition(e.position),e.rotation.set(0,0,0),this.scene.add(e);let t=this.faceDir.clone();t.lengthSq()<.01&&t.set(Math.sin(this.player.group.rotation.y),0,Math.cos(this.player.group.rotation.y)),t.normalize(),this.projectiles.push({mesh:e,item:this.held,vel:new w(t.x*zt.speed,zt.lift,t.z*zt.speed),landed:!1,life:0,age:0,spin:(Math.random()-.5)*10}),this.held=null,this.heldMesh=null,this.throwCount+=1,this.setHandUI(),this.sound.throw()}updateProjectiles(e){if(this.throwCd>0&&(this.throwCd=Math.max(0,this.throwCd-e)),!this.projectiles.length)return;let t=this.stations.find(s=>s.type==="trash"),n=this.player.group.position;for(let s of[...this.projectiles]){if(s.landed){if(s.life-=e,Math.hypot(n.x-s.mesh.position.x,n.z-s.mesh.position.z)<.9){this.scene.remove(s.mesh),this.projectiles=this.projectiles.filter(a=>a!==s),this.giveItem(s.item),this.sound.pickup(),this.toast("\u6361\u56DE\u4E86\u6389\u5728\u5730\u4E0A\u7684\u9910\u3002","info");continue}s.life<=0&&(this.scene.remove(s.mesh),this.projectiles=this.projectiles.filter(a=>a!==s),this.waste+=1);continue}if(s.age+=e,s.vel.y-=18*e,s.mesh.position.addScaledVector(s.vel,e),s.mesh.rotation.x+=s.spin*e,s.mesh.rotation.z+=s.spin*.7*e,t&&Math.hypot(s.mesh.position.x-t.worldPos.x,s.mesh.position.z-t.worldPos.z)<.75*this.up.binRangeMul&&s.mesh.position.y<1.6){this.scene.remove(s.mesh),this.projectiles=this.projectiles.filter(a=>a!==s),this.waste+=1,this.cash+=zt.trashReward+this.up.binBonus,this.sound.trash(),this.steam.emit(t.worldPos.x,1,t.worldPos.z,10477706,3),this.toast(`\u6295\u8FDB\u5783\u573E\u6876\uFF1A+${(zt.trashReward+this.up.binBonus).toFixed(1)} \u5143`,"ok"),this.advanceTut(3);continue}let r=null;for(let a of this.customers){if(a.leaving)continue;let c=a.group.position;if(!(s.mesh.position.y>1.75||s.mesh.position.y<.15)&&!(Math.hypot(s.mesh.position.x-c.x,s.mesh.position.z-c.z)>.55)){r=a;break}}if(r){let a=r.group.position;r.order&&(r.order.patience=Math.max(0,r.order.patience-15)),this.rep=Yt(this.rep-2,0,100),this.cash-=zt.floorPenalty,this.addStain(a.x,a.z),this.scene.remove(s.mesh),this.projectiles=this.projectiles.filter(c=>c!==s),this.sound.error(),this.ui.murmur?.(r.slotIndex,"\u54CE\u54DF\uFF01\u4F60\u6254\u6211\uFF1F"),this.toast(`\u7838\u5230\u5BA2\u4EBA\u4E86\uFF1A-${zt.floorPenalty} \u5143\uFF0C\u58F0\u671B -2\uFF0C\u5BA2\u4EBA\u66F4\u6025\u4E86\u3002`,"bad");continue}let o=(this.world.colliders||[]).find(a=>(a.top>=3||s.age>.14)&&s.mesh.position.x>a.minX-.1&&s.mesh.position.x<a.maxX+.1&&s.mesh.position.z>a.minZ-.1&&s.mesh.position.z<a.maxZ+.1&&s.mesh.position.y<(a.top??4.4)+.06);if(o){let a=Yt(s.mesh.position.x,o.minX,o.maxX),c=Yt(s.mesh.position.z,o.minZ,o.maxZ),l=s.mesh.position.x-a,h=s.mesh.position.z-c,u=Math.hypot(l,h)||1;s.mesh.position.set(a+l/u*.14,.06,c+h/u*.14),s.landed=!0,s.life=5,this.cash-=zt.floorPenalty,this.addStain(s.mesh.position.x,s.mesh.position.z),this.sound.drop(),this.toast(`\u7838\u5728\u5899\u4E0A\u4E86\uFF1A-${zt.floorPenalty} \u5143\uFF0C\u6309 V \u6253\u626B\u3002`,"warn");continue}s.mesh.position.y<=.06&&(s.mesh.position.y=.06,s.mesh.rotation.x=0,s.landed=!0,s.life=5,s.mesh.position.x=Yt(s.mesh.position.x,this.world.bounds.minX,this.world.bounds.maxX),s.mesh.position.z=Yt(s.mesh.position.z,this.world.bounds.minZ,this.world.bounds.maxZ),this.cash-=zt.floorPenalty,this.addStain(s.mesh.position.x,s.mesh.position.z),this.sound.drop(),this.toast(`\u9910\u6389\u5730\u4E0A\u4E86\uFF1A-${zt.floorPenalty} \u5143\uFF0C\u6309 V \u6253\u626B\u3002`,"warn"))}}serveFx(e){if(e.customer){let t=e.customer.group.position;this.steam.emit(t.x,1.6,t.z,16770728,3)}}completeOrder(e){let t=Math.round(e.patience/e.max*$r.tipMax*this.difficulty.tip);this.event?.tipAdd&&(t+=this.event.tipAdd),this.up.tipLuck>0&&Math.random()<this.up.tipLuck&&(t+=1),this.cash+=t,this.revenue+=t,this.rep=Yt(this.rep+this.up.repWin,0,100),this.orders=this.orders.filter(a=>a!==e);let n=e.max-e.patience,s=e.lines.map(a=>a.id),r=e.customer?e.customer.key:null;if(r){let a=this.dayMenu[r]||[];for(let c of s)a.includes(c)||a.push(c);this.dayMenu[r]=a}let o=gp({dishes:s,waited:n,isCombo:e.lines.length>1});n<e.max*.45&&o.push(...xp()),this.dismissCustomer(e,!0),this.toast(`\u8BA2\u5355\u5B8C\u6210\uFF01\u5C0F\u8D39 +${t} \u5143`,"ok"),t>0&&this.sound.coin(),this.restackCustomers(),this.announce(o)}announce(e){if(!(!e||!e.length))for(let t of e)setTimeout(()=>this.ui.achievement?.(t),350)}pickMurmur(e){let t=e.order;if(!t)return"\u8001\u677F\uFF0C\u6765\u5566\uFF1F";let n=Math.min(t.max,Math.max(0,t.max-t.patience)),s=n>=ls.overtime?"overtime":n>=ls.long?"long":n>=ls.slightly_long?"slightly_long":"fresh",r=[...Nn[s]||[]],o={bun:"dish_bun",pan:"dish_bun",bing:"dish_fried",stick:"dish_fried",cup:"dish_drink",bowl:"dish_drink",ball:"dish_side",egg:"dish_side"};for(let f of t.lines||[]){let x=Mt[f.id],g=x?o[x.kind]:null;g&&Nn[g]&&r.push(...Nn[g])}if(Nn[e.type]&&r.push(...Nn[e.type]),Nn.easter){let x=this.day<=2&&this.served<6?3:1;for(let g=0;g<x;g++)r.push(...Nn.easter)}let a=Nn.meme||{},c=[...a[s]||[],...s==="overtime"?a.long||[]:[]];if(c.length){let f=this.event?2:1;for(let x=0;x<f;x++)r.push(...c)}this.event&&Nn["event_"+this.event.key]&&r.push(...Nn["event_"+this.event.key]);let l=e.said||[],h=r.filter(f=>!l.includes(f));h.length||(e.said=[],h=r);let u=h[Math.floor(Math.random()*h.length)]||"\u8001\u677F\uFF0C\u6765\u5566\uFF1F",d=t.lines&&t.lines[0]?Mt[t.lines[0].id]:null;return u.replace(/\{wait\}/g,String(Math.round(n))).replace(/\{dish\}/g,d?d.name:"\u4E1C\u897F")}updateMurmurs(e){if(this.phase!=="rush")return;this.murmurAt=(this.murmurAt||0)-e;let t=[ls.slightly_long,ls.long,ls.overtime];for(let c of this.orders){let l=c.customer;if(!l)continue;let h=Math.max(0,c.max-c.patience);for(l.murmurMarks=l.murmurMarks||[];l.murmurMarks.length<3&&h>=t[l.murmurMarks.length];)l.murmurMarks.push({waited:h,pending:!0,done:!1});if(!l.murmurPending){let u=l.murmurMarks.find(d=>d.pending&&!d.done);u&&h-u.waited>=6&&(l.murmurPending=u)}}if(this.murmurAt>0)return;let n=this.orders.filter(c=>c.customer&&c.customer.murmurPending);if(!n.length)return;let r=n[Math.floor(Math.random()*n.length)].customer,o=r.murmurPending;r.murmurPending=null,o.done=!0;let a=this.pickMurmur(r);a&&(r.said=r.said||[],r.said.push(a),this.ui.murmur?.(r.slotIndex,a),this.murmurAt=2.4+Math.random()*2.6)}failOrder(e){this.rep=Yt(this.rep+$r.repTimeout,0,100),this.complaints+=1,this.orders=this.orders.filter(t=>t!==e),this.dismissCustomer(e,!1),this.toast("\u5BA2\u4EBA\u7B49\u592A\u4E45\uFF0C\u8D70\u4E86\u3002\u58F0\u671B -3","bad"),this.sound.error(),this.restackCustomers()}dismissCustomer(e,t){let n=e.customer;n&&(n.leaving=!0,n.exit=new w(n.group.position.x+(Math.random()-.5)*1.6,0,9.6),n.happy=t,n.leaveTimer=0,e.customer=null,t&&this.steam.emit(n.group.position.x,1.7,n.group.position.z,10477706,2))}restackCustomers(){this.customers.forEach(e=>{if(e.leaving)return;let t=this.orders.findIndex(n=>n.customer===e);e.slotIndex=t>=0?t:0})}giveItem(e){this.animator?.pulse?.(),this.held=e,this.heldMesh=Wf(e,e.burnt),this.player.anchor.add(this.heldMesh),this.setHandUI()}clearHeld(){this.heldMesh&&(this.player.anchor.remove(this.heldMesh),this.heldMesh=null),this.held=null,this.setHandUI()}setHandUI(){this.ui&&this.ui.hand(this.held?`${Mt[this.held.id].name}${this.held.burnt?this.held.id==="soy"?"\uFF08\u51C9\u4E86\uFF09":"\uFF08\u574F\u4E86\uFF09":""}`:"\u7A7A\u624B")}spawnOrder(){let e=this.customersForDay();if(this.orders.length>=$r.maxActive)return!1;let t=this.patienceForDay(),n=this.region.menu,s=Math.random()<.62?1:2,r=[];for(;r.length<s;){let u=n[Math.floor(Math.random()*n.length)];r.includes(u)||r.push(u)}let o=[],a=0;for(let u of r){let d=r.length===1?1+Math.floor(Math.random()*2):1;o.push({id:u,need:d,done:0}),a+=d}a>3&&(o[0].need=Math.max(1,3-(a-o[0].need)));let c={id:"o"+Math.random().toString(36).slice(2,8),lines:o,patience:t,max:t,customer:null},l=this.orders.length,h=this.makeCustomer(l);return c.customer=h,h.order=c,this.orders.push(c),this.startSpawnSpark(c),this.sound.tone(523,.07,"sine",.18),!0}startSpawnSpark(){}makeCustomer(e,t=null){let n=t==null?Math.floor(Math.random()*ir.length):t%ir.length,s=ap(this.customerTemplate,n)||Xf(n);s.position.copy(this.world.customerSpawn),s.position.x+=(Math.random()-.5)*1.2,s.rotation.y=Math.PI,this.scene.add(s);let r={group:s,colorIdx:n,slotIndex:e,leaving:!1,exit:null,leaveTimer:0,bob:Math.random()*Math.PI*2,order:null,type:Yp[Math.floor(Math.random()*Yp.length)],key:"c"+Math.random().toString(36).slice(2,7),said:[],lastMurmur:0,murmurPending:null,murmurMarks:[]};return this.customers.push(r),r}update(e,t){this.time+=e,this.interactCd=Math.max(0,this.interactCd-e),this.updateStations(e),this.updateProjectiles(e),this.updateThrowArc(),this.updateCleaning(e),this.updateOrders(e),this.updateMurmurs(e),this.updateCustomers(e),this.steam.update(e),this.updateBars(t),this.updatePlayer(e),this.updateNear(),this.updatePhase(e),this.updateEvent(e),this.updateHint(e),this.time-this.hudAt>.08&&(this.hudAt=this.time,this.updateHUD())}updatePhase(e){if(this.phase==="prep")this.prepTime-=e,this.prepTime<=0&&this.beginRush();else if(this.phase==="rush"){for(this.rushTime+=e;this.spawnIndex<this.schedule.length&&this.rushTime>=this.schedule[this.spawnIndex]&&this.spawnOrder();)this.spawnIndex+=1;this.rushTime>=this.rushForDay()&&this.endDay()}}updateStations(e){if(!(this.phase!=="prep"&&this.phase!=="rush")){this.extraStove&&this.phase==="rush"&&this.rushTime>fu&&this.extraStove.state==="empty"&&(this.removeExtraStove(!0),this.toast("\u5934\u4E00\u6CE2\u8FC7\u53BB\u4E86\uFF0C\u4E34\u65F6\u7076\u6536\u644A\u3002","info"));for(let t of this.stations)if(t.type==="machine"){if(t.extra&&t.mesh&&t.mesh.userData.extra){let n=t.mesh.userData.extra.fire,s=t.mesh.userData.extra.lamp,r=t.state==="cooking";n.visible=r,r&&(n.scale.y=.85+Math.sin(this.time*18)*.15),s.intensity=r?.9:0}t.state==="cooking"?(t.progress+=e,t.steamAcc+=e,t.steamAcc>.45&&(t.steamAcc=0,this.steam.emit(t.worldPos.x,t.worldPos.y+1.3,t.worldPos.z+.1,16773592,1)),t.progress>=t.cook&&(t.state="ready",t.ready=t.capacity,t.readyAge=0,this.sound.ready(),this.toast(`${t.recipe.name}\u597D\u4E86\uFF01`,"ok"))):t.state==="ready"&&(t.readyAge+=e,t.ready>0?(t.steamAcc+=e,t.steamAcc>1.1&&(t.steamAcc=0,this.steam.emit(t.worldPos.x,t.worldPos.y+1.4,t.worldPos.z+.1,15918802,1)),t.readyAge>=t.burn&&(t.burnt+=t.ready,t.ready=0,this.sound.burn(),this.toast(`${t.recipe.name}${t.recipe.burnLabel}\uFF01`,"bad"))):t.burnt>0&&(t.steamAcc+=e,t.steamAcc>.35&&(t.steamAcc=0,this.steam.emit(t.worldPos.x,t.worldPos.y+1.35,t.worldPos.z+.1,5525320,1))),t.ready<=0&&t.burnt<=0&&(t.state="empty"))}}}updateBars(e){for(let t of this.stations){if(!t.bar)continue;let n=t.state!=="empty";if(t.bar.group.visible=n,t.warn&&(t.warn.visible=t.burnt>0),!n)continue;t.bar.group.quaternion.copy(e.quaternion),t.warn&&t.warn.quaternion.copy(e.quaternion);let s=0,r=15773770;t.state==="cooking"?(s=t.progress/t.cook,r=15773770):t.state==="ready"&&(s=1,r=(t.ready>0?t.readyAge/t.burn:1)>.7?14711354:6472826,t.ready<=0&&(r=14240314)),t.bar.fill.scale.x=Math.max(.02,s),t.bar.fill.material.color.setHex(r)}if(this.ring.visible&&this.near){let t=.6+Math.sin(this.time*6)*.2;this.ring.material.opacity=t}}updateOrders(e){if(this.phase==="rush")for(let t of[...this.orders])t.patience-=e,t.patience<=0&&this.failOrder(t)}updateCustomers(e){for(let t of[...this.customers]){let n=t.leaving?t.exit:this.world.customerSlots[t.slotIndex%this.world.customerSlots.length];if(n&&(t.group.position.x+=(n.x-t.group.position.x)*Math.min(1,e*4.5),t.group.position.z+=(n.z-t.group.position.z)*Math.min(1,e*4.5),t.leaving&&t.group.position.z>8.8)){this.scene.remove(t.group),this.customers=this.customers.filter(s=>s!==t);continue}t.group.rotation.y=Math.PI,t.group.position.y=Math.sin(this.time*2.4+t.bob)*.02,t.leaving&&(t.leaveTimer+=e)}}backflip(){this.paused||this.phase!=="prep"&&this.phase!=="rush"||this.flipT>0||this.jumpY>.01||(this.flipT=1e-4,this.dance=0,this.jumpY=0,this.jumpVel=0,this.sound.flip())}jump(){this.paused||this.jumpY>.01||this.phase!=="prep"&&this.phase!=="rush"||(this.jumpVel=5.2,this.jumpY=.001,this.jumpT=0,this.dance=0,this.sound.jump())}toggleDance(e){if(this.paused||this.phase!=="prep"&&this.phase!=="rush")return;if(this.dance===e){this.dance=0,this.ui.toast("\u6B47\u4E00\u4F1A\u513F","info");return}this.dance=e,this.player.group.rotation.y=0,this.sound.dance();let t=this.animator?.styles?.[e-1]||["\u6447\u6446","\u8F6C\u5708","\u673A\u68B0\u821E","\u592A\u7A7A\u6B65","\u6367\u8179\u5927\u7B11"][e-1],n=Yr(this.danceKeys[e-1]);this.ui.toast(`\u8DF3\u821E \xB7 ${t}\uFF08\u518D\u6309 ${n} \u505C\u4E0B\uFF09`,"ok")}updatePlayer(e){let t=this.player.group,n=this.phase==="prep"||this.phase==="rush",s=!1,r=!1,o=0,a=0;if(this.flipT>0){this.flipT+=e;let c=Math.min(1,this.flipT/this.flipDur),l=c<.5?2*c*c:1-Math.pow(-2*c+2,2)/2;this.player.pivot.rotation.x=-Math.PI*2*l,a=Math.sin(Math.PI*c)*.95,c>=1&&(this.flipT=0,this.player.pivot.rotation.x=0,a=0,this.sound.land())}else this.player.pivot.rotation.x!==0&&(this.player.pivot.rotation.x=0);if(this.cleanT>0&&this.flipT===0&&(this.player.pivot.rotation.x=.32*Math.min(1,(.9-this.cleanT)*4)),(this.jumpY>.001||this.jumpVel!==0)&&(this.jumpVel-=24*e,this.jumpY+=this.jumpVel*e,this.jumpT+=e,this.jumpY<=0&&(this.jumpY=0,this.jumpVel=0,this.sound.land())),n){let c=this.keys,l=(c.KeyD||c.ArrowRight?1:0)-(c.KeyA||c.ArrowLeft?1:0),h=(c.KeyS||c.ArrowDown?1:0)-(c.KeyW||c.ArrowUp?1:0),u=!1;if(!l&&!h&&(this.touch.x||this.touch.z)&&(l=this.touch.x,h=this.touch.z,u=!0),l||h){this.dance&&(this.dance=0),r=!0;let d=Math.hypot(l,h)||1,f=l/d,x=h/d,g=u?Math.min(1,d):1;this.faceDir.set(f,0,x),s=(c.ShiftLeft||c.ShiftRight||this.touch.sprint)&&!this.exhausted&&this.stamina>.5,s&&(this.stamina=Math.max(0,this.stamina-this.up.drain*e),this.regenCd=Eh.regenDelay,this.stamina<=0&&(this.exhausted=!0,this.toast("\u4F53\u529B\u89C1\u5E95\uFF0C\u8DD1\u4E0D\u52A8\u4E86","warn")));let p=s||this.exhausted&&this.up.exhaustSprint>0?this.up.sprintSpeed*(s?1:this.up.exhaustSprint):this.up.moveSpeed;o=p/this.up.sprintSpeed;let b=p*e*g;t.position.x+=f*b,t.position.z+=x*b,this.tutStep===0&&(this.tutWalk+=b,this.tutWalk>=3&&this.advanceTut(0));let E=this.world.bounds;t.position.x=Yt(t.position.x,E.minX,E.maxX),t.position.z=Yt(t.position.z,E.minZ,E.maxZ),this.resolveCollisions(t.position,.3);let v=Math.atan2(f,x);t.rotation.y=HM(t.rotation.y,v,Math.min(1,e*14)),this.player.body&&(this.player.body.rotation.z=Math.sin(this.time*11)*.03)}else this.dance===2&&(t.rotation.y+=e*5.2);s||(this.regenCd-=e,this.regenCd<=0&&this.stamina<this.up.staminaMax&&(this.stamina=Math.min(this.up.staminaMax,this.stamina+Eh.regen*e))),this.stamina>18&&(this.exhausted=!1)}r?t.position.y=this.jumpY+a+Math.abs(Math.sin(this.time*11))*.035:t.position.y+=(this.jumpY+a-t.position.y)*Math.min(1,e*14),this.moving=r,this.speed01=o,this.animator&&this.animator.update(e,{t:this.time,moving:r,speed01:o,carrying:!!this.held,airborne:this.jumpY>.01||a>.02,jump01:a>.02?1:Math.min(1,this.jumpT/.45),dance:this.dance}),this.heldMesh&&(this.heldMesh.rotation.y=Math.sin(this.time*3)*.12)}updateNear(){let e=this.player.group.position,t=null,n=1/0;for(let s of this.stations){let r=Math.hypot(e.x-s.worldPos.x,e.z-s.worldPos.z);r<s.radius+.55&&r<n&&(t=s,n=r)}if(this.near=t,t){this.ring.visible=!0,this.ring.position.set(t.worldPos.x,.02,t.worldPos.z);let s=t.type==="serve"?1.5:1;this.ring.scale.set(s,1,s)}else this.ring.visible=!1}updateEvent(e){this.event?.stainEvery&&(this.phase!=="rush"||this.paused||(this.rainStainT-=e,!(this.rainStainT>0)&&(this.rainStainT=this.event.stainEvery,this.dropRainStain()&&this.toast("\u96E8\u5929\u5E26\u8FDB\u6765\u4E00\u4E32\u6CE5\u811A\u5370\u3002","warn"))))}updateHint(e){this.hintTimeout>0&&(this.hintTimeout-=e,this.hintTimeout<=0&&this.ui.hint(""))}updateHUD(){let e=this.ui;if(e.stats({cash:Math.round(this.cash),rep:Math.round(this.rep),stamina:this.stamina/this.up.staminaMax,staminaRaw:Math.round(this.stamina)}),this.phase==="prep")e.phase(`\u5907\u6599\u4E2D \xB7 ${Math.ceil(Math.max(0,this.prepTime))} \u79D2`,"6:45");else if(this.phase==="rush"){let t=this.rushTime/this.rushForDay(),n=420+t*120,s=Math.floor(n/60),r=Math.floor(n%60);e.phase(`${this.waveLabel()} \xB7 7:00\u20149:00`,`${s}:${String(r).padStart(2,"0")}`),t>.92&&!this.hintFlags.closing&&(this.hintFlags.closing=!0,e.hint("\u5FEB\u6253\u70CA\u4E86\uFF0C\u628A\u624B\u4E0A\u7684\u5355\u505A\u5B8C\u3002"),this.hintTimeout=6)}else this.phase==="settle"&&e.phase("\u6253\u70CA\u7ED3\u7B97","9:00");e.orders(this.orders),e.pantry(this.ingredients,this.pantryCap),e.dirty?.(this.stains.length),e.cookers(this.stations.filter(t=>t.type==="machine").map(t=>{let n="\u7A7A\u9505",s=0,r="idle";return t.state==="cooking"?(n=`\u8FD8\u5269 ${t.cook-t.progress<0?0:(t.cook-t.progress).toFixed(1)} \u79D2`,s=Math.min(1,t.progress/t.cook),r="cook"):t.state==="ready"&&(t.ready>0?(n=`\u53EF\u51FA\u9910 \xD7${t.ready}`,s=1-Math.min(1,t.readyAge/t.burn),r="ready"):(n=`${t.recipe.burnLabel} \xD7${t.burnt}`,s=1,r="burnt")),{station:t.name,dish:t.recipe.name,status:n,frac:s,tone:r}})),this.updatePrompt()}waveLabel(){let e=this.rushForDay();return this.rushTime>e*.25&&this.rushTime<e*.72?"\u65E9\u9AD8\u5CF0":this.rushTime<=e*.25?"\u7B2C\u4E00\u6CE2":"\u6536\u5C3E"}updatePrompt(){let e=this.near,t="",n=this.player.group.position,s=null,r=1.25;for(let o of this.stains){let a=Math.hypot(n.x-o.x,n.z-o.z);a<r&&(s=o,r=a)}if(e)if(e.type==="machine")if(e.state==="empty")t=`E \xB7 \u505A\u4E00\u9505${e.recipe.name}\uFF08\u9700 1 \u4EFD\u98DF\u6750\uFF0C\u51FA ${e.capacity} \u4EFD\uFF0C${e.cook} \u79D2\uFF09`;else if(e.state==="cooking"){let o=Math.max(0,e.cook-e.progress);t=`${e.recipe.name}\u5236\u4F5C\u4E2D ${Math.round(e.progress/e.cook*100)}% \xB7 \u8FD8\u5269 ${o.toFixed(1)} \u79D2`}else e.state==="ready"&&(t=e.ready>0?`E \xB7 \u53D6${e.recipe.name}\uFF08\u5269 ${e.ready}\uFF09`:`E \xB7 \u53D6\u51FA${e.recipe.burnLabel}\u7684${e.recipe.name}`);else e.type==="serve"?t=this.held?`E \xB7 \u4EA4\u4ED8 ${Mt[this.held.id].name}`:"\u51FA\u9910\u7A97\u53E3\uFF1A\u628A\u624B\u4E0A\u7684\u9910\u9001\u8FC7\u6765":e.type==="trash"?t=this.held?`E \xB7 \u4E22\u6389 ${Mt[this.held.id].name}\uFF08\u79FB\u52A8\u4E2D\u6309 Q \u6295\u63B7\uFF09`:"\u5783\u573E\u6876":e.type==="fridge"?t=`E \xB7 \u4ECE\u51B0\u67DC\u62FF 3 \u4EFD\u98DF\u6750\uFF08\u73B0\u6709 ${this.ingredients}\uFF09`:e.type==="speaker"&&(t=`E \xB7 ${this.sound.bgmOn?"\u5173\u6389":"\u6253\u5F00"}\u80CC\u666F\u97F3\u4E50\uFF08\u5C0F\u97F3\u7BB1\uFF09`);s&&!this.held&&(t=`V \xB7 \u6253\u626B\u5730\u9762\uFF08\u8FD8\u5269 ${this.stains.length} \u5904\uFF09`),this.ui.prompt(t)}throwDir(){let e=this.faceDir.clone();return e.lengthSq()<.01&&e.set(Math.sin(this.player.group.rotation.y),0,Math.cos(this.player.group.rotation.y)),e.normalize()}buildThrowArc(){let e=new vt;e.setAttribute("position",new Et(new Float32Array(144),3));let t=new Sa({color:16765562,dashSize:.11,gapSize:.08,transparent:!0,opacity:.9,depthWrite:!1});this.arcLine=new Ri(e,t),this.arcLine.frustumCulled=!1,this.arcLine.visible=!1,this.scene.add(this.arcLine);let n=new mt({color:16765562,transparent:!0,opacity:.85,side:jt,depthWrite:!1});this.arcRing=new Q(new Hr(.13,.22,20),n),this.arcRing.rotation.x=-Math.PI/2,this.arcRing.visible=!1,this.scene.add(this.arcRing)}updateThrowArc(){if(!(this.held&&this.heldMesh&&!this.paused&&(this.phase==="prep"||this.phase==="rush"))){this.arcLine&&(this.arcLine.visible=!1),this.arcRing&&(this.arcRing.visible=!1);return}let t=new w;this.player.anchor.getWorldPosition(t);let n=this.throwDir(),s=t.clone(),r=new w(n.x*zt.speed,zt.lift,n.z*zt.speed),o=this.stations.find(f=>f.type==="trash"),a=[],c=!1;for(let f=0;f<48;f++){if(a.push(s.clone()),r.y-=zt.gravity*.035,s.addScaledVector(r,.035),o&&Math.hypot(s.x-o.worldPos.x,s.z-o.worldPos.z)<.75*this.up.binRangeMul&&s.y<1.6){c=!0;break}if(s.y<=.06)break}if(!a.length)return;let l=this.arcLine.geometry.attributes.position,h=Math.min(48,a.length);for(let f=0;f<48;f++){let x=a[Math.min(f,h-1)];l.setXYZ(f,x.x,Math.max(.04,x.y),x.z)}l.needsUpdate=!0,this.arcLine.geometry.setDrawRange(0,h),this.arcLine.computeLineDistances();let u=c?9429130:16765562;this.arcLine.material.color.setHex(u),this.arcLine.visible=!0;let d=a[a.length-1];this.arcRing.position.set(d.x,.03,d.z),this.arcRing.material.color.setHex(u),this.arcRing.visible=!0}addStain(e,t){let n=new Tt({color:3811868,roughness:.95,transparent:!0,opacity:.88,depthWrite:!1}),s=new Q(new ri(.3,18),n);s.rotation.x=-Math.PI/2,s.position.set(e,.012,t),s.receiveShadow=!0,this.scene.add(s),this.stains.push({x:e,z:t,mesh:s})}clearStains(){for(let e of this.stains)this.scene.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose();this.stains=[],this.cleanT=0,this.cleanTarget=null,this.arcRing&&(this.arcRing.visible=!1)}cleanStain(){if(this.paused||this.phase!=="prep"&&this.phase!=="rush"||this.cleanT>0)return;if(!this.stains.length)return this.toast("\u5730\u4E0A\u5F88\u5E72\u51C0\u3002","info");if(this.held)return this.toast("\u5148\u628A\u624B\u4E0A\u7684\u9910\u9001\u51FA\u53BB\u3002","warn");let e=this.player.group.position,t=null,n=1.25;for(let s of this.stains){let r=Math.hypot(e.x-s.x,e.z-s.z);r<n&&(t=s,n=r)}if(!t)return this.toast("\u8D70\u8FD1\u4E00\u70B9\u518D\u6253\u626B\u3002","info");this.cleanT=this.up.mopTime,this.cleanTarget=t,this.sound.clean?.(),this.toast("\u6253\u626B\u4E2D\u2026\u2026","info")}updateCleaning(e){if(this.cleanT<=0)return;if(this.cleanTarget){let a=this.player.group.position;if(Math.hypot(a.x-this.cleanTarget.x,a.z-this.cleanTarget.z)>1.8){this.cleanT=0,this.cleanTarget=null,this.toast("\u8D70\u8FDC\u4E86\uFF0C\u6253\u626B\u4E2D\u65AD\u3002","info");return}}if(this.cleanT-=e,this.cleanT>0)return;this.cleanT=0;let t=this.cleanTarget;if(this.cleanTarget=null,!t)return;let n=this.up.mopRadius,s=this.stains.filter(a=>a===t||n>0&&Math.hypot(a.x-t.x,a.z-t.z)<=n);for(let a of s)this.scene.remove(a.mesh),a.mesh.geometry.dispose(),a.mesh.material.dispose();let r=new Set(s),o=this.stains.filter(a=>!r.has(a));this.stains=o,this.sound.clean?.(),this.toast(o.length?`\u6253\u626B\u5E72\u51C0\u4E00\u5904\uFF0C\u8FD8\u5269 ${o.length} \u5904\u3002`:"\u5730\u9762\u5E72\u51C0\u4E86\u3002","ok")}resolveCollisions(e,t=.3){for(let n of this.world.colliders||[]){let s=Yt(e.x,n.minX,n.maxX),r=Yt(e.z,n.minZ,n.maxZ),o=e.x-s,a=e.z-r,c=o*o+a*a;if(!(c>=t*t))if(c>1e-6){let l=Math.sqrt(c);e.x=s+o/l*t,e.z=r+a/l*t}else{let l=e.x-n.minX,h=n.maxX-e.x,u=e.z-n.minZ,d=n.maxZ-e.z,f=Math.min(l,h,u,d);f===l?e.x=n.minX-t:f===h?e.x=n.maxX+t:f===u?e.z=n.minZ-t:e.z=n.maxZ+t}}}toast(e,t="info"){let n=performance.now();this.toastAt[e]&&n-this.toastAt[e]<1600||(this.toastAt[e]=n,this.ui.toast(e,t))}};var so="zaogaofeng.story.v1",mu=`\u300A\u5976\u86D9\u65E9\u9910\u5E97\uFF1A\u4E00\u4E2A\u9519\u8BEF\u88AB\u6D3E\u6765\u62EF\u6551\u9519\u8BEF\u300B

\u6D0B\u8471\u738B\u56FD\u7684\u6863\u6848\u91CC\u6CA1\u6709\u8FD9\u4E00\u9875\u3002

\u6B63\u53F2\u8BB0\u8F7D\uFF1A\u56FD\u738B\u7FFB\u5F00\u300A\u6B7B\u7075\u4E4B\u4E66\u300B\uFF0C\u5FF5\u9519\u4E86\u5492\u8BED\uFF0C\u9762\u5305\u4ECE\u575F\u91CC\u722C\u8D77\u6765\uFF0C\u7EFF\u773C\u775B\uFF0C\u6210\u7FA4\u7ED3\u961F\uFF0C\u89C1\u4EC0\u4E48\u5403\u4EC0\u4E48\u3002\u4E8E\u662F\u738B\u56FD\u5411\u6240\u6709\u53A8\u5B50\u53D1\u51FA\u5F81\u53EC\uFF1A\u6765\u505A\u996D\uFF0C\u5582\u9971\u5B83\u4EEC\uFF0C\u62EF\u6551\u738B\u56FD\u3002

\u4F46\u738B\u56FD\u6536\u5230\u7684\u4E0D\u662F\u53A8\u5B50\u3002\u662F\u4E00\u4E2A\u9519\u8BEF\u3002

\u5728\u5F81\u53EC\u4EE4\u53D1\u51FA\u7684\u540C\u4E00\u65F6\u523B\uFF0C\u738B\u5BAB\u7684\u201C\u5E94\u6025\u53A8\u795E\u53EC\u5524\u9635\u201D\u88AB\u542F\u52A8\u4E86\u4E00\u4E00\u636E\u8BF4\u80FD\u53EC\u6765\u53F2\u4E0A\u6700\u5F3A\u7684\u6599\u7406\u5B58\u5728\u3002\u9635\u786E\u5B9E\u4EAE\u4E86\u3002\u5149\u786E\u5B9E\u95EA\u4E86\u3002\u4ECE\u91CC\u9762\u8D70\u51FA\u6765\u7684\u662F\u4E00\u4E2A\u8179\u90E8\u81A8\u5927\u3001\u56DB\u80A2\u7EC6\u5982\u706B\u67F4\u68CD\u3001\u773C\u775B\u6CDB\u7740\u7EFF\u5149\u3001\u6CA1\u6709\u9AD8\u5149\u7684\u9EC4\u8272\u751F\u7269\u3002\u5B83\u6CA1\u6709\u62FF\u5200\u3002\u6CA1\u6709\u62FF\u9505\u3002\u5B83\u770B\u4E86\u56FD\u738B\u4E00\u773C\uFF0C\u7136\u540E\u6367\u8179\u5927\u7B11\uFF0C\u7B11\u4E86\u6574\u6574\u56DB\u5341\u5206\u949F\u3002

\u56FD\u738B\u95EE\uFF1A\u201C\u4F60\u4F1A\u505A\u996D\u5417\uFF1F\u201D

\u5976\u86D9\u4E0D\u56DE\u7B54\u3002\u5976\u86D9\u53EA\u4F1A\u5927\u7B11\u3002

\u4F46\u50F5\u5C38\u9762\u5305\u5DF2\u7ECF\u5728\u649E\u57CE\u95E8\u4E86\u3002\u56FD\u738B\u6CA1\u6709\u9009\u62E9\u3002\u5976\u86D9\u88AB\u63A8\u8FDB\u4E86\u53A8\u623F\u3002

\u4F60\u88AB\u53EC\u5524\u6765\u62EF\u6551\u4E00\u573A\u707E\u96BE\u3002\u4F60\u5C31\u662F\u7B2C\u4E8C\u573A\u707E\u96BE\u3002

\u5976\u86D9\u7684\u8BDE\u751F\uFF0C\u672C\u8EAB\u5C31\u662F\u4E00\u6B21\u53EC\u5524\u4E8B\u6545\u3002\u5B83\u662F\u67D0\u4E2A\u66F4\u53E4\u8001\u7684\u201C\u5976\u9F99\u201D\u5728\u7B97\u6CD5\u4E2D\u88AB\u7578\u53D8\u51FA\u6765\u7684\u9519\u8BEF\u54C1\uFF0C\u672C\u4E0D\u8BE5\u5B58\u5728\uFF0C\u5374\u56E0\u4E3A\u4E00\u573A\u8BEF\u4F1A\u83B7\u5F97\u4E86\u5F62\u4F53\u3002\u6D0B\u8471\u738B\u56FD\u73B0\u5728\u6709\u4E24\u4E2A\u7531\u201C\u5FF5\u9519\u4E1C\u897F\u201D\u9020\u6210\u7684\u95EE\u9898\uFF1A\u57CE\u95E8\u5916\u9762\u5305\u5728\u54AC\u4EBA\uFF0C\u53A8\u623F\u91CC\u9762\u5976\u86D9\u5728\u7B11\u3002\u533A\u522B\u5728\u4E8E\uFF0C\u9762\u5305\u81F3\u5C11\u77E5\u9053\u81EA\u5DF1\u8981\u4EC0\u4E48\u3002\u5976\u86D9\u4EC0\u4E48\u90FD\u4E0D\u77E5\u9053\uFF0C\u4E5F\u4EC0\u4E48\u90FD\u4E0D\u8BF4\u3002

\u800C\u4F60\uFF0C\u4F5C\u4E3A\u73A9\u5BB6\uFF0C\u8981\u64CD\u63A7\u8FD9\u4E2A\u8FDE\u201C\u62FF\u201D\u8FD9\u4E2A\u52A8\u4F5C\u5728\u7269\u7406\u4E0A\u90FD\u65E0\u6CD5\u5B8C\u6210\u7684\u8EAB\u4F53\uFF0C\u53BB\u5B8C\u6210\u300A\u80E1\u95F9\u53A8\u623F\u300B\u6700\u7ECF\u5178\u7684\u4EFB\u52A1\uFF1A\u5728\u6709\u9650\u65F6\u95F4\u5185\u5207\u83DC\u3001\u70F9\u996A\u3001\u88C5\u76D8\u3001\u51FA\u9910\uFF0C\u5582\u9971\u90A3\u4E9B\u5982\u679C\u4E0D\u5403\u5C31\u4F1A\u62C6\u6389\u6574\u4E2A\u738B\u56FD\u7684\u9965\u997F\u602A\u7269\u3002

\u56DB\u80A2\u7EA4\u7EC6\uFF0C\u8179\u90E8\u81A8\u5927\u3002\u8FD9\u662F\u4F60\u8981\u9762\u5BF9\u7684\u5168\u90E8\u5DE5\u5177\u3002

\u5976\u86D9\u7684\u624B\u591F\u4E0D\u5230\u7827\u677F\u3002\u5976\u86D9\u7684\u811A\u8FFD\u4E0D\u4E0A\u6EDA\u843D\u7684\u756A\u8304\u3002\u5976\u86D9\u552F\u4E00\u5360\u636E\u7A7A\u95F4\u4F18\u52BF\u7684\u5668\u5B98\uFF0C\u662F\u90A3\u4E2A\u81A8\u80C0\u5230\u51E0\u4E4E\u8FDD\u53CD\u51E0\u4F55\u5B66\u7684\u809A\u5B50\u3002\u5B83\u4E0D\u80FD\u201C\u62FF\u201D\u8D77\u5377\u5FC3\u83DC\u3002\u5B83\u53EA\u80FD\u7528\u809A\u5B50\u628A\u5377\u5FC3\u83DC\u649E\u8FDB\u9505\u91CC\uFF0C\u7136\u540E\u7AD9\u5728\u65C1\u8FB9\uFF0C\u7528\u7A7A\u6D1E\u7684\u7EFF\u773C\u775B\u51DD\u89C6\u7740\u9505\uFF0C\u7B49\u5F85\u67D0\u79CD\u5947\u8FF9\u3002

\u5947\u8FF9\u5F88\u5C11\u53D1\u751F\u3002

\u66F4\u9EBB\u70E6\u7684\u662F\u6C9F\u901A\u3002\u5976\u86D9\u4E0D\u4F1A\u558A\u201C\u9505\u7740\u706B\u4E86\u201D\uFF0C\u4E0D\u4F1A\u8BF4\u201C\u76D8\u5B50\u4E0D\u591F\u4E86\u201D\uFF0C\u4E0D\u4F1A\u5411\u961F\u53CB\u53D1\u51FA\u4EFB\u4F55\u6709\u4FE1\u606F\u91CF\u7684\u58F0\u97F3\u3002\u5B83\u53EA\u4F1A\u5728\u5927\u706B\u4E2D\u8F6C\u8FC7\u8EAB\u6765\uFF0C\u770B\u7740\u4F60\uFF0C\u53D1\u51FA\u90A3\u79CD\u6807\u5FD7\u6027\u7684\u3001\u6367\u8179\u7684\u3001\u98A4\u6296\u7684\u7B11\u58F0\u3002\u7B11\u58F0\u5728\u53A8\u623F\u91CC\u56DE\u8361\uFF0C\u706B\u7130\u5728\u7076\u53F0\u4E0A\u8513\u5EF6\uFF0C\u50F5\u5C38\u9762\u5305\u5728\u7A97\u5916\u6572\u73BB\u7483\uFF0C\u800C\u5976\u86D9\u5728\u7B11\u3002

\u8FD9\u662F\u4E00\u79CD\u5728\u300A\u80E1\u95F9\u53A8\u623F\u300B\u7684\u5386\u53F2\u4E0A\u4ECE\u672A\u51FA\u73B0\u8FC7\u7684\u961F\u53CB\u7C7B\u578B\uFF1A\u5B83\u4E0D\u5236\u9020\u566A\u97F3\uFF0C\u5B83\u5236\u9020\u6C89\u9ED8\u7684\u7EDD\u671B\u3002

\u4F46\u4E5F\u8BB8\uFF0C\u8FD9\u6B63\u662F\u6D0B\u8471\u738B\u56FD\u9700\u8981\u7684\u3002

\u6B63\u53F2\u7684\u53A8\u5B50\u4EEC\u662F\u6765\u201C\u505A\u996D\u201D\u7684\u3002\u4ED6\u4EEC\u5207\u83DC\u3001\u716E\u6C64\u3001\u6D17\u7897\uFF0C\u5728\u6DF7\u4E71\u4E2D\u8FFD\u6C42\u6548\u7387\uFF0C\u5728\u5012\u8BA1\u65F6\u91CC\u7EF4\u6301\u79E9\u5E8F\u3002\u5976\u86D9\u4E0D\u662F\u3002\u5976\u86D9\u662F\u4E00\u4E2A\u88AB\u7B97\u6CD5\u8BEF\u8BFB\u3001\u88AB\u738B\u56FD\u8BEF\u53EC\u3001\u88AB\u53A8\u623F\u8BEF\u7528\u7684\u5B58\u5728\u3002\u5B83\u90A3\u201C\u4EC0\u4E48\u90FD\u6CA1\u505A\uFF0C\u4F46\u770B\u8D77\u6765\u5DF2\u7ECF\u770B\u900F\u4E86\u4E00\u5207\u201D\u7684\u51DD\u89C6\uFF0C\u5728\u300A\u80E1\u95F9\u53A8\u623F\u300B\u7684\u4E16\u754C\u91CC\u83B7\u5F97\u4E86\u4E00\u79CD\u5168\u65B0\u7684\u610F\u4E49\u3002

\u5F53\u53A8\u623F\u7740\u706B\u3001\u8BA2\u5355\u5806\u79EF\u3001\u50F5\u5C38\u9762\u5305\u5F00\u59CB\u5543\u95E8\u6846\u7684\u65F6\u5019\uFF0C\u4E00\u4E2A\u6B63\u5E38\u7684\u53A8\u5B50\u4F1A\u614C\u4E71\u3002\u5976\u86D9\u4E0D\u4F1A\u3002\u5976\u86D9\u7684\u7EFF\u773C\u775B\u672C\u6765\u5C31\u7A7A\u6D1E\uFF0C\u7A7A\u6D1E\u5230\u706B\u7130\u7684\u5012\u5F71\u5728\u91CC\u9762\u70E7\u4E0D\u51FA\u4EFB\u4F55\u6D9F\u6F2A\u3002\u5B83\u7EE7\u7EED\u7528\u809A\u5B50\u63A8\u7740\u9505\uFF0C\u7EE7\u7EED\u628A\u98DF\u6750\u649E\u5230\u5730\u4E0A\uFF0C\u7EE7\u7EED\u5728\u4E00\u5207\u5F7B\u5E95\u5931\u63A7\u7684\u65F6\u523B\uFF0C\u6367\u8179\u5927\u7B11\u3002

\u5B83\u4E0D\u662F\u5728\u5632\u7B11\u3002\u5B83\u662F\u5728\u9648\u8FF0\u4E00\u4E2A\u5B83\u4ECE\u4E00\u5F00\u59CB\u5C31\u77E5\u9053\u7684\u4E8B\u5B9E\uFF1A\u8FD9\u4EF6\u4E8B\u4ECE\u4E00\u5F00\u59CB\u5C31\u4E0D\u53EF\u80FD\u6210\u529F\u3002\u4F46\u65E2\u7136\u4F60\u5DF2\u7ECF\u5728\u8FD9\u91CC\u4E86\uFF0C\u4E3A\u4EC0\u4E48\u4E0D\u7B11\u7740\u628A\u83DC\u505A\u5B8C\u5462\uFF1F

\u6B63\u53F2\u91CC\uFF0C\u6D0B\u8471\u738B\u56FD\u5F97\u6551\u4E86\u3002\u53A8\u5B50\u4EEC\u505A\u51FA\u4E86\u8DB3\u591F\u591A\u7684\u6C64\u3001\u8DB3\u591F\u591A\u7684\u62AB\u8428\u3001\u8DB3\u591F\u591A\u7684\u86CB\u7CD5\uFF0C\u50F5\u5C38\u9762\u5305\u88AB\u5582\u9971\u4E86\uFF0C\u57CE\u95E8\u91CD\u65B0\u5173\u4E0A\uFF0C\u56FD\u738B\u5199\u4E86\u4E00\u672C\u56DE\u5FC6\u5F55\u3002

\u5976\u86D9\u7684\u7248\u672C\u6CA1\u6709\u5199\u8FDB\u6B63\u53F2\u3002\u90A3\u4E2A\u7248\u672C\u7684\u7ED3\u5C40\u662F\uFF1A\u57CE\u95E8\u6700\u540E\u6709\u6CA1\u6709\u5B88\u4F4F\uFF0C\u6CA1\u4EBA\u77E5\u9053\u3002\u4F46\u6240\u6709\u5728\u90A3\u95F4\u53A8\u623F\u91CC\u5F85\u8FC7\u7684\u4EBA\u2014\u2014\u5305\u62EC\u90A3\u4E9B\u672C\u8BE5\u5403\u6389\u4E00\u5207\u7684\u50F5\u5C38\u9762\u5305\u2014\u2014\u90FD\u8BB0\u4F4F\u4E86\u4E00\u4E2A\u9EC4\u8272\u7684\u3001\u5927\u809A\u5B50\u7684\u3001\u56DB\u80A2\u7EC6\u5C0F\u7684\u751F\u7269\uFF0C\u5728\u6D53\u70DF\u548C\u706B\u5149\u4E2D\u7F13\u7F13\u8F6C\u8FC7\u8EAB\u6765\uFF0C\u7528\u90A3\u5F20\u4ECE\u51FA\u751F\u8D77\u5C31\u6CA1\u8BF4\u8FC7\u4E00\u53E5\u8BDD\u7684\u5634\uFF0C\u53D1\u51FA\u4E86\u6574\u573A\u707E\u96BE\u4E2D\u6700\u54CD\u4EAE\u3001\u6700\u4E0D\u5408\u65F6\u5B9C\u3001\u4E5F\u6700\u8BA9\u4EBA\u65E0\u6CD5\u53CD\u9A73\u7684\u4E00\u58F0\u5927\u7B11\u3002

\u201C\u5976\u86D9\u53EF\u4EE5\u9009\u62E9\u8BF4\u7406\uFF0C\u4F46\u5976\u86D9\u9009\u62E9\u4E86\u6367\u8179\u5927\u7B11\u3002\u201D

\u73B0\u5728\u8F6E\u5230\u4F60\u9009\u62E9\u4E86\u3002\u628A\u624B\u653E\u5728\u809A\u5B50\u4E0A\u3002\u9505\u5728\u5DE6\u8FB9\uFF0C\u706B\u5728\u53F3\u8FB9\uFF0C\u9762\u5305\u5728\u95E8\u5916\u3002\u5976\u86D9\u5728\u770B\u7740\u4F60\u3002

\u5B83\u4EC0\u4E48\u90FD\u4E0D\u4F1A\u8BF4\u3002\u4F46\u5B83\u4F1A\u4E00\u76F4\u7B11\u5230\u4F60\u901A\u5173\uFF0C\u6216\u8005\u5012\u95ED\u3002`;function gu(){try{let i=localStorage.getItem(so);return i&&i.trim()?i:mu}catch{return mu}}function xu(){try{return!!localStorage.getItem(so)}catch{return!1}}function Kp(i){let e=(i||"").trim();try{return!e||e===mu.trim()?(localStorage.removeItem(so),!1):(localStorage.setItem(so,e),!0)}catch{return!1}}function Zp(){try{localStorage.removeItem(so)}catch{}}var yu="zaogaofeng.mode.v1";function Jp(){try{let i=localStorage.getItem(yu);return i==="pc"||i==="touch"?i:null}catch{return null}}function jp(i){try{localStorage.setItem(yu,i)}catch{}}function Qp(){try{localStorage.removeItem(yu)}catch{}}var ps=Jp(),Ht=ps==="touch",GM=document.getElementById("app"),Kt=new oa({antialias:!Ht,powerPreference:"high-performance"});Kt.setPixelRatio(Math.min(window.devicePixelRatio||1,Ht?1.5:2));Kt.setSize(window.innerWidth,window.innerHeight);Kt.shadowMap.enabled=!0;Kt.shadowMap.type=Ht?ff:lh;Kt.toneMapping=hh;Kt.toneMappingExposure=1.08;Kt.outputColorSpace=gt;GM.appendChild(Kt.domElement);var Vn=new ca;Vn.background=new we(14727567);Vn.fog=new aa(14727567,.0135);var Vi=new Dt(36,window.innerWidth/window.innerHeight,.1,160);Vi.position.set(.35,9.9,9.7);Vi.lookAt(0,1,1.1);var WM=new Aa(16771014,4469800,.85);Vn.add(WM);var Ot=new ss(16766883,2.5);Ot.position.set(8.5,14,9);Ot.target.position.set(0,0,.6);Ot.castShadow=!0;Ot.shadow.mapSize.set(Ht?512:1024,Ht?512:1024);Ot.shadow.camera.left=-12;Ot.shadow.camera.right=12;Ot.shadow.camera.top=12;Ot.shadow.camera.bottom=-12;Ot.shadow.camera.near=1;Ot.shadow.camera.far=46;Ot.shadow.bias=-5e-4;Ot.shadow.normalBias=.035;Vn.add(Ot);Vn.add(Ot.target);var nm=new ss(11060448,.55);nm.position.set(-9,7,-7);Vn.add(nm);var im=new Li(16756838,26,15,2);im.position.set(0,2.7,-.4);Vn.add(im);var ec=cs(),Tu=ec?ec.region:"base",sm={},rm={};for(let i of Object.keys(wt)){let e=new Ge;e.visible=i===Tu,Vn.add(e),sm[i]=e,rm[i]=Vf(e,wt[i]),e.traverse(t=>{t.isMesh&&(t.updateMatrix(),t.matrixAutoUpdate=!1)})}function XM(i){Tu=i;for(let[e,t]of Object.entries(sm))t.visible=e===i}var me=new Fa;function Qa(){let i=me.bgmOn,e=Math.round(me.bgmVolume*100),t=[["music-toggle","music-volume","music-volume-label"],["pause-music-toggle","pause-music-volume","pause-music-volume-label"]];for(let[n,s,r]of t){let o=O(n);o&&(o.classList.toggle("off",!i),o.setAttribute("aria-pressed",String(i)),o.textContent=i?"\u266A \u80CC\u666F\u97F3\u4E50 \u5F00":"\u266A \u80CC\u666F\u97F3\u4E50 \u5173");let a=O(s);a&&(a.value=String(e));let c=O(r);c&&(c.textContent=`${e}%`)}typeof Ae<"u"&&Ae&&Ae.updateSpeakerLamp()}function $M(){let i=()=>{me.setBgmOn(!me.bgmOn),me.bgmOn&&me.playBgm(),Qa()};O("music-toggle")?.addEventListener("click",i),O("pause-music-toggle")?.addEventListener("click",i);for(let e of["music-volume","pause-music-volume"])O(e)?.addEventListener("input",t=>{me.setBgmVolume(Number(t.target.value)/100),me.bgmOn&&me.playBgm(),Qa()});Qa()}var O=i=>document.getElementById(i),B={cash:O("cash"),rep:O("rep"),stamText:O("stamina-text"),stamFill:O("stamina-fill"),hudRegion:O("hud-region"),hudDay:O("hud-day"),clock:O("clock"),phase:O("phase"),hint:O("hint"),orders:O("orders"),hand:O("hand"),prompt:O("prompt"),toasts:O("toasts"),tutorial:O("tutorial"),skip:O("btn-skip"),tipsMenu:O("menu-tips"),regions:O("regions"),diffs:O("diffs"),durations:O("durations"),diffRegion:O("diff-region"),startDesc:O("start-desc"),startGoal:O("start-goal"),saveRow:O("save-row"),saveMeta:O("save-meta"),continueSettings:O("btn-continue-settings"),continueNote:O("continue-note"),saveList:O("save-list"),saveDialogList:O("save-dialog-list"),saveCurrent:O("save-current"),screenSave:O("screen-save"),screenPause:O("screen-pause"),storyBody:O("story-body"),storyEdit:O("story-edit"),storyStatus:O("story-status"),storyActions:O("story-actions"),storyEditBtn:O("btn-story-edit"),storyResetBtn:O("btn-story-reset"),cookers:O("cookers"),pantry:O("pantry"),dirty:O("dirty"),hudSave:O("btn-save"),hud:O("hud"),achBadge:O("ach-badge"),achList:O("ach-list"),achSummary:O("ach-summary"),screens:{start:O("screen-start"),settle:O("screen-settle"),over:O("screen-over"),ach:O("screen-ach"),shop:O("screen-shop"),mode:O("screen-mode")},shopCoins:O("shop-coins"),shopInvest:O("shop-invest"),shopRegion:O("shop-region"),shopBody:O("shop-body"),shopBadge:O("shop-badge"),stickWrap:O("stick-wrap"),stickKnob:O("stick-knob"),touchSprint:O("touch-sprint"),touchActs:O("touch-acts"),touchPause:O("touch-pause"),modeNote:O("mode-note")};function qM(){Ot.shadow.mapSize.set(Ht?512:1024,Ht?512:1024),Ot.shadow.map&&(Ot.shadow.map.dispose(),Ot.shadow.map=null),Kt.setPixelRatio(Math.min(window.devicePixelRatio||1,Ht?1.5:2))}function tc(i){Ht=i==="touch",document.body.classList.toggle("touch",Ht);let e=Ht?"\u624B\u673A":"\u7535\u8111";B.modeNote&&(B.modeNote.textContent=`\u5F53\u524D\uFF1A${Ht?"\u624B\u673A / \u89E6\u5C4F":"\u7535\u8111"}`);let t=O("mode-badge");t&&(t.textContent=e,t.classList.toggle("rich",Ht)),O("tips")?.classList.toggle("hidden",Ht),qM(),ds()}function wu(){B.screens.mode&&B.screens.mode.classList.remove("hidden")}function em(i){ps=i,jp(i),B.screens.mode?.classList.add("hidden"),tc(i)}function ds(){let i=window.visualViewport?window.visualViewport.height:window.innerHeight,e=window.innerHeight>window.innerWidth;document.body.classList.toggle("potrait",Ht&&e),Kt.setSize(window.innerWidth,i),Vi.aspect=window.innerWidth/i,Vi.updateProjectionMatrix()}function YM(){O("btn-mode-pc")?.addEventListener("click",()=>em("pc")),O("btn-mode-touch")?.addEventListener("click",()=>em("touch")),O("btn-mode-reset")?.addEventListener("click",()=>{Qp(),wu()}),window.addEventListener("resize",ds),window.visualViewport&&(window.visualViewport.addEventListener("resize",ds),window.visualViewport.addEventListener("scroll",ds)),window.addEventListener("orientationchange",()=>setTimeout(ds,120))}function KM(i){if(!B.stickWrap)return;let e=48,t=null,n=0,s=0,r=(h,u)=>{B.stickKnob.style.transform=`translate(${(h*e).toFixed(1)}px, ${(u*e).toFixed(1)}px)`},o=h=>{let u=[...h.touches].find(g=>g.identifier===t);if(!u)return;let d=(u.clientX-n)/e,f=(u.clientY-s)/e,x=Math.hypot(d,f);x>1&&(d/=x,f/=x),x<.22&&(d=0,f=0),i.setTouchAxis(d,f),r(d,f),h.preventDefault()};B.stickWrap.addEventListener("touchstart",h=>{if(t!==null)return;t=h.changedTouches[0].identifier;let d=B.stickWrap.getBoundingClientRect();n=d.left+d.width/2,s=d.top+d.height/2,o(h)},{passive:!1}),B.stickWrap.addEventListener("touchmove",o,{passive:!1});let a=h=>{[...h.changedTouches].some(u=>u.identifier===t)&&(t=null,i.setTouchAxis(0,0),r(0,0))};B.stickWrap.addEventListener("touchend",a),B.stickWrap.addEventListener("touchcancel",a);let c=h=>u=>{u.preventDefault(),B.touchSprint.classList.toggle("on",h),i.setTouchSprint(h)};B.touchSprint.addEventListener("touchstart",c(!0),{passive:!1}),B.touchSprint.addEventListener("touchend",c(!1)),B.touchSprint.addEventListener("touchcancel",c(!1));let l={interact:()=>i.interact(),throw:()=>i.throwHeld(),clean:()=>i.cleanStain(),jump:()=>i.jump(),backflip:()=>i.backflip(),dance:()=>i.nextTouchDance()};B.touchActs.addEventListener("touchstart",h=>{let u=h.target.closest("[data-act]");if(!u)return;h.preventDefault();let d=l[u.dataset.act];d&&d()},{passive:!1}),B.touchPause?.addEventListener("click",()=>{O("screen-pause").classList.contains("hidden")?fm():Pu()})}function om(){let i=ru(),e=Fi.filter(t=>i.unlocked[t.id]);return{stats:i,unlocked:e}}function Au(){if(!B.shopBadge)return;let i=un().balance;B.shopBadge.textContent=`${i} \u91D1\u5E01`,B.shopBadge.classList.toggle("rich",i>0)}function Ru(i){if(!B.achBadge)return;let{stats:e,unlocked:t}=om(),n=t.length,s=t.reduce((r,o)=>r+o.points,0)+(i?i.points:0);i&&!e.unlocked[i.id]&&(n+=1),B.achBadge.textContent=`${n}/${Fi.length}`,B.achBadge.title=`\u5DF2\u89E3\u9501 ${n} \u9879 \xB7 \u6210\u5C31\u70B9 ${s}`}function ZM(){if(!B.achList)return;let{stats:i,unlocked:e}=om(),t=Fi.filter(n=>i.unlocked[n.id]).reduce((n,s)=>n+s.points,0);B.achSummary.innerHTML=`<b>${e.length} / ${Fi.length}</b><span>\u5DF2\u89E3\u9501 \xB7 \u6210\u5C31\u70B9 ${t}</span><span>\u7D2F\u8BA1\u51FA\u9910 ${i.orders} \xB7 \u597D\u8BC4 ${i.praises} \xB7 \u89E3\u9501\u83DC\u54C1 ${i.dishes.length}</span>`,B.achList.innerHTML=Fi.map(n=>{let s=!!i.unlocked[n.id],r=Math.min(ou(n,i),n.goal),a=s||!n.hidden?n.name+(n.hidden?'<span class="hid">\u9690\u85CF</span>':""):"\uFF1F\uFF1F\uFF1F",c=s?n.desc:n.hidden?"\u7EE7\u7EED\u8425\u4E1A\uFF0C\u81EA\u5DF1\u53D1\u73B0\u5B83":n.desc,l=n.goal>1?`<b>${r}</b>/${n.goal}`:s?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210";return`<div class="ach-row ${s?"on":"locked"}"><span class="r ${n.rarity}">${n.rarity}</span><span class="n">${a}</span><span class="p">${l}</span><span class="d">${c}${n.reward?" \xB7 "+n.reward:""}</span></div>`}).join("")}function JM(){gb()}var jM=i=>"#"+i.toString(16).padStart(6,"0"),bt={setScreen(i){for(let[e,t]of Object.entries(B.screens))t.classList.toggle("hidden",e!==i);B.hud&&B.hud.classList.toggle("hidden",i!==null)},region(i,e,t){B.hudRegion.textContent=i,B.hudDay.textContent=`\u7B2C ${e} \u5929${t?" \xB7 "+t:""}`},stats({cash:i,rep:e,stamina:t,staminaRaw:n}){B.cash.textContent=`${i.toFixed(1)} \u5143`,B.rep.textContent=`${e}`,B.stamText.textContent=`${n}`;let s=Math.max(0,Math.min(1,t))*100;B.stamFill.style.width=s+"%",B.stamFill.classList.toggle("low",t<.3)},phase(i,e){e&&(B.clock.textContent=e),B.phase.textContent=i},orders(i){let e=i.map(n=>n.id).join("|");e!==this._orderKey&&(this._orderKey=e,this._orderViews=new Map,B.orders.innerHTML="",i.forEach((n,s)=>{let r=document.createElement("div");r.className="ticket";let o=document.createElement("div");o.className="no",o.textContent=`\u7A97\u53E3 ${s+1}`;let a=document.createElement("div");a.className="lines";let c=[];for(let u of n.lines){let d=Mt[u.id],f=document.createElement("div");f.className="chip";let x=document.createElement("i");x.style.background=jM(d.color);let g=document.createElement("span");g.textContent=d.name;let m=document.createElement("b");f.append(x,g,m),a.appendChild(f),c.push({chip:f,num:m})}let l=document.createElement("div");l.className="pat";let h=document.createElement("span");l.appendChild(h),r.append(o,a,l),B.orders.appendChild(r),this._orderViews.set(n.id,{card:r,chips:c,bar:h})}));let t=this._orderViews||new Map;for(let n of i){let s=t.get(n.id);if(!s)continue;let r=Math.max(0,n.patience/n.max),o=r>.55?"#6f9c46":r>.28?"#d79a3c":"#c2493a";s.bar.style.width=`${(r*100).toFixed(1)}%`,s.bar.style.background=o,s.card.style.borderTopColor=o,n.lines.forEach((a,c)=>{let l=s.chips[c];l&&(l.num.textContent=`${a.done}/${a.need}`,l.chip.classList.toggle("done",a.done>=a.need))})}},hand(i){let e=!i||i==="\u7A7A\u624B";B.hand.textContent=`\u624B\u4E0A\uFF1A${e?"\u7A7A\u624B":i}`,B.hand.classList.toggle("has",!e)},pantry(i,e=6){B.pantry.innerHTML=`\u98DF\u6750\u7BB1 <b>${i}</b> / ${e}`,B.pantry.classList.toggle("empty",i<=0)},music(){Qa()},dirty(i){B.dirty&&(B.dirty.textContent=i?`\u5730\u9762\u810F\u6C61 \xD7${i}\uFF08V \u6253\u626B\uFF09`:"\u5730\u9762\u5E72\u51C0",B.dirty.classList.toggle("on",i>0))},cookers(i){let e=i.map(t=>t.station).join("|");e!==this._cookerKey&&(this._cookerKey=e,B.cookers.innerHTML=i.map(()=>'<div class="cooker idle"><div class="top"><span class="dish"></span><span class="status"></span></div><div class="bar"><i></i></div></div>').join(""),this._cookerViews=[...B.cookers.children].map(t=>({node:t,dish:t.querySelector(".dish"),status:t.querySelector(".status"),fill:t.querySelector(".bar i")}))),i.forEach((t,n)=>{let s=this._cookerViews&&this._cookerViews[n];s&&(s.node.className=`cooker ${t.tone}`,s.dish.textContent=t.dish,s.status.textContent=t.status,s.fill.style.width=`${Math.max(0,Math.min(1,t.frac))*100}%`)})},prompt(i){B.prompt.textContent=i||""},achievement(i){if(!i||B.hud&&[...B.hud.querySelectorAll(".ach-pop")].some(t=>t.dataset.id===i.id))return;let e=document.createElement("div");e.dataset.id=i.id,e.className=`ach-pop r-${i.rarity}`,e.innerHTML=`<span class="ach-k">\u6210\u5C31\u89E3\u9501 \xB7 ${i.rarity}</span><b>${i.name}</b><span class="ach-d">${i.desc}${i.reward?" \xB7 "+i.reward:""}</span>`,B.hud?B.hud.appendChild(e):document.body.appendChild(e),me.coin(),Ru(i),requestAnimationFrame(()=>e.classList.add("show")),setTimeout(()=>{e.classList.remove("show"),setTimeout(()=>e.remove(),500)},2800)},murmur(i,e){if(!B.hud)return;let t=document.createElement("div");t.className="murmur",t.dataset.slot=String(i),t.innerHTML=`<span>${e}</span>`,B.hud.appendChild(t),JM(),t.classList.add("show"),setTimeout(()=>{t.classList.remove("show"),setTimeout(()=>t.remove(),400)},3600)},hint(i){B.hint.textContent=i||"",B.hint.classList.toggle("show",!!i)},tutorial(i){let e=B.tutorial;if(!e)return;if(i==null||!io[i]){e.classList.add("hidden"),e.dataset.step="";return}let t=io[i];e.dataset.step=String(i),O("tut-step").textContent=`${i+1} / ${io.length}`,O("tut-title").textContent=t.title,O("tut-text").textContent=ps==="touch"?t.text.touch:t.text.pc,O("tut-skip").textContent="\u8DF3\u8FC7\u5F15\u5BFC",e.classList.remove("hidden")},toast(i,e="info"){let t=document.createElement("div");for(t.className=`toast ${e}`,t.textContent=i,B.toasts.appendChild(t);B.toasts.childElementCount>4;)B.toasts.firstElementChild.remove();setTimeout(()=>{t.style.transition="opacity .35s, transform .35s",t.style.opacity="0",t.style.transform="translateX(10px)",setTimeout(()=>t.remove(),380)},2300)},showSettle(i,e=[],t={}){B.screenPause.classList.add("hidden"),oo=!1;let n=i.coinsBreakdown||null,s=i.achCoins||0,r=n?jr(n.total+s):0,o=n?n.total+s:0;O("settle-title").textContent=`\u7B2C ${i.day} \u5929 \xB7 \u6253\u70CA${o>0?` \xB7 +${o} \u91D1\u5E01`:""}`,O("settle-sub").textContent="9:00 \xB7 \u8857\u4E0A\u7684\u56F0\u610F\u6563\u4E86\uFF0C\u8D26\u672C\u8FD8\u70ED\u7740";let a=[["\u8425\u4E1A\u989D",`+${i.revenue.toFixed(1)} \u5143`,"pos"],...i.eventName?[["\u4ECA\u65E5\u4E8B\u4EF6",Mn[i.event]?.icon?`${Mn[i.event].icon} ${i.eventName}`:i.eventName,""]]:[],["\u98DF\u6750\u6210\u672C",`-${i.cost.toFixed(1)} \u5143`,""],["\u623F\u79DF",`-${i.rent} \u5143`,""],["\u6C34\u7535",`-${i.utilities} \u5143`,""],...i.fined>0?[["\u68C0\u67E5\u7F5A\u6B3E",`-${i.fined.toFixed(0)} \u5143`,"neg"]]:[],["\u4ECA\u65E5\u51C0\u5229",`${i.net>=0?"+":""}${i.net.toFixed(1)} \u5143`,i.net>=0?"pos":"neg"],["\u51FA\u9910",`${i.served} \u4EFD`,""],["\u5DEE\u8BC4",`${i.complaints} \u4F4D`,i.complaints>0?"neg":""],["\u6253\u70CA\u672A\u5B8C\u6210",`${i.lost} \u5355`,i.lost>0?"neg":""],["\u6D6A\u8D39",`${i.waste} \u4EFD`,""],...i.dirty>0?[["\u5730\u9762\u810F\u6C61",i.dirtyRep>0?`${i.dirty} \u5904 \xB7 \u58F0\u671B -${i.dirtyRep}`:`${i.dirty} \u5904 \xB7 \u60A0\u95F2\u6A21\u5F0F\u4E0D\u6263\u58F0\u671B`,i.dirtyRep>0?"neg":""]]:[],...n?[["\u51FA\u9910\u91D1\u5E01",`+${n.base} \u91D1\u5E01`,"pos"],["\u51C0\u5229\u91D1\u5E01",`+${n.revenue} \u91D1\u5E01`,"pos"],["\u96BE\u5EA6\xB7\u65F6\u957F\u500D\u7387",`\xD7${n.ratio.toFixed(2)}`,""],[i.cash>=0?"\u6491\u8FC7\u6253\u70CA":"\u7834\u4EA7\u5B89\u6170\u5956",`+${n.survival} \u91D1\u5E01`,"pos"],[s>0?"\u6210\u5C31\u5956\u52B1":"\u672C\u5C40\u83B7\u5F97",`+${n.total+s} \u91D1\u5E01\uFF08\u7D2F\u8BA1 ${r}\uFF09`,"pos"]]:[],["\u58F0\u671B",`${i.rep}`,""],...i.nextEvent&&Mn[i.nextEvent]?[["\u660E\u5929",`${Mn[i.nextEvent].icon} ${Mn[i.nextEvent].name} \xB7 ${Mn[i.nextEvent].short}`,""]]:[],["\u73B0\u91D1\u4F59\u989D",`${i.cash.toFixed(1)} \u5143`,i.cash<0?"neg":"pos"]];O("settle-grid").innerHTML=a.map(([l,h,u])=>`<div class="srow"><span class="k">${l}</span><span class="v ${u}">${h}</span></div>`).join(""),O("settle-verdict").textContent=i.verdict,O("settle-stars").textContent=i.stars;let c=O("settle-ach");c&&(e.length?(c.classList.remove("hidden"),c.innerHTML="<b>\u89E3\u9501\u6210\u5C31</b>"+e.map(l=>`<span class="ach-chip r-${l.rarity}">${l.name}</span>`).join("")):(c.classList.add("hidden"),c.innerHTML="")),O("btn-next").textContent=`\u8FDB\u5165\u7B2C ${i.day+1} \u5929`,O("settle-save").textContent="\u8FDB\u5165\u4E0B\u4E00\u5929\u65F6\u81EA\u52A8\u5B58\u6863",bt.setScreen("settle")},showGameOver(i){me.stopBgm(),B.screenPause.classList.add("hidden"),oo=!1;let e=i.coinReward||null,t=e?jr(e.total):0;O("over-body").innerHTML=[`${i.region} \xB7 \u6491\u5230\u7B2C <b>${i.day}</b> \u5929\uFF0C\u73B0\u91D1 <b>${i.cash.toFixed(1)} \u5143</b>\u3002`,`\u4E00\u5171\u51FA\u9910 <b>${i.served}</b> \u4EFD\uFF0C\u6536\u5230 <b>${i.complaints}</b> \u4E2A\u5DEE\u8BC4\uFF0C\u58F0\u671B <b>${i.rep}</b>\u3002`,...e?[`\u8FD9\u4E00\u5C40\u5E26\u8D70\u4E86 <b>${e.total}</b> \u91D1\u5E01\uFF08\u7D2F\u8BA1 ${t}\uFF09\uFF0C\u4E0B\u4E00\u644A\u8FD8\u6709\u673A\u4F1A\u3002`]:[],"\u623F\u79DF\u3001\u6C34\u7535\u3001\u98DF\u6750\u2014\u2014\u4E09\u5F20\u8D26\u5355\u540C\u65F6\u538B\u4E0B\u6765\u7684\u65F6\u5019\uFF0C\u8FD9\u6761\u8857\u4E0D\u4F1A\u7B49\u4F60\u3002"].join("<br />"),bt.setScreen("over")}};function am(i){return i.menu.map(e=>`${Mt[e].name} ${Mt[e].price} \u5143`).join(" \xB7 ")}var QM={main:O("pane-main"),pick:O("pane-pick"),region:O("pane-region"),diff:O("pane-diff"),settings:O("pane-settings"),credits:O("pane-credits"),saves:O("pane-saves"),story:O("pane-story"),keys:O("pane-keys"),ach:null},Ye={pane:"main",region:Tu,difficulty:ec?ec.difficulty:"normal",duration:"normal",pick:"difficulty"},nc=!1;function co(){let i=gu();nc=!1,B.storyBody.textContent=i,B.storyBody.scrollTop=0,B.storyBody.classList.remove("hidden"),B.storyEdit.classList.add("hidden"),B.storyActions.classList.add("hidden"),B.storyEditBtn.classList.remove("hidden"),B.storyResetBtn.classList.toggle("hidden",!xu()),B.storyStatus.textContent=xu()?`\u81EA\u5B9A\u4E49\u6545\u4E8B \xB7 ${i.length} \u5B57\uFF08\u53EA\u4FDD\u5B58\u5728\u8FD9\u53F0\u6D4F\u89C8\u5668\uFF09`:`\u9ED8\u8BA4\u6545\u4E8B \xB7 ${i.length} \u5B57`}function eb(){nc=!0,B.storyEdit.value=gu(),B.storyBody.classList.add("hidden"),B.storyEdit.classList.remove("hidden"),B.storyActions.classList.remove("hidden"),B.storyEditBtn.classList.add("hidden"),B.storyResetBtn.classList.add("hidden"),B.storyStatus.textContent="\u7F16\u8F91\u4E2D \xB7 \u6700\u591A 4000 \u5B57",B.storyEdit.focus()}function cm(){co()}function tb(){let i=B.storyEdit.value.trim();if(!i){bt.toast("\u6545\u4E8B\u4E0D\u80FD\u4E3A\u7A7A\uFF1B\u8981\u6062\u590D\u539F\u6587\u8BF7\u70B9\u300C\u6062\u590D\u9ED8\u8BA4\u300D\u3002","warn");return}let e=Kp(i);co(),bt.toast(e?"\u80CC\u666F\u6545\u4E8B\u5DF2\u4FDD\u5B58":"\u5DF2\u6062\u590D\u4E3A\u9ED8\u8BA4\u6545\u4E8B",e?"ok":"info"),me.click()}function nb(){Zp(),co(),bt.toast("\u5DF2\u6062\u590D\u9ED8\u8BA4\u6545\u4E8B","info"),me.click()}var fs=-1;function ro(){let i=O("key-list");if(!i)return;let e=Kr();i.innerHTML="",qr.forEach((t,n)=>{let s=document.createElement("div");s.className="key-row";let r=document.createElement("span");r.className="key-name",r.textContent=t;let o=document.createElement("button");o.type="button",o.className=`key-btn${n===fs?" listening":""}`,o.textContent=n===fs?"\u6309\u4E00\u4E2A\u952E\u2026":Yr(e[n]),o.addEventListener("click",()=>{fs=n,ro(),O("key-note").textContent=`\u6B63\u5728\u8BBE\u7F6E\u300C${t}\u300D\uFF1A\u6309\u4EFB\u610F\u952E\uFF0CEsc \u53D6\u6D88\u3002`}),s.append(r,o),i.appendChild(s)})}document.addEventListener("keydown",i=>{if(fs<0)return;if(i.preventDefault(),i.stopPropagation(),i.code==="Escape"){fs=-1,ro(),O("key-note").textContent="\u5DF2\u53D6\u6D88\uFF0C\u952E\u4F4D\u6CA1\u6709\u6539\u52A8\u3002";return}let e=fs;fs=-1;let t=Kr(),n=t.indexOf(i.code);n>=0&&n!==e&&(t[n]=t[e]),t[e]=i.code,Kf(t),ro(),O("key-note").textContent=`\u300C${qr[e]}\u300D\u5DF2\u7ED1\u5B9A ${Yr(i.code)}\u3002`},!0);function Pt(i){Ye.pane=i;for(let[e,t]of Object.entries(QM))t&&t.classList.toggle("hidden",e!==i);i==="saves"&&Cu(B.saveList,"manage"),i==="story"&&co(),i==="keys"&&ro(),i==="keys"&&B.modeNote&&(B.modeNote.textContent=`\u5F53\u524D\uFF1A${Ht?"\u624B\u673A / \u89E6\u5C4F":"\u7535\u8111"}`)}var Vt=null,lr="items",Hn=new Map,lm=[{key:"items",label:"\u9053\u5177"},{key:"kitchen",label:"\u53A8\u623F"},{key:"skills",label:"\u6280\u80FD"}];function ib(i,e){let t=i==="item"?Qr:eo;return e>=Hi?"\u5DF2\u6EE1\u7EA7":`Lv${e} \u2192 Lv${e+1} \xB7 ${t[e]} \u91D1\u5E01`}function hm(){Vt=Ye.region,lr="items",Hn.clear(),B.screens.shop.classList.remove("hidden"),me.click(),En()}function sb(){B.screens.shop.classList.add("hidden"),Hn.clear(),Au()}function En(){(!Vt||!wt[Vt])&&(Vt=Ye.region);let i=zn(),e=un().balance,t=wt[Vt];B.shopCoins.textContent=`\u91D1\u5E01 ${e}`,B.shopInvest.textContent=lr==="skills"?`\u6280\u80FD\u5DF2\u6295\u5165 ${$a(i)} \u91D1\u5E01 \xB7 \u5168\u644A\u4F4D\u901A\u7528`:`\u672C\u644A\u4F4D\u5DF2\u6295\u5165 ${Dp(i,Vt)} \u91D1\u5E01`,B.shopRegion.innerHTML=Bp().map(s=>`<button type="button" class="shop-region${s.key===Vt?" selected":""}" data-shop-region="${s.key}">${s.name}</button>`).join("");for(let s of lm){let r=O("shop-tab-"+s.key);r&&r.classList.toggle("selected",s.key===lr)}if(lr==="skills"){let s=$a(i),r=cu.map(h=>{let u=zi(i,h.key),d=u>=Va,f=d?0:Xa[h.key][u+1],x=!d&&e<f,g=`skill::${h.key}`,m=Hn.has(g),p;d?p='<button class="btn shop-buy" disabled>\u5DF2\u6EE1\u7EA7</button>':x?p=`<button class="btn shop-buy" disabled>\u8FD8\u5DEE ${f-e} \u91D1\u5E01</button>`:m?p=`<button class="btn shop-buy confirm" data-buy="skill" data-slot="${h.key}">\u786E\u8BA4\u82B1 ${f} \u91D1\u5E01\uFF1F</button>`:p=`<button class="btn shop-buy" data-buy="skill" data-slot="${h.key}">Lv${u} \u2192 Lv${u+1} \xB7 ${f} \u91D1\u5E01</button>`;let b=h.levels[u],E=d?null:h.levels[u+1];return`<div class="shop-row">
        <div class="shop-info">
          <div class="shop-title">${h.name} <em class="lv">Lv${u}</em></div>
          <div class="shop-desc">${h.desc}</div>
          <div class="shop-stat">${E?`\u73B0\u5728\uFF1A${b} \xB7 \u4E0B\u4E00\u7EA7\uFF1A${E}`:`\u73B0\u5728\uFF1A${b}`}</div>
        </div>${p}
      </div>`}).join(""),o=Math.floor(s*Ga),a=s>0,c=Hn.has("respec::all"),l;a?e<di?l=`<button class="btn shop-buy" disabled>\u8FD8\u5DEE ${di-e} \u91D1\u5E01</button>`:c?l=`<button class="btn shop-buy confirm" data-buy="respec" data-slot="all">\u786E\u8BA4\u6D17\u70B9\uFF1F\u8FD4\u8FD8 ${o} \u91D1\u5E01</button>`:l=`<button class="btn shop-buy" data-buy="respec" data-slot="all">\u6D17\u70B9 \xB7 ${di} \u91D1\u5E01</button>`:l='<button class="btn shop-buy" disabled>\u8FD8\u6CA1\u70B9\u8FC7\u6280\u80FD</button>',B.shopBody.innerHTML=`${r}
      <div class="shop-row">
        <div class="shop-info">
          <div class="shop-title">\u6D17\u70B9</div>
          <div class="shop-desc">\u82B1 ${di} \u91D1\u5E01\u6E05\u7A7A\u5168\u90E8\u6280\u80FD\uFF0C\u8FD4\u8FD8\u5DF2\u6295\u5165\u7684 ${Math.round(Ga*100)}%</div>
          <div class="shop-stat">\u5DF2\u6295\u5165 ${s} \u91D1\u5E01 \xB7 \u53EF\u8FD4\u8FD8 ${o} \u91D1\u5E01</div>
        </div>${l}
      </div>`;return}let n=[];if(lr==="items")for(let s of au){let r=Bi(i,Vt,s.key);n.push({kind:"item",key:s.key,name:s.name,desc:s.desc,lv:r,stat:rb(i,Vt,s.key,r)})}else{for(let r of Wa){let o=us(i,Vt,r.key),a=t.stationRecipes[r.key],c=a?Mt[a]:null,l=c?`${c.name}\uFF08${r.name}\uFF09`:r.name,h=c?`\u539F ${c.cook} \u79D2 \xD7 ${c.capacity} \u4EFD`:"\u8FD9\u53F0\u7076\u8FD8\u6CA1\u914D\u83DC\u5355";n.push({kind:"kitchen",key:r.key,name:l,desc:h,lv:o,stat:ob(i,Vt,r.key,c)})}let s=no(zn(),Vt);n.push({kind:"extra",key:"extra",name:"\u591A\u4E00\u53E3\u7076",desc:"\u9AD8\u5CF0\u671F\u5934 30 \u79D2\u652F\u8D77\u4E00\u53E3\u4E34\u65F6\u7089\uFF0C\u53EA\u505A\u644A\u4E0A\u6700\u8D35\u7684\u90A3\u9053\u83DC\uFF0C\u7AEF\u7A7A\u5373\u6536\u644A",lv:s?1:0,stat:s?"\u672C\u644A\u4F4D\u5DF2\u4E70\u65AD\uFF0C\u6BCF\u5929\u65E9\u9AD8\u5CF0\u90FD\u4F1A\u652F\u8D77\u6765":`\u4E00\u6B21\u6027\u4E70\u65AD \xB7 ${ki} \u91D1\u5E01`})}B.shopBody.innerHTML=n.map(s=>{let r=s.kind==="extra"?s.lv>=1:s.lv>=Hi,o=s.kind==="extra"?ki:s.lv>=Hi?0:s.kind==="item"?Qr[s.lv]:eo[s.lv],a=!r&&e<o,c=`${s.kind}:${t.key}:${s.key}`,l=Hn.has(c),h=s.kind==="extra"?"\u4E70\u4E0B":ib(s.kind,s.lv),u;r?u=`<button class="btn shop-buy" disabled>${s.kind==="extra"?"\u5DF2\u4E70\u4E0B":"\u5DF2\u6EE1\u7EA7"}</button>`:a?u=`<button class="btn shop-buy" disabled>\u8FD8\u5DEE ${o-e} \u91D1\u5E01</button>`:l?u=`<button class="btn shop-buy confirm" data-buy="${s.kind}" data-slot="${s.key}">\u786E\u8BA4\u82B1 ${o} \u91D1\u5E01\uFF1F</button>`:u=`<button class="btn shop-buy" data-buy="${s.kind}" data-slot="${s.key}">${h}${s.kind==="extra"?` \xB7 ${o} \u91D1\u5E01`:""}</button>`;let d=s.kind==="extra"?s.lv>=1?"\u5DF2\u4E70\u4E0B":"\u672A\u4E70":`Lv${s.lv}`;return`<div class="shop-row">
      <div class="shop-info">
        <div class="shop-title">${s.name} <em class="lv">${d}</em></div>
        <div class="shop-desc">${s.desc}</div>
        <div class="shop-stat">${s.stat}</div>
      </div>${u}
    </div>`}).join("")}function rb(i,e,t,n){return(r=>{let o=[6,6,10,16][n],a=[3,3,5,8][n],c=[1,1,1.2,1.4][n],l=[1,1,1.25,1.25][n],h=[0,0,0,.5][n],u=[.9,.9,.6,.4][n],d=[0,0,0,1.2][n];return t==="pantry"?`\u5BB9\u91CF ${o} \u4EFD \xB7 \u4E00\u6B21\u53D6 ${a} \u4EFD`:t==="warmer"?c===1?"\u53D8\u8D28\u901F\u5EA6\u4FDD\u6301\u539F\u6837":`\u53D8\u8D28\u65F6\u95F4 \xD7${c}`:t==="bin"?h>0?`\u5224\u5B9A\u8303\u56F4 \xD7${l} \xB7 \u6BCF\u6B21\u6295\u4E2D +${h} \u91D1\u5E01`:`\u5224\u5B9A\u8303\u56F4 \xD7${l}`:t==="mop"?d>0?`\u6253\u626B ${u} \u79D2 \xB7 \u4E00\u6B21\u62D6 ${d} \u7C73`:`\u6253\u626B ${u} \u79D2`:""})(n)}function ob(i,e,t,n){if(!n)return"\u2014";let s=[1,1,.85,.75][us(i,e,t)],r=us(i,e,t)>=Hi?1:0;return`\u73B0\u5728 ${(n.cook*s).toFixed(1).replace(/\.0$/,"")} \u79D2 \xD7 ${n.capacity+r} \u4EFD`}function ab(i,e){if(i==="respec"){let n=kp();if(!n.ok){n.reason==="poor"&&me.warn?.(),En();return}En(),Za(`\u6D17\u70B9\u5B8C\u6210\uFF0C\u8FD4\u8FD8 ${n.refund} \u91D1\u5E01\uFF08\u82B1\u4E86 ${n.paid}\uFF09`);return}if(i==="skill"){let n=Fp(e);if(!n.ok){n.reason==="poor"&&me.warn?.(),En();return}me.coin?.()??me.click(),En(),Za(`\u6280\u80FD\u5347\u5230 Lv${n.level}\uFF0C\u82B1\u6389 ${n.paid} \u91D1\u5E01`);return}if(i==="extra"){let n=Np(Vt);if(!n.ok){n.reason==="poor"&&me.warn?.(),En();return}me.coin?.()??me.click(),Za(`\u591A\u4E00\u53E3\u7076\u4E70\u4E0B\u4E86\uFF0C\u82B1\u6389 ${n.paid} \u91D1\u5E01`),En();return}let t=i==="item"?Up(Vt,e):Op(Vt,e);if(!t.ok){t.reason==="poor"&&me.warn?.(),En();return}me.coin?.()??me.click(),Za(`\u5DF2\u5347\u7EA7\u5230 Lv${t.level}\uFF0C\u82B1\u6389 ${t.paid} \u91D1\u5E01`),En()}function Za(i){if(B.toasts){let e=document.createElement("div");e.className="toast ok",e.textContent=i,B.toasts.appendChild(e),setTimeout(()=>e.remove(),2400)}}function cb(){let i=O("tut-skip");if(!i)return;let e=!1;i.addEventListener("click",()=>{if(!e){e=!0,i.textContent="\u786E\u8BA4\u8DF3\u8FC7\uFF1F",setTimeout(()=>{e=!1,i.textContent==="\u786E\u8BA4\u8DF3\u8FC7\uFF1F"&&(i.textContent="\u8DF3\u8FC7\u5F15\u5BFC")},2600);return}e=!1,$p(),bt.tutorial(null),bt.toast("\u5DF2\u8DF3\u8FC7\u65B0\u624B\u5F15\u5BFC\uFF0C\u4E4B\u540E\u53EF\u4EE5\u5728\u300C\u6309\u952E\u8BBE\u7F6E\u300D\u91CC\u91CD\u770B\u3002","info")})}function lb(){if(B.screens.shop){O("btn-shop").addEventListener("click",hm),O("shop-back").addEventListener("click",()=>{me.click(),sb()});for(let i of lm){let e=O("shop-tab-"+i.key);e&&e.addEventListener("click",()=>{lr=i.key,Hn.clear(),me.click(),En()})}B.shopRegion.addEventListener("click",i=>{let e=i.target.closest("[data-shop-region]");e&&(Vt=e.dataset.shopRegion,Hn.clear(),me.click(),En())}),B.shopBody.addEventListener("click",i=>{let e=i.target.closest("[data-buy]");if(!e)return;let t=e.dataset.buy,n=e.dataset.slot,s=t==="skill"?`skill::${n}`:t==="respec"?"respec::all":`${t}:${Vt}:${n}`;if(!Hn.has(s)){Hn.set(s,Date.now()),En();return}Hn.delete(s),ab(t,n)})}}function lo(){let i=wt[Ye.region],e=rn[Ye.difficulty],t=Math.max(4,Math.round(i.day.customers*e.customers)),n=Math.round(i.day.patience*e.patience),s=Math.round(i.day.rent*e.rent);B.diffRegion.textContent=`${i.name} \xB7 \u7B2C 1 \u5929`,B.startGoal.innerHTML=`\u76EE\u6807\uFF1A\u6491\u8FC7 <b>${t}</b> \u4F4D\u5BA2\u4EBA\uFF08\u8010\u5FC3\u7EA6 ${n} \u79D2\uFF09\uFF0C\u4EA4\u5B8C\u623F\u79DF <b>${s}</b> \u5143\u548C\u6C34\u7535\uFF0C\u522B\u8BA9\u73B0\u91D1\u53D8\u6210\u8D1F\u6570\u3002<br />\u5F53\u524D\u5206\u7EA7\uFF1A${e.name} \xB7 \u5BA2\u4EBA \xD7${e.customers}\u3001\u8010\u5FC3 \xD7${e.patience}\u3001\u623F\u79DF \xD7${e.rent}\u3001\u5C0F\u8D39 \xD7${e.tip}`,B.tipsMenu.textContent=am(i);for(let o of B.regions.children)o.classList.toggle("selected",o.dataset.region===i.key);for(let o of B.diffs.children)o.classList.toggle("selected",o.dataset.diff===Ye.difficulty);for(let o of B.durations.children)o.classList.toggle("selected",o.dataset.dur===Ye.duration);let r=vn[Ye.duration];B.startGoal.innerHTML+=`<br />\u4E00\u5C40\u65F6\u957F\uFF1A<b>${r.tag}</b>\uFF08\u65E9\u9AD8\u5CF0 ${r.rush} \u79D2\uFF0C\u623F\u79DF \xD7${r.rent}\uFF09`}function um(i){let e=wt[i]||wt.base;Ye.region=e.key,XM(e.key),B.startDesc.textContent=e.desc,lo(),me.click()}for(let i of Object.values(wt)){let e=document.createElement("button");e.type="button",e.className="region-card",e.dataset.region=i.key,e.innerHTML=`
    <span class="rname">${i.name}</span>
    <span class="rtag">${i.tagline}</span>
    <span class="rmeta">${i.difficulty}${i.patienceTag?` \xB7 ${i.patienceTag}`:""} \xB7 ${i.day.customers} \u4F4D\u5BA2\u4EBA \xB7 \u623F\u79DF ${i.day.rent}</span>
    <span class="rmenu">${am(i)}</span>`,e.addEventListener("click",()=>um(i.key)),B.regions.appendChild(e)}for(let i of Object.values(vn)){let e=document.createElement("button");e.type="button",e.className="dur-btn",e.dataset.dur=i.key,e.innerHTML=`<b>${i.name}</b><span>${i.tag} \xB7 \u623F\u79DF \xD7${i.rent}</span>`,e.title=i.desc,e.addEventListener("click",()=>{Ye.duration=i.key,lo(),me.click()}),B.durations.appendChild(e)}for(let i of Object.values(rn)){let e=document.createElement("button");e.type="button",e.className="diff-card",e.dataset.diff=i.key,e.innerHTML=`
    <span class="dname">${i.name}</span>
    <span class="dtag">${i.tag}</span>
    <span class="dmeta">\u5BA2\u4EBA \xD7${i.customers} \xB7 \u8010\u5FC3 \xD7${i.patience} \xB7 \u623F\u79DF \xD7${i.rent}</span>
    <span class="ddesc">${i.desc}</span>`,e.addEventListener("click",()=>{Ye.difficulty=i.key,lo(),me.click()}),B.diffs.appendChild(e)}function hb(i){try{return new Date(i).toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"})}catch{return""}}function ub(i){if(!i)return null;let e=wt[i.region],t=rn[i.difficulty]||rn.normal;return{main:`${e.name} \xB7 ${t.name}\u96BE\u5EA6 \xB7 ${(vn[i.durationKey]||vn.normal).name} \xB7 \u7B2C ${i.day} \u5929`,sub:`\u73B0\u91D1 ${i.cash.toFixed(1)} \u5143 \xB7 \u7D2F\u8BA1\u51FA\u9910 ${i.totalServed} \u4EFD \xB7 ${i.snap?"\u8425\u4E1A\u4E2D":"\u5F53\u5929\u65E9\u4E0A"} \xB7 ${hb(i.updatedAt)}`}}var Ja={key:null,until:0};function Cu(i,e){let t=dp(),n=[{key:"auto",label:"\u81EA\u52A8\u5B58\u6863",rec:t.auto}];for(let s of[1,2,3])n.push({key:s,label:`\u624B\u52A8 ${s}`,rec:t.manual[s]});i.innerHTML="";for(let s of n){let r=document.createElement("div");r.className="save-item"+(s.rec?"":" empty");let o=document.createElement("span");o.className="slot",o.textContent=s.label;let a=document.createElement("span");a.className="meta";let c=ub(s.rec);if(a.innerHTML=c?`${c.main}<em>${c.sub}</em>`:s.key==="auto"?"\u8FD8\u6CA1\u6709\u81EA\u52A8\u5B58\u6863":"\u7A7A\u69FD\u4F4D",r.append(o,a),e==="manage"){if(s.rec){let l=document.createElement("button");l.type="button",l.className="mini",l.textContent="\u8BFB\u53D6",l.addEventListener("click",()=>{me.click(),sc(s.rec.region,s.rec.difficulty,s.rec.durationKey||"normal",s.rec)});let h=document.createElement("button");h.type="button",h.className="mini",h.textContent="\u5220\u9664",h.addEventListener("click",()=>{let u=Date.now();if(Ja.key!==s.key||u>=Ja.until){Ja={key:s.key,until:u+2600},h.textContent="\u518D\u70B9\u4E00\u6B21",setTimeout(()=>{h.isConnected&&(h.textContent="\u5220\u9664")},2600);return}Ja={key:null,until:0},me.click(),s.key==="auto"?Ha():mp(s.key),Cu(i,"manage"),ic()}),r.append(l,h)}}else if(s.key!=="auto"){let l=document.createElement("button");l.type="button",l.className="mini",l.textContent=s.rec?"\u8986\u76D6":"\u4FDD\u5B58",l.addEventListener("click",()=>db(s.key,s.label)),r.append(l)}i.appendChild(r)}}function ic(){let i=cs();if(B.saveRow.classList.toggle("hidden",!i),B.continueSettings?.classList.toggle("hidden",!i),B.continueNote&&(B.continueNote.textContent=i?"\u63A5\u7740\u4E0A\u6B21\u5B58\u6863\u7684\u90A3\u4E00\u5929\u7EE7\u7EED\u8425\u4E1A\u3002":"\u8FD8\u6CA1\u6709\u81EA\u52A8\u5B58\u6863\uFF1A\u5F00\u4E00\u5C40\u65B0\u7684\u5427\u3002"),i){let e=rn[i.difficulty]||rn.normal;B.saveMeta.textContent=`${wt[i.region].name} \xB7 ${e.name} \xB7 \u7B2C ${i.day} \u5929 \xB7 \u73B0\u91D1 ${i.cash.toFixed(1)} \u5143`}}function db(i,e){if(!Ae||!Ae.canManualSave()){bt.toast("\u53EA\u80FD\u5728\u672C\u65E5\u8425\u4E1A\u4E2D\u5B58\u6863\u3002","warn");return}if(!Ae.saveToSlot(i)){bt.toast("\u5B58\u6863\u5931\u8D25\uFF1A\u6D4F\u89C8\u5668\u5B58\u50A8\u4E0D\u53EF\u7528\u3002","bad");return}me.click(),Iu(),bt.toast(`\u5DF2\u4FDD\u5B58\u5230${e}`,"ok"),ic()}function dm(){if(!Ae||!Ae.canManualSave()){bt.toast("\u73B0\u5728\u662F\u7ED3\u7B97\u548C\u6536\u5C3E\u9636\u6BB5\uFF0C\u4E0D\u80FD\u5B58\u6863\u3002","warn");return}oo=!B.screenPause.classList.contains("hidden"),B.screenPause.classList.add("hidden"),Ae.paused=!0,B.saveCurrent.textContent=`${wt[Ae.region.key].name} \xB7 ${Ae.difficulty.name}\u96BE\u5EA6 \xB7 \u7B2C ${Ae.day} \u5929 \xB7 \u73B0\u91D1 ${Ae.cash.toFixed(1)} \u5143 \xB7 ${Ae.phase==="rush"?"\u65E9\u9AD8\u5CF0":"\u5907\u6599"}`,Cu(B.saveDialogList,"save"),B.screenSave.classList.remove("hidden")}function Iu(){if(B.screenSave.classList.add("hidden"),oo){oo=!1,B.screenPause.classList.remove("hidden"),Ae&&(Ae.paused=!0);return}Ae&&(Ae.paused=!1)}var oo=!1;function fm(){!Ae||Ae.paused||Ae.phase!=="prep"&&Ae.phase!=="rush"||(Ae.paused=!0,B.screenPause.classList.remove("hidden"),me.click())}function Pu(){B.screenPause.classList.add("hidden"),Ae&&(Ae.paused=!1),me.click()}O("btn-start-game").addEventListener("click",()=>{if(me.click(),cs()){Pt("pick");return}Pt("region")});O("btn-new-run").addEventListener("click",()=>{me.click(),Pt("region")});O("btn-pick-back").addEventListener("click",()=>Pt("main"));O("btn-char").addEventListener("click",()=>{me.click(),Pt("main");let i=O("chars");i.classList.remove("flash"),i.offsetWidth,i.classList.add("flash"),i.scrollIntoView({block:"nearest",behavior:"smooth"})});O("btn-settings").addEventListener("click",()=>{me.click(),ic(),Pt("settings")});O("btn-settings-back").addEventListener("click",()=>Pt("main"));O("btn-credits").addEventListener("click",()=>{me.click(),Pt("credits")});O("btn-credits-back").addEventListener("click",()=>Pt("main"));O("btn-continue-settings")?.addEventListener("click",()=>{let i=cs();i&&sc(i.region,i.difficulty,i.durationKey||"normal",i)});O("btn-keys").addEventListener("click",()=>{me.click(),Pt("keys")});O("btn-keys-back").addEventListener("click",()=>Pt("settings"));O("btn-keys-reset").addEventListener("click",()=>{me.click(),Zf(),ro(),O("key-note").textContent="\u5DF2\u6062\u590D\u9ED8\u8BA4\uFF1A\u6570\u5B57\u952E 1\u20135\u3002"});O("btn-tut-reset")?.addEventListener("click",()=>{me.click(),qp(),bt.toast("\u65B0\u624B\u5F15\u5BFC\u4F1A\u5728\u4E0B\u4E00\u5C40\u7B2C 1 \u5929\u91CD\u65B0\u51FA\u73B0\u3002","ok")});O("btn-saves").addEventListener("click",()=>{me.click(),Pt("saves")});O("btn-story").addEventListener("click",()=>{me.click(),Pt("story")});O("btn-ach-menu").addEventListener("click",()=>{me.click(),Ru(),Au(),pm()});lb();cb();YM();tc(ps||"pc");ps||wu();O("btn-ach").addEventListener("click",()=>{pm()});O("btn-ach-back").addEventListener("click",()=>{me.click(),bu()});O("btn-story-back").addEventListener("click",()=>{me.click(),nc&&co(),Pt("settings")});O("btn-story-edit").addEventListener("click",()=>{me.click(),eb()});O("btn-story-save").addEventListener("click",tb);O("btn-story-cancel").addEventListener("click",()=>{me.click(),cm()});O("btn-story-reset").addEventListener("click",nb);O("btn-region-back").addEventListener("click",()=>Pt(cs()?"pick":"main"));O("btn-saves-back").addEventListener("click",()=>Pt("settings"));O("btn-region-next").addEventListener("click",()=>{me.click(),lo(),Pt("diff")});O("btn-diff-back").addEventListener("click",()=>Pt("region"));O("btn-save").addEventListener("click",()=>dm());O("btn-resume").addEventListener("click",Pu);O("btn-pause-save").addEventListener("click",()=>dm());O("btn-quit").addEventListener("click",()=>{me.stopBgm(),location.reload()});O("btn-save-cancel").addEventListener("click",()=>{me.click(),Iu()});B.startDesc.textContent=wt[Ye.region].desc;lo();ic();bt.setScreen("start");Ru();bt.hand("\u7A7A\u624B");bt.stats({cash:_n.startCash,rep:50,stamina:1,staminaRaw:qa(Ye.region).staminaMax});bt.region(wt[Ye.region].name,1,rn[Ye.difficulty].name);B.skip.classList.add("hidden");B.hudSave.classList.add("hidden");Pt("main");Au();try{sessionStorage.getItem("zaogaofeng.openshop")==="1"&&(sessionStorage.removeItem("zaogaofeng.openshop"),setTimeout(hm,60))}catch{}var Ae=null;function pm(){ZM(),me.click(),Ae&&(Ae.phase==="prep"||Ae.phase==="rush")&&!Ae.paused&&(Ae.paused=!0,Su=!0),B.screenPause.classList.add("hidden"),B.screens.ach.classList.remove("hidden")}function bu(){B.screens.ach.classList.add("hidden"),Su&&(B.screenPause.classList.remove("hidden"),Su=!1)}var Su=!1,_u=!1,fb=new URLSearchParams(location.search).get("model")||nr.url,pb=op(fb),mm="zaogaofeng.character.v1",vu=new Map;function mb(){try{let i=localStorage.getItem(mm);return rs.some(e=>e.id===i&&!e.locked)?i:"naia"}catch{return"naia"}}var ao=mb();function Lu(i){let e=rs.find(n=>n.id===i&&!n.locked)||rs[0],t=e.id==="naia"&&new URLSearchParams(location.search).get("model")||e.model;return vu.has(e.id)||vu.set(e.id,rp(t,{height:e.height,rotationY:e.rotationY})),vu.get(e.id)}async function sc(i,e,t=Ye.duration,n=null){if(Ae||_u)return;_u=!0,Ht&&!ho()&&Nu(),me.init(),me.initBgm(),me.playBgm(),Ye.difficulty=rn[e]?e:"normal",Ye.duration=vn[t]?t:"normal",um(i);let[s,r]=await Promise.all([Lu(ao),pb]);B.screenPause.classList.add("hidden"),bt.setScreen(null),Ae=new Ka({scene:Vn,camera:Vi,world:rm[Ye.region],sound:me,ui:bt,regionKey:Ye.region,difficultyKey:Ye.difficulty,durationKey:n&&vn[n.durationKey]?n.durationKey:Ye.duration,resume:n,playerModel:s,customerTemplate:r,upgrades:zn()}),_u=!1,window.__game=Ae,n?Ae.continueRun():Ae.startNewRun(),B.skip.classList.toggle("hidden",Ae.phase!=="prep"),B.hudSave.classList.toggle("hidden",!Ae.canManualSave()),KM(Ae)}var bS=new w,ja=null;function gb(){if(!B.hud||!Ae)return;ja||(ja=[new w(2,1.9,4.1),new w(2.9,1.9,4.1),new w(3.8,1.9,4.1)]);let i=B.hud.clientWidth||window.innerWidth,e=B.hud.clientHeight||window.innerHeight;for(let t of B.hud.querySelectorAll(".murmur")||[]){let n=Number(t.dataset.slot)||0,s=ja[n%ja.length].clone();s.project(Vi);let r=(s.x*.5+.5)*i,o=(-s.y*.5+.5)*e,a=(t.offsetWidth||120)/2+8;t.style.left=`${Math.max(a,Math.min(i-a,r))}px`,t.style.top=`${Math.max(52,o)}px`}}$M();function gm(){let i=O("chars");if(i){i.innerHTML="";for(let e of rs){let t=document.createElement("button");t.type="button",t.className=`char-card${e.id===ao?" selected":""}${e.locked?" locked":""}`,t.innerHTML=`<span class="char-avatar">${e.locked?"\u9501":e.name.slice(0,1)}</span><b>${e.name}</b><span class="char-sub">${e.sub}</span>`,t.addEventListener("click",()=>{if(e.locked){O("char-note").textContent=`${e.name==="\uFF1F\uFF1F\uFF1F"?"\u8FD9\u4E2A\u89D2\u8272":e.name}\u5C1A\u672A\u89E3\u9501`;return}ao=e.id;try{localStorage.setItem(mm,e.id)}catch{}O("char-note").textContent=`\u5F53\u524D\uFF1A${e.name}`,gm(),Lu(e.id)}),i.appendChild(t)}}}gm();O("char-note").textContent=`\u5F53\u524D\uFF1A${(rs.find(i=>i.id===ao)||rs[0]).name}`;Lu(ao);O("btn-start").addEventListener("click",()=>sc(Ye.region,Ye.difficulty,Ye.duration));O("btn-continue").addEventListener("click",()=>{let i=cs();i&&sc(i.region,i.difficulty,i.durationKey||"normal",i)});O("btn-skip").addEventListener("click",()=>{me.click(),Ae&&Ae.skipPrep()});O("btn-next").addEventListener("click",()=>{me.click(),bt.setScreen(null),Ae&&Ae.nextDay()});O("btn-retry").addEventListener("click",()=>{me.click(),bt.setScreen(null),Ae&&Ae.retryDay()});O("btn-restart").addEventListener("click",()=>{me.click(),bt.setScreen(null),Ae&&Ae.startNewRun()});O("btn-over-shop").addEventListener("click",()=>{me.click();try{sessionStorage.setItem("zaogaofeng.openshop","1")}catch{}location.reload()});function ho(){return document.fullscreenElement||document.webkitFullscreenElement||null}function Du(){let i=document.documentElement;return!!(i.requestFullscreen||i.webkitRequestFullscreen)}function Nu(){let i=document.documentElement;if(ho()||!Du())return;let e=()=>{try{i.webkitRequestFullscreen?i.webkitRequestFullscreen():i.requestFullscreen?.()?.catch(()=>{})}catch{}};try{if(i.requestFullscreen){let t=i.requestFullscreen({navigationUI:"hide"});t&&typeof t.catch=="function"&&t.catch(e)}else e()}catch{e()}}function xm(){try{(document.exitFullscreen||document.webkitExitFullscreen)?.call(document)}catch{}}function Mu(){let i=!!ho(),e=O("btn-fs");if(e){let t=document.body.classList.contains("touch");e.textContent=t?i?"\u2921":"\u26F6":i?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F",e.title=i?"\u9000\u51FA\u5168\u5C4F\uFF08F11 / Esc\uFF09":"\u5168\u5C4F\uFF08F11 / \u53CC\u51FB\u753B\u9762\uFF09",e.classList.toggle("on",i)}ds(),i&&Kt.domElement.addEventListener("touchstart",ds,{once:!0,passive:!0})}function Eu(){if(ho()){xm();return}if(Du()){Nu();return}bt.toast("\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u7F51\u9875\u5168\u5C4F\uFF1AiPhone \u4E0A\u8BF7\u70B9\u300C\u5206\u4EAB \u2192 \u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u300D\uFF0C\u4ECE\u4E3B\u5C4F\u5E55\u542F\u52A8\u5C31\u662F\u5168\u5C4F\u3002","info");try{window.scrollTo(0,1)}catch{}}function xb(){O("btn-fs")?.addEventListener("click",()=>{me.click(),Eu()}),document.addEventListener("fullscreenchange",Mu),document.addEventListener("webkitfullscreenchange",Mu),Kt.domElement.addEventListener("dblclick",()=>Eu()),Mu()}xb();window.addEventListener("keydown",i=>{if(i.code==="Escape"||i.code==="KeyP"){if(!B.screens.ach.classList.contains("hidden")){bu();return}if(!B.screenSave.classList.contains("hidden")){Iu();return}if(!B.screenPause.classList.contains("hidden")){Pu();return}if(!B.screens.start.classList.contains("hidden")){if(i.code==="Escape"&&Ye.pane==="story"&&nc){cm();return}i.code==="Escape"&&Ye.pane!=="main"&&Pt(Ye.pane==="diff"?"region":"main");return}if(!B.screens.settle.classList.contains("hidden")||!B.screens.over.classList.contains("hidden"))return;fm();return}if(i.code==="Enter"){if(!B.screens.ach.classList.contains("hidden")){bu();return}if(B.screenPause.classList.contains("hidden")&&B.screenSave.classList.contains("hidden"))if(B.screens.start.classList.contains("hidden"))B.screens.settle.classList.contains("hidden")?B.screens.over.classList.contains("hidden")||O("btn-restart").click():O("btn-next").click();else if(Ye.pane==="diff")O("btn-start").click();else if(Ye.pane==="region")O("btn-region-next").click();else if(Ye.pane==="saves")O("btn-saves-back").click();else if(Ye.pane==="keys")O("btn-keys-back").click();else{if(Ye.pane==="story")return;Ye.pane==="settings"?O("btn-settings-back").click():Ye.pane==="credits"?O("btn-credits-back").click():Ye.pane==="pick"?O("btn-pick-back").click():O("btn-start-game").click()}}});tc(ps||"pc");ps||wu();var tm=performance.now();function ym(i){requestAnimationFrame(ym);let e=Math.min(.05,Math.max(0,(i-tm)/1e3));tm=i,Ae&&!Ae.paused&&!document.hidden&&Ae.update(e,Vi),Ae&&(B.skip.classList.toggle("hidden",Ae.phase!=="prep"),B.hudSave.classList.toggle("hidden",!Ae.canManualSave())),Kt.render(Vn,Vi)}requestAnimationFrame(ym);window.__game=null;window.__ach={peekStats:ru,ACHIEVEMENTS:Fi,resetAchievements:Sp};window.__perf=()=>({mode:Ht?"touch":"pc",pixelRatio:Kt.getPixelRatio(),shadowType:Kt.shadowMap.type,antialias:Kt.getContext().getContextAttributes()?.antialias??null,shadowMap:Ot.shadow.mapSize.x});window.__fs={isOn:()=>!!ho(),enter:Nu,exit:xm,toggle:Eu,can:Du};window.__applyMode=tc;
