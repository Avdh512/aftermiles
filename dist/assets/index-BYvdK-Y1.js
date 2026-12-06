(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const fl="180",Wu=0,Yl=1,Xu=2,Ch=1,Ph=2,Xn=3,Qn=0,Ze=1,Jt=2,$n=0,ns=1,Nn=2,jl=3,Kl=4,qu=5,Si=100,Yu=101,ju=102,Ku=103,Zu=104,$u=200,Ju=201,Qu=202,td=203,_a=204,xa=205,ed=206,nd=207,id=208,sd=209,rd=210,od=211,ad=212,ld=213,cd=214,va=0,ya=1,Ma=2,os=3,Sa=4,ba=5,Ta=6,wa=7,Lh=0,hd=1,ud=2,ci=0,Ih=1,Dh=2,Nh=3,go=4,Uh=5,Fh=6,Oh=7,Zl="attached",dd="detached",kh=300,as=301,ls=302,Ea=303,Aa=304,_o=306,ti=1e3,In=1001,ao=1002,ke=1003,Bh=1004,zs=1005,Ee=1006,Qr=1007,bn=1008,Un=1009,zh=1010,Hh=1011,$s=1012,pl=1013,Ei=1014,Ke=1015,an=1016,ml=1017,gl=1018,Js=1020,Gh=35902,Vh=35899,Wh=1021,Xh=1022,mn=1023,Qs=1026,tr=1027,_l=1028,xl=1029,qh=1030,vl=1031,yl=1033,to=33776,eo=33777,no=33778,io=33779,Ra=35840,Ca=35841,Pa=35842,La=35843,Ia=36196,Da=37492,Na=37496,Ua=37808,Fa=37809,Oa=37810,ka=37811,Ba=37812,za=37813,Ha=37814,Ga=37815,Va=37816,Wa=37817,Xa=37818,qa=37819,Ya=37820,ja=37821,Ka=36492,Za=36494,$a=36495,Ja=36283,Qa=36284,tl=36285,el=36286,er=2300,nr=2301,To=2302,$l=2400,Jl=2401,Ql=2402,fd=2500,pd=0,Yh=1,nl=2,md=3200,gd=3201,jh=0,_d=1,Yn="",pe="srgb",Xe="srgb-linear",lo="linear",oe="srgb",Li=7680,tc=519,xd=512,vd=513,yd=514,Kh=515,Md=516,Sd=517,bd=518,Td=519,il=35044,ec="300 es",Dn=2e3,co=2001;class xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nc=1234567;const Ws=Math.PI/180,cs=180/Math.PI;function gn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[r&255]+ze[r>>8&255]+ze[r>>16&255]+ze[r>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Wt(r,t,e){return Math.max(t,Math.min(e,r))}function Ml(r,t){return(r%t+t)%t}function wd(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Ed(r,t,e){return r!==t?(e-r)/(t-r):0}function Xs(r,t,e){return(1-e)*r+e*t}function Ad(r,t,e,n){return Xs(r,t,1-Math.exp(-e*n))}function Rd(r,t=1){return t-Math.abs(Ml(r,t*2)-t)}function Cd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Pd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Ld(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Id(r,t){return r+Math.random()*(t-r)}function Dd(r){return r*(.5-Math.random())}function Nd(r){r!==void 0&&(nc=r);let t=nc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ud(r){return r*Ws}function Fd(r){return r*cs}function Od(r){return(r&r-1)===0&&r!==0}function kd(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Bd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function zd(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ae(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const so={DEG2RAD:Ws,RAD2DEG:cs,generateUUID:gn,clamp:Wt,euclideanModulo:Ml,mapLinear:wd,inverseLerp:Ed,lerp:Xs,damp:Ad,pingpong:Rd,smoothstep:Cd,smootherstep:Pd,randInt:Ld,randFloat:Id,randFloatSpread:Dd,seededRandom:Nd,degToRad:Ud,radToDeg:Fd,isPowerOfTwo:Od,ceilPowerOfTwo:kd,floorPowerOfTwo:Bd,setQuaternionFromProperEuler:zd,normalize:ae,denormalize:Mn};class Q{constructor(t=0,e=0){Q.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class on{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*_,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const w=Math.sqrt(v),A=Math.atan2(w,p*y);m=Math.sin(m*A)/w,a=Math.sin(a*A)/w}const x=a*y;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-a){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ic.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ic.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wo.copy(this).projectOnVector(t),this.sub(wo)}reflect(t){return this.sub(wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wo=new R,ic=new on;class Ht{constructor(t,e,n,i,s,o,a,l,c){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],y=i[1],v=i[4],x=i[7],w=i[2],A=i[5],E=i[8];return s[0]=o*_+a*y+l*w,s[3]=o*m+a*v+l*A,s[6]=o*p+a*x+l*E,s[1]=c*_+h*y+u*w,s[4]=c*m+h*v+u*A,s[7]=c*p+h*x+u*E,s[2]=d*_+f*y+g*w,s[5]=d*m+f*v+g*A,s[8]=d*p+f*x+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Eo.makeScale(t,e)),this}rotate(t){return this.premultiply(Eo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Eo=new Ht;function Zh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ir(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Hd(){const r=ir("canvas");return r.style.display="block",r}const sc={};function sr(r){r in sc||(sc[r]=!0,console.warn(r))}function Gd(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const rc=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){const r={enabled:!0,workingColorSpace:Xe,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===oe&&(i.r=Jn(i.r),i.g=Jn(i.g),i.b=Jn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?lo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Xe]:{primaries:t,whitePoint:n,transfer:lo,toXYZ:rc,fromXYZ:oc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:rc,fromXYZ:oc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),r}const Kt=Vd();function Jn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function is(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Ii;class Wd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ii===void 0&&(Ii=ir("canvas")),Ii.width=t.width,Ii.height=t.height;const i=Ii.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ii}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ir("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Jn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xd=0;class Sl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=gn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ao(i[o].image)):s.push(Ao(i[o]))}else s=Ao(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ao(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Wd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qd=0;const Ro=new R;class Le extends xs{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,n=In,i=In,s=Ee,o=bn,a=mn,l=Un,c=Le.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=gn(),this.name="",this.source=new Sl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ti:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ti:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=kh;Le.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,i=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,x=(f+1)/2,w=(p+1)/2,A=(h+d)/4,E=(u+_)/4,C=(g+m)/4;return v>x&&v>w?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=A/n,s=E/n):x>w?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=A/i,s=C/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=E/s,i=C/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yd extends xs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ee,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Le(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ee,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Sl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tn extends Yd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $h extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jd extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class En{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(s,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)),mr.applyMatrix4(t.matrixWorld),this.union(mr)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),gr.subVectors(this.max,Ts),Di.subVectors(t.a,Ts),Ni.subVectors(t.b,Ts),Ui.subVectors(t.c,Ts),ei.subVectors(Ni,Di),ni.subVectors(Ui,Ni),fi.subVectors(Di,Ui);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-fi.z,fi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,fi.z,0,-fi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-fi.y,fi.x,0];return!Co(e,Di,Ni,Ui,gr)||(e=[1,0,0,0,1,0,0,0,1],!Co(e,Di,Ni,Ui,gr))?!1:(_r.crossVectors(ei,ni),e=[_r.x,_r.y,_r.z],Co(e,Di,Ni,Ui,gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Bn=[new R,new R,new R,new R,new R,new R,new R,new R],_n=new R,mr=new En,Di=new R,Ni=new R,Ui=new R,ei=new R,ni=new R,fi=new R,Ts=new R,gr=new R,_r=new R,pi=new R;function Co(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){pi.fromArray(r,s);const a=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Kd=new En,ws=new R,Po=new R;class Fn{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Kd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ws.subVectors(t,this.center);const e=ws.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ws,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ws.copy(t.center).add(Po)),this.expandByPoint(ws.copy(t.center).sub(Po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const zn=new R,Lo=new R,xr=new R,ii=new R,Io=new R,vr=new R,Do=new R;class xo{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Lo.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(Lo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(xr),a=ii.dot(this.direction),l=-ii.dot(xr),c=ii.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Lo).addScaledVector(xr,d),f}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),i=zn.dot(zn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,i,s){Io.subVectors(e,t),vr.subVectors(n,t),Do.crossVectors(Io,vr);let o=this.direction.dot(Do),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ii.subVectors(this.origin,t);const l=a*this.direction.dot(vr.crossVectors(ii,vr));if(l<0)return null;const c=a*this.direction.dot(Io.cross(ii));if(c<0||l+c>o)return null;const h=-a*ii.dot(Do);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Fi.setFromMatrixColumn(t,0).length(),s=1/Fi.setFromMatrixColumn(t,1).length(),o=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,$d)}lookAt(t,e,n){const i=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),si.crossVectors(n,en),si.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),si.crossVectors(n,en)),si.normalize(),yr.crossVectors(en,si),i[0]=si.x,i[4]=yr.x,i[8]=en.x,i[1]=si.y,i[5]=yr.y,i[9]=en.y,i[2]=si.z,i[6]=yr.z,i[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],v=n[7],x=n[11],w=n[15],A=i[0],E=i[4],C=i[8],S=i[12],M=i[1],P=i[5],D=i[9],U=i[13],k=i[2],z=i[6],H=i[10],j=i[14],W=i[3],st=i[7],at=i[11],yt=i[15];return s[0]=o*A+a*M+l*k+c*W,s[4]=o*E+a*P+l*z+c*st,s[8]=o*C+a*D+l*H+c*at,s[12]=o*S+a*U+l*j+c*yt,s[1]=h*A+u*M+d*k+f*W,s[5]=h*E+u*P+d*z+f*st,s[9]=h*C+u*D+d*H+f*at,s[13]=h*S+u*U+d*j+f*yt,s[2]=g*A+_*M+m*k+p*W,s[6]=g*E+_*P+m*z+p*st,s[10]=g*C+_*D+m*H+p*at,s[14]=g*S+_*U+m*j+p*yt,s[3]=y*A+v*M+x*k+w*W,s[7]=y*E+v*P+x*z+w*st,s[11]=y*C+v*D+x*H+w*at,s[15]=y*S+v*U+x*j+w*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+_*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,x=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,w=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,A=e*y+n*v+i*x+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return t[0]=y*E,t[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*p-n*d*p)*E,t[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*p+n*l*p)*E,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*E,t[4]=v*E,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*E,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*E,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*E,t[8]=x*E,t[9]=(g*u*s-h*_*s-g*n*f+e*_*f+h*n*p-e*u*p)*E,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*p+e*a*p)*E,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*E,t[12]=w*E,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*E,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,_=o*h,m=o*u,p=a*u,y=l*c,v=l*h,x=l*u,w=n.x,A=n.y,E=n.z;return i[0]=(1-(_+p))*w,i[1]=(f+x)*w,i[2]=(g-v)*w,i[3]=0,i[4]=(f-x)*A,i[5]=(1-(d+p))*A,i[6]=(m+y)*A,i[7]=0,i[8]=(g+v)*E,i[9]=(m-y)*E,i[10]=(1-(d+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Fi.set(i[0],i[1],i[2]).length();const o=Fi.set(i[4],i[5],i[6]).length(),a=Fi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],xn.copy(this);const c=1/s,h=1/o,u=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Dn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,_;if(l)g=s/(o-s),_=o*s/(o-s);else if(a===Dn)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===co)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Dn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,_;if(l)g=1/(o-s),_=o/(o-s);else if(a===Dn)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===co)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Fi=new R,xn=new Dt,Zd=new R(0,0,0),$d=new R(1,1,1),si=new R,yr=new R,en=new R,ac=new Dt,lc=new on;class Ge{constructor(t=0,e=0,n=0,i=Ge.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ac,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lc.setFromEuler(this),this.setFromQuaternion(lc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ge.DEFAULT_ORDER="XYZ";class Jh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Jd=0;const cc=new R,Oi=new on,Hn=new Dt,Mr=new R,Es=new R,Qd=new R,tf=new on,hc=new R(1,0,0),uc=new R(0,1,0),dc=new R(0,0,1),fc={type:"added"},ef={type:"removed"},ki={type:"childadded",child:null},No={type:"childremoved",child:null};class me extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new R,e=new Ge,n=new on,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Ht}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(hc,t)}rotateY(t){return this.rotateOnAxis(uc,t)}rotateZ(t){return this.rotateOnAxis(dc,t)}translateOnAxis(t,e){return cc.copy(t).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hc,t)}translateY(t){return this.translateOnAxis(uc,t)}translateZ(t){return this.translateOnAxis(dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mr.copy(t):Mr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Es,Mr,this.up):Hn.lookAt(Mr,Es,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),Oi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fc),ki.child=t,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ef),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fc),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,Qd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,tf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}me.DEFAULT_UP=new R(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new R,Gn=new R,Uo=new R,Vn=new R,Bi=new R,zi=new R,pc=new R,Fo=new R,Oo=new R,ko=new R,Bo=new ie,zo=new ie,Ho=new ie;class pn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),vn.subVectors(t,e),i.cross(vn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){vn.subVectors(i,e),Gn.subVectors(n,e),Uo.subVectors(t,e);const o=vn.dot(vn),a=vn.dot(Gn),l=vn.dot(Uo),c=Gn.dot(Gn),h=Gn.dot(Uo),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Bo.setScalar(0),zo.setScalar(0),Ho.setScalar(0),Bo.fromBufferAttribute(t,e),zo.fromBufferAttribute(t,n),Ho.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Bo,s.x),o.addScaledVector(zo,s.y),o.addScaledVector(Ho,s.z),o}static isFrontFacing(t,e,n,i){return vn.subVectors(n,e),Gn.subVectors(t,e),vn.cross(Gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),vn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return pn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Bi.subVectors(i,n),zi.subVectors(s,n),Fo.subVectors(t,n);const l=Bi.dot(Fo),c=zi.dot(Fo);if(l<=0&&c<=0)return e.copy(n);Oo.subVectors(t,i);const h=Bi.dot(Oo),u=zi.dot(Oo);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Bi,o);ko.subVectors(t,s);const f=Bi.dot(ko),g=zi.dot(ko);if(g>=0&&f<=g)return e.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(zi,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return pc.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(pc,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Bi,o).addScaledVector(zi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function Go(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Kt.workingColorSpace){if(t=Ml(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Go(o,s,t+1/3),this.g=Go(o,s,t),this.b=Go(o,s,t-1/3)}return Kt.colorSpaceToWorking(this,i),this}setStyle(t,e=pe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){const n=Qh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return Kt.workingToColorSpace(He.copy(this),t),Math.round(Wt(He.r*255,0,255))*65536+Math.round(Wt(He.g*255,0,255))*256+Math.round(Wt(He.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(He.copy(this),e);const n=He.r,i=He.g,s=He.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=pe){Kt.workingToColorSpace(He.copy(this),t);const e=He.r,n=He.g,i=He.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Sr);const n=Xs(ri.h,Sr.h,e),i=Xs(ri.s,Sr.s,e),s=Xs(ri.l,Sr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new lt;lt.NAMES=Qh;let nf=0;class wn extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=gn(),this.name="",this.type="Material",this.blending=ns,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=xa,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_a&&(n.blendSrc=this.blendSrc),this.blendDst!==xa&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Pe extends wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const jn=sf();function sf(){const r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function rf(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Wt(r,-65504,65504),jn.floatView[0]=r;const t=jn.uint32View[0],e=t>>23&511;return jn.baseTable[e]+((t&8388607)>>jn.shiftTable[e])}function of(r){const t=r>>10;return jn.uint32View[0]=jn.mantissaTable[jn.offsetTable[t]+(r&1023)]+jn.exponentTable[t],jn.floatView[0]}class br{static toHalfFloat(t){return rf(t)}static fromHalfFloat(t){return of(t)}}const Ae=new R,Tr=new Q;let af=0;class xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:af++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=Ke,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==il&&(t.usage=this.usage),t}}class tu extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class eu extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ft extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let lf=0;const un=new Dt,Vo=new me,Hi=new R,nn=new En,As=new En,Ue=new R;class ne extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zh(t)?eu:tu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ht().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return Vo.lookAt(t),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];nn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];As.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(nn.min,As.min),nn.expandByPoint(Ue),Ue.addVectors(nn.max,As.max),nn.expandByPoint(Ue)):(nn.expandByPoint(As.min),nn.expandByPoint(As.max))}nn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ue.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ue));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ue.fromBufferAttribute(a,c),l&&(Hi.fromBufferAttribute(t,c),Ue.add(Hi)),i=Math.max(i,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new R,l[C]=new R;const c=new R,h=new R,u=new R,d=new Q,f=new Q,g=new Q,_=new R,m=new R;function p(C,S,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(_),a[S].add(_),a[M].add(_),l[C].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,S=y.length;C<S;++C){const M=y[C],P=M.start,D=M.count;for(let U=P,k=P+D;U<k;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const v=new R,x=new R,w=new R,A=new R;function E(C){w.fromBufferAttribute(i,C),A.copy(w);const S=a[C];v.copy(S),v.sub(w.multiplyScalar(w.dot(S))).normalize(),x.crossVectors(A,S);const P=x.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,S=y.length;C<S;++C){const M=y[C],P=M.start,D=M.count;for(let U=P,k=P+D;U<k;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new R,s=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ne,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mc=new Dt,mi=new xo,wr=new Fn,gc=new R,Er=new R,Ar=new R,Rr=new R,Wo=new R,Cr=new R,_c=new R,Pr=new R;class Z extends me{constructor(t=new ne,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Cr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Wo.fromBufferAttribute(u,t),o?Cr.addScaledVector(Wo,h):Cr.addScaledVector(Wo.sub(e),h))}e.add(Cr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(s),mi.copy(t.ray).recast(t.near),!(wr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(wr,gc)===null||mi.origin.distanceToSquared(gc)>(t.far-t.near)**2))&&(mc.copy(s).invert(),mi.copy(t.ray).applyMatrix4(mc),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,w=v;x<w;x+=3){const A=a.getX(x),E=a.getX(x+1),C=a.getX(x+2);i=Lr(this,p,t,n,c,h,u,A,E,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);i=Lr(this,o,t,n,c,h,u,y,v,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,w=v;x<w;x+=3){const A=x,E=x+1,C=x+2;i=Lr(this,p,t,n,c,h,u,A,E,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=m,v=m+1,x=m+2;i=Lr(this,o,t,n,c,h,u,y,v,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function cf(r,t,e,n,i,s,o,a){let l;if(t.side===Ze?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Qn,a),l===null)return null;Pr.copy(a),Pr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Pr);return c<e.near||c>e.far?null:{distance:c,point:Pr.clone(),object:r}}function Lr(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Er),r.getVertexPosition(l,Ar),r.getVertexPosition(c,Rr);const h=cf(r,t,e,n,Er,Ar,Rr,_c);if(h){const u=new R;pn.getBarycoord(_c,Er,Ar,Rr,u),i&&(h.uv=pn.getInterpolatedAttribute(i,a,l,c,u,new Q)),s&&(h.uv1=pn.getInterpolatedAttribute(s,a,l,c,u,new Q)),o&&(h.normal=pn.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new R,materialIndex:0};pn.getNormal(Er,Ar,Rr,d.normal),h.face=d,h.barycoord=u}return h}class Fe extends ne{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function g(_,m,p,y,v,x,w,A,E,C,S){const M=x/E,P=w/C,D=x/2,U=w/2,k=A/2,z=E+1,H=C+1;let j=0,W=0;const st=new R;for(let at=0;at<H;at++){const yt=at*P-U;for(let Rt=0;Rt<z;Rt++){const Xt=Rt*M-D;st[_]=Xt*y,st[m]=yt*v,st[p]=k,c.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[p]=A>0?1:-1,h.push(st.x,st.y,st.z),u.push(Rt/E),u.push(1-at/C),j+=1}}for(let at=0;at<C;at++)for(let yt=0;yt<E;yt++){const Rt=d+yt+z*at,Xt=d+yt+z*(at+1),re=d+(yt+1)+z*(at+1),Qt=d+(yt+1)+z*at;l.push(Rt,Xt,Qt),l.push(Xt,re,Qt),W+=6}a.addGroup(f,W,S),f+=W,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function hs(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(r){const t={};for(let e=0;e<r.length;e++){const n=hs(r[e]);for(const i in n)t[i]=n[i]}return t}function hf(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function nu(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const rr={clone:hs,merge:je};var uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class We extends wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class iu extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new R,xc=new Q,vc=new Q;class Ve extends iu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,xc,vc),e.subVectors(vc,xc)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ws*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Gi=-90,Vi=1;class ff extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ve(Gi,Vi,t,e);i.layers=this.layers,this.add(i);const s=new Ve(Gi,Vi,t,e);s.layers=this.layers,this.add(s);const o=new Ve(Gi,Vi,t,e);o.layers=this.layers,this.add(o);const a=new Ve(Gi,Vi,t,e);a.layers=this.layers,this.add(a);const l=new Ve(Gi,Vi,t,e);l.layers=this.layers,this.add(l);const c=new Ve(Gi,Vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class su extends Le{constructor(t=[],e=as,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pf extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new su(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fe(5,5,5),s=new We({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:$n});s.uniforms.tEquirect.value=e;const o=new Z(i,s),a=e.minFilter;return e.minFilter===bn&&(e.minFilter=Ee),new ff(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class zt extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mf={type:"move"};class Xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mf)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class bl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new lt(t),this.density=e}clone(){return new bl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ru extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ou{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=il,this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ye=new R;class or{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new or(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ho extends wn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Wi;const Rs=new R,Xi=new R,qi=new R,Yi=new Q,Cs=new Q,au=new Dt,Ir=new R,Ps=new R,Dr=new R,yc=new Q,qo=new Q,Mc=new Q;class Nr extends me{constructor(t=new ho){if(super(),this.isSprite=!0,this.type="Sprite",Wi===void 0){Wi=new ne;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ou(e,5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute("position",new or(n,3,0,!1)),Wi.setAttribute("uv",new or(n,2,3,!1))}this.geometry=Wi,this.material=t,this.center=new Q(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),au.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-qi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;Ur(Ir.set(-.5,-.5,0),qi,o,Xi,i,s),Ur(Ps.set(.5,-.5,0),qi,o,Xi,i,s),Ur(Dr.set(.5,.5,0),qi,o,Xi,i,s),yc.set(0,0),qo.set(1,0),Mc.set(1,1);let a=t.ray.intersectTriangle(Ir,Ps,Dr,!1,Rs);if(a===null&&(Ur(Ps.set(-.5,.5,0),qi,o,Xi,i,s),qo.set(0,1),a=t.ray.intersectTriangle(Ir,Dr,Ps,!1,Rs),a===null))return;const l=t.ray.origin.distanceTo(Rs);l<t.near||l>t.far||e.push({distance:l,point:Rs.clone(),uv:pn.getInterpolation(Rs,Ir,Ps,Dr,yc,qo,Mc,new Q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ur(r,t,e,n,i,s){Yi.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Cs.x=s*Yi.x-i*Yi.y,Cs.y=i*Yi.x+s*Yi.y):Cs.copy(Yi),r.copy(t),r.x+=Cs.x,r.y+=Cs.y,r.applyMatrix4(au)}const Sc=new R,bc=new ie,Tc=new ie,gf=new R,wc=new Dt,Fr=new R,Yo=new Fn,Ec=new Dt,jo=new xo;class _f extends Z{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zl,this.bindMatrix=new Dt,this.bindMatrixInverse=new Dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fr),this.boundingBox.expandByPoint(Fr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fr),this.boundingSphere.expandByPoint(Fr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),t.ray.intersectsSphere(Yo)!==!1&&(Ec.copy(i).invert(),jo.copy(t.ray).applyMatrix4(Ec),!(this.boundingBox!==null&&jo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,jo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ie,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;bc.fromBufferAttribute(i.attributes.skinIndex,t),Tc.fromBufferAttribute(i.attributes.skinWeight,t),Sc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Tc.getComponent(s);if(o!==0){const a=bc.getComponent(s);wc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(gf.copy(Sc).applyMatrix4(wc),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class lu extends me{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Tl extends Le{constructor(t=null,e=1,n=1,i,s,o,a,l,c=ke,h=ke,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ac=new Dt,xf=new Dt;class wl{constructor(t=[],e=[]){this.uuid=gn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Dt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Dt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:xf;Ac.multiplyMatrices(a,e[s]),Ac.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new wl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Tl(e,t,t,mn,Ke);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new lu),this.bones.push(o),this.boneInverses.push(new Dt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class sl extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ji=new Dt,Rc=new Dt,Or=[],Cc=new En,vf=new Dt,Ls=new Z,Is=new Fn;class Qi extends Z{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new En),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),Cc.copy(t.boundingBox).applyMatrix4(ji),this.boundingBox.union(Cc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),Is.copy(t.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Is)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),t.ray.intersectsSphere(Is)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ji),Rc.multiplyMatrices(n,ji),Ls.matrixWorld=Rc,Ls.raycast(t,Or);for(let o=0,a=Or.length;o<a;o++){const l=Or[o];l.instanceId=s,l.object=this,e.push(l)}Or.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tl(new Float32Array(i*this.count),i,this.count,_l,Ke));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ko=new R,yf=new R,Mf=new Ht;class yi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ko.subVectors(n,e).cross(yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ko),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Mf.getNormalMatrix(t),i=this.coplanarPoint(Ko).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new Fn,Sf=new Q(.5,.5),kr=new R;class El{constructor(t=new yi,e=new yi,n=new yi,i=new yi,s=new yi,o=new yi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){const i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],_=s[9],m=s[10],p=s[11],y=s[12],v=s[13],x=s[14],w=s[15];if(i[0].setComponents(c-o,f-h,p-g,w-y).normalize(),i[1].setComponents(c+o,f+h,p+g,w+y).normalize(),i[2].setComponents(c+a,f+u,p+_,w+v).normalize(),i[3].setComponents(c-a,f-u,p-_,w-v).normalize(),n)i[4].setComponents(l,d,m,x).normalize(),i[5].setComponents(c-l,f-d,p-m,w-x).normalize();else if(i[4].setComponents(c-l,f-d,p-m,w-x).normalize(),e===Dn)i[5].setComponents(c+l,f+d,p+m,w+x).normalize();else if(e===co)i[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);const e=Sf.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(kr.x=i.normal.x>0?t.max.x:t.min.x,kr.y=i.normal.y>0?t.max.y:t.min.y,kr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class uo extends wn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const fo=new R,po=new R,Pc=new Dt,Ds=new xo,Br=new Fn,Zo=new R,Lc=new R;class vo extends me{constructor(t=new ne,e=new uo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)fo.fromBufferAttribute(e,i-1),po.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=fo.distanceTo(po);t.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(i),Br.radius+=s,t.ray.intersectsSphere(Br)===!1)return;Pc.copy(i).invert(),Ds.copy(t.ray).applyMatrix4(Pc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),y=h.getX(_+1),v=zr(this,t,Ds,l,p,y,_);v&&e.push(v)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=zr(this,t,Ds,l,_,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=zr(this,t,Ds,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=zr(this,t,Ds,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function zr(r,t,e,n,i,s,o){const a=r.geometry.attributes.position;if(fo.fromBufferAttribute(a,i),po.fromBufferAttribute(a,s),e.distanceSqToSegment(fo,po,Zo,Lc)>n)return;Zo.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Zo);if(!(c<t.near||c>t.far))return{distance:c,point:Lc.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const Ic=new R,Dc=new R;class cu extends vo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Ic.fromBufferAttribute(e,i),Dc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ic.distanceTo(Dc);t.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bf extends vo{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class hi extends wn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nc=new Dt,rl=new xo,Hr=new Fn,Gr=new R;class Ti extends me{constructor(t=new ne,e=new hi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(i),Hr.radius+=s,t.ray.intersectsSphere(Hr)===!1)return;Nc.copy(i).invert(),rl.copy(t.ray).applyMatrix4(Nc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);Gr.fromBufferAttribute(u,m),Uc(Gr,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Gr.fromBufferAttribute(u,g),Uc(Gr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Uc(r,t,e,n,i,s,o){const a=rl.distanceSqToPoint(r);if(a<e){const l=new R;rl.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class qs extends Le{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hu extends Le{constructor(t,e,n=Ei,i,s,o,a=ke,l=ke,c,h=Qs,u=1){if(h!==Qs&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class uu extends Le{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class us extends ne{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new R,h=new Q;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new us(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ce extends ne{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function y(){const x=new R,w=new R;let A=0;const E=(e-t)/n;for(let C=0;C<=s;C++){const S=[],M=C/s,P=M*(e-t)+t;for(let D=0;D<=i;D++){const U=D/i,k=U*l+a,z=Math.sin(k),H=Math.cos(k);w.x=P*z,w.y=-M*n+m,w.z=P*H,u.push(w.x,w.y,w.z),x.set(z,E,H).normalize(),d.push(x.x,x.y,x.z),f.push(U,1-M),S.push(g++)}_.push(S)}for(let C=0;C<i;C++)for(let S=0;S<s;S++){const M=_[S][C],P=_[S+1][C],D=_[S+1][C+1],U=_[S][C+1];(t>0||S!==0)&&(h.push(M,P,U),A+=3),(e>0||S!==s-1)&&(h.push(P,D,U),A+=3)}c.addGroup(p,A,0),p+=A}function v(x){const w=g,A=new Q,E=new R;let C=0;const S=x===!0?t:e,M=x===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const P=g;for(let D=0;D<=i;D++){const k=D/i*l+a,z=Math.cos(k),H=Math.sin(k);E.x=S*H,E.y=m*M,E.z=S*z,u.push(E.x,E.y,E.z),d.push(0,M,0),A.x=z*.5+.5,A.y=H*.5*M+.5,f.push(A.x,A.y),g++}for(let D=0;D<i;D++){const U=w+D,k=P+D;x===!0?h.push(k,k+1,U):h.push(k+1,k,U),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ce(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ds extends Ce{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ds(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Al extends ne{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(s.slice(),3)),this.setAttribute("uv",new Ft(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const v=new R,x=new R,w=new R;for(let A=0;A<e.length;A+=3)f(e[A+0],v),f(e[A+1],x),f(e[A+2],w),l(v,x,w,y)}function l(y,v,x,w){const A=w+1,E=[];for(let C=0;C<=A;C++){E[C]=[];const S=y.clone().lerp(x,C/A),M=v.clone().lerp(x,C/A),P=A-C;for(let D=0;D<=P;D++)D===0&&C===A?E[C][D]=S:E[C][D]=S.clone().lerp(M,D/P)}for(let C=0;C<A;C++)for(let S=0;S<2*(A-C)-1;S++){const M=Math.floor(S/2);S%2===0?(d(E[C][M+1]),d(E[C+1][M]),d(E[C][M])):(d(E[C][M+1]),d(E[C+1][M+1]),d(E[C+1][M]))}}function c(y){const v=new R;for(let x=0;x<s.length;x+=3)v.x=s[x+0],v.y=s[x+1],v.z=s[x+2],v.normalize().multiplyScalar(y),s[x+0]=v.x,s[x+1]=v.y,s[x+2]=v.z}function h(){const y=new R;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];const x=m(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;o.push(x,1-w)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const v=o[y+0],x=o[y+2],w=o[y+4],A=Math.max(v,x,w),E=Math.min(v,x,w);A>.9&&E<.1&&(v<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,v){const x=y*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){const y=new R,v=new R,x=new R,w=new R,A=new Q,E=new Q,C=new Q;for(let S=0,M=0;S<s.length;S+=9,M+=6){y.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),A.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),w.copy(y).add(v).add(x).divideScalar(3);const P=m(w);_(A,M+0,y,P),_(E,M+2,v,P),_(C,M+4,x,P)}}function _(y,v,x,w){w<0&&y.x===1&&(o[v]=y.x-1),x.x===0&&x.z===0&&(o[v]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Al(t.vertices,t.indices,t.radius,t.details)}}class Rl extends Al{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Rl(t.radius,t.detail)}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new Q:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,i=[],s=[],o=[],a=new R,l=new Dt;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new R)}s[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Wt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Wt(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cl extends On{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Q){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Tf extends Cl{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Pl(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const Vr=new R,$o=new Pl,Jo=new Pl,Qo=new Pl;class Hs extends On{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Vr.subVectors(i[0],i[1]).add(i[0]),c=Vr);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Vr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Vr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),$o.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Jo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Qo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&($o.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Jo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Qo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set($o.calc(l),Jo.calc(l),Qo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fc(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function wf(r,t){const e=1-r;return e*e*t}function Ef(r,t){return 2*(1-r)*r*t}function Af(r,t){return r*r*t}function Ys(r,t,e,n){return wf(r,t)+Ef(r,e)+Af(r,n)}function Rf(r,t){const e=1-r;return e*e*e*t}function Cf(r,t){const e=1-r;return 3*e*e*r*t}function Pf(r,t){return 3*(1-r)*r*r*t}function Lf(r,t){return r*r*r*t}function js(r,t,e,n,i){return Rf(r,t)+Cf(r,e)+Pf(r,n)+Lf(r,i)}class du extends On{constructor(t=new Q,e=new Q,n=new Q,i=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Q){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(js(t,i.x,s.x,o.x,a.x),js(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class If extends On{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(js(t,i.x,s.x,o.x,a.x),js(t,i.y,s.y,o.y,a.y),js(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fu extends On{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Df extends On{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pu extends On{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Ys(t,i.x,s.x,o.x),Ys(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mu extends On{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Ys(t,i.x,s.x,o.x),Ys(t,i.y,s.y,o.y),Ys(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gu extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Fc(a,l.x,c.x,h.x,u.x),Fc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Q().fromArray(i))}return this}}var ol=Object.freeze({__proto__:null,ArcCurve:Tf,CatmullRomCurve3:Hs,CubicBezierCurve:du,CubicBezierCurve3:If,EllipseCurve:Cl,LineCurve:fu,LineCurve3:Df,QuadraticBezierCurve:pu,QuadraticBezierCurve3:mu,SplineCurve:gu});class Nf extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ol[i.type]().fromJSON(i))}return this}}class Oc extends Nf{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new fu(this.currentPoint.clone(),new Q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new pu(this.currentPoint.clone(),new Q(t,e),new Q(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new du(this.currentPoint.clone(),new Q(t,e),new Q(n,i),new Q(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new Cl(t,e,n,i,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class _u extends Oc{constructor(t){super(t),this.uuid=gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Oc().fromJSON(i))}return this}}function Uf(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=xu(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=zf(r,t,s,e)),r.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=r[d],g=r[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ar(s,o,e,a,l,c,0),o}function xu(r,t,e,n,i){let s;if(i===$f(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=kc(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=kc(o/n|0,r[o],r[o+1],s);return s&&fs(s,s.next)&&(cr(s),s=s.next),s}function Ai(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(fs(e,e.next)||Se(e.prev,e,e.next)===0)){if(cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ar(r,t,e,n,i,s,o){if(!r)return;!o&&s&&Xf(r,n,i,s);let a=r;for(;r.prev!==r.next;){const l=r.prev,c=r.next;if(s?Of(r,n,i,s):Ff(r)){t.push(l.i,r.i,c.i),cr(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=kf(Ai(r),t),ar(r,t,e,n,i,s,2)):o===2&&Bf(r,t,e,n,i,s):ar(Ai(r),t,e,n,i,s,1);break}}}function Ff(r){const t=r.prev,e=r,n=r.next;if(Se(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,s,o),u=Math.min(a,l,c),d=Math.max(i,s,o),f=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Gs(i,a,s,l,o,c,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Of(r,t,e,n){const i=r.prev,s=r,o=r.next;if(Se(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),_=Math.max(a,l,c),m=Math.max(h,u,d),p=al(f,g,t,e,n),y=al(_,m,t,e,n);let v=r.prevZ,x=r.nextZ;for(;v&&v.z>=p&&x&&x.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Gs(a,h,l,u,c,d,v.x,v.y)&&Se(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Gs(a,h,l,u,c,d,x.x,x.y)&&Se(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Gs(a,h,l,u,c,d,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Gs(a,h,l,u,c,d,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function kf(r,t){let e=r;do{const n=e.prev,i=e.next.next;!fs(n,i)&&yu(n,e,e.next,i)&&lr(n,i)&&lr(i,n)&&(t.push(n.i,e.i,i.i),cr(e),cr(e.next),e=r=i),e=e.next}while(e!==r);return Ai(e)}function Bf(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jf(o,a)){let l=Mu(o,a);o=Ai(o,o.next),l=Ai(l,l.next),ar(o,t,e,n,i,s,0),ar(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function zf(r,t,e,n){const i=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=xu(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Yf(c))}i.sort(Hf);for(let s=0;s<i.length;s++)e=Gf(i[s],e);return e}function Hf(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Gf(r,t){const e=Vf(r,t);if(!e)return t;const n=Mu(e,r);return Ai(n,n.next),Ai(e,e.next)}function Vf(r,t){let e=t;const n=r.x,i=r.y;let s=-1/0,o;if(fs(r,e))return e;do{if(fs(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&vu(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);lr(e,r)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Wf(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Wf(r,t){return Se(r.prev,r,t.prev)<0&&Se(t.next,r,r.next)<0}function Xf(r,t,e,n){let i=r;do i.z===0&&(i.z=al(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,qf(i)}function qf(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function al(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Yf(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function vu(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Gs(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&vu(r,t,e,n,i,s,o,a)}function jf(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Kf(r,t)&&(lr(r,t)&&lr(t,r)&&Zf(r,t)&&(Se(r.prev,r,t.prev)||Se(r,t.prev,t))||fs(r,t)&&Se(r.prev,r,r.next)>0&&Se(t.prev,t,t.next)>0)}function Se(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function fs(r,t){return r.x===t.x&&r.y===t.y}function yu(r,t,e,n){const i=Xr(Se(r,t,e)),s=Xr(Se(r,t,n)),o=Xr(Se(e,n,r)),a=Xr(Se(e,n,t));return!!(i!==s&&o!==a||i===0&&Wr(r,e,t)||s===0&&Wr(r,n,t)||o===0&&Wr(e,r,n)||a===0&&Wr(e,t,n))}function Wr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Xr(r){return r>0?1:r<0?-1:0}function Kf(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&yu(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function lr(r,t){return Se(r.prev,r,r.next)<0?Se(r,t,r.next)>=0&&Se(r,r.prev,t)>=0:Se(r,t,r.prev)<0||Se(r,r.next,t)<0}function Zf(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Mu(r,t){const e=ll(r.i,r.x,r.y),n=ll(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function kc(r,t,e,n){const i=ll(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function cr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ll(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $f(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class Jf{static triangulate(t,e,n=2){return Uf(t,e,n)}}class Ks{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Ks.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Bc(t),zc(n,t);let o=t.length;e.forEach(Bc);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,zc(n,e[l]);const a=Jf.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Bc(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function zc(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class ee extends ne{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const y=p*d-o;for(let v=0;v<c;v++){const x=v*u-s;g.push(x,-y,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const v=y+c*p,x=y+c*(p+1),w=y+1+c*(p+1),A=y+1+c*p;f.push(v,x,A),f.push(x,w,A)}this.setIndex(f),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ll extends ne{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new R,g=new Q;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const y=p+m,v=y,x=y+n+1,w=y+n+2,A=y+1;a.push(v,x,A),a.push(x,w,A)}}this.setIndex(a),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ll(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Il extends ne{constructor(t=new _u([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ft(i,3)),this.setAttribute("normal",new Ft(s,3)),this.setAttribute("uv",new Ft(o,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;Ks.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];Ks.isClockWise(y)===!0&&(g[m]=y.reverse())}const _=Ks.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){const y=_[m],v=y[0]+u,x=y[1]+u,w=y[2]+u;n.push(v,x,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Qf(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const o=e[t.shapes[i]];n.push(o)}return new Il(n,t.curveSegments)}}function Qf(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class qn extends ne{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],v=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){const A=w/e;u.x=-t*Math.cos(i+A*s)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(i+A*s)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+x,1-v),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const v=h[p][y+1],x=h[p][y],w=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&f.push(v,x,A),(p!==n-1||l<Math.PI)&&f.push(x,w,A)}this.setIndex(f),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Kn extends ne{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ts extends ne{constructor(t=new mu(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,l=new R,c=new Q;let h=new R;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function _(){for(let v=0;v<e;v++)m(v);m(s===!1?e:0),y(),p()}function m(v){h=t.getPointAt(v/e,h);const x=o.normals[v],w=o.binormals[v];for(let A=0;A<=i;A++){const E=A/i*Math.PI*2,C=Math.sin(E),S=-Math.cos(E);l.x=S*x.x+C*w.x,l.y=S*x.y+C*w.y,l.z=S*x.z+C*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let x=1;x<=i;x++){const w=(i+1)*(v-1)+(x-1),A=(i+1)*v+(x-1),E=(i+1)*v+x,C=(i+1)*(v-1)+x;g.push(w,A,C),g.push(A,E,C)}}function y(){for(let v=0;v<=e;v++)for(let x=0;x<=i;x++)c.x=v/e,c.y=x/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ts(new ol[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class tp extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ut extends wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ln extends Ut{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ep extends wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class np extends wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function qr(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ip(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function sp(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Hc(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function Su(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class ur{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class rp extends ur{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jl:s=t,a=2*e-n;break;case Ql:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jl:o=t,l=2*n-e;break;case Ql:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let w=0;w!==a;++w)s[w]=p*o[h+w]+y*o[c+w]+v*o[l+w]+x*o[u+w];return s}}class op extends ur{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}}class ap extends ur{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class An{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qr(e,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qr(t.times,Array),values:qr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ap(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new op(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rp(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case er:e=this.InterpolantFactoryMethodDiscrete;break;case nr:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return nr;case this.InterpolantFactoryMethodSmooth:return To}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&ip(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===To,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=nr;class vs extends An{constructor(t,e,n){super(t,e,n)}}vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=er;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;class bu extends An{constructor(t,e,n,i){super(t,e,n,i)}}bu.prototype.ValueTypeName="color";class ps extends An{constructor(t,e,n,i){super(t,e,n,i)}}ps.prototype.ValueTypeName="number";class lp extends ur{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)on.slerpFlat(s,0,o,c-a,o,c,l);return s}}class ms extends An{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new lp(this.times,this.values,this.getValueSize(),t)}}ms.prototype.ValueTypeName="quaternion";ms.prototype.InterpolantFactoryMethodSmooth=void 0;class ys extends An{constructor(t,e,n){super(t,e,n)}}ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=er;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;class gs extends An{constructor(t,e,n,i){super(t,e,n,i)}}gs.prototype.ValueTypeName="vector";class cp{constructor(t="",e=-1,n=[],i=fd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(up(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(An.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=sp(l);l=Hc(l,1,h),c=Hc(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new ps(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const m=[],p=[];Su(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){const v=d[g];m.push(v.time),p.push(v.morphTarget===_?1:0)}i.push(new ps(".morphTargetInfluence["+_+"]",m,p))}l=f.length*o}else{const f=".bones["+e[u].name+"]";n(gs,f+".position",d,"pos",i),n(ms,f+".quaternion",d,"rot",i),n(gs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function hp(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ps;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return bu;case"quaternion":return ms;case"bool":case"boolean":return vs;case"string":return ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function up(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=hp(r.type);if(r.times===void 0){const e=[],n=[];Su(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const Zn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class dp{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const fp=new dp;class Ri{constructor(t){this.manager=t!==void 0?t:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Ri.DEFAULT_MATERIAL_NAME="__DEFAULT";const Wn={};class pp extends Error{constructor(t,e){super(t),this.response=e}}class Dl extends Ri{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=Zn.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Wn[t]!==void 0){Wn[t].push({onLoad:e,onProgress:n,onError:i});return}Wn[t]=[],Wn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Wn[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:x})=>{if(v)p.close();else{_+=x.byteLength;const w=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let A=0,E=h.length;A<E;A++){const C=h[A];C.onProgress&&C.onProgress(w)}p.enqueue(x),y()}},v=>{p.error(v)})}}});return new Response(m)}else throw new pp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Zn.add(`file:${t}`,c);const h=Wn[t];delete Wn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Wn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Wn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ki=new WeakMap;class mp extends Ri{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Zn.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=Ki.get(o);u===void 0&&(u=[],Ki.set(o,u)),u.push({onLoad:e,onError:i})}return o}const a=ir("img");function l(){h(),e&&e(this);const u=Ki.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Ki.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),Zn.remove(`image:${t}`);const d=Ki.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Ki.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Zn.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class gp extends Ri{constructor(t){super(t)}load(t,e,n,i){const s=this,o=new Tl,a=new Dl(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(t,function(l){let c;try{c=s.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:In,o.wrapT=c.wrapT!==void 0?c.wrapT:In,o.magFilter=c.magFilter!==void 0?c.magFilter:Ee,o.minFilter=c.minFilter!==void 0?c.minFilter:Ee,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=bn),c.mipmapCount===1&&(o.minFilter=Ee),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,e&&e(o,c)},n,i),o}}class Tu extends Ri{constructor(t){super(t)}load(t,e,n,i){const s=new Le,o=new mp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class dr extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wu extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ta=new Dt,Gc=new R,Vc=new R;class Nl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new El,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gc),Vc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vc),e.updateMatrixWorld(),ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ta,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ta)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class _p extends Nl{constructor(){super(new Ve(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=cs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ul extends dr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new _p}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Wc=new Dt,Ns=new R,ea=new R;class xp extends Nl{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ns.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ns),ea.copy(n.position),ea.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ea),n.updateMatrixWorld(),i.makeTranslation(-Ns.x,-Ns.y,-Ns.z),Wc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc,n.coordinateSystem,n.reversedDepth)}}class wi extends dr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class yo extends iu{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class vp extends Nl{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mo extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new vp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yp extends dr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Zs{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const na=new WeakMap;class Mp extends Ri{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Zn.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{if(na.has(o)===!0)i&&i(na.get(o)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(c),s.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Zn.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),na.set(l,c),Zn.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});Zn.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Sp extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Eu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Fl="\\[\\]\\.:\\/",bp=new RegExp("["+Fl+"]","g"),Ol="[^"+Fl+"]",Tp="[^"+Fl.replace("\\.","")+"]",wp=/((?:WC+[\/:])*)/.source.replace("WC",Ol),Ep=/(WCOD+)?/.source.replace("WCOD",Tp),Ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),Rp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),Cp=new RegExp("^"+wp+Ep+Ap+Rp+"$"),Pp=["material","materials","bones","map"];class Lp{constructor(t,e,n){const i=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class le{constructor(t,e,n){this.path=e,this.parsedPath=n||le.parseTrackName(e),this.node=le.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new le.Composite(t,e,n):new le(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bp,"")}static parseTrackName(t){const e=Cp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Pp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=le.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}le.Composite=Lp;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Xc(r,t,e,n){const i=Ip(n);switch(e){case Wh:return r*t;case _l:return r*t/i.components*i.byteLength;case xl:return r*t/i.components*i.byteLength;case qh:return r*t*2/i.components*i.byteLength;case vl:return r*t*2/i.components*i.byteLength;case Xh:return r*t*3/i.components*i.byteLength;case mn:return r*t*4/i.components*i.byteLength;case yl:return r*t*4/i.components*i.byteLength;case to:case eo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ca:case La:return Math.max(r,16)*Math.max(t,8)/4;case Ra:case Pa:return Math.max(r,8)*Math.max(t,8)/2;case Ia:case Da:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Na:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ka:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case za:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case qa:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ja:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ka:case Za:case $a:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ja:case Qa:return Math.ceil(r/4)*Math.ceil(t/4)*8;case tl:case el:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ip(r){switch(r){case Un:case zh:return{byteLength:1,components:1};case $s:case Hh:case an:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Ei:case pl:case Ke:return{byteLength:4,components:1};case Gh:case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fl);function Au(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Dp(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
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
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lm=`PhysicalMaterial material;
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
#endif`,Im=`struct PhysicalMaterial {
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
}`,Dm=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n0=`#ifdef USE_NORMALMAP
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
#endif`,i0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
}`,H0=`#define DISTANCE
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
}`,G0=`#define DISTANCE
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`uniform float scale;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,j0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,Z0=`#define LAMBERT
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
}`,$0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,Q0=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,eg=`#define PHONG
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
}`,ng=`#define PHONG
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
}`,ig=`#define STANDARD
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
}`,sg=`#define STANDARD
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
}`,rg=`#define TOON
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
}`,og=`#define TOON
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
}`,ag=`uniform float size;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 color;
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
}`,ug=`uniform float rotation;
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
}`,dg=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Np,alphahash_pars_fragment:Up,alphamap_fragment:Fp,alphamap_pars_fragment:Op,alphatest_fragment:kp,alphatest_pars_fragment:Bp,aomap_fragment:zp,aomap_pars_fragment:Hp,batching_pars_vertex:Gp,batching_vertex:Vp,begin_vertex:Wp,beginnormal_vertex:Xp,bsdfs:qp,iridescence_fragment:Yp,bumpmap_pars_fragment:jp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Jp,color_fragment:Qp,color_pars_fragment:tm,color_pars_vertex:em,color_vertex:nm,common:im,cube_uv_reflection_fragment:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:om,displacementmap_vertex:am,emissivemap_fragment:lm,emissivemap_pars_fragment:cm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:dm,envmap_common_pars_fragment:fm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:Em,envmap_vertex:gm,fog_vertex:_m,fog_pars_vertex:xm,fog_fragment:vm,fog_pars_fragment:ym,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:bm,lights_lambert_pars_fragment:Tm,lights_pars_begin:wm,lights_toon_fragment:Am,lights_toon_pars_fragment:Rm,lights_phong_fragment:Cm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Lm,lights_physical_pars_fragment:Im,lights_fragment_begin:Dm,lights_fragment_maps:Nm,lights_fragment_end:Um,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Bm,map_fragment:zm,map_pars_fragment:Hm,map_particle_fragment:Gm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:qm,morphcolor_vertex:Ym,morphnormal_vertex:jm,morphtarget_pars_vertex:Km,morphtarget_vertex:Zm,normal_fragment_begin:$m,normal_fragment_maps:Jm,normal_pars_fragment:Qm,normal_pars_vertex:t0,normal_vertex:e0,normalmap_pars_fragment:n0,clearcoat_normal_fragment_begin:i0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:o0,opaque_fragment:a0,packing:l0,premultiplied_alpha_fragment:c0,project_vertex:h0,dithering_fragment:u0,dithering_pars_fragment:d0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:m0,shadowmap_pars_vertex:g0,shadowmap_vertex:_0,shadowmask_pars_fragment:x0,skinbase_vertex:v0,skinning_pars_vertex:y0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:b0,specularmap_pars_fragment:T0,tonemapping_fragment:w0,tonemapping_pars_fragment:E0,transmission_fragment:A0,transmission_pars_fragment:R0,uv_pars_fragment:C0,uv_pars_vertex:P0,uv_vertex:L0,worldpos_vertex:I0,background_vert:D0,background_frag:N0,backgroundCube_vert:U0,backgroundCube_frag:F0,cube_vert:O0,cube_frag:k0,depth_vert:B0,depth_frag:z0,distanceRGBA_vert:H0,distanceRGBA_frag:G0,equirect_vert:V0,equirect_frag:W0,linedashed_vert:X0,linedashed_frag:q0,meshbasic_vert:Y0,meshbasic_frag:j0,meshlambert_vert:K0,meshlambert_frag:Z0,meshmatcap_vert:$0,meshmatcap_frag:J0,meshnormal_vert:Q0,meshnormal_frag:tg,meshphong_vert:eg,meshphong_frag:ng,meshphysical_vert:ig,meshphysical_frag:sg,meshtoon_vert:rg,meshtoon_frag:og,points_vert:ag,points_frag:lg,shadow_vert:cg,shadow_frag:hg,sprite_vert:ug,sprite_frag:dg},ct={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Ln={basic:{uniforms:je([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:je([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new lt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:je([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:je([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:je([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new lt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:je([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:je([ct.points,ct.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:je([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:je([ct.common,ct.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:je([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:je([ct.sprite,ct.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:je([ct.common,ct.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:je([ct.lights,ct.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Ln.physical={uniforms:je([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Yr={r:0,b:0,g:0},_i=new Ge,fg=new Dt;function pg(r,t,e,n,i,s,o){const a=new lt(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const w=g(v);w===null?p(a,l):w&&w.isColor&&(p(w,1),x=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,x){const w=g(x);w&&(w.isCubeTexture||w.mapping===_o)?(h===void 0&&(h=new Z(new Fe(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:hs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),_i.copy(x.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(_i)),h.material.toneMapped=Kt.getTransfer(w.colorSpace)!==oe,(u!==w||d!==w.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Z(new ee(2,2),new We({name:"BackgroundMaterial",uniforms:hs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(w.colorSpace)!==oe,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,x){v.getRGB(Yr,nu(r)),n.buffers.color.setClear(Yr.r,Yr.g,Yr.b,x,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:_,addToRenderList:m,dispose:y}}function mg(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(M,P,D,U,k){let z=!1;const H=u(U,D,P);s!==H&&(s=H,c(s.object)),z=f(M,U,D,k),z&&g(M,U,D,k),k!==null&&t.update(k,r.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(M,P,D,U),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,P,D){const U=D.wireframe===!0;let k=n[M.id];k===void 0&&(k={},n[M.id]=k);let z=k[P.id];z===void 0&&(z={},k[P.id]=z);let H=z[U];return H===void 0&&(H=d(l()),z[U]=H),H}function d(M){const P=[],D=[],U=[];for(let k=0;k<e;k++)P[k]=0,D[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:U,object:M,attributes:{},index:null}}function f(M,P,D,U){const k=s.attributes,z=P.attributes;let H=0;const j=D.getAttributes();for(const W in j)if(j[W].location>=0){const at=k[W];let yt=z[W];if(yt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),at===void 0||at.attribute!==yt||yt&&at.data!==yt.data)return!0;H++}return s.attributesNum!==H||s.index!==U}function g(M,P,D,U){const k={},z=P.attributes;let H=0;const j=D.getAttributes();for(const W in j)if(j[W].location>=0){let at=z[W];at===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(at=M.instanceColor));const yt={};yt.attribute=at,at&&at.data&&(yt.data=at.data),k[W]=yt,H++}s.attributes=k,s.attributesNum=H,s.index=U}function _(){const M=s.newAttributes;for(let P=0,D=M.length;P<D;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){const D=s.newAttributes,U=s.enabledAttributes,k=s.attributeDivisors;D[M]=1,U[M]===0&&(r.enableVertexAttribArray(M),U[M]=1),k[M]!==P&&(r.vertexAttribDivisor(M,P),k[M]=P)}function y(){const M=s.newAttributes,P=s.enabledAttributes;for(let D=0,U=P.length;D<U;D++)P[D]!==M[D]&&(r.disableVertexAttribArray(D),P[D]=0)}function v(M,P,D,U,k,z,H){H===!0?r.vertexAttribIPointer(M,P,D,k,z):r.vertexAttribPointer(M,P,D,U,k,z)}function x(M,P,D,U){_();const k=U.attributes,z=D.getAttributes(),H=P.defaultAttributeValues;for(const j in z){const W=z[j];if(W.location>=0){let st=k[j];if(st===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),st!==void 0){const at=st.normalized,yt=st.itemSize,Rt=t.get(st);if(Rt===void 0)continue;const Xt=Rt.buffer,re=Rt.type,Qt=Rt.bytesPerElement,X=re===r.INT||re===r.UNSIGNED_INT||st.gpuType===pl;if(st.isInterleavedBufferAttribute){const $=st.data,mt=$.stride,Nt=st.offset;if($.isInstancedInterleavedBuffer){for(let wt=0;wt<W.locationSize;wt++)p(W.location+wt,$.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let wt=0;wt<W.locationSize;wt++)m(W.location+wt);r.bindBuffer(r.ARRAY_BUFFER,Xt);for(let wt=0;wt<W.locationSize;wt++)v(W.location+wt,yt/W.locationSize,re,at,mt*Qt,(Nt+yt/W.locationSize*wt)*Qt,X)}else{if(st.isInstancedBufferAttribute){for(let $=0;$<W.locationSize;$++)p(W.location+$,st.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let $=0;$<W.locationSize;$++)m(W.location+$);r.bindBuffer(r.ARRAY_BUFFER,Xt);for(let $=0;$<W.locationSize;$++)v(W.location+$,yt/W.locationSize,re,at,yt*Qt,yt/W.locationSize*$*Qt,X)}}else if(H!==void 0){const at=H[j];if(at!==void 0)switch(at.length){case 2:r.vertexAttrib2fv(W.location,at);break;case 3:r.vertexAttrib3fv(W.location,at);break;case 4:r.vertexAttrib4fv(W.location,at);break;default:r.vertexAttrib1fv(W.location,at)}}}}y()}function w(){C();for(const M in n){const P=n[M];for(const D in P){const U=P[D];for(const k in U)h(U[k].object),delete U[k];delete P[D]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const D in P){const U=P[D];for(const k in U)h(U[k].object),delete U[k];delete P[D]}delete n[M.id]}function E(M){for(const P in n){const D=n[P];if(D[M.id]===void 0)continue;const U=D[M.id];for(const k in U)h(U[k].object),delete U[k];delete D[M.id]}}function C(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function gg(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _g(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==mn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===an&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Un&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ke&&!C)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:w,maxSamples:A}}function xg(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new yi,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const y=s?0:n,v=y*4;let x=p.clippingState||null;l.value=x,x=h(g,d,v,f);for(let w=0;w!==v;++w)x[w]=e[w];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function vg(r){let t=new WeakMap;function e(o,a){return a===Ea?o.mapping=as:a===Aa&&(o.mapping=ls),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ea||a===Aa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new pf(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const es=4,qc=[.125,.215,.35,.446,.526,.582],bi=20,ia=new yo,Yc=new lt;let sa=null,ra=0,oa=0,aa=!1;const Mi=(1+Math.sqrt(5))/2,Zi=1/Mi,jc=[new R(-Mi,Zi,0),new R(Mi,Zi,0),new R(-Zi,0,Mi),new R(Zi,0,Mi),new R(0,Mi,-Zi),new R(0,Mi,Zi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],yg=new R;class cl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:o=256,position:a=yg}=s;sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sa,ra,oa),this._renderer.xr.enabled=aa,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===as||t.mapping===ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ee,minFilter:Ee,generateMipmaps:!1,type:an,format:mn,colorSpace:Xe,depthBuffer:!1},i=Kc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mg(s)),this._blurMaterial=Sg(s,t,e)}return i}_compileMaterial(t){const e=new Z(this._lodPlanes[0],t);this._renderer.compile(e,ia)}_sceneToCubeUV(t,e,n,i,s){const l=new Ve(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Yc),u.toneMapping=ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const _=new Pe({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),m=new Z(new Fe,_);let p=!1;const y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,p=!0):(_.color.copy(Yc),p=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));const w=this._cubeSize;jr(i,x*w,v>2?w:0,w,w),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===as||t.mapping===ls;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$c()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zc());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Z(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;jr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ia)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=jc[(i-s-1)%jc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Z(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*bi-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):bi;m>bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const p=[];let y=0;for(let E=0;E<bi;++E){const C=E/_,S=Math.exp(-C*C/2);p.push(S),E===0?y+=S:E<m&&(y+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const x=this._sizeLods[i],w=3*x*(i>v-es?i-v+es:0),A=4*(this._cubeSize-x);jr(e,w,A,3*x,2*x),l.setRenderTarget(e),l.render(u,ia)}}function Mg(r){const t=[],e=[],n=[];let i=r;const s=r-es+1+qc.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-es?l=qc[o-r+es-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),v=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){const E=A%3*2/3-1,C=A>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];y.set(S,_*g*A),v.set(d,m*g*A);const M=[A,A,A,A,A,A];x.set(M,p*g*A)}const w=new ne;w.setAttribute("position",new xe(y,_)),w.setAttribute("uv",new xe(v,m)),w.setAttribute("faceIndex",new xe(x,p)),t.push(w),i>es&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kc(r,t,e){const n=new Tn(r,t,e);return n.texture.mapping=_o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Sg(r,t,e){const n=new Float32Array(bi),i=new R(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:kl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Zc(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function $c(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function bg(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ea||l===Aa,h=l===as||l===ls;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new cl(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new cl(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Tg(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wg(r,t,e,n){const i={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let v=0,x=y.length;v<x;v+=3){const w=y[v+0],A=y[v+1],E=y[v+2];d.push(w,A,A,E,E,w)}}else if(g!==void 0){const y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){const w=v+0,A=v+1,E=v+2;d.push(w,A,A,E,E,w)}}else return;const m=new(Zh(d)?eu:tu)(d,1);m.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Eg(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ag(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Rg(r,t,e){const n=new WeakMap,i=new ie;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let w=a.attributes.position.count*x,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const E=new Float32Array(w*A*4*u),C=new $h(E,w,A,u);C.type=Ke,C.needsUpdate=!0;const S=x*4;for(let P=0;P<u;P++){const D=p[P],U=y[P],k=v[P],z=w*A*4*P;for(let H=0;H<D.count;H++){const j=H*S;g===!0&&(i.fromBufferAttribute(D,H),E[z+j+0]=i.x,E[z+j+1]=i.y,E[z+j+2]=i.z,E[z+j+3]=0),_===!0&&(i.fromBufferAttribute(U,H),E[z+j+4]=i.x,E[z+j+5]=i.y,E[z+j+6]=i.z,E[z+j+7]=0),m===!0&&(i.fromBufferAttribute(k,H),E[z+j+8]=i.x,E[z+j+9]=i.y,E[z+j+10]=i.z,E[z+j+11]=k.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new Q(w,A)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Cg(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Ru=new Le,Jc=new hu(1,1),Cu=new $h,Pu=new jd,Lu=new su,Qc=[],th=[],eh=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function Ms(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Qc[i];if(s===void 0&&(s=new Float32Array(i),Qc[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ie(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function De(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Mo(r,t){let e=th[t];e===void 0&&(e=new Int32Array(t),th[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Pg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Lg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2fv(this.addr,t),De(e,t)}}function Ig(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;r.uniform3fv(this.addr,t),De(e,t)}}function Dg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4fv(this.addr,t),De(e,t)}}function Ng(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;ih.set(n),r.uniformMatrix2fv(this.addr,!1,ih),De(e,n)}}function Ug(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;nh.set(n),r.uniformMatrix3fv(this.addr,!1,nh),De(e,n)}}function Fg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;eh.set(n),r.uniformMatrix4fv(this.addr,!1,eh),De(e,n)}}function Og(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function kg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2iv(this.addr,t),De(e,t)}}function Bg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;r.uniform3iv(this.addr,t),De(e,t)}}function zg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4iv(this.addr,t),De(e,t)}}function Hg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Gg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2uiv(this.addr,t),De(e,t)}}function Vg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;r.uniform3uiv(this.addr,t),De(e,t)}}function Wg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4uiv(this.addr,t),De(e,t)}}function Xg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Jc.compareFunction=Kh,s=Jc):s=Ru,e.setTexture2D(t||s,i)}function qg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Pu,i)}function Yg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Lu,i)}function jg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Cu,i)}function Kg(r){switch(r){case 5126:return Pg;case 35664:return Lg;case 35665:return Ig;case 35666:return Dg;case 35674:return Ng;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return kg;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return Hg;case 36294:return Gg;case 36295:return Vg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return jg}}function Zg(r,t){r.uniform1fv(this.addr,t)}function $g(r,t){const e=Ms(t,this.size,2);r.uniform2fv(this.addr,e)}function Jg(r,t){const e=Ms(t,this.size,3);r.uniform3fv(this.addr,e)}function Qg(r,t){const e=Ms(t,this.size,4);r.uniform4fv(this.addr,e)}function t_(r,t){const e=Ms(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function e_(r,t){const e=Ms(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function n_(r,t){const e=Ms(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function i_(r,t){r.uniform1iv(this.addr,t)}function s_(r,t){r.uniform2iv(this.addr,t)}function r_(r,t){r.uniform3iv(this.addr,t)}function o_(r,t){r.uniform4iv(this.addr,t)}function a_(r,t){r.uniform1uiv(this.addr,t)}function l_(r,t){r.uniform2uiv(this.addr,t)}function c_(r,t){r.uniform3uiv(this.addr,t)}function h_(r,t){r.uniform4uiv(this.addr,t)}function u_(r,t,e){const n=this.cache,i=t.length,s=Mo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Ru,s[o])}function d_(r,t,e){const n=this.cache,i=t.length,s=Mo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Pu,s[o])}function f_(r,t,e){const n=this.cache,i=t.length,s=Mo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Lu,s[o])}function p_(r,t,e){const n=this.cache,i=t.length,s=Mo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Cu,s[o])}function m_(r){switch(r){case 5126:return Zg;case 35664:return $g;case 35665:return Jg;case 35666:return Qg;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}class g_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kg(e.type)}}class __{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m_(e.type)}}class x_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const la=/(\w+)(\])?(\[|\.)?/g;function sh(r,t){r.seq.push(t),r.map[t.id]=t}function v_(r,t,e){const n=r.name,i=n.length;for(la.lastIndex=0;;){const s=la.exec(n),o=la.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){sh(e,c===void 0?new g_(a,r,t):new __(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new x_(a),sh(e,u)),e=u}}}class ro{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);v_(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function rh(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const y_=37297;let M_=0;function S_(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const oh=new Ht;function b_(r){Kt._getMatrix(oh,Kt.workingColorSpace,r);const t=`mat3( ${oh.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(r)){case lo:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ah(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+S_(r.getShaderSource(t),a)}else return s}function T_(r,t){const e=b_(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function w_(r,t){let e;switch(t){case Ih:e="Linear";break;case Dh:e="Reinhard";break;case Nh:e="Cineon";break;case go:e="ACESFilmic";break;case Fh:e="AgX";break;case Oh:e="Neutral";break;case Uh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Kr=new R;function E_(){Kt.getLuminanceCoefficients(Kr);const r=Kr.x.toFixed(4),t=Kr.y.toFixed(4),e=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function R_(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C_(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Vs(r){return r!==""}function lh(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ch(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(r){return r.replace(P_,I_)}const L_=new Map;function I_(r,t){let e=Vt[t];if(e===void 0){const n=L_.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hl(e)}const D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(r){return r.replace(D_,N_)}function N_(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function uh(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function U_(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function F_(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case as:case ls:t="ENVMAP_TYPE_CUBE";break;case _o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function O_(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===ls&&(t="ENVMAP_MODE_REFRACTION"),t}function k_(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Lh:t="ENVMAP_BLENDING_MULTIPLY";break;case hd:t="ENVMAP_BLENDING_MIX";break;case ud:t="ENVMAP_BLENDING_ADD";break}return t}function B_(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function z_(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=U_(e),c=F_(e),h=O_(e),u=k_(e),d=B_(e),f=A_(e),g=R_(s),_=i.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),p.length>0&&(p+=`
`)):(m=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),p=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Vt.tonemapping_pars_fragment:"",e.toneMapping!==ci?w_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,T_("linearToOutputTexel",e.outputColorSpace),E_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vs).join(`
`)),o=hl(o),o=lh(o,e),o=ch(o,e),a=hl(a),a=lh(a,e),a=ch(a,e),o=hh(o),a=hh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=y+m+o,x=y+p+a,w=rh(i,i.VERTEX_SHADER,v),A=rh(i,i.FRAGMENT_SHADER,x);i.attachShader(_,w),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(P){if(r.debug.checkShaderErrors){const D=i.getProgramInfoLog(_)||"",U=i.getShaderInfoLog(w)||"",k=i.getShaderInfoLog(A)||"",z=D.trim(),H=U.trim(),j=k.trim();let W=!0,st=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,w,A);else{const at=ah(i,w,"vertex"),yt=ah(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+at+`
`+yt)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(H===""||j==="")&&(st=!1);st&&(P.diagnostics={runnable:W,programLog:z,vertexShader:{log:H,prefix:m},fragmentShader:{log:j,prefix:p}})}i.deleteShader(w),i.deleteShader(A),C=new ro(i,_),S=C_(i,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,y_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let H_=0;class G_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new V_(t),e.set(t,n)),n}}class V_{constructor(t){this.id=H_++,this.code=t,this.usedTimes=0}}function W_(r,t,e,n,i,s,o){const a=new Jh,l=new G_,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,D,U){const k=D.fog,z=U.geometry,H=S.isMeshStandardMaterial?D.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),W=j&&j.mapping===_o?j.image.height:null,st=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const at=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,yt=at!==void 0?at.length:0;let Rt=0;z.morphAttributes.position!==void 0&&(Rt=1),z.morphAttributes.normal!==void 0&&(Rt=2),z.morphAttributes.color!==void 0&&(Rt=3);let Xt,re,Qt,X;if(st){const se=Ln[st];Xt=se.vertexShader,re=se.fragmentShader}else Xt=S.vertexShader,re=S.fragmentShader,l.update(S),Qt=l.getVertexShaderID(S),X=l.getFragmentShaderID(S);const $=r.getRenderTarget(),mt=r.state.buffers.depth.getReversed(),Nt=U.isInstancedMesh===!0,wt=U.isBatchedMesh===!0,Zt=!!S.map,Be=!!S.matcap,I=!!j,ge=!!S.aoMap,kt=!!S.lightMap,Lt=!!S.bumpMap,xt=!!S.normalMap,_e=!!S.displacementMap,vt=!!S.emissiveMap,Gt=!!S.metalnessMap,Ne=!!S.roughnessMap,we=S.anisotropy>0,L=S.clearcoat>0,b=S.dispersion>0,B=S.iridescence>0,Y=S.sheen>0,J=S.transmission>0,q=we&&!!S.anisotropyMap,Tt=L&&!!S.clearcoatMap,rt=L&&!!S.clearcoatNormalMap,Mt=L&&!!S.clearcoatRoughnessMap,St=B&&!!S.iridescenceMap,nt=B&&!!S.iridescenceThicknessMap,dt=Y&&!!S.sheenColorMap,Pt=Y&&!!S.sheenRoughnessMap,bt=!!S.specularMap,ht=!!S.specularColorMap,Bt=!!S.specularIntensityMap,N=J&&!!S.transmissionMap,it=J&&!!S.thicknessMap,ot=!!S.gradientMap,pt=!!S.alphaMap,tt=S.alphaTest>0,K=!!S.alphaHash,_t=!!S.extensions;let Ot=ci;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ot=r.toneMapping);const de={shaderID:st,shaderType:S.type,shaderName:S.name,vertexShader:Xt,fragmentShader:re,defines:S.defines,customVertexShaderID:Qt,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:wt,batchingColor:wt&&U._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&U.instanceColor!==null,instancingMorph:Nt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?r.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Xe,alphaToCoverage:!!S.alphaToCoverage,map:Zt,matcap:Be,envMap:I,envMapMode:I&&j.mapping,envMapCubeUVHeight:W,aoMap:ge,lightMap:kt,bumpMap:Lt,normalMap:xt,displacementMap:d&&_e,emissiveMap:vt,normalMapObjectSpace:xt&&S.normalMapType===_d,normalMapTangentSpace:xt&&S.normalMapType===jh,metalnessMap:Gt,roughnessMap:Ne,anisotropy:we,anisotropyMap:q,clearcoat:L,clearcoatMap:Tt,clearcoatNormalMap:rt,clearcoatRoughnessMap:Mt,dispersion:b,iridescence:B,iridescenceMap:St,iridescenceThicknessMap:nt,sheen:Y,sheenColorMap:dt,sheenRoughnessMap:Pt,specularMap:bt,specularColorMap:ht,specularIntensityMap:Bt,transmission:J,transmissionMap:N,thicknessMap:it,gradientMap:ot,opaque:S.transparent===!1&&S.blending===ns&&S.alphaToCoverage===!1,alphaMap:pt,alphaTest:tt,alphaHash:K,combine:S.combine,mapUv:Zt&&_(S.map.channel),aoMapUv:ge&&_(S.aoMap.channel),lightMapUv:kt&&_(S.lightMap.channel),bumpMapUv:Lt&&_(S.bumpMap.channel),normalMapUv:xt&&_(S.normalMap.channel),displacementMapUv:_e&&_(S.displacementMap.channel),emissiveMapUv:vt&&_(S.emissiveMap.channel),metalnessMapUv:Gt&&_(S.metalnessMap.channel),roughnessMapUv:Ne&&_(S.roughnessMap.channel),anisotropyMapUv:q&&_(S.anisotropyMap.channel),clearcoatMapUv:Tt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:rt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&_(S.sheenRoughnessMap.channel),specularMapUv:bt&&_(S.specularMap.channel),specularColorMapUv:ht&&_(S.specularColorMap.channel),specularIntensityMapUv:Bt&&_(S.specularIntensityMap.channel),transmissionMapUv:N&&_(S.transmissionMap.channel),thicknessMapUv:it&&_(S.thicknessMap.channel),alphaMapUv:pt&&_(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(xt||we),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Zt||pt),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Zt&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===oe,decodeVideoTextureEmissive:vt&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===oe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Jt,flipSided:S.side===Ze,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:_t&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&S.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(y(M,S),v(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const M=g[S.type];let P;if(M){const D=Ln[M];P=rr.clone(D.uniforms)}else P=S.uniforms;return P}function w(S,M){let P;for(let D=0,U=h.length;D<U;D++){const k=h[D];if(k.cacheKey===M){P=k,++P.usedTimes;break}}return P===void 0&&(P=new z_(r,M,S,s),h.push(P)),P}function A(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:w,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:C}}function X_(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function q_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function dh(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function fh(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||q_),n.length>1&&n.sort(d||dh),i.length>1&&i.sort(d||dh)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Y_(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new fh,r.set(n,[o])):i>=s.length?(o=new fh,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function j_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new lt};break;case"SpotLight":e={position:new R,direction:new R,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":e={color:new lt,position:new R,halfWidth:new R,halfHeight:new R};break}return r[t.id]=e,e}}}function K_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Z_=0;function $_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function J_(r){const t=new j_,e=K_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,s=new Dt,o=new Dt;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,v=0,x=0,w=0,A=0,E=0;c.sort($_);for(let S=0,M=c.length;S<M;S++){const P=c[S],D=P.color,U=P.intensity,k=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=D.r*U,u+=D.g*U,d+=D.b*U;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],U);E++}else if(P.isDirectionalLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=H,f++}else if(P.isSpotLight){const H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(D).multiplyScalar(U),H.distance=k,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[_]=H;const j=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,j.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=j.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=z,x++}_++}else if(P.isRectAreaLight){const H=t.get(P);H.color.copy(D).multiplyScalar(U),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=H,m++}else if(P.isPointLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const j=P.shadow,W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=H,g++}else if(P.isHemisphereLight){const H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(U),H.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[p]=H,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==w||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,C.directionalLength=f,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=w,C.numLightProbes=E,n.version=Z_++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const v=c[p];if(v.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(v.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function ph(r){const t=new J_(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Q_(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new ph(r),t.set(i,[a])):s>=o.length?(a=new ph(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
}`;function nx(r,t,e){let n=new El;const i=new Q,s=new Q,o=new ie,a=new ep({depthPacking:gd}),l=new np,c={},h=e.maxTextureSize,u={[Qn]:Ze,[Ze]:Qn,[Jt]:Jt},d=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ne;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Z(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let p=this.type;this.render=function(A,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=r.getRenderTarget(),M=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),D=r.state;D.setBlending($n),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=p!==Xn&&this.type===Xn,k=p===Xn&&this.type!==Xn;for(let z=0,H=A.length;z<H;z++){const j=A[z],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const st=W.getFrameExtents();if(i.multiply(st),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/st.x),i.x=s.x*st.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/st.y),i.y=s.y*st.y,W.mapSize.y=s.y)),W.map===null||U===!0||k===!0){const yt=this.type!==Xn?{minFilter:ke,magFilter:ke}:{};W.map!==null&&W.map.dispose(),W.map=new Tn(i.x,i.y,yt),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const at=W.getViewportCount();for(let yt=0;yt<at;yt++){const Rt=W.getViewport(yt);o.set(s.x*Rt.x,s.y*Rt.y,s.x*Rt.z,s.y*Rt.w),D.viewport(o),W.updateMatrices(j,yt),n=W.getFrustum(),x(E,C,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Xn&&y(W,C),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,M,P)};function y(A,E){const C=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Tn(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(E,null,C,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(E,null,C,f,_,null)}function v(A,E,C,S){let M=null;const P=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?l:a,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const D=M.uuid,U=E.uuid;let k=c[D];k===void 0&&(k={},c[D]=k);let z=k[U];z===void 0&&(z=M.clone(),k[U]=z,E.addEventListener("dispose",w)),M=z}if(M.visible=E.visible,M.wireframe=E.wireframe,S===Xn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const D=r.properties.get(M);D.light=C}return M}function x(A,E,C,S,M){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Xn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const U=t.update(A),k=A.material;if(Array.isArray(k)){const z=U.groups;for(let H=0,j=z.length;H<j;H++){const W=z[H],st=k[W.materialIndex];if(st&&st.visible){const at=v(A,st,S,M);A.onBeforeShadow(r,A,E,C,U,at,W),r.renderBufferDirect(C,null,U,at,A,W),A.onAfterShadow(r,A,E,C,U,at,W)}}}else if(k.visible){const z=v(A,k,S,M);A.onBeforeShadow(r,A,E,C,U,z,null),r.renderBufferDirect(C,null,U,z,A,null),A.onAfterShadow(r,A,E,C,U,z,null)}}const D=A.children;for(let U=0,k=D.length;U<k;U++)x(D[U],E,C,S,M)}function w(A){A.target.removeEventListener("dispose",w);for(const C in c){const S=c[C],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const ix={[va]:ya,[Ma]:Ta,[Sa]:wa,[os]:ba,[ya]:va,[Ta]:Ma,[wa]:Sa,[ba]:os};function sx(r,t){function e(){let N=!1;const it=new ie;let ot=null;const pt=new ie(0,0,0,0);return{setMask:function(tt){ot!==tt&&!N&&(r.colorMask(tt,tt,tt,tt),ot=tt)},setLocked:function(tt){N=tt},setClear:function(tt,K,_t,Ot,de){de===!0&&(tt*=Ot,K*=Ot,_t*=Ot),it.set(tt,K,_t,Ot),pt.equals(it)===!1&&(r.clearColor(tt,K,_t,Ot),pt.copy(it))},reset:function(){N=!1,ot=null,pt.set(-1,0,0,0)}}}function n(){let N=!1,it=!1,ot=null,pt=null,tt=null;return{setReversed:function(K){if(it!==K){const _t=t.get("EXT_clip_control");K?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),it=K;const Ot=tt;tt=null,this.setClear(Ot)}},getReversed:function(){return it},setTest:function(K){K?$(r.DEPTH_TEST):mt(r.DEPTH_TEST)},setMask:function(K){ot!==K&&!N&&(r.depthMask(K),ot=K)},setFunc:function(K){if(it&&(K=ix[K]),pt!==K){switch(K){case va:r.depthFunc(r.NEVER);break;case ya:r.depthFunc(r.ALWAYS);break;case Ma:r.depthFunc(r.LESS);break;case os:r.depthFunc(r.LEQUAL);break;case Sa:r.depthFunc(r.EQUAL);break;case ba:r.depthFunc(r.GEQUAL);break;case Ta:r.depthFunc(r.GREATER);break;case wa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}pt=K}},setLocked:function(K){N=K},setClear:function(K){tt!==K&&(it&&(K=1-K),r.clearDepth(K),tt=K)},reset:function(){N=!1,ot=null,pt=null,tt=null,it=!1}}}function i(){let N=!1,it=null,ot=null,pt=null,tt=null,K=null,_t=null,Ot=null,de=null;return{setTest:function(se){N||(se?$(r.STENCIL_TEST):mt(r.STENCIL_TEST))},setMask:function(se){it!==se&&!N&&(r.stencilMask(se),it=se)},setFunc:function(se,kn,Rn){(ot!==se||pt!==kn||tt!==Rn)&&(r.stencilFunc(se,kn,Rn),ot=se,pt=kn,tt=Rn)},setOp:function(se,kn,Rn){(K!==se||_t!==kn||Ot!==Rn)&&(r.stencilOp(se,kn,Rn),K=se,_t=kn,Ot=Rn)},setLocked:function(se){N=se},setClear:function(se){de!==se&&(r.clearStencil(se),de=se)},reset:function(){N=!1,it=null,ot=null,pt=null,tt=null,K=null,_t=null,Ot=null,de=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,v=null,x=null,w=null,A=null,E=new lt(0,0,0),C=0,S=!1,M=null,P=null,D=null,U=null,k=null;const z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,j=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=j>=2);let st=null,at={};const yt=r.getParameter(r.SCISSOR_BOX),Rt=r.getParameter(r.VIEWPORT),Xt=new ie().fromArray(yt),re=new ie().fromArray(Rt);function Qt(N,it,ot,pt){const tt=new Uint8Array(4),K=r.createTexture();r.bindTexture(N,K),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let _t=0;_t<ot;_t++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(it,0,r.RGBA,1,1,pt,0,r.RGBA,r.UNSIGNED_BYTE,tt):r.texImage2D(it+_t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,tt);return K}const X={};X[r.TEXTURE_2D]=Qt(r.TEXTURE_2D,r.TEXTURE_2D,1),X[r.TEXTURE_CUBE_MAP]=Qt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[r.TEXTURE_2D_ARRAY]=Qt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),X[r.TEXTURE_3D]=Qt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(r.DEPTH_TEST),o.setFunc(os),Lt(!1),xt(Yl),$(r.CULL_FACE),ge($n);function $(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function mt(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Nt(N,it){return u[N]!==it?(r.bindFramebuffer(N,it),u[N]=it,N===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=it),N===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=it),!0):!1}function wt(N,it){let ot=f,pt=!1;if(N){ot=d.get(it),ot===void 0&&(ot=[],d.set(it,ot));const tt=N.textures;if(ot.length!==tt.length||ot[0]!==r.COLOR_ATTACHMENT0){for(let K=0,_t=tt.length;K<_t;K++)ot[K]=r.COLOR_ATTACHMENT0+K;ot.length=tt.length,pt=!0}}else ot[0]!==r.BACK&&(ot[0]=r.BACK,pt=!0);pt&&r.drawBuffers(ot)}function Zt(N){return g!==N?(r.useProgram(N),g=N,!0):!1}const Be={[Si]:r.FUNC_ADD,[Yu]:r.FUNC_SUBTRACT,[ju]:r.FUNC_REVERSE_SUBTRACT};Be[Ku]=r.MIN,Be[Zu]=r.MAX;const I={[$u]:r.ZERO,[Ju]:r.ONE,[Qu]:r.SRC_COLOR,[_a]:r.SRC_ALPHA,[rd]:r.SRC_ALPHA_SATURATE,[id]:r.DST_COLOR,[ed]:r.DST_ALPHA,[td]:r.ONE_MINUS_SRC_COLOR,[xa]:r.ONE_MINUS_SRC_ALPHA,[sd]:r.ONE_MINUS_DST_COLOR,[nd]:r.ONE_MINUS_DST_ALPHA,[od]:r.CONSTANT_COLOR,[ad]:r.ONE_MINUS_CONSTANT_COLOR,[ld]:r.CONSTANT_ALPHA,[cd]:r.ONE_MINUS_CONSTANT_ALPHA};function ge(N,it,ot,pt,tt,K,_t,Ot,de,se){if(N===$n){_===!0&&(mt(r.BLEND),_=!1);return}if(_===!1&&($(r.BLEND),_=!0),N!==qu){if(N!==m||se!==S){if((p!==Si||x!==Si)&&(r.blendEquation(r.FUNC_ADD),p=Si,x=Si),se)switch(N){case ns:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Nn:r.blendFunc(r.ONE,r.ONE);break;case jl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Kl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ns:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Nn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,v=null,w=null,A=null,E.set(0,0,0),C=0,m=N,S=se}return}tt=tt||it,K=K||ot,_t=_t||pt,(it!==p||tt!==x)&&(r.blendEquationSeparate(Be[it],Be[tt]),p=it,x=tt),(ot!==y||pt!==v||K!==w||_t!==A)&&(r.blendFuncSeparate(I[ot],I[pt],I[K],I[_t]),y=ot,v=pt,w=K,A=_t),(Ot.equals(E)===!1||de!==C)&&(r.blendColor(Ot.r,Ot.g,Ot.b,de),E.copy(Ot),C=de),m=N,S=!1}function kt(N,it){N.side===Jt?mt(r.CULL_FACE):$(r.CULL_FACE);let ot=N.side===Ze;it&&(ot=!ot),Lt(ot),N.blending===ns&&N.transparent===!1?ge($n):ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const pt=N.stencilWrite;a.setTest(pt),pt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),vt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?$(r.SAMPLE_ALPHA_TO_COVERAGE):mt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(N){M!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),M=N)}function xt(N){N!==Wu?($(r.CULL_FACE),N!==P&&(N===Yl?r.cullFace(r.BACK):N===Xu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):mt(r.CULL_FACE),P=N}function _e(N){N!==D&&(H&&r.lineWidth(N),D=N)}function vt(N,it,ot){N?($(r.POLYGON_OFFSET_FILL),(U!==it||k!==ot)&&(r.polygonOffset(it,ot),U=it,k=ot)):mt(r.POLYGON_OFFSET_FILL)}function Gt(N){N?$(r.SCISSOR_TEST):mt(r.SCISSOR_TEST)}function Ne(N){N===void 0&&(N=r.TEXTURE0+z-1),st!==N&&(r.activeTexture(N),st=N)}function we(N,it,ot){ot===void 0&&(st===null?ot=r.TEXTURE0+z-1:ot=st);let pt=at[ot];pt===void 0&&(pt={type:void 0,texture:void 0},at[ot]=pt),(pt.type!==N||pt.texture!==it)&&(st!==ot&&(r.activeTexture(ot),st=ot),r.bindTexture(N,it||X[N]),pt.type=N,pt.texture=it)}function L(){const N=at[st];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{r.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{r.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{r.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{r.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{r.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{r.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{r.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{r.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{r.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{r.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(N){Xt.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),Xt.copy(N))}function Pt(N){re.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),re.copy(N))}function bt(N,it){let ot=c.get(it);ot===void 0&&(ot=new WeakMap,c.set(it,ot));let pt=ot.get(N);pt===void 0&&(pt=r.getUniformBlockIndex(it,N.name),ot.set(N,pt))}function ht(N,it){const pt=c.get(it).get(N);l.get(it)!==pt&&(r.uniformBlockBinding(it,pt,N.__bindingPointIndex),l.set(it,pt))}function Bt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},st=null,at={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,v=null,x=null,w=null,A=null,E=new lt(0,0,0),C=0,S=!1,M=null,P=null,D=null,U=null,k=null,Xt.set(0,0,r.canvas.width,r.canvas.height),re.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:mt,bindFramebuffer:Nt,drawBuffers:wt,useProgram:Zt,setBlending:ge,setMaterial:kt,setFlipSided:Lt,setCullFace:xt,setLineWidth:_e,setPolygonOffset:vt,setScissorTest:Gt,activeTexture:Ne,bindTexture:we,unbindTexture:L,compressedTexImage2D:b,compressedTexImage3D:B,texImage2D:St,texImage3D:nt,updateUBOMapping:bt,uniformBlockBinding:ht,texStorage2D:rt,texStorage3D:Mt,texSubImage2D:Y,texSubImage3D:J,compressedTexSubImage2D:q,compressedTexSubImage3D:Tt,scissor:dt,viewport:Pt,reset:Bt}}function rx(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return f?new OffscreenCanvas(L,b):ir("canvas")}function _(L,b,B){let Y=1;const J=we(L);if((J.width>B||J.height>B)&&(Y=B/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const q=Math.floor(Y*J.width),Tt=Math.floor(Y*J.height);u===void 0&&(u=g(q,Tt));const rt=b?g(q,Tt):u;return rt.width=q,rt.height=Tt,rt.getContext("2d").drawImage(L,0,0,q,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+Tt+")."),rt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){r.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(L,b,B,Y,J=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let q=b;if(b===r.RED&&(B===r.FLOAT&&(q=r.R32F),B===r.HALF_FLOAT&&(q=r.R16F),B===r.UNSIGNED_BYTE&&(q=r.R8)),b===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.R8UI),B===r.UNSIGNED_SHORT&&(q=r.R16UI),B===r.UNSIGNED_INT&&(q=r.R32UI),B===r.BYTE&&(q=r.R8I),B===r.SHORT&&(q=r.R16I),B===r.INT&&(q=r.R32I)),b===r.RG&&(B===r.FLOAT&&(q=r.RG32F),B===r.HALF_FLOAT&&(q=r.RG16F),B===r.UNSIGNED_BYTE&&(q=r.RG8)),b===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.RG8UI),B===r.UNSIGNED_SHORT&&(q=r.RG16UI),B===r.UNSIGNED_INT&&(q=r.RG32UI),B===r.BYTE&&(q=r.RG8I),B===r.SHORT&&(q=r.RG16I),B===r.INT&&(q=r.RG32I)),b===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.RGB8UI),B===r.UNSIGNED_SHORT&&(q=r.RGB16UI),B===r.UNSIGNED_INT&&(q=r.RGB32UI),B===r.BYTE&&(q=r.RGB8I),B===r.SHORT&&(q=r.RGB16I),B===r.INT&&(q=r.RGB32I)),b===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),B===r.UNSIGNED_INT&&(q=r.RGBA32UI),B===r.BYTE&&(q=r.RGBA8I),B===r.SHORT&&(q=r.RGBA16I),B===r.INT&&(q=r.RGBA32I)),b===r.RGB&&(B===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(q=r.R11F_G11F_B10F)),b===r.RGBA){const Tt=J?lo:Kt.getTransfer(Y);B===r.FLOAT&&(q=r.RGBA32F),B===r.HALF_FLOAT&&(q=r.RGBA16F),B===r.UNSIGNED_BYTE&&(q=Tt===oe?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(L,b){let B;return L?b===null||b===Ei||b===Js?B=r.DEPTH24_STENCIL8:b===Ke?B=r.DEPTH32F_STENCIL8:b===$s&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ei||b===Js?B=r.DEPTH_COMPONENT24:b===Ke?B=r.DEPTH_COMPONENT32F:b===$s&&(B=r.DEPTH_COMPONENT16),B}function w(L,b){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==ke&&L.minFilter!==Ee?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function A(L){const b=L.target;b.removeEventListener("dispose",A),C(b),b.isVideoTexture&&h.delete(b)}function E(L){const b=L.target;b.removeEventListener("dispose",E),M(b)}function C(L){const b=n.get(L);if(b.__webglInit===void 0)return;const B=L.source,Y=d.get(B);if(Y){const J=Y[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(L),Object.keys(Y).length===0&&d.delete(B)}n.remove(L)}function S(L){const b=n.get(L);r.deleteTexture(b.__webglTexture);const B=L.source,Y=d.get(B);delete Y[b.__cacheKey],o.memory.textures--}function M(L){const b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let J=0;J<b.__webglFramebuffer[Y].length;J++)r.deleteFramebuffer(b.__webglFramebuffer[Y][J]);else r.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)r.deleteFramebuffer(b.__webglFramebuffer[Y]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const B=L.textures;for(let Y=0,J=B.length;Y<J;Y++){const q=n.get(B[Y]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(B[Y])}n.remove(L)}let P=0;function D(){P=0}function U(){const L=P;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),P+=1,L}function k(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function z(L,b){const B=n.get(L);if(L.isVideoTexture&&Gt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&B.__version!==L.version){const Y=L.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(B,L,b);return}}else L.isExternalTexture&&(B.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+b)}function H(L,b){const B=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){X(B,L,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+b)}function j(L,b){const B=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){X(B,L,b);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+b)}function W(L,b){const B=n.get(L);if(L.version>0&&B.__version!==L.version){$(B,L,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+b)}const st={[ti]:r.REPEAT,[In]:r.CLAMP_TO_EDGE,[ao]:r.MIRRORED_REPEAT},at={[ke]:r.NEAREST,[Bh]:r.NEAREST_MIPMAP_NEAREST,[zs]:r.NEAREST_MIPMAP_LINEAR,[Ee]:r.LINEAR,[Qr]:r.LINEAR_MIPMAP_NEAREST,[bn]:r.LINEAR_MIPMAP_LINEAR},yt={[xd]:r.NEVER,[Td]:r.ALWAYS,[vd]:r.LESS,[Kh]:r.LEQUAL,[yd]:r.EQUAL,[bd]:r.GEQUAL,[Md]:r.GREATER,[Sd]:r.NOTEQUAL};function Rt(L,b){if(b.type===Ke&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ee||b.magFilter===Qr||b.magFilter===zs||b.magFilter===bn||b.minFilter===Ee||b.minFilter===Qr||b.minFilter===zs||b.minFilter===bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,st[b.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,st[b.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,st[b.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,at[b.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,yt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ke||b.minFilter!==zs&&b.minFilter!==bn||b.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Xt(L,b){let B=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",A));const Y=b.source;let J=d.get(Y);J===void 0&&(J={},d.set(Y,J));const q=k(b);if(q!==L.__cacheKey){J[q]===void 0&&(J[q]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,B=!0),J[q].usedTimes++;const Tt=J[L.__cacheKey];Tt!==void 0&&(J[L.__cacheKey].usedTimes--,Tt.usedTimes===0&&S(b)),L.__cacheKey=q,L.__webglTexture=J[q].texture}return B}function re(L,b,B){return Math.floor(Math.floor(L/B)/b)}function Qt(L,b,B,Y){const q=L.updateRanges;if(q.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,B,Y,b.data);else{q.sort((nt,dt)=>nt.start-dt.start);let Tt=0;for(let nt=1;nt<q.length;nt++){const dt=q[Tt],Pt=q[nt],bt=dt.start+dt.count,ht=re(Pt.start,b.width,4),Bt=re(dt.start,b.width,4);Pt.start<=bt+1&&ht===Bt&&re(Pt.start+Pt.count-1,b.width,4)===ht?dt.count=Math.max(dt.count,Pt.start+Pt.count-dt.start):(++Tt,q[Tt]=Pt)}q.length=Tt+1;const rt=r.getParameter(r.UNPACK_ROW_LENGTH),Mt=r.getParameter(r.UNPACK_SKIP_PIXELS),St=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let nt=0,dt=q.length;nt<dt;nt++){const Pt=q[nt],bt=Math.floor(Pt.start/4),ht=Math.ceil(Pt.count/4),Bt=bt%b.width,N=Math.floor(bt/b.width),it=ht,ot=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Bt),r.pixelStorei(r.UNPACK_SKIP_ROWS,N),e.texSubImage2D(r.TEXTURE_2D,0,Bt,N,it,ot,B,Y,b.data)}L.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,rt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Mt),r.pixelStorei(r.UNPACK_SKIP_ROWS,St)}}function X(L,b,B){let Y=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=r.TEXTURE_3D);const J=Xt(L,b),q=b.source;e.bindTexture(Y,L.__webglTexture,r.TEXTURE0+B);const Tt=n.get(q);if(q.version!==Tt.__version||J===!0){e.activeTexture(r.TEXTURE0+B);const rt=Kt.getPrimaries(Kt.workingColorSpace),Mt=b.colorSpace===Yn?null:Kt.getPrimaries(b.colorSpace),St=b.colorSpace===Yn||rt===Mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let nt=_(b.image,!1,i.maxTextureSize);nt=Ne(b,nt);const dt=s.convert(b.format,b.colorSpace),Pt=s.convert(b.type);let bt=v(b.internalFormat,dt,Pt,b.colorSpace,b.isVideoTexture);Rt(Y,b);let ht;const Bt=b.mipmaps,N=b.isVideoTexture!==!0,it=Tt.__version===void 0||J===!0,ot=q.dataReady,pt=w(b,nt);if(b.isDepthTexture)bt=x(b.format===tr,b.type),it&&(N?e.texStorage2D(r.TEXTURE_2D,1,bt,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,bt,nt.width,nt.height,0,dt,Pt,null));else if(b.isDataTexture)if(Bt.length>0){N&&it&&e.texStorage2D(r.TEXTURE_2D,pt,bt,Bt[0].width,Bt[0].height);for(let tt=0,K=Bt.length;tt<K;tt++)ht=Bt[tt],N?ot&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,ht.width,ht.height,dt,Pt,ht.data):e.texImage2D(r.TEXTURE_2D,tt,bt,ht.width,ht.height,0,dt,Pt,ht.data);b.generateMipmaps=!1}else N?(it&&e.texStorage2D(r.TEXTURE_2D,pt,bt,nt.width,nt.height),ot&&Qt(b,nt,dt,Pt)):e.texImage2D(r.TEXTURE_2D,0,bt,nt.width,nt.height,0,dt,Pt,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&it&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,bt,Bt[0].width,Bt[0].height,nt.depth);for(let tt=0,K=Bt.length;tt<K;tt++)if(ht=Bt[tt],b.format!==mn)if(dt!==null)if(N){if(ot)if(b.layerUpdates.size>0){const _t=Xc(ht.width,ht.height,b.format,b.type);for(const Ot of b.layerUpdates){const de=ht.data.subarray(Ot*_t/ht.data.BYTES_PER_ELEMENT,(Ot+1)*_t/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,Ot,ht.width,ht.height,1,dt,de)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,ht.width,ht.height,nt.depth,dt,ht.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,tt,bt,ht.width,ht.height,nt.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ot&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,ht.width,ht.height,nt.depth,dt,Pt,ht.data):e.texImage3D(r.TEXTURE_2D_ARRAY,tt,bt,ht.width,ht.height,nt.depth,0,dt,Pt,ht.data)}else{N&&it&&e.texStorage2D(r.TEXTURE_2D,pt,bt,Bt[0].width,Bt[0].height);for(let tt=0,K=Bt.length;tt<K;tt++)ht=Bt[tt],b.format!==mn?dt!==null?N?ot&&e.compressedTexSubImage2D(r.TEXTURE_2D,tt,0,0,ht.width,ht.height,dt,ht.data):e.compressedTexImage2D(r.TEXTURE_2D,tt,bt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ot&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,ht.width,ht.height,dt,Pt,ht.data):e.texImage2D(r.TEXTURE_2D,tt,bt,ht.width,ht.height,0,dt,Pt,ht.data)}else if(b.isDataArrayTexture)if(N){if(it&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,bt,nt.width,nt.height,nt.depth),ot)if(b.layerUpdates.size>0){const tt=Xc(nt.width,nt.height,b.format,b.type);for(const K of b.layerUpdates){const _t=nt.data.subarray(K*tt/nt.data.BYTES_PER_ELEMENT,(K+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,dt,Pt,_t)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,dt,Pt,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,bt,nt.width,nt.height,nt.depth,0,dt,Pt,nt.data);else if(b.isData3DTexture)N?(it&&e.texStorage3D(r.TEXTURE_3D,pt,bt,nt.width,nt.height,nt.depth),ot&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,dt,Pt,nt.data)):e.texImage3D(r.TEXTURE_3D,0,bt,nt.width,nt.height,nt.depth,0,dt,Pt,nt.data);else if(b.isFramebufferTexture){if(it)if(N)e.texStorage2D(r.TEXTURE_2D,pt,bt,nt.width,nt.height);else{let tt=nt.width,K=nt.height;for(let _t=0;_t<pt;_t++)e.texImage2D(r.TEXTURE_2D,_t,bt,tt,K,0,dt,Pt,null),tt>>=1,K>>=1}}else if(Bt.length>0){if(N&&it){const tt=we(Bt[0]);e.texStorage2D(r.TEXTURE_2D,pt,bt,tt.width,tt.height)}for(let tt=0,K=Bt.length;tt<K;tt++)ht=Bt[tt],N?ot&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,dt,Pt,ht):e.texImage2D(r.TEXTURE_2D,tt,bt,dt,Pt,ht);b.generateMipmaps=!1}else if(N){if(it){const tt=we(nt);e.texStorage2D(r.TEXTURE_2D,pt,bt,tt.width,tt.height)}ot&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,dt,Pt,nt)}else e.texImage2D(r.TEXTURE_2D,0,bt,dt,Pt,nt);m(b)&&p(Y),Tt.__version=q.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function $(L,b,B){if(b.image.length!==6)return;const Y=Xt(L,b),J=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+B);const q=n.get(J);if(J.version!==q.__version||Y===!0){e.activeTexture(r.TEXTURE0+B);const Tt=Kt.getPrimaries(Kt.workingColorSpace),rt=b.colorSpace===Yn?null:Kt.getPrimaries(b.colorSpace),Mt=b.colorSpace===Yn||Tt===rt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const St=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,dt=[];for(let K=0;K<6;K++)!St&&!nt?dt[K]=_(b.image[K],!0,i.maxCubemapSize):dt[K]=nt?b.image[K].image:b.image[K],dt[K]=Ne(b,dt[K]);const Pt=dt[0],bt=s.convert(b.format,b.colorSpace),ht=s.convert(b.type),Bt=v(b.internalFormat,bt,ht,b.colorSpace),N=b.isVideoTexture!==!0,it=q.__version===void 0||Y===!0,ot=J.dataReady;let pt=w(b,Pt);Rt(r.TEXTURE_CUBE_MAP,b);let tt;if(St){N&&it&&e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,Bt,Pt.width,Pt.height);for(let K=0;K<6;K++){tt=dt[K].mipmaps;for(let _t=0;_t<tt.length;_t++){const Ot=tt[_t];b.format!==mn?bt!==null?N?ot&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,0,0,Ot.width,Ot.height,bt,Ot.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,Bt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,0,0,Ot.width,Ot.height,bt,ht,Ot.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,Bt,Ot.width,Ot.height,0,bt,ht,Ot.data)}}}else{if(tt=b.mipmaps,N&&it){tt.length>0&&pt++;const K=we(dt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,Bt,K.width,K.height)}for(let K=0;K<6;K++)if(nt){N?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,dt[K].width,dt[K].height,bt,ht,dt[K].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Bt,dt[K].width,dt[K].height,0,bt,ht,dt[K].data);for(let _t=0;_t<tt.length;_t++){const de=tt[_t].image[K].image;N?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,0,0,de.width,de.height,bt,ht,de.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,Bt,de.width,de.height,0,bt,ht,de.data)}}else{N?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,bt,ht,dt[K]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Bt,bt,ht,dt[K]);for(let _t=0;_t<tt.length;_t++){const Ot=tt[_t];N?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,0,0,bt,ht,Ot.image[K]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,Bt,bt,ht,Ot.image[K])}}}m(b)&&p(r.TEXTURE_CUBE_MAP),q.__version=J.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function mt(L,b,B,Y,J,q){const Tt=s.convert(B.format,B.colorSpace),rt=s.convert(B.type),Mt=v(B.internalFormat,Tt,rt,B.colorSpace),St=n.get(b),nt=n.get(B);if(nt.__renderTarget=b,!St.__hasExternalTextures){const dt=Math.max(1,b.width>>q),Pt=Math.max(1,b.height>>q);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?e.texImage3D(J,q,Mt,dt,Pt,b.depth,0,Tt,rt,null):e.texImage2D(J,q,Mt,dt,Pt,0,Tt,rt,null)}e.bindFramebuffer(r.FRAMEBUFFER,L),vt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Y,J,nt.__webglTexture,0,_e(b)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Y,J,nt.__webglTexture,q),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Nt(L,b,B){if(r.bindRenderbuffer(r.RENDERBUFFER,L),b.depthBuffer){const Y=b.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,q=x(b.stencilBuffer,J),Tt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=_e(b);vt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt,q,b.width,b.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,q,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,q,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,L)}else{const Y=b.textures;for(let J=0;J<Y.length;J++){const q=Y[J],Tt=s.convert(q.format,q.colorSpace),rt=s.convert(q.type),Mt=v(q.internalFormat,Tt,rt,q.colorSpace),St=_e(b);B&&vt(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,St,Mt,b.width,b.height):vt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,St,Mt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Mt,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function wt(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);const J=Y.__webglTexture,q=_e(b);if(b.depthTexture.format===Qs)vt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(b.depthTexture.format===tr)vt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Zt(L){const b=n.get(L),B=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const Y=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=Y}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const Y=L.texture.mipmaps;Y&&Y.length>0?wt(b.__webglFramebuffer[0],L):wt(b.__webglFramebuffer,L)}else if(B){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=r.createRenderbuffer(),Nt(b.__webglDepthbuffer[Y],L,!1);else{const J=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[Y];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,q)}}else{const Y=L.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),Nt(b.__webglDepthbuffer,L,!1);else{const J=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,q)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Be(L,b,B){const Y=n.get(L);b!==void 0&&mt(Y.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&Zt(L)}function I(L){const b=L.texture,B=n.get(L),Y=n.get(b);L.addEventListener("dispose",E);const J=L.textures,q=L.isWebGLCubeRenderTarget===!0,Tt=J.length>1;if(Tt||(Y.__webglTexture===void 0&&(Y.__webglTexture=r.createTexture()),Y.__version=b.version,o.memory.textures++),q){B.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[rt]=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)B.__webglFramebuffer[rt][Mt]=r.createFramebuffer()}else B.__webglFramebuffer[rt]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)B.__webglFramebuffer[rt]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(Tt)for(let rt=0,Mt=J.length;rt<Mt;rt++){const St=n.get(J[rt]);St.__webglTexture===void 0&&(St.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&vt(L)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let rt=0;rt<J.length;rt++){const Mt=J[rt];B.__webglColorRenderbuffer[rt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[rt]);const St=s.convert(Mt.format,Mt.colorSpace),nt=s.convert(Mt.type),dt=v(Mt.internalFormat,St,nt,Mt.colorSpace,L.isXRRenderTarget===!0),Pt=_e(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Pt,dt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+rt,r.RENDERBUFFER,B.__webglColorRenderbuffer[rt])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),Nt(B.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture),Rt(r.TEXTURE_CUBE_MAP,b);for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)mt(B.__webglFramebuffer[rt][Mt],L,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt);else mt(B.__webglFramebuffer[rt],L,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(b)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let rt=0,Mt=J.length;rt<Mt;rt++){const St=J[rt],nt=n.get(St);let dt=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(dt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(dt,nt.__webglTexture),Rt(dt,St),mt(B.__webglFramebuffer,L,St,r.COLOR_ATTACHMENT0+rt,dt,0),m(St)&&p(dt)}e.unbindTexture()}else{let rt=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(rt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Rt(rt,b),b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)mt(B.__webglFramebuffer[Mt],L,b,r.COLOR_ATTACHMENT0,rt,Mt);else mt(B.__webglFramebuffer,L,b,r.COLOR_ATTACHMENT0,rt,0);m(b)&&p(rt),e.unbindTexture()}L.depthBuffer&&Zt(L)}function ge(L){const b=L.textures;for(let B=0,Y=b.length;B<Y;B++){const J=b[B];if(m(J)){const q=y(L),Tt=n.get(J).__webglTexture;e.bindTexture(q,Tt),p(q),e.unbindTexture()}}}const kt=[],Lt=[];function xt(L){if(L.samples>0){if(vt(L)===!1){const b=L.textures,B=L.width,Y=L.height;let J=r.COLOR_BUFFER_BIT;const q=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=n.get(L),rt=b.length>1;if(rt)for(let St=0;St<b.length;St++)e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);const Mt=L.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let St=0;St<b.length;St++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),rt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);const nt=n.get(b[St]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,nt,0)}r.blitFramebuffer(0,0,B,Y,0,0,B,Y,J,r.NEAREST),l===!0&&(kt.length=0,Lt.length=0,kt.push(r.COLOR_ATTACHMENT0+St),L.depthBuffer&&L.resolveDepthBuffer===!1&&(kt.push(q),Lt.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Lt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),rt)for(let St=0;St<b.length;St++){e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);const nt=n.get(b[St]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,nt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const b=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function _e(L){return Math.min(i.maxSamples,L.samples)}function vt(L){const b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Gt(L){const b=o.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Ne(L,b){const B=L.colorSpace,Y=L.format,J=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||B!==Xe&&B!==Yn&&(Kt.getTransfer(B)===oe?(Y!==mn||J!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function we(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Be,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=vt}function ox(r,t){function e(n,i=Yn){let s;const o=Kt.getTransfer(i);if(n===Un)return r.UNSIGNED_BYTE;if(n===ml)return r.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===zh)return r.BYTE;if(n===Hh)return r.SHORT;if(n===$s)return r.UNSIGNED_SHORT;if(n===pl)return r.INT;if(n===Ei)return r.UNSIGNED_INT;if(n===Ke)return r.FLOAT;if(n===an)return r.HALF_FLOAT;if(n===Wh)return r.ALPHA;if(n===Xh)return r.RGB;if(n===mn)return r.RGBA;if(n===Qs)return r.DEPTH_COMPONENT;if(n===tr)return r.DEPTH_STENCIL;if(n===_l)return r.RED;if(n===xl)return r.RED_INTEGER;if(n===qh)return r.RG;if(n===vl)return r.RG_INTEGER;if(n===yl)return r.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(o===oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===to)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===to)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Ca||n===Pa||n===La)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ra)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Da||n===Na)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ia||n===Da)return o===oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Na)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ua||n===Fa||n===Oa||n===ka||n===Ba||n===za||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===ja)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ua)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ba)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===za)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ya)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===Za||n===$a)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ka)return o===oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===Qa||n===tl||n===el)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ja)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`;class cx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new uu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new We({vertexShader:ax,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Z(new ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hx extends xs{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new cx,p={},y=e.getContextAttributes();let v=null,x=null;const w=[],A=[],E=new Q;let C=null;const S=new Ve;S.viewport=new ie;const M=new Ve;M.viewport=new ie;const P=[S,M],D=new Sp;let U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let $=w[X];return $===void 0&&($=new Xo,w[X]=$),$.getTargetRaySpace()},this.getControllerGrip=function(X){let $=w[X];return $===void 0&&($=new Xo,w[X]=$),$.getGripSpace()},this.getHand=function(X){let $=w[X];return $===void 0&&($=new Xo,w[X]=$),$.getHandSpace()};function z(X){const $=A.indexOf(X.inputSource);if($===-1)return;const mt=w[$];mt!==void 0&&(mt.update(X.inputSource,X.frame,c||o),mt.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",j);for(let X=0;X<w.length;X++){const $=A[X];$!==null&&(A[X]=null,w[X].disconnect($))}U=null,k=null,m.reset();for(const X in p)delete p[X];t.setRenderTarget(v),f=null,d=null,u=null,i=null,x=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Nt=null,wt=null;y.depth&&(wt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=y.stencil?tr:Qs,Nt=y.stencil?Js:Ei);const Zt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Zt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Tn(d.textureWidth,d.textureHeight,{format:mn,type:Un,depthTexture:new hu(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,mt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Tn(f.framebufferWidth,f.framebufferHeight,{format:mn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Qt.setContext(i),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(X){for(let $=0;$<X.removed.length;$++){const mt=X.removed[$],Nt=A.indexOf(mt);Nt>=0&&(A[Nt]=null,w[Nt].disconnect(mt))}for(let $=0;$<X.added.length;$++){const mt=X.added[$];let Nt=A.indexOf(mt);if(Nt===-1){for(let Zt=0;Zt<w.length;Zt++)if(Zt>=A.length){A.push(mt),Nt=Zt;break}else if(A[Zt]===null){A[Zt]=mt,Nt=Zt;break}if(Nt===-1)break}const wt=w[Nt];wt&&wt.connect(mt)}}const W=new R,st=new R;function at(X,$,mt){W.setFromMatrixPosition($.matrixWorld),st.setFromMatrixPosition(mt.matrixWorld);const Nt=W.distanceTo(st),wt=$.projectionMatrix.elements,Zt=mt.projectionMatrix.elements,Be=wt[14]/(wt[10]-1),I=wt[14]/(wt[10]+1),ge=(wt[9]+1)/wt[5],kt=(wt[9]-1)/wt[5],Lt=(wt[8]-1)/wt[0],xt=(Zt[8]+1)/Zt[0],_e=Be*Lt,vt=Be*xt,Gt=Nt/(-Lt+xt),Ne=Gt*-Lt;if($.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ne),X.translateZ(Gt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),wt[10]===-1)X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const we=Be+Gt,L=I+Gt,b=_e-Ne,B=vt+(Nt-Ne),Y=ge*I/L*we,J=kt*I/L*we;X.projectionMatrix.makePerspective(b,B,Y,J,we,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function yt(X,$){$===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices($.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let $=X.near,mt=X.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),D.near=M.near=S.near=$,D.far=M.far=S.far=mt,(U!==D.near||k!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,k=D.far),D.layers.mask=X.layers.mask|6,S.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;const Nt=X.parent,wt=D.cameras;yt(D,Nt);for(let Zt=0;Zt<wt.length;Zt++)yt(wt[Zt],Nt);wt.length===2?at(D,S,M):D.projectionMatrix.copy(S.projectionMatrix),Rt(X,D,Nt)};function Rt(X,$,mt){mt===null?X.matrix.copy($.matrixWorld):(X.matrix.copy(mt.matrixWorld),X.matrix.invert(),X.matrix.multiply($.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=cs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(X){return p[X]};let Xt=null;function re(X,$){if(h=$.getViewerPose(c||o),g=$,h!==null){const mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Nt=!1;mt.length!==D.cameras.length&&(D.cameras.length=0,Nt=!0);for(let I=0;I<mt.length;I++){const ge=mt[I];let kt=null;if(f!==null)kt=f.getViewport(ge);else{const xt=u.getViewSubImage(d,ge);kt=xt.viewport,I===0&&(t.setRenderTargetTextures(x,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(x))}let Lt=P[I];Lt===void 0&&(Lt=new Ve,Lt.layers.enable(I),Lt.viewport=new ie,P[I]=Lt),Lt.matrix.fromArray(ge.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(ge.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(kt.x,kt.y,kt.width,kt.height),I===0&&(D.matrix.copy(Lt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Nt===!0&&D.cameras.push(Lt)}const wt=i.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const I=u.getDepthInformation(mt[0]);I&&I.isValid&&I.texture&&m.init(I,i.renderState)}if(wt&&wt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<mt.length;I++){const ge=mt[I].camera;if(ge){let kt=p[ge];kt||(kt=new uu,p[ge]=kt);const Lt=u.getCameraImage(ge);kt.sourceTexture=Lt}}}}for(let mt=0;mt<w.length;mt++){const Nt=A[mt],wt=w[mt];Nt!==null&&wt!==void 0&&wt.update(Nt,$,c||o)}Xt&&Xt(X,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}const Qt=new Au;Qt.setAnimationLoop(re),this.setAnimationLoop=function(X){Xt=X},this.dispose=function(){}}}const xi=new Ge,ux=new Dt;function dx(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,nu(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),v=y.envMap,x=y.envMapRotation;v&&(m.envMap.value=v,xi.copy(x),xi.x*=-1,xi.y*=-1,xi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(xi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fx(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){const x=v.program;n.uniformBlockBinding(y,x)}function c(y,v){let x=i[y.id];x===void 0&&(g(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",m));const w=v.program;n.updateUBOMapping(y,w);const A=t.render.frame;s[y.id]!==A&&(d(y),s[y.id]=A)}function h(y){const v=u();y.__bindingPointIndex=v;const x=r.createBuffer(),w=y.__size,A=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,w,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const v=i[y.id],x=y.uniforms,w=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let A=0,E=x.length;A<E;A++){const C=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,M=C.length;S<M;S++){const P=C[S];if(f(P,A,S,w)===!0){const D=P.__offset,U=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let z=0;z<U.length;z++){const H=U[z],j=_(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,D+k,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,v,x,w){const A=y.value,E=v+"_"+x;if(w[E]===void 0)return typeof A=="number"||typeof A=="boolean"?w[E]=A:w[E]=A.clone(),!0;{const C=w[E];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return w[E]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(y){const v=y.uniforms;let x=0;const w=16;for(let E=0,C=v.length;E<C;E++){const S=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,P=S.length;M<P;M++){const D=S[M],U=Array.isArray(D.value)?D.value:[D.value];for(let k=0,z=U.length;k<z;k++){const H=U[k],j=_(H),W=x%w,st=W%j.boundary,at=W+st;x+=st,at!==0&&w-at<j.storage&&(x+=w-at),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=j.storage}}}const A=x%w;return A>0&&(x+=w-A),y.__size=x,y.__cache={},this}function _(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(const y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class Iu{constructor(t={}){const{canvas:e=Hd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let w=!1;this._outputColorSpace=pe;let A=0,E=0,C=null,S=-1,M=null;const P=new ie,D=new ie;let U=null;const k=new lt(0);let z=0,H=e.width,j=e.height,W=1,st=null,at=null;const yt=new ie(0,0,H,j),Rt=new ie(0,0,H,j);let Xt=!1;const re=new El;let Qt=!1,X=!1;const $=new Dt,mt=new R,Nt=new ie,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Be(){return C===null?W:1}let I=n;function ge(T,F){return e.getContext(T,F)}try{const T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fl}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),I===null){const F="webgl2";if(I=ge(F,T),I===null)throw ge(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let kt,Lt,xt,_e,vt,Gt,Ne,we,L,b,B,Y,J,q,Tt,rt,Mt,St,nt,dt,Pt,bt,ht,Bt;function N(){kt=new Tg(I),kt.init(),bt=new ox(I,kt),Lt=new _g(I,kt,t,bt),xt=new sx(I,kt),Lt.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),_e=new Ag(I),vt=new X_,Gt=new rx(I,kt,xt,vt,Lt,bt,_e),Ne=new vg(x),we=new bg(x),L=new Dp(I),ht=new mg(I,L),b=new wg(I,L,_e,ht),B=new Cg(I,b,L,_e),nt=new Rg(I,Lt,Gt),rt=new xg(vt),Y=new W_(x,Ne,we,kt,Lt,ht,rt),J=new dx(x,vt),q=new Y_,Tt=new Q_(kt),St=new pg(x,Ne,we,xt,B,f,l),Mt=new nx(x,B,Lt),Bt=new fx(I,_e,Lt,xt),dt=new gg(I,kt,_e),Pt=new Eg(I,kt,_e),_e.programs=Y.programs,x.capabilities=Lt,x.extensions=kt,x.properties=vt,x.renderLists=q,x.shadowMap=Mt,x.state=xt,x.info=_e}N();const it=new hx(x,I);this.xr=it,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(H,j,!1))},this.getSize=function(T){return T.set(H,j)},this.setSize=function(T,F,G=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,j=F,e.width=Math.floor(T*W),e.height=Math.floor(F*W),G===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(H*W,j*W).floor()},this.setDrawingBufferSize=function(T,F,G){H=T,j=F,W=G,e.width=Math.floor(T*G),e.height=Math.floor(F*G),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(yt)},this.setViewport=function(T,F,G,V){T.isVector4?yt.set(T.x,T.y,T.z,T.w):yt.set(T,F,G,V),xt.viewport(P.copy(yt).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Rt)},this.setScissor=function(T,F,G,V){T.isVector4?Rt.set(T.x,T.y,T.z,T.w):Rt.set(T,F,G,V),xt.scissor(D.copy(Rt).multiplyScalar(W).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(T){xt.setScissorTest(Xt=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,G=!0){let V=0;if(T){let O=!1;if(C!==null){const et=C.texture.format;O=et===yl||et===vl||et===xl}if(O){const et=C.texture.type,ut=et===Un||et===Ei||et===$s||et===Js||et===ml||et===gl,gt=St.getClearColor(),ft=St.getClearAlpha(),Ct=gt.r,It=gt.g,Et=gt.b;ut?(g[0]=Ct,g[1]=It,g[2]=Et,g[3]=ft,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Ct,_[1]=It,_[2]=Et,_[3]=ft,I.clearBufferiv(I.COLOR,0,_))}else V|=I.COLOR_BUFFER_BIT}F&&(V|=I.DEPTH_BUFFER_BIT),G&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),St.dispose(),q.dispose(),Tt.dispose(),vt.dispose(),Ne.dispose(),we.dispose(),B.dispose(),ht.dispose(),Bt.dispose(),Y.dispose(),it.dispose(),it.removeEventListener("sessionstart",Rn),it.removeEventListener("sessionend",Hl),ui.stop()};function ot(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const T=_e.autoReset,F=Mt.enabled,G=Mt.autoUpdate,V=Mt.needsUpdate,O=Mt.type;N(),_e.autoReset=T,Mt.enabled=F,Mt.autoUpdate=G,Mt.needsUpdate=V,Mt.type=O}function tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function K(T){const F=T.target;F.removeEventListener("dispose",K),_t(F)}function _t(T){Ot(T),vt.remove(T)}function Ot(T){const F=vt.get(T).programs;F!==void 0&&(F.forEach(function(G){Y.releaseProgram(G)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,G,V,O,et){F===null&&(F=wt);const ut=O.isMesh&&O.matrixWorld.determinant()<0,gt=ku(T,F,G,V,O);xt.setMaterial(V,ut);let ft=G.index,Ct=1;if(V.wireframe===!0){if(ft=b.getWireframeAttribute(G),ft===void 0)return;Ct=2}const It=G.drawRange,Et=G.attributes.position;let Yt=It.start*Ct,ce=(It.start+It.count)*Ct;et!==null&&(Yt=Math.max(Yt,et.start*Ct),ce=Math.min(ce,(et.start+et.count)*Ct)),ft!==null?(Yt=Math.max(Yt,0),ce=Math.min(ce,ft.count)):Et!=null&&(Yt=Math.max(Yt,0),ce=Math.min(ce,Et.count));const be=ce-Yt;if(be<0||be===1/0)return;ht.setup(O,V,gt,G,ft);let fe,he=dt;if(ft!==null&&(fe=L.get(ft),he=Pt,he.setIndex(fe)),O.isMesh)V.wireframe===!0?(xt.setLineWidth(V.wireframeLinewidth*Be()),he.setMode(I.LINES)):he.setMode(I.TRIANGLES);else if(O.isLine){let At=V.linewidth;At===void 0&&(At=1),xt.setLineWidth(At*Be()),O.isLineSegments?he.setMode(I.LINES):O.isLineLoop?he.setMode(I.LINE_LOOP):he.setMode(I.LINE_STRIP)}else O.isPoints?he.setMode(I.POINTS):O.isSprite&&he.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))he.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const At=O._multiDrawStarts,ve=O._multiDrawCounts,te=O._multiDrawCount,Qe=ft?L.get(ft).bytesPerElement:1,Pi=vt.get(V).currentProgram.getUniforms();for(let tn=0;tn<te;tn++)Pi.setValue(I,"_gl_DrawID",tn),he.render(At[tn]/Qe,ve[tn])}else if(O.isInstancedMesh)he.renderInstances(Yt,be,O.count);else if(G.isInstancedBufferGeometry){const At=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ve=Math.min(G.instanceCount,At);he.renderInstances(Yt,be,ve)}else he.render(Yt,be)};function de(T,F,G){T.transparent===!0&&T.side===Jt&&T.forceSinglePass===!1?(T.side=Ze,T.needsUpdate=!0,pr(T,F,G),T.side=Qn,T.needsUpdate=!0,pr(T,F,G),T.side=Jt):pr(T,F,G)}this.compile=function(T,F,G=null){G===null&&(G=T),p=Tt.get(G),p.init(F),v.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),T!==G&&T.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const V=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const et=O.material;if(et)if(Array.isArray(et))for(let ut=0;ut<et.length;ut++){const gt=et[ut];de(gt,G,O),V.add(gt)}else de(et,G,O),V.add(et)}),p=v.pop(),V},this.compileAsync=function(T,F,G=null){const V=this.compile(T,F,G);return new Promise(O=>{function et(){if(V.forEach(function(ut){vt.get(ut).currentProgram.isReady()&&V.delete(ut)}),V.size===0){O(T);return}setTimeout(et,10)}kt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let se=null;function kn(T){se&&se(T)}function Rn(){ui.stop()}function Hl(){ui.start()}const ui=new Au;ui.setAnimationLoop(kn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(T){se=T,it.setAnimationLoop(T),T===null?ui.stop():ui.start()},it.addEventListener("sessionstart",Rn),it.addEventListener("sessionend",Hl),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,F,C),p=Tt.get(T,v.length),p.init(F),v.push(p),$.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),re.setFromProjectionMatrix($,Dn,F.reversedDepth),X=this.localClippingEnabled,Qt=rt.init(this.clippingPlanes,X),m=q.get(T,y.length),m.init(),y.push(m),it.enabled===!0&&it.isPresenting===!0){const et=x.xr.getDepthSensingMesh();et!==null&&So(et,F,-1/0,x.sortObjects)}So(T,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(st,at),Zt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Zt&&St.addToRenderList(m,T),this.info.render.frame++,Qt===!0&&rt.beginShadows();const G=p.state.shadowsArray;Mt.render(G,T,F),Qt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const et=F.cameras;if(O.length>0)for(let ut=0,gt=et.length;ut<gt;ut++){const ft=et[ut];Vl(V,O,T,ft)}Zt&&St.render(T);for(let ut=0,gt=et.length;ut<gt;ut++){const ft=et[ut];Gl(m,T,ft,ft.viewport)}}else O.length>0&&Vl(V,O,T,F),Zt&&St.render(T),Gl(m,T,F);C!==null&&E===0&&(Gt.updateMultisampleRenderTarget(C),Gt.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(x,T,F),ht.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],Qt===!0&&rt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function So(T,F,G,V){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||re.intersectsSprite(T)){V&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4($);const ut=B.update(T),gt=T.material;gt.visible&&m.push(T,ut,gt,G,Nt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||re.intersectsObject(T))){const ut=B.update(T),gt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Nt.copy(ut.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4($)),Array.isArray(gt)){const ft=ut.groups;for(let Ct=0,It=ft.length;Ct<It;Ct++){const Et=ft[Ct],Yt=gt[Et.materialIndex];Yt&&Yt.visible&&m.push(T,ut,Yt,G,Nt.z,Et)}}else gt.visible&&m.push(T,ut,gt,G,Nt.z,null)}}const et=T.children;for(let ut=0,gt=et.length;ut<gt;ut++)So(et[ut],F,G,V)}function Gl(T,F,G,V){const O=T.opaque,et=T.transmissive,ut=T.transparent;p.setupLightsView(G),Qt===!0&&rt.setGlobalState(x.clippingPlanes,G),V&&xt.viewport(P.copy(V)),O.length>0&&fr(O,F,G),et.length>0&&fr(et,F,G),ut.length>0&&fr(ut,F,G),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Vl(T,F,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Tn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?an:Un,minFilter:bn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const et=p.state.transmissionRenderTarget[V.id],ut=V.viewport||P;et.setSize(ut.z*x.transmissionResolutionScale,ut.w*x.transmissionResolutionScale);const gt=x.getRenderTarget(),ft=x.getActiveCubeFace(),Ct=x.getActiveMipmapLevel();x.setRenderTarget(et),x.getClearColor(k),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Zt&&St.render(G);const It=x.toneMapping;x.toneMapping=ci;const Et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),Qt===!0&&rt.setGlobalState(x.clippingPlanes,V),fr(T,G,V),Gt.updateMultisampleRenderTarget(et),Gt.updateRenderTargetMipmap(et),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ce=0,be=F.length;ce<be;ce++){const fe=F[ce],he=fe.object,At=fe.geometry,ve=fe.material,te=fe.group;if(ve.side===Jt&&he.layers.test(V.layers)){const Qe=ve.side;ve.side=Ze,ve.needsUpdate=!0,Wl(he,G,V,At,ve,te),ve.side=Qe,ve.needsUpdate=!0,Yt=!0}}Yt===!0&&(Gt.updateMultisampleRenderTarget(et),Gt.updateRenderTargetMipmap(et))}x.setRenderTarget(gt,ft,Ct),x.setClearColor(k,z),Et!==void 0&&(V.viewport=Et),x.toneMapping=It}function fr(T,F,G){const V=F.isScene===!0?F.overrideMaterial:null;for(let O=0,et=T.length;O<et;O++){const ut=T[O],gt=ut.object,ft=ut.geometry,Ct=ut.group;let It=ut.material;It.allowOverride===!0&&V!==null&&(It=V),gt.layers.test(G.layers)&&Wl(gt,F,G,ft,It,Ct)}}function Wl(T,F,G,V,O,et){T.onBeforeRender(x,F,G,V,O,et),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(x,F,G,V,T,et),O.transparent===!0&&O.side===Jt&&O.forceSinglePass===!1?(O.side=Ze,O.needsUpdate=!0,x.renderBufferDirect(G,F,V,O,T,et),O.side=Qn,O.needsUpdate=!0,x.renderBufferDirect(G,F,V,O,T,et),O.side=Jt):x.renderBufferDirect(G,F,V,O,T,et),T.onAfterRender(x,F,G,V,O,et)}function pr(T,F,G){F.isScene!==!0&&(F=wt);const V=vt.get(T),O=p.state.lights,et=p.state.shadowsArray,ut=O.state.version,gt=Y.getParameters(T,O.state,et,F,G),ft=Y.getProgramCacheKey(gt);let Ct=V.programs;V.environment=T.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(T.isMeshStandardMaterial?we:Ne).get(T.envMap||V.environment),V.envMapRotation=V.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ct===void 0&&(T.addEventListener("dispose",K),Ct=new Map,V.programs=Ct);let It=Ct.get(ft);if(It!==void 0){if(V.currentProgram===It&&V.lightsStateVersion===ut)return ql(T,gt),It}else gt.uniforms=Y.getUniforms(T),T.onBeforeCompile(gt,x),It=Y.acquireProgram(gt,ft),Ct.set(ft,It),V.uniforms=gt.uniforms;const Et=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Et.clippingPlanes=rt.uniform),ql(T,gt),V.needsLights=zu(T),V.lightsStateVersion=ut,V.needsLights&&(Et.ambientLightColor.value=O.state.ambient,Et.lightProbe.value=O.state.probe,Et.directionalLights.value=O.state.directional,Et.directionalLightShadows.value=O.state.directionalShadow,Et.spotLights.value=O.state.spot,Et.spotLightShadows.value=O.state.spotShadow,Et.rectAreaLights.value=O.state.rectArea,Et.ltc_1.value=O.state.rectAreaLTC1,Et.ltc_2.value=O.state.rectAreaLTC2,Et.pointLights.value=O.state.point,Et.pointLightShadows.value=O.state.pointShadow,Et.hemisphereLights.value=O.state.hemi,Et.directionalShadowMap.value=O.state.directionalShadowMap,Et.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Et.spotShadowMap.value=O.state.spotShadowMap,Et.spotLightMatrix.value=O.state.spotLightMatrix,Et.spotLightMap.value=O.state.spotLightMap,Et.pointShadowMap.value=O.state.pointShadowMap,Et.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=It,V.uniformsList=null,It}function Xl(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=ro.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function ql(T,F){const G=vt.get(T);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function ku(T,F,G,V,O){F.isScene!==!0&&(F=wt),Gt.resetTextureUnits();const et=F.fog,ut=V.isMeshStandardMaterial?F.environment:null,gt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Xe,ft=(V.isMeshStandardMaterial?we:Ne).get(V.envMap||ut),Ct=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,It=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Et=!!G.morphAttributes.position,Yt=!!G.morphAttributes.normal,ce=!!G.morphAttributes.color;let be=ci;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(be=x.toneMapping);const fe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,he=fe!==void 0?fe.length:0,At=vt.get(V),ve=p.state.lights;if(Qt===!0&&(X===!0||T!==M)){const qe=T===M&&V.id===S;rt.setState(V,T,qe)}let te=!1;V.version===At.__version?(At.needsLights&&At.lightsStateVersion!==ve.state.version||At.outputColorSpace!==gt||O.isBatchedMesh&&At.batching===!1||!O.isBatchedMesh&&At.batching===!0||O.isBatchedMesh&&At.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&At.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&At.instancing===!1||!O.isInstancedMesh&&At.instancing===!0||O.isSkinnedMesh&&At.skinning===!1||!O.isSkinnedMesh&&At.skinning===!0||O.isInstancedMesh&&At.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&At.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&At.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&At.instancingMorph===!1&&O.morphTexture!==null||At.envMap!==ft||V.fog===!0&&At.fog!==et||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==rt.numPlanes||At.numIntersection!==rt.numIntersection)||At.vertexAlphas!==Ct||At.vertexTangents!==It||At.morphTargets!==Et||At.morphNormals!==Yt||At.morphColors!==ce||At.toneMapping!==be||At.morphTargetsCount!==he)&&(te=!0):(te=!0,At.__version=V.version);let Qe=At.currentProgram;te===!0&&(Qe=pr(V,F,O));let Pi=!1,tn=!1,bs=!1;const ye=Qe.getUniforms(),cn=At.uniforms;if(xt.useProgram(Qe.program)&&(Pi=!0,tn=!0,bs=!0),V.id!==S&&(S=V.id,tn=!0),Pi||M!==T){xt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ye.setValue(I,"projectionMatrix",T.projectionMatrix),ye.setValue(I,"viewMatrix",T.matrixWorldInverse);const $e=ye.map.cameraPosition;$e!==void 0&&$e.setValue(I,mt.setFromMatrixPosition(T.matrixWorld)),Lt.logarithmicDepthBuffer&&ye.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ye.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,tn=!0,bs=!0)}if(O.isSkinnedMesh){ye.setOptional(I,O,"bindMatrix"),ye.setOptional(I,O,"bindMatrixInverse");const qe=O.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),ye.setValue(I,"boneTexture",qe.boneTexture,Gt))}O.isBatchedMesh&&(ye.setOptional(I,O,"batchingTexture"),ye.setValue(I,"batchingTexture",O._matricesTexture,Gt),ye.setOptional(I,O,"batchingIdTexture"),ye.setValue(I,"batchingIdTexture",O._indirectTexture,Gt),ye.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&ye.setValue(I,"batchingColorTexture",O._colorsTexture,Gt));const hn=G.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&nt.update(O,G,Qe),(tn||At.receiveShadow!==O.receiveShadow)&&(At.receiveShadow=O.receiveShadow,ye.setValue(I,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(cn.envMap.value=ft,cn.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&(cn.envMapIntensity.value=F.environmentIntensity),tn&&(ye.setValue(I,"toneMappingExposure",x.toneMappingExposure),At.needsLights&&Bu(cn,bs),et&&V.fog===!0&&J.refreshFogUniforms(cn,et),J.refreshMaterialUniforms(cn,V,W,j,p.state.transmissionRenderTarget[T.id]),ro.upload(I,Xl(At),cn,Gt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ro.upload(I,Xl(At),cn,Gt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ye.setValue(I,"center",O.center),ye.setValue(I,"modelViewMatrix",O.modelViewMatrix),ye.setValue(I,"normalMatrix",O.normalMatrix),ye.setValue(I,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const qe=V.uniformsGroups;for(let $e=0,bo=qe.length;$e<bo;$e++){const di=qe[$e];Bt.update(di,Qe),Bt.bind(di,Qe)}}return Qe}function Bu(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function zu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,F,G){const V=vt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),vt.get(T.texture).__webglTexture=F,vt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:G,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const G=vt.get(T);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};const Hu=I.createFramebuffer();this.setRenderTarget=function(T,F=0,G=0){C=T,A=F,E=G;let V=!0,O=null,et=!1,ut=!1;if(T){const ft=vt.get(T);if(ft.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(ft.__webglFramebuffer===void 0)Gt.setupRenderTarget(T);else if(ft.__hasExternalTextures)Gt.rebindTextures(T,vt.get(T.texture).__webglTexture,vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Et=T.depthTexture;if(ft.__boundDepthTexture!==Et){if(Et!==null&&vt.has(Et)&&(T.width!==Et.image.width||T.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(T)}}const Ct=T.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(ut=!0);const It=vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(It[F])?O=It[F][G]:O=It[F],et=!0):T.samples>0&&Gt.useMultisampledRTT(T)===!1?O=vt.get(T).__webglMultisampledFramebuffer:Array.isArray(It)?O=It[G]:O=It,P.copy(T.viewport),D.copy(T.scissor),U=T.scissorTest}else P.copy(yt).multiplyScalar(W).floor(),D.copy(Rt).multiplyScalar(W).floor(),U=Xt;if(G!==0&&(O=Hu),xt.bindFramebuffer(I.FRAMEBUFFER,O)&&V&&xt.drawBuffers(T,O),xt.viewport(P),xt.scissor(D),xt.setScissorTest(U),et){const ft=vt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,ft.__webglTexture,G)}else if(ut){const ft=F;for(let Ct=0;Ct<T.textures.length;Ct++){const It=vt.get(T.textures[Ct]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ct,It.__webglTexture,G,ft)}}else if(T!==null&&G!==0){const ft=vt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ft.__webglTexture,G)}S=-1},this.readRenderTargetPixels=function(T,F,G,V,O,et,ut,gt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(ft=ft[ut]),ft){xt.bindFramebuffer(I.FRAMEBUFFER,ft);try{const Ct=T.textures[gt],It=Ct.format,Et=Ct.type;if(!Lt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-V&&G>=0&&G<=T.height-O&&(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+gt),I.readPixels(F,G,V,O,bt.convert(It),bt.convert(Et),et))}finally{const Ct=C!==null?vt.get(C).__webglFramebuffer:null;xt.bindFramebuffer(I.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(T,F,G,V,O,et,ut,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(ft=ft[ut]),ft)if(F>=0&&F<=T.width-V&&G>=0&&G<=T.height-O){xt.bindFramebuffer(I.FRAMEBUFFER,ft);const Ct=T.textures[gt],It=Ct.format,Et=Ct.type;if(!Lt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Yt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Yt),I.bufferData(I.PIXEL_PACK_BUFFER,et.byteLength,I.STREAM_READ),T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+gt),I.readPixels(F,G,V,O,bt.convert(It),bt.convert(Et),0);const ce=C!==null?vt.get(C).__webglFramebuffer:null;xt.bindFramebuffer(I.FRAMEBUFFER,ce);const be=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Gd(I,be,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Yt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,et),I.deleteBuffer(Yt),I.deleteSync(be),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,G=0){const V=Math.pow(2,-G),O=Math.floor(T.image.width*V),et=Math.floor(T.image.height*V),ut=F!==null?F.x:0,gt=F!==null?F.y:0;Gt.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,ut,gt,O,et),xt.unbindTexture()};const Gu=I.createFramebuffer(),Vu=I.createFramebuffer();this.copyTextureToTexture=function(T,F,G=null,V=null,O=0,et=null){et===null&&(O!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=O,O=0):et=0);let ut,gt,ft,Ct,It,Et,Yt,ce,be;const fe=T.isCompressedTexture?T.mipmaps[et]:T.image;if(G!==null)ut=G.max.x-G.min.x,gt=G.max.y-G.min.y,ft=G.isBox3?G.max.z-G.min.z:1,Ct=G.min.x,It=G.min.y,Et=G.isBox3?G.min.z:0;else{const hn=Math.pow(2,-O);ut=Math.floor(fe.width*hn),gt=Math.floor(fe.height*hn),T.isDataArrayTexture?ft=fe.depth:T.isData3DTexture?ft=Math.floor(fe.depth*hn):ft=1,Ct=0,It=0,Et=0}V!==null?(Yt=V.x,ce=V.y,be=V.z):(Yt=0,ce=0,be=0);const he=bt.convert(F.format),At=bt.convert(F.type);let ve;F.isData3DTexture?(Gt.setTexture3D(F,0),ve=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Gt.setTexture2DArray(F,0),ve=I.TEXTURE_2D_ARRAY):(Gt.setTexture2D(F,0),ve=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const te=I.getParameter(I.UNPACK_ROW_LENGTH),Qe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Pi=I.getParameter(I.UNPACK_SKIP_PIXELS),tn=I.getParameter(I.UNPACK_SKIP_ROWS),bs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,fe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,fe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ct),I.pixelStorei(I.UNPACK_SKIP_ROWS,It),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Et);const ye=T.isDataArrayTexture||T.isData3DTexture,cn=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const hn=vt.get(T),qe=vt.get(F),$e=vt.get(hn.__renderTarget),bo=vt.get(qe.__renderTarget);xt.bindFramebuffer(I.READ_FRAMEBUFFER,$e.__webglFramebuffer),xt.bindFramebuffer(I.DRAW_FRAMEBUFFER,bo.__webglFramebuffer);for(let di=0;di<ft;di++)ye&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(T).__webglTexture,O,Et+di),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(F).__webglTexture,et,be+di)),I.blitFramebuffer(Ct,It,ut,gt,Yt,ce,ut,gt,I.DEPTH_BUFFER_BIT,I.NEAREST);xt.bindFramebuffer(I.READ_FRAMEBUFFER,null),xt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||T.isRenderTargetTexture||vt.has(T)){const hn=vt.get(T),qe=vt.get(F);xt.bindFramebuffer(I.READ_FRAMEBUFFER,Gu),xt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Vu);for(let $e=0;$e<ft;$e++)ye?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,hn.__webglTexture,O,Et+$e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,hn.__webglTexture,O),cn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,qe.__webglTexture,et,be+$e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qe.__webglTexture,et),O!==0?I.blitFramebuffer(Ct,It,ut,gt,Yt,ce,ut,gt,I.COLOR_BUFFER_BIT,I.NEAREST):cn?I.copyTexSubImage3D(ve,et,Yt,ce,be+$e,Ct,It,ut,gt):I.copyTexSubImage2D(ve,et,Yt,ce,Ct,It,ut,gt);xt.bindFramebuffer(I.READ_FRAMEBUFFER,null),xt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else cn?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(ve,et,Yt,ce,be,ut,gt,ft,he,At,fe.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(ve,et,Yt,ce,be,ut,gt,ft,he,fe.data):I.texSubImage3D(ve,et,Yt,ce,be,ut,gt,ft,he,At,fe):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,et,Yt,ce,ut,gt,he,At,fe.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,et,Yt,ce,fe.width,fe.height,he,fe.data):I.texSubImage2D(I.TEXTURE_2D,et,Yt,ce,ut,gt,he,At,fe);I.pixelStorei(I.UNPACK_ROW_LENGTH,te),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Qe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pi),I.pixelStorei(I.UNPACK_SKIP_ROWS,tn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,bs),et===0&&F.generateMipmaps&&I.generateMipmap(ve),xt.unbindTexture()},this.initRenderTarget=function(T){vt.get(T).__webglFramebuffer===void 0&&Gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Gt.setTextureCube(T,0):T.isData3DTexture?Gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Gt.setTexture2DArray(T,0):Gt.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){A=0,E=0,C=null,xt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}const oo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ss{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const px=new yo(-1,1,1,-1,0,1);class mx extends ne{constructor(){super(),this.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ft([0,2,0,0,2,0],2))}}const gx=new mx;class Bl{constructor(t){this._mesh=new Z(gx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,px)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class _x extends Ss{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof We?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=rr.clone(t.uniforms),this.material=new We({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Bl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class mh extends Ss{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class xx extends Ss{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class vx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Q);this._width=n.width,this._height=n.height,e=new Tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _x(oo),this.copyPass.material.blending=$n,this.clock=new Eu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}mh!==void 0&&(o instanceof mh?n=!0:o instanceof xx&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class yx extends Ss{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new lt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const Mx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new lt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class _s extends Ss{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Q(t.x,t.y):new Q(256,256),this.clearColor=new lt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Tn(s,o,{type:an}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Tn(s,o,{type:an});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Tn(s,o,{type:an});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=Mx;this.highPassUniforms=rr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new We({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Q(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=rr.clone(oo.uniforms),this.blendMaterial=new We({uniforms:this.copyUniforms,vertexShader:oo.vertexShader,fragmentShader:oo.fragmentShader,blending:Nn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new lt,this._oldClearAlpha=1,this._basic=new Pe,this._fsQuad=new Bl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new Q(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=_s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=_s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new We({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new We({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}_s.BlurDirectionX=new Q(1,0);_s.BlurDirectionY=new Q(0,1);const Zr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Sx extends Ss{constructor(){super(),this.uniforms=rr.clone(Zr.uniforms),this.material=new tp({name:Zr.name,uniforms:this.uniforms,vertexShader:Zr.vertexShader,fragmentShader:Zr.fragmentShader}),this._fsQuad=new Bl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ih?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===go?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Uh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class bx extends gp{constructor(t){super(t),this.type=an}parse(t){const o=function(C,S){switch(C){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(S||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(S||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(S||""))}},u=function(C,S,M){S=S||1024;let D=C.pos,U=-1,k=0,z="",H=String.fromCharCode.apply(null,new Uint16Array(C.subarray(D,D+128)));for(;0>(U=H.indexOf(`
`))&&k<S&&D<C.byteLength;)z+=H,k+=H.length,D+=128,H+=String.fromCharCode.apply(null,new Uint16Array(C.subarray(D,D+128)));return-1<U?(C.pos+=k+U+1,z+H.slice(0,U)):!1},d=function(C){const S=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,k={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let z,H;for((C.pos>=C.byteLength||!(z=u(C)))&&o(1,"no header found"),(H=z.match(S))||o(3,"bad initial token"),k.valid|=1,k.programtype=H[1],k.string+=z+`
`;z=u(C),z!==!1;){if(k.string+=z+`
`,z.charAt(0)==="#"){k.comments+=z+`
`;continue}if((H=z.match(M))&&(k.gamma=parseFloat(H[1])),(H=z.match(P))&&(k.exposure=parseFloat(H[1])),(H=z.match(D))&&(k.valid|=2,k.format=H[1]),(H=z.match(U))&&(k.valid|=4,k.height=parseInt(H[1],10),k.width=parseInt(H[2],10)),k.valid&2&&k.valid&4)break}return k.valid&2||o(3,"missing format specifier"),k.valid&4||o(3,"missing image size specifier"),k},f=function(C,S,M){const P=S;if(P<8||P>32767||C[0]!==2||C[1]!==2||C[2]&128)return new Uint8Array(C);P!==(C[2]<<8|C[3])&&o(3,"wrong scanline width");const D=new Uint8Array(4*S*M);D.length||o(4,"unable to allocate buffer space");let U=0,k=0;const z=4*P,H=new Uint8Array(4),j=new Uint8Array(z);let W=M;for(;W>0&&k<C.byteLength;){k+4>C.byteLength&&o(1),H[0]=C[k++],H[1]=C[k++],H[2]=C[k++],H[3]=C[k++],(H[0]!=2||H[1]!=2||(H[2]<<8|H[3])!=P)&&o(3,"bad rgbe scanline format");let st=0,at;for(;st<z&&k<C.byteLength;){at=C[k++];const Rt=at>128;if(Rt&&(at-=128),(at===0||st+at>z)&&o(3,"bad scanline data"),Rt){const Xt=C[k++];for(let re=0;re<at;re++)j[st++]=Xt}else j.set(C.subarray(k,k+at),st),st+=at,k+=at}const yt=P;for(let Rt=0;Rt<yt;Rt++){let Xt=0;D[U]=j[Rt+Xt],Xt+=P,D[U+1]=j[Rt+Xt],Xt+=P,D[U+2]=j[Rt+Xt],Xt+=P,D[U+3]=j[Rt+Xt],U+=4}W--}return D},g=function(C,S,M,P){const D=C[S+3],U=Math.pow(2,D-128)/255;M[P+0]=C[S+0]*U,M[P+1]=C[S+1]*U,M[P+2]=C[S+2]*U,M[P+3]=1},_=function(C,S,M,P){const D=C[S+3],U=Math.pow(2,D-128)/255;M[P+0]=br.toHalfFloat(Math.min(C[S+0]*U,65504)),M[P+1]=br.toHalfFloat(Math.min(C[S+1]*U,65504)),M[P+2]=br.toHalfFloat(Math.min(C[S+2]*U,65504)),M[P+3]=br.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;const p=d(m),y=p.width,v=p.height,x=f(m.subarray(m.pos),y,v);let w,A,E;switch(this.type){case Ke:E=x.length/4;const C=new Float32Array(E*4);for(let M=0;M<E;M++)g(x,M*4,C,M*4);w=C,A=Ke;break;case an:E=x.length/4;const S=new Uint16Array(E*4);for(let M=0;M<E;M++)_(x,M*4,S,M*4);w=S,A=an;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:v,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:A}}setDataType(t){return this.type=t,this}load(t,e,n,i){function s(o,a){switch(o.type){case Ke:case an:o.colorSpace=Xe,o.minFilter=Ee,o.magFilter=Ee,o.generateMipmaps=!1,o.flipY=!0;break}e&&e(o,a)}return super.load(t,s,n,i)}}class Tx extends bx{constructor(t){console.warn("RGBELoader has been deprecated. Please use HDRLoader instead."),super(t)}}const Sn=(r,t,e)=>Math.max(t,Math.min(e,r)),ue=(r,t,e)=>r+(t-r)*e,Te=(r,t,e)=>{const n=Sn((e-r)/(t-r),0,1);return n*n*(3-2*n)},rn=(r,t,e,n)=>ue(r,t,1-Math.exp(-e*n));function sn(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function $r(r,t){let e=Math.imul(r|0,374761393)^Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),e^=e>>>16,(e>>>0)/4294967295}const Jr=(r,t)=>{const e=r%t;return e<0?e+t:e};function wx(r,t,e=8){const n=Math.floor(r),i=Math.floor(t),s=r-n,o=t-i,a=s*s*(3-2*s),l=o*o*(3-2*o),c=Jr(n,e),h=Jr(i,e),u=Jr(n+1,e),d=Jr(i+1,e),f=$r(c,h),g=$r(u,h),_=$r(c,d),m=$r(u,d);return ue(ue(f,g,a),ue(_,m,a),l)}function Us(r,t,e=4,n=8){let i=0,s=.5,o=0,a=n;for(let l=0;l<e;l++)i+=wx(r*a,t*a,a)*s,o+=s,s*=.5,a*=2;return i/o}function hr(r,t,e){const n=document.createElement("canvas");n.width=r,n.height=t;const i=n.getContext("2d");return e&&e(i,r,t),n}function Ci(r,t,e,{repeat:n=[1,1],srgb:i=!0,renderer:s=null,filter:o=Ee}={}){const a=hr(r,t,e),l=new qs(a);return l.wrapS=l.wrapT=ti,l.repeat.set(n[0],n[1]),s&&(l.anisotropy=Math.min(s.capabilities.getMaxAnisotropy(),8)),l.magFilter=o,l.minFilter=bn,i&&(l.colorSpace=pe),l.needsUpdate=!0,l}function Fs(r,t="",{width:e=512,height:n=256,bg:i="#23342b",fg:s="#e8dfc7",border:o=!0,font:a="600 66px Georgia, serif",subFont:l="500 24px Arial, sans-serif",grain:c=!0}={}){return Ci(e,n,(h,u,d)=>{if(h.fillStyle=i,h.fillRect(0,0,u,d),o&&(h.strokeStyle=s,h.lineWidth=Math.max(3,u*.012),h.strokeRect(u*.035,d*.07,u*.93,d*.86)),h.fillStyle=s,h.textAlign="center",h.textBaseline="middle",h.font=a,h.fillText(r,u/2,t?d*.43:d*.52),t&&(h.globalAlpha=.78,h.font=l,h.fillText(t,u/2,d*.71),h.globalAlpha=1),c)for(let f=0;f<1700;f++){const g=Math.random()*.07;h.fillStyle=Math.random()>.5?`rgba(255,245,220,${g})`:`rgba(0,0,0,${g})`,h.fillRect(Math.random()*u,Math.random()*d,1+Math.random()*2,1+Math.random()*2)}})}function ca(r="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){return Ci(128,128,(e,n,i)=>{const s=e.createRadialGradient(n/2,i/2,0,n/2,i/2,n/2);s.addColorStop(0,r),s.addColorStop(.38,r.replace(/[\d.]+\)$/,"0.45)")),s.addColorStop(1,t),e.fillStyle=s,e.fillRect(0,0,n,i)},{srgb:!0})}function Ex(){return Ci(512,256,(r,t,e)=>{r.clearRect(0,0,t,e);for(let n=0;n<26;n++){const i=t*(.18+Math.random()*.64),s=e*(.38+Math.random()*.26),o=30+Math.random()*90,a=14+Math.random()*40,l=r.createRadialGradient(i,s,0,i,s,o);l.addColorStop(0,`rgba(245,241,230,${.13+Math.random()*.12})`),l.addColorStop(.6,`rgba(235,231,218,${.05+Math.random()*.06})`),l.addColorStop(1,"rgba(230,225,210,0)"),r.save(),r.translate(i,s),r.scale(1,a/o),r.fillStyle=l,r.beginPath(),r.arc(0,0,o,0,Math.PI*2),r.fill(),r.restore()}},{srgb:!0})}function Ax(r){return Number.isFinite(r)?Math.abs(r)>=1e3?`${(r/1e3).toFixed(1)} km`:`${Math.max(0,Math.round(r/10)*10)} m`:"—"}function gh(r){const t=(r%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Os(r,t,e){const n=(r-t)/e;return Math.exp(-n*n)}function zl(r){const e=`${"./".replace(/\/$/,"")}/assets/${r.replace(/^\//,"")}`;return new URL(e,window.location.href).href}const Du={asphalt:{map:"textures/asphalt_01_diffuse.jpg",normalMap:"textures/asphalt_01_nor_gl.jpg",roughnessMap:"textures/asphalt_01_rough.jpg"},gravel:{map:"textures/bicolour_gravel_diffuse.jpg",normalMap:"textures/bicolour_gravel_nor_gl.jpg",roughnessMap:"textures/bicolour_gravel_rough.jpg"},ground:{normalMap:"textures/grass_ground_nor_gl.jpg",roughnessMap:"textures/grass_ground_rough.jpg"},plaster:{map:"textures/clay_plaster_diffuse.jpg",normalMap:"textures/clay_plaster_nor_gl.jpg",roughnessMap:"textures/clay_plaster_rough.jpg"},wood:{map:"textures/wood_planks_diffuse.jpg",normalMap:"textures/wood_planks_nor_gl.jpg",roughnessMap:"textures/wood_planks_rough.jpg"},darkWood:{map:"textures/dark_wooden_planks_diffuse.jpg",normalMap:"textures/dark_wooden_planks_nor_gl.jpg",roughnessMap:"textures/dark_wooden_planks_rough.jpg"},roof:{map:"textures/clay_roof_tiles_02_diffuse.jpg",normalMap:"textures/clay_roof_tiles_02_nor_gl.jpg",roughnessMap:"textures/clay_roof_tiles_02_rough.jpg"},metal:{map:"textures/metal_plate_diffuse.jpg",normalMap:"textures/metal_plate_nor_gl.jpg",roughnessMap:"textures/metal_plate_rough.jpg"},rust:{map:"textures/rust_coarse_01_diffuse.jpg",normalMap:"textures/rust_coarse_01_nor_gl.jpg",roughnessMap:"textures/rust_coarse_01_rough.jpg"},concrete:{map:"textures/concrete_wall_007_diffuse.jpg",normalMap:"textures/concrete_wall_007_nor_gl.jpg",roughnessMap:"textures/concrete_wall_007_rough.jpg"}};function Rx(){return Object.values(Du).reduce((r,t)=>r+Object.keys(t).length,0)}function Cx(r,t){return new Promise(e=>{r.load(zl(t),n=>e(n),void 0,()=>{console.warn("Could not load texture",t),e(null)})})}function Px(r,t){return r?(r.wrapS=r.wrapT=ti,r.colorSpace=t==="map"?pe:Yn,r.anisotropy=8,r.needsUpdate=!0,r):null}async function Lx(r,t=()=>{}){const e=new Tu;e.setCrossOrigin("anonymous");const n=Rx();let i=0;const s={};for(const[o,a]of Object.entries(Du)){const l={},c=Object.entries(a).map(async([u,d])=>{const f=await Cx(e,d);return i+=1,t(i/n),[u,Px(f,u)]}),h=await Promise.all(c);for(const[u,d]of h)l[u]=d;s[o]=l}return s}function Ix(r){const t=Ci(512,512,(e,n,i)=>{const s=e.createLinearGradient(0,0,n,i);s.addColorStop(0,"#536f45"),s.addColorStop(.5,"#67834e"),s.addColorStop(1,"#4b663e"),e.fillStyle=s,e.fillRect(0,0,n,i);for(let o=0;o<16e3;o++){const a=Math.random()*n,l=Math.random()*i,c=2+Math.random()*7,h=Math.random();e.strokeStyle=h>.75?"rgba(150,172,103,.40)":h>.42?"rgba(102,132,73,.52)":"rgba(48,72,44,.44)",e.lineWidth=.7+Math.random()*.8,e.beginPath(),e.moveTo(a,l),e.lineTo(a+(Math.random()-.5)*2.2,l-c),e.stroke()}for(let o=0;o<300;o++)e.fillStyle=Math.random()>.5?"rgba(184,188,138,.18)":"rgba(42,57,36,.17)",e.beginPath(),e.ellipse(Math.random()*n,Math.random()*i,2+Math.random()*7,1+Math.random()*2,Math.random()*3,0,Math.PI*2),e.fill()},{repeat:[1,1],srgb:!0,renderer:r});return t.repeat.set(90,430),t}function ha(r,t,e){if(!r)return null;const n=r.clone();return n.wrapS=n.wrapT=ti,n.repeat.set(t,e),n.needsUpdate=!0,n}function Re(r={}){return new Ut({roughness:.9,metalness:0,...r})}function Dx(r,t){const e=(i,s,o={})=>Re({map:ha(i.map,s[0],s[1]),normalMap:ha(i.normalMap,s[0],s[1]),roughnessMap:ha(i.roughnessMap,s[0],s[1]),normalScale:new Q(.55,.55),...o}),n={terrain:(()=>{const i=e(t.ground,[70,70],{color:16777215,vertexColors:!0,roughness:1,metalness:0,normalScale:new Q(.44,.44)});return i.map=Ix(r),i.normalMap&&i.normalMap.repeat.set(90,430),i.roughnessMap&&i.roughnessMap.repeat.set(90,430),i.needsUpdate=!0,i})(),road:e(t.asphalt,[1,1],{color:12040370,roughness:.94,metalness:.02,normalScale:new Q(.35,.35)}),shoulder:e(t.gravel,[1,1],{color:10986126,roughness:1}),gravel:e(t.gravel,[8,8],{color:11049859,roughness:1}),dirt:e(t.ground,[8,8],{color:9206621,roughness:1}),plaster:e(t.plaster,[2,1.2],{color:13090215,roughness:.94}),plasterDark:e(t.plaster,[2,1.2],{color:9011052,roughness:.96}),wood:e(t.wood,[2,1.3],{color:10257250,roughness:.92}),darkWood:e(t.darkWood,[2,1.3],{color:6705983,roughness:.94}),roof:e(t.roof,[3,2],{color:9204833,roughness:.9}),roofDark:e(t.roof,[3,2],{color:6049865,roughness:.92}),concrete:e(t.concrete,[2,1],{color:11183773,roughness:.95}),concreteDark:e(t.concrete,[2,1],{color:7302504,roughness:.94}),metal:e(t.metal,[2,2],{color:9014921,roughness:.45,metalness:.66,envMapIntensity:.8}),darkMetal:e(t.metal,[2,2],{color:4014656,roughness:.5,metalness:.7,envMapIntensity:.75}),rust:e(t.rust,[2,2],{color:10121816,roughness:.86,metalness:.25}),black:Re({color:1119249,roughness:.5,metalness:.35}),rubber:Re({color:1250323,roughness:.94}),line:Re({color:14209203,roughness:.74}),lineYellow:Re({color:13280858,roughness:.78}),glass:new ln({color:9347747,roughness:.08,metalness:.05,transparent:!0,opacity:.24,side:Jt,depthWrite:!1,envMapIntensity:1.1}),darkGlass:new Ut({color:857880,roughness:.18,metalness:.25,transparent:!0,opacity:.78,side:Jt}),puddle:new ln({color:9280666,roughness:.04,metalness:.12,transparent:!0,opacity:.46,side:Jt,depthWrite:!1,envMapIntensity:1.3,clearcoat:1,clearcoatRoughness:.04}),water:new Ut({color:5271149,roughness:.1,metalness:.24,transparent:!0,opacity:.85,envMapIntensity:1.2,side:Jt}),windowLit:new Ut({color:3878172,emissive:16758108,emissiveIntensity:1.5,roughness:.3}),windowDark:Re({color:1120793,roughness:.24,metalness:.2}),lamp:new Ut({color:4206873,emissive:16760169,emissiveIntensity:2.6,roughness:.36}),redLight:new Ut({color:3280909,emissive:12856608,emissiveIntensity:.3,roughness:.28}),amberLight:new Ut({color:3350539,emissive:16752438,emissiveIntensity:.25,roughness:.3}),cloud:new Pe({map:Ex(),transparent:!0,opacity:.4,depthWrite:!1,side:Jt,toneMapped:!1}),mist:new ho({map:ca("rgba(221,225,216,0.55)","rgba(221,225,216,0)"),transparent:!0,opacity:.24,depthWrite:!1,toneMapped:!1}),smoke:new hi({map:ca("rgba(183,166,135,0.8)","rgba(183,166,135,0)"),color:11971220,size:1.4,transparent:!0,opacity:.38,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}),firefly:new hi({map:ca("rgba(255,232,168,1)","rgba(255,214,120,0)"),color:16766076,size:.5,transparent:!0,opacity:.9,depthWrite:!1,blending:Nn,toneMapped:!1})};return n.roadline=new Ut({color:13617066,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}),n.roadedge=new Ut({color:13156516,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),n.wetRoad=n.road.clone(),n.wetRoad.roughness=.38,n.wetRoad.color=new lt(9148309),n.wetRoad.envMapIntensity=1.4,n.signPost=n.darkMetal,n.tent=Re({color:5858640,roughness:1,side:Jt}),n.cloth=Re({color:7628367,roughness:1,side:Jt}),n.seat=Re({color:4799793,roughness:.94}),n.leather=Re({color:5193777,roughness:.84}),n.dashboard=Re({color:3026215,roughness:.78,metalness:.08}),n.dashWood=Re({color:7033401,roughness:.7}),n.truckPaint=Nx(r),n.rustTruck=n.rust.clone(),n.rustTruck.color=new lt(9263931),n.rustTruck.roughness=.92,n.ground=n.terrain,n.paper=Re({color:14275263,roughness:.92,side:Jt}),n.canvas=Re({color:10326651,roughness:1,side:Jt}),n.tarp=Re({color:5595215,roughness:1,side:Jt}),n.tyre=n.rubber,n.window=n.glass,n.bark=Re({color:4930092,roughness:1}),n.pine=Re({color:3098164,roughness:1}),n.pineLight=Re({color:4874824,roughness:1}),n.bush=n.pine,n.rock=n.concreteDark,n.wallpaper=n.plasterDark,n.white=Re({color:14999506,roughness:.9}),n.roadLine=n.line,n.amber=n.amberLight,n.red=n.redLight,n}function Nx(r){const t=Ci(512,512,(e,n,i)=>{e.fillStyle="#777b6f",e.fillRect(0,0,n,i);for(let s=0;s<9e3;s++){const o=.02+Math.random()*.08;e.fillStyle=Math.random()>.5?`rgba(225,218,196,${o})`:`rgba(20,22,18,${o})`,e.fillRect(Math.random()*n,Math.random()*i,1+Math.random()*3,1+Math.random()*5)}for(let s=0;s<35;s++){const o=Math.random()*n,a=Math.random()*i,l=4+Math.random()*34,c=e.createRadialGradient(o,a,0,o,a,l);c.addColorStop(0,`rgba(112,58,34,${.18+Math.random()*.32})`),c.addColorStop(.55,`rgba(126,70,42,${.08+Math.random()*.15})`),c.addColorStop(1,"rgba(126,70,42,0)"),e.fillStyle=c,e.beginPath(),e.ellipse(o,a,l,l*(.4+Math.random()*.7),Math.random()*3,0,Math.PI*2),e.fill()}for(let s=0;s<65;s++)e.strokeStyle=`rgba(224,214,187,${.04+Math.random()*.12})`,e.lineWidth=.5+Math.random()*1.2,e.beginPath(),e.moveTo(Math.random()*n,Math.random()*i),e.lineTo(Math.random()*n,Math.random()*i),e.stroke();e.strokeStyle="rgba(28,31,26,.28)",e.lineWidth=2;for(let s=0;s<12;s++){e.beginPath();let o=Math.random()*n,a=Math.random()*i;e.moveTo(o,a);for(let l=0;l<6;l++)o+=(Math.random()-.5)*32,a+=4+Math.random()*28,e.lineTo(o,a);e.stroke()}},{repeat:[1,1],renderer:r});return Re({map:t,color:12105640,roughness:.76,metalness:.22,envMapIntensity:.7})}function Ux(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new ne;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<r.length;++d){const f=r[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=_h(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);const g=_h(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function _h(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new xe(o,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function xh(r,t){if(t===pd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===nl||t===Yh){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===nl)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class Fx extends Ri{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Hx(e)}),this.register(function(e){return new Gx(e)}),this.register(function(e){return new $x(e)}),this.register(function(e){return new Jx(e)}),this.register(function(e){return new Qx(e)}),this.register(function(e){return new Wx(e)}),this.register(function(e){return new Xx(e)}),this.register(function(e){return new qx(e)}),this.register(function(e){return new Yx(e)}),this.register(function(e){return new zx(e)}),this.register(function(e){return new jx(e)}),this.register(function(e){return new Vx(e)}),this.register(function(e){return new Zx(e)}),this.register(function(e){return new Kx(e)}),this.register(function(e){return new kx(e)}),this.register(function(e){return new tv(e)}),this.register(function(e){return new ev(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Zs.extractUrlBase(t);o=Zs.resolveURL(c,this.path)}else o=Zs.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new Dl(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Nu){try{o[qt.KHR_BINARY_GLTF]=new nv(t)}catch(u){i&&i(u);return}s=JSON.parse(o[qt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new mv(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case qt.KHR_MATERIALS_UNLIT:o[u]=new Bx;break;case qt.KHR_DRACO_MESH_COMPRESSION:o[u]=new iv(s,this.dracoLoader);break;case qt.KHR_TEXTURE_TRANSFORM:o[u]=new sv;break;case qt.KHR_MESH_QUANTIZATION:o[u]=new rv;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function Ox(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const qt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class kx{constructor(t){this.parser=t,this.name=qt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new lt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Xe);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new mo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new wi(h),c.distance=u;break;case"spot":c=new Ul(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Pn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class Bx{constructor(){this.name=qt.KHR_MATERIALS_UNLIT}getMaterialType(){return Pe}extendParams(t,e,n){const i=[];t.color=new lt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Xe),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,pe))}return Promise.all(i)}}class zx{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class Hx{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Q(a,a)}return Promise.all(s)}}class Gx{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Vx{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class Wx{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new lt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Xe)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,pe)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class Xx{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class qx{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new lt().setRGB(a[0],a[1],a[2],Xe),Promise.all(s)}}class Yx{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class jx{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new lt().setRGB(a[0],a[1],a[2],Xe),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,pe)),Promise.all(s)}}class Kx{constructor(t){this.parser=t,this.name=qt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class Zx{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class $x{constructor(t){this.parser=t,this.name=qt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class Jx{constructor(t){this.parser=t,this.name=qt.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class Qx{constructor(t){this.parser=t,this.name=qt.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class tv{constructor(t){this.name=qt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class ev{constructor(t){this.name=qt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==fn.TRIANGLES&&c.mode!==fn.TRIANGLE_STRIP&&c.mode!==fn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const _=new Dt,m=new R,p=new on,y=new R(1,1,1),v=new Qi(g.geometry,g.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&y.fromBufferAttribute(l.SCALE,x),v.setMatrixAt(x,_.compose(m,p,y));for(const x in l)if(x==="_COLOR_0"){const w=l[x];v.instanceColor=new sl(w.array,w.itemSize,w.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);me.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Nu="glTF",ks=12,vh={JSON:1313821514,BIN:5130562};class nv{constructor(t){this.name=qt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,ks),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Nu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ks,s=new DataView(t,ks);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===vh.JSON){const c=new Uint8Array(t,ks+o,a);this.content=n.decode(c)}else if(l===vh.BIN){const c=ks+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class iv{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=ul[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=ul[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=ss[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(f)},a,c,Xe,d)})})}}class sv{constructor(){this.name=qt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class rv{constructor(){this.name=qt.KHR_MESH_QUANTIZATION}}class Uu extends ur{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,_=g-c,m=-2*f+3*d,p=f-d,y=1-m,v=p-d+u;for(let x=0;x!==a;x++){const w=o[_+x+a],A=o[_+x+l]*h,E=o[g+x+a],C=o[g+x]*h;s[x]=y*w+v*A+m*E+p*C}return s}}const ov=new on;class av extends Uu{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return ov.fromArray(s).normalize().toArray(s),s}}const fn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ss={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yh={9728:ke,9729:Ee,9984:Bh,9985:Qr,9986:zs,9987:bn},Mh={33071:In,33648:ao,10497:ti},ua={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ul={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ai={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lv={CUBICSPLINE:void 0,LINEAR:nr,STEP:er},da={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cv(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qn})),r.DefaultMaterial}function vi(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Pn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function hv(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function uv(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dv(r){let t;const e=r.extensions&&r.extensions[qt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+fa(e.attributes):t=r.indices+":"+fa(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+fa(r.targets[n]);return t}function fa(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function dl(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fv(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const pv=new Dt;class mv{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Ox,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Tu(this.options.manager):this.textureLoader=new Mp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Dl(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return vi(s,a,i),Pn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[qt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(Zs.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=ua[i.type],a=ss[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new xe(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=ua[i.type],c=ss[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==u){const p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let v=e.cache.get(y);v||(_=new c(a,p*f,i.count*f/h),v=new ou(_,f/h),e.cache.add(y,v)),m=new or(v,l,d%f/h,g)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),m=new xe(_,l,g);if(i.sparse!==void 0){const p=ua.SCALAR,y=ss[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,w=new y(o[1],v,i.sparse.count*p),A=new c(o[2],x,i.sparse.count*l);a!==null&&(m=new xe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,C=w.length;E<C;E++){const S=w[E];if(m.setX(S,A[E*l]),l>=2&&m.setY(S,A[E*l+1]),l>=3&&m.setZ(S,A[E*l+2]),l>=4&&m.setW(S,A[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(s.samplers||{})[o.sampler]||{};return h.magFilter=yh[d.magFilter]||Ee,h.minFilter=yh[d.minFilter]||bn,h.wrapS=Mh[d.wrapS]||ti,h.wrapT=Mh[d.wrapT]||ti,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ke&&h.minFilter!==Ee,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(_){const m=new Le(_);m.needsUpdate=!0,d(m)}),e.load(Zs.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Pn(u,o),u.userData.mimeType=o.mimeType||fv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[qt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[qt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[qt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new hi,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new uo,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Ut}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},l=s.extensions||{},c=[];if(l[qt.KHR_MATERIALS_UNLIT]){const u=i[qt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new lt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Xe),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,pe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=Jt);const h=s.alphaMode||da.OPAQUE;if(h===da.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===da.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Pe&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Q(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Pe&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Pe){const u=s.emissiveFactor;a.emissive=new lt().setRGB(u[0],u[1],u[2],Xe)}return s.emissiveTexture!==void 0&&o!==Pe&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,pe)),Promise.all(c).then(function(){const u=new o(a);return s.name&&(u.name=s.name),Pn(u,s),e.associations.set(u,{materials:t}),s.extensions&&vi(i,u,s),u})}createUniqueName(t){const e=le.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[qt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Sh(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=dv(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[qt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Sh(new ne,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?cv(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],m=o[f];let p;const y=c[f];if(m.mode===fn.TRIANGLES||m.mode===fn.TRIANGLE_STRIP||m.mode===fn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new _f(_,y):new Z(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===fn.TRIANGLE_STRIP?p.geometry=xh(p.geometry,Yh):m.mode===fn.TRIANGLE_FAN&&(p.geometry=xh(p.geometry,nl));else if(m.mode===fn.LINES)p=new cu(_,y);else if(m.mode===fn.LINE_STRIP)p=new vo(_,y);else if(m.mode===fn.LINE_LOOP)p=new bf(_,y);else if(m.mode===fn.POINTS)p=new Ti(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&uv(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Pn(p,s),m.extensions&&vi(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&vi(i,u[0],s),u[0];const d=new zt;s.extensions&&vi(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ve(so.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new yo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Pn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Dt;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new wl(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let v=0,x=d.length;v<x;v++){const w=d[v],A=f[v],E=g[v],C=_[v],S=m[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const M=n._createAnimationTracks(w,A,E,C,S);if(M)for(let P=0;P<M.length;P++)p.push(M[P])}const y=new cp(s,void 0,p);return Pn(y,i),y})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,pv)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new lu:c.length>1?h=new zt:c.length===1?h=c[0]:h=new me,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Pn(h,s),s.extensions&&vi(n,h,s),s.matrix!==void 0){const u=new Dt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new zt;n.name&&(s.name=i.createUniqueName(n.name)),Pn(s,n),n.extensions&&vi(e,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof wn||d instanceof Le)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,l=[];ai[s.path]===ai.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ai[s.path]){case ai.weights:c=ps;break;case ai.rotation:c=ms;break;case ai.translation:case ai.scale:c=gs;break;default:n.itemSize===1?c=ps:c=gs;break}const h=i.interpolation!==void 0?lv[i.interpolation]:nr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+ai[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=dl(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof ms?av:Uu;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function gv(r,t,e){const n=t.attributes,i=new En;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){const h=dl(ss[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new R,l=new R;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=dl(ss[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new Fn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Sh(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=ul[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return Kt.workingColorSpace!==Xe&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Kt.workingColorSpace}" not supported.`),Pn(r,t),gv(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?hv(r,t.targets,e):r})}const bh=["pine_a","pine_b","pine_c","pine_snow","pine_autumn","birch_tree","tree_oak","dead_tree","tree_a","tree_large","tree_fall","bush","bush_flowers","fern","tall_grass","grass_wispy","rock_large","rock_medium","rock_small","wood_log","pickup_truck","broken_car","sedan","suv"];async function _v(r=()=>{}){const t=new Fx,e={};let n=0;const i=bh.map(async s=>{try{const o=await t.loadAsync(zl(`models/${s}.glb`));e[s]=o.scene}catch(o){console.warn(`Could not load model ${s}`,o),e[s]=null}n+=1,r(n/bh.length)});return await Promise.all(i),e}function xv(r){let t=r.clone();t.index&&(t=t.toNonIndexed());for(const e of Object.keys(t.attributes))["position","normal","uv","color"].includes(e)||t.deleteAttribute(e);if(t.attributes.normal||t.computeVertexNormals(),!t.attributes.uv){const e=t.attributes.position.count;t.setAttribute("uv",new xe(new Float32Array(e*2),2))}if(!t.attributes.color){const e=t.attributes.position.count;t.setAttribute("color",new xe(new Float32Array(e*3).fill(1),3))}return t}function vv(r,t="model"){if(!r)return null;r.updateMatrixWorld(!0);const e=new En().setFromObject(r);if(e.isEmpty())return null;const n=new R,i=new R;e.getSize(n),e.getCenter(i);const s=Math.max(.1,n.y),o=new Map;r.traverse(l=>{if(!l.isMesh||!l.visible||!l.geometry)return;const c=Array.isArray(l.material)?l.material:[l.material];c.length;const h=c[0];if(!h)return;const u=h.uuid+":"+(h.name||"");if(!o.has(u)){const f=h.clone();f.name=h.name||"material",f.transparent&&f.alphaTest===0&&(f.transparent=!1,f.alphaTest=.4,f.depthWrite=!0,f.side=Jt),f.shadowSide=Jt,o.set(u,{material:f,geometries:[]})}const d=xv(l.geometry);d.applyMatrix4(l.matrixWorld),o.get(u).geometries.push(d)});const a=[];for(const{material:l,geometries:c}of o.values()){if(!c.length)continue;const h=Ux(c,!1);h&&(h.translate(-i.x,-e.min.y,-i.z),h.computeBoundingBox(),h.computeBoundingSphere(),a.push({geometry:h,material:l}))}return{name:t,parts:a,height:s,radius:Math.max(n.x,n.z)*.5,size:n}}function yv(r){if(!r)return null;const t=r.clone(!0);t.updateMatrixWorld(!0);const e=new En().setFromObject(t),n=new R,i=new R;e.getCenter(n),e.getSize(i);const s=new zt;return t.position.x-=n.x,t.position.z-=n.z,t.position.y-=e.min.y,s.add(t),s.userData.size=i,t.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!0)}),s}function Mv(r,{height:t=8,strength:e=.12}={}){const n={value:0},i={value:Math.max(.3,t*.82)},s={value:e},o={uWindTime:n,uWindHeight:i,uWindStrength:s};return r.onBeforeCompile=a=>{a.uniforms.uWindTime=n,a.uniforms.uWindHeight=i,a.uniforms.uWindStrength=s,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
        uniform float uWindTime;
        uniform float uWindHeight;
        uniform float uWindStrength;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 windOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
        #else
          vec3 windOrigin = vec3(0.0);
        #endif
        float windBend = smoothstep(0.0, uWindHeight, position.y);
        float windA = sin(uWindTime * 1.05 + windOrigin.x * 0.17 + windOrigin.z * 0.115 + position.y * 0.07);
        float windB = sin(uWindTime * 2.31 + windOrigin.z * 0.31 + windOrigin.x * 0.08) * 0.35;
        transformed.x += (windA + windB) * uWindStrength * windBend;
        transformed.z += (windA * 0.62 - windB * 0.2) * uWindStrength * windBend;`),r.userData.shader=a},r.customProgramCacheKey=()=>"aftermiles-wind-v1",r.userData.windUniforms=o,r.userData.windBaseMaterial=r,o}function Sv(r,t){for(const e of r)e.uWindTime.value=t}const Je=4.6,Th=-140,wh=5700,li=[{id:"countryside",index:0,name:"Forgotten Countryside",short:"Countryside",z:100,kicker:"A quiet place to begin",description:"An old campsite at the edge of the pines. The keys are still in the truck.",color:"#d9b47b"},{id:"village",index:1,name:"Old Village",short:"Old Village",z:1510,kicker:"Mile 01",description:"Houses with no lights. A petrol station with no petrol. The road passes through anyway.",color:"#cf9f68"},{id:"pass",index:2,name:"Mountain Pass",short:"Mountain Pass",z:2990,kicker:"Mile 02",description:"The air turns thin and cold. For a little while, the whole world is stone and sky.",color:"#9ca6a2"},{id:"lakeside",index:3,name:"Lakeside",short:"Lakeside",z:4380,kicker:"Mile 03",description:"Still water, a dock that no longer creaks, and a place to leave the engine running.",color:"#8fa9aa"},{id:"eden",index:4,name:"Eden",short:"Eden",z:5460,kicker:"Mile 04",description:"A small settlement that kept the lights on. The end of the road, for now.",color:"#c7c389"}],$t={day:{top:"#557b9e",horizon:"#ddcfb6",ground:"#8f978b",sun:"#ffe2af",cloudLight:"#fff1d7",cloudShadow:"#8f9c9d",fog:"#a9b2a5"},golden:{top:"#43677f",horizon:"#e8a568",ground:"#7d715e",sun:"#ffc47a",cloudLight:"#ffd19f",cloudShadow:"#7e7179",fog:"#aa8e73"},dusk:{top:"#28334e",horizon:"#bc7664",ground:"#565a5a",sun:"#ff8f5d",cloudLight:"#dba68f",cloudShadow:"#5e5c68",fog:"#706b73"},night:{top:"#060b17",horizon:"#1b293b",ground:"#20272d",sun:"#d7e3ff",cloudLight:"#394451",cloudShadow:"#151c25",fog:"#161d28"}};function Me(r,t,e){return new lt(r).lerp(new lt(t),e)}function bv(){return Ci(256,256,(r,t,e)=>{const n=r.createImageData(t,e),i=new Float32Array(t*e);for(let s=0;s<e;s++)for(let o=0;o<t;o++){const a=Math.sin(o*.12+Math.sin(s*.03)*2.4)*.35+Math.sin(s*.18+Math.cos(o*.045)*2.1)*.28+Math.sin((o+s)*.07)*.16+(Math.random()-.5)*.02;i[s*t+o]=a}for(let s=0;s<e;s++)for(let o=0;o<t;o++){const a=(o-1+t)%t,l=(o+1)%t,c=(s-1+e)%e,h=(s+1)%e,u=i[s*t+l]-i[s*t+a],d=i[h*t+o]-i[c*t+o],f=-u*3.2,g=-d*3.2,_=1,m=1/Math.hypot(f,g,_),p=(s*t+o)*4;n.data[p]=(f*m*.5+.5)*255,n.data[p+1]=(g*m*.5+.5)*255,n.data[p+2]=(_*m*.5+.5)*255,n.data[p+3]=255}r.putImageData(n,0,0)},{repeat:[1,1],srgb:!1})}class Tv{constructor(t,e){this.scene=t,this.renderer=e,this.group=new zt,this.group.name="AFTERMILES_WORLD",t.add(this.group),this.materials=null,this.textures=null,this.models={},this.templates={},this.vehicleTemplates={},this.windUniforms=[],this.mistSprites=[],this.birds=[],this.lampMaterials=[],this.windowMaterials=[],this.headlightZones=[],this.colliders=[],this.cloudSprites=[],this.puddle=null,this.rainPoints=null,this.motes=null,this.fireflies=null,this.time=17.48,this.timeSpeed=.0024,this.night=0,this.sunElevation=.3,this.weather="clear",this.weatherMode="auto",this.wetness=0,this.weatherTimer=90,this.rainStrength=0,this._lastZone=0,this.pads=[],this._makePads(),this._lake={z:4380,x:this.roadX(4380)-150,level:this.roadY(4380)-3.2,rx:130,rz:360},this._bridge={z:2100,half:55},this._tunnel={start:3160,end:3250},this._tmpColor=new lt,this._tmpVec=new R,this._tmpVec2=new R,this._tmpQuat=new on,this._tmpMat=new Dt}_makePads(){const t=(a,l,c,h,u=null)=>({x:a,z:l,rx:c,rz:h,y:u??this.roadY(l)-.7}),e=this.roadX(1510),n=this.roadX(100),i=this.roadX(2860),s=this.roadX(4380),o=this.roadX(5460);this.pads=[t(n-22,95,34,38),t(e-27,1450,34,50),t(e+26,1510,34,48),t(e+20,1590,34,35),t(i-22,2850,30,35),t(s+22,4380,34,40),t(o-24,5420,36,48),t(o+23,5480,36,48),t(o,5530,30,32)]}async init(t=()=>{}){t(.03,"Waking the road"),this.textures=await Lx(this.renderer,e=>t(.03+e*.22,"Gathering textures")),this.materials=Dx(this.renderer,this.textures),t(.27,"Loading the last light of day"),await this._loadEnvironment(),t(.35,"Growing the forest"),this.models=await _v(e=>t(.35+e*.38,"Growing the forest")),t(.75,"Shaping the land"),await this._yield(),this._buildTemplates(),this._buildSky(),this._buildLights(),this._buildTerrain(),this._buildDistantMountains(),this._buildRoad(),this._buildBridge(),this._buildTunnel(),this._buildVegetation(),this._buildForestDetails(),this._buildCamp(),this._buildVillage(),this._buildMountainPass(),this._buildLakeside(),this._buildEden(),this._buildRoadside(),this._buildWeather(),this._buildSkyDetails(),this._buildBirds(),this._setTime(this.time),this._updateWater(0),t(1,"Ready")}async _yield(){await new Promise(t=>setTimeout(t,20))}async _loadEnvironment(){const t=new cl(this.renderer);t.compileEquirectangularShader();try{const e=await new Tx().setDataType(Ke).loadAsync(zl("hdri/dusk.hdr")),n=t.fromEquirectangular(e);this.scene.environment=n.texture,this.scene.environmentIntensity=.82,this.envRT=n,e.dispose()}catch(e){console.warn("HDRI unavailable, using procedural ambience",e)}t.dispose()}roadX(t){return 22*Math.sin(t*.00105+.4)+39*Math.sin(t*52e-5+1.62)+8*Math.sin(t*.0024+2.1)}roadY(t){return 10+2.4*Math.sin(t*.0013+.6)+3.6*Math.sin(t*47e-5+2.2)+52*Os(t,2950,720)+5*Os(t,5380,220)}roadFrame(t,e=0){const i=(this.roadX(t+.6)-this.roadX(t-.6))/1.2,s=1/Math.hypot(i,1),o=i*s,a=1*s,l=a,c=-o;return{x:this.roadX(t)+l*e,y:this.roadY(t),z:t+c*e,tx:o,tz:a,lx:l,lz:c}}roadHeading(t){const n=this.roadX(t+.5)-this.roadX(t-.5);return Math.atan2(n,2*.5)}terrainHeight(t,e){const n=this.roadX(e),i=this.roadY(e),s=Math.abs(t-n),o=t<n?-1:1,a=Us(t*.0062+4.1,e*.0062+8.7,5,5)-.5,l=Us(t*.022+1.7,e*.022+2.2,4,9)-.5,c=Us(t*.074+8.2,e*.074+4.4,3,10)-.5,h=Te(9,98,s),u=Te(70,320,s),d=Os(e,2950,860);let f=i-.55;f+=h*(7+a*43+l*9),f+=u*(26+Math.max(0,a)*125+l*22),f+=d*Te(20,190,s)*(18+Math.max(0,a)*82+Math.max(0,c)*26),o<0&&(f+=u*19+h*2.8),f+=c*Te(14,90,s)*4.2,f-=Os(e,940,520)*Te(22,140,s)*5.5;const g=Te(8,27,s);f=ue(i-.6,f,g);const _=this._lake,m=Math.hypot((t-_.x)/_.rx,(e-_.z)/_.rz);if(m<1.5){const y=(1-Te(.85,1.48,m))*Te(15,38,s);f=ue(f,_.level-2.4+m*3.4,y*.95)}const p=Os(e,this._bridge.z,32);if(p>.01){const y=Te(9,38,s);f-=p*(15+2.4*Math.sin(t*.08))*y}for(const y of this.pads){const v=Math.hypot((t-y.x)/y.rx,(e-y.z)/y.rz);if(v<1.3){const x=1-Te(.72,1.28,v);f=ue(f,y.y,x)}}return f}driveHeightAt(t,e){const n=this.roadX(e),i=Math.abs(t-n),s=Math.abs(e-this._bridge.z)<this._bridge.half,o=e>this._tunnel.start&&e<this._tunnel.end;return i<Je+.8||s||o?this.roadY(e)+.06:i<Je+4.8?ue(this.roadY(e)+.04,this.terrainHeight(t,e),Te(Je,Je+4.8,i)):this.terrainHeight(t,e)}surfaceAt(t,e){const n=Math.abs(t-this.roadX(e));return e>this._tunnel.start&&e<this._tunnel.end?"tunnel":n<Je-.4?"asphalt":n<Je+3.2?"gravel":this.isWater(t,e)?"water":"grass"}isWater(t,e){const n=this._lake;return Math.hypot((t-n.x)/n.rx,(e-n.z)/n.rz)<1.1&&this.terrainHeight(t,e)<n.level+.15||Math.abs(e-this._bridge.z)<38&&Math.abs(t-this.roadX(e))>12}zoneAt(t){return t<1080?0:t<2110?1:t<3780?2:t<4920?3:4}distanceToRoad(t,e){return Math.abs(t-this.roadX(e))}addCollider(t,e,n,i=""){this.colliders.push({x:t,z:e,radius:n,name:i})}resolveCollision(t,e=1.5){let n=!1;const i=t;for(const s of this.colliders){const o=i.x-s.x,a=i.z-s.z,l=s.radius+e,c=o*o+a*a;if(c<l*l){const h=Math.sqrt(c)||.001;i.x+=o/h*(l-h),i.z+=a/h*(l-h),n=!0}}return n}_buildTemplates(){const t=["pine_a","pine_b","pine_c","pine_snow","pine_autumn","birch_tree","tree_oak","dead_tree","tree_a","tree_large","tree_fall","bush","bush_flowers","fern","tall_grass","grass_wispy","rock_large","rock_medium","rock_small","wood_log"];for(const e of t)this.models[e]&&(this.templates[e]=vv(this.models[e],e));for(const e of["pickup_truck","broken_car","sedan","suv"])this.models[e]&&(this.vehicleTemplates[e]=yv(this.models[e]))}_buildSky(){this.skyUniforms={uTop:{value:new lt($t.golden.top)},uHorizon:{value:new lt($t.golden.horizon)},uGround:{value:new lt($t.golden.ground)},uSunColor:{value:new lt($t.golden.sun)},uCloudLight:{value:new lt($t.golden.cloudLight)},uCloudShadow:{value:new lt($t.golden.cloudShadow)},uSunDir:{value:new R(.3,.18,-.5)},uMoonDir:{value:new R(-.4,.5,.3)},uTime:{value:0},uNight:{value:0},uCloudCover:{value:.7},uCloudShift:{value:0}};const t=new qn(820,32,20),e=new We({side:Ze,depthWrite:!1,uniforms:this.skyUniforms,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec3 vDir;
        uniform vec3 uTop;
        uniform vec3 uHorizon;
        uniform vec3 uGround;
        uniform vec3 uSunColor;
        uniform vec3 uCloudLight;
        uniform vec3 uCloudShadow;
        uniform vec3 uSunDir;
        uniform vec3 uMoonDir;
        uniform float uTime;
        uniform float uNight;
        uniform float uCloudCover;
        uniform float uCloudShift;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float amp = 0.5;
          for (int i = 0; i < 5; i++) {
            v += noise(p) * amp;
            p = p * 2.03 + vec2(13.7, 9.2);
            amp *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vDir);
          float h = dir.y;
          float horizon = smoothstep(-0.1, 0.03, h);
          float upper = smoothstep(0.0, 0.58, h);
          vec3 sky = mix(uHorizon, uTop, upper);
          sky = mix(uGround, sky, horizon);

          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          float halo = pow(sunDot, 10.0) * 0.23;
          float glow = pow(sunDot, 120.0) * 0.55;
          float disc = smoothstep(0.9978, 0.99955, sunDot) * 2.4;
          sky += uSunColor * (halo + glow + disc) * smoothstep(-0.03, 0.08, h + 0.04);

          // Moon disc.
          float moonDot = max(dot(dir, normalize(uMoonDir)), 0.0);
          float moon = smoothstep(0.99915, 0.99965, moonDot);
          sky += vec3(0.76, 0.84, 0.95) * moon * (0.35 + uNight * 1.3);
          sky += vec3(0.45, 0.55, 0.64) * pow(moonDot, 90.0) * 0.12 * uNight;

          // Layered procedural clouds. Two scales, moving at different speeds.
          vec2 cloudUV = vec2(atan(dir.z, dir.x) * 1.45, h * 4.0) + vec2(uCloudShift, 0.0);
          float c1 = fbm(cloudUV * vec2(1.8, 2.8) + vec2(0.0, uTime * 0.006));
          float c2 = fbm(cloudUV * vec2(3.2, 5.6) + vec2(uTime * 0.012, 2.6));
          float clouds = smoothstep(0.47, 0.68, c1 * 0.72 + c2 * 0.28);
          float cloudHeight = smoothstep(0.015, 0.25, h) * (1.0 - smoothstep(0.7, 0.95, h));
          clouds *= cloudHeight * uCloudCover;
          vec3 cloudCol = mix(uCloudShadow, uCloudLight, smoothstep(0.35, 0.8, c1));
          cloudCol = mix(cloudCol, uSunColor, pow(sunDot, 5.0) * 0.3);
          sky = mix(sky, cloudCol, clouds * 0.75);

          // Soft atmospheric band at the horizon.
          sky += uHorizon * pow(1.0 - abs(h), 8.0) * 0.04;

          gl_FragColor = vec4(sky, 1.0);
        }
      `});this.sky=new Z(t,e),this.sky.frustumCulled=!1,this.sky.renderOrder=-1e3,this.group.add(this.sky),this.sunGlow=new Nr(new ho({map:this.materials.mist.map,color:16763275,transparent:!0,opacity:.3,depthWrite:!1,blending:Nn,toneMapped:!1})),this.sunGlow.scale.set(100,100,1),this.group.add(this.sunGlow)}_buildLights(){this.hemi=new wu(14673365,3159339,1.05),this.scene.add(this.hemi),this.ambient=new yp(7107688,.3),this.scene.add(this.ambient),this.sun=new mo(16769456,2.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.left=-58,this.sun.shadow.camera.right=58,this.sun.shadow.camera.top=58,this.sun.shadow.camera.bottom=-58,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=260,this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.035,this.scene.add(this.sun),this.scene.add(this.sun.target),this.moon=new mo(8427962,0),this.moon.castShadow=!1,this.scene.add(this.moon),this.scene.add(this.moon.target),this.scene.fog=new bl(11709083,.0033)}_buildSkyDetails(){const t=new ne,e=[],n=[],i=sn(777);for(let a=0;a<1600;a++){const l=i()*Math.PI*2,c=Math.acos(.02+i()*.98),h=760;e.push(Math.sin(c)*Math.cos(l)*h,Math.cos(c)*h,Math.sin(c)*Math.sin(l)*h),n.push(.5+i()*1.8)}t.setAttribute("position",new Ft(e,3)),t.setAttribute("size",new Ft(n,1)),this.stars=new Ti(t,new hi({color:14674159,size:1.2,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));const s=Ci(32,32,(a,l,c)=>{const h=a.createRadialGradient(16,16,0,16,16,15);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.25,"rgba(255,255,255,.85)"),h.addColorStop(.6,"rgba(255,255,255,.2)"),h.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=h,a.fillRect(0,0,l,c)},{repeat:[1,1],srgb:!0});this.stars.material.map=s,this.stars.material.alphaTest=.03,this.stars.material.needsUpdate=!0,this.stars.frustumCulled=!1,this.scene.add(this.stars);const o=new ho({map:this.materials.mist.map,color:14411775,transparent:!0,opacity:0,depthWrite:!1,blending:Nn,toneMapped:!1});this.moonSprite=new Nr(o),this.moonSprite.scale.set(36,36,1),this.scene.add(this.moonSprite)}_setTime(t){this.time=(t%24+24)%24;const e=(this.time-6)/12*Math.PI,n=Math.sin(e);this.sunElevation=n,this.night=Te(.08,-.17,n);const i=this.time/24*Math.PI*2+.3;this.sunDir=new R(Math.cos(i)*Math.cos(e),Math.sin(e),Math.sin(i)*Math.cos(e)).normalize(),this.moonDir=this.sunDir.clone().multiplyScalar(-1),this.moonDir.x=-this.moonDir.x*.8,this.moonDir.z=this.moonDir.z*.8,this.moonDir.normalize();const s=Te(-.2,.22,n),o=Te(.36,.74,n),a=this.night;let l=Me($t.dusk.top,$t.golden.top,s);l=Me(l,$t.day.top,o),l=Me(l,$t.night.top,a);let c=Me($t.dusk.horizon,$t.golden.horizon,s);c=Me(c,$t.day.horizon,o),c=Me(c,$t.night.horizon,a);let h=Me($t.dusk.ground,$t.golden.ground,s);h=Me(h,$t.day.ground,o),h=Me(h,$t.night.ground,a);let u=Me($t.dusk.sun,$t.golden.sun,s);u=Me(u,$t.day.sun,o),u=Me(u,$t.night.sun,a);let d=Me($t.dusk.fog,$t.golden.fog,s);d=Me(d,$t.day.fog,o),d=Me(d,$t.night.fog,a);let f=Me($t.dusk.cloudLight,$t.golden.cloudLight,s);f=Me(f,$t.day.cloudLight,o),f=Me(f,$t.night.cloudLight,a);let g=Me($t.dusk.cloudShadow,$t.golden.cloudShadow,s);g=Me(g,$t.day.cloudShadow,o),g=Me(g,$t.night.cloudShadow,a),this.skyUniforms.uTop.value.copy(l),this.skyUniforms.uHorizon.value.copy(c),this.skyUniforms.uGround.value.copy(h),this.skyUniforms.uSunColor.value.copy(u),this.skyUniforms.uCloudLight.value.copy(f),this.skyUniforms.uCloudShadow.value.copy(g),this.skyUniforms.uSunDir.value.copy(this.sunDir),this.skyUniforms.uMoonDir.value.copy(this.moonDir),this.skyUniforms.uNight.value=a;const _=Sn(1.05+Math.max(0,n)*5.6,.4,4.8);this.sun.intensity=_,this.sun.color.copy(u),this.hemi.intensity=.16+(1-a)*1.22,this.hemi.color.copy(Me(5399402,14279119,1-a)),this.hemi.groundColor.copy(Me(2237727,4213557,1-a)),this.ambient.intensity=.065+(1-a)*.47,this.moon.intensity=a*.55,this.sunGlow.material.color.copy(u),this.sunGlow.material.opacity=.26+Math.max(0,n)*.7,this.scene.fog.color.copy(d),this.scene.fog.density=ue(.0026,.0046,a)+this.rainStrength*.0028,this.stars.material.opacity=a*(.55+.35*(1-this.rainStrength)),this.moonSprite.material.opacity=a*.8,this.moon.color.setHex(10400980);for(const m of this.windowMaterials)m.emissiveIntensity=ue(.03,2.4,Te(.16,.72,a));for(const m of this.lampMaterials)m.emissiveIntensity=ue(.02,3.2,Te(.2,.8,a));if(this.lampLights)for(const m of this.lampLights)m.intensity=a*2.2;this.headlightZone&&(this.headlightZone.visible=!0)}update(t,e,n){if(this.time+=t*this.timeSpeed,this.time>24&&(this.time-=24),this._setTime(this.time),this.wetness+=((this.weather==="rain"?1:0)-this.wetness)*Math.min(1,t*.22),this.rainStrength+=((this.weather==="rain"?1:0)-this.rainStrength)*Math.min(1,t*.4),this.rainStrength>.01&&(this.sun.intensity*=1-this.rainStrength*.62,this.hemi.intensity*=1-this.rainStrength*.3),this.materials&&(this.materials.road.roughness=ue(.94,.38,this.wetness),this.materials.road.color.setRGB(ue(.72,.53,this.wetness),ue(.72,.59,this.wetness),ue(.7,.59,this.wetness)),this.materials.puddle.opacity=ue(.34,.72,this.wetness)),this.weatherMode==="auto"&&(this.weatherTimer-=t,this.weatherTimer<=0)){this.weatherTimer=72+Math.random()*95;const i=this.zoneAt(n.position.z)===3?["mist","clear","rain"]:["clear","clear","mist","rain"];this.weather=i[Math.floor(Math.random()*i.length)]}Sv(this.windUniforms,e),this.skyUniforms.uTime.value=e,this.skyUniforms.uCloudShift.value=e*.004,this.skyUniforms.uCloudCover.value=this.weather==="rain"?1:this.weather==="mist"?.86:.7,this.skyUniforms.uCloudShadow.value.lerp(new lt(5592416),this.rainStrength*.4),this.sky.position.copy(n.position),this.stars.position.copy(n.position),this.stars.rotation.y=e*.0015,this.sun.position.copy(n.position).addScaledVector(this.sunDir,130),this.sun.target.position.copy(n.position).addScaledVector(this.sunDir,-5),this.sun.target.updateMatrixWorld(),this.moon.position.copy(n.position).addScaledVector(this.moonDir,160),this.moon.target.position.copy(n.position),this.moon.target.updateMatrixWorld(),this.sunGlow.position.copy(n.position).addScaledVector(this.sunDir,610),this.moonSprite.position.copy(n.position).addScaledVector(this.moonDir,585),this.scene.fog.density=ue(.0026,.0046,this.night)+this.rainStrength*.0028+(this.weather==="mist"?.0018:0),this._updateWater(t),this._updateParticles(t,e,n)}_buildTerrain(){const o=new ee(1200,6200,170,760);o.rotateX(-Math.PI/2);const a=o.attributes.position,l=new Float32Array(a.count*3),c=new lt,h=new lt(5596233),u=new lt(7305554),d=new lt(8352600),f=new lt(6974306),g=new lt(12107706),_=new lt(9273700),m=new lt(5139011);for(let x=0;x<a.count;x++){const w=a.getX(x),E=a.getZ(x)+2825,C=this.terrainHeight(w,E);a.setY(x,C);const S=Us(w*.061+2,E*.061+9,2,7),M=Us(w*.012+9,E*.012+1,3,4),P=this.zoneAt(E);c.copy(h),P===1&&c.lerp(d,.18+S*.16),P===3&&c.lerp(_,.08+M*.25),P===4&&c.lerp(m,.45),c.lerp(u,S*.5);const D=Te(67,125,C+M*10);c.lerp(f,D*.76),c.lerp(g,Te(118,165,C+S*12)*.85);const U=Math.hypot((w-this._lake.x)/this._lake.rx,(E-this._lake.z)/this._lake.rz);U<1.22&&c.lerp(_,(1-Te(.8,1.2,U))*.62),c.offsetHSL(0,0,(S-.5)*.045),l[x*3]=c.r,l[x*3+1]=c.g,l[x*3+2]=c.b}o.setAttribute("color",new xe(l,3)),o.computeVertexNormals();const p=new Z(o,this.materials.terrain);p.position.z=2825,p.receiveShadow=!0,p.castShadow=!1,this.group.add(p),this.terrain=p;const y=new Ll(760,1400,64);y.rotateX(-Math.PI/2);const v=new Z(y,new Ut({color:3424313,roughness:1}));v.position.set(0,-4,2825),this.group.add(v)}_createMountain(t,e,n,i,s){const o=sn(s),a=new ds(n,i,8,6,!1);a.translate(0,i/2,0);const l=a.attributes.position,c=[],h=new lt(5528922),u=new lt(4147528),d=new lt(13094346),f=new lt;for(let m=0;m<l.count;m++){const p=l.getX(m),y=l.getY(m),v=l.getZ(m),x=y/i,w=(o()-.5)*n*.18*(1-x*.5);l.setX(m,p+w),l.setZ(m,v+(o()-.5)*n*.18),l.setY(m,y+(o()-.5)*i*.045),f.copy(h).lerp(u,o()*.5),f.lerp(d,Te(.68,.93,x)*.9),c.push(f.r,f.g,f.b)}a.setAttribute("color",new Ft(c,3)),a.computeVertexNormals();const g=new Ut({vertexColors:!0,roughness:1,flatShading:!0}),_=new Z(a,g);return _.position.set(t,this.terrainHeight(t,e)-7,e),_.rotation.y=o()*Math.PI*2,this.group.add(_),_}_buildDistantMountains(){[[-650,470,190,240],[-760,980,240,320],[-720,1620,190,290],[-680,2320,260,410],[-760,3040,310,500],[-730,3660,230,340],[-780,4300,260,380],[-680,5e3,200,300],[700,380,200,280],[790,940,250,390],[720,1540,210,300],[760,2200,280,420],[820,2910,300,470],[700,3550,230,350],[780,4200,260,380],[740,4900,230,320]].forEach(([e,n,i,s],o)=>this._createMountain(e,n,i,s,400+o*31));for(let e=0;e<7;e++)this._createMountain(-520+e*180,5890,130+e%3*55,220+e%4*70,900+e);for(let e=0;e<5;e++)this._createMountain(-420+e*220,-340,150+e%2*70,160+e%3*80,960+e)}_buildRibbon(t,e,n,i,s,o=4,a=Th,l=wh){const c=Math.ceil((l-a)/o),h=[],u=[],d=[];for(let _=0;_<=c;_++){const m=a+_/c*(l-a),p=this.roadFrame(m,t),y=this.roadFrame(m,e);h.push(p.x,p.y+n,p.z,y.x,y.y+n,y.z);const v=m/s;if(u.push(0,v,1,v),_<c){const x=_*2;d.push(x,x+2,x+1,x+2,x+3,x+1)}}const f=new ne;f.setAttribute("position",new Ft(h,3)),f.setAttribute("uv",new Ft(u,2)),f.setIndex(d),f.computeVertexNormals();const g=new Z(f,i);return g.receiveShadow=!0,g}_buildRoad(){const t=this._buildRibbon(-6.8,6.8,.025,this.materials.shoulder,5);t.receiveShadow=!0,this.group.add(t),this.shoulder=t;const e=this._buildRibbon(-Je,Je,.055,this.materials.road,7.2);e.receiveShadow=!0,this.group.add(e),this.road=e;const n=this._buildRibbon(-Je+.65,-Je+.75,.075,this.materials.roadedge,5),i=this._buildRibbon(Je-.75,Je-.65,.075,this.materials.roadedge,5);this.group.add(n,i);const s=[];for(let w=Th+4;w<wh-4;w+=11)s.push(w);const o=new ee(.14,3.2);o.rotateX(-Math.PI/2);const a=new Qi(o,this.materials.roadline,s.length);a.receiveShadow=!0;const l=new Dt,c=new on,h=new R(1,1,1),u=new R;s.forEach((w,A)=>{const E=this.roadFrame(w,0);u.set(E.x,E.y+.08,E.z),c.setFromEuler(new Ge(0,Math.atan2(E.tx,E.tz),0)),l.compose(u,c,h),a.setMatrixAt(A,l)}),a.instanceMatrix.needsUpdate=!0,this.group.add(a);const d=new Pe({color:2500644,transparent:!0,opacity:.14,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});this.group.add(this._buildRibbon(-2.4,-1.35,.072,d,8)),this.group.add(this._buildRibbon(1.35,2.4,.072,d,8));const f=sn(1244),g=new us(1,20);g.rotateX(-Math.PI/2);const _=new Qi(g,this.materials.puddle,74),m=new R,p=new R;for(let w=0;w<74;w++){const A=90+f()*5200,E=(f()-.5)*7,C=this.roadFrame(A,E);m.set(C.x,C.y+.072,C.z),p.set(.4+f()*2.5,1,.22+f()*1.1),c.setFromEuler(new Ge(0,Math.atan2(C.tx,C.tz)+(f()-.5)*.4,0)),l.compose(m,c,p),_.setMatrixAt(w,l)}_.instanceMatrix.needsUpdate=!0,_.receiveShadow=!0,this.group.add(_),this.puddleMesh=_;const y=new Pe({color:2040094,transparent:!0,opacity:.13,depthWrite:!1}),v=new ee(1,1);v.rotateX(-Math.PI/2);const x=new Qi(v,y,52);for(let w=0;w<52;w++){const A=50+f()*5300,E=this.roadFrame(A,(f()-.5)*6);m.set(E.x,E.y+.069,E.z),p.set(.5+f()*2.8,1,1.4+f()*7),c.setFromEuler(new Ge(0,Math.atan2(E.tx,E.tz)+(f()-.5)*.9,0)),l.compose(m,c,p),x.setMatrixAt(w,l)}x.instanceMatrix.needsUpdate=!0,this.group.add(x),this._buildWater()}_buildWater(){const t=bv();t.repeat.set(10,20);const e=this.materials.water;e.normalMap=t,e.normalScale=new Q(.38,.38),e.needsUpdate=!0,this.waterMaterial=e,this.waterNormal=t;const n=new ee(250,720,1,1);n.rotateX(-Math.PI/2);const i=new Z(n,e);i.position.set(this._lake.x,this._lake.level,this._lake.z),i.receiveShadow=!1,this.group.add(i),this.lakeMesh=i;const s=new ee(1050,95,1,1);s.rotateX(-Math.PI/2);const o=new Z(s,e);o.position.set(this.roadX(this._bridge.z),this.roadY(this._bridge.z)-12,this._bridge.z),o.receiveShadow=!1,this.group.add(o),this.riverMesh=o}_updateWater(t){this.waterNormal&&(this.waterNormal.offset.x+=t*.004,this.waterNormal.offset.y+=t*.006,this.waterMaterial&&this.waterMaterial.color.setHex(this.night>.5?3427409:5271149))}_buildBridge(){const t=this._bridge.z-this._bridge.half,e=this._bridge.z+this._bridge.half,n=this.materials.darkMetal,i=this.materials.concreteDark;for(let s=t;s<=e;s+=10){const o=this.roadFrame(s,0),a=new Z(new Fe(13,.65,1.1),i);a.position.set(o.x,o.y-.45,o.z),a.rotation.y=Math.atan2(o.tx,o.tz),a.castShadow=!0,a.receiveShadow=!0,this.group.add(a)}for(const s of[-1,1]){const o=[];for(let u=t;u<=e;u+=4){const d=this.roadFrame(u,s*6.25);o.push(new R(d.x,d.y+1.15,d.z))}const a=new Hs(o),l=new Z(new ts(a,40,.055,7,!1),n);l.castShadow=!0,this.group.add(l);const c=o.map(u=>new R(u.x,u.y-.45,u.z)),h=new Hs(c);this.group.add(new Z(new ts(h,40,.045,6,!1),n));for(let u=t+3;u<=e;u+=7.5){const d=this.roadFrame(u,s*6.25),f=new Z(new Fe(.13,1.25,.13),n);f.position.set(d.x,d.y+.55,d.z),f.castShadow=!0,this.group.add(f)}}for(const s of[this._bridge.z-27,this._bridge.z+27]){const o=this.roadFrame(s,0);for(const a of[-1,1]){const l=this.roadFrame(s,a*4.9),c=this.terrainHeight(l.x,l.z),h=Math.max(4,o.y-c),u=new Z(new Ce(.55,.8,h+1,8),i);u.position.set(l.x,o.y-h/2-.1,l.z),u.castShadow=!0,this.group.add(u)}}this._addRoadSign(this._bridge.z-130,9.5,"OLD BRIDGE","ONE LANE · RESTORED 1961",{bg:"#5f5a3b",fg:"#e2d3a7",width:3.2,height:1.1})}_buildTunnel(){const t=this._tunnel.start,e=this._tunnel.end,n=6.3,i=2.5,s=10,o=3,a=[],l=[],c=Math.floor((e-t)/o)+1,h=2+s+1,u=y=>{const v=this.roadFrame(y,0),x=[],w=(A,E)=>{x.push(new R(v.x+v.lx*A,v.y+E,v.z+v.lz*A))};w(-n,0),w(-n,i);for(let A=1;A<s;A++){const E=Math.PI-A/s*Math.PI;w(Math.cos(E)*n,i+Math.sin(E)*n)}return w(n,i),w(n,0),x};for(let y=0;y<c;y++){const v=t+y*o,x=u(v);for(const w of x)a.push(w.x,w.y,w.z);if(y<c-1){const w=y*h,A=(y+1)*h;for(let E=0;E<h-1;E++)l.push(w+E,A+E,w+E+1,A+E,A+E+1,w+E+1)}}const d=new ne;d.setAttribute("position",new Ft(a,3)),d.setIndex(l),d.computeVertexNormals();const f=new Ut({color:3750968,roughness:.98,metalness:.02,side:Jt}),g=new Z(d,f);g.receiveShadow=!0,this.group.add(g);for(const y of[t-.4,e+.4]){const v=this.roadFrame(y,0),x=Math.atan2(v.tx,v.tz),w=new zt;w.position.set(v.x,v.y,v.z),w.rotation.y=x;for(let A=0;A<12;A++){const E=Math.PI-A/11*Math.PI,C=new Z(new Fe(1.65,.75,.65),this.materials.concreteDark),S=n+.95;C.position.set(Math.cos(E)*S,i+Math.sin(E)*S+.4,0),C.rotation.z=E-Math.PI/2,w.add(C)}for(const A of[-1,1]){const E=new Z(new Fe(1.2,5.8,.8),this.materials.concreteDark);E.position.set(A*(n+.5),2.7,0),w.add(E)}w.traverse(A=>{A.isMesh&&(A.castShadow=!0,A.receiveShadow=!0)}),this.group.add(w)}for(let y=t+10;y<e;y+=24){const v=this.roadFrame(y,0),x=new Z(new Fe(.5,.08,.24),new Ut({color:4272408,emissive:16758367,emissiveIntensity:1.6,toneMapped:!1}));x.position.set(v.x-v.lx*5.2,v.y+i+2.7,v.z-v.lz*5.2),this.group.add(x)}const _=new wi(16757610,2.4,30,2),m=this.roadFrame((t+e)/2,0);_.position.set(m.x,m.y+4,m.z),this.group.add(_),this.tunnelLight=_;const p=sn(4021);for(let y=0;y<16;y++){const v=y%2===0?-1:1,x=t-18+p()*(e-t+36),w=this.roadFrame(x,v*(14+p()*25)),A=2.2+p()*8.5;this._addInstancedSingle("rock_large",w.x,this.terrainHeight(w.x,w.z),w.z,p()*Math.PI*2,A,!0)}this.headlightZone={visible:!0},this.tunnelSign=this._addRoadSign(t-75,9.5,"MOUNTAIN PASS TUNNEL","LIGHTS ON · 1.2 KM",{bg:"#364841",fg:"#e4d6b0",width:3.5,height:1.1})}_buildVegetation(){const t=sn(9017),e=["pine_a","pine_b","pine_c"],n=["tree_a","tree_large","tree_fall"],i=[[],[],[]],s=[[],[],[]],o=[],a=[],l=[],c=[],h=[];for(let m=0;m<1680;m++){const p=30+t()*5470,y=t()>.5?1:-1,v=12+Math.pow(t(),.68)*152,w=this.roadX(p)+y*v;if(!this._canPlaceTree(w,p,10))continue;const A=this.zoneAt(p),E={x:w,z:p,scale:.72+t()*.72,rot:t()*Math.PI*2};v<43?A===2&&t()<.4?l.push(E):i[m%3].push(E):s[m%3].push(E)}for(let m=0;m<560;m++){const p=420+t()*5050,y=t()>.5?1:-1,v=this.roadX(p)+y*(11+Math.pow(t(),.75)*78);if(!this._canPlaceTree(v,p,9))continue;const x={x:v,z:p,scale:.7+t()*.6,rot:t()*Math.PI*2},w=this.zoneAt(p);w===1&&t()<.4?c.push(x):w===2&&t()<.22?h.push(x):t()<.48?o.push(x):a.push(x)}for(let m=0;m<90;m++){const p=870+t()*760,y=t()>.5?1:-1,v=this.roadX(p)+y*(14+t()*70);this._canPlaceTree(v,p,9)&&c.push({x:v,z:p,scale:.64+t()*.55,rot:t()*Math.PI*2})}for(let m=0;m<110;m++){const p=2450+t()*1250,y=t()>.5?1:-1,v=this.roadX(p)+y*(13+t()*90);this._canPlaceTree(v,p,9)&&(t()<.5?l.push({x:v,z:p,scale:.58+t()*.48,rot:t()*Math.PI*2}):h.push({x:v,z:p,scale:.56+t()*.55,rot:t()*Math.PI*2}))}for(let m=0;m<80;m++){const p=4030+t()*420,y=t()>.5?1:-1,v=this.roadX(p)+y*(12+t()*50);this._canPlaceTree(v,p,8)&&(t()<.6?o.push({x:v,z:p,scale:.7+t()*.5,rot:t()*Math.PI*2}):a.push({x:v,z:p,scale:.7+t()*.48,rot:t()*Math.PI*2}))}for(let m=0;m<90;m++){const p=5120+t()*390,y=t()>.5?1:-1,v=this.roadX(p)+y*(12+t()*48);this._canPlaceTree(v,p,7)&&a.push({x:v,z:p,scale:.74+t()*.58,rot:t()*Math.PI*2})}e.forEach((m,p)=>this._instantiate(m,i[p],{wind:!0,heightRange:[9,18]})),n.forEach((m,p)=>this._instantiate(m,s[p],{wind:!0,heightRange:[7,16],far:!0})),this._instantiate("birch_tree",o,{wind:!0,heightRange:[7,12]}),this._instantiate("tree_oak",a,{wind:!0,heightRange:[8,15]}),this._instantiate("pine_snow",l,{wind:!0,heightRange:[7,12]}),this._instantiate("pine_autumn",c,{wind:!0,heightRange:[8,14]}),this._instantiate("dead_tree",h,{wind:!0,heightRange:[5,10],strength:.3});const u=[],d=[],f=[],g=[],_=[];for(let m=0;m<900;m++){const p=60+t()*5440,y=t()>.5?1:-1,v=this.roadX(p)+y*(7+t()*55);if(this._onPad(v,p,1)||this.isWater(v,p))continue;const x={x:v,z:p,scale:.6+t()*1.1,rot:t()*Math.PI*2};m%11===0?d.push(x):m%5===0?f.push(x):u.push(x)}for(let m=0;m<3100;m++){const p=30+t()*5480,y=t()>.5?1:-1,v=this.roadX(p)+y*(4.9+Math.pow(t(),1.8)*28);this._onPad(v,p,1)||this.isWater(v,p)||g.push({x:v,z:p,scale:.55+t()*1.2,rot:t()*Math.PI*2})}for(let m=0;m<36;m++){const p=180+t()*5200,y=t()>.5?1:-1,v=this.roadX(p)+y*(9+t()*22);_.push({x:v,z:p,scale:.7+t()*1.3,rot:t()*Math.PI*2})}this._instantiate("bush",u,{wind:!0,heightRange:[.8,2.4],strength:.25,castShadow:!1}),this._instantiate("bush_flowers",d,{wind:!0,heightRange:[.8,2.2],strength:.3,castShadow:!1}),this._instantiate("fern",f,{wind:!0,heightRange:[.45,1.2],strength:.25,castShadow:!1}),this._instantiate("tall_grass",g,{wind:!0,heightRange:[.45,1.6],strength:.2,castShadow:!1}),this._instantiate("wood_log",_,{wind:!1,heightRange:[.3,1.1],castShadow:!0})}_canPlaceTree(t,e,n){return!(this.distanceToRoad(t,e)<n||this._onPad(t,e,3)||this.isWater(t,e)||e>this._tunnel.start-20&&e<this._tunnel.end+20&&this.distanceToRoad(t,e)<18)}_onPad(t,e,n=0){for(const i of this.pads)if(Math.hypot((t-i.x)/(i.rx+n),(e-i.z)/(i.rz+n))<1)return!0;return!1}_instantiate(t,e,n={}){if(!e.length)return;const i=this.templates[t];if(!i)return;const{wind:s=!1,heightRange:o=[i.height,i.height],strength:a=null,castShadow:l=!1,far:c=!1}=n,h=sn(t.length*455+e.length),u=new Dt,d=a??(c?.55:1),f=e.map(g=>{const m=(o[0]+h()*(o[1]-o[0]))/Math.max(.5,i.height),p=.83+h()*.36;return{pos:new R(g.x,this.terrainHeight(g.x,g.z)-.05,g.z),quat:new on().setFromEuler(new Ge(0,g.rot,0)),scale:new R(m*p,m,m*p)}});for(const g of i.parts){const _=/leaf|foliage|grass|flower|pine|bush|fern|orange|green/i.test(g.material.name||"")&&!/bark|wood|trunk/i.test(g.material.name||""),m=g.material.clone();if(m.envMapIntensity=.55,(t==="tree_a"||t==="tree_large")&&(m.name==="foliage"&&m.color.setHex(4153656),m.name==="wood"&&m.color.setHex(6637101)),t==="tree_fall"&&(m.name==="foliageFall"&&m.color.setHex(10115631),m.name==="rock"&&m.color.setHex(7035711)),_&&s){const y=Mv(m,{height:i.height,strength:i.height*.009*d});this.windUniforms.push(y)}const p=new Qi(g.geometry,m,e.length);p.castShadow=l,p.receiveShadow=!0,f.forEach((y,v)=>{u.compose(y.pos,y.quat,y.scale),p.setMatrixAt(v,u)}),p.instanceMatrix.needsUpdate=!0,p.computeBoundingSphere(),this.group.add(p)}}_addInstancedSingle(t,e,n,i,s,o,a=!0){const l=this.templates[t];if(!l)return;const c=new zt,h=new on().setFromEuler(new Ge(0,s,0));for(const u of l.parts){const d=new Z(u.geometry,u.material);d.position.set(e,n,i),d.quaternion.copy(h),d.scale.setScalar(o),d.castShadow=a,d.receiveShadow=!0,c.add(d)}return this.group.add(c),c}_buildForestDetails(){const t=sn(6113),e=[],n=[],i=[];for(let s=0;s<260;s++){const o=120+t()*5350,a=t()>.5?1:-1,l=this.roadX(o)+a*(12+Math.pow(t(),.8)*130);if(this._onPad(l,o,2)||this.isWater(l,o))continue;const c={x:l,z:o,scale:.5+t()*2.4,rot:t()*Math.PI*2};s%3===0?e.push(c):s%3===1?n.push(c):i.push(c)}this._instantiate("rock_large",e,{wind:!1,heightRange:[1.2,5.5],castShadow:!0}),this._instantiate("rock_medium",n,{wind:!1,heightRange:[.7,3],castShadow:!0}),this._instantiate("rock_small",i,{wind:!1,heightRange:[.35,1.4],castShadow:!1})}_box(t,e,n,i,s=0,o=0,a=0){const l=new Z(new Fe(t,e,n),i);return l.position.set(s,o,a),l.castShadow=!0,l.receiveShadow=!0,l}_addWindow(t,e,n,i,s=0,o=!1,a=.92,l=1.12){const c=new zt;c.position.set(e,n,i),c.rotation.y=s;const h=o?this.materials.windowLit.clone():this.materials.windowDark;o&&(h.emissiveIntensity=.04,this.windowMaterials.push(h));const u=new Z(new Fe(a,l,.045),h);u.position.z=.01,c.add(u);const d=this.materials.darkWood,f=.07;return c.add(this._box(f,l+.12,.08,d,-a/2,0,.03)),c.add(this._box(f,l+.12,.08,d,a/2,0,.03)),c.add(this._box(a+.12,f,.08,d,0,l/2,.03)),c.add(this._box(a+.12,f,.08,d,0,-l/2,.03)),c.add(this._box(.045,l,.05,d,0,0,.035)),t.add(c),c}_addHouse(t,e,n=0,i={}){const{width:s=8.4,depth:o=10,height:a=3.4,style:l="plaster",lit:c=!1,damage:h=0,porch:u=!0,name:d="house"}=i,f=new zt,g=this.terrainHeight(t,e)-.06;f.position.set(t,g,e),f.rotation.y=n;const _=l==="wood"?this.materials.wood:l==="dark"?this.materials.plasterDark:this.materials.plaster,m=h>.5?this.materials.roofDark:this.materials.roof;f.add(this._box(s+.7,.45,o+.7,this.materials.concreteDark,0,.22,0)),f.add(this._box(s,a,o,_,0,a/2+.42,0));const p=.52,y=s/4*Math.tan(p),v=this._box(s/2+.65,.17,o+.9,m,-s/4,a+.42+y/2,0);v.rotation.z=p;const x=this._box(s/2+.65,.17,o+.9,m,s/4,a+.42+y/2,0);x.rotation.z=-p,f.add(v,x);const w=new _u;w.moveTo(-s/2,0),w.lineTo(s/2,0),w.lineTo(0,y*2),w.closePath();const A=new Il(w);for(const M of[-1,1]){const P=new Z(A,_);P.position.set(0,a+.42,M*o/2+M*.01),P.rotation.y=M<0?Math.PI:0,P.castShadow=!0,P.receiveShadow=!0,f.add(P)}if(h>.35){x.visible=!1;for(let M=0;M<4;M++){const P=this._box(.15,.15,o*(.45+M*.1),this.materials.darkWood,s*.22,a+.6+M*.16,0);P.rotation.z=-.4,f.add(P)}}const E=c?2:0;this._addWindow(f,-s*.26,a*.57+.4,o/2+.03,0,E>0,1,1.15),this._addWindow(f,s*.26,a*.57+.4,o/2+.03,0,E>1,1,1.15);const C=this._box(1,2.15,.11,h>.4?this.materials.darkWood:this.materials.darkWood,0,1.48,o/2+.04);if(f.add(C),f.add(this._box(.2,.2,.2,this.materials.metal,.27,1.48,o/2+.11)),this._addWindow(f,-s/2-.03,a*.63,-o*.18,-Math.PI/2,!1,.85,1),this._addWindow(f,s/2+.03,a*.63,o*.12,Math.PI/2,!1,.85,1),u){const P=s*.12,D=this._box(s*.55,.16,2.2,this.materials.darkWood,P,.52,o/2+2.2/2);f.add(D);for(const k of[-s*.18,s*.18]){const z=this._box(.16,2.8,.16,this.materials.darkWood,P+k,1.9,o/2+2.2-.2);f.add(z)}const U=this._box(s*.62,.14,2.2+.25,m,P,3.25,o/2+2.2/2);U.rotation.x=.08,f.add(U)}const S=this._box(.75,2,.75,this.materials.concreteDark,-s*.28,a+y+.2,-o*.28);if(f.add(S),h>.25){const M=this.materials.darkWood;for(let P=0;P<3;P++){const D=this._box(1.4,.12,.05,M,-s*.26,a*.52+P*.26,o/2+.11);D.rotation.z=(P-1)*.28,f.add(D)}}if(h>.55)for(let M=0;M<7;M++){const P=this._box(.18+Math.random()*.5,.12,.12+Math.random()*.5,this.materials.darkWood,(Math.random()-.5)*s,.12,(Math.random()-.5)*o);P.rotation.z=Math.random()*.8,f.add(P)}if(c){const M=new wi(16758125,0,8,2);M.position.set(0,2.1,.5),f.add(M),this.lampLights=this.lampLights||[],this.lampLights.push(M)}return f.traverse(M=>{M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0)}),this.group.add(f),this.addCollider(t,e,Math.max(s,o)*.52,d),f}_addBarn(t,e,n=0,i={}){const s=new zt,o=this.terrainHeight(t,e)-.06;s.position.set(t,o,e),s.rotation.y=n;const a=i.width||9,l=i.depth||13,c=i.height||4.2;s.add(this._box(a+.4,.4,l+.4,this.materials.concreteDark,0,.2,0)),s.add(this._box(a,c,l,this.materials.darkWood,0,c/2+.4,0));const h=.7,u=a/4*Math.tan(h),d=this._box(a/2+.4,.17,l+.6,this.materials.roofDark,-a/4,c+.4+u/2,0);d.rotation.z=h;const f=this._box(a/2+.4,.17,l+.6,this.materials.roofDark,a/4,c+.4+u/2,0);f.rotation.z=-h,s.add(d,f);const g=this._box(3.1,3.1,.18,this.materials.rust,0,1.9,l/2+.1);s.add(g);for(let _=0;_<5;_++)s.add(this._box(3.2,.1,.12,this.materials.darkWood,0,.8+_*.55,l/2+.23));return s.traverse(_=>{_.isMesh&&(_.castShadow=!0,_.receiveShadow=!0)}),this.group.add(s),this.addCollider(t,e,Math.max(a,l)*.53,"barn"),s}_addGasStation(t,e,n=0){const i=new zt,s=this.terrainHeight(t,e)-.04;i.position.set(t,s,e),i.rotation.y=n;const o=this._box(26,.12,18,this.materials.concrete,0,.06,0);o.receiveShadow=!0,i.add(o);const a=this._addHouse(0,6.4,0,{width:7.8,depth:5.4,height:3,style:"wood",porch:!1,damage:.4,name:"gas shop"});a.position.set(t,s,e),a.rotation.y=n,this.group.remove(a),this.colliders.length&&this.colliders[this.colliders.length-1].name==="gas shop"&&this.colliders.pop(),a.position.set(0,0,6.8),a.rotation.y=0,i.add(a);const l=this._box(16,.35,9.2,this.materials.concreteDark,0,5.1,-1.8);i.add(l);const c=this._box(16.4,.12,9.5,this.materials.metal,0,5.34,-1.8);i.add(c);for(const d of[-6.3,6.3])for(const f of[-5.4,1.8]){const g=this._box(.34,4.9,.34,this.materials.darkMetal,d,2.55,f);i.add(g)}for(const d of[-3.2,3.2]){const f=new zt;f.position.set(d,.1,-1.8);const g=this._box(.75,1.7,.62,this.materials.rust,0,.85,0);f.add(g);const _=this._box(.82,.28,.7,this.materials.darkMetal,0,1.82,0);f.add(_);const m=new Z(new ee(.42,.35),new Pe({map:this._signTexture("00.0","",{bg:"#26302b",fg:"#d1c18a",width:256,height:200})}));m.position.set(0,1.35,.32),f.add(m);const p=new Z(new Kn(.3,.025,5,12,Math.PI*1.1),this.materials.black);p.position.set(.48,1,0),p.rotation.z=-.5,f.add(p),f.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)}),i.add(f)}const h=this._box(.23,9.5,.23,this.materials.darkMetal,-8.6,4.75,-6.8);i.add(h);const u=new Z(new ee(5.8,2.5),new Ut({map:Fs("HARLOW","FUEL & REST",{width:640,height:300,bg:"#4c4b3a",fg:"#e1d2a6",font:"700 100px Georgia, serif",subFont:"500 34px Arial, sans-serif"}),roughness:.8,metalness:.05,side:Jt}));return u.position.set(-8.6,8.4,-6.8),u.rotation.y=Math.PI,i.add(u),u.lookAt(new R(0,8.4,-6.8)),i.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)}),this.group.add(i),this.addCollider(t,e,12,"petrol station"),i}_signTexture(t,e="",n={}){const i=n.width||512,s=n.height||220;return Fs(t,e,{width:i,height:s,bg:n.bg||"#314238",fg:n.fg||"#e2d5b4",border:!0,font:n.font||"600 72px Georgia, serif",subFont:n.subFont||"500 25px Arial, sans-serif"})}_addRoadSign(t,e,n,i="",s={}){const o=this.roadFrame(t,e),a=new zt,l=this.terrainHeight(o.x,o.z);a.position.set(o.x,l,o.z),a.rotation.y=Math.atan2(o.tx,o.tz)+Math.PI;const c=this.materials.darkMetal,h=s.width||3,u=s.height||1.1,d=new Ut({map:this._signTexture(n,i,s),roughness:.78,metalness:.08,side:Jt}),f=new Z(new ee(h,u),d);f.position.set(0,2.4+u/2,0),a.add(f);for(const g of[-h*.32,h*.32]){const _=this._box(.09,2.8,.09,c,g,1.4,-.04);a.add(_)}return a.traverse(g=>{g.isMesh&&(g.castShadow=!0,g.receiveShadow=!0)}),this.group.add(a),a}_addOverheadSign(t,e,n,i="right"){const s=this.roadFrame(t,0),o=new zt;o.position.set(s.x,s.y,s.z),o.rotation.y=Math.atan2(s.tx,s.tz);const a=13,l=this.materials.darkMetal;for(const u of[-a/2,a/2]){const d=this._box(.22,7.1,.22,l,u,3.55,0);o.add(d)}o.add(this._box(a,.2,.2,l,0,7,0));const c=new Ut({map:Fs(e,n,{width:900,height:260,bg:"#2f4739",fg:"#e2dac1",font:"600 96px Arial, sans-serif",subFont:"500 31px Arial, sans-serif"}),roughness:.7,metalness:.06,side:Jt}),h=new Z(new ee(8.3,2.4),c);h.position.set(i==="right"?1.8:-1.8,5.6,-.14),h.rotation.y=Math.PI,o.add(h),o.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.group.add(o)}_addCar(t,e,n,i=0,s=1,o=0,a="wreck"){const l=this.vehicleTemplates[t];if(!l)return null;const c=l.clone(!0);c.position.set(e,this.terrainHeight(e,n)+.03+o,n),c.rotation.y=i;const h=l.userData.size||new R(4,1.7,2);return c.scale.setScalar(s),c.rotation.z=(Math.random()-.5)*.025,c.traverse(u=>{if(!u.isMesh||!u.material)return;const f=(Array.isArray(u.material)?u.material:[u.material]).map(g=>{const _=g.clone();return/window|glass|light/i.test(g.name||"")||(_.color&&(_.color.lerp(new lt(8155231),.42),_.color.offsetHSL(0,-.14,-.03)),_.roughness=Math.min(1,(_.roughness??.7)+.16),_.metalness=Math.max(.05,(_.metalness??.1)*.7)),_});u.material=Array.isArray(u.material)?f:f[0]}),this.group.add(c),this.addCollider(e,n,Math.max(h.x,h.z)*.5*s,a),c}_addTent(t,e,n=0){const i=new zt;i.position.set(t,this.terrainHeight(t,e),e),i.rotation.y=n;const s=this.materials.tent,o=new Z(new ee(3.5,2.5),s);o.rotation.set(0,0,-.95),o.position.set(-.76,1.04,0),o.geometry.attributes.uv.needsUpdate=!0,o.castShadow=!0;const a=o.clone();a.rotation.z=.95,a.position.x=.76,a.scale.x=-1,i.add(o,a);const l=new ne;l.setAttribute("position",new Ft([-1.4,0,-1.7,1.4,0,-1.7,0,1.75,-1.7],3)),l.setAttribute("uv",new Ft([0,0,1,0,.5,1],2)),l.computeVertexNormals();const c=new Z(l,this.materials.tent);c.material.side=Jt,i.add(c);const h=new Z(new Ce(.025,.025,2.6,6),this.materials.metal);h.position.set(0,1.3,-.05),i.add(h);const u=this._box(1,.12,1.8,this.materials.cloth,.4,.12,.1);i.add(u);for(let d=0;d<5;d++){const f=new Z(new Ce(.015,.015,.4,5),this.materials.darkMetal);f.rotation.z=Math.PI/2,f.position.set(-1.55+d%2*3.1,.2,-1.75+Math.floor(d/2)*3.4),i.add(f)}return i.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)}),this.group.add(i),this.addCollider(t,e,2.2,"tent"),i}_addCampfire(t,e){const n=new zt;n.position.set(t,this.terrainHeight(t,e)+.03,e);for(let s=0;s<8;s++){const o=new Z(new Rl(.22+Math.random()*.12,0),this.materials.concreteDark),a=s/8*Math.PI*2;o.position.set(Math.cos(a)*.65,.12,Math.sin(a)*.65),o.scale.y=.65,o.rotation.set(Math.random(),Math.random(),Math.random()),o.castShadow=!0,n.add(o)}for(let s=0;s<4;s++){const o=new Z(new Ce(.08,.1,.9,6),this.materials.darkWood);o.rotation.z=Math.PI/2,o.rotation.y=s/4*Math.PI,o.position.set(0,.18,0),n.add(o)}const i=new Z(new qn(.18,8,5),new Ut({color:3153426,emissive:16739114,emissiveIntensity:1.4,roughness:.8}));return i.position.y=.13,n.add(i),this.group.add(n),n}_addBench(t,e,n=0){const i=new zt;i.position.set(t,this.terrainHeight(t,e),e),i.rotation.y=n,i.add(this._box(2.2,.12,.45,this.materials.wood,0,.55,0)),i.add(this._box(2.2,.55,.1,this.materials.wood,0,.9,-.22));for(const s of[-.82,.82])i.add(this._box(.12,.62,.38,this.materials.darkMetal,s,.28,0));return i.traverse(s=>{s.isMesh&&(s.castShadow=!0)}),this.group.add(i),i}_addPicnicTable(t,e,n=0){const i=new zt;i.position.set(t,this.terrainHeight(t,e),e),i.rotation.y=n,i.add(this._box(2.4,.12,.85,this.materials.wood,0,.82,0));for(const s of[-1,1])i.add(this._box(2.5,.1,.3,this.materials.wood,0,.48,s*.9)),i.add(this._box(.14,.8,.7,this.materials.darkWood,s*.8,.4,0));return i.traverse(s=>{s.isMesh&&(s.castShadow=!0)}),this.group.add(i),i}_addTelephonePole(t,e,n=0){const i=new zt;i.position.set(t,this.terrainHeight(t,e),e),i.rotation.y=n;const s=new Z(new Ce(.16,.23,9.5,7),this.materials.darkWood);s.position.y=4.75,s.castShadow=!0,i.add(s),i.add(this._box(2.3,.16,.16,this.materials.darkWood,0,8.4,0));for(const o of[-.85,.85]){const a=new Z(new Ce(.06,.09,.2,6),this.materials.metal);a.position.set(o,8.56,0),i.add(a)}return this.group.add(i),i}_addTelephoneLine(t){const e=new uo({color:1974558,transparent:!0,opacity:.64});for(let n=0;n<t.length-1;n++){const i=t[n],s=t[n+1],o=[];for(let l=0;l<=12;l++){const c=l/12,h=ue(i.x,s.x,c),u=ue(i.z,s.z,c),d=ue(i.y,s.y,c)-Math.sin(c*Math.PI)*.85;o.push(h,d,u)}const a=new ne;a.setAttribute("position",new Ft(o,3)),this.group.add(new vo(a,e))}}_addStreetlamp(t,e,n=0,i=!1){const s=new zt;s.position.set(t,this.terrainHeight(t,e),e),s.rotation.y=n;const o=new Z(new Ce(.08,.12,5.5,7),this.materials.darkMetal);o.position.y=2.75,s.add(o);const a=this._box(1.2,.1,.1,this.materials.darkMetal,.48,5.43,0);a.rotation.z=.12,s.add(a);const l=new Z(new ds(.3,.2,8),this.materials.darkMetal);l.position.set(1.05,5.28,0),l.rotation.z=.1,s.add(l);const c=(i?this.materials.lamp:this.materials.darkMetal).clone();i&&this.lampMaterials.push(c);const h=new Z(new qn(.16,8,6),c);if(h.position.set(1.05,5.12,0),s.add(h),i){const u=new wi(16758903,0,10,2);u.position.set(1.05,5,0),s.add(u),this.lampLights=this.lampLights||[],this.lampLights.push(u)}return s.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),this.group.add(s),s}_addFence(t,e,n,i=0,s=this.materials.wood){const o=new zt;o.position.set(t,this.terrainHeight(t,e),e),o.rotation.y=i;const a=Math.max(2,Math.floor(n/2.2));for(let l=0;l<=a;l++){const c=-n/2+l/a*n,h=this._box(.1,1.2,.1,s,c,.6,0);o.add(h)}return o.add(this._box(n,.08,.07,s,0,.88,0)),o.add(this._box(n,.07,.07,s,0,.5,0)),o.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),this.group.add(o),o}_addStringLights(t){const e=[],n=new Ut({color:3812120,emissive:16761708,emissiveIntensity:2.2,toneMapped:!1});for(let i=0;i<t.length-1;i++){const s=t[i],o=t[i+1];for(let a=1;a<7;a++){const l=a/7,c=new Z(new qn(.07,6,5),n),h=Math.sin(l*Math.PI)*.35;c.position.set(ue(s.x,o.x,l),ue(s.y,o.y,l)-h,ue(s.z,o.z,l)),this.group.add(c),e.push(c)}}return this.lampMaterials.push(n),e}_addGarden(t,e,n,i,s=0){const o=new zt;o.position.set(t,this.terrainHeight(t,e),e),o.rotation.y=s,o.add(this._box(n,.18,i,this.materials.darkWood,0,.1,0));const a=Math.max(3,Math.floor(i/1.1)),l=new Ut({color:4151859,roughness:.9});for(let c=0;c<a;c++){const h=this._box(n*.82,.1,.45,l,0,.25,-i/2+.5+c*(i/a));o.add(h)}for(let c=0;c<12;c++){const h=new Z(new qn(.18+Math.random()*.12,6,4),l);h.position.set((Math.random()-.5)*n*.75,.42,(Math.random()-.5)*i*.8),h.scale.y=.8,o.add(h)}return o.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),this.group.add(o),o}_addGreenhouse(t,e,n=0){const i=new zt;i.position.set(t,this.terrainHeight(t,e),e),i.rotation.y=n;const s=this.materials.darkMetal,o=this.materials.glass.clone();o.opacity=.2;const a=5.2,l=7.2,c=3;i.add(this._box(a+.3,.22,l+.3,this.materials.concrete,0,.11,0));const h=this._box(a,.08,l,o,0,c,0);h.rotation.x=0,i.add(h);for(const d of[-a/2,a/2])for(const f of[-l/2,l/2]){const g=this._box(.1,c,.1,s,d,c/2,f);i.add(g)}for(const d of[-l/2,l/2])i.add(this._box(a,.08,.08,s,0,c,d));for(const d of[-a/2,a/2])i.add(this._box(.08,.08,l,s,d,c,0));const u=this._box(a,c,.04,o,0,c/2,l/2);i.add(u),i.add(this._box(.04,c,l,o,-a/2,c/2,0)),i.add(this._box(.04,c,l,o,a/2,c/2,0));for(const d of[-1.4,1.4]){i.add(this._box(1.1,.15,l-1,this.materials.wood,d,.75,0));for(let f=0;f<5;f++){const g=new Z(new qn(.22,5,4),new Ut({color:5208647,roughness:.9}));g.position.set(d+(Math.random()-.5)*.6,1,-l/2+1+f*1.1),g.scale.y=1.4,i.add(g)}}return i.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)}),this.group.add(i),this.addCollider(t,e,3.8,"glasshouse"),i}_addDock(t,e,n=0){const i=new zt;i.position.set(t,this.terrainHeight(t,e),e),i.rotation.y=n;const s=16;i.add(this._box(3,.18,s,this.materials.wood,0,.5,s/2));for(const o of[-1.35,1.35])for(let a=0;a<6;a++){const l=new Z(new Ce(.13,.17,3.8,7),this.materials.darkWood);l.position.set(o,-1.2,1+a*2.9),i.add(l)}return i.traverse(o=>{o.isMesh&&(o.castShadow=!0)}),this.group.add(i),i}_addBoat(t,e,n=0){const i=new zt;i.position.set(t,this.terrainHeight(t,e)+.3,e),i.rotation.y=n;const s=this.materials.rust.clone();s.color=new lt(7107685);const o=new Z(new Ce(.7,.35,3.4,5,1,!0,0,Math.PI*2),s);o.rotation.x=Math.PI/2,o.rotation.z=Math.PI/2,o.position.y=.5,o.scale.z=.52,o.castShadow=!0,i.add(o);for(const a of[-1.2,1.2]){const l=this._box(1.2,.08,.35,this.materials.darkWood,0,.52,a);i.add(l)}return this.group.add(i),i}_addPumpSign(t,e,n=0){const i=new Ut({map:this._signTexture("EDEN","WELCOME HOME",{width:700,height:250,bg:"#4d5b42",fg:"#f2e3b3",font:"600 110px Georgia, serif"}),roughness:.75,side:Jt}),s=new Z(new ee(5.2,1.9),i);s.position.set(t,this.terrainHeight(t,e)+3.4,e),s.rotation.y=n,s.castShadow=!0,this.group.add(s);for(const o of[-1.9,1.9]){const a=this._box(.18,3.5,.18,this.materials.darkWood,t+Math.cos(n)*o,this.terrainHeight(t,e)+1.75,e+Math.sin(n)*o);this.group.add(a)}return s}_buildCamp(){const e=this.roadX(106)-21;this._addTent(e,98,.4),this._addCampfire(e+3.8,106+1.4),this._addPicnicTable(e+1.3,113,.2),this._addBench(e-5.2,106+2.2,Math.PI*.55),this._addStreetlamp(this.roadX(106)+7.6,124,Math.PI,!1),this._addFence(e-7,114,9,.08),this._addCar("pickup_truck",e-7.4,106+14.5,.2+Math.PI,.92,0,"old pickup"),this._addStringLights([new R(e-5,this.terrainHeight(e-5,103)+3.1,103),new R(e+5,this.terrainHeight(e+5,101)+3.4,101)]),this._addRoadSign(34,8.1,"FORGOTTEN COUNTRYSIDE","CAMP · MILE 00",{bg:"#40503b",fg:"#e4d7b2",width:4.2,height:1.4});const n=new Z(new ee(8,22),this.materials.gravel);n.rotation.x=-Math.PI/2,n.position.set(e+9.5,this.terrainHeight(e+9.5,106)+.015,110),n.rotation.z=-.2,this.group.add(n)}_buildVillage(){const t=this.roadX(1510),e=1510;this._addHouse(t-25,1438,.32,{width:8.2,depth:10.5,height:3.3,style:"plaster",damage:.65,porch:!0,name:"village house"}),this._addHouse(t-35,1492,-.2,{width:7,depth:9,height:3,style:"wood",damage:.35,porch:!0,name:"village house"}),this._addHouse(t-24,1558,.55,{width:9.4,depth:8.5,height:3.7,style:"dark",damage:.75,porch:!1,name:"collapsed house"}),this._addHouse(t+25,1452,-.48,{width:8.8,depth:9.6,height:3.4,style:"plaster",damage:.18,porch:!0,name:"village house"}),this._addHouse(t+37,1510,-.12,{width:6.8,depth:8.2,height:3,style:"wood",damage:.54,porch:!1,name:"village house"}),this._addBarn(t-39,1618,.1,{width:10,depth:15,height:4.4}),this._addGasStation(t+20,1585,-.12),this._addCar("broken_car",t-13,1470,.25,.9,0,"abandoned car"),this._addCar("sedan",t+11,1538,-1.3,.94,0,"abandoned car"),this._addCar("suv",t+19,1648,2.1,.9,0,"abandoned suv"),this._addFence(t-16,1405,16,.15),this._addFence(t+16,1408,13,-.1),this._addStreetlamp(t-10.5,1444,-Math.PI*.5,!1),this._addStreetlamp(t+11.5,1560,Math.PI*.5,!1),this._addStreetlamp(t-11,1602,-Math.PI*.5,!1);const n=[];for(let s=0;s<9;s++){const o=1320+s*46,a=this.roadX(o)-12.8,l=this.terrainHeight(a,o);this._addTelephonePole(a,o,.2),n.push(new R(a,l+8.4,o))}this._addTelephoneLine(n),this._addOverheadSign(1215,"OLD VILLAGE","MOUNTAIN PASS · 1.8 KM","right"),this._addRoadSign(1385,8.4,"OLD VILLAGE","A PLACE THAT STAYED",{bg:"#4b4835",fg:"#ded0a6",width:3.8,height:1.3});const i=sn(4421);for(let s=0;s<25;s++){const o=e-95+i()*190,a=i()>.5?1:-1,l=this.roadX(o)+a*(Je-.25+i()*1.1);this._addInstancedSingle("tall_grass",l,this.terrainHeight(l,o),o,i()*6.28,.8+i()*.9,!1)}}_buildGuardrail(t,e,n){const i=this.materials.metal,s=[];for(let c=t;c<=e;c+=5.5){const h=this.roadFrame(c,n*(Je+2));s.push(new R(h.x,h.y+.78,h.z));const u=this._box(.09,.85,.09,this.materials.darkMetal,0,0,0);u.position.set(h.x,h.y+.38,h.z),this.group.add(u)}const o=new Hs(s),a=new Z(new ts(o,Math.max(12,s.length*2),.06,5,!1),i);this.group.add(a);const l=new Hs(s.map(c=>new R(c.x,c.y-.3,c.z)));this.group.add(new Z(new ts(l,Math.max(12,s.length*2),.035,5,!1),i))}_buildMountainPass(){const e=this.roadX(2990);this._buildGuardrail(2360,2890,1),this._buildGuardrail(2380,2820,-1),this._buildGuardrail(3380,3780,-1),this._buildGuardrail(3420,3720,1),this._addOverheadSign(2255,"MOUNTAIN PASS","ELEVATION 1,640 M · CAUTION","left"),this._addRoadSign(2670,8.4,"MOUNTAIN PASS","STEEP CURVES · 4 KM",{bg:"#4e4f45",fg:"#e2d6b4",width:3.7,height:1.25});const n=e-23;this._addBench(n-3,2850,Math.PI),this._addPicnicTable(n+4,2862,0),this._addFence(n-3,2834,8.5,.03),this._addRoadSign(2818,-12,"SILVER VIEW","PULL OUT · 200 M",{bg:"#454d46",fg:"#e0d7bc",width:3.2,height:1.1});const i=new zt;i.position.set(n+8,this.terrainHeight(n+8,2840),2840),i.rotation.y=.35;const s=new Z(new Ce(.06,.1,1.6,6),this.materials.darkMetal);s.position.y=.8,i.add(s);const o=new Z(new Ce(.12,.08,1.2,8),this.materials.darkMetal);o.rotation.z=Math.PI/2,o.rotation.y=-.4,o.position.set(.35,1.45,0),i.add(o),i.traverse(_=>{_.isMesh&&(_.castShadow=!0)}),this.group.add(i),this._addCar("broken_car",e+14,2710,1.7,.9,0,"mountain wreck"),this._addStreetlamp(e-10.2,2895,Math.PI*.5,!1);const a=sn(9004);for(let _=0;_<28;_++){const m=2280+a()*1720,p=a()>.5?1:-1,y=this.roadX(m)+p*(28+a()*85),v=1.4+a()*4.2;this._addInstancedSingle("rock_large",y,this.terrainHeight(y,m),m,a()*6.28,v,!0)}const l=new Ut({color:14014672,roughness:.86}),c=new us(1,9);c.rotateX(-Math.PI/2);const h=new Qi(c,l,36),u=new Dt,d=new R,f=new on,g=new R;for(let _=0;_<36;_++){const m=2650+a()*900,p=a()>.5?1:-1,y=this.roadX(m)+p*(5.4+a()*16);d.set(y,this.terrainHeight(y,m)+.04,m),f.setFromEuler(new Ge(0,a()*6.28,0)),g.set(.5+a()*2.4,1,.35+a()*1.7),u.compose(d,f,g),h.setMatrixAt(_,u)}h.instanceMatrix.needsUpdate=!0,this.group.add(h)}_buildLakeside(){const e=this.roadX(4380),n=e+22;this._addHouse(n+1,4386,-.25,{width:6.2,depth:7.4,height:2.9,style:"wood",damage:.12,porch:!0,lit:!0,name:"rest cabin"}),this._addBench(e-8.2,4414,Math.PI*.5),this._addPicnicTable(n+5.5,4398,.15),this._addStreetlamp(e+8.2,4422,Math.PI*.5,!0),this._addFence(e+13.2,4388,20,Math.PI*.5),this._addRoadSign(4210,8.4,"LAKESIDE","REST STOP · 300 M",{bg:"#40514c",fg:"#e2ddc2",width:3.4,height:1.1});const i=this._lake.x+this._lake.rx*.82,s=this._lake.z+45,o=this._addDock(i,s,-Math.PI/2);o.position.y=this._lake.level+.15,this._addBoat(i-16,s+3,-1.2),this._addBoat(i-11,s-8,-1.1);const a=sn(8833),l=[];for(let c=0;c<160;c++){const h=Math.PI*(1.25+a()*.28),u=this._lake.x+Math.cos(h)*this._lake.rx*(.74+a()*.25),d=this._lake.z+Math.sin(h)*this._lake.rz*(.76+a()*.23);this.isWater(u,d)||l.push({x:u,z:d,scale:.5+a()*1.1,rot:a()*6.28})}this._instantiate("tall_grass",l,{wind:!0,heightRange:[.6,2],strength:.3,castShadow:!1});for(let c=0;c<14;c++){const h=this.materials.mist.clone();h.opacity=.12+a()*.1;const u=new Nr(h),d=this._lake.x-100+a()*260,f=this._lake.z-280+a()*560;u.position.set(d,this._lake.level+1.2+a()*3.5,f),u.scale.set(70+a()*100,18+a()*22,1),u.userData.baseX=d,u.userData.speed=.6+a()*1,u.userData.phase=a()*Math.PI*2,this.group.add(u),this.mistSprites.push(u)}}_buildEden(){const e=this.roadX(5460),n=new zt;n.position.set(this.roadX(5340),this.terrainHeight(this.roadX(5340),5340),5340),n.rotation.y=Math.atan2(this.roadX(5341)-this.roadX(5339),2);for(const c of[-1,1])n.add(this._box(.45,5.2,.45,this.materials.darkWood,c*5.5,2.6,0));n.add(this._box(11.5,.45,.5,this.materials.darkWood,0,5,0));const i=new Z(new ee(5.8,1.5),new Ut({map:Fs("EDEN","WELCOME HOME",{width:700,height:200,bg:"#384636",fg:"#f2e4b8",font:"600 105px Georgia, serif",subFont:"500 27px Arial, sans-serif"}),roughness:.8,side:Jt}));i.position.set(0,4.45,.12),i.rotation.y=Math.PI,n.add(i),n.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),this.group.add(n),this._addHouse(e-25,5420,.15,{width:8,depth:9.4,height:3.4,style:"plaster",damage:0,porch:!0,lit:!0,name:"eden house"}),this._addHouse(e+25,5465,-.15,{width:7.2,depth:8.8,height:3.1,style:"wood",damage:0,porch:!0,lit:!0,name:"eden house"}),this._addHouse(e+31,5535,-.45,{width:9.2,depth:9.8,height:3.5,style:"plaster",damage:0,porch:!0,lit:!0,name:"eden house"}),this._addHouse(e-31,5505,.5,{width:6.4,depth:7.2,height:2.8,style:"wood",damage:0,porch:!1,lit:!0,name:"eden cabin"}),this._addBarn(e+42,5480,.2,{width:8,depth:12,height:3.8}),this._addGreenhouse(e-8,5522,.2),this._addGarden(e-11,5448,7,11,.2),this._addGarden(e+9,5508,6,8,-.1),this._addFence(e-36,5420,18,.15),this._addFence(e+16,5398,15,-.1),this._addStreetlamp(e-7,5388,Math.PI*.5,!0),this._addStreetlamp(e+7.5,5499,-Math.PI*.5,!0),this._addStreetlamp(e-7.5,5520,Math.PI*.5,!0),this._addCar("sedan",e+17,5412,.9,.94,0,"eden car"),this._addCar("pickup_truck",e-18,5560,-2.2,.9,0,"eden pickup"),this._addStringLights([new R(e-17,this.terrainHeight(e-17,5437)+3.7,5437),new R(e-7,this.terrainHeight(e-7,5458)+4.2,5458),new R(e+8,this.terrainHeight(e+8,5482)+4,5482),new R(e+18,this.terrainHeight(e+18,5500)+3.6,5500)]),this._addPumpSign(e,5378,Math.PI*.5);const s=new zt;s.position.set(e,this.terrainHeight(e,5570),5570),s.add(this._box(5.6,1,.7,this.materials.concreteDark,0,.5,0));const o=new Z(new ee(4.2,.72),new Ut({map:Fs("YOU MADE IT","KEEP THE RADIO ON",{width:700,height:180,bg:"#4e4d3d",fg:"#e7d8b2",font:"600 72px Georgia, serif",subFont:"400 24px Arial, sans-serif"}),roughness:.8,side:Jt}));o.position.set(0,.78,.37),s.add(o),this.group.add(s);const a=sn(7711),l=[];for(let c=0;c<200;c++){const h=e-50+a()*100,u=5330+a()*240;this._onPad(h,u,1)||this.distanceToRoad(h,u)<6||l.push({x:h,z:u,scale:.5+a()*1,rot:a()*6.28})}this._instantiate("bush_flowers",l.slice(0,100),{wind:!0,heightRange:[.5,1.7],strength:.3,castShadow:!1}),this._instantiate("tall_grass",l.slice(100),{wind:!0,heightRange:[.5,1.8],strength:.25,castShadow:!1})}_buildRoadside(){[{z:1400,title:"OLD VILLAGE",sub:"2.4 KM · A PLACE THAT STAYED"},{z:2830,title:"MOUNTAIN PASS",sub:"ELEVATION 1,640 M"},{z:4230,title:"LAKESIDE",sub:"REST STOP · STILL WATER"},{z:5330,title:"EDEN",sub:"WELCOME HOME"}].forEach((n,i)=>{this._addRoadSign(n.z,i%2===0?8.4:-8.4,n.title,n.sub,{bg:i===3?"#42513c":"#3e4b3e",fg:"#e5d8b9",width:3.8,height:1.25})}),this._addOverheadSign(1260,"OLD VILLAGE","MOUNTAIN PASS · 1.8 KM","right");const e=[["broken_car",126,-11.2,.2],["sedan",478,9.4,2.4],["broken_car",760,10.5,-.3],["pickup_truck",1890,-12.2,1.2],["suv",2330,9.6,2.2],["sedan",3710,-10.8,.8],["broken_car",4110,11,1.9],["sedan",4840,-10.1,.4]];for(const[n,i,s,o]of e){const a=this.roadFrame(i,s);this._addCar(n,a.x,a.z,this.roadHeading(i)+o,.9,0,"roadside car")}for(const[n,i,s]of[[260,980,-12],[1780,2140,12.6],[4560,5310,-12.5]]){const o=[];for(let a=n;a<i;a+=56){const l=this.roadFrame(a,s),c=this.terrainHeight(l.x,l.z);this._addTelephonePole(l.x,l.z,this.roadHeading(a)),o.push(new R(l.x,c+8.4,l.z))}this._addTelephoneLine(o)}for(let n=0;n<12;n++){const i=260+n*430,s=this.roadFrame(i,7.4),o=this._box(.1,1,.1,this.materials.darkMetal,s.x,this.terrainHeight(s.x,s.z)+.5,s.z);this.group.add(o);const a=this._box(.38,.2,.06,this.materials.line,s.x,this.terrainHeight(s.x,s.z)+.94,s.z);this.group.add(a)}}_buildWeather(){const e=new Float32Array(4500);this.rainSpeeds=new Float32Array(1500);for(let u=0;u<1500;u++)e[u*3]=(Math.random()-.5)*70,e[u*3+1]=Math.random()*30,e[u*3+2]=(Math.random()-.5)*70,this.rainSpeeds[u]=22+Math.random()*24;const n=new ne;n.setAttribute("position",new xe(e,3));const i=new hi({color:11188407,size:.08,transparent:!0,opacity:.55,depthWrite:!1,sizeAttenuation:!0,fog:!1});this.rainPoints=new Ti(n,i),this.rainPoints.frustumCulled=!1,this.group.add(this.rainPoints);const s=new Float32Array(750);for(let u=0;u<250;u++)s[u*3]=(Math.random()-.5)*32,s[u*3+1]=.5+Math.random()*8,s[u*3+2]=(Math.random()-.5)*32;const o=new ne;o.setAttribute("position",new xe(s,3)),this.motes=new Ti(o,new hi({color:13812634,size:.055,transparent:!0,opacity:.34,depthWrite:!1,blending:Nn,toneMapped:!1})),this.motes.frustumCulled=!1,this.group.add(this.motes);const a=new Float32Array(480),l=sn(5202);this.fireflySeeds=[];for(let u=0;u<160;u++){const d=this.roadX(5460)-45+l()*90,f=5350+l()*240,g=this.terrainHeight(d,f)+.6+l()*3;a[u*3]=d,a[u*3+1]=g,a[u*3+2]=f,this.fireflySeeds.push({x:d,y:g,z:f,phase:l()*10,speed:.5+l()*.9})}const c=new ne;c.setAttribute("position",new xe(a,3)),this.fireflies=new Ti(c,this.materials.firefly),this.fireflies.frustumCulled=!1,this.group.add(this.fireflies);const h=sn(6331);for(let u=0;u<20;u++){const d=320+h()*5050,f=h()>.5?1:-1,g=this.roadX(d)+f*(18+h()*95),_=this.materials.mist.clone();_.opacity=.035+h()*.045;const m=new Nr(_);m.position.set(g,this.terrainHeight(g,d)+1.3+h()*2.8,d),m.scale.set(34+h()*78,9+h()*18,1),m.userData.baseX=g,m.userData.speed=.3+h()*.6,m.userData.phase=h()*6.28,this.group.add(m),this.mistSprites.push(m)}}_buildBirds(){this.birdFlocks=[{center:new R(this.roadX(760)-95,46,760),radius:58,speed:.035,phase:.4,count:7},{center:new R(this.roadX(2760)+110,74,2760),radius:42,speed:.028,phase:2.2,count:5},{center:new R(this.roadX(5240)-72,34,5240),radius:48,speed:.04,phase:4.1,count:6}];const t=this.birdFlocks.reduce((s,o)=>s+o.count,0),e=new Float32Array(t*4*3),n=new ne;n.setAttribute("position",new xe(e,3));const i=new uo({color:2764844,transparent:!0,opacity:.66});this.birdLines=new cu(n,i),this.birdLines.frustumCulled=!1,this.group.add(this.birdLines)}_updateBirds(t){if(!this.birdLines)return;const e=this.birdLines.geometry.attributes.position;let n=0;for(const i of this.birdFlocks)for(let s=0;s<i.count;s++){const o=i.phase+s/i.count*Math.PI*2,a=t*i.speed+o,l=i.radius*(.7+s%3*.16),c=i.center.x+Math.cos(a)*l,h=i.center.z+Math.sin(a)*l,u=i.center.y+Math.sin(a*.7+s)*3.5,d=Math.sin(t*5.2+o*2)*.75,f=a+Math.PI/2,g=1+s%3*.16,_=Math.cos(f+Math.PI/2)*g,m=Math.sin(f+Math.PI/2)*g;e.setXYZ(n++,c,u,h),e.setXYZ(n++,c+_,u+d,h+m),e.setXYZ(n++,c,u,h),e.setXYZ(n++,c-_,u+d,h-m)}e.needsUpdate=!0}_updateParticles(t,e,n){if(this.rainPoints){this.rainPoints.material.opacity=this.rainStrength*.62,this.rainPoints.visible=this.rainStrength>.02;const i=this.rainPoints.geometry.attributes.position;if(this.rainPoints.visible){this.rainPoints.position.set(n.position.x,n.position.y-4,n.position.z);for(let s=0;s<i.count;s++){let o=i.getY(s)-this.rainSpeeds[s]*t,a=i.getX(s)+t*1.3,l=i.getZ(s)+t*.4;o<-4&&(o=20+Math.random()*8,a=(Math.random()-.5)*70,l=(Math.random()-.5)*70),i.setXYZ(s,a,o,l)}i.needsUpdate=!0}}if(this.motes){this.motes.position.set(n.position.x,0,n.position.z),this.motes.rotation.y=e*.006;const i=this.motes.geometry.attributes.position;for(let s=0;s<i.count;s+=5)i.setY(s,.4+(i.getY(s)+t*.09)%8);i.needsUpdate=!0}if(this.fireflies){const i=Te(.1,.6,this.night);if(this.fireflies.material.opacity=i*.9,this.fireflies.visible=i>.05,this.fireflies.visible){const s=this.fireflies.geometry.attributes.position;for(let o=0;o<s.count;o++){const a=this.fireflySeeds[o];s.setXYZ(o,a.x+Math.sin(e*a.speed*.7+a.phase)*1.6,a.y+Math.sin(e*a.speed+a.phase)*.42,a.z+Math.cos(e*a.speed*.55+a.phase)*1.5)}s.needsUpdate=!0}}if(this.mistSprites.length)for(const i of this.mistSprites)i.position.x=i.userData.baseX+Math.sin(e*.02*i.userData.speed+i.userData.phase)*12,i.material.opacity=(.1+this.rainStrength*.05)*(.75+Math.sin(e*.04+i.userData.phase)*.25);if(this.tunnelLight){const i=n.position.z>this._tunnel.start-30&&n.position.z<this._tunnel.end+10;this.tunnelLight.intensity=i?2.4:1.1}this._updateBirds(e)}}const Bs=new R;function dn(r,t,e,n,i,s){const o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Bs.copy(t),Bs[n]=0,Bs.normalize();const c=.5*o/(o+a),h=1-Bs.angleTo(r)/l;return Math.sign(Bs[e])===1?h*c:a/(o+a)+c+c*(1-h)}class rs extends Fe{constructor(t=1,e=1,n=1,i=2,s=.1){const o=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new R,c=new R,h=new R(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new R,m=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[y+0]=dn(_,c,"z","y",s,n),f[y+1]=1-dn(_,c,"y","z",s,e);break;case 1:_.set(-1,0,0),f[y+0]=1-dn(_,c,"z","y",s,n),f[y+1]=1-dn(_,c,"y","z",s,e);break;case 2:_.set(0,1,0),f[y+0]=1-dn(_,c,"x","z",s,t),f[y+1]=dn(_,c,"z","x",s,n);break;case 3:_.set(0,-1,0),f[y+0]=1-dn(_,c,"x","z",s,t),f[y+1]=1-dn(_,c,"z","x",s,n);break;case 4:_.set(0,0,1),f[y+0]=1-dn(_,c,"x","y",s,t),f[y+1]=1-dn(_,c,"y","x",s,e);break;case 5:_.set(0,0,-1),f[y+0]=dn(_,c,"x","y",s,t),f[y+1]=1-dn(_,c,"y","x",s,e);break}}static fromJSON(t){return new rs(t.width,t.height,t.depth,t.segments,t.radius)}}class Fu{constructor({scale:t=1,onBeep:e=null}={}){this.root=new zt,this.root.scale.setScalar(t),this.onBeep=e,this.mode=0,this.modeTimer=0,this.time=0,this.blink=0,this.blinkTimer=2.8,this.yaw=0,this.pitch=0,this.pressed=[0,0,0],this.screenCanvas=hr(128,88),this.screenCtx=this.screenCanvas.getContext("2d"),this.screenCtx.imageSmoothingEnabled=!1,this.screenTexture=new qs(this.screenCanvas),this.screenTexture.colorSpace=pe,this.screenTexture.magFilter=ke,this.screenTexture.minFilter=ke,this.screenTexture.generateMipmaps=!1,this.build(),this.drawScreen()}build(){const t=new Ut({color:13221797,roughness:.82,metalness:.02}),e=new Ut({color:5204832,roughness:.88,metalness:.02}),n=new Ut({color:10195836,roughness:.92}),i=new Ut({color:1712158,roughness:.64,metalness:.05}),s=new Ut({color:8805957,roughness:.82,metalness:.06}),o=new Ut({color:12026448,emissive:5054728,emissiveIntensity:.25,roughness:.72}),a=new Ut({color:10702652,roughness:.86}),l=new Ut({color:12888157,roughness:.86}),c=new Ut({color:2829865,roughness:.8}),h=new Z(new rs(.94,.68,.3,4,.07),t);h.castShadow=!0,h.receiveShadow=!0,this.root.add(h);const u=new Z(new rs(.98,.71,.25,4,.065),e);u.position.z=-.055,u.castShadow=!0,this.root.add(u);const d=new Z(new Fe(.9,.022,.315),n);d.position.set(0,.17,0),this.root.add(d);const f=new Z(new rs(.68,.46,.05,3,.035),i);f.position.set(.045,.06,.165),this.root.add(f);const g=new Pe({map:this.screenTexture,toneMapped:!1}),_=new Z(new ee(.58,.38),g);_.position.set(.045,.06,.193),this.root.add(_),this.screen=_;const m=new Pe({color:725006,transparent:!0,opacity:.68,depthWrite:!1}),p=new Z(new Fe(.42,.006,.0015),m);p.position.set(.06,.08,.196),p.rotation.z=.26,this.root.add(p);const y=new Z(new Fe(.13,.004,.0015),m);y.position.set(-.04,.004,.197),y.rotation.z=-.68,this.root.add(y),this.buttonMeshes=[];for(let C=0;C<3;C++){const S=new zt;S.position.set(-.24+C*.15,-.235,.174);const M=new Z(new Ce(.047,.053,.042,14),s);M.rotation.x=Math.PI/2,M.castShadow=!0,S.add(M);const P=new Z(new us(.03,14),C===1?o:s);P.position.z=.024,S.add(P),this.root.add(S),this.buttonMeshes.push({holder:S,button:M,top:P})}for(let C=0;C<5;C++){const S=new Z(new Ce(.012,.012,.009,7),c);S.rotation.x=Math.PI/2,S.position.set(.36,.16-C*.036,.166),this.root.add(S)}const v=new Z(new ee(.15,.095),a);v.position.set(-.34,.205,.166),v.rotation.z=-.14,this.root.add(v);const x=new Z(new ee(.1,.15),l);x.position.set(.43,-.105,.158),x.rotation.z=.34,this.root.add(x);const w=new Pe({color:6774348});for(let C=0;C<8;C++){const S=new Z(new Fe(.02+Math.random()*.075,.004,.002),w);S.position.set(-.46+Math.random()*.24,-.32+Math.random()*.62,.16+Math.random()*.005),S.rotation.z=Math.random()*Math.PI,this.root.add(S)}const A=new Ut({color:5263175,roughness:.5,metalness:.6});for(const[C,S]of[[-.42,-.28],[.42,-.28],[.42,.27],[-.42,.27]]){const M=new Z(new Ce(.012,.012,.008,8),A);M.rotation.x=Math.PI/2,M.position.set(C,S,.163),this.root.add(M)}const E=new Z(new Kn(.07,.016,6,16,Math.PI*1.55),new Ut({color:4997940,roughness:1}));E.position.set(.43,.35,-.02),E.rotation.set(.2,.2,-.6),this.root.add(E)}drawScreen(){const t=this.screenCtx,e=128,n=88;t.fillStyle="#07110c",t.fillRect(0,0,e,n),t.fillStyle="rgba(77,138,100,.08)";for(let h=0;h<n;h+=2)t.fillRect(0,h,e,1);for(let h=0;h<e;h+=3)t.fillRect(h,0,1,n);if(t.fillStyle=this.mode===3?"rgba(166,180,145,.28)":"rgba(155,223,155,.65)",t.fillRect(6,7,3,3),t.fillRect(e-22,7,12,5),t.fillRect(e-9,8,2,3),t.fillRect(e-21,8,8,3),this.mode===3){t.fillStyle="rgba(160,224,162,.72)",t.fillRect(42,35,11,3),t.fillRect(75,35,11,3),t.fillRect(54,56,20,3),t.fillStyle="rgba(134,192,139,.5)",t.fillRect(61,20,6,6),t.fillRect(58,26,12,3),this.screenTexture.needsUpdate=!0;return}const i=this.modeTimer>0?this.mode:0,o=22-(i===1?Math.abs(Math.sin(this.time*7.5))*4:Math.sin(this.time*1.6)*1.1),a=this.blink>.45,l="rgba(157,232,169,.94)",c="rgba(110,187,130,.56)";t.fillStyle=c,t.fillRect(38,o+4,6,8),t.fillRect(76,o+4,6,8),t.fillRect(44,o+28,32,18),t.fillRect(40,o+36,40,17),t.fillStyle=l,t.fillRect(45,o+13,30,25),t.fillRect(49,o+8,22,33),t.fillRect(42,o+22,36,12),t.fillRect(48,o+45,8,4),t.fillRect(64,o+45,8,4),a?(t.fillRect(51,o+22,7,3),t.fillRect(63,o+22,7,3)):(t.fillRect(51,o+19,6,9),t.fillRect(64,o+19,6,9)),i===1?(t.fillRect(53,o+32,4,3),t.fillRect(57,o+35,6,3),t.fillRect(63,o+35,4,3),t.fillRect(67,o+32,4,3),this.drawHearts(t)):i===2?(t.fillRect(51,o+33,18,3),t.fillRect(54,o+36,12,2)):(t.fillRect(55,o+32,10,3),t.fillRect(53,o+35,14,2)),t.fillStyle=c,t.fillRect(72,6,2,12),t.fillRect(70,5,6,2),Math.floor(this.time*2.5)%2===0&&(t.fillStyle="rgba(245,224,148,.85)",t.fillRect(69,2,3,3)),t.fillStyle="rgba(112,185,129,.34)",t.fillRect(24,71,80,2),t.fillRect(18,76,18,1),t.fillRect(88,76,20,1),i===1&&(t.fillStyle="rgba(218,160,124,.75)",t.fillRect(103,55,4,3),t.fillRect(109,55,4,3),t.fillRect(101,58,14,4),t.fillRect(103,62,10,3),t.fillRect(106,65,4,2)),this.screenTexture.needsUpdate=!0}drawHearts(t){t.fillStyle="rgba(181,208,143,.6)";const e=Math.floor(this.time*4)%3;t.fillRect(15,48-e*5,4,3),t.fillRect(20,48-e*5,4,3),t.fillRect(13,51-e*5,13,3),t.fillRect(16,54-e*5,7,2)}press(t,e=!0){this.mode=t+1,this.modeTimer=t===2?4.2:2.7,this.pressed[t]=1,e&&this.onBeep&&this.onBeep(t),this.drawScreen()}update(t,e){this.time+=t,this.blinkTimer-=t,this.blinkTimer<=0&&(this.blinkTimer=3+Math.random()*4,this.blink=1),this.blink>0&&(this.blink-=t*6),this.modeTimer>0&&(this.modeTimer-=t,this.modeTimer<=0&&(this.mode=0));for(let n=0;n<3;n++){const i=this.pressed[n];i>0&&(this.pressed[n]=Math.max(0,i-t*6));const s=this.buttonMeshes[n]?.button;s&&(s.scale.z=1-this.pressed[n]*.35,s.position.z=-this.pressed[n]*.008)}Math.floor(this.time*10)!==Math.floor((this.time-t)*10)&&this.drawScreen()}setRotationFromDrag(t,e){this.yaw=Sn(this.yaw+t*.008,-1.6,1.6),this.pitch=Sn(this.pitch+e*.006,-1.1,1.1),this.root.rotation.set(this.pitch,this.yaw,0)}resetRotation(){this.yaw=0,this.pitch=0,this.root.rotation.set(0,0,0)}}const $i=.46,wv=3,Ev=1.92,Av=36.5,Eh=-9.5;function Oe(r,t,e,n=.04,i=null){const s=new Z(new rs(r,t,e,2,n),i);return s.castShadow=!0,s.receiveShadow=!0,s}function jt(r,t,e,n,i=0,s=0,o=0){const a=new Z(new Fe(r,t,e),n);return a.position.set(i,s,o),a.castShadow=!0,a.receiveShadow=!0,a}function yn(r,t,e,n,i){const s=new Z(new Ce(r,t,e,n),i);return s.castShadow=!0,s.receiveShadow=!0,s}class Rv{constructor(t,e,n,i){this.scene=t,this.materials=e,this.world=n,this.audio=i,this.root=new zt,this.root.name="player-pickup",this.root.rotation.order="YXZ",this.body=new zt,this.body.name="pickup-body",this.root.add(this.body),t.add(this.root),this.speed=0,this.steer=0,this.steerTarget=0,this.yaw=0,this.wheelSpin=0,this.throttle=0,this.braking=0,this.handbrake=0,this.acceleration=0,this.surface="asphalt",this.offroad=!1,this.cameraMode="cockpit",this.cameraShake=!0,this.night=0,this.inTunnel=!1,this.engineOn=!1,this.lastGauge=0,this.bobPhase=0,this.collisionShake=0,this.suspension=0,this.bodyPitch=0,this.bodyRoll=0,this.headlightIntensity=0,this.currentTrack=null,this.cameraPosition=new R,this.cameraTarget=new R,this.cameraUp=new R(0,1,0),this._initCamera=!1,this.buildMaterials(),this.buildExterior(),this.buildWheels(),this.buildInterior(),this.buildLights(),this.buildDust(),this.spawnZ=120,this.position=new R(n.roadX(this.spawnZ),n.roadY(this.spawnZ),this.spawnZ),this.yaw=n.roadHeading(this.spawnZ),this.targetYaw=this.yaw,this.groundPitch=0,this.groundRoll=0,this.root.position.copy(this.position),this.root.rotation.y=this.yaw,this.milo=new Fu({scale:.25,onBeep:s=>{this.audio&&(s===0?(this.audio.beep(540,.12,.035,"square"),setTimeout(()=>this.audio.beep(760,.16,.03,"square"),120)):s===1?(this.audio.beep(880,.1,.03,"triangle"),setTimeout(()=>this.audio.beep(1050,.16,.028,"triangle"),100)):this.audio.beep(320,.18,.03,"sine"))}}),this.milo.root.position.set(-.24,1.295,.56),this.milo.root.rotation.set(-.12,Math.PI+.07,.03),this.body.add(this.milo.root),this.drawGauges(),this.drawRadio()}buildMaterials(){const t=this.materials;this.paint=t.truckPaint,this.paintDark=t.truckPaint.clone(),this.paintDark.color=new lt(5659989),this.seat=t.leather,this.dash=t.dashboard,this.dashWood=t.dashWood,this.trim=t.darkMetal,this.chrome=t.metal,this.glass=new ln({color:10135973,roughness:.12,metalness:.02,transparent:!0,opacity:.07,side:Jt,depthWrite:!1,envMapIntensity:.9}),this.windowTint=new Ut({color:725266,roughness:.14,metalness:.3,transparent:!0,opacity:.58,side:Jt,depthWrite:!1}),this.interiorGlass=this.glass,this.headlightMat=new Ut({color:3877656,emissive:16767392,emissiveIntensity:.2,roughness:.25,metalness:.3}),this.brakeMat=new Ut({color:3805197,emissive:16726820,emissiveIntensity:.2,roughness:.32}),this.reverseMat=new Ut({color:3749163,emissive:16773585,emissiveIntensity:.12,roughness:.28})}buildExterior(){const t=this.paint,e=this.materials.rust,n=this.materials.black;this.body.add(jt(1.72,.22,4.5,n,0,.48,-.05)),this.body.add(jt(1.9,.34,4.35,t,0,.7,-.03));const i=Oe(1.78,.35,1.38,.07,t);i.position.set(0,.98,1.52),this.body.add(i);const s=Oe(1.84,.56,.44,.04,t);s.position.set(0,.9,2.18),this.body.add(s),this.body.add(jt(1.58,.28,.08,this.trim,0,.77,2.405));for(let p=0;p<6;p++)this.body.add(jt(1.36,.027,.02,this.chrome,0,.68+p*.041,2.452));this.body.add(jt(1.96,.16,.32,this.chrome,0,.52,2.36)),this.body.add(jt(1.9,.1,.22,this.trim,0,.43,2.34));for(const p of[-1,1]){const y=Oe(.22,.34,1.26,.035,t);y.position.set(p*.94,.88,1.48),this.body.add(y);const v=new Z(new Kn(.54,.075,5,18,Math.PI),t);v.rotation.set(Math.PI/2,0,0),v.position.set(p*1,.51,1.48),this.body.add(v);const x=new Z(new Kn(.54,.075,5,18,Math.PI),t);x.rotation.set(Math.PI/2,0,0),x.position.set(p*1,.51,-1.48),this.body.add(x)}for(const p of[-1,1]){const y=Oe(.11,.86,1.83,.035,t);y.position.set(p*.955,1.16,.05),this.body.add(y),this.body.add(jt(.12,.04,.3,this.chrome,p*.99,1.58,.15)),this.body.add(jt(.065,.11,.32,this.trim,p*1.02,1.11,.33));for(let v=0;v<3;v++){const x=new Z(new ee(.16+Math.random()*.3,.06+Math.random()*.2),e);x.position.set(p*1.014,.82+Math.random()*.25,-.5+Math.random()*1.1),x.rotation.y=p>0?Math.PI/2:-Math.PI/2,this.body.add(x)}}const o=Oe(1.86,.12,1.62,.06,t);o.position.set(0,2.1,-.02),this.body.add(o),this.body.add(jt(1.8,.07,.08,t,0,2.055,.79)),this.body.add(jt(1.75,.06,.08,t,0,1.3,.8));const a=Oe(1.82,1.17,.09,.03,t);a.position.set(0,1.35,-.86),this.body.add(a),this.body.add(this._window(1.36,.42,this.windowTint,0,1.7,-.912,0));for(const p of[-1,1]){const y=jt(.06,.75,.09,t,p*.87,1.74,.77);y.rotation.x=-.18,this.body.add(y);const v=this._window(1.22,.52,this.windowTint,p*.913,1.75,.02,Math.PI/2);this.body.add(v)}const l=this._window(1.68,.64,this.glass,0,1.71,.795,0);l.rotation.x=-.16,this.body.add(l);for(const p of[-.45,.35]){const y=jt(.48,.012,.02,this.trim,p,1.38,.83);y.rotation.z=-.13,y.visible=!1,this.body.add(y)}const c=jt(1.75,.1,1.9,this.materials.darkWood,0,.76,-1.78);this.body.add(c);for(const p of[-1,1]){const y=Oe(.11,.48,1.94,.03,t);y.position.set(p*.94,.91,-1.78),this.body.add(y),this.body.add(jt(.08,.08,1.94,this.trim,p*.98,.7,-1.78))}const h=Oe(1.82,.52,.11,.03,t);h.position.set(0,.91,-2.78),this.body.add(h);const u=jt(.36,.05,.04,this.chrome,0,1.1,-2.845);this.body.add(u),this.body.add(jt(1.92,.16,.24,this.chrome,0,.52,-2.83));const d=jt(.7,.48,.7,this.materials.wood,-.36,1.01,-1.72);d.rotation.y=.16,this.body.add(d);const f=new Z(new ds(.55,.22,5),this.materials.cloth);f.position.set(.44,1.04,-1.95),f.rotation.y=.4,this.body.add(f);const g=jt(.24,.5,.32,this.materials.rust,.35,1.03,-1.18);this.body.add(g);for(const p of[-1,1]){const y=jt(.28,.035,.035,this.trim,p*1.1,1.75,.66);this.body.add(y);const v=Oe(.27,.18,.04,.02,this.trim);v.position.set(p*1.24,1.75,.66),v.rotation.y=p>0?-.22:.22,this.body.add(v);const x=new Z(new ee(.22,.13),this.materials.darkGlass);x.position.set(p*1.255,1.75,.68),x.rotation.y=p>0?-.22:.22,this.body.add(x)}const _=yn(.008,.014,1.1,5,this.trim);_.position.set(.82,2.45,-.45),_.rotation.z=-.15,this.body.add(_);const m=new Z(new ee(.45,.16),new Ut({color:12038299,roughness:.7}));m.position.set(0,.56,-2.862),m.rotation.y=Math.PI,this.body.add(m)}_window(t,e,n,i,s,o,a){const l=new Z(new ee(t,e),n);return l.position.set(i,s,o),l.rotation.y=a,l.renderOrder=2,l}buildWheels(){this.wheels=[];const t=this.materials.rubber,e=this.materials.metal,n=[[-1.01,.48,1.48,!0],[1.01,.48,1.48,!0],[-1.01,.48,-1.48,!1],[1.01,.48,-1.48,!1]];for(const[i,s,o,a]of n){const l=new zt;l.position.set(i,s,o);const c=new zt,h=yn($i,$i,.32,20,t);h.rotation.z=Math.PI/2,c.add(h);const u=new Z(new Kn($i-.01,.035,5,22),t);u.rotation.y=Math.PI/2,c.add(u);for(let g=0;g<12;g++){const _=jt(.05,.1,.18,t,.165,Math.cos(g/12*Math.PI*2)*($i-.015),Math.sin(g/12*Math.PI*2)*($i-.015));_.rotation.x=g/12*Math.PI*2,c.add(_)}const d=yn(.23,.26,.345,12,e);d.rotation.z=Math.PI/2,c.add(d);const f=yn(.09,.11,.36,10,this.materials.rust);f.rotation.z=Math.PI/2,c.add(f);for(let g=0;g<5;g++){const _=yn(.018,.018,.05,5,this.materials.darkMetal);_.rotation.z=Math.PI/2,_.position.set(i>0?.175:-.175,Math.cos(g/5*Math.PI*2)*.14,Math.sin(g/5*Math.PI*2)*.14),c.add(_)}l.add(c),this.body.add(l),this.wheels.push({pivot:l,spin:c,front:a})}}buildInterior(){const t=this.materials,e=this.body;e.add(jt(1.72,.08,1.58,t.darkWood,0,.86,-.02)),e.add(jt(1.72,.44,.08,this.paintDark,0,1.04,.77));const n=Oe(1.62,.24,.65,.07,this.seat);n.position.set(0,1.02,-.33),e.add(n);const i=Oe(1.62,.74,.2,.07,this.seat);i.position.set(0,1.38,-.68),i.rotation.x=-.12,e.add(i);for(const D of[-.53,.53]){const U=jt(.025,.62,.21,t.darkWood,D,1.37,-.675);e.add(U)}const s=Oe(.55,.18,.14,.04,this.seat);s.position.set(-.44,1.78,-.72),e.add(s);const o=s.clone();o.position.x=.44,e.add(o),this.steeringWheel=new zt,this.steeringWheel.position.set(.47,1.25,.48),this.steeringWheel.rotation.x=-.25;const a=new Z(new Kn(.185,.024,8,28),t.black);a.castShadow=!0,this.steeringWheel.add(a);for(let D=0;D<3;D++){const U=jt(.03,.17,.018,this.trim,0,0,0);U.rotation.z=D/3*Math.PI*2,U.position.set(Math.sin(D/3*Math.PI*2)*.08,Math.cos(D/3*Math.PI*2)*.08,0),this.steeringWheel.add(U)}const l=yn(.05,.06,.035,10,this.trim);l.rotation.x=Math.PI/2,this.steeringWheel.add(l),e.add(this.steeringWheel);const c=yn(.045,.06,.55,8,this.trim);c.rotation.x=Math.PI/2,c.position.set(.46,1.19,.67),e.add(c);const h=Oe(1.74,.13,.34,.04,this.dash);h.position.set(0,1.19,.57),h.rotation.x=.04,e.add(h),e.add(jt(1.7,.34,.1,this.dash,0,1.01,.7)),e.add(jt(1.62,.025,.24,this.dashWood,0,1.13,.65)),e.add(jt(.22,.17,.04,this.trim,-.71,1.01,.753)),e.add(jt(.38,.2,.035,this.trim,.55,1,.752));for(let D=0;D<3;D++){const U=jt(.07,.06,.012,this.materials.black,-.17+D*.1,1.13,.78);e.add(U)}const u=jt(.09,.025,.02,this.chrome,.55,.98,.773);e.add(u),this.gaugeCanvas=hr(256,128),this.gaugeCtx=this.gaugeCanvas.getContext("2d"),this.gaugeTexture=new qs(this.gaugeCanvas),this.gaugeTexture.colorSpace=pe,this.gaugeTexture.minFilter=Ee;const d=new Pe({map:this.gaugeTexture,toneMapped:!1,side:Jt}),f=new Z(new ee(.42,.21),d);f.position.set(.46,1.35,.655),f.rotation.set(-.24,Math.PI,0),e.add(f),this.radioCanvas=hr(256,96),this.radioCtx=this.radioCanvas.getContext("2d"),this.radioTexture=new qs(this.radioCanvas),this.radioTexture.colorSpace=pe,this.radioTexture.minFilter=Ee;const g=new Pe({map:this.radioTexture,toneMapped:!1,side:Jt}),_=new zt;_.position.set(-.13,1.315,.585),_.rotation.x=-.18;const m=Oe(.58,.22,.055,.02,this.dash);m.castShadow=!1,_.add(m);const p=new Z(new ee(.48,.18),new Pe({color:7047768,transparent:!0,opacity:.07,blending:Nn,depthWrite:!1}));p.position.z=.028,_.add(p);const y=new Z(new ee(.43,.155),g);y.position.z=.031,y.position.y=.008,y.rotation.y=Math.PI,_.add(y);for(const D of[-.245,.245]){const U=yn(.021,.022,.026,10,this.chrome);U.rotation.x=Math.PI/2,U.position.set(D,-.008,.035),_.add(U)}e.add(_),this.radioGroup=_;const v=jt(.03,.17,.03,this.trim,0,2.02,.67);e.add(v);const x=Oe(.26,.09,.028,.012,this.trim);x.position.set(0,1.99,.65),e.add(x);const w=new Z(new ee(.22,.062),this.materials.darkGlass);w.position.set(0,1.99,.633),w.rotation.y=Math.PI,e.add(w);const A=new Z(new ds(.022,.06,5),new Ut({color:6257495,roughness:.9}));A.position.set(.16,1.92,.64),e.add(A);const E=new Z(new Ce(.002,.002,.12,4),this.trim);E.position.set(.16,1.97,.64),e.add(E);const C=yn(.07,.09,.08,8,this.trim);C.position.set(0,.94,-.02),e.add(C);const S=yn(.018,.025,.42,6,this.chrome);S.position.set(0,1.12,.02),S.rotation.z=.14,e.add(S);const M=new Z(new qn(.055,8,6),this.materials.black);M.position.set(.04,1.34,.033),e.add(M);const P=jt(.035,.035,.5,this.trim,-.14,.98,-.05);P.rotation.x=-.25,e.add(P);for(const D of[-1,1]){const U=Oe(.05,.72,1.42,.02,this.dash);U.position.set(D*.875,1.17,0),e.add(U);const k=Oe(.16,.08,.5,.025,this.seat);k.position.set(D*.77,1.13,-.2),e.add(k);const z=yn(.035,.04,.04,8,this.chrome);z.rotation.z=Math.PI/2,z.position.set(D*.81,1.34,.25),e.add(z)}e.add(jt(1.65,.025,1.38,this.materials.cloth,0,2.075,-.03));for(const D of[-1,1]){const U=jt(.55,.02,.3,this.materials.cloth,D*.48,2.01,.54);U.rotation.x=-.1,e.add(U)}for(const[D,U]of[[-.25,.92],[-.1,.92],[.04,.92]]){const k=jt(.12,.03,.22,this.trim,D,U,.72);k.rotation.x=-.28,e.add(k)}this.cabinLight=new wi(16762237,.08,2.1,2),this.cabinLight.position.set(0,1.8,-.1),this.body.add(this.cabinLight)}buildLights(){this.headlights=[],this.lensMeshes=[];for(const e of[-1,1]){const n=new Z(new us(.17,18),this.headlightMat);n.position.set(e*.63,.97,2.255),n.rotation.y=0,this.body.add(n),this.lensMeshes.push(n);const i=new Z(new Kn(.18,.022,6,18),this.chrome);i.position.set(e*.63,.97,2.252),this.body.add(i);const s=new Ul(16766880,0,78,.4,.62,1.65);s.position.set(e*.63,.98,2.3),s.target.position.set(e*.63,.05,28),s.castShadow=!1,this.body.add(s),this.body.add(s.target),this.headlights.push(s)}this.brakeLenses=[];for(const e of[-1,1]){const n=new Z(new ee(.24,.18),this.brakeMat);n.position.set(e*.61,.96,-2.861),n.rotation.y=Math.PI,this.body.add(n),this.brakeLenses.push(n)}this.reverseLens=new Z(new ee(.22,.1),this.reverseMat),this.reverseLens.position.set(0,.82,-2.862),this.reverseLens.rotation.y=Math.PI,this.body.add(this.reverseLens),this.headlightHalo=new wi(16765850,0,12,2),this.headlightHalo.position.set(0,.9,2.7),this.body.add(this.headlightHalo),this.headlightPools=[];const t=(()=>{const e=document.createElement("canvas");e.width=128,e.height=256;const n=e.getContext("2d"),i=n.createRadialGradient(64,128,2,64,128,128);i.addColorStop(0,"rgba(255,231,183,.85)"),i.addColorStop(.32,"rgba(255,211,147,.46)"),i.addColorStop(.72,"rgba(255,194,125,.12)"),i.addColorStop(1,"rgba(255,190,120,0)"),n.fillStyle=i,n.fillRect(0,0,128,256);const s=new qs(e);return s.colorSpace=pe,s})();for(const e of[-1,1]){const n=new ee(5.5,24);n.rotateX(-Math.PI/2);const i=new Pe({map:t,color:16764821,transparent:!0,opacity:0,depthWrite:!1,blending:Nn,toneMapped:!1}),s=new Z(n,i);s.position.set(e*.62,.075,14.5),s.renderOrder=1,this.body.add(s),this.headlightPools.push(s)}}buildDust(){const e=new Float32Array(330);for(let i=0;i<110;i++)e[i*3]=0,e[i*3+1]=-50,e[i*3+2]=0;const n=new ne;n.setAttribute("position",new xe(e,3)),this.dust=new Ti(n,this.materials.smoke.clone()),this.dust.material.size=.8,this.dust.material.opacity=.28,this.dust.frustumCulled=!1,this.scene.add(this.dust),this.dustParticles=Array.from({length:110},()=>({life:0,maxLife:1,pos:new R,vel:new R})),this.dustIndex=0}spawnDust(t=2){if(this.dust)for(let e=0;e<t;e++){const n=this.dustParticles[this.dustIndex];this.dustIndex=(this.dustIndex+1)%this.dustParticles.length;const i=Math.random()>.5?1:-1;n.life=.7+Math.random()*.9,n.maxLife=n.life;const s=new R(-i*1,.18,-1.55);this.body.localToWorld(s),n.pos.copy(s),n.pos.x+=(Math.random()-.5)*.45,n.pos.z+=(Math.random()-.5)*.45,n.vel.set((Math.random()-.5)*.7,.4+Math.random()*.8,(Math.random()-.5)*.7)}}attachMiloBeep(){}setCameraMode(t){this.cameraMode=t}cycleCamera(){return this.cameraMode=this.cameraMode==="cockpit"?"chase":"cockpit",this.cameraMode}setNight(t,e=!1){this.night=t,this.inTunnel=e}isStopped(){return Math.abs(this.speed)<.65}update(t,e,n,i=!0){const s=i&&e.forward?1:0,o=i&&e.back?1:0,a=i&&e.left?1:0,l=i&&e.right?1:0,c=i&&e.brake?1:0,h=this.world.surfaceAt(this.position.x,this.position.z);this.surface=h,this.offroad=h==="grass"||h==="water";const u=h==="gravel",d=this.offroad?17:u?25:Av,f=this.offroad?2.9:4.4,g=c?19:13.5;this.throttle=Math.max(0,s-o);let _=0;o&&this.speed>.5?_=-g:o?_=-3.5:s&&(_=this.speed<0?g:f*(1-Math.pow(Math.max(0,this.speed)/d,1.55))+.7),c&&(_-=g*1.3),!s&&!o&&(_=-Math.sign(this.speed)*(.7+Math.abs(this.speed)*.03));const m=this.offroad?1.8:.22;_-=Math.sign(this.speed)*m*(1+Math.abs(this.speed)*.06),this.acceleration=ue(this.acceleration,_,1-Math.exp(-t*9));const p=this.speed;this.speed+=this.acceleration*t,this.speed>d&&(this.speed=rn(this.speed,d,3,t)),this.speed<Eh&&(this.speed=Eh),!s&&!o&&Math.abs(this.speed)<.04&&(this.speed=0),this.braking=c||o&&p>.5?1:0,this.steerTarget=(l-a)*(.55-Math.min(.36,Math.abs(this.speed)*.012)),this.steer=rn(this.steer,this.steerTarget,8.5,t);const y=c?.48:this.offroad?.72:1;if(Math.abs(this.speed)>.1){const X=this.speed/wv*Math.tan(this.steer)*y;this.yaw+=X*t}if(!a&&!l&&Math.abs(this.speed)>5&&h==="asphalt"){const X=this.world.roadHeading(this.position.z),$=Math.atan2(Math.sin(X-this.yaw),Math.cos(X-this.yaw));this.yaw+=$*t*.15}const v=new Q(Math.sin(this.yaw),Math.cos(this.yaw)),x=this.position.x,w=this.position.z;this.position.x+=v.x*this.speed*t,this.position.z+=v.y*this.speed*t,this.position.z<6&&(this.position.z=6,this.speed*=-.2),this.position.z>5572&&(this.position.z=5572,this.speed*=-.2),this.position.x=Sn(this.position.x,-350,350),this.world.resolveCollision(this.position,1.55)&&(this.position.x=ue(this.position.x,x,.62),this.position.z=ue(this.position.z,w,.62),this.speed*=-.08,this.collisionShake=1,this.audio&&this.audio.thud(.7));const A=Math.sin(this.yaw),E=Math.cos(this.yaw),C=E,S=-A,M=this.world.driveHeightAt(this.position.x+A*1.5,this.position.z+E*1.5),P=this.world.driveHeightAt(this.position.x-A*1.5,this.position.z-E*1.5),D=this.world.driveHeightAt(this.position.x-C*.95,this.position.z-S*.95),U=this.world.driveHeightAt(this.position.x+C*.95,this.position.z+S*.95),k=(M+P+D+U)*.25;this.position.y=rn(this.position.y,k,18,t);const z=-Math.atan2(M-P,3),H=Math.atan2(U-D,Ev);this.groundPitch=rn(this.groundPitch,z,6.5,t),this.groundRoll=rn(this.groundRoll,H,6.5,t);const j=Sn(Math.abs(this.speed)/22,0,1);this.bobPhase+=t*(4.5+Math.abs(this.speed)*.17);const W=this.offroad?1:u?.55:.15,st=Cv(n*17.3)*.018*j*W,at=Math.sin(this.bobPhase*1.4)*.006*j*W+Math.sin(this.bobPhase*3.03)*.003*j;this.suspension=rn(this.suspension,st+at,10,t);const yt=Sn(-this.acceleration*.0034,-.035,.045);this.bodyPitch=rn(this.bodyPitch,yt,7,t),this.bodyRoll=rn(this.bodyRoll,-this.steer*j*.07,5,t),this.root.position.copy(this.position),this.root.rotation.y=this.yaw,this.root.rotation.x=this.groundPitch,this.root.rotation.z=this.groundRoll,this.body.position.y=this.suspension,this.body.rotation.x=this.bodyPitch,this.body.rotation.z=this.bodyRoll,this.collisionShake=rn(this.collisionShake,0,5,t),this.wheelSpin+=this.speed/$i*t;for(const X of this.wheels)X.spin.rotation.x=this.wheelSpin,X.front&&(X.pivot.rotation.y=this.steer);this.steeringWheel&&(this.steeringWheel.rotation.z=rn(this.steeringWheel.rotation.z,-this.steer*1.8,8,t));const Rt=this.world?.night??this.night,Xt=Te(.18,.68,Rt),re=this.surface==="tunnel",Qt=this.engineOn?Math.max(Xt,re?1:0):0;this.headlightIntensity=rn(this.headlightIntensity,Qt,3,t);for(const X of this.headlights)X.intensity=this.headlightIntensity*320;if(this.headlightMat.emissiveIntensity=.12+this.headlightIntensity*3.8,this.headlightHalo.intensity=this.headlightIntensity*1.4,this.headlightPools)for(const X of this.headlightPools)X.material.opacity=this.headlightIntensity*.34;this.brakeMat.emissiveIntensity=this.braking?4.8:.18,this.reverseMat.emissiveIntensity=this.speed<-.4?2.2:.08,this.cabinLight.intensity=.06+Xt*.2,this.milo.update(t,n),this.milo.root.position.y=1.335+this.suspension*.7+Math.sin(n*3.3)*.003,this.milo.root.rotation.z=.03+this.groundRoll*.65,n-this.lastGauge>.09&&(this.lastGauge=n,this.drawGauges()),this.offroad&&Math.abs(this.speed)>4.5&&(!this._lastDust||n-this._lastDust>.055)&&(this._lastDust=n,this.spawnDust(2)),this.updateDust(t),this.audio&&this.audio.updateEngine(this.speed,this.throttle,this.offroad,this.engineOn)}updateDust(t){if(!this.dust)return;const e=this.dust.geometry.attributes.position;let n=!1;for(let i=0;i<this.dustParticles.length;i++){const s=this.dustParticles[i];s.life>0?(s.life-=t,s.pos.addScaledVector(s.vel,t),s.vel.y-=t*.4,s.vel.multiplyScalar(1-t*.8),e.setXYZ(i,s.pos.x,s.pos.y,s.pos.z),n=!0):e.setY(i,-50)}n&&(e.needsUpdate=!0)}drawGauges(){if(!this.gaugeCtx)return;const t=this.gaugeCtx,e=256,n=128;t.clearRect(0,0,e,n),t.fillStyle="rgba(10,12,10,.88)",t.fillRect(0,0,e,n);const i=(a,l,c,h,u,d,f)=>{t.strokeStyle="rgba(206,197,169,.18)",t.lineWidth=3,t.beginPath(),t.arc(a,l,c,Math.PI*.78,Math.PI*2.22),t.stroke(),t.strokeStyle=f,t.lineWidth=3,t.beginPath(),t.arc(a,l,c,Math.PI*.78,Math.PI*.78+Math.PI*1.44*Sn(h/d,0,1)),t.stroke(),t.strokeStyle="rgba(222,213,186,.18)",t.lineWidth=1;for(let _=0;_<=8;_++){const m=Math.PI*.78+_/8*Math.PI*1.44;t.beginPath(),t.moveTo(a+Math.cos(m)*(c-9),l+Math.sin(m)*(c-9)),t.lineTo(a+Math.cos(m)*(c-3),l+Math.sin(m)*(c-3)),t.stroke()}const g=Math.PI*.78+Math.PI*1.44*Sn(h/d,0,1);t.strokeStyle="#d9b47b",t.lineWidth=2,t.beginPath(),t.moveTo(a,l),t.lineTo(a+Math.cos(g)*(c-11),l+Math.sin(g)*(c-11)),t.stroke(),t.fillStyle="#d8cfb4",t.font="600 13px monospace",t.textAlign="center",t.fillText(u,a,l+c*.58)},s=Math.abs(this.speed)*3.6,o=.2+s/130*.9;i(79,61,45,s,"KM/H",140,"rgba(199,125,84,.9)"),i(179,61,35,o,"RPM",1.2,"rgba(151,165,126,.9)"),t.fillStyle="rgba(220,211,184,.52)",t.font="9px monospace",t.textAlign="left",t.fillText("AFTERMILES",8,117),t.textAlign="right",t.fillText(this.speed<-.2?"R":"D",247,117),t.fillStyle=this.engineOn?"rgba(130,184,120,.8)":"rgba(160,130,90,.6)",t.beginPath(),t.arc(17,14,3,0,Math.PI*2),t.fill(),this.gaugeTexture.needsUpdate=!0}drawRadio(){if(!this.radioCtx)return;const t=this.radioCtx,e=256,n=96;t.fillStyle="#0b1710",t.fillRect(0,0,e,n),t.strokeStyle="rgba(166,210,126,.85)",t.lineWidth=2,t.strokeRect(1,1,e-2,n-2),t.fillStyle="rgba(98,160,100,.13)";for(let o=4;o<n;o+=3)t.fillRect(2,o,e-4,1);t.fillStyle="#a9d37d",t.font="600 14px monospace",t.fillText("AFTERMILES FM",12,20),t.fillStyle="rgba(177,219,133,.72)",t.font="10px monospace",t.fillText("87.9  /  LIVE FROM THE ROAD",12,34),t.strokeStyle="rgba(177,219,133,.34)",t.beginPath(),t.moveTo(12,41),t.lineTo(e-12,41),t.stroke();const i=this.currentTrack?this.currentTrack.title:"MILES OF DUST",s=this.currentTrack?this.currentTrack.artist:"AFTERMILES";t.fillStyle="#e3f4bc",t.font="600 19px Georgia, serif",t.fillText(i.slice(0,25),12,62),t.fillStyle="rgba(186,218,149,.8)",t.font="11px monospace",t.fillText(s.toUpperCase().slice(0,30),12,78),t.fillStyle="rgba(218,190,119,.9)",t.fillRect(12,85,74,3),t.fillStyle="rgba(218,190,119,.28)",t.fillRect(86,85,72,3),t.fillStyle="rgba(218,241,176,.9)",t.font="10px monospace",t.textAlign="right",t.fillText(this.musicPlaying?"PLAY":"PAUSE",246,78),t.textAlign="left",this.radioTexture.needsUpdate=!0}updateRadio(t,e){this.currentTrack=t,this.musicPlaying=e,this.drawRadio()}updateCamera(t,e,n=null,i=!1){const s=this.cameraMode==="chase";let o,a,l;if(s)o=this.body.localToWorld(new R(.35,3.55,-8.3)),a=this.body.localToWorld(new R(0,1.1,6.5)),l=new R(0,1,0);else{const c=Math.abs(this.speed),h=this.cameraShake?Math.min(1,c/30)*.005+this.collisionShake*.028:0,u=this.steer*.07+Math.sin(this.bobPhase*1.3)*h,d=1.7+this.suspension*.9+Math.sin(this.bobPhase*.7)*.0025*(c/10),f=-.53;if(o=this.body.localToWorld(new R(.46+u,d,f)),a=this.body.localToWorld(new R(.46+u*3.2,d-.07,30)),l=this.body.localToWorld(new R(.46,2.72,f)).sub(o).normalize(),this.cameraShake){const g=.0014*Math.min(1,c/9)+.0012*Math.max(0,this.throttle)+this.collisionShake*.02;o.x+=(Math.random()-.5)*g,o.y+=(Math.random()-.5)*g,a.x+=(Math.random()-.5)*g*.5}}if(n&&(o=n.position,a=n.look,l=n.up||new R(0,1,0)),!this._initCamera)this.cameraPosition.copy(o),this.cameraTarget.copy(a),this.cameraUp.copy(l),this._initCamera=!0;else if(i&&!s)this.cameraPosition.copy(o),this.cameraTarget.copy(a),this.cameraUp.copy(l);else{const c=s?5.5:18;this.cameraPosition.lerp(o,1-Math.exp(-c*e)),this.cameraTarget.lerp(a,1-Math.exp(-(s?6:20)*e)),this.cameraUp.lerp(l,1-Math.exp(-8*e))}t.position.copy(this.cameraPosition),t.up.copy(this.cameraUp),t.lookAt(this.cameraTarget)}resetJourney(){this.position.set(this.world.roadX(120),this.world.roadY(120),120),this.yaw=this.world.roadHeading(120),this.speed=0,this.steer=0,this.steerTarget=0,this.cameraPosition.copy(this.position),this.cameraTarget.copy(this.position),this._initCamera=!1,this.root.position.copy(this.position),this.root.rotation.set(0,this.yaw,0)}getSpeedKmh(){return Math.round(Math.abs(this.speed)*3.6)}getGear(){return this.speed<-.2?"R":Math.abs(this.speed)<.2?"N":"D"}getRpm(){return 800+Math.abs(this.speed)*3.6/130*3e3+this.throttle*240}}function Cv(r){return Math.sin(r)*.55+Math.sin(r*2.17+1.3)*.3+Math.sin(r*4.53+.7)*.15}const Ah={minor:[0,2,3,5,7,8,10],major:[0,2,4,5,7,9,11],dorian:[0,2,3,5,7,9,10],lydian:[0,2,4,6,7,9,11],mixolydian:[0,2,4,5,7,9,10]},Rh={min7:[0,3,7,10],min:[0,3,7,12],maj7:[0,4,7,11],maj:[0,4,7,12],sus:[0,5,7,12],dom7:[0,4,7,10]},Pv=[{title:"Miles of Dust",artist:"Aftermiles",bpm:72,root:50,scale:"minor",chords:[[0,"min7"],[8,"maj7"],[3,"maj7"],[10,"dom7"]],duration:216,style:"dreamy",colors:["#3e4b4b","#c18b63","#e9cba1"],seed:11},{title:"Golden Hour",artist:"June & the Pines",bpm:84,root:57,scale:"major",chords:[[0,"maj7"],[7,"maj"],[9,"min7"],[5,"maj7"]],duration:192,style:"indie",colors:["#675465","#d6976b","#f2d1a0"],seed:24},{title:"Still Water",artist:"Northline",bpm:60,root:48,scale:"lydian",chords:[[0,"maj7"],[5,"maj7"],[9,"min7"],[7,"sus"]],duration:248,style:"ambient",colors:["#30454e","#789091","#d5c9ad"],seed:42},{title:"Old Village Lights",artist:"Aftermiles",bpm:76,root:54,scale:"minor",chords:[[0,"min7"],[5,"maj7"],[8,"maj7"],[7,"dom7"]],duration:204,style:"lofi",colors:["#3a3930","#8d7357","#d9bd88"],seed:57},{title:"Eden",artist:"The Quiet Orchard",bpm:88,root:55,scale:"major",chords:[[0,"maj7"],[7,"maj"],[9,"min7"],[5,"maj7"]],duration:228,style:"hopeful",colors:["#3f5a43","#8fa76b","#f2d891"],seed:72},{title:"Telephone Wires",artist:"Low Halo",bpm:68,root:52,scale:"dorian",chords:[[0,"min7"],[5,"maj"],[10,"maj"],[3,"maj7"]],duration:198,style:"dreamy",colors:["#384147","#6b7770","#c7ad82"],seed:88},{title:"Northbound Static",artist:"Milo's Radio",bpm:80,root:59,scale:"minor",chords:[[0,"min7"],[8,"maj7"],[5,"min7"],[7,"dom7"]],duration:176,style:"lofi",colors:["#273d3b","#5e7d70","#d4b477"],seed:103},{title:"Pines in the Rearview",artist:"Aftermiles",bpm:74,root:57,scale:"minor",chords:[[0,"min7"],[3,"maj7"],[8,"maj7"],[10,"sus"]],duration:222,style:"indie",colors:["#3f4d43","#826f5c","#d7bd8a"],seed:121},{title:"River Mile",artist:"The Quiet Orchard",bpm:64,root:50,scale:"lydian",chords:[[0,"maj7"],[9,"min7"],[5,"maj7"],[7,"sus"]],duration:242,style:"ambient",colors:["#344e51","#6f8d86","#d9cdb1"],seed:139},{title:"Greenhouse Light",artist:"Hollow Pines",bpm:78,root:55,scale:"major",chords:[[0,"maj7"],[5,"maj7"],[9,"min7"],[7,"sus"]],duration:210,style:"hopeful",colors:["#3d5748","#8aa36f","#ecd18b"],seed:157},{title:"Low Battery Lullaby",artist:"Milo's Radio",bpm:56,root:48,scale:"major",chords:[[0,"maj7"],[5,"maj7"],[7,"sus"],[9,"min7"]],duration:184,style:"ambient",colors:["#31443d","#758d78","#d8c59e"],seed:171},{title:"Cold Engine",artist:"Aftermiles",bpm:86,root:50,scale:"minor",chords:[[0,"min"],[10,"maj"],[8,"maj7"],[7,"dom7"]],duration:194,style:"indie",colors:["#2e3f44","#66777a","#caa77e"],seed:188},{title:"The Long Way Home",artist:"June & the Pines",bpm:82,root:52,scale:"major",chords:[[0,"maj7"],[9,"min7"],[5,"maj7"],[7,"dom7"]],duration:234,style:"dreamy",colors:["#4a4b5d","#ad7d73","#efd1a5"],seed:203},{title:"Last Light at Eden",artist:"The Quiet Orchard",bpm:70,root:57,scale:"mixolydian",chords:[[0,"maj7"],[7,"maj"],[5,"maj7"],[10,"maj"]],duration:260,style:"hopeful",colors:["#43544e","#9a8c69","#f4d89a"],seed:219},{title:"Ashes, Then Rain",artist:"Aftermiles",bpm:66,root:45,scale:"minor",chords:[[0,"min7"],[5,"min7"],[8,"maj7"],[10,"dom7"]],duration:226,style:"ambient",colors:["#30373b","#596b6c","#b9a98d"],seed:235}];function Ji(r){return 440*Math.pow(2,(r-69)/12)}function Lv(r){let t=r>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ou(r){return hr(320,320,(e,n,i)=>{const[s,o,a]=r.colors,l=e.createLinearGradient(0,0,0,i);l.addColorStop(0,s),l.addColorStop(.62,o),l.addColorStop(1,a),e.fillStyle=l,e.fillRect(0,0,n,i);const c=e.createRadialGradient(n*.68,i*.45,2,n*.68,i*.45,n*.28);c.addColorStop(0,"rgba(255,236,184,.92)"),c.addColorStop(.25,"rgba(255,220,158,.42)"),c.addColorStop(1,"rgba(255,210,150,0)"),e.fillStyle=c,e.fillRect(0,0,n,i);const h=[{y:.63,color:"rgba(25,36,33,.33)",amp:32,step:.12},{y:.74,color:"rgba(22,30,28,.56)",amp:45,step:.09},{y:.88,color:"rgba(14,22,20,.82)",amp:28,step:.06}];for(const u of h){e.fillStyle=u.color,e.beginPath(),e.moveTo(0,i);for(let d=0;d<=n;d+=8){const f=i*u.y+Math.sin(d*.027+r.seed)*u.amp*.4+Math.sin(d*.011+r.seed*2)*u.amp;e.lineTo(d,f)}e.lineTo(n,i),e.closePath(),e.fill()}e.strokeStyle="rgba(225,204,164,.48)",e.lineWidth=2,e.beginPath(),e.moveTo(n*.49,i),e.bezierCurveTo(n*.52,i*.8,n*.4,i*.67,n*.48,i*.56),e.stroke();for(let u=0;u<1700;u++)e.fillStyle=Math.random()>.5?"rgba(255,245,220,.035)":"rgba(0,0,0,.04)",e.fillRect(Math.random()*n,Math.random()*i,1,1);e.fillStyle="rgba(255,240,210,.55)";for(let u=0;u<24;u++){const d=Math.random()*n,f=Math.random()*i*.45;e.fillRect(d,f,1,1)}e.fillStyle="rgba(235,225,204,.75)",e.font="10px monospace",e.textAlign="right",e.fillText("AFTERMILES RADIO",n-16,i-14),e.textAlign="left",e.fillText(String(r.seed).padStart(3,"0"),16,i-14)}).toDataURL("image/jpeg",.86)}const Cn=Pv.map((r,t)=>({id:`builtin-${t}`,type:"builtin",...r,cover:Ou(r)}));class Iv{constructor(){this.ctx=null,this.master=null,this.musicGain=null,this.engineGain=null,this.ambienceGain=null,this.sfxGain=null,this.reverb=null,this.noiseBuffer=null,this.engineNodes=null,this.tyreNodes=null,this.windNodes=null,this.rainNodes=null,this.volumes={master:.82,music:.72,engine:.7,ambient:.7},this.started=!1,this.lastBird=3,this.music=null,this.rain=0,this.night=0}ensure(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.volumes.master,this.master.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.volumes.music,this.musicGain.connect(this.master),this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=this.volumes.engine,this.engineGain.connect(this.master),this.ambienceGain=this.ctx.createGain(),this.ambienceGain.gain.value=this.volumes.ambient,this.ambienceGain.connect(this.master),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=.7,this.sfxGain.connect(this.master),this.reverb=this.ctx.createConvolver(),this.reverb.buffer=this.makeImpulse(2.6,2.4);const e=this.ctx.createGain();e.gain.value=.34,this.reverb.connect(e).connect(this.master),this.reverbReturn=e,this.noiseBuffer=this.makeNoiseBuffer(4),this.startAmbience(),this.music=new Dv(this),this.music.onChange=()=>{},this.started=!0}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}makeNoiseBuffer(t=3){const e=this.ctx.sampleRate,n=this.ctx.createBuffer(1,Math.floor(e*t),e),i=n.getChannelData(0);let s=0;for(let o=0;o<i.length;o++){const a=Math.random()*2-1;s=s*.94+a*.06,i[o]=s*2.4+a*.12}return n}makeImpulse(t=2.5,e=2.2){const n=this.ctx.sampleRate,i=Math.floor(n*t),s=this.ctx.createBuffer(2,i,n);for(let o=0;o<2;o++){const a=s.getChannelData(o);for(let l=0;l<i;l++)a[l]=(Math.random()*2-1)*Math.pow(1-l/i,e)}return s}setMasterVolume(t){this.volumes.master=t,this.master&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.08)}setMusicVolume(t){this.volumes.music=t,this.musicGain&&this.musicGain.gain.setTargetAtTime(t,this.ctx.currentTime,.08)}setEngineVolume(t){this.volumes.engine=t,this.engineGain&&this.engineGain.gain.setTargetAtTime(t,this.ctx.currentTime,.08)}setAmbientVolume(t){this.volumes.ambient=t,this.ambienceGain&&this.ambienceGain.gain.setTargetAtTime(t,this.ctx.currentTime,.08)}startAmbience(){if(!this.ctx||this.windNodes)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=420;const i=this.ctx.createGain();i.gain.value=.045,e.connect(n).connect(i).connect(this.ambienceGain),e.start(t),this.windNodes={wind:e,windFilter:n,windGain:i};const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer,s.loop=!0;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=2400,o.Q.value=.24;const a=this.ctx.createGain();a.gain.value=0,s.connect(o).connect(a).connect(this.ambienceGain),s.start(t),this.rainNodes={rain:s,rainFilter:o,rainGain:a}}startEngine(){if(!this.ctx||this.engineNodes)return;const t=this.ctx.currentTime,e=this.ctx.createGain();e.gain.value=0;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=380,n.Q.value=1.2;const i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.value=38;const s=this.ctx.createOscillator();s.type="square",s.frequency.value=19;const o=this.ctx.createOscillator();o.type="triangle",o.frequency.value=77;const a=this.ctx.createGain();a.gain.value=.45;const l=this.ctx.createBufferSource();l.buffer=this.noiseBuffer,l.loop=!0;const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.value=120;const h=this.ctx.createGain();h.gain.value=.18,i.connect(n),s.connect(n),o.connect(a).connect(n),l.connect(c).connect(h).connect(n),n.connect(e).connect(this.engineGain),i.start(t),s.start(t),o.start(t),l.start(t),this.engineNodes={gain:e,filter:n,osc1:i,osc2:s,osc3:o,rumble:l,oscGain:a,rumbleGain:h};const u=this.ctx.createBufferSource();u.buffer=this.noiseBuffer,u.loop=!0;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.value=900,d.Q.value=.4;const f=this.ctx.createGain();f.gain.value=0,u.connect(d).connect(f).connect(this.ambienceGain),u.start(t),this.tyreNodes={tyre:u,tyreFilter:d,tyreGain:f}}updateEngine(t,e,n=!1,i=!0){if(!this.ctx||!this.engineNodes)return;const s=this.ctx.currentTime,o=Math.abs(t),a=.48+Math.min(2.25,o/13)+e*.18,l=this.engineNodes;l.osc1.frequency.setTargetAtTime(31+a*23,s,.07),l.osc2.frequency.setTargetAtTime(16+a*11,s,.07),l.osc3.frequency.setTargetAtTime(67+a*46,s,.07),l.filter.frequency.setTargetAtTime(260+a*280+e*160,s,.12),l.gain.gain.setTargetAtTime(i?.035+Math.min(.08,o*.0028)+e*.018:0,s,.2),this.tyreNodes&&(this.tyreNodes.tyreGain.gain.setTargetAtTime(i?Sn(o*.0032,0,.07)*(n?1.7:1):0,s,.12),this.tyreNodes.tyreFilter.frequency.setTargetAtTime(n?600:1100+o*12,s,.2))}update(t,e={}){if(!this.ctx)return;const n=this.ctx.currentTime,i=e.weather||"clear";if(this.night=e.night||0,this.rain+=((i==="rain"?1:0)-this.rain)*Math.min(1,t*.25),this.windNodes){const s=.035+this.night*.012+(i==="rain"?.045:0);this.windNodes.windGain.gain.setTargetAtTime(s,n,.4),this.windNodes.windFilter.frequency.setTargetAtTime(330+this.rain*300,n,.5)}this.rainNodes&&(this.rainNodes.rainGain.gain.setTargetAtTime(this.rain*.055,n,.5),this.rainNodes.rainFilter.frequency.setTargetAtTime(1800+this.rain*1300,n,.5)),this.lastBird-=t,this.lastBird<=0&&(this.lastBird=8+Math.random()*18,this.night<.35&&this.rain<.4&&this.birdChirp()),this.music&&this.music.update(t)}birdChirp(){if(!this.ctx)return;const t=this.ctx.currentTime+Math.random()*.1,e=2+Math.floor(Math.random()*2);for(let n=0;n<e;n++){const i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="sine";const o=1900+Math.random()*900,a=t+n*.13;i.frequency.setValueAtTime(o,a),i.frequency.exponentialRampToValueAtTime(o*(1.18+Math.random()*.2),a+.07),i.frequency.exponentialRampToValueAtTime(o*.82,a+.15),s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(.013,a+.015),s.gain.exponentialRampToValueAtTime(3e-4,a+.18),i.connect(s).connect(this.ambienceGain),i.start(a),i.stop(a+.2)}}click(t=1){if(!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=1600,i.Q.value=1.6;const s=this.ctx.createGain();s.gain.setValueAtTime(.035*t,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.06),n.connect(i).connect(s).connect(this.sfxGain),n.start(e,0,.08)}thud(t=1){if(!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(90,e),n.frequency.exponentialRampToValueAtTime(42,e+.2),i.gain.setValueAtTime(.08*t,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.24),n.connect(i).connect(this.sfxGain),n.start(e),n.stop(e+.25)}beep(t=660,e=.11,n=.035,i="square"){if(!this.ctx)return;const s=this.ctx.currentTime,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=i,o.frequency.value=t,a.gain.setValueAtTime(n,s),a.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(a).connect(this.sfxGain),o.start(s),o.stop(s+e+.02)}chime(){if(!this.ctx)return;const t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((n,i)=>{const s=this.ctx.createOscillator(),o=this.ctx.createGain(),a=t+i*.14;s.type="sine",s.frequency.value=n,o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(.032,a+.02),o.gain.exponentialRampToValueAtTime(2e-4,a+1.5),s.connect(o),o.connect(this.sfxGain),o.connect(this.reverb),s.start(a),s.stop(a+1.6)})}radioTune(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.Q.value=.7,n.frequency.setValueAtTime(700,t),n.frequency.exponentialRampToValueAtTime(3200,t+.18),n.frequency.exponentialRampToValueAtTime(1200,t+.37);const i=this.ctx.createGain();i.gain.setValueAtTime(.015,t),i.gain.exponentialRampToValueAtTime(1e-4,t+.4),e.connect(n).connect(i).connect(this.sfxGain),e.start(t,Math.random(),.42)}}class Dv{constructor(t){this.audio=t,this.ctx=t.ctx,this.tracks=Cn.map(e=>({...e})),this.currentIndex=0,this.playing=!1,this.shuffle=!1,this.elapsed=0,this.voiceGain=null,this.reverbSend=null,this.step=0,this.nextNoteTime=0,this.playingStartedAt=0,this.fileAudio=new Audio,this.fileAudio.preload="metadata",this.fileAudio.crossOrigin="anonymous",this.fileSource=null,this.filePlaying=!1,this.fileElapsed=0,this.fileDuration=0,this.onChange=()=>{},this.lastUiTick=0,this.vinyl=this.createVinylNoise(),this.fileAudio.addEventListener("ended",()=>this.next()),this.fileAudio.addEventListener("timeupdate",()=>{this.fileElapsed=this.fileAudio.currentTime,this.fileDuration=this.fileAudio.duration||0}),this.fileAudio.addEventListener("play",()=>{this.filePlaying=!0,this.onChange()}),this.fileAudio.addEventListener("pause",()=>{this.filePlaying=!1,this.onChange()})}get current(){return this.tracks[this.currentIndex]}createVinylNoise(){const t=this.ctx;if(!t)return null;const e=t.createBuffer(1,t.sampleRate*4,t.sampleRate),n=e.getChannelData(0);let i=0;for(let l=0;l<n.length;l++){const c=(Math.random()*2-1)*.012;Math.random()<9e-5&&(i=(Math.random()*2-1)*.15),i*=.94,n[l]=c+i}const s=t.createBufferSource();s.buffer=e,s.loop=!0;const o=t.createBiquadFilter();o.type="highpass",o.frequency.value=900;const a=t.createGain();return a.gain.value=0,s.connect(o).connect(a).connect(this.audio.musicGain),s.start(),{src:s,gain:a}}makeVoice(){if(this.voiceGain){const n=this.voiceGain;n.gain.setTargetAtTime(0,this.ctx.currentTime,.08),setTimeout(()=>{try{n.disconnect()}catch{}},1e3)}const t=this.ctx.createGain();t.gain.value=.55,t.connect(this.audio.musicGain);const e=this.ctx.createGain();e.gain.value=.25,t.connect(e).connect(this.audio.reverb),this.voiceGain=t,this.reverbSend=e}play(t=this.currentIndex,{fromUser:e=!0}={}){this.audio.ensure(),this.ctx&&this.tracks.length&&((t<0||t>=this.tracks.length)&&(t=0),this.currentIndex!==t||!this.playing?(this.currentIndex=t,this.startTrack()):this.resume(),e&&this.audio.radioTune(),this.onChange())}startTrack(){const t=this.current;if(t){if(t.type==="file"){this.playFile(t);return}if(this.stopFile(),this.playing=!0,this.elapsed=0,this.step=0,this.fileElapsed=0,this.fileDuration=0,this.playingStartedAt=this.ctx.currentTime,this.nextNoteTime=this.ctx.currentTime+.08,this.makeVoice(),this.voiceGain.gain.setValueAtTime(1e-4,this.ctx.currentTime),this.voiceGain.gain.exponentialRampToValueAtTime(.55,this.ctx.currentTime+.7),this.vinyl){const e=t.style==="lofi"||t.style==="dreamy"?.55:.28;this.vinyl.gain.gain.setTargetAtTime(e,this.ctx.currentTime,.5)}this.onChange()}}setPlaying(t){t?this.play(this.currentIndex):this.pause()}pause(){if(this.ctx){if(this.current?.type==="file"){this.fileAudio.pause(),this.filePlaying=!1,this.playing=!1,this.onChange();return}this.playing&&(this.elapsed=this.ctx.currentTime-this.playingStartedAt,this.playing=!1,this.voiceGain&&this.voiceGain.gain.setTargetAtTime(0,this.ctx.currentTime,.12),this.vinyl&&this.vinyl.gain.gain.setTargetAtTime(0,this.ctx.currentTime,.2),this.onChange())}}resume(){if(this.ctx){if(this.current?.type==="file"){this.fileAudio.play().catch(()=>{});return}this.playing||(this.playing=!0,this.makeVoice(),this.playingStartedAt=this.ctx.currentTime-this.elapsed,this.nextNoteTime=this.ctx.currentTime+.05,this.vinyl&&this.vinyl.gain.gain.setTargetAtTime(.35,this.ctx.currentTime,.4),this.onChange())}}toggle(){this.playing||this.filePlaying?this.pause():this.resume()}next(){this.tracks.length&&(this.currentIndex=this.pickNext(1),this.startTrack(),this.audio.radioTune())}prev(){this.tracks.length&&(this.currentIndex=this.pickNext(-1),this.startTrack(),this.audio.radioTune())}pickNext(t){if(this.shuffle){let e=this.currentIndex;if(this.tracks.length>1)for(;e===this.currentIndex;)e=Math.floor(Math.random()*this.tracks.length);return e}return(this.currentIndex+t+this.tracks.length)%this.tracks.length}select(t){if(t===this.currentIndex){this.current?.type==="file"?this.fileAudio.paused?this.fileAudio.play().catch(()=>{}):this.fileAudio.pause():this.toggle();return}this.currentIndex=t,this.startTrack(),this.audio.radioTune()}playFile(t){t?.url&&(this.audio.ensure(),this.stopSynth(),this.currentIndex=this.tracks.indexOf(t),this.fileSource||(this.fileSource=this.ctx.createMediaElementSource(this.fileAudio),this.fileSource.connect(this.audio.musicGain)),this.fileAudio.src=t.url,this.fileAudio.load(),this.fileAudio.volume=1,this.fileAudio.play().catch(e=>console.warn("Could not play file",e)),this.playing=!1,this.filePlaying=!0,this.fileElapsed=0,this.fileDuration=t.duration||0,this.onChange())}stopFile(){this.fileAudio&&(this.fileAudio.pause(),this.fileAudio.removeAttribute("src"),this.filePlaying=!1)}stopSynth(){this.voiceGain&&this.voiceGain.gain.setTargetAtTime(0,this.ctx.currentTime,.08),this.playing=!1,this.vinyl&&this.vinyl.gain.gain.setTargetAtTime(0,this.ctx.currentTime,.2)}addFiles(t){const e=[];for(const n of t){if(!n.type.startsWith("audio/"))continue;const i=URL.createObjectURL(n),s=n.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," "),o={id:`file-${Date.now()}-${e.length}`,type:"file",title:s,artist:"Your tape deck",duration:0,url:i,cover:Ou({colors:["#334447","#807668","#ceb890"],seed:501+e.length}),style:"file"};this.tracks.push(o),e.push(o)}return this.onChange(),e}update(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.current;if(!e)return;if(e.type==="file"){this.fileElapsed=this.fileAudio.currentTime||0,this.fileDuration=this.fileAudio.duration||e.duration||0,this.fileAudio.ended&&this.next();return}if(!this.playing)return;if(this.elapsed=t-this.playingStartedAt,this.elapsed>=e.duration){this.next();return}const n=60/e.bpm/4;for(;this.nextNoteTime<t+.25;)this.scheduleStep(e,this.step,this.nextNoteTime,n),this.step+=1,this.nextNoteTime+=n}scheduleStep(t,e,n,i){const s=Math.floor(e/16)%t.chords.length,o=e%16,[a,l]=t.chords[s],c=Ah[t.scale]||Ah.minor,h=Lv(t.seed+Math.floor(e/32)*17),u=(Rh[l]||Rh.min7).map(v=>t.root+a+v),d=t.style,f=d==="ambient",g=d==="lofi",_=d==="indie",m=f?0:g?.62:d==="hopeful"?.72:.52;if(o===0){const v=f?.058:d==="hopeful"?.044:.036;for(const x of u)this.pad(Ji(x),n,i*16*1.05,v,d);this.pad(Ji(u[0]-12),n,i*16*1.08,v*.7,d)}(o===0||o===8||g&&o===6)&&this.bass(Ji(u[0]-24),n,i*(f?10:6.5),f?.04:.055);const p={dreamy:[0,7,12,7,16,12,7,16],indie:[0,12,7,16,12,4,7,12],lofi:[0,7,12,7,19,12,7,4],ambient:[0,12,7,16],hopeful:[0,7,12,16,12,7,19,12]},y=p[d]||p.dreamy;if(!f&&o%2===0){const v=o/2%y.length,x=t.root+a+y[v];this.pluck(Ji(x),n,i*2.2,d==="hopeful"?.025:.018,d)}if(f&&o%4===0){const v=t.root+a+12+c[(o/4+s)%c.length];this.bell(Ji(v),n,2.4,.014)}if(e>=64&&o%4===0){const v=Math.floor((e+t.seed*3)/4)%16,x=[0,2,4,2,7,4,2,0,4,7,9,7,4,2,0,2],w=v>11?24:12,A=t.root+x[v]+w;h()>.32&&this.bell(Ji(A),n,i*3.5,d==="ambient"?.009:.011)}m>0&&((o===0||o===8||g&&o===11)&&this.kick(n,m),(o===4||o===12)&&this.snare(n,g?m*.7:m*.52),(g||_)&&o%2===1&&this.hat(n,m*.16))}pad(t,e,n,i,s){const o=this.ctx,a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=s==="ambient"?750:1050,a.Q.value=.4;const l=o.createGain();l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(i,e+(s==="ambient"?2.2:.85)),l.gain.setValueAtTime(i,e+n*.55),l.gain.exponentialRampToValueAtTime(1e-4,e+n),a.connect(l).connect(this.voiceGain);for(const c of[-7,7]){const h=o.createOscillator();h.type=s==="lofi"?"triangle":"sine",h.frequency.value=t,h.detune.value=c;const u=o.createGain();u.gain.value=.5,h.connect(u).connect(a),h.start(e),h.stop(e+n+.1)}}bass(t,e,n,i){const s=this.ctx,o=s.createOscillator(),a=s.createOscillator(),l=s.createBiquadFilter(),c=s.createGain();o.type="triangle",a.type="sine",o.frequency.value=t*2,a.frequency.value=t,l.type="lowpass",l.frequency.value=260,c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(i,e+.02),c.gain.exponentialRampToValueAtTime(1e-4,e+n);const h=s.createGain();h.gain.value=.72,o.connect(l),a.connect(h).connect(l),l.connect(c).connect(this.voiceGain),o.start(e),a.start(e),o.stop(e+n+.05),a.stop(e+n+.05)}pluck(t,e,n,i,s){const o=this.ctx,a=o.createOscillator(),l=o.createOscillator(),c=o.createBiquadFilter(),h=o.createGain();a.type=s==="indie"?"triangle":"sine",l.type="sine",a.frequency.value=t,l.frequency.value=t*2.002,c.type="lowpass",c.frequency.setValueAtTime(s==="lofi"?1900:3200,e),c.frequency.exponentialRampToValueAtTime(700,e+n);const u=o.createGain();u.gain.value=.2,h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(i,e+.008),h.gain.exponentialRampToValueAtTime(1e-4,e+n),a.connect(c),l.connect(u).connect(c),c.connect(h).connect(this.voiceGain),a.start(e),l.start(e),a.stop(e+n+.03),l.stop(e+n+.03)}bell(t,e,n,i){const s=this.ctx,o=s.createOscillator(),a=s.createOscillator(),l=s.createGain();o.type="sine",a.type="sine",o.frequency.value=t,a.frequency.value=t*1.006,l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(i,e+.03),l.gain.exponentialRampToValueAtTime(1e-4,e+n);const c=s.createGain();c.gain.value=.45,o.connect(l),a.connect(c).connect(l),l.connect(this.voiceGain),l.connect(this.reverbSend),o.start(e),a.start(e),o.stop(e+n+.1),a.stop(e+n+.1)}kick(t,e){const n=this.ctx,i=n.createOscillator(),s=n.createGain();i.type="sine",i.frequency.setValueAtTime(105,t),i.frequency.exponentialRampToValueAtTime(42,t+.16),s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(.07*e,t+.006),s.gain.exponentialRampToValueAtTime(1e-4,t+.3),i.connect(s).connect(this.voiceGain),i.start(t),i.stop(t+.34)}snare(t,e){const n=this.ctx,i=n.createBufferSource();i.buffer=this.audio.noiseBuffer;const s=n.createBiquadFilter();s.type="bandpass",s.frequency.value=1700,s.Q.value=.7;const o=n.createGain();o.gain.setValueAtTime(.04*e,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.2),i.connect(s).connect(o).connect(this.voiceGain),i.start(t,Math.random()*2,.22)}hat(t,e){const n=this.ctx,i=n.createBufferSource();i.buffer=this.audio.noiseBuffer;const s=n.createBiquadFilter();s.type="highpass",s.frequency.value=7e3;const o=n.createGain();o.gain.setValueAtTime(.035*e,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.045),i.connect(s).connect(o).connect(this.voiceGain),i.start(t,Math.random()*2,.05)}getProgress(){const t=this.current;if(!t)return{elapsed:0,duration:1,progress:0};const e=t.type==="file"?this.fileElapsed:this.elapsed,n=t.type==="file"?this.fileDuration||t.duration||1:t.duration;return{elapsed:e,duration:n,progress:Sn(e/Math.max(1,n),0,1)}}formatTime(t){if(!Number.isFinite(t))return"0:00";const e=Math.floor(t/60),n=Math.floor(t%60);return`${e}:${String(n).padStart(2,"0")}`}}const Nv={clear:"CLEAR",mist:"MIST",rain:"RAIN",auto:"CHANGING"};class Uv{constructor(t={}){this.handlers=t,this.el={},this.routeDots=[],this.toastTimer=null,this.locationTimer=null,this.playlistTracks=[],this.currentTrackIndex=0,this.musicPlaying=!1,this._bindElements(),this._buildRouteDots(),this._bindEvents(),this.openLoading(),this.el["loading-percent"]&&(this.el["loading-percent"].textContent="0%")}_bindElements(){const t=["hud","menu","pause","radio","settings","milo-panel","arrival","quit","loading","destination-card","route-number","destination-name","destination-distance","destination-note","route-dots","clock","weather","temperature","mile-count","compass-arrow","speed-number","speed-arc","gear","surface","mini-radio","mini-cover","mini-title","mini-artist","mini-frequency","prompt","prompt-key","prompt-text","toast","location-banner","location-kicker","location-title","arrival-flash","np-cover","np-title","np-artist","np-source","np-progress","np-elapsed","np-duration","np-current","play-icon","playlist-list","playlist-count","btn-play","btn-prev","btn-next","btn-shuffle","btn-play","music-volume","file-input","spotify-embed-wrap","spotify-embed","btn-spotify-embed","arrival-mile","arrival-name","arrival-description","arrival-stats","arrival-continue","arrival-pause","loading-bar","loading-message","loading-percent","fade","cover-shell","milo-battery","btn-milo-close","milo-reset","menu-time","set-master","set-music","set-engine","set-ambient","set-time","set-weather","set-quality","set-shake"];for(const e of t)this.el[e]=document.getElementById(e);this.el.coverShell=document.querySelector(".cover-shell"),this.el.radioMiniEq=this.el["mini-radio"]?.querySelector(".eq")}_buildRouteDots(){const t=this.el["route-dots"];if(t){t.innerHTML="",this.routeDots=[];for(let e=0;e<4;e++){const n=document.createElement("i");n.className="route-dot",t.appendChild(n),this.routeDots.push(n)}}}_bindEvents(){const t=(e,n,i)=>{const s=this.el[e]||document.getElementById(e);s&&s.addEventListener(n,i)};t("btn-start","click",()=>this.handlers.onStart?.()),t("btn-resume","click",()=>this.handlers.onResume?.()),t("btn-menu-music","click",()=>this.handlers.onOpenMusic?.("menu")),t("btn-menu-settings","click",()=>this.handlers.onOpenSettings?.("menu")),t("btn-quit","click",()=>this.handlers.onOpenQuit?.("menu")),t("btn-quit-return","click",()=>this.handlers.onQuitReturn?.()),t("btn-pause-music","click",()=>this.handlers.onOpenMusic?.("pause")),t("btn-pause-settings","click",()=>this.handlers.onOpenSettings?.("pause")),t("btn-pause-quit","click",()=>this.handlers.onOpenQuit?.("pause")),t("btn-close-settings","click",()=>this.handlers.onCloseSettings?.()),t("btn-milo-close","click",()=>this.handlers.onCloseMilo?.()),t("milo-reset","click",()=>this.handlers.onMiloReset?.()),t("arrival-continue","click",()=>this.handlers.onContinueArrival?.()),t("arrival-pause","click",()=>this.handlers.onArrivalPause?.()),t("mini-radio","click",()=>this.handlers.onOpenMusic?.("drive")),t("btn-play","click",()=>this.handlers.onPlayPause?.()),t("btn-prev","click",()=>this.handlers.onPrev?.()),t("btn-next","click",()=>this.handlers.onNext?.()),t("btn-shuffle","click",()=>this.handlers.onShuffle?.()),t("btn-spotify-embed","click",()=>this.toggleSpotifyEmbed()),t("set-master","input",e=>this.handlers.onMasterVolume?.(Number(e.target.value))),t("set-music","input",e=>this.handlers.onMusicVolume?.(Number(e.target.value))),t("set-engine","input",e=>this.handlers.onEngineVolume?.(Number(e.target.value))),t("set-ambient","input",e=>this.handlers.onAmbientVolume?.(Number(e.target.value))),t("music-volume","input",e=>this.handlers.onMusicVolume?.(Number(e.target.value))),t("set-time","change",e=>this.handlers.onTimeOfDay?.(e.target.value)),t("set-weather","change",e=>this.handlers.onWeather?.(e.target.value)),t("set-quality","change",e=>this.handlers.onQuality?.(e.target.value)),t("set-shake","change",e=>this.handlers.onCameraShake?.(e.target.checked)),t("file-input","change",e=>{const n=Array.from(e.target.files||[]);n.length&&this.handlers.onFiles?.(n),e.target.value=""}),document.querySelectorAll("[data-close-radio]").forEach(e=>{e.addEventListener("click",()=>this.handlers.onCloseRadio?.())}),document.querySelectorAll("[data-milo-button]").forEach(e=>{e.addEventListener("click",()=>{this.handlers.onMiloButton?.(Number(e.dataset.miloButton))})}),this.el["playlist-list"]&&this.el["playlist-list"].addEventListener("click",e=>{const n=e.target.closest("[data-track-index]");if(!n)return;const i=Number(n.dataset.trackIndex);Number.isFinite(i)&&this.handlers.onSelectTrack?.(i)})}openLoading(){this.el.loading.classList.add("open")}setLoading(t,e){const n=Math.max(0,Math.min(1,t));this.el["loading-bar"].style.width=`${Math.round(n*100)}%`,this.el["loading-percent"].textContent=`${Math.round(n*100)}%`,e&&(this.el["loading-message"].textContent=e)}hideLoading(){this.setLoading(1,"Ready"),setTimeout(()=>{this.el.loading.classList.remove("open"),this.el.loading.classList.add("hidden")},500)}showLoadingError(t){this.el["loading-message"].textContent=t,this.el["loading-percent"].textContent="!"}showMenu(){this._closeAll(),this.el.menu.classList.add("open"),this.hideHUD()}hideMenu(){this.el.menu.classList.remove("open")}showHUD(){this.el.hud.classList.remove("hidden"),this.el.hud.style.opacity="1",this.el.hud.style.pointerEvents="none"}hideHUD(){this.el.hud.classList.add("hidden")}showHUDInstant(){this.el.hud.classList.remove("hidden")}showPause(){this.el.pause.classList.remove("hidden"),this.el.pause.classList.add("open")}hidePause(){this.el.pause.classList.remove("open")}showRadio(){this.el.radio.classList.remove("hidden"),this.el.radio.classList.add("open"),this.el.pause.classList.remove("open")}hideRadio(){this.el.radio.classList.remove("open")}showSettings(){this.el.settings.classList.remove("hidden"),this.el.settings.classList.add("open"),this.el.pause.classList.remove("open")}hideSettings(){this.el.settings.classList.remove("open")}showMilo(){this.el["milo-panel"].classList.remove("hidden"),this.el["milo-panel"].classList.add("open")}hideMilo(){this.el["milo-panel"].classList.remove("open")}showArrival({kicker:t,name:e,description:n,stats:i}){this.el.arrival.classList.remove("hidden"),this.el["location-banner"].classList.remove("visible"),document.body.classList.add("arrival-open"),t&&(this.el["arrival-mile"].textContent=t),this.el["arrival-name"].textContent=e,this.el["arrival-description"].textContent=n,this.el["arrival-stats"].textContent=i,this.el.arrival.classList.add("open"),this.el["arrival-flash"].classList.remove("flash"),this.el["arrival-flash"].offsetWidth,this.el["arrival-flash"].classList.add("flash")}hideArrival(){this.el.arrival.classList.remove("open"),document.body.classList.remove("arrival-open")}setArrivalButton(t,e=!0){this.el["arrival-continue"]&&(this.el["arrival-continue"].innerHTML=`${pa(t)} <span>→</span>`),this.el["arrival-pause"]&&(this.el["arrival-pause"].style.display=e?"":"none")}showQuit(){this.el.quit.classList.remove("hidden"),this.el.quit.classList.add("open"),this.el.pause.classList.remove("open")}hideQuit(){this.el.quit.classList.remove("open")}_closeAll(){for(const t of["menu","pause","radio","settings","milo-panel","arrival","quit"])this.el[t]?.classList.remove("open")}setHUD({destination:t,routeNumber:e,distance:n,note:i,legIndex:s,completedLegs:o,clock:a,weather:l,temperature:c,miles:h,compass:u,speed:d,gear:f,surface:g,track:_,playing:m,prompt:p,paused:y}){if(t&&(this.el["destination-name"].textContent=t),e&&(this.el["route-number"].textContent=e),n&&(this.el["destination-distance"].textContent=n),i&&(this.el["destination-note"].textContent=i),this.routeDots.length&&this.routeDots.forEach((v,x)=>{v.classList.toggle("done",x<o),v.classList.toggle("active",x===s)}),a!=null&&(this.el.clock.textContent=gh(a)),l&&(this.el.weather.textContent=Nv[l]||l.toUpperCase()),c!=null&&(this.el.temperature.textContent=c),h!=null&&(this.el["mile-count"].textContent=String(Math.floor(h)).padStart(3,"0")),u!=null&&(this.el["compass-arrow"].style.transform=`rotate(${u}deg)`),d!=null){this.el["speed-number"].textContent=Math.round(d);const x=251*(1-Math.max(0,Math.min(140,d))/140);this.el["speed-arc"].style.strokeDashoffset=String(x)}f&&(this.el.gear.textContent=f),g&&(this.el.surface.textContent=g.toUpperCase()),_&&this.updateMini(_,m),p!==void 0&&(p?this.setPrompt(p.key||"E",p.text):this.setPrompt(null,null)),y!=null&&this.el["mini-radio"].classList.toggle("paused",!m)}setPrompt(t,e){if(!e){this.el.prompt.classList.add("hidden"),this.el.prompt.classList.remove("visible");return}this.el["prompt-key"].textContent=t,this.el["prompt-text"].textContent=e,this.el.prompt.classList.remove("hidden"),requestAnimationFrame(()=>this.el.prompt.classList.add("visible"))}toast(t,e=2800){this.el.toast&&(this.el.toast.textContent=t,this.el.toast.classList.remove("hidden"),this.el.toast.classList.add("visible"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.el.toast.classList.remove("visible")},e))}showLocation(t,e){this.el["location-kicker"].textContent=t,this.el["location-title"].textContent=e,this.el["location-banner"].classList.add("visible"),clearTimeout(this.locationTimer),this.locationTimer=setTimeout(()=>{this.el["location-banner"].classList.remove("visible")},4200)}flashArrival(){this.el["arrival-flash"].classList.remove("flash"),this.el["arrival-flash"].offsetWidth,this.el["arrival-flash"].classList.add("flash")}setRain(t){document.body.classList.toggle("is-raining",t)}setGrain(t){document.body.classList.toggle("grain-on",t)}updateMini(t,e){t&&(this.el["mini-cover"].src=t.cover||"",this.el["mini-title"].textContent=t.title,this.el["mini-artist"].textContent=t.artist,this.el["mini-radio"].classList.toggle("paused",!e),this.el.radioMiniEq&&(this.el.radioMiniEq.style.opacity=e?"1":"0.36"))}updateNowPlaying(t,e,n=0,i=0,s=0){t&&(this.el["np-cover"].src=t.cover||"",this.el["np-title"].textContent=t.title,this.el["np-artist"].textContent=t.artist,this.el["np-source"].textContent=t.type==="file"?"YOUR TAPE":"BUILT-IN",this.el["np-progress"].style.width=`${Math.round(n*100)}%`,this.el["np-elapsed"].textContent=this.formatTime(i),this.el["np-duration"].textContent=this.formatTime(s),this.el["play-icon"].textContent=e?"❚❚":"▶",this.el.coverShell?.classList.toggle("playing",e),this.el["btn-shuffle"]&&this.el["btn-shuffle"].classList.toggle("active",this.shuffleActive),this.updateMini(t,e))}formatTime(t){if(!Number.isFinite(t)||t<0)return"0:00";const e=Math.floor(t/60),n=Math.floor(t%60);return`${e}:${String(n).padStart(2,"0")}`}renderPlaylist(t,e,n,i=!1){if(this.playlistTracks=t,this.currentTrackIndex=e,this.musicPlaying=n,this.shuffleActive=i,!this.el["playlist-list"])return;this.el["playlist-count"].textContent=`${t.length} TRACKS`;const s=t.map((o,a)=>{const l=a===e,c=o.type==="file";return`
        <button class="playlist-item ${l?"active":""}" data-track-index="${a}">
          <span class="playlist-num">${l?n?"►":"❚❚":String(a+1).padStart(2,"0")}</span>
          <span class="playlist-copy">
            <span class="playlist-title">${pa(o.title)}</span>
            <span class="playlist-artist">${pa(o.artist)}${c?" · YOUR TAPE":""}</span>
          </span>
          <span class="playlist-duration">${o.duration?this.formatTime(o.duration):c?"—":""}</span>
        </button>
      `}).join("");this.el["playlist-list"].innerHTML=s,this.el["btn-shuffle"]&&this.el["btn-shuffle"].classList.toggle("active",i)}setPlayState(t){this.musicPlaying=t,this.el["play-icon"].textContent=t?"❚❚":"▶",this.el.coverShell?.classList.toggle("playing",t)}setShuffle(t){this.shuffleActive=t,this.el["btn-shuffle"]?.classList.toggle("active",t)}toggleSpotifyEmbed(){const t=this.el["spotify-embed-wrap"],e=this.el["spotify-embed"];e&&!e.src&&(e.src=e.dataset.src),t.classList.toggle("hidden")}setMiloBattery(t){this.el["milo-battery"]&&(this.el["milo-battery"].textContent=t)}setMenuClock(t){this.el["menu-time"]&&(this.el["menu-time"].textContent=`SOMEWHERE · ${gh(t)}`)}setMusicVolume(t){this.el["set-music"]&&(this.el["set-music"].value=String(t)),this.el["music-volume"]&&(this.el["music-volume"].value=String(t))}setMasterVolume(t){this.el["set-master"]&&(this.el["set-master"].value=String(t))}setShake(t){this.el["set-shake"]&&(this.el["set-shake"].checked=t)}}function pa(r){return String(r).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}class Fv{constructor(t,e){this.container=t,this.audio=e,this.root=new zt,this.yaw=0,this.pitch=0,this.targetYaw=0,this.targetPitch=0,this.dragging=!1,this.lastX=0,this.lastY=0,this.open=!1,this.frame=0,this.renderer=new Iu({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.8)),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=pe,this.renderer.toneMapping=go,this.renderer.toneMappingExposure=1.2,this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene=new ru,this.camera=new Ve(32,1,.01,30),this.camera.position.set(.9,.42,2.5),this.camera.lookAt(0,.05,0),this.scene.add(new wu(15786954,1383189,1.3));const n=new Ul(16769202,6.8,10,.8,.6,1.6);n.position.set(2.4,3,3.2),n.target.position.set(0,.1,0),this.scene.add(n,n.target);const i=new mo(10335917,2.4);i.position.set(-3,1.4,-2.2),this.scene.add(i);const s=new wi(13606760,2,5,2);s.position.set(-2.1,.6,1.8),this.scene.add(s),this.model=new Fu({scale:1.32,onBeep:c=>this.beep(c)}),this.model.root.position.y=.03,this.root.add(this.model.root),this.scene.add(this.root);const o=new Z(new Ce(.72,.76,.04,48),new Ut({color:1975325,roughness:.9,metalness:.08}));o.position.y=-.38,o.receiveShadow=!0,this.scene.add(o);const a=[];for(let c=0;c<60;c++)a.push((Math.random()-.5)*3.2,(Math.random()-.5)*2.1,(Math.random()-.5)*1.8-.4);const l=new ne;l.setAttribute("position",new Ft(a,3)),this.dust=new Ti(l,new hi({color:14728584,size:.015,transparent:!0,opacity:.65,depthWrite:!1,blending:Nn,toneMapped:!1})),this.scene.add(this.dust),this._bind(),this.resize(),this._loop=this._loop.bind(this)}_bind(){const t=this.renderer.domElement;t.addEventListener("pointerdown",e=>{this.dragging=!0,this.lastX=e.clientX,this.lastY=e.clientY,t.style.cursor="grabbing",t.setPointerCapture?.(e.pointerId)}),t.addEventListener("pointermove",e=>{if(!this.dragging)return;const n=e.clientX-this.lastX,i=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY,this.targetYaw+=n*.008,this.targetPitch=so.clamp(this.targetPitch+i*.006,-.9,.9)}),t.addEventListener("pointerup",e=>{this.dragging=!1,t.style.cursor="grab",t.releasePointerCapture?.(e.pointerId)}),t.addEventListener("pointerleave",()=>{this.dragging=!1,t.style.cursor="grab"}),window.addEventListener("resize",()=>{this.open&&this.resize()})}beep(t){this.audio?.ctx&&(t===0?(this.audio.beep(580,.12,.035,"square"),setTimeout(()=>this.audio.beep(780,.16,.028,"square"),120)):t===1?(this.audio.beep(960,.1,.032,"triangle"),setTimeout(()=>this.audio.beep(1130,.2,.026,"triangle"),110)):this.audio.beep(320,.24,.032,"sine"))}press(t){this.model.press(t),this.targetPitch=.05,this.targetYaw+=(t-1)*.18}reset(){this.targetYaw=0,this.targetPitch=0,this.model.resetRotation()}resize(){const t=this.container.clientWidth||1,e=this.container.clientHeight||1;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}start(){this.open||(this.open=!0,this.resize(),this.last=performance.now(),this.model.press(1),this._loop())}stop(){this.open=!1,this.frame&&cancelAnimationFrame(this.frame),this.frame=0}_loop(t=performance.now()){if(!this.open)return;this.frame=requestAnimationFrame(this._loop);const e=Math.min(.05,(t-(this.last||t))/1e3);this.last=t;const n=t*.001;this.yaw=so.damp(this.yaw,this.targetYaw,7,e),this.pitch=so.damp(this.pitch,this.targetPitch,7,e),this.model.root.rotation.y=this.yaw,this.model.root.rotation.x=this.pitch,this.root.position.y=Math.sin(n*.7)*.015,this.model.update(e,n);const i=this.dust.geometry.attributes.position;for(let s=0;s<i.count;s++){let o=i.getY(s)+e*.018;o>1.1&&(o=-1.1),i.setY(s,o)}i.needsUpdate=!0,this.dust.rotation.y=n*.02,this.renderer.render(this.scene,this.camera)}}const ma=[{kicker:"MILE 00 · A QUIET PLACE",title:"Forgotten Countryside"},{kicker:"MILE 01 · A PLACE THAT STAYED",title:"Old Village"},{kicker:"MILE 02 · STONE AND SKY",title:"Mountain Pass"},{kicker:"MILE 03 · STILL WATER",title:"Lakeside"},{kicker:"MILE 04 · HOME, FINALLY",title:"Eden"}],Ov={village:"A place that stayed",pass:"Above the clouds",lakeside:"Still water, no hurry",eden:"Home, finally"},kv={golden:16.75,dusk:18.35,night:21.6,day:14.2},ga={high:{pixel:1.5,bloom:!0,shadows:!0,shadowSize:2048},balanced:{pixel:1.2,bloom:!0,shadows:!0,shadowSize:1024},low:{pixel:1,bloom:!1,shadows:!1,shadowSize:1024}};class Bv{constructor(){this.state="loading",this.elapsed=0,this.worldTime=0,this.hudTimer=0,this.menuTimer=0,this.introTime=0,this.started=!1,this.returnState="menu",this.settingsReturnState="menu",this.quitReturnState="menu",this.radioReturnState="menu",this.arrivalReturnState="driving",this.music=null,this.musicSetup=!1,this.lastZone=-1,this.lastWeatherUi=null,this.journey={nextIndex:1,currentIndex:0,arrivedIndex:null,finished:!1},this.input={forward:!1,back:!1,left:!1,right:!1,brake:!1},this.zeroInput={forward:!1,back:!1,left:!1,right:!1,brake:!1},this.settings={master:.82,music:.72,engine:.7,ambient:.7,time:"golden",weather:"auto",quality:"high",shake:!0},this.cameraTarget=new R,this.cameraLook=new R,this.cameraInitialized=!1,this._lastRain=!1,this.ui=new Uv(this._handlers()),this.ui.setGrain(!0),this.init()}_handlers(){return{onStart:()=>this.startJourney(),onResume:()=>this.resumeGame(),onOpenMusic:t=>this.openMusic(t),onCloseRadio:()=>this.closeRadio(),onOpenSettings:t=>this.openSettings(t),onCloseSettings:()=>this.closeSettings(),onOpenQuit:t=>this.openQuit(t),onQuitReturn:()=>this.closeQuit(),onContinueArrival:()=>this.continueArrival(),onArrivalPause:()=>this.pauseAtArrival(),onMiloButton:t=>this.miloInspector?.press(t),onMiloReset:()=>this.miloInspector?.reset(),onCloseMilo:()=>this.closeMilo(),onPlayPause:()=>this.toggleMusic(),onPrev:()=>this.prevTrack(),onNext:()=>this.nextTrack(),onShuffle:()=>this.toggleShuffle(),onSelectTrack:t=>this.selectTrack(t),onFiles:t=>this.addMusicFiles(t),onMasterVolume:t=>this.setMasterVolume(t),onMusicVolume:t=>this.setMusicVolume(t),onEngineVolume:t=>this.setEngineVolume(t),onAmbientVolume:t=>this.setAmbientVolume(t),onTimeOfDay:t=>this.setTimeOfDay(t),onWeather:t=>this.setWeather(t),onQuality:t=>this.setQuality(t),onCameraShake:t=>this.setCameraShake(t)}}async init(){try{this.renderer=new Iu({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=pe,this.renderer.toneMapping=go,this.renderer.toneMappingExposure=1.27,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ph,this.renderer.domElement.tabIndex=0,document.getElementById("canvas-wrap").appendChild(this.renderer.domElement),this.scene=new ru,this.camera=new Ve(55,window.innerWidth/window.innerHeight,.025,1200),this.scene.add(this.camera),this.composer=new vx(this.renderer),this.composer.addPass(new yx(this.scene,this.camera)),this.bloomPass=new _s(new Q(window.innerWidth,window.innerHeight),.38,.68,.9),this.composer.addPass(this.bloomPass),this.composer.addPass(new Sx),this.world=new Tv(this.scene,this.renderer),this.ui.setLoading(.02,"Waking the road"),await this.world.init((t,e)=>this.ui.setLoading(t,e)),this.ui.setLoading(.985,"Turning the key"),this.truck=new Rv(this.scene,this.world.materials,this.world,null),this.audio=new Iv,this.truck.audio=this.audio,this.miloInspector=new Fv(document.getElementById("milo-canvas-wrap"),this.audio),this.audio.musicGain&&(this.audio.musicGain.gain.value=this.settings.music),this.audio.engineGain&&(this.audio.engineGain.gain.value=this.settings.engine),this.audio.ambienceGain&&(this.audio.ambienceGain.gain.value=this.settings.ambient),this.audio.master&&(this.audio.master.gain.value=this.settings.master),this.ui.renderPlaylist(Cn,0,!1,!1),this.ui.updateNowPlaying(Cn[0],!1,0,0,Cn[0].duration),this.ui.updateMini(Cn[0],!1),this.ui.setMiloBattery("LOW, BUT HOLDING"),this.bindEvents(),this.setMenuCamera(!0),this.resize(),this.clock=new Eu,this.ui.setLoading(1,"Ready"),setTimeout(()=>{this.ui.hideLoading(),this.ui.showMenu(),this.state="menu",this.flashMenuIntro()},420),this.animate(),window.aftermiles=this,this.ready=!0}catch(t){console.error("AFTERMILES failed to start:",t),this.ui.showLoadingError("The road could not be opened. Check the browser console.")}}bindEvents(){window.addEventListener("resize",()=>this.resize()),window.addEventListener("keydown",t=>this.onKeyDown(t)),window.addEventListener("keyup",t=>this.onKeyUp(t)),window.addEventListener("blur",()=>this.clearInput()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clearInput()}),document.addEventListener("pointerdown",()=>{this.audio?.started&&this.audio.click(.25)},!0),this.renderer.domElement.addEventListener("click",()=>{this.audio?.ctx?.state==="suspended"&&this.audio.ctx.resume()})}flashMenuIntro(){this.menuIntro=!0,this.ui.setMenuClock(this.world.time)}resize(){if(!this.renderer||!this.camera)return;const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer&&this.composer.setSize(t,e),this.bloomPass&&this.bloomPass.setSize(t,e)}onKeyDown(t){const e=t.code;if(e==="Escape"){t.preventDefault(),this.handleEscape();return}if(!(t.target&&/^(INPUT|SELECT|TEXTAREA)$/.test(t.target.tagName))&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)&&t.preventDefault(),!(t.repeat&&["KeyC","KeyM","KeyE","Escape"].includes(e)))){if(e==="KeyM"){this.state==="menu"||this.state==="radio"?this.toggleRadioFromState():this.state==="driving"?this.openMusic("drive"):this.state==="paused"&&this.openMusic("pause");return}if(this.state==="milo"&&e==="KeyE"){this.closeMilo();return}if(this.state==="menu"){e==="Enter"&&this.startJourney();return}if(this.state==="radio"){e==="Space"&&(t.preventDefault(),this.toggleMusic());return}if(this.state==="driving"){if(e==="KeyC"){const n=this.truck.cycleCamera();this.ui.toast(n==="cockpit"?"INSIDE THE CAB":"CHASE CAMERA",1300);return}if(e==="KeyE"){this.openMilo();return}(e==="KeyW"||e==="ArrowUp")&&(this.input.forward=!0),(e==="KeyS"||e==="ArrowDown")&&(this.input.back=!0),(e==="KeyA"||e==="ArrowLeft")&&(this.input.left=!0),(e==="KeyD"||e==="ArrowRight")&&(this.input.right=!0),e==="Space"&&(this.input.brake=!0)}}}onKeyUp(t){const e=t.code;(e==="KeyW"||e==="ArrowUp")&&(this.input.forward=!1),(e==="KeyS"||e==="ArrowDown")&&(this.input.back=!1),(e==="KeyA"||e==="ArrowLeft")&&(this.input.left=!1),(e==="KeyD"||e==="ArrowRight")&&(this.input.right=!1),e==="Space"&&(this.input.brake=!1)}makeEmptyInput(){return{forward:!1,back:!1,left:!1,right:!1,brake:!1}}clearInput(){for(const t of Object.keys(this.input))this.input[t]=!1}handleEscape(){switch(this.state){case"driving":this.pauseGame();break;case"paused":this.resumeGame();break;case"radio":this.closeRadio();break;case"settings":this.closeSettings();break;case"milo":this.closeMilo();break;case"quit":this.closeQuit();break;case"arrival":this.pauseAtArrival();break}}toggleRadioFromState(){this.state==="radio"?this.closeRadio():this.openMusic(this.state==="menu"?"menu":"drive")}ensureAudio(){return this.audio.ensure()?(!this.musicSetup&&this.audio.music&&(this.music=this.audio.music,this.music.onChange=()=>this.handleMusicChange(),this.musicSetup=!0,this.audio.setMasterVolume(this.settings.master),this.audio.setMusicVolume(this.settings.music),this.audio.setEngineVolume(this.settings.engine),this.audio.setAmbientVolume(this.settings.ambient),this.refreshMusicUI()),!0):!1}startJourney(){this.state!=="menu"&&this.state!=="quit"&&this.state!=="settings"&&this.state!=="radio"||(this.ensureAudio()||this.ui.toast("Audio is unavailable in this browser.",2600),this.music&&!this.music.playing&&!this.music.filePlaying&&this.music.play(0),this.audio.startEngine(),this.truck.engineOn=!0,this.input=this.makeEmptyInput(),this.ui.hideMenu(),this.ui.hideRadio(),this.ui.hideSettings(),this.ui.hideQuit(),this.ui.showHUD(),this.ui.setPrompt(null,null),this.ui.setArrivalButton?.("CONTINUE THE ROAD",!0),this.ui.hideArrival(),this.state="intro",this.introTime=0,this.started=!0,this.journey.nextIndex=1,this.journey.currentIndex=0,this.journey.arrivedIndex=null,this.journey.finished=!1,this.lastZone=-1,this.truck.setCameraMode("cockpit"),this.truck.cameraPosition.copy(this.camera.position),this.truck.cameraTarget.copy(this.cameraLook.lengthSq()?this.cameraLook:this.truck.position.clone().add(new R(0,1.1,2))),this.truck.cameraUp.copy(this.camera.up),this.truck._initCamera=!0,this.truck.resetJourney(),this.truck.cameraPosition.copy(this.camera.position),this.truck.cameraTarget.copy(this.cameraLook.lengthSq()?this.cameraLook:this.truck.position.clone().add(new R(0,1.1,2))),this.truck.cameraUp.copy(this.camera.up),this.truck._initCamera=!0,this.truck.engineOn=!0,this.audio.startEngine(),this.audio.click(),this.lastWeatherUi=null,this.ui.flashArrival(),this.ui.setLoading?.(1,"Ready"),this.lastZone=-1,this.ui.setMenuClock(this.world.time),setTimeout(()=>{this.state==="intro"&&(this.state="driving",this.ui.toast("THE KEY TURNS. THE ENGINE CATCHES.",2400))},2600))}resumeGame(){this.state==="paused"&&(this.state="driving",this.ui.hidePause(),this.truck.engineOn=!0,this.audio.startEngine(),this.clearInput())}pauseGame(){this.state==="driving"&&(this.state="paused",this.input=this.makeEmptyInput(),this.ui.showPause(),this.audio&&this.audio.updateEngine(0,0,!1,!1))}openMusic(t="drive"){if(this.state==="arrival"||this.state==="milo"||this.state==="quit")return;const e=this.state==="paused"||t==="pause"?"paused":t==="menu"?"menu":"driving";this.radioReturnState=e,this.ensureAudio(),this.state="radio",this.input=this.makeEmptyInput(),this.ui.showRadio(),this.ui.hidePause(),this.music&&!this.music.playing&&!this.music.filePlaying&&this.music.play(this.music.currentIndex||0),this.refreshMusicUI(!0)}closeRadio(){this.state==="radio"&&(this.ui.hideRadio(),this.radioReturnState==="paused"?(this.state="paused",this.ui.showPause()):this.radioReturnState==="menu"?this.state="menu":(this.state="driving",this.truck.engineOn=!0,this.audio.startEngine()),this.truck.engineOn=!0,this.refreshMusicUI())}openSettings(t="drive"){this.state==="arrival"||this.state==="milo"||(this.settingsReturnState=this.state==="paused"||t==="pause"?"paused":t==="menu"?"menu":"paused",this.state="settings",this.input=this.makeEmptyInput(),this.ui.showSettings())}closeSettings(){this.state==="settings"&&(this.ui.hideSettings(),this.settingsReturnState==="paused"?(this.state="paused",this.ui.showPause()):this.settingsReturnState==="menu"?this.state="menu":this.state="driving")}openQuit(t="pause"){this.quitReturnState=this.state==="paused"||t==="pause"?"paused":this.state==="menu"?"menu":"paused",this.state="quit",this.ui.hidePause(),this.ui.showQuit()}closeQuit(){this.state==="quit"&&(this.ui.hideQuit(),this.quitReturnState==="paused"?(this.state="paused",this.ui.showPause()):(this.state="menu",this.ui.showMenu()))}openMilo(){if(this.state==="driving"){if(!this.truck.isStopped()){this.ui.toast("PULL OVER TO HOLD MILO",2200);return}this.state="milo",this.input=this.makeEmptyInput(),this.ui.showMilo(),this.miloInspector.start(),this.audio.click(),this.ui.setMiloBattery("LOW, BUT HOLDING")}}closeMilo(){this.state==="milo"&&(this.miloInspector.stop(),this.ui.hideMilo(),this.state="driving",this.truck.engineOn=!0,this.audio.startEngine(),this.audio.click())}getNextDestination(){return this.journey.finished?null:li[this.journey.nextIndex]||null}startArrival(t){const e=li[t];if(!e)return;this.state="arrival",this.arrivalReturnState="driving",this.journey.currentIndex=t,this.journey.arrivedIndex=t,this.truck.speed=0,this.input=this.makeEmptyInput(),this.audio&&this.audio.chime(),this.ui.flashArrival();const i=`${Math.max(0,(this.truck.position.z-120)/1e3).toFixed(1)} KM DRIVEN · ${this.formatClockShort(this.world.time)}`,s=t===li.length-1;this.ui.showArrival({kicker:`MILE ${String(t).padStart(2,"0")} / 04 · ARRIVAL`,name:e.name,description:e.description,stats:s?`${i} · THE ROAD ENDS WHERE IT WAS ALWAYS GOING`:i}),this.ui.setArrivalButton?.(s?"KEEP DRIVING":"CONTINUE THE ROAD",!s),this.ui.setPrompt(null,null)}continueArrival(){if(this.state!=="arrival")return;const t=this.journey.arrivedIndex;if(this.ui.hideArrival(),t!=null){if(t>=li.length-1){this.journey.finished=!0,this.journey.nextIndex=li.length,this.state="driving",this.ui.showLocation("THE ROAD KEEPS GOING","Eden"),this.ui.toast("THE ROAD KEEPS GOING. KEEP THE RADIO ON.",3200),this.truck.engineOn=!0,this.audio.startEngine();return}this.journey.nextIndex=t+1,this.state="driving",this.ui.showLocation(ma[this.world.zoneAt(this.truck.position.z)]?.kicker||"THE ROAD CONTINUES",ma[this.world.zoneAt(this.truck.position.z)]?.title||li[t].name),this.truck.engineOn=!0,this.audio.startEngine(),this.clearInput(),setTimeout(()=>{if(this.state==="driving"){const e=this.getNextDestination();e&&this.ui.toast(`NEXT · ${e.name.toUpperCase()}`,2400)}},300)}}pauseAtArrival(){if(this.state!=="arrival")return;this.ui.hideArrival();const t=this.journey.arrivedIndex;t>=li.length-1?(this.journey.finished=!0,this.journey.nextIndex=li.length):this.journey.nextIndex=t+1,this.state="paused",this.ui.showPause()}updateJourney(){const t=this.getNextDestination();t&&this.truck.position.z>=t.z-15&&this.startArrival(t.index)}updateZone(t=!1){const e=this.world.zoneAt(this.truck.position.z);if(e!==this.lastZone||t){this.lastZone=e;const n=ma[e];n&&this.ui.showLocation(n.kicker,n.title)}}refreshMusicUI(t=!1){if(!this.music){this.ui.updateNowPlaying(Cn[0],!1,0,0,Cn[0].duration),this.ui.updateMini(Cn[0],!1),this.ui.renderPlaylist(Cn,0,!1,!1);return}const e=this.music.current;if(!e)return;const n=this.music.playing||this.music.filePlaying,i=this.music.getProgress();t&&this.ui.renderPlaylist(this.music.tracks,this.music.currentIndex,n,this.music.shuffle),this.ui.updateNowPlaying(e,n,i.progress,i.elapsed,i.duration),this.ui.updateMini(e,n),this.ui.setShuffle(this.music.shuffle),this.truck&&this.truck.updateRadio(e,n)}handleMusicChange(){this.refreshMusicUI(!0)}toggleMusic(){!this.music&&(this.ensureAudio(),!this.music)||(this.music.playing||this.music.filePlaying?this.music.pause():this.music.resume(),this.refreshMusicUI(!0))}nextTrack(){this.music||this.ensureAudio(),this.music?.next(),this.refreshMusicUI(!0)}prevTrack(){this.music||this.ensureAudio(),this.music?.prev(),this.refreshMusicUI(!0)}toggleShuffle(){this.music||this.ensureAudio(),this.music&&(this.music.shuffle=!this.music.shuffle,this.ui.setShuffle(this.music.shuffle),this.refreshMusicUI(!0),this.ui.toast(this.music.shuffle?"SHUFFLE ON":"SHUFFLE OFF",1400))}selectTrack(t){!this.music&&(this.ensureAudio(),!this.music)||(this.music.select(t),this.refreshMusicUI(!0))}addMusicFiles(t){if(this.music||this.ensureAudio(),!this.music)return;const e=this.music.addFiles(t);e.length&&(this.ui.toast(`${e.length} TAPE${e.length>1?"S":""} ADDED TO THE RADIO`,2400),this.refreshMusicUI(!0))}setMasterVolume(t){this.settings.master=t,this.audio&&this.audio.setMasterVolume(t),this.ui.setMasterVolume(t)}setMusicVolume(t){this.settings.music=t,this.audio&&this.audio.setMusicVolume(t),this.ui.setMusicVolume(t)}setEngineVolume(t){this.settings.engine=t,this.audio&&this.audio.setEngineVolume(t),this.ui.el["set-engine"]&&(this.ui.el["set-engine"].value=String(t))}setAmbientVolume(t){this.settings.ambient=t,this.audio&&this.audio.setAmbientVolume(t),this.ui.el["set-ambient"]&&(this.ui.el["set-ambient"].value=String(t))}setTimeOfDay(t){const e=kv[t];e!=null&&(this.settings.time=t,this.world.time=e,this.world._setTime(e),this.ui.toast(`LIGHT · ${String(t).toUpperCase()}`,1600))}setWeather(t){this.settings.weather=t,this.world.weatherMode=t,t==="auto"?(this.world.weatherTimer=3,this.world.weather="clear"):this.world.weather=t,this.ui.toast(`WEATHER · ${t.toUpperCase()}`,1600)}setQuality(t){const e=ga[t]||ga.high;this.settings.quality=t,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio*e.pixel,2)),this.renderer.shadowMap.enabled=e.shadows,this.world.sun.castShadow=e.shadows,e.shadows&&(this.world.sun.shadow.map&&(this.world.sun.shadow.map.dispose(),this.world.sun.shadow.map=null),this.world.sun.shadow.mapSize.set(e.shadowSize,e.shadowSize)),this.bloomPass.enabled=e.bloom,this.resize(),this.ui.toast(`GRAPHICS · ${t.toUpperCase()}`,1500)}setCameraShake(t){this.settings.shake=t,this.truck.cameraShake=t}setMenuCamera(t=!1){if(!this.truck)return;const e=this.truck.position,n=-2.52+Math.sin(this.elapsed*.035)*.1,i=10.4,s=new R(e.x+Math.cos(n)*i,e.y+3.35+Math.sin(this.elapsed*.12)*.12,e.z+Math.sin(n)*i);this.cameraLook.copy(e).add(new R(.1,1.2,2)),t||!this.cameraInitialized?(this.camera.position.copy(s),this.camera.up.set(0,1,0),this.camera.lookAt(this.cameraLook),this.cameraInitialized=!0):(this.camera.position.lerp(s,.035),this.camera.up.set(0,1,0),this.camera.lookAt(this.cameraLook)),this.camera.fov=ue(this.camera.fov,52,.06),this.camera.updateProjectionMatrix()}updateHUD(t,e=!1){if(this.hudTimer-=t,!e&&this.hudTimer>0)return;this.hudTimer=.09;const n=this.getNextDestination();let i="THE OPEN ROAD",s="EDEN · JOURNEY COMPLETE",o="—",a="Wherever the next mile goes",l=3,c=4,h=0;if(n){i=n.name,s=`MILE ${String(n.index).padStart(2,"0")} / 04`,o=Ax(Math.max(0,n.z-this.truck.position.z)),a=Ov[n.id]||n.kicker,l=Math.max(0,n.index-1),c=Math.max(0,n.index-1);const p=this.world.roadX(n.z)-this.truck.position.x,y=n.z-this.truck.position.z;let x=Math.atan2(p,y)-this.truck.yaw;x=Math.atan2(Math.sin(x),Math.cos(x)),h=x*180/Math.PI}const u=this.truck.getSpeedKmh(),d=this.music?.current||Cn[0],f=!!(this.music?.playing||this.music?.filePlaying);let g=null;this.state==="driving"&&this.truck.isStopped()&&(g={key:"E",text:"INSPECT MILO"}),this.state==="driving"&&u>2&&!g&&(g=null);const _=Math.round(18-this.world.night*6-Math.max(0,this.truck.position.y-25)*.05);this.ui.setHUD({destination:i,routeNumber:s,distance:o,note:a,legIndex:l,completedLegs:c,clock:this.world.time,weather:this.world.weather,temperature:`${_}°`,miles:this.truck.position.z/1609.34,compass:h,speed:u,gear:this.truck.getGear(),surface:this.truck.surface,track:d,playing:f,prompt:g,paused:!f}),this.state!=="menu"&&this.ui.setMenuClock(this.world.time);const m=this.world.weather==="rain";m!==this._lastRain&&(this._lastRain=m,this.ui.setRain(m))}updateMusicUI(t){if(this.musicUITimer=(this.musicUITimer||0)-t,this.musicUITimer>0||(this.musicUITimer=.22,!this.music))return;const e=this.music.current;if(!e)return;const n=this.music.getProgress(),i=this.music.playing||this.music.filePlaying;this.ui.updateNowPlaying(e,i,n.progress,n.elapsed,n.duration),this.truck&&this.truck.updateRadio(e,i)}formatClockShort(t){const e=(t%24+24)%24,n=Math.floor(e),i=Math.floor((e-n)*60);return`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}updateWorld(t,e){this.worldTime+=t,this.world.update(t,this.worldTime,e),this.audio&&this.audio.update(t,{weather:this.world.weather,night:this.world.night}),this.updateMusicUI(t)}animate(){if(requestAnimationFrame(()=>this.animate()),!this.ready){this.renderer&&this.scene&&this.camera&&this.renderer.render(this.scene,this.camera);return}const t=Math.min(.05,this.clock.getDelta());this.elapsed+=t;const e=this.state;e==="menu"?(this.updateWorld(t,this.camera),this.truck.engineOn=!1,this.truck.update(t,this.zeroInput,this.elapsed,!1),this.setMenuCamera(!1),this.truck.engineOn=!1,this.menuTimer<=0&&(this.menuTimer=.8,this.ui.setMenuClock(this.world.time)),this.menuTimer-=t):e==="intro"?(this.introTime+=t,this.updateWorld(t,this.camera),this.truck.update(t,this.zeroInput,this.elapsed,!1),this.truck.updateCamera(this.camera,t),this.camera.fov=rn(this.camera.fov,68,7,t),this.camera.updateProjectionMatrix(),this.updateHUD(t),this.updateZone(!1)):e==="driving"?(this.updateWorld(t,this.camera),this.truck.update(t,this.input,this.elapsed,!0),this.truck.updateCamera(this.camera,t,null,!0),this.camera.fov=rn(this.camera.fov,this.truck.cameraMode==="chase"?63:68,4,t),this.camera.updateProjectionMatrix(),this.updateJourney(),this.updateZone(!1),this.updateHUD(t)):e==="radio"?(this.updateWorld(t,this.camera),this.truck.update(t,this.zeroInput,this.elapsed,!1),this.radioReturnState==="driving"&&this.truck.updateCamera(this.camera,t,null,!0),this.updateHUD(t)):e==="arrival"?(this.updateWorld(t,this.camera),this.truck.update(t,this.zeroInput,this.elapsed,!1),this.updateHUD(t)):(e==="paused"||e==="settings"||e==="milo"||e==="quit")&&(this.audio&&this.audio.update(t*0,{weather:this.world.weather,night:this.world.night}),this.updateHUD(t,!0)),(e==="menu"||e==="intro"||e==="driving"||e==="radio"||e==="arrival")&&this.ui.setRain(this.world.weather==="rain"),this.bloomPass.enabled=ga[this.settings.quality]?.bloom!==!1,this.composer.render()}teleportTo(t){this.truck&&(this.truck.position.set(this.world.roadX(t),this.world.roadY(t),t),this.truck.yaw=this.world.roadHeading(t),this.truck.speed=0,this.truck.root.position.copy(this.truck.position),this.truck.root.rotation.y=this.truck.yaw,this.truck._initCamera=!1,this.worldTime+=.1)}debugArrive(){const t=this.getNextDestination();t&&this.teleportTo(t.z-5)}}new Bv;
