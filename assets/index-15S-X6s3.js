(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,ee=33779,F=35840,te=35841,ne=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,I=37489,ce=37490,le=37491,ue=37808,de=37809,fe=37810,pe=37811,me=37812,he=37813,ge=37814,_e=37815,ve=37816,ye=37817,be=37818,xe=37819,Se=37820,Ce=37821,we=36492,Te=36494,Ee=36495,De=36283,Oe=36284,ke=36285,Ae=36286,je=2300,Me=2301,L=2302,Ne=2303,Pe=2400,Fe=2401,R=2402,Ie=3200,Le=`srgb`,Re=`srgb-linear`,ze=`linear`,Be=`srgb`,Ve=7680,He=35044,Ue=2e3;function We(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ge(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ke(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function qe(){let e=Ke(`canvas`);return e.style.display=`block`,e}var Je={};function Ye(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Xe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ze(...e){let t=e.join(` `);t in Je||(Je[t]=!0,z(...e))}function Qe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var $e={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nt=1234567,rt=Math.PI/180,it=180/Math.PI;function at(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tt[e&255]+tt[e>>8&255]+tt[e>>16&255]+tt[e>>24&255]+`-`+tt[t&255]+tt[t>>8&255]+`-`+tt[t>>16&15|64]+tt[t>>24&255]+`-`+tt[n&63|128]+tt[n>>8&255]+`-`+tt[n>>16&255]+tt[n>>24&255]+tt[r&255]+tt[r>>8&255]+tt[r>>16&255]+tt[r>>24&255]).toLowerCase()}function ot(e,t,n){return Math.max(t,Math.min(n,e))}function st(e,t){return(e%t+t)%t}function ct(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function lt(e,t,n){return e===t?0:(n-e)/(t-e)}function ut(e,t,n){return(1-n)*e+n*t}function dt(e,t,n,r){return ut(e,t,1-Math.exp(-n*r))}function ft(e,t=1){return t-Math.abs(st(e,t*2)-t)}function pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ht(e,t){return e+Math.floor(Math.random()*(t-e+1))}function gt(e,t){return e+Math.random()*(t-e)}function _t(e){return e*(.5-Math.random())}function vt(e){e!==void 0&&(nt=e);let t=nt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yt(e){return e*rt}function bt(e){return e*it}function xt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function St(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Ct(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function wt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Tt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Et(e,t){if(t.constructor===Float32Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Dt(e,t){if(t.constructor===Float32Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ot={DEG2RAD:rt,RAD2DEG:it,generateUUID:at,clamp:ot,euclideanModulo:st,mapLinear:ct,inverseLerp:lt,lerp:ut,damp:dt,pingpong:ft,smoothstep:pt,smootherstep:mt,randInt:ht,randFloat:gt,randFloatSpread:_t,seededRandom:vt,degToRad:yt,radToDeg:bt,isPowerOfTwo:xt,ceilPowerOfTwo:St,floorPowerOfTwo:Ct,setQuaternionFromProperEuler:wt,normalize:Dt,denormalize:Et},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return At.copy(this).projectOnVector(e),this.sub(At)}reflect(e){return this.sub(At.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},At=new H,jt=new kt,Mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ze(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Nt.makeScale(e,t)),this}rotate(e){return Ze(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Nt.makeRotation(-e)),this}translate(e,t){return Ze(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Nt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nt=new Mt,Pt=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ft=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function It(){let e={enabled:!0,workingColorSpace:Re,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Rt(e.r),e.g=Rt(e.g),e.b=Rt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=zt(e.r),e.g=zt(e.g),e.b=zt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ze:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Re]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),e}var Lt=It();function Rt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function zt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Bt,Vt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bt===void 0&&(Bt=Ke(`canvas`)),Bt.width=e.width,Bt.height=e.height;let t=Bt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Bt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ke(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Rt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Rt(t[e]/255)*255):t[e]=Rt(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ht=0,Ut=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ht++}),this.uuid=at(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Wt(r[t].image)):e.push(Wt(r[t]))}else e=Wt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Wt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Vt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Gt=0,Kt=new H,qt=class r extends et{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gt++}),this.uuid=at(),this.name=``,this.source=new Ut(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kt).x}get height(){return this.source.getSize(Kt).y}get depth(){return this.source.getSize(Kt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null,qt.DEFAULT_MAPPING=300,qt.DEFAULT_ANISOTROPY=1;var Jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yt=class extends et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new qt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ut(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Xt=class extends Yt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zt=class extends qt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qt=class extends qt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},$t=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/en.setFromMatrixColumn(e,0).length(),i=1/en.setFromMatrixColumn(e,1).length(),a=1/en.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nn,e,rn)}lookAt(e,t,n){let r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),an.crossVectors(n,sn),an.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),an.crossVectors(n,sn)),an.normalize(),on.crossVectors(sn,an),r[0]=an.x,r[4]=on.x,r[8]=sn.x,r[1]=an.y,r[5]=on.y,r[9]=sn.y,r[2]=an.z,r[6]=on.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=en.set(r[0],r[1],r[2]).length(),o=en.set(r[4],r[5],r[6]).length(),s=en.set(r[8],r[9],r[10]).length();i<0&&(a=-a),tn.copy(this);let c=1/a,l=1/o,u=1/s;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=l,tn.elements[5]*=l,tn.elements[6]*=l,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,t.setFromRotationMatrix(tn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ue,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ue,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},en=new H,tn=new $t,nn=new H(0,0,0),rn=new H(1,1,1),an=new H,on=new H,sn=new H,cn=new $t,ln=new kt,un=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ot(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ot(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ln.setFromEuler(this),this.setFromQuaternion(ln,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER=`XYZ`;var dn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fn=0,pn=new H,mn=new kt,hn=new $t,gn=new H,_n=new H,vn=new H,yn=new kt,bn=new H(1,0,0),xn=new H(0,1,0),Sn=new H(0,0,1),Cn={type:`added`},wn={type:`removed`},Tn={type:`childadded`,child:null},En={type:`childremoved`,child:null},Dn=class e extends et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fn++}),this.uuid=at(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new un,r=new kt,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new Mt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.multiply(mn),this}rotateOnWorldAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.premultiply(mn),this}rotateX(e){return this.rotateOnAxis(bn,e)}rotateY(e){return this.rotateOnAxis(xn,e)}rotateZ(e){return this.rotateOnAxis(Sn,e)}translateOnAxis(e,t){return pn.copy(e).applyQuaternion(this.quaternion),this.position.add(pn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bn,e)}translateY(e){return this.translateOnAxis(xn,e)}translateZ(e){return this.translateOnAxis(Sn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gn.copy(e):gn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(_n,gn,this.up):hn.lookAt(gn,_n,this.up),this.quaternion.setFromRotationMatrix(hn),r&&(hn.extractRotation(r.matrixWorld),mn.setFromRotationMatrix(hn),this.quaternion.premultiply(mn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,e,vn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,yn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Dn.DEFAULT_UP=new H(0,1,0),Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=class extends Dn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},kn={type:`move`},An=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Mn={h:0,s:0,l:0},Nn={h:0,s:0,l:0};function Pn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Le){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Lt.workingColorSpace){if(e=st(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Pn(i,r,e+1/3),this.g=Pn(i,r,e),this.b=Pn(i,r,e-1/3)}return Lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Le){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Le){let n=jn[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rt(e.r),this.g=Rt(e.g),this.b=Rt(e.b),this}copyLinearToSRGB(e){return this.r=zt(e.r),this.g=zt(e.g),this.b=zt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Le){return Lt.workingToColorSpace(Fn.copy(this),e),Math.round(ot(Fn.r*255,0,255))*65536+Math.round(ot(Fn.g*255,0,255))*256+Math.round(ot(Fn.b*255,0,255))}getHexString(e=Le){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,r=Fn.g,i=Fn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Le){Lt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,r=Fn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Mn),this.setHSL(Mn.h+e,Mn.s+t,Mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mn),e.getHSL(Nn);let n=ut(Mn.h,Nn.h,t),r=ut(Mn.s,Nn.s,t),i=ut(Mn.l,Nn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new U;U.NAMES=jn;var In=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new U(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ln=class extends Dn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new H,zn=new H,Bn=new H,Vn=new H,Hn=new H,Un=new H,Wn=new H,Gn=new H,Kn=new H,qn=new H,Jn=new Jt,Yn=new Jt,Xn=new Jt,Zn=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Rn.subVectors(r,t),zn.subVectors(n,t),Bn.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(zn),s=Rn.dot(Bn),c=zn.dot(zn),l=zn.dot(Bn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vn)!==null&&Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Vn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Vn.x),s.addScaledVector(a,Vn.y),s.addScaledVector(o,Vn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Jn.setScalar(0),Yn.setScalar(0),Xn.setScalar(0),Jn.fromBufferAttribute(e,t),Yn.fromBufferAttribute(e,n),Xn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Jn,i.x),a.addScaledVector(Yn,i.y),a.addScaledVector(Xn,i.z),a}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),zn.subVectors(e,t),Rn.cross(zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Rn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Hn.subVectors(r,n),Un.subVectors(i,n),Gn.subVectors(e,n);let s=Hn.dot(Gn),c=Un.dot(Gn);if(s<=0&&c<=0)return t.copy(n);Kn.subVectors(e,r);let l=Hn.dot(Kn),u=Un.dot(Kn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Hn,a);qn.subVectors(e,i);let f=Hn.dot(qn),p=Un.dot(qn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Un,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Wn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Wn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Hn,a).addScaledVector(Un,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,er):er.fromBufferAttribute(r,t),er.applyMatrix4(e.matrixWorld),this.expandByPoint(er);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,er),er.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),lr.subVectors(this.max,cr),nr.subVectors(e.a,cr),rr.subVectors(e.b,cr),ir.subVectors(e.c,cr),ar.subVectors(rr,nr),or.subVectors(ir,rr),sr.subVectors(nr,ir);let t=[0,-ar.z,ar.y,0,-or.z,or.y,0,-sr.z,sr.y,ar.z,0,-ar.x,or.z,0,-or.x,sr.z,0,-sr.x,-ar.y,ar.x,0,-or.y,or.x,0,-sr.y,sr.x,0];return!fr(t,nr,rr,ir,lr)||(t=[1,0,0,0,1,0,0,0,1],!fr(t,nr,rr,ir,lr))?!1:(ur.crossVectors(ar,or),t=[ur.x,ur.y,ur.z],fr(t,nr,rr,ir,lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new H,new H,new H,new H,new H,new H,new H,new H],er=new H,tr=new Qn,nr=new H,rr=new H,ir=new H,ar=new H,or=new H,sr=new H,cr=new H,lr=new H,ur=new H,dr=new H;function fr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){dr.fromArray(e,a);let o=i.x*Math.abs(dr.x)+i.y*Math.abs(dr.y)+i.z*Math.abs(dr.z),s=t.dot(dr),c=n.dot(dr),l=r.dot(dr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pr=new H,mr=new V,hr=0,gr=class extends et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=He,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:Tt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix4(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyNormalMatrix(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.transformDirection(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.array):Math.round(e*t)}},_r=class extends gr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vr=class extends gr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yr=class extends gr{constructor(e,t,n){super(new Float32Array(e),t,n)}},br=new Qn,xr=new H,Sr=new H,Cr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?br.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Sr)),this.expandByPoint(xr.copy(e.center).sub(Sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wr=0,Tr=new $t,Er=new Dn,Dr=new H,Or=new Qn,kr=new Qn,Ar=new H,jr=class e extends et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=at(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(We(e)?vr:_r)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Mt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tr.makeRotationFromQuaternion(e),this.applyMatrix4(Tr),this}rotateX(e){return Tr.makeRotationX(e),this.applyMatrix4(Tr),this}rotateY(e){return Tr.makeRotationY(e),this.applyMatrix4(Tr),this}rotateZ(e){return Tr.makeRotationZ(e),this.applyMatrix4(Tr),this}translate(e,t,n){return Tr.makeTranslation(e,t,n),this.applyMatrix4(Tr),this}scale(e,t,n){return Tr.makeScale(e,t,n),this.applyMatrix4(Tr),this}lookAt(e){return Er.lookAt(e),Er.updateMatrix(),this.applyMatrix4(Er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new yr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Or.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(this.boundingBox.min,Or.min),this.boundingBox.expandByPoint(Ar),Ar.addVectors(this.boundingBox.max,Or.max),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(Or.min),this.boundingBox.expandByPoint(Or.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(Or.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];kr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(Or.min,kr.min),Or.expandByPoint(Ar),Ar.addVectors(Or.max,kr.max),Or.expandByPoint(Ar)):(Or.expandByPoint(kr.min),Or.expandByPoint(kr.max))}Or.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ar.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ar));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ar.fromBufferAttribute(a,t),o&&(Dr.fromBufferAttribute(e,t),Ar.add(Dr)),r=Math.max(r,n.distanceToSquared(Ar))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ar.fromBufferAttribute(e,t),Ar.normalize(),e.setXYZ(t,Ar.x,Ar.y,Ar.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gr(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=He,this.updateRanges=[],this.version=0,this.uuid=at()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=at()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Pr=new H,Fr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Tt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix4(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyNormalMatrix(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.transformDirection(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ye(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new gr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ye(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.data.array):Math.round(e*t)}},Ir=new H,Lr=new H,Rr=new Mt,zr=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ir.subVectors(n,t).cross(Lr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ir),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rr.getNormalMatrix(e),r=this.coplanarPoint(Ir).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Br=0,Vr=class extends et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Br++}),this.uuid=at(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ve,this.stencilZFail=Ve,this.stencilZPass=Ve,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new zr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Hr=class extends Vr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ur,Wr=new H,Gr=new H,Kr=new H,qr=new V,Jr=new V,Yr=new $t,Xr=new H,Zr=new H,Qr=new H,$r=new V,ei=new V,ti=new V,ni=class extends Dn{constructor(e=new Hr){if(super(),this.isSprite=!0,this.type=`Sprite`,Ur===void 0){Ur=new jr;let e=new Mr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute(`position`,new Fr(e,3,0,!1)),Ur.setAttribute(`uv`,new Fr(e,2,3,!1))}this.geometry=Ur,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Gr.setFromMatrixScale(this.matrixWorld),Yr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Kr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ri(Xr.set(-.5,-.5,0),Kr,a,Gr,r,i),ri(Zr.set(.5,-.5,0),Kr,a,Gr,r,i),ri(Qr.set(.5,.5,0),Kr,a,Gr,r,i),$r.set(0,0),ei.set(1,0),ti.set(1,1);let o=e.ray.intersectTriangle(Xr,Zr,Qr,!1,Wr);if(o===null&&(ri(Zr.set(-.5,.5,0),Kr,a,Gr,r,i),ei.set(0,1),o=e.ray.intersectTriangle(Xr,Qr,Zr,!1,Wr),o===null))return;let s=e.ray.origin.distanceTo(Wr);s<e.near||s>e.far||t.push({distance:s,point:Wr.clone(),uv:Zn.getInterpolation(Wr,Xr,Zr,Qr,$r,ei,ti,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ri(e,t,n,r,i,a){qr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Jr.copy(qr):(Jr.x=a*qr.x-i*qr.y,Jr.y=i*qr.x+a*qr.y),e.copy(t),e.x+=Jr.x,e.y+=Jr.y,e.applyMatrix4(Yr)}var ii=new H,ai=new H,oi=new H,si=new H,ci=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ai.copy(e).add(t).multiplyScalar(.5),oi.copy(t).sub(e).normalize(),si.copy(this.origin).sub(ai);let i=e.distanceTo(t)*.5,a=-this.direction.dot(oi),o=si.dot(this.direction),s=-si.dot(oi),c=si.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ai).addScaledVector(oi,d),f}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),r=ii.dot(ii)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,te=T-P*D,ne=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,oe=M-ee*N,se=ae*ie-oe*re,I=te*oe-ne*ae,ce=re*ne-ie*te;if(r){if(se<0||I<0||ce<0)return null}else if((se<0||I<0||ce<0)&&(se>0||I>0||ce>0))return null;let le=se+I+ce;if(le===0)return null;let ue=F*(se*D+I*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class extends Vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ui=new $t,di=new ci,fi=new Cr,pi=new H,mi=new H,hi=new H,gi=new H,_i=new H,vi=new H,yi=new H,bi=new H,W=class extends Dn{constructor(e=new jr,t=new li){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){vi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(_i.fromBufferAttribute(s,e),a?vi.addScaledVector(_i,r):vi.addScaledVector(_i.sub(t),r))}t.add(vi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fi.copy(n.boundingSphere),fi.applyMatrix4(i),di.copy(e.ray).recast(e.near),fi.containsPoint(di.origin)===!1&&(di.intersectSphere(fi,pi)===null||di.origin.distanceToSquared(pi)>(e.far-e.near)**2)||(ui.copy(i).invert(),di.copy(e.ray).applyMatrix4(ui),(n.boundingBox===null||di.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Si(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Si(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Si(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Si(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;bi.copy(s),bi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(bi);return l<n.near||l>n.far?null:{distance:l,point:bi.clone(),object:e}}function Si(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,mi),e.getVertexPosition(c,hi),e.getVertexPosition(l,gi);let u=xi(e,t,n,r,mi,hi,gi,yi);if(u){let e=new H;Zn.getBarycoord(yi,mi,hi,gi,e),i&&(u.uv=Zn.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=Zn.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=Zn.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};Zn.getNormal(mi,hi,gi,t.normal),u.face=t,u.barycoord=e}return u}var Ci=class extends qt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wi=class extends gr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ti=new $t,Ei=new $t,Di=[],Oi=new Qn,ki=new $t,Ai=new W,ji=new Cr,Mi=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ki)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ti),Oi.copy(e.boundingBox).applyMatrix4(Ti),this.boundingBox.union(Oi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ti),ji.copy(e.boundingSphere).applyMatrix4(Ti),this.boundingSphere.union(ji)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ai.geometry=this.geometry,Ai.material=this.material,Ai.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ji.copy(this.boundingSphere),ji.applyMatrix4(n),e.ray.intersectsSphere(ji)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ti),Ei.multiplyMatrices(n,Ti),Ai.matrixWorld=Ei,Ai.raycast(e,Di);for(let e=0,n=Di.length;e<n;e++){let n=Di[e];n.instanceId=i,n.object=this,t.push(n)}Di.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ci(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ni=new Cr,Pi=new V(.5,.5),Fi=new H,Ii=class{constructor(e=new zr,t=new zr,n=new zr,r=new zr,i=new zr,a=new zr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ue,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476+Pi.distanceTo(e.center),Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Fi.x=r.normal.x>0?e.max.x:e.min.x,Fi.y=r.normal.y>0?e.max.y:e.min.y,Fi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Li=new $t,Ri=class e{constructor(){this.coordinateSystem=Ue,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Li.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ii),n[e].setFromProjectionMatrix(Li,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ii),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},zi=class extends Vr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bi=new H,Vi=new H,Hi=new $t,Ui=new ci,Wi=new Cr,Gi=new H,Ki=new H,qi=class extends Dn{constructor(e=new jr,t=new zi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Bi.fromBufferAttribute(t,e-1),Vi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Bi.distanceTo(Vi);e.setAttribute(`lineDistance`,new yr(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wi.copy(n.boundingSphere),Wi.applyMatrix4(r),Wi.radius+=i,e.ray.intersectsSphere(Wi)===!1)return;Hi.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(Hi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ji(this,e,Ui,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ji(this,e,Ui,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ji(this,e,Ui,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ji(this,e,Ui,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ji(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Bi.fromBufferAttribute(s,i),Vi.fromBufferAttribute(s,a),n.distanceSqToSegment(Bi,Vi,Gi,Ki)>r)return;Gi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Gi);if(!(c<t.near||c>t.far))return{distance:c,point:Ki.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Yi=new H,Xi=new H,Zi=class extends qi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Yi.fromBufferAttribute(t,e),Xi.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Yi.distanceTo(Xi);e.setAttribute(`lineDistance`,new yr(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Qi=class extends Vr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$i=new $t,ea=new ci,ta=new Cr,na=new H,ra=class extends Dn{constructor(e=new jr,t=new Qi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),ta.radius+=i,e.ray.intersectsSphere(ta)===!1)return;$i.copy(r).invert(),ea.copy(e.ray).applyMatrix4($i);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);na.fromBufferAttribute(l,n),ia(na,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)na.fromBufferAttribute(l,a),ia(na,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ia(e,t,n,r,i,a,o){let s=ea.distanceSqToPoint(e);if(s<n){let n=new H;ea.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var aa=class extends qt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oa=class extends qt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sa=class extends qt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ut(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ca=class extends sa{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},la=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ua=class e extends jr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new yr(c,3)),this.setAttribute(`normal`,new yr(l,3)),this.setAttribute(`uv`,new yr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},da=class e extends jr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new yr(u,3)),this.setAttribute(`normal`,new yr(d,3)),this.setAttribute(`uv`,new yr(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fa=class e extends jr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new yr(i,3)),this.setAttribute(`normal`,new yr(i.slice(),3)),this.setAttribute(`uv`,new yr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pa=class e extends fa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ma=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new $t;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ot(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ot(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ha=class extends ma{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ga=class extends ha{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function _a(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var va=new H,ya=new H,ba=new _a,xa=new _a,Sa=new _a,Ca=class extends ma{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ya.subVectors(r[0],r[1]).add(r[0]),c=ya);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(va.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=va),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ba.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),xa.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Sa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ba.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),xa.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Sa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ba.calc(s),xa.calc(s),Sa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ta(e,t){let n=1-e;return n*n*t}function Ea(e,t){return 2*(1-e)*e*t}function Da(e,t){return e*e*t}function Oa(e,t,n,r){return Ta(e,t)+Ea(e,n)+Da(e,r)}function ka(e,t){let n=1-e;return n*n*n*t}function Aa(e,t){let n=1-e;return 3*n*n*e*t}function ja(e,t){return 3*(1-e)*e*e*t}function Ma(e,t){return e*e*e*t}function Na(e,t,n,r,i){return ka(e,t)+Aa(e,n)+ja(e,r)+Ma(e,i)}var Pa=class extends ma{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Na(e,r.x,i.x,a.x,o.x),Na(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fa=class extends ma{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Na(e,r.x,i.x,a.x,o.x),Na(e,r.y,i.y,a.y,o.y),Na(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends ma{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends ma{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends ma{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Oa(e,r.x,i.x,a.x),Oa(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends ma{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Oa(e,r.x,i.x,a.x),Oa(e,r.y,i.y,a.y),Oa(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends ma{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(wa(o,s.x,c.x,l.x,u.x),wa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},Va=Object.freeze({__proto__:null,ArcCurve:ga,CatmullRomCurve3:Ca,CubicBezierCurve:Pa,CubicBezierCurve3:Fa,EllipseCurve:ha,LineCurve:Ia,LineCurve3:La,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:za,SplineCurve:Ba}),Ha=class extends ma{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Va[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Va[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ua=class extends Ha{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ia(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ra(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Pa(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ba([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ha(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wa=class extends Ua{constructor(e){super(e),this.uuid=at(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ua().fromJSON(n))}return this}};function Ga(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ka(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=$a(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ja(a,o,n,s,c,l,0),o}function Ka(e,t,n,r,i){let a;if(i===wo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=xo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=xo(i/r|0,e[i],e[i+1],a);return a&&po(a,a.next)&&(So(a),a=a.next),a}function qa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(po(n,n.next)||fo(n.prev,n,n.next)===0)){if(So(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ja(e,t,n,r,i,a,o){if(!e)return;!o&&a&&io(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Xa(e,r,i,a):Ya(e))t.push(c.i,e.i,l.i),So(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Za(qa(e),t),Ja(e,t,n,r,i,a,2)):o===2&&Qa(e,t,n,r,i,a):Ja(qa(e),t,n,r,i,a,1);break}}}function Ya(e){let t=e.prev,n=e,r=e.next;if(fo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&lo(i,s,a,c,o,l,m.x,m.y)&&fo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Xa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(fo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=oo(p,m,t,n,r),v=oo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&lo(s,u,c,d,l,f,y.x,y.y)&&fo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&lo(s,u,c,d,l,f,b.x,b.y)&&fo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&lo(s,u,c,d,l,f,y.x,y.y)&&fo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&lo(s,u,c,d,l,f,b.x,b.y)&&fo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Za(e,t){let n=e;do{let r=n.prev,i=n.next.next;!po(r,i)&&mo(r,n,n.next,i)&&vo(r,i)&&vo(i,r)&&(t.push(r.i,n.i,i.i),So(n),So(n.next),n=e=i),n=n.next}while(n!==e);return qa(n)}function Qa(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&uo(o,e)){let s=bo(o,e);o=qa(o,o.next),s=qa(s,s.next),Ja(o,t,n,r,i,a,0),Ja(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function $a(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ka(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(so(o))}i.sort(eo);for(let e=0;e<i.length;e++)n=to(i[e],n);return n}function eo(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function to(e,t){let n=no(e,t);if(!n)return t;let r=bo(n,e);return qa(r,r.next),qa(n,n.next)}function no(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(po(e,n))return n;do{if(po(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&co(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);vo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ro(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ro(e,t){return fo(e.prev,e,t.prev)<0&&fo(t.next,e,e.next)<0}function io(e,t,n,r){let i=e;do i.z===0&&(i.z=oo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ao(i)}function ao(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function oo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function so(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function co(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function lo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&co(e,t,n,r,i,a,o,s)}function uo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!_o(e,t)&&(vo(e,t)&&vo(t,e)&&yo(e,t)&&(fo(e.prev,e,t.prev)||fo(e,t.prev,t))||po(e,t)&&fo(e.prev,e,e.next)>0&&fo(t.prev,t,t.next)>0)}function fo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function po(e,t){return e.x===t.x&&e.y===t.y}function mo(e,t,n,r){let i=go(fo(e,t,n)),a=go(fo(e,t,r)),o=go(fo(n,r,e)),s=go(fo(n,r,t));return!!(i!==a&&o!==s||i===0&&ho(e,n,t)||a===0&&ho(e,r,t)||o===0&&ho(n,e,r)||s===0&&ho(n,t,r))}function ho(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function go(e){return e>0?1:e<0?-1:0}function _o(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&mo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function vo(e,t){return fo(e.prev,e,e.next)<0?fo(e,t,e.next)>=0&&fo(e,e.prev,t)>=0:fo(e,t,e.prev)<0||fo(e,e.next,t)<0}function yo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function bo(e,t){let n=Co(e.i,e.x,e.y),r=Co(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function xo(e,t,n,r){let i=Co(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function So(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Co(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var To=class{static triangulate(e,t,n=2){return Ga(e,t,n)}},Eo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Do(e),Oo(n,e);let a=e.length;t.forEach(Do);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Oo(n,t[e]);let o=To.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Do(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Oo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ko=class e extends jr{constructor(e=new Wa([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new yr(r,3)),this.setAttribute(`uv`,new yr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Ao:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Eo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Eo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=Eo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=Eo.triangulateShape(e,t)}let F=ee.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}ne(),re();function ne(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=ee[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=ee[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=ee[e];oe(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=ee[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function re(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){I(e),I(t),I(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ce(o[0]),ce(o[1]),ce(o[2])}function se(e,t,i,a){I(e),I(t),I(a),I(t),I(i),I(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ce(s[0]),ce(s[1]),ce(s[3]),ce(s[1]),ce(s[2]),ce(s[3])}function I(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ce(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return jo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Va[i.type]().fromJSON(i)),new e(r,t.options)}},Ao={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function jo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Mo=class e extends fa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},No=class e extends fa{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Po=class e extends jr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new yr(p,3)),this.setAttribute(`normal`,new yr(m,3)),this.setAttribute(`uv`,new yr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Fo=class e extends jr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new yr(s,3)),this.setAttribute(`normal`,new yr(c,3)),this.setAttribute(`uv`,new yr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Io=class e extends jr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new yr(p,3)),this.setAttribute(`normal`,new yr(m,3)),this.setAttribute(`uv`,new yr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Lo=class e extends jr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new yr(c,3)),this.setAttribute(`normal`,new yr(l,3)),this.setAttribute(`uv`,new yr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ro=class e extends jr{constructor(e=new za(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new yr(u,3)),this.setAttribute(`normal`,new yr(d,3)),this.setAttribute(`uv`,new yr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Va[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function zo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Vo(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Vo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Bo(e){let t={};for(let n=0;n<e.length;n++){let r=zo(e[n]);for(let e in r)t[e]=r[e]}return t}function Vo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ho(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Uo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Lt.workingColorSpace}var Wo={clone:zo,merge:Bo},Go=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ko=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qo=class extends Vr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Go,this.fragmentShader=Ko,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zo(e.uniforms),this.uniformsGroups=Ho(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Jt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Mt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new $t().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jo=class extends qo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Yo=class extends Vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xo=class extends Vr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new U(0xffffff),this.specular=new U(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zo=class extends Vr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qo=class extends Vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ie,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends Vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function es(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ts(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ns=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},rs=class extends ns{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pe,endingEnd:Pe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fe:i=e,o=2*t-n;break;case R:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Fe:a=e,s=2*n-t;break;case R:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},is=class extends ns{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},as=class extends ns{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},os=class extends ns{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ls(n,t,g,y,r);i[p]=ss(x,o,_,b,m)}return i}};function ss(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function cs(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ls(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ss(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=cs(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var us=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=es(t,this.TimeBufferType),this.values=es(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:es(e.times,Array),values:es(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ts(e.settings)&&(n.settings={inTangents:es(e.settings.inTangents,Array),outTangents:es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new as(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new is(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new os(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case je:t=this.InterpolantFactoryMethodDiscrete;break;case Me:t=this.InterpolantFactoryMethodLinear;break;case L:t=this.InterpolantFactoryMethodSmooth;break;case Ne:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return je;case this.InterpolantFactoryMethodLinear:return Me;case this.InterpolantFactoryMethodSmooth:return L;case this.InterpolantFactoryMethodBezier:return Ne}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ts(this.settings)&&(ds(this.settings.inTangents,e),ds(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ts(this.settings)&&(fs(this.settings.inTangents,e),fs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ge(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===L,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ts(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ds(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function fs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}us.prototype.ValueTypeName=``,us.prototype.TimeBufferType=Float32Array,us.prototype.ValueBufferType=Float32Array,us.prototype.DefaultInterpolation=Me;var ps=class extends us{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName=`bool`,ps.prototype.ValueBufferType=Array,ps.prototype.DefaultInterpolation=je,ps.prototype.InterpolantFactoryMethodLinear=void 0,ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends us{constructor(e,t,n,r){super(e,t,n,r)}};ms.prototype.ValueTypeName=`color`;var hs=class extends us{constructor(e,t,n,r){super(e,t,n,r)}};hs.prototype.ValueTypeName=`number`;var gs=class extends ns{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)kt.slerpFlat(i,0,a,c-o,a,c,s);return i}},_s=class extends us{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gs(this.times,this.values,this.getValueSize(),e)}};_s.prototype.ValueTypeName=`quaternion`,_s.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends us{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName=`string`,vs.prototype.ValueBufferType=Array,vs.prototype.DefaultInterpolation=je,vs.prototype.InterpolantFactoryMethodLinear=void 0,vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends us{constructor(e,t,n,r){super(e,t,n,r)}};ys.prototype.ValueTypeName=`vector`;var bs=class extends Dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xs=class extends bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ss=new $t,Cs=new H,ws=new H,Ts=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cs.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cs),ws.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ws),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ss.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ss,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ss)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Es=new H,Ds=new kt,Os=new H,ks=class extends Dn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ue,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Es,Ds,Os),Os.x===1&&Os.y===1&&Os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Es,Ds,Os.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Es,Ds,Os),Os.x===1&&Os.y===1&&Os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Es,Ds,Os.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},As=new H,js=new V,Ms=new V,Ns=class extends ks{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=it*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return it*2*Math.atan(Math.tan(rt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,js,Ms),t.subVectors(Ms,js)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ps=class extends ks{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fs=class extends Ts{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new Fs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ls=-90,Rs=1,zs=class extends Dn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ns(Ls,Rs,e,t);r.layers=this.layers,this.add(r);let i=new Ns(Ls,Rs,e,t);i.layers=this.layers,this.add(i);let a=new Ns(Ls,Rs,e,t);a.layers=this.layers,this.add(a);let o=new Ns(Ls,Rs,e,t);o.layers=this.layers,this.add(o);let s=new Ns(Ls,Rs,e,t);s.layers=this.layers,this.add(s);let c=new Ns(Ls,Rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Bs=class extends Ns{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Vs=`\\[\\]\\.:\\/`,Hs=RegExp(`[\\[\\]\\.:\\/]`,`g`),Us=`[^\\[\\]\\.:\\/]`,Ws=`[^`+Vs.replace(`\\.`,``)+`]`,Gs=`((?:WC+[\\/:])*)`.replace(`WC`,Us),Ks=`(WCOD+)?`.replace(`WCOD`,Ws),qs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Us),Js=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Us),Ys=RegExp(`^`+Gs+Ks+qs+Js+`$`),Xs=[`material`,`materials`,`bones`,`map`],Zs=class{constructor(e,t,n){let r=n||Qs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Hs,``)}static parseTrackName(e){let t=Ys.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Xs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qs.Composite=Zs,Qs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Qs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Qs.prototype.GetterByBindingType=[Qs.prototype._getValue_direct,Qs.prototype._getValue_array,Qs.prototype._getValue_arrayElement,Qs.prototype._getValue_toArray],Qs.prototype.SetterByBindingTypeAndVersioning=[[Qs.prototype._setValue_direct,Qs.prototype._setValue_direct_setNeedsUpdate,Qs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qs.prototype._setValue_array,Qs.prototype._setValue_array_setNeedsUpdate,Qs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qs.prototype._setValue_arrayElement,Qs.prototype._setValue_arrayElement_setNeedsUpdate,Qs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qs.prototype._setValue_fromArray,Qs.prototype._setValue_fromArray_setNeedsUpdate,Qs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function $s(e,t,n,r){let i=ec(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case re:return Math.max(e,16)*Math.max(t,8)/4;case F:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case we:case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16;case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ec(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function tc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function nc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var rc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},ic={basic:{uniforms:Bo([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:rc.meshbasic_vert,fragmentShader:rc.meshbasic_frag},lambert:{uniforms:Bo([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:rc.meshlambert_vert,fragmentShader:rc.meshlambert_frag},phong:{uniforms:Bo([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rc.meshphong_vert,fragmentShader:rc.meshphong_frag},standard:{uniforms:Bo([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rc.meshphysical_vert,fragmentShader:rc.meshphysical_frag},toon:{uniforms:Bo([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:rc.meshtoon_vert,fragmentShader:rc.meshtoon_frag},matcap:{uniforms:Bo([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:rc.meshmatcap_vert,fragmentShader:rc.meshmatcap_frag},points:{uniforms:Bo([G.points,G.fog]),vertexShader:rc.points_vert,fragmentShader:rc.points_frag},dashed:{uniforms:Bo([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rc.linedashed_vert,fragmentShader:rc.linedashed_frag},depth:{uniforms:Bo([G.common,G.displacementmap]),vertexShader:rc.depth_vert,fragmentShader:rc.depth_frag},normal:{uniforms:Bo([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:rc.meshnormal_vert,fragmentShader:rc.meshnormal_frag},sprite:{uniforms:Bo([G.sprite,G.fog]),vertexShader:rc.sprite_vert,fragmentShader:rc.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rc.background_vert,fragmentShader:rc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:rc.backgroundCube_vert,fragmentShader:rc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rc.cube_vert,fragmentShader:rc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rc.equirect_vert,fragmentShader:rc.equirect_frag},distance:{uniforms:Bo([G.common,G.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rc.distance_vert,fragmentShader:rc.distance_frag},shadow:{uniforms:Bo([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:rc.shadow_vert,fragmentShader:rc.shadow_frag}};ic.physical={uniforms:Bo([ic.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:rc.meshphysical_vert,fragmentShader:rc.meshphysical_frag};var ac={r:0,b:0,g:0},oc=new $t,sc=new Mt;sc.set(-1,0,0,0,1,0,0,0,1);function cc(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new ua(1,1,1),new qo({name:`BackgroundCubeMaterial`,uniforms:zo(ic.backgroundCube.uniforms),vertexShader:ic.backgroundCube.vertexShader,fragmentShader:ic.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(oc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sc),l.material.toneMapped=Lt.getTransfer(i.colorSpace)!==Be,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new Po(2,2),new qo({name:`BackgroundMaterial`,uniforms:zo(ic.background.uniforms),vertexShader:ic.background.vertexShader,fragmentShader:ic.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(i.colorSpace)!==Be,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ac,Uo(e)),n.buffers.color.setClear(ac.r,ac.g,ac.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function lc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function uc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function dc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function fc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new zr,s=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var pc=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new aa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ua(5,5,5),i=new qo({name:`CubemapFromEquirect`,uniforms:zo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new zs(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},mc=256,hc=3,gc=20,_c=256,vc=16,yc=3,bc=new H,xc=new U,Sc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zs(1,10,null),this._boxMesh=new W(new ua(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=bc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(xc));let h=new zs(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mc,Ct(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?mc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cc(e,!1,!1),n=Math.log2(e)-hc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Oc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tc(),this._integrationMaterial=Ec());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/vc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-yc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_c*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Cc(e,t,n){return new pc(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:Re,depthBuffer:n})}function wc(e,t,n){return new qo({name:e,uniforms:t,vertexShader:rc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Tc(){return wc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_c}u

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
	`)}function Ec(){return wc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vc}},`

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
	`)}function Dc(){return wc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gc}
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
	`)}function Oc(){return wc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function kc(){return wc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ac(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new pc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Sc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Sc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function jc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ze(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Mc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?vr:_r)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Nc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Pc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Fc(e,t,n){let r=new WeakMap,i=new Jt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Zt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ic(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Lc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Rc(e,t,n,r,i,a){let o=new Xt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new jr;u.setAttribute(`position`,new yr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new yr([0,2,0,0,2,0],2));let d=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new Ps(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Xt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Xt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sa(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Lt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Lc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var zc=new qt,Bc=new sa(1,1),Vc=new ca(1),Hc=new Zt,Uc=new Qt,Wc=new aa,Gc=[],Kc=[],qc=new Float32Array(16),Jc=new Float32Array(9),Yc=new Float32Array(4);function Xc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Gc[i];if(a===void 0&&(a=new Float32Array(i),Gc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Zc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Qc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function $c(e,t){let n=Kc[t];n===void 0&&(n=new Int32Array(t),Kc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function el(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zc(n,t))return;e.uniform2fv(this.addr,t),Qc(n,t)}}function nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Zc(n,t))return;e.uniform3fv(this.addr,t),Qc(n,t)}}function rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zc(n,t))return;e.uniform4fv(this.addr,t),Qc(n,t)}}function il(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Zc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Qc(n,t)}else{if(Zc(n,r))return;Yc.set(r),e.uniformMatrix2fv(this.addr,!1,Yc),Qc(n,r)}}function al(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Zc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Qc(n,t)}else{if(Zc(n,r))return;Jc.set(r),e.uniformMatrix3fv(this.addr,!1,Jc),Qc(n,r)}}function ol(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Zc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Qc(n,t)}else{if(Zc(n,r))return;qc.set(r),e.uniformMatrix4fv(this.addr,!1,qc),Qc(n,r)}}function sl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zc(n,t))return;e.uniform2iv(this.addr,t),Qc(n,t)}}function ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Zc(n,t))return;e.uniform3iv(this.addr,t),Qc(n,t)}}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zc(n,t))return;e.uniform4iv(this.addr,t),Qc(n,t)}}function dl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zc(n,t))return;e.uniform2uiv(this.addr,t),Qc(n,t)}}function pl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Zc(n,t))return;e.uniform3uiv(this.addr,t),Qc(n,t)}}function ml(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zc(n,t))return;e.uniform4uiv(this.addr,t),Qc(n,t)}}function hl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function gl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?hl(Bc):zc,n.setTexture2D(t||a,i)}function _l(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Uc,i)}function vl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?hl(Vc):Wc,n.setTextureCube(t||a,i)}function yl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Hc,i)}function bl(e){switch(e){case 5126:return el;case 35664:return tl;case 35665:return nl;case 35666:return rl;case 35674:return il;case 35675:return al;case 35676:return ol;case 5124:case 35670:return sl;case 35667:case 35671:return cl;case 35668:case 35672:return ll;case 35669:case 35673:return ul;case 5125:return dl;case 36294:return fl;case 36295:return pl;case 36296:return ml;case 35678:case 36198:case 36298:case 36306:case 35682:return gl;case 35679:case 36299:case 36307:return _l;case 35680:case 36300:case 36308:case 36293:return vl;case 36289:case 36303:case 36311:case 36292:return yl}}function xl(e,t){e.uniform1fv(this.addr,t)}function Sl(e,t){let n=Xc(t,this.size,2);e.uniform2fv(this.addr,n)}function Cl(e,t){let n=Xc(t,this.size,3);e.uniform3fv(this.addr,n)}function wl(e,t){let n=Xc(t,this.size,4);e.uniform4fv(this.addr,n)}function Tl(e,t){let n=Xc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function El(e,t){let n=Xc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Dl(e,t){let n=Xc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ol(e,t){e.uniform1iv(this.addr,t)}function kl(e,t){e.uniform2iv(this.addr,t)}function Al(e,t){e.uniform3iv(this.addr,t)}function jl(e,t){e.uniform4iv(this.addr,t)}function Ml(e,t){e.uniform1uiv(this.addr,t)}function Nl(e,t){e.uniform2uiv(this.addr,t)}function Pl(e,t){e.uniform3uiv(this.addr,t)}function Fl(e,t){e.uniform4uiv(this.addr,t)}function Il(e,t,n){let r=this.cache,i=t.length,a=$c(n,i);Zc(r,a)||(e.uniform1iv(this.addr,a),Qc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?hl(Bc):zc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ll(e,t,n){let r=this.cache,i=t.length,a=$c(n,i);Zc(r,a)||(e.uniform1iv(this.addr,a),Qc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Uc,a[e])}function Rl(e,t,n){let r=this.cache,i=t.length,a=$c(n,i);Zc(r,a)||(e.uniform1iv(this.addr,a),Qc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?hl(Vc):Wc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function zl(e,t,n){let r=this.cache,i=t.length,a=$c(n,i);Zc(r,a)||(e.uniform1iv(this.addr,a),Qc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Hc,a[e])}function Bl(e){switch(e){case 5126:return xl;case 35664:return Sl;case 35665:return Cl;case 35666:return wl;case 35674:return Tl;case 35675:return El;case 35676:return Dl;case 5124:case 35670:return Ol;case 35667:case 35671:return kl;case 35668:case 35672:return Al;case 35669:case 35673:return jl;case 5125:return Ml;case 36294:return Nl;case 36295:return Pl;case 36296:return Fl;case 35678:case 36198:case 36298:case 36306:case 35682:return Il;case 35679:case 36299:case 36307:return Ll;case 35680:case 36300:case 36308:case 36293:return Rl;case 36289:case 36303:case 36311:case 36292:return zl}}var Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bl(t.type)}},Hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bl(t.type)}},Ul=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function Gl(e,t){e.seq.push(t),e.map[t.id]=t}function Kl(e,t,n){let r=e.name,i=r.length;for(Wl.lastIndex=0;;){let a=Wl.exec(r),o=Wl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Gl(n,l===void 0?new Vl(s,e,t):new Hl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ul(s),Gl(n,e)),n=e}}}var ql=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Kl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Jl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Yl=37297,Xl=0;function Zl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ql=new Mt;function $l(e){Lt._getMatrix(Ql,Lt.workingColorSpace,e);let t=`mat3( ${Ql.elements.map(e=>e.toFixed(4))} )`;switch(Lt.getTransfer(e)){case ze:return[t,`LinearTransferOETF`];case Be:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function eu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Zl(e.getShaderSource(t),r)}return i}function tu(e,t){let n=$l(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var nu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ru(e,t){let n=nu[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var iu=new H;function au(){return Lt.getLuminanceCoefficients(iu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${iu.x.toFixed(4)}, ${iu.y.toFixed(4)}, ${iu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ou(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(lu).join(`
`)}function su(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function cu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function lu(e){return e!==``}function uu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function du(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fu=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(e){return e.replace(fu,mu)}function mu(e,t){let n=rc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return pu(n)}var hu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gu(e){return e.replace(hu,_u)}function _u(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function vu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var yu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function bu(e){return yu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var xu={302:`ENVMAP_MODE_REFRACTION`};function Su(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:xu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Cu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function wu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Cu[e.combine]||`ENVMAP_BLENDING_NONE`}function Tu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=bu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Su(n),d=wu(n),f=ou(n),p=su(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(lu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(lu).join(`
`),g.length>0&&(g+=`
`)):(h=[vu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(lu).join(`
`),g=[vu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:rc.tonemapping_pars_fragment,n.toneMapping===0?``:ru(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,rc.colorspace_pars_fragment,tu(`linearToOutputTexel`,n.outputColorSpace),au(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(lu).join(`
`)),o=pu(o),o=uu(o,n),o=du(o,n),s=pu(s),s=uu(s,n),s=du(s,n),o=gu(o),s=gu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Jl(i,i.VERTEX_SHADER,v),x=Jl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=eu(i,b,`vertex`),n=eu(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ql(i,m),w=cu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Yl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Xl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Eu=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ou(e),t.set(e,n)),n}},Ou=class{constructor(e){this.id=Eu++,this.code=e,this.usedTimes=0}};function ku(e){return e===1030||e===37490||e===36285}function Au(e,t,n,r,i,a){let o=new dn,s=new Du,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ic[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,F=!!b,te=F&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,I=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,De=!!i.specularColorMap,Oe=!!i.specularIntensityMap,ke=ge&&!!i.transmissionMap,Ae=ge&&!!i.thicknessMap,je=!!i.gradientMap,Me=!!i.alphaMap,L=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let R=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:te,envMapMaxLod:te?R.length-1:null,envMapSize:te?R[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&ku(i.normalMap.format),metalnessMap:I,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:De,specularIntensityMap:Oe,transmission:ge,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:L,alphaHash:Ne,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:Oe&&p(i.specularIntensityMap.channel),transmissionMapUv:ke&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Me),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Lt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ic[t];n=Wo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Tu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ju(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Mu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Nu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Pu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Mu),r.length>1&&r.sort(t||Nu),i.length>1&&i.sort(t||Nu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Fu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Pu,e.set(t,[i])):n>=r.length?(i=new Pu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Iu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new U};break;case`SpotLight`:n={position:new H,direction:new H,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function Lu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ru=0;function zu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Bu(e){let t=new Iu,n=Lu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new $t,o=new $t;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(zu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ru++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Vu(e){let t=new Bu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Hu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Vu(e),t.set(n,[a])):r>=i.length?(a=new Vu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Uu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wu=`uniform sampler2D shadow_pass;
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
}`,Gu=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Ku=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],qu=new $t,Ju=new H,Yu=new H;function Xu(e,t,n){let i=new Ii,a=new V,s=new V,c=new Jt,l=new Qo,u=new $o,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new qo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:Uu,fragmentShader:Wu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new jr;y.setAttribute(`position`,new gr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new W(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Xt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new sa(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new pc(a.x),p.map.depthTexture=new ca(a.x,m)):(p.map=new Xt(a.x,a.y),p.map.depthTexture=new sa(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ju.setFromMatrixPosition(d.matrixWorld),e.position.copy(Ju),Yu.copy(e.position),Yu.add(Gu[t]),e.up.copy(Ku[t]),e.lookAt(Yu),e.updateMatrixWorld(),n.makeTranslation(-Ju.x,-Ju.y,-Ju.z),qu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(qu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Xt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Zu(e,t){function n(){let t=!1,n=new Jt,r=null,i=new Jt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=$e[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let F=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Jt().fromArray(ne),ae=new Jt().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),I(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),I(e.CULL_FACE),me(0);function I(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(I(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?ce(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?ce(e.CULL_FACE):(I(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function be(t){t?I(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function Se(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function Ce(){let t=te[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function L(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function R(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Le(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:I,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:Me,texImage3D:L,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:Ae,texStorage3D:je,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:Fe,viewport:R,reset:Re}}function Qu(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ke(`canvas`)}function O(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function j(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function M(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?ze:Lt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function N(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),F(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),F(e),se(e)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&oe(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function oe(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function se(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&re(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let I=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(e,t){let n=f.get(e);if(e.isVideoTexture&&De(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ue(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?ye(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let de={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},fe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},pe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function me(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,de[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,de[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,de[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,fe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,fe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,pe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function he(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,te),ee(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ce(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&oe(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ge(r.start,t.width,4),c=ge(n.start,t.width,4);r.start<=o+1&&s===c&&ge(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ve(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=he(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Lt.getPrimaries(Lt.workingColorSpace),n=t.colorSpace===``?null:Lt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Oe(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=M(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);me(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=P(t,e);if(t.isDepthTexture)u=N(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&_e(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=$s(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=$s(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=ke(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=ke(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n){if(t.image.length!==6)return;let r=he(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Lt.getPrimaries(Lt.workingColorSpace),o=t.colorSpace===``?null:Lt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Oe(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=M(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=P(t,h);me(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=N(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=ke(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=M(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Te(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function xe(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=N(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Ee(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Te(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Te(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=M(i.internalFormat,a,o,i.normalized,i.colorSpace);Ee(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Te(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Te(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Se(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ue(t.depthTexture,0):le(t.depthTexture,0);let o=i.__webglTexture,s=Te(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Se(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Se(t.__webglFramebuffer[0],e,0):Se(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),xe(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),xe(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(p.maxSamples,e.samples)}function Ee(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function De(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Lt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=I;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),I+=1,e},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(e){I=e},this.setTexture2D=le,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ve(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ve(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=ue,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&be(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ce(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ne),ee(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Ee(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=M(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Te(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),xe(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),me(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)be(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else be(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),me(o,r),be(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),me(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)be(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else be(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ce(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Ee(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(we.length=0,we.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&we.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,we))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function $u(e,t){function n(n,r=``){let i,a=Lt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ed=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,td=`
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

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new la(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qo({vertexShader:ed,fragmentShader:td,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new Po(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rd=class extends et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new nd,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new V,k=null,A=null,j=new Ns;j.viewport=new Jt;let M=new Ns;M.viewport=new Jt;let N=[j,M],P=new Bs,ee=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getHandSpace()};function te(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ee=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Xt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new sa(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Xt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,F=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ie(P,i);for(let e=0;e<a.length;e++)ie(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,P,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=it*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let oe=null;function se(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new Ns,o.layers.enable(n),o.viewport=new Jt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new la,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let I=new tc;I.setAnimationLoop(se),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},id=new $t,ad=new Mt;ad.set(-1,0,0,0,1,0,0,0,1);function od(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Uo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(id.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ad),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function sd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var cd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ld=null;function ud(){return ld===null&&(ld=new Ci(cd,16,16,k,g),ld.name=`DFG_LUT`,ld.minFilter=o,ld.magFilter=o,ld.wrapS=t,ld.wrapT=t,ld.generateMipmaps=!1,ld.needsUpdate=!0),ld}var dd=class{constructor(e={}){let{canvas:t=qe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([j,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,M=null,N=[],P=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=Le;let oe=0,se=0,I=null,ce=-1,le=null,ue=new Jt,de=new Jt,fe=null,pe=new U(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new Jt(0,0,he,ge),xe=new Jt(0,0,he,ge),Se=!1,Ce=new Ii,we=new Ri,Te=!1,Ee=!1,De=new $t,Oe=new H,ke=new Jt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Me(){return I===null?_e:1}let L=n;function Ne(e,n){return t.getContext(e,n)}let Pe,Fe,R,Ie,Re,ze,Be,Ve,He,We,Ge,Ke,Je,Xe,Ze,$e,et,tt,nt,rt,it,at,ot;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),L===null){let t=`webgl2`;if(L=Ne(t,e),L===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),B(`WebGLRenderer: `+e.message),e}function st(){Pe=new jc(L),Pe.init(),it=new $u(L,Pe),Fe=new dc(L,Pe,e,it),R=new Zu(L,Pe),Fe.reversedDepthBuffer&&h&&R.buffers.depth.setReversed(!0),re=L.createFramebuffer(),ie=L.createFramebuffer(),ae=L.createFramebuffer(),Ie=new Pc(L),Re=new ju,ze=new Qu(L,Pe,R,Re,Fe,it,Ie),Be=new Ac(F),Ve=new nc(L),at=new lc(L,Ve),He=new Mc(L,Ve,Ie,at),We=new Ic(L,He,Ve,at,Ie),tt=new Fc(L,Fe,ze),Ze=new fc(Re),Ge=new Au(F,Be,Pe,Fe,at,Ze),Ke=new od(F,Re),Je=new Fu,Xe=new Hu(Pe),et=new cc(F,Be,R,We,x,s),$e=new Xu(F,We,Fe),ot=new sd(L,Ie,Fe,R),nt=new uc(L,Pe,Ie),rt=new Nc(L,Pe,Ie),Ie.programs=Ge.programs,F.capabilities=Fe,F.extensions=Pe,F.properties=Re,F.renderLists=Je,F.shadowMap=$e,F.state=R,F.info=Ie}S!==1009&&(ee=new Rc(S,t.width,t.height,o,r,i));let ct=new rd(F,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){ct.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(ue.copy(be).multiplyScalar(Me()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=C.has(t)}if(e){let e=I.texture.type,t=w.has(e),n=et.getClearColor(),r=et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,L.clearBufferuiv(L.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferiv(L.COLOR,0,E))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),et.dispose(),Je.dispose(),Xe.dispose(),ze.dispose(),Re.dispose(),Be.dispose(),We.dispose(),He.dispose(),at.dispose(),ot.dispose(),Ge.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,vt),ct.removeEventListener(`sessionend`,yt),bt.stop()};function lt(e){e.preventDefault(),Ye(`WebGLRenderer: Context Lost.`),te=!0}function ut(){Ye(`WebGLRenderer: Context Restored.`),te=!1;let e=Ie.autoReset,t=$e.enabled,n=$e.autoUpdate,r=$e.needsUpdate,i=$e.type;st(),Ie.autoReset=e,$e.enabled=t,$e.autoUpdate=n,$e.needsUpdate=r,$e.type=i}function dt(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){mt(e),Re.remove(e)}function mt(e){let t=Re.get(e).programs;t!==void 0&&(t.forEach(function(e){Ge.releaseProgram(e)}),e.isShaderMaterial&&Ge.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ae);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=At(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;at.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=Ve.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Me()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Me()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=Re.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),Te===!0&&Ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Dt(e,t,r),e.side=0,e.needsUpdate=!0,Dt(e,t,r),e.side=2):Dt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),M=Xe.get(n),M.init(t),P.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),ne!==null&&ne.updateLights(M.state.lightsArray),Ee=this.localClippingEnabled,Te=Ze.init(this.clippingPlanes,Ee),Te===!0&&Ze.setGlobalState(this.clippingPlanes,t),ne!==null&&$e.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),M=P.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Re.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(e){gt&&gt(e)}function vt(){bt.stop()}function yt(){bt.start()}let bt=new tc;bt.setAnimationLoop(_t),typeof self<`u`&&bt.setContext(self),this.setAnimationLoop=function(e){gt=e,ct.setAnimationLoop(e),e===null?bt.stop():bt.start()},ct.addEventListener(`sessionstart`,vt),ct.addEventListener(`sessionend`,yt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=ee!==null&&(I===null||n)&&ee.begin(F,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,I),M=Xe.get(e,P.length),M.init(t),M.state.textureUnits=ze.getTextureUnits(),P.push(M),De.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(De,Ue,t.reversedDepth),Ee=this.localClippingEnabled,Te=Ze.init(this.clippingPlanes,Ee),k=Je.get(e,N.length),k.init(),N.push(k),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&xt(e,t,-1/0,F.sortObjects)}xt(e,t,0,F.sortObjects),k.finish(),ne!==null&&ne.updateLights(M.state.lightsArray),F.sortObjects===!0&&k.sort(ve,ye),je=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,je&&et.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Ze.beginShadows();let i=M.state.shadowsArray;if($e.render(i,e,t),Te===!0&&Ze.endShadows(),(r&&ee.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Ct(n,r,e,i[t]);je&&et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];St(k,e,n,n.viewport)}}else r.length>0&&Ct(n,r,e,t),je&&et.render(e),St(k,e,t)}I!==null&&se===0&&(ze.updateMultisampleRenderTarget(I),ze.updateRenderTargetMipmap(I)),r&&ee.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),at.resetDefaultState(),ce=-1,le=null,P.pop(),P.length>0?(M=P[P.length-1],ze.setTextureUnits(M.state.textureUnits),Te===!0&&Ze.setGlobalState(F.clippingPlanes,M.state.camera)):M=null,N.pop(),k=N.length>0?N[N.length-1]:null,ne!==null&&ne.renderEnd()};function xt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ke.setFromMatrixPosition(e.matrixWorld).applyMatrix4(De);let i=We.update(e),a=e.material;a.visible&&k.push(e,i,a,n,ke.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=We.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ke.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ke.copy(e.boundingSphere.center)),ke.applyMatrix4(e.matrixWorld).applyMatrix4(De)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,ke.z,s,t)}}else a.visible&&k.push(e,i,a,n,ke.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xt(i[e],t,n,r)}function St(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),Te===!0&&Ze.setGlobalState(F.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&wt(i,t,n),a.length>0&&wt(a,t,n),o.length>0&&wt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=Pe.has(`EXT_color_buffer_half_float`)||Pe.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new Xt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Fe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(pe),me=F.getClearAlpha(),me<1&&F.setClearColor(0xffffff,.5),F.clear(),je&&et.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),Te===!0&&Ze.setGlobalState(F.clippingPlanes,r),wt(e,n,r),ze.updateMultisampleRenderTarget(a),ze.updateRenderTargetMipmap(a),Pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ze.updateMultisampleRenderTarget(a),ze.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(pe,me),p!==void 0&&(r.viewport=p),F.toneMapping=f}function wt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tt(o,t,n,s,l,c)}}function Tt(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Et(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Dt(e,t,n){t.isScene!==!0&&(t=Ae);let r=Re.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ge.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ge.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return kt(e,s),d}else s.uniforms=Ge.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,F),d=Ge.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ze.uniform),kt(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Et(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ot(e,t,n,r,i){let a=Re.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Dt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function V(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ql.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function kt(e,t){let n=Re.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function At(e,t,n,r,i){t.isScene!==!0&&(t=Ae),ze.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?F.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Lt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Re.get(r),y=M.state.lights;if(Te===!0&&(Ee===!0||e!==le)){let t=e===le&&r.id===ce;Ze.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ze.numPlanes||v.numIntersection!==Ze.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Et(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Ot(r,t,i,s,h):Dt(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(R.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ce&&(ce=r.id,w=!0),C||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(L,`projectionMatrix`,e.projectionMatrix),E.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(L,Oe.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&E.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(L,`sunShadowMap`,y.state.sunShadowMap,ze),y.state.directionalShadowMap.length>0&&E.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,ze),y.state.spotShadowMap.length>0&&E.setValue(L,`spotShadowMap`,y.state.spotShadowMap,ze),y.state.pointShadowMap.length>0&&E.setValue(L,`pointShadowMap`,y.state.pointShadowMap,ze)),i.isSkinnedMesh){E.setOptional(L,i,`bindMatrix`),E.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(L,`boneTexture`,e.boneTexture,ze))}i.isBatchedMesh&&(E.setOptional(L,i,`batchingTexture`),E.setValue(L,`batchingTexture`,i._matricesTexture,ze),E.setOptional(L,i,`batchingIdTexture`),E.setValue(L,`batchingIdTexture`,i._indirectTexture,ze),E.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(L,`batchingColorTexture`,i._colorsTexture,ze));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=ud()),w){if(E.setValue(L,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&jt(O,T),a&&r.fog===!0&&Ke.refreshFogUniforms(O,a),Ke.refreshMaterialUniforms(O,r,_e,ge,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}ql.upload(L,V(v),O,ze)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ql.upload(L,V(v),O,ze),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(L,`center`,i.center),E.setValue(L,`modelViewMatrix`,i.modelViewMatrix),E.setValue(L,`normalMatrix`,i.normalMatrix),E.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ot.update(n,S),ot.bind(n,S)}}return S}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=Re.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Re.get(e.texture).__webglTexture=t,Re.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Re.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=Re.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)ze.setupRenderTarget(e);else if(o.__hasExternalTextures)ze.rebindTextures(e,Re.get(e.texture).__webglTexture,Re.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Re.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ze.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Re.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ze.useMultisampledRTT(e)===!1?Re.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).floor(),de.copy(xe).multiplyScalar(_e).floor(),fe=Se;if(n!==0&&(r=re),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(fe),i){let r=Re.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Re.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Re.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function Nt(e){let t=Re.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Re.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Nt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,it.convert(c),it.convert(l),a)}finally{let e=I===null?null:Re.get(I).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Re.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=Nt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=I===null?null:Re.get(I).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Qe(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ze.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(ze.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ze.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(ze.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Re.get(e),r=Re.get(t),h=Re.get(n.__renderTarget),g=Re.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Re.has(e)){let n=Re.get(e),r=Re.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ie),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){Re.get(e).__webglFramebuffer===void 0&&ze.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ze.setTextureCube(e,0):e.isData3DTexture?ze.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ze.setTexture2DArray(e,0):ze.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){oe=0,se=0,I=null,R.reset(),at.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ue}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}},fd=[{id:`shinmiju`,name:`신미주 정류장`,shortName:`신미주`,fullName:`신미주아파트 정류장`,subtitle:`동탄기흥로 · 744m`,storageKey:`dongtanRouteBest`,gate:656,finish:744,duration:85,startNotice:`85초 안에 3학년 2반으로!`,classroom:{room:`3학년 2반`,short:`3-2`,otherRoom:`3학년 3반`,side:1,hallRooms:[[`교무실`,`보건실`],[`도서실`,`음악실`],[`3학년 1반`,`3학년 4반`]]},hallway:{entry:684,start:694,end:744},character:{id:`shinmiju`,name:`하니`,color:`#ff4f64`,accent:`#ffe07d`,tag:`고등어태비 가방`},obstaclePools:{main:[`C`,`B`,`D`,`W`,`B`,`D`],tall:[`X`],park:[`P`,`W`,`C`,`W`],shops:[`D`,`C`,`W`,`D`]},turns:[[5,13,-12],[17,27,12],[73,102,84],[313,341,-89],[427,526,-23],[565,613,26],[632,651,-88]],branches:[{id:`park`,start:360,end:490,name:`공원 산책길`,main:`대로변 인도`,mainHint:`넓고 안전`,altHint:`좁지만 빠름 ⚡`,paceFactor:.85,offset:-12.4,transition:25,style:`park`},{id:`shops`,start:537,end:628,name:`신미주 상가길`,main:`학교 앞 인도`,mainHint:`넓고 안전`,altHint:`신호 패스 · 빠름 ⚡`,paceFactor:.85,offset:-6.65,transition:21,style:`shops`,driveway:{start:572,end:595,s:593}}],signals:[{id:`junction`,stop:319.5,curb:321,clear:347,offset:.9,label:`이산중학교 앞 횡단보도`},{id:`school`,stop:587.25,curb:588,clear:599,offset:2.4,onlyMain:!0,label:`학교 앞 횡단보도`}],corners:[{s:76,label:`골목길 모퉁이`},{s:636,label:`학교 앞 코너`}],blindSpots:[[106,-1.48],[268,-1.48]],encounters:[{kind:`dog`,s:30,range:17,x:3.3,toX:-3.5,speed:2.5},{kind:`bike`,s:111,range:21,x:-.85,toX:-1.35,speed:4,forward:-1},{kind:`smombie`,s:152,range:20,x:.65,toX:.65,speed:2.1,forward:-1},{kind:`scooter`,s:188,range:18,x:2.3,toX:-2.75,speed:2.6},{kind:`dog`,s:242,range:16,x:-3.5,toX:3.9,speed:2.75},{kind:`bike`,s:294,range:21,x:.86,toX:1.35,speed:3.9,forward:-1},{kind:`bike`,s:402,range:19,x:-.75,toX:-1.25,speed:3.75,forward:-1,main:`park`},{kind:`smombie`,s:448,range:20,x:-.55,toX:-.55,speed:2.1,forward:-1,main:`park`},{kind:`scooter`,s:463,range:21,x:.55,toX:1.3,speed:4.3,forward:-1,main:`park`},{kind:`dog`,s:405,range:19,x:-3.4,toX:3.6,speed:2.6,branch:`park`},{kind:`dog`,s:446,range:17,x:3.5,toX:-3.2,speed:2.6,branch:`park`},{kind:`bike`,s:478,range:14,x:.24,toX:1.38,speed:3.35,forward:-1,branch:`park`},{kind:`scooter`,s:513,range:19,x:-.75,toX:-1.65,speed:4,forward:-1},{kind:`dog`,s:565,range:17,x:-3.4,toX:3.65,speed:2.6,main:`shops`},{kind:`scooter`,s:566,range:17,x:.72,toX:1.1,speed:3.35,forward:-1,branch:`shops`},{kind:`car`,s:593,range:24,x:-9.2,toX:13.25,speed:4.2,branch:`shops`},{kind:`bike`,s:619,range:18,x:-.45,toX:-1.25,speed:3.65,forward:-1,main:`shops`}],roadwork:[[17,`C`,0],[44,`robot`,.2],[58,`W`,-.6],[70,`C`,0],[117,`X`,1.42],[133,`U`,0],[145,`W`,-.78],[157,`B`,.25],[171,`D`,.15],[206,`sprinkler`,-.3],[224,`B`,.1],[257,`D`,-.25],[278,`B`,.06],[304,`W`,.28],[372,`W`,1.05,`main`,`park`],[391,`B`,.18,`main`,`park`],[422,`C`,.2,`main`,`park`],[438,`D`,.3,`main`,`park`],[472,`W`,-.17,`main`,`park`],[394,`P`,.12,`branch`,`park`],[410,`G`,0,`branch`,`park`],[425,`W`,.36,`branch`,`park`],[462,`W`,-.95,`branch`,`park`],[505,`B`,.16],[525,`W`,.32],[556,`D`,.2,`main`,`shops`],[577,`B`,.18,`main`,`shops`],[609,`C`,.25,`main`,`shops`],[551,`D`,1.08,`branch`,`shops`],[564,`U`,0,`branch`,`shops`],[572,`W`,-.43,`branch`,`shops`],[611,`D`,-1.28,`branch`,`shops`],[631,`W`,.48],[670,`ball`,-.2],[702,`M`,.25],[720,`T`,-.35],[735,`M`,.2]],pickups:[[8,1.34],[33,-1.2],[63,1.5],[88,.8],[125,.83],[148,1.54],[177,.95],[198,-1.25],[227,-.95],[247,1.44],[269,.78],[310,.85],[348,1.2],[382,.75,`main`,`park`],[430,-1.34,`main`,`park`],[457,.82,`main`,`park`],[480,-1.46,`main`,`park`],[384,-1.25,`branch`,`park`],[409,1.33,`branch`,`park`],[430,-1.4,`branch`,`park`],[460,1.43,`branch`,`park`],[495,1.1],[517,-1.33],[552,1.13,`main`,`shops`],[573,-1.26,`main`,`shops`],[604,.82,`main`,`shops`],[558,-.85,`branch`,`shops`],[578,1.26,`branch`,`shops`],[609,1.13,`branch`,`shops`],[637,-1.18],[662,1.1],[692,-1.05],[720,1]],places:[[25,`신미주아파트`],[89,`동탄기흥로`],[217,`동탄기흥로353번길`],[274,`동탄유치원`],[335,`동탄6동 행정복지센터`],[433,`이산중학교`],[590,`동탄감배산로`],[658,`동탄초등학교 정문`],[684,`동탄초 운동장`],[694,`중앙현관 · 신발장`],[1/0,`1층 복도 · 3학년 2반 찾기`]]},{id:`thesharp`,name:`더샵·행복주택`,shortName:`더샵·행복`,fullName:`더샵센트럴시티2·행복주택 정류장`,subtitle:`오산리천2교 · 564m`,storageKey:`dongtanRouteBest_thesharp`,gate:476,finish:564,duration:66,startNotice:`66초 안에 3학년 4반으로!`,classroom:{room:`3학년 4반`,short:`3-4`,otherRoom:`3학년 3반`,side:-1,hallRooms:[[`교무실`,`보건실`],[`도서실`,`음악실`],[`3학년 1반`,`3학년 2반`]]},hallway:{entry:504,start:514,end:564},character:{id:`thesharp`,name:`서연`,color:`#28b8a8`,accent:`#ff7386`,tag:`민트 자켓`},obstaclePools:{main:[`P`,`W`,`C`,`P`,`W`,`B`],tall:[`S`,`S`,`X`],stream:[`P`,`W`,`P`,`W`,`C`],plaza:[`S`,`P`,`W`,`S`,`D`]},turns:[[120,148,96],[286,298,-63.37],[306,318,63.37],[428,454,86]],branches:[{id:`stream`,start:164,end:266,name:`오산리천 산책길`,main:`대로변 인도`,mainHint:`넓고 안전`,altHint:`좁지만 빠름 ⚡`,paceFactor:.85,offset:9.8,transition:22,style:`park`},{id:`plaza`,start:332,end:414,name:`더샵 상가길`,main:`학교 앞 인도`,mainHint:`넓고 안전`,altHint:`좁지만 빠름 ⚡`,paceFactor:.85,offset:-6.8,transition:19,style:`shops`,driveway:{start:356,end:382,s:376}}],signals:[{id:`inseong`,stop:286,curb:287,clear:317,offset:1.2,poleSide:-1,label:`인성유치원 앞 횡단보도`},{id:`school_south`,stop:427,curb:428,clear:454,offset:3.1,poleSide:1,label:`동탄초 정문 횡단보도`}],corners:[{s:121,label:`다리 끝 모퉁이`},{s:467,label:`교문 앞 코너`}],blindSpots:[[73,-1.48],[241,-1.48,`main`,`stream`]],encounters:[{kind:`dog`,s:34,range:17,x:3.3,toX:-3.4,speed:2.5},{kind:`bike`,s:98,range:20,x:-.75,toX:-1.35,speed:3.85,forward:-1},{kind:`smombie`,s:109,range:20,x:.65,toX:.65,speed:2.1,forward:-1},{kind:`dog`,s:152,range:17,x:3.1,toX:-3.3,speed:2.6},{kind:`bike`,s:198,range:19,x:-.7,toX:-1.3,speed:3.7,forward:-1,main:`stream`},{kind:`scooter`,s:242,range:20,x:.65,toX:1.35,speed:4.1,forward:-1,main:`stream`},{kind:`dog`,s:196,range:18,x:3.4,toX:-3.4,speed:2.55,branch:`stream`},{kind:`dog`,s:234,range:17,x:-3.3,toX:3.5,speed:2.6,branch:`stream`},{kind:`dog`,s:256,range:15,x:3.3,toX:-3.4,speed:2.5,branch:`stream`},{kind:`dog`,s:356,range:17,x:-3.3,toX:3.5,speed:2.55,main:`plaza`},{kind:`smombie`,s:386,range:20,x:-.55,toX:-.55,speed:2.1,forward:-1,main:`plaza`},{kind:`scooter`,s:358,range:17,x:.7,toX:1.15,speed:3.35,forward:-1,branch:`plaza`},{kind:`car`,s:376,range:24,x:-9.2,toX:13.75,speed:4.2,branch:`plaza`},{kind:`bike`,s:404,range:18,x:-.5,toX:-1.2,speed:3.6,forward:-1,main:`plaza`}],roadwork:[[18,`P`,0],[46,`S`,.95],[62,`robot`,-.2],[82,`W`,.12],[98,`U`,0],[112,`S`,-.95],[134,`sprinkler`,.25],[158,`W`,.25],[182,`P`,.15,`main`,`stream`],[212,`W`,-.1,`main`,`stream`],[230,`S`,.95,`main`,`stream`],[254,`P`,.2,`main`,`stream`],[186,`P`,.15,`branch`,`stream`],[202,`G`,0,`branch`,`stream`],[218,`W`,-.35,`branch`,`stream`],[246,`P`,.2,`branch`,`stream`],[274,`B`,.1],[325,`P`,0],[348,`S`,.9,`main`,`plaza`],[369,`S`,-.95,`main`,`plaza`],[396,`W`,-.25,`main`,`plaza`],[348,`S`,.95,`branch`,`plaza`],[360,`U`,0,`branch`,`plaza`],[392,`P`,-.45,`branch`,`plaza`],[419,`P`,.05],[460,`W`,.35],[490,`ball`,-.25],[522,`M`,-.25],[540,`T`,.3],[555,`M`,-.15]],pickups:[[10,1.3],[30,-1.25],[54,1.35],[74,-1.2],[104,1.3],[126,-1.15],[148,1.25],[174,-1.2,`main`,`stream`],[204,1.25,`main`,`stream`],[224,-1.35,`main`,`stream`],[248,1.2,`main`,`stream`],[178,1.25,`branch`,`stream`],[208,-1.2,`branch`,`stream`],[238,1.3,`branch`,`stream`],[278,-1.15],[320,1.2],[342,1.15,`main`,`plaza`],[366,-1.3,`main`,`plaza`],[388,1.15,`main`,`plaza`],[342,-.95,`branch`,`plaza`],[365,1.2,`branch`,`plaza`],[396,1.1,`branch`,`plaza`],[420,-1.2],[457,1.15],[482,-1.1],[512,1.05],[540,-1]],places:[[64,`더샵·행복주택 정류장`],[124,`오산리천2교`],[215,`동탄감배산로`],[314,`인성유치원`],[416,`더샵센트럴시티2차`],[478,`동탄초등학교 정문`],[504,`동탄초 운동장`],[514,`중앙현관 · 신발장`],[1/0,`1층 복도 · 3학년 4반 찾기`]]},{id:`eileen`,name:`에일린의뜰`,shortName:`에일린의뜰`,fullName:`동탄역 에일린의뜰 정문`,subtitle:`동부대로 육교 · 740m`,storageKey:`dongtanRouteBest_eileen`,gate:652,finish:740,duration:85,startNotice:`85초 안에 3학년 1반으로!`,classroom:{room:`3학년 1반`,short:`3-1`,otherRoom:`3학년 2반`,side:1,hallRooms:[[`교무실`,`행정실`],[`보건실`,`도서실`],[`음악실`,`3학년 4반`]]},hallway:{entry:680,start:690,end:740},character:{id:`eileen`,name:`지후`,color:`#ffb724`,accent:`#2b5cc5`,tag:`파란 모자`},obstaclePools:{main:[`K`,`L`,`K`,`C`,`L`,`W`],tall:[`A`,`A`,`X`],garden:[`P`,`K`,`L`,`W`],shops:[`D`,`K`,`W`,`C`]},turns:[[92,118,90],[462,492,74],[618,642,-74]],branches:[{id:`garden`,start:132,end:236,name:`에일린 단지길`,main:`통학 보행로`,mainHint:`넓고 안전`,altHint:`좁지만 빠름 ⚡`,paceFactor:.85,offset:8.6,transition:22,style:`park`},{id:`shops`,start:508,end:594,name:`신미주 상가길`,main:`학교 앞 인도`,mainHint:`넓고 안전`,altHint:`신호 패스 · 빠름 ⚡`,paceFactor:.85,offset:-6.65,transition:20,style:`shops`,driveway:{start:544,end:568,s:562}}],signals:[{id:`overpass_exit`,stop:454.5,curb:456,clear:481,offset:1.4,poleSide:1,label:`이산중·더샵 횡단보도`},{id:`school_eileen`,stop:556.5,curb:557.5,clear:567.5,offset:2.7,onlyMain:!0,poleSide:1,label:`학교 앞 횡단보도`}],corners:[{s:102,label:`단지 모퉁이`},{s:626,label:`학교 앞 코너`}],blindSpots:[[55,-1.48],[393,1.48]],encounters:[{kind:`scooter`,s:32,range:17,x:3.1,toX:-3.2,speed:2.7},{kind:`bike`,s:82,range:20,x:-.8,toX:-1.35,speed:3.9,forward:-1},{kind:`bike`,s:174,range:19,x:-.75,toX:-1.25,speed:3.7,forward:-1,main:`garden`},{kind:`scooter`,s:218,range:20,x:.65,toX:1.3,speed:4.1,forward:-1,main:`garden`},{kind:`dog`,s:170,range:18,x:3.4,toX:-3.4,speed:2.55,branch:`garden`},{kind:`bike`,s:208,range:18,x:-.65,toX:-1.25,speed:3.55,forward:-1,branch:`garden`},{kind:`smombie`,s:256,range:20,x:.6,toX:.6,speed:2.1,forward:-1},{kind:`bike`,s:294,range:20,x:.75,toX:1.35,speed:3.85,forward:-1},{kind:`scooter`,s:364,range:18,x:2.4,toX:-2.7,speed:2.55},{kind:`bike`,s:418,range:19,x:-.65,toX:-1.2,speed:3.75,forward:-1},{kind:`scooter`,s:496,range:19,x:-.75,toX:-1.55,speed:3.9,forward:-1},{kind:`smombie`,s:516,range:20,x:-.55,toX:-.55,speed:2.1,forward:-1,main:`shops`},{kind:`dog`,s:536,range:17,x:-3.4,toX:3.6,speed:2.6,main:`shops`},{kind:`scooter`,s:538,range:17,x:.72,toX:1.1,speed:3.35,forward:-1,branch:`shops`},{kind:`car`,s:562,range:24,x:-7.8,toX:13.35,speed:4.6,branch:`shops`},{kind:`bike`,s:584,range:18,x:-.45,toX:-1.25,speed:3.65,forward:-1,main:`shops`}],roadwork:[[18,`K`,0],[46,`robot`,.15],[64,`K`,-.25],[122,`sprinkler`,-.2],[154,`K`,.2,`main`,`garden`],[186,`A`,.95,`main`,`garden`],[212,`L`,-.2,`main`,`garden`],[158,`P`,.12,`branch`,`garden`],[174,`G`,0,`branch`,`garden`],[192,`K`,-.35,`branch`,`garden`],[222,`L`,.2,`branch`,`garden`],[250,`L`,.1],[276,`K`,-.15],[310,`K`,.15],[326,`U`,0],[340,`L`,.08],[382,`A`,-.95],[404,`K`,-.15],[434,`L`,.1],[488,`W`,.25],[526,`D`,.15,`main`,`shops`],[547,`K`,.15,`main`,`shops`],[576,`C`,.2,`main`,`shops`],[524,`D`,1,`branch`,`shops`],[536,`U`,0,`branch`,`shops`],[544,`W`,-.4,`branch`,`shops`],[580,`K`,-1.2,`branch`,`shops`],[618,`W`,.4],[666,`ball`,.25],[698,`M`,-.2],[716,`T`,.3],[731,`M`,-.25]],pickups:[[10,1.32],[34,-1.2],[56,1.38],[76,1.1],[102,-1.15],[144,-1.2,`main`,`garden`],[172,1.25,`main`,`garden`],[198,-1.3,`main`,`garden`],[224,1.2,`main`,`garden`],[148,1.25,`branch`,`garden`],[178,-1.2,`branch`,`garden`],[208,1.3,`branch`,`garden`],[242,-1.15],[266,1.25],[288,-1.2],[318,1.2],[348,-1.25],[372,1.3],[394,-1.2],[426,1.2],[446,-1.1],[482,1.15],[520,1.15,`main`,`shops`],[538,-1.25,`main`,`shops`],[573,.88,`main`,`shops`],[528,-.85,`branch`,`shops`],[550,1.25,`branch`,`shops`],[578,1.1,`branch`,`shops`],[628,-1.15],[658,1.1],[688,-1.05],[716,1.05]],places:[[92,`동탄역 에일린의뜰`],[252,`이산고등학교 앞`],[330,`동부대로 보행육교`],[458,`이산중·더샵 보행로`],[586,`동탄감배산로`],[654,`동탄초등학교 정문`],[680,`동탄초 운동장`],[690,`중앙현관 · 신발장`],[1/0,`1층 복도 · 3학년 1반 찾기`]]}],pd=fd[0],md=new Map(fd.map(e=>[e.id,e]));function hd(e){return md.get(e)??pd}var gd=Math.PI/180,_d=new Map;function vd(e=pd){let t=typeof e==`string`?hd(e):e;if(_d.has(t.id))return _d.get(t.id);let n=t.finish,r=t.turns,i=t.branches,a=Math.max(840,n+180);function o(e){let t=0;for(let[n,i,a]of r){let r=Ot.clamp((e-n)/(i-n),0,1);t+=a*r*r*(3-2*r)}return t*gd}let s=[new H];for(let e=1;e<=a;e++){let t=o(e-.5);s.push(s[e-1].clone().add(new H(Math.sin(t),0,-Math.cos(t))))}function c(e,t=0,n=0){let r=Math.max(0,Math.min(a-1,Math.floor(e))),i=new H().lerpVectors(s[r],s[r+1],e-r),c=o(e);return i.set(i.x+t*Math.cos(c),n,i.z+t*Math.sin(c))}function l(e){return-o(e)}let u=new Map(i.map(e=>[e.id,e]));function d(e,t){let n=u.get(t);if(!n||e<=n.start||e>=n.end)return 0;let r=Math.min(1,(e-n.start)/n.transition,(n.end-e)/n.transition);return n.offset*r*r*(3-2*r)}function f(e,t){return c(e,d(e,t))}function p(e,t){if(!u.has(t))return l(e);let n=f(e-.12,t),r=f(e+.12,t);return Math.atan2(n.x-r.x,n.z-r.z)}function m(e,t=0,n=0,r){if(!u.has(r))return c(e,t,n);let i=f(e,r),a=p(e,r);return i.set(i.x+t*Math.cos(a),n,i.z-t*Math.sin(a))}let h=new Map(i.map(e=>{let t=e.paceFactor??1,n=[0];for(let r=e.start+1;r<=e.end;r++)n.push(n.at(-1)+f(r,e.id).distanceTo(f(r-1,e.id))*t);return[e.id,n]}));function g(e,t){let n=h.get(t.id),r=Math.max(0,Math.min(n.length-1,e-t.start));return Ot.lerp(n[Math.floor(r)],n[Math.ceil(r)],r%1)}function _(e){let t=u.get(e.branch);return t?n-t.end+g(t.end,t)-g(e.s,t):n-e.s}function v(e,t){if(!t)return 1;let n=u.get(t),r=h.get(t),i=Math.min(r.length-2,Math.max(0,Math.floor(e-n.start)));return r[i+1]-r[i]}let y={route:t,finish:n,branches:i,junctionLead:26,at:c,yaw:l,branchOffset:d,tangent:p,point:m,remainingDistance:_,routePace:v};return _d.set(t.id,y),y}var yd=vd(pd);yd.finish;var bd=yd.branches,xd=yd.at,Sd=yd.yaw;yd.branchOffset,yd.tangent,yd.point;var Cd=e=>vd(e.routeId||pd.id).remainingDistance(e);yd.routePace;var wd=new H;function Td(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;wd.copy(t),wd[r]=0,wd.normalize();let l=.5*o/(o+s),u=1-wd.angleTo(e)/c;return Math.sign(wd[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Ed=class e extends ua{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new H,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Td(m,c,`z`,`y`,i,n),f[a+1]=1-Td(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Td(m,c,`z`,`y`,i,n),f[a+1]=1-Td(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Td(m,c,`x`,`z`,i,e),f[a+1]=Td(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Td(m,c,`x`,`z`,i,e),f[a+1]=1-Td(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Td(m,c,`x`,`y`,i,e),f[a+1]=1-Td(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Td(m,c,`x`,`y`,i,e),f[a+1]=1-Td(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function Dd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new jr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Od(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Od(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Od(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new gr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var kd=1516850,Ad=1909548,jd=0xbed0d7,Md=0xf5f9f3,Nd=3453783,Pd=0xfc3031,Fd=0xffb120,Id=new Yo({vertexColors:!0,roughness:.58,metalness:.09}),Ld=new Map,Rd=new Map;function zd(){let e=[];function t(t,n,r=0,i=0,a=0){let o=t.index?t.toNonIndexed():t;o.deleteAttribute(`uv`);let s=new U(n),c=o.attributes.position.count,l=new Float32Array(c*3);for(let e=0;e<c;e++)s.toArray(l,3*e);o.setAttribute(`color`,new gr(l,3)),e.push(o.translate(r,i,a))}function n(e,n,r,i,a,o,s,c=0){t(c?new Ed(a,o,s,1,c):new ua(a,o,s),e,n,r,i)}function r(e,n,r,i,a){let o=(a,o,s,c,l=20)=>{t(new da(o*i,o*i,c,l).rotateZ(Math.PI/2),a,(n+s)*e,Math.max(1,o)*i,r)};o(1120546,1.055,-.025,a*.95),o(Ad,1,0,a),o(jd,.68,a*.5,.023),o(5464170,.58,a*.5+.014,.014),o(0xe2e8e9,.28,a*.5+.026,.019,12);for(let o=0;o<6;o++){let s=Math.PI*o/3;t(new ua(.015,.36*i,.105*i).rotateX(s),jd,(n+a*.5+.022)*e,i+.43*i*Math.cos(s),r+.43*i*Math.sin(s))}}function i(){let t=new On,n=new W(Dd(e),Id);return n.castShadow=n.receiveShadow=!0,t.add(n),t}return{box:n,wheel:r,add:t,finish:i}}function Bd(e,t=`green`){let n=t===`yellow`,r=document.createElement(`canvas`);r.width=r.height=2048;let i=r.getContext(`2d`),a=[];function o(e,t,n,r,o,s,c,l,u){let d=new Po(s,c),f=d.attributes.uv;for(let i=0;i<f.count;i++)f.setXY(i,(e+f.getX(i)*n)/2048,1-(t+r-f.getY(i)*r)/2048);a.push(d.rotateY(l).translate(...o)),i.save(),i.translate(e,t),i.beginPath(),i.rect(0,0,n,r),i.clip(),u(),i.restore()}function s(e,t,n,r,a,o=0){i.fillStyle=e,i.beginPath(),i.roundRect(t,n,r,a,o),i.fill()}function c(e,t,n,r,a,o){i.fillStyle=e,i.font=`900 `+a+`px Arial, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(t,n,r,o)}let l=`#fafff7`,u=n?`#f2b81d`:`#34b357`,d=n?`#a86e0a`:`#117946`,f=`#162032`,p=n?`19-3`:`24`;function m(e,t,n,r,a=!1){let o=i.createLinearGradient(0,t,0,t+r);if(o.addColorStop(0,`#1a3247`),o.addColorStop(.16,`#386481`),o.addColorStop(.61,`#5488a0`),o.addColorStop(1,`#132c43`),s(o,e,t,n,r,9),i.save(),i.beginPath(),i.roundRect(e,t,n,r,9),i.clip(),a){s(`#c2b071`,e,t+r*.31,n,3);for(let i=22;i<n;i+=58)s(`#bdd7df`,e+i,t+r*.31,3,19),s(`#d3c7a2`,e+i-6,t+r*.31+19,15,5,2),s(`#233e58`,e+i-19,t+r*.81,47,r,11);s(`#122b40`,e,t+r*.26,n,6)}i.transform(1,0,-.52,1,r*.52+t*.52,0),s(`#c7ebff1a`,e+n*.25,t,n*.16,r),s(`#e7f5ff22`,e+n*.46,t,n*.035,r),i.restore()}function h(e,t,r,i){s(`#101d29`,e,t,r,i,8),c(`#fff676`,p,e+r*.21,t+i*.55,i*.86,r*.36),c(`#76fa96`,n?`에일린·동탄역`:`동탄초교`,e+r*.67,t+i*.54,i*.6,r*.54)}function g(e,t,r){c(l,n?`H`:`G`,e,t,r,r),c(l,`BUS`,e+r*.64,t+r*.13,r*.26,r*.56)}function _(e){let t=t=>e>0?t:2e3-t;s(l,0,0,2e3,464),s(u,0,360,2e3,104),s(d,0,434,2e3,12),s(f,0,17,2e3,215,9);for(let e=0;e<9;e++)m(e*222+6,25,212,197,!0);s(u,0,228,2e3,7),i.beginPath(),i.moveTo(t(0),275),i.quadraticCurveTo(t(400),274,t(675),362),i.lineTo(t(0),362),i.fillStyle=u,i.fill(),g(t(136),335,102),c(`#0b3528`,p,t(1386),305,130,195),c(d,n?`화성마을버스`:`경기도`,t(1627),288,38,195),c(`#2c6660`,n?`HWASEONG`:`GYEONGGI-DO`,t(1627),324,19,182),c(`#24445a`,`화성시`,t(1178),297,42,162),c(d,n?`에일린의뜰  ·  이산고  ·  동탄역`:`동탄역  ·  동탄초교  ·  병점역`,t(570),271,40,498);for(let e=0;e<9;e++)s(`#293849`,t(118)-86,372+e*7,173,4);if(e>0){for(let e of[968,1873]){s(f,e-111,16,222,452,8);for(let t of[-101,6])m(e+t,27,95,303),s(`#d3a84d`,e+t+11,174,5,130),m(e+t,342,95,95);s(`#296ab4`,e-72,255,144,44,8),c(l,e>1e3?`타는 곳`:`내리는 곳`,e,280,29,126)}h(1475,128,278,90)}}for(let e of[1,-1])o(24,e>0?12:510,2e3,464,[e*1.242,1.642,0],10.54,2.47,e*Math.PI/2,()=>_(e));function v(e){if(s(u,0,0,576,612),s(f,0,12,576,e?286:403,18),m(11,111,554,e?176:290),h(26,23,524,83),e){s(l,0,294,576,112),c(f,p,124,359,102,160),c(d,n?`마을버스`:`경기버스`,361,349,50,290),g(249,457,70);for(let e=0;e<6;e++)s(`#124e40`,119,505+e*11,338,5,2)}else{g(249,465,74),s(`#a5c2ca`,0,414,576,7);for(let e of[58,331])i.save(),i.translate(e,396),i.rotate(-.75),s(f,0,0,76,6),i.rotate(.63),s(f,15,-46,181,9,3),i.restore();s(l,361,326,176,57),c(f,p,452,357,50,145)}}o(24,1008,576,612,[0,1.642,5.402],2.28,2.47,0,()=>v(!0)),o(632,1008,576,612,[0,1.642,-5.402],2.28,2.47,Math.PI,()=>v(!1));for(let e of[1,-1])o(e>0?1240:1590,1008,308,96,[0,.412,e*5.46],.548,.171,e>0?0:Math.PI,()=>{s(`#ffbe19`,0,0,308,96),s(`#172224`,6,6,296,84,7),s(`#ffd22e`,10,10,288,76,5),c(f,`경기 76바 2424`,154,53,46,278)});let y=new oa(r);y.colorSpace=Le,y.anisotropy=4;let b=new W(Dd(a),new Zo({map:y}));b.receiveShadow=!0,e.add(b)}function Vd(e=`green`){let t=e===`yellow`,n=t?0xf2b81d:Nd,r=t?0xb57b0e:Hd,{box:i,wheel:a,finish:o}=zd();i(kd,0,.34,0,2.29,.34,10.25,.09),i(n,0,1.6,0,2.48,2.69,10.8,.106),i(Md,0,2.936,0,2.46,.189,10.72,.077),i(0xd3dcd9,0,3.113,.45,1.96,.24,5.1,.107);for(let e=0;e<10;e++)i(7702934,0,3.237,1+e*.15,1.44,.009,.057);for(let e of[-1,1]){a(e,1.115,-3.43,.519,.305),a(e,1.115,2.67,.519,.305),i(kd,e*1.247,.407,0,.025,.055,10.55);for(let t of[-3.99,-2.75,-.54,1.67,3.64,5.04])i(Fd,e*1.25,.604,t,.022,.064,.145);i(kd,e*1.32,2.62,-5.163,.43,.061,.074),i(kd,e*1.494,2.44,-5.163,.055,.39,.072),i(kd,e*1.494,2.178,-5.163,.219,.413,.146,.05),i(8166574,e*1.494,2.178,-5.085,.164,.353,.009),i(r,0,.345,e*5.359,2.33,.205,.183,.058),i(kd,0,.41,e*5.402,.615,.217,.108),i(Ud,e*.986,.894,5.39,.259,.856,.103,.04);for(let t=0;t<4;t++)i([Pd,Fd,Md,Pd][t],e*.986,.618+t*.18,5.448,.202,.149,.036,.015);i(Pd,e*.928,2.935,5.346,.277,.068,.074),i(kd,e*.913,.784,-5.4,.481,.273,.084,.032),i(0xe5fdff,e*.866,.795,-5.453,.305,.15,.036),i(Fd,e*1.092,.795,-5.453,.069,.151,.036)}let s=o();return Bd(s,e),s}var Hd=1477953,Ud=4465718;function Wd(e=`green`){return Rd.has(e)||Rd.set(e,Vd(e)),Rd.get(e).clone()}function Gd(e){let{box:t,wheel:n,add:r,finish:i}=zd();function a(e,t,n){let i=[],a=n.map(([e,n,r,i=n-.084])=>[[-n+.052,t,e],[-n,t+.081,e],[-n,r-.097,e],[-i,r,e],[i,r,e],[n,r-.097,e],[n,t+.081,e],[n-.052,t,e]]);for(let e=1;e<a.length;e++){let t=a[e-1],n=a[e];for(let e=0;e<8;e++){let r=(e+1)%8;i.push(...t[e],...n[e],...n[r],...t[e],...n[r],...t[r])}}let o=a[0],s=a.at(-1);for(let e=1;e<7;e++)i.push(...o[0],...o[e],...o[e+1],...s[0],...s[e+1],...s[e]);let c=new jr;c.setAttribute(`position`,new yr(i,3)),c.computeVertexNormals(),r(c,e)}let o=new U(e).multiplyScalar(.71);a(e,.202,[[-2.23,.788,.661],[-2.012,.887,.78],[-1.09,.921,.857],[.52,.926,.918],[1.57,.921,.963],[2.09,.884,.911],[2.23,.799,.827]]),a(2705757,.759,[[-1.26,.858,.909],[-.49,.792,1.441],[-.304,.781,1.493],[.679,.782,1.491],[.859,.793,1.437],[1.71,.865,.967]]),t(e,0,1.495,.18,1.43,.091,1.196,.043),t(kd,0,.243,0,1.795,.142,3.93),t(kd,0,.456,-2.217,1.14,.254,.076,.03),t(jd,0,.535,-2.259,1.125,.024,.017),t(9709352,0,.697,2.232,1.515,.068,.032);for(let i of[-1,1]){for(let e of[-1.418,1.395])n(i,.84,e,.326,.222);for(let e of[-.056,.941])t(jd,.928*i,.739,e,.019,.034,.167);t(o,i*.923,.305,0,.026,.067,2.086),t(kd,i*.888,1.014,-.793,.232,.06,.096),t(e,i*1.014,1.048,-.805,.204,.122,.159,.041),t(0x9bb6c5,i*1.014,1.049,-.721,.164,.074,.009),r(new ua(.034,.59,.101).rotateZ(i*.104),kd,i*.799,1.168,.104),r(new ua(.07,.076,.973).rotateX(-.603).rotateY(-i*.113),e,i*.766,1.18,-.875),r(new ua(.077,.099,1.04).rotateX(.494).rotateY(i*.097),e,i*.766,1.189,1.249),t(0xe0fcff,i*.626,.578,-2.219,.318,.092,.057),t(Fd,i*.797,.568,-2.192,.046,.093,.068),t(Pd,i*.624,.699,2.232,.331,.123,.055),t(Pd,i*.831,.704,2.127,.067,.12,.182),t(kd,0,.445,i*2.25,.51,.15,.043),t(Md,0,.445,i*2.275,.473,.114,.01);for(let e=-3;e<=3;e++)t(kd,e*.051,.445,i*2.282,.023,.061,.01)}return i()}function Kd(e=Md){let t=new U(e).getHex();return Ld.has(t)||Ld.set(t,Gd(e)),Ld.get(t).clone()}var qd=pd.signals;pd.encounters;function Jd(e){let t=e>>>0||1;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Yd(e=pd,t=null,n=`normal`){let r=typeof e==`string`?hd(e):e,i=n===`hard`?1.14:1;if(t==null)return r.encounters.map(e=>({...e,speed:Number((e.speed*i).toFixed(2))}));let a=Jd(t^0x9e3779b9);return r.encounters.map(e=>{let t={...e};if(t.kind===`car`)return t.speed=Number((t.speed*i*(.94+a()*.14)).toFixed(2)),t;let n=t.s+(a()*8-4),o=r.signals.every(e=>e.onlyMain&&t.branch||n<e.stop-7||n>e.clear+7),s=r.branches.every(e=>Math.abs(n-e.start)>7&&Math.abs(n-e.end)>7);return n>20&&n<r.finish-22&&o&&s&&(t.s=Number(n.toFixed(1))),a()<.5&&(t.x=Number((-t.x).toFixed(2)),t.toX=Number((-t.toX).toFixed(2))),t.speed=Number((t.speed*i*(.92+a()*.16)).toFixed(2)),t})}var Xd=3.75,Zd=8.4,Qd=1.35;function $d(e,t){let n=e+t.offset,r=Math.floor(n/11),i=(n%11+11)%11;if(i<3.75)return{state:`red`,seconds:Xd-i,greenAge:0,caution:!1,cycle:r,phase:i};if(i<8.4){let e=i-Xd;return{state:`green`,seconds:Zd-i,greenAge:e,caution:e<Qd,cycle:r,phase:i}}return{state:`yellow`,seconds:14.75-i,greenAge:0,caution:!1,cycle:r,phase:i}}function ef(e,t,n=qd){return n.find(n=>(!n.onlyMain||!t)&&e>=n.stop-28&&e<=n.clear)}function tf(e,t,n){let r=Math.max(0,t-(n??t)-.48),i=Math.sign(e.toX-e.x);if(e.kind===`smombie`){let t=e.s+(e.forward??-1)*e.speed*r,i=Math.sin(r*3.1+e.s*.23)*.72,a=Math.max(-1.7,Math.min(1.7,e.x+i)),o=Math.cos(r*3.1+e.s*.23)*.26;return{s:t,x:a,angle:Math.PI+o,active:n!=null&&r>0&&r<14}}if(e.forward)return{s:e.s+e.forward*e.speed*r,x:e.x+(e.toX-e.x)*Math.min(1,r/1.9),angle:Math.PI,active:n!=null&&r>0&&r<12};let a=Math.abs(e.toX-e.x),o=e.speed*r;if(e.kind===`car`&&n!=null&&o>=a){let t=(o-a)/e.speed,n=5.4,r=e.speed*t+(10.5-e.speed)*(t<1?.5*t*t:t-.5),s=Math.min(Math.PI/2,r/n),c=Math.max(0,r-n*Math.PI/2);return{s:e.s+n*(1-Math.cos(s))+c,x:e.toX+i*n*Math.sin(s),angle:i*(s-Math.PI/2),active:!1,drivingAway:c<120}}let s=e.x+i*Math.min(a,o),c=o>=a;return{s:e.s,x:s,angle:-i*Math.PI/2,active:n!=null&&!c,settled:n!=null&&c&&e.kind===`dog`}}function nf(e,t){return e.branch?e.branch===t:!e.main||t!==e.main}var rf={dog:{width:.51,length:.47},bike:{width:.52,length:1.05},scooter:{width:.51,length:.83},smombie:{width:.48,length:.56},car:{width:2.35,length:1.17}},af={shinmiju:{from:348,to:628,height:-.105},thesharp:{from:376,to:376,height:-.04},eileen:{from:520,to:520,height:-.1}};function of(e,t,n,r){let i=Ot.clamp(n,t.from,t.to),a=e.yaw(i),o=e.at(i,r,t.height);return o.x-=(n-i)*Math.sin(a),o.z-=(n-i)*Math.cos(a),{position:o,yaw:a}}function sf(e,t,n){let r=e.branchOffset(t.s,t.branch)+n.x,i=of(e,af[e.route.id],n.s,r);return i.position.y=Ot.lerp(.032,i.position.y,Ot.smoothstep(r,2.4,5.6))+(n.y??0),i.yaw+=n.angle,i}function cf(e,t,n){let r=e.branches.find(e=>e.driveway);t(r.driveway.s),n(-7.5,-.025,0,22,.11,4.8,6318971);for(let e of[r.offset,0])for(let t=-2;t<=2;t++)n(e,.036,t*.92,5.2,.008,.46,0xffd262)}var lf=(e,t)=>({from:e,to:e,height:t});function uf(e){let t=[],n=af[e.route.id];function r(e,n,r,i,a,o){t.push({street:e,x:n,min:r,max:i,speed:a,start:o})}function i(t,n,i,a,o,s){let[c,l]=e.route.signals;function u(r){let i=r.stop,a=r.clear,o=e.at(t.from,n),s=e.yaw(t.from),c=t=>e.at(t).sub(o),l=e=>e.x*Math.cos(s)-e.z*Math.sin(s),u=Math.sign(l(c(i)));for(let e=0;e<20;e++){let e=(i+a)/2;Math.sign(l(c(e)))===u?i=e:a=e}let d=c(a);return t.from-d.x*Math.sin(s)-d.z*Math.cos(s)}let d=u(c);if(e.route.id===`thesharp`){let e=o>0?2:-1;o=(u(l)-d)/(e*11+c.offset-l.offset)}let f=11*Math.abs(o),p=Math.floor((a-i)/f),m=(a-i-p*f)/2;for(let e=0;e<p;e++)r(t,n,i+m,a-m,o,d+o*(c.offset-s)+e*f)}if(e.route.id===`shinmiju`){let e=lf(0,-.11);r(e,-12.4,-34,186,12.5,34),r(e,-15.85,-34,186,10.5,175),r(e,-20,-34,186,-11.5,95);let t=lf(148,-.105);i(t,-7.2,72,416,10.2,.65),i(t,-11.85,72,416,-9.5,1.85);let a=433/44;for(let e of[0,22])r(n,6,317,750,-9.840909090909092,333+a*(5+e)),r(n,12,317,750,a,333-a*(7+e))}else if(e.route.id===`thesharp`){let e=lf(0,-.125);r(e,-9.6,-110,310,11.5,36),r(e,-22.6,-110,310,-10.5,134),r(e,-6,-110,310,10.2,210);let t=lf(148,-.04);i(t,-6.5,123,578,1,.85),i(t,-12.1,123,578,-1,1.95)}else{let e=lf(0,-.11);r(e,-12.2,-110,245,-9.5,65),r(e,-6.5,-110,245,10.2,140),i(n,6.2,355,720,-9.8,1.75),i(n,12.1,355,720,9.8,.55)}return t}function df(e,t,n){let{street:r,min:i,max:a,speed:o,start:s,x:c}=t,l=of(e,r,i+Ot.euclideanModulo(s-i+n*o,a-i),c);return o<0&&(l.yaw+=Math.PI),l}function ff(e,t,n,r){let i=r.stop,a=r.clear,o=e.at(t.from,n),s=e.yaw(t.from),c=t=>e.at(t).sub(o),l=e=>e.x*Math.cos(s)-e.z*Math.sin(s),u=Math.sign(l(c(i)));for(let e=0;e<20;e++){let e=(i+a)/2;Math.sign(l(c(e)))===u?i=e:a=e}let d=c(a);return{footS:a,streetS:t.from-d.x*Math.sin(s)-d.z*Math.cos(s)}}var pf=new WeakMap;function mf(e){if(pf.has(e))return pf.get(e);let t=e.route.id,n=af[t],r=e.route.signals.map((r,i)=>{if(t===`shinmiju`&&i===0){let t=lf(148,-.105);return{signal:r,mode:`street`,street:t,x:-7.2,speed:9.2,...ff(e,t,-7.2,r)}}if(t===`thesharp`){let t=lf(148,-.04),n=i===0?-6.5:-12.1,a=ff(e,t,n,r);return{signal:r,mode:`street`,street:t,x:n,speed:i===0?9.2:-9.2,...a}}if(t===`eileen`&&i===0){let t=ff(e,n,12.1,r);return{signal:r,mode:`street`,street:n,x:12.1,speed:9.2,...t}}return{signal:r,mode:`side`,street:n,footS:t===`shinmiju`?593:562,speed:8.6,height:-.01}});for(let e of r)e.centerTime=Math.max(2.5,e.footS-e.signal.stop)/10.2+.14,e.clearTime=e.centerTime+.58;return pf.set(e,r),r}function hf(e,t,n,r){if(e<t){let n=e/t;return{advance:e*(1-n/2),motion:1-n}}if(e<t+n)return{advance:t/2,motion:0};let i=e-t-n;return i<r?{advance:t/2+i*i/(2*r),motion:i/r}:{advance:t/2+i-r/2,motion:1}}function gf(e,t,n,r=null){let i=n,a=!1,o=!1,s=0;if(r&&n>=r.time&&n-r.time<4.5){let e=n-r.time,{advance:t}=hf(e,.22,.72,.42);i=r.time+t,a=e<1.05,o=e<1.4,s=Ot.smoothstep(e,0,.12)*(1-Ot.smoothstep(e,.12,.45))}let{phase:c}=$d(i,t.signal),l=c-Xd;l>5.5&&(l-=11),l<-5.5&&(l+=11);let u=l-t.centerTime,d=t.mode===`side`?-1.42:-1.9,f=t.mode===`side`?2.4:1.75;if(!(u>=d&&u<=f))return{visible:!1,active:!1,braking:!1,reacting:!1,sinceGreen:l};let p=u>=-.85&&u<=.72;if(t.mode===`street`){let n=t.streetS+t.speed*u,r=of(e,t.street,n,t.x);t.speed<0&&(r.yaw+=Math.PI);let i=1-Ot.smoothstep(Math.abs(t.speed*u),4.2,7.2);return r.position.y=Ot.lerp(r.position.y,-.01,i)+.055*s,{visible:!0,active:p,braking:a,reacting:o,pitch:-.048*s,sinceGreen:l,footS:t.footS,...r}}let m=t.speed*u,h=6.7,g=5.3;if(m<=h){let n=of(e,t.street,t.footS,m);return n.position.y=Ot.lerp(t.height,t.street.height,Ot.smoothstep(m,2.8,6.2))+.055*s,n.yaw-=Math.PI/2,{visible:!0,active:p,braking:a,reacting:o,pitch:-.048*s,sinceGreen:l,footS:t.footS,...n}}let _=m-h,v=Math.min(Math.PI/2,_/g),y=Math.max(0,_-Math.PI/2*g),b=t.footS+g*(1-Math.cos(v))+y,x=h+g*Math.sin(v),S=of(e,t.street,b,x);return S.position.y+=.055*s,S.yaw=S.yaw-Math.PI/2+v,{visible:!0,active:p,braking:a,reacting:o,pitch:-.048*s,sinceGreen:l,footS:t.footS,...S}}var _f=Math.PI,K=_f/2,vf=4346723,yf=0xffb916,bf=0xfdfdf6,xf={cube:new ua,trunk:new da(.37,.53,1,8),pipe:new da(.5,.5,1,10),crown:new pa(.54,0),leaf:new Mo(.52,0),plane:new Po},Sf=new Zo,Cf=new Xo({color:91e5,transparent:!0,opacity:.29,side:2,depthWrite:!1}),wf=(e=>new li({color:e}))(5373828),Tf=new Map,Ef=null;function Df(e=16){let t=e,n=()=>(t=Math.imul(1664525,t)+0x3c6ef35f>>>0)/4294967296;return{rnd:n,pick:e=>e[Math.floor(n()*e.length)]}}function Of(t,n,r){let i=document.createElement(`canvas`);i.width=t,i.height=n,r(i.getContext(`2d`),t,n);let a=new oa(i);return a.colorSpace=Le,a.anisotropy=8,a.wrapS=a.wrapT=e,a}function kf(e,t,n,r=!1){let i=Of(e,t,n);return r?new Zo({map:i}):new li({map:i,transparent:!0,alphaTest:.18})}function Af(e,t=`#124c89`,n=`#ffffff`,r=5){let i=[e,t,n,r].join();return Tf.has(i)||Tf.set(i,kf(r*100,100,(r,i,a)=>{t&&(r.fillStyle=t,r.fillRect(0,0,i,a)),r.fillStyle=n,r.textAlign=`center`,r.textBaseline=`middle`,r.font=`68px UI`,r.fillText(e,i/2,a*.53,i*.92)})),Tf.get(i)}function jf(e,t,n,r=!1,i=42){let{rnd:a,pick:o}=Df(i);return new Zo({map:Of(1024,1024,(i,s,c)=>{i.fillStyle=`#8793a0`,i.fillRect(0,0,s,c);for(let a=0;a<n;a++)for(let l=-1;l<t;l++){let u=s/t,d=c/n,f=u*(l+(r&&a%2?.5:0)),p=d*a;i.fillStyle=o(e),i.fillRect(f+1,p+1,u-2,d-2),i.fillStyle=`#ffffff50`,i.fillRect(f+1,p+1,u-2,1.5)}let l=i.getImageData(0,0,s,c);for(let e=0;e<l.data.length;e+=4){let t=a()*19-9;for(let n=0;n<3;n++)l.data[e+n]+=t}i.putImageData(l,0,0)})})}function Mf(){return Ef||={paving:jf([`#d6d1c5`,`#b7bcc2`,`#c5c6c4`,`#cfd0cb`,`#dbd8cf`,`#bfc2c2`,`#cac9c4`],12,16,!0,16),stoneTiles:jf([`#dad7cf`,`#ccc9c1`,`#d2d2cb`,`#e1ded6`,`#c5c7c2`],8,12,!1,73),red:jf([`#c49284`,`#cc9380`,`#cc9982`,`#b78778`],12,16,!0,29),asphalt:jf([`#646e7d`],1,1,!1,51),redAsphalt:jf([`#a85d56`,`#b1635b`,`#9e564f`],2,2,!1,64),tactile:new Zo({map:Of(128,128,(e,t,n)=>{e.fillStyle=`#ee9e1c`,e.fillRect(0,0,t,n),e.fillStyle=`#ffcd32`,e.fillRect(2,2,124,124);for(let t=0;t<4;t++)e.fillStyle=`#ce8d1b`,e.fillRect(11+t*30,9,17,111),e.fillStyle=`#ffe773`,e.fillRect(9+t*30,7,16,109)})})}}function Nf(e){let{rnd:n}=Df(99),r=Of(4096,1024,(e,t,r)=>{let i=e.createLinearGradient(0,0,0,r);i.addColorStop(0,`#2376d3`),i.addColorStop(.43,`#298cfa`),i.addColorStop(.75,`#59bbff`),i.addColorStop(.94,`#d2f0ff`),i.addColorStop(1,`#fff8ed`),e.fillStyle=i,e.fillRect(0,0,t,r);for(let r=0;r<72;r++){let r=n()*t,i=560+n()*407,a=11+n()*62;e.globalAlpha=.53+n()*.39;let o=e.createLinearGradient(0,i-a,0,i+a*.33);o.addColorStop(0,`#ffffff`),o.addColorStop(.65,`#f2fbff`),o.addColorStop(1,`#b1defc`),e.fillStyle=o,e.beginPath();for(let t=0;t<28;t++){let t=n()*2-1,o=r+t*2.2*a,s=i-(1-t*t)*n()*a*.58;e.moveTo(o,s);let c=(.25+n()*.62)*a*(1-Math.abs(t)*.68);e.ellipse(o,s,c*1.56,c,0,0,7)}e.fill()}}),i=new Io(224,64,32),a=i.attributes.uv;for(let e=0;e<a.count;e++)a.setY(e,Math.max(.001,(a.getY(e)-.49)*2));r.wrapT=t;let o=new W(i,new li({map:r,side:1,fog:!1,depthWrite:!1}));return o.renderOrder=-9,e.add(o),o}function Pf(e,t,n=16){let{rnd:r,pick:i}=Df(n),{cube:a,trunk:o,pipe:s,crown:c,leaf:l,plane:u}=xf,d=new Map,f=new H,p=0,m=0,h=new H,g=new H,_=new kt,v=new $t,y=new un(0,0,0,`YXZ`);function b(e,n=0,r=0){f=t.at(e,n),p=t.yaw(e)+r,m=Math.floor(e/44)}function x(e,t,n){return h.set(f.x+Math.cos(p)*e+Math.sin(p)*n,t,f.z-Math.sin(p)*e+Math.cos(p)*n)}function S(e,t,n,r,i,a,o,s,c=0,l=0,u=Sf,f=!0,h=0){let b=m+`_`+e.id+`_`+u.id+`_`+f,S=d.get(b);S||(S={geo:e,material:u,cast:f,instances:[]},d.set(b,S)),_.setFromEuler(y.set(h,p+c,l)),S.instances.push([v.compose(x(t,n,r),_,g.set(i,a,o)).clone(),s])}let C=(...e)=>S(a,...e),w=(e,t,n,r,i,o,s,c=0)=>S(a,e,t,n,r,i,o,s,c,0,Sf,!1),T=(e,t,n,r,i,a,o=0)=>S(u,e,t,n,r,i,1,0xffffff,o,0,a,!1);function E(){let t=new U;for(let{geo:n,material:r,cast:i,instances:a}of d.values()){let o=new Mi(n,r,a.length);o.castShadow=i,o.receiveShadow=!r.isMeshBasicMaterial,a.forEach(([e,n],r)=>{o.setMatrixAt(r,e),o.setColorAt(r,t.set(n))}),o.computeBoundingSphere(),e.add(o)}d.clear()}function D(n,r,i,a,o,s,c=1,l=1){let u=[],d=[],f=[],p=Math.max(1,Math.ceil(r-n));for(let e=0;e<=p;e++){let s=n+(r-n)*e/p;for(let e of[i,a])u.push(...t.at(s,e,o).toArray());d.push(0,s/c,l,s/c);let m=e*2;e&&f.push(m-2,m-1,m,m,m-1,m+1)}let m=new jr;m.setAttribute(`position`,new yr(u,3)),m.setAttribute(`uv`,new yr(d,2)),m.setIndex(f),m.computeVertexNormals();let h=new W(m,typeof s==`number`?new Zo({color:s}):s);h.receiveShadow=!0,e.add(h)}function O(e,t,n=yf){b(e,t),C(0,.5,0,.1,1,.1,n),C(0,.97,0,.095,.08,2.1,n),C(0,.16,0,.055,.055,2.1,n);for(let e=-4;e<=4;e++)C(0,.56,e*.225,.035,.79,.041,n);n===0xffb916&&C(0,.84,0,.106,.09,.106,0xfff9d7)}function k(e,t,n){b(e,t);let r=n??(t<0?-1:1);C(0,3.55,0,.145,7.1,.145,vf),C(0,.48,0,.23,1,.23,5727861),C(.86*r,7,0,1.9,.16,.32,vf),C(1.26*r,6.91,0,.91,.045,.27,0xfff7df)}function A(e,t,n=1){b(e,t),S(o,0,1.73*n,0,.34*n,3.7*n,.34*n,7624007);let i=r(),a=i<.34?[3434834,5475908,8436802,0xa3cd48]:i<.7?[3700834,5414227,7911753,9752146]:[2582615,4229720,6008147,8568134];for(let e=0;e<6;e++){let t=e*_f/3,i=Math.cos(t)*n,s=Math.sin(t)*n,u=1.55+r()*.9,d=3.7+r()*1.2;S(o,i*.48,3.08*n,s*.48,.15*n,1.96*n,.15*n,6900030,-t,-.61),S(c,i,d*n,s,u*n,2.28*n,u*n,a[e%2+1],t,t);for(let e=0;e<4;e++)S(l,i+(r()-.5)*1.85*n,(d+r()*1.3-.65)*n,s+(r()-.5)*1.8*n,1.3*n,1.33*n,1.4*n,a[e],t+e,e)}S(c,0,5.38*n,0,2.9*n,2.8*n,2.9*n,a[2],1)}function j(e,t,n,a=1){for(let o=e;o<t;o+=1.5){b(o,n),w(0,a*.38,0,1,a*.79,1.58,4423232);for(let e=0;e<7;e++)S(l,r()*.88-.44,a*(.75+r()*.24),r()*1.53-.76,.89,a*.83,1,i([6137408,8566082,7975230,4820289]),r(),r());if(r()<.45)for(let e=0;e<5;e++)S(l,(n<0?.5:-.5)+r()*.27,a*.88+r()*.25,r()-.5,.18,.17,.2,i([0xff9ba8,0xff6e84,0xfff1aa]))}}function M(e,t,n,a,o=0xcf997c,s=0,c=21,l={}){b(e,t,s);let u=n*2.9,d=t>0?-1:1,f=l.body??0xece5d8,p=l.podium??0x99887c,m=l.podiumH??4,h=l.stripe2??0xd1cbc4;w(0,u/2,0,c,u,14,f),w(0,u+.23,0,c+.48,.46,14.38,l.roof??0xfdfdf6),w(-1,u+.91,-1,8,2.1,9,f),w(0,m/2,0,c+.5,m,14.3,p),l.crown&&(w(0,u+1.4,0,c*.72,2.1,14.25,0x989a9c),T(0,u+1.45,7.22,c*.62,1.35,Af(l.crown,null,`#ffffff`,6)),T(0,u+1.45,-7.22,c*.62,1.35,Af(l.crown,null,`#ffffff`,6),_f),T(d*(c*.36+.08),u+1.45,0,9,1.25,Af(l.crown,null,`#ffffff`,6),d*K));for(let e=1;e<n;e++)w(0,e*2.9+1.41,-7.2,c*.89,1.85,.5,7177881),w(0,e*2.9+.86,-7.5,c*.9,.11,.12,0xcfd5d6);for(let e=-7;e<=7;e++)w(e*c*.06,u*.51,-7.49,e%3==0?.88:.089,u*.96,.18,0xe5e4dc);for(let e=0;e<4;e++){let t=(e-1.5)*c*.235,a=e===1?o:e===2?h:0xd1cbc4;w(t,u*.52,7.2,c*.203,u*.96,.8,a),w(t,u*.52,7.49,c*.173,u*.94,.4,6848401);for(let e=-1;e<2;e++)w(t+e*c*.054,u*.52,7.74,.092,u*.94,.08,0xecefe8);for(let e=1;e<n;e++){let n=e*2.9;w(t,n+.24,7.68,c*.19,.91,.31,0xe6e6e2),w(t,n+1.1,7.81,c*.18,.062,.054,bf),r()<.52&&w(t+c*.026,n+1.71,7.709,c*.041,1.85,.02,i([0x9daebd,4741738,0xb4c8c8]))}}let g=d*c*.5;w(g,u*.49,-3,.34,u*.98,6.23,o),l.fullSide&&w(g,u*.49,2.2,.34,u*.98,5.2,l.fullSide);for(let e of[-4.55,-2.13,4.68]){w(g+d*.19,u*.49,e,.076,u*.98,1.86,0xd8d6d0);for(let t=1;t<n;t++)w(g+d*.24,t*2.9+1.46,e,.08,1.78,1.42,i([6915224,5401471,9217203])),w(g+d*.282,t*2.9+1.46,e,.023,1.78,.055,0xdfe0db)}if(a){let e=l.numColor??`#344458`;T(g+d*.06,u*.74,1.92,3.9,2.05,Af(``+a,null,e,2.2),d*K),l.brand?T(g+d*.07,u*.81,1.92,4.4,.95,Af(l.brand,null,l.brandColor??`#814731`,5),d*K):a>=1621&&!l.noDefaultBrand&&T(g+d*.05,u*.79,1.92,4,.89,Af(`동탄역 신미주`,null,`#814731`,5),d*K)}}function N(e,t,n,r,a,o,s=0){b(e,t,t>0?-K:K);let c=a*3.54;w(0,c/2,0,n,c,r,s===1?6652828:0xe3c19b),w(0,c,0,n+.6,.48,r+.4,s===2?0xe69729:0xf6e9db);for(let e=0;e<a;e++)for(let t=0;t<n-2;t+=3.25){let a=-n/2+t+2,o=e*3.54+1.83;w(a,o,r/2,3.25,3.51,.2,i([0xf4e5cf,0xf4debb,s===2?0xe69676:0xd6b38f])),w(a,o,r/2+.1,2.89,2,.25,s===1?3240337:4941693);for(let e=-1;e<=1;e++)w(a+e*.92,o,r/2+.24,.06,2,.06,0xfaf5ee);w(a,o+.42,r/2+.24,2.9,.065,.06,bf)}o&&T(0,c-1.12,r/2+.28,Math.min(n*.91,16),1.77,Af(o,s===2?`#a86233`:`#eee4d6`,s===2?`#fff`:`#263340`,8))}function P(e,t){b(e,t),S(s,0,1.82,0,.099,3.64,.099,vf);let n=kf(256,256,e=>{for(let[t,n]of[[127,`#fff`],[123,`#ed3327`],[98,`#fff`]])e.fillStyle=n,e.beginPath(),e.arc(128,128,t,0,7),e.fill();e.fillStyle=`#192632`,e.font=`134px UI`,e.textAlign=`center`,e.fillText(`30`,128,176)});T(0,3.18,.11,1.04,1.04,n),T(0,2.3,.1,1.66,.55,Af(`어린이 보호구역`,`#ffcf20`,`#222537`,4))}function ee(e,t,n,r=!1){b(e,t);let i=t<0?-1:1;if(C(0,3,0,.155,6,.155,yf),C(i*3.91,5.53,0,8.01,.097,.13,yf),r)for(let e of[3.2,6.81]){C(i*e,5.14,0,1.83,.56,.36,2372935);for(let t=-1;t<=1;t++)S(s,i*e+t*.57,5.14,.21,.41,.08,.41,t===1?4980617:1317415,0,0,t===1?wf:Sf,!1,K)}T(i*1.42,4.2,.08,4.39,.88,Af(n,`#1866ba`,`#fff`,5))}function F(e,t,n){b(e,t),C(0,1.32,0,.094,2.64,.094,vf),T(0,2.43,.08,1.24,.84,Af(n>0?`▶▶`:`◀◀`,`#ffce2e`,`#212836`,1.6))}function te(e,t){b(e);for(let e=0;e<2;e++)S(u,t,-.082,7-e*3.55,3.7,3.2,1,bf,0,0,Af([`어린이`,`보호구역`][e],null,`white`,2.5),!1,-K)}function ne(e,t,n){let i=n.face??1;b(e,t,i<0?_f:0);let a=n.frame??4346723,o=n.roof??2439499,s=n.roofTrim??8964822;C(0,2.83,0,1.96,.18,5.7,o),C(0,2.92,0,2,.055,5.76,s);for(let e=-2;e<=2;e++)C(0,2.68,e*1.16,1.69,.13,.085,a);for(let e=-1;e<=1;e++)C(.74,1.36,e*2.5,.092,2.72,.092,a),C(.74,.1,e*2.5,.16,.2,.16,8094600),e!==0&&C(.74,1.41,e*1.23,.022,2.57,2.36,bf,0,0,Cf,!1);for(let e of[-1,1]){C(-.748,1.36,e*2.5,.092,2.72,.092,a),C(0,1.42,e*2.5,1.46,2.61,.025,bf,0,0,Cf,!1);for(let t of[.14,1.03,2.11])C(0,t,e*2.5,1.56,.06,.065,a);C(.16,.24,e*1.69,.42,.48,.1,a),C(.1,.07,e*1.69,.62,.1,.16,2372932)}for(let e=0;e<5;e++)C(.38-e*.113,.5,0,.104,.078,4.37,0xba6530),e<3&&C(.486,.67+e*.113,0,.075,.1,4.37,0xd77a38);let c=kf(1024,256,(e,t,r)=>{e.fillStyle=`#113154`,e.fillRect(0,0,t,r),e.fillStyle=`#1178c6`,e.fillRect(0,0,250,r),e.fillStyle=`white`,e.beginPath(),e.roundRect(51,43,146,151,22),e.fill(),e.fillRect(63,180,24,34),e.fillRect(161,180,24,34),e.fillStyle=`#0a6aba`,e.fillRect(64,77,120,58),e.fillRect(97,54,52,10);for(let t of[81,166])e.beginPath(),e.arc(t,164,12,0,7),e.fill();e.fillStyle=`white`,e.font=`106px UI`,e.fillText(n.name,286,132,706),e.font=`48px UI`,e.fillStyle=`#addbff`,e.fillText(n.en,294,207,480),e.fillStyle=`#ffda39`,e.fillText(n.stopId,804,207)}),l=i<0?-2.62:2.62,u=i<0?_f:0;C(0,2.53,l,2.16,.585,.145,1846338),T(0,2.53,l+(i<0?-.08:.08),2.12,.544,c,u),T(1,2.72,0,4.98,.34,Af(n.name+`     `+n.stopId,`#182d43`,`#fff`,12),K);let d=kf(512,672,(e,t,i)=>{e.fillStyle=`#fcfbf4`,e.fillRect(0,0,t,i),e.fillStyle=`#1472be`,e.fillRect(0,0,t,68),e.font=`38px UI`,e.fillStyle=`white`,e.fillText(`버스 노선 안내`,23,48),e.font=`24px UI`,e.fillStyle=`#123451`,e.fillText(n.direction??`동탄초교 방면 →`,282,43),(n.buses??[`24`,`67`,`H2`,`H101`]).forEach((t,n)=>{let i=104+n*88;e.fillStyle=[`#16a561`,`#16a561`,`#197acd`,`#c03a34`,`#197acd`][n%5],e.fillRect(24,i,92,42),e.fillRect(130,i+12,352,4),e.font=`26px UI`,e.fillStyle=`white`,e.fillText(t,32,i+30);for(let t=0;t<10;t++)e.fillStyle=`#697687`,e.beginPath(),e.arc(138+t*38,i+14,6,0,7),e.fill(),e.fillRect(130+t*38,i+25,16+r()*10,5)}),e.fillStyle=`#e4ede7`,e.fillRect(24,510,462,135)});C(0,1.54,l-(i<0?-.07:.07),.97,1.23,.06,a),T(0,1.54,l+(i<0?-.04:.04),.913,1.175,d,u),T(.77,1.65,-1.25,1.06,1.22,d,K)}function re(e,t,n){b(e,t,n),w(0,2,0,30,4,27,11762e3),w(0,8.2,0,30,8.41,27,0xf2dbc0);for(let e=0;e<14;e++)for(let t=0;t<16;t++)r()<.22&&w(-14+e*2,4.65+t*.48,13.53,2,.48,.08,i([0xcb795b,0xe5a487]));for(let e of[4.12,12.45])C(0,e,0,30.6,.34,27.66,0xffad16);for(let e of[-1,1])C(e*14.93,8.31,13.51,.51,8.28,.46,0xffac14);w(0,7.3,13.59,23,5,.38,0xfaaa0e),w(0,7.3,13.81,22.6,4.58,.21,8229535);for(let e=-54;e<=54;e++)w(e*.2,7.3,13.96,.068,4.48,.11,0xacc0bb);for(let e=0;e<14;e++){let t=e*1.88-12;w(-15.03,1.8,t,.19,2.56,1.67,3296354),w(-15.14,1.8,t,.08,2.56,.06,0xf4ddbd),w(-15.16,2.24,t,.08,.07,1.68,0xf4ddbd);for(let e=0;e<2;e++)w(-15.09,6.3+e*2.48,t,.16,2.48,1.87,r()<.2?0xd9926d:0xf2d6b7)}for(let e=-6;e<=6;e++)C(e*2,1.96,13.61,1.8,2.73,.12,4547448),C(e*2,2.49,13.69,1.8,.065,.1,bf),C(e*2,1.96,13.69,.064,2.73,.1,bf);C(-15.31,7.65,0,.42,4.55,21,0xe69b17);for(let e=-5;e<=5;e++)w(-15.55,7.65,1.82*e,.12,4,1.56,6848916)}function ie(e){b(e),w(0,-.17,-31,114,.25,63,0xe2c28d),w(0,9,-48,73,18,12,0xd8ab86);for(let e=-11;e<=11;e++)for(let t=0;t<5;t++)w(e*3,1.83+3.6*t,-41.8,3,3.59,.3,i([0xeecbaa,0xf3deb9,0xce9479])),w(e*3,1.8+3.6*t,-41.6,2.54,1.87,.16,5532026),w(e*3,1.8+3.6*t,-41.45,.09,1.87,.12,bf);T(0,16.13,-41.2,19,2.36,Af(`동 탄 초 등 학 교`,`#a96648`,`#fff`,8)),w(-8.2,1.55,1.7,4.2,3.1,4.2,0xcccbc3),w(-8.2,1.82,1.7,4.24,1.2,4.24,4744055),w(-8.2,3.18,1.7,4.5,.26,4.5,0xe3e5dc);for(let e of[-4.68,4.68]){C(e,1.69,1.76,2.7,3.5,1.4,6448745),C(e,3.5,1.76,2.86,.16,1.47,0xc9c3b7);for(let t=0;t<6;t++)T(e,2.97-t*.46,2.49,.57,.49,Af(`동탄초등학교`[t],`#124b3a`,`#ffdc8e`,1))}for(let e of[-3.28,3.28])C(e,2.38,1.81,.22,4.77,.29,0xd2d9df);C(0,4.43,1.82,7.34,1.12,.15,819578),T(0,4.46,1.91,6.99,1.05,Af(`동탄초등학교`,`#117b77`,`#fff`,5));for(let e=-7;e<7;e++)for(let t=0;t<2;t++)w(e*.46+.23,.026,-t*.46,.46,.034,.46,(e+t)%2?bf:1651274);for(let e=0;e<43;e++){let t=6.35+e*.48;C(t,1.28,1.99,.057,2.58,.06,vf),C(t,1.27,1.99,.5,.1,.068,vf),C(t,2.56,1.99,.5,.08,.068,vf)}C(23,1.47,-22,1,2.99,.12,5134183),C(23,3,-22,2.74,1.65,.15,bf);for(let e=0;e<15;e++)w(23,.01,-e*2,.12,.015,2,bf);for(let t=e+1;t<e+31;t+=8)A(t,4.3,.95),A(t,-4.3,.95);for(let t=-2;t<=2;t++){b(e),w(t*28,16,-98,22,32,16,0xe0e4da);for(let e=0;e<10;e++)w(t*28,1.5+e*3.12,-89.8,20,1.84,.47,8426401)}}function ae(e){for(let t of e){let e=t.offset<0?1:-1;b(t.start+2,e*3.87),C(0,1.45,0,.1,2.95,.1,vf),C(0,2.43,0,1.98,.96,.12,1195365),T(0,2.68,.071,1.96,.43,Af(`↑  `+t.main,`#176184`,`#fff`,5));let n=t.offset<0?`↖  `:`↗  `;T(0,2.23,.071,1.96,.43,Af(n+t.name,`#276a53`,`#fff`,5))}}return{rnd:r,pick:i,frame:b,xyz:x,shape:S,box:C,block:w,sign:T,flush:E,roadRibbon:D,rail:O,lamp:k,tree:A,hedge:j,tower:M,schoolBlock:N,speedLimitSign:P,roadSignMast:ee,chevron:F,schoolZonePaint:te,busShelter:ne,dongtanGym:re,dongtanSchoolGate:ie,junctionSignposts:ae}}function Ff(e,t,n){let r=uf(t).map(t=>{let r=Kd(n([0xf7faf6,0xfaf9f1,3556440,7644618,0xffcb26]));return e.add(r),{lane:t,model:r}});return e=>{for(let{lane:n,model:i}of r){let{position:r,yaw:a}=df(t,n,e);i.position.copy(r),i.rotation.y=a}}}var If=new Set([`robot`,`sprinkler`,`ball`]),Lf=new Set([`G`,`U`]),Rf=new Set([`C`,`K`,`M`,`ball`]),zf=.25,Bf=1.1,Vf=e=>e===`W`||e===`sprinkler`,Hf=e=>Lf.has(e),Uf=e=>e===`V`;function Wf(e){return(.34+2.2*e)*(1-e)}function Gf(e,t,n){let r=.6,i=n?1.25:.88;for(let n=0;n<3;n++){if(e<r){let n=e/r;return(t+4*i*n)*(1-n)}e-=r,r*=.6,i*=.36,t=0}return 0}function Kf(e,t){let n=t+e.s*.17;if(e.kind===`ball`){let t=n/.62%1,r=1.25*Math.sin(n*1.95),i=zf+1.88*t*(1-t);return{x:e.x+r,y:i,roll:-r/zf,width:.45,clearance:i+zf}}if(e.kind===`robot`){let t=n*1.35;return{x:e.x+Math.sin(t),yaw:.55*Math.cos(t),width:.6,clearance:.85}}if(e.kind===`sprinkler`)return{x:e.x,yaw:n*2.4,width:.44,clearance:.38}}function qf(e,t,n,r){let i=Math.cos(e.yaw),a=Math.sin(e.yaw),o=Math.abs(t*i+n*a);return Math.abs(n*i-t*a)<.24&&o<=1.1&&r<=Wf(o/1.1)+.05}var Jf=new Set([`X`,`S`,`A`]),Yf=new Set([`M`,`T`]),Xf=202609;function Zf(e=new Date){let t=e.getFullYear(),n=e.getMonth()+1,r=e.getDate();return t*1e4+n*100+r}function Qf(e=new Date){return`${e.getMonth()+1}/${e.getDate()}`}function $f(e=`random`,t=new Date){return e===`standard`?Xf:e===`daily`?Zf(t):(Math.random()*0x7fffffff|0)+1}function ep(e){let t=e>>>0||1;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var tp=[`3학년 1반`,`3학년 2반`,`3학년 3반`,`3학년 4반`,`3학년 5반`,`3학년 6반`],np=[{index:0,row:0,side:-1,z:-56,offsetS:56,kind:`side`,originX:-3.98,originZ:-56,rotY:Math.PI/2},{index:1,row:0,side:1,z:-56,offsetS:56,kind:`side`,originX:3.98,originZ:-56,rotY:-Math.PI/2},{index:2,row:1,side:-1,z:-71,offsetS:71,kind:`side`,originX:-3.98,originZ:-71,rotY:Math.PI/2},{index:3,row:1,side:1,z:-71,offsetS:71,kind:`side`,originX:3.98,originZ:-71,rotY:-Math.PI/2},{index:4,row:2,side:-1,z:-88,offsetS:88,kind:`end`,originX:-1.88,originZ:-88,rotY:0},{index:5,row:2,side:1,z:-88,offsetS:88,kind:`end`,originX:1.88,originZ:-88,rotY:0}];function rp(e=pd,t=null){let n=typeof e==`string`?hd(e):e,r=n.classroom?.room??`3학년 2반`,i=[...tp];if(t!=null){let e=ep((t^5351363)+n.id.charCodeAt(0)*9973>>>0);for(let t=i.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[i[t],i[n]]=[i[n],i[t]]}}else{let e=(n.classroom?.side??1)<0?4:5,t=i.indexOf(r);t>=0&&t!==e&&([i[t],i[e]]=[i[e],i[t]])}let a=Math.max(0,i.indexOf(r)),o=np[a];return{rooms:i,targetRoom:r,targetSlot:a,slot:o,targetSide:o.side}}function ip(e,t,n){if(t<12||t>e.finish-6||e.gate&&Math.abs(t-e.gate)<6||e.hallway&&Math.abs(t-e.hallway.entry)<5)return!1;if(e.gate!=null){for(let n of np)if(n.kind===`side`&&Math.abs(t-(e.gate+n.offsetS))<4.5)return!1}for(let r of e.signals)if(!(r.onlyMain&&n)&&t>=r.stop-5&&t<=r.clear+4)return!1;for(let r of e.branches)if(Math.abs(t-r.start)<5||Math.abs(t-r.end)<5||n===r.id&&r.driveway&&Math.abs(t-r.driveway.s)<9)return!1;return!0}var ap={shinmiju:{normal:[{s:92,type:`gateJump`},{s:441,type:`slalom`,branch:`park`}],hard:[{s:184,type:`slalom`},{s:236,type:`jumpSlide`},{s:291,type:`gateJump`}]},thesharp:{normal:[{s:194,type:`jumpSlide`,main:`stream`},{s:230,type:`slalom`,branch:`stream`}],hard:[{s:31,type:`slalom`},{s:147,type:`gateJump`},{s:382,type:`gateJump`,main:`plaza`}]},eileen:{normal:[{s:82,type:`jumpSlide`},{s:205,type:`slalom`,branch:`garden`}],hard:[{s:293,type:`gateJump`},{s:356,type:`slalom`},{s:419,type:`gateJump`}]}};function op(e=pd,t=null,n=`normal`,r=`clear`){let i=typeof e==`string`?hd(e):e,a=t!=null,o=a?ep(t):null,s=e=>o?e[Math.floor(o()*e.length)]:e[0],c=i.obstaclePools??{main:[`C`,`B`,`W`],tall:[`X`]},l=new Map,u=new Map,d=[];for(let[e,t,n,r,f]of i.roadwork){let p=r===`branch`?f:void 0,m=r===`main`?f:void 0,h=p?`b:`+p:m?`m:`+m:`shared`,g=e,_=t,v=n;if(a){let n=l.get(h)??-1/0,r=Hf(t)?2.4:6.4,a=e+(o()*r-r/2);if(ip(i,a,p)&&a-n>=10&&(g=Number(a.toFixed(1))),If.has(t))v=Number(((o()-.5)*.6).toFixed(2));else if(Hf(t))_=o()<.5?`G`:`U`,v=Number(((o()-.5)*.35).toFixed(2));else if(Yf.has(t)||i.hallway&&e>=i.hallway.entry){_=s([`M`,`T`]);let e=o()<.5?-1:1;v=Number((e*(.35+o()*.85)).toFixed(2))}else if(Jf.has(t)){_=s(c.tall??[t]);let e=o()<.5?-1:1;v=Number((e*(.85+o()*.45)).toFixed(2))}else{_=s(p&&c[p]?c[p]:c.main);let e=u.get(h)??0,t=p?.52:.62,n=p?.58:.68,r=p?.52:.7;if(e>=1||o()<.65)v=Number(((o()-.5)*t).toFixed(2)),u.set(h,0);else{let t=o()<.5?-1:1;v=Number((t*(n+o()*r)).toFixed(2)),u.set(h,e+1)}}}l.set(h,g),d.push({s:g,kind:_,x:v,branch:p,main:m,done:!1})}let f=ap[i.id];if(f){let e=n===`hard`?[...f.normal,...f.hard]:[...f.normal],t=s(c.tall??[`X`]),r=(c.main??[`C`,`B`]).filter(e=>e!==`W`),i=r.length?s(r):`B`;for(let n of e){let{s:e,type:r,branch:a,main:s}=n,c=o&&o()<.5?-1:1,l=a?.86:1;if(r===`gateJump`){let n=Number((1.46*l).toFixed(2));d.push({s:e,kind:t,x:-n,branch:a,main:s,done:!1,pattern:r},{s:e,kind:i,x:0,branch:a,main:s,done:!1,pattern:r},{s:e,kind:t,x:n,branch:a,main:s,done:!1,pattern:r})}else if(r===`jumpSlide`){let t=o&&o()<.5?`U`:`G`;d.push({s:e,kind:i,x:0,branch:a,main:s,done:!1,pattern:r},{s:Number((e+8.6).toFixed(1)),kind:t,x:0,branch:a,main:s,done:!1,pattern:r})}else if(r===`slalom`){let n=Number((.92*l*c).toFixed(2));d.push({s:e,kind:t,x:n,branch:a,main:s,done:!1,pattern:r},{s:Number((e+6.8).toFixed(1)),kind:i,x:-n,branch:a,main:s,done:!1,pattern:r})}}}for(let[e,t,n,r]of i.blindSpots??[]){let i=n===`branch`?r:void 0,a=n===`main`?r:void 0;d.push({s:e,kind:`V`,x:t,branch:i,main:a,done:!1})}let p=[];if(r===`rain`){let e=[[23,.55],[Math.round(i.gate*.45),-.45]];for(let[t,n]of e)ip(i,t,void 0)&&p.push({s:t,kind:`umbrella`,x:n,umbrella:!0,done:!1});for(let e of[34,162,248,498]){if(!ip(i,e,void 0)||i.branches.some(t=>e>=t.start-4&&e<=t.end+4)||d.some(t=>!t.branch&&Math.abs(t.s-e)<7.5))continue;let t=o?Number(((o()-.5)*1.6).toFixed(2)):e%2==0?-.55:.55;d.push({s:e,kind:`W`,x:t,done:!1})}}let m=[...d,...p];for(let[e,t,n,r]of i.pickups){let s=n===`branch`?r:void 0,c=n===`main`?r:void 0,l=e,u=t;if(a){let t=e+(o()*5.2-2.6);ip(i,t,s)&&ip(i,t+4.5,s)&&(l=Number(t.toFixed(1)));let n=o()<.5?-1:1,r=s?1.15:1.42;u=Number((n*(.7+o()*(r-.7))).toFixed(2));let a=d.find(e=>Jf.has(e.kind)&&e.branch===s&&e.main===c&&e.s>=l-3&&e.s<=l+7.5&&Math.abs(e.x-u)<1.1);a&&(u=Number((-Math.sign(a.x||1)*(s?1.05:1.25)).toFixed(2)))}s&&(u=Math.max(-1.35,Math.min(1.35,u)));for(let e=0;e<3;e++)m.push({kind:`star`,s:l+e*2.25,x:u+Math.sign(u)*(e-1)*.24,star:!0,branch:s,main:c,done:!1})}return m.sort((e,t)=>e.s-t.s)}var sp=new Map,cp=null,lp=null,up=null,dp=null;function fp(){if(cp)return cp;let e=Of(512,512,(e,t,n)=>{e.fillStyle=`#ede7d8`,e.fillRect(0,0,t,n);let r=t/4,i=n/4,a=[`#f2ecdf`,`#ebe4d4`,`#f5f0e4`,`#e8e0cf`];for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.fillStyle=a[(t*3+n)%a.length],e.fillRect(n*r+2,t*i+2,r-4,i-4);let{rnd:o}=Df(314);for(let r=0;r<900;r++)e.fillStyle=r%3?`#c8bea844`:`#ffffff77`,e.fillRect(o()*t,o()*n,2+o()*3,2+o()*3)});return e.repeat.set(3,22),cp=new Zo({map:e})}function pp(){if(lp)return lp;let e=Of(512,512,(e,t,n)=>{e.fillStyle=`#d8a66e`,e.fillRect(0,0,t,n);let r=t/8,i=[`#dba971`,`#d19b62`,`#e1b27c`,`#cc955c`];for(let t=0;t<8;t++){e.fillStyle=i[t%i.length],e.fillRect(t*r+1,0,r-2,n),e.fillStyle=`#b47f4a`,e.fillRect(t*r,0,2,n);for(let i=t%2*128;i<n;i+=256)e.fillRect(t*r,i,r,2)}});return e.repeat.set(2,3),lp=new Zo({map:e})}function mp(){if(up)return up;let e=Of(512,512,(e,t,n)=>{e.fillStyle=`#c8c3b8`,e.fillRect(0,0,t,n);let r=t/6,i=n/8,a=[`#dcd8ce`,`#d2cec4`,`#e3dfd6`,`#ccc8be`];for(let t=0;t<8;t++)for(let n=0;n<6;n++)e.fillStyle=a[(t*5+n)%a.length],e.fillRect(n*r+2,t*i+2,r-4,i-4)});return e.repeat.set(2,8),up=new Zo({map:e})}function hp(){return dp||=[kf(512,256,(e,t,n)=>{e.fillStyle=`#337c5b`,e.fillRect(0,0,t,n),e.strokeStyle=`#c9935b`,e.lineWidth=14,e.strokeRect(7,7,t-14,n-14),e.fillStyle=`#fff5b8`,e.font=`bold 34px UI`,e.textAlign=`center`,e.fillText(`우리 반 미술 전시회`,t/2,48),[[`#fff8e6`,`#ff8c6b`,`#55b884`],[`#eef8ff`,`#ffd13b`,`#3a86d9`],[`#fff0f5`,`#8796a8`,`#ff7b98`],[`#f4ffe8`,`#ff9b3d`,`#4ea854`]].forEach(([t,n,r],i)=>{let a=30+i*116;e.fillStyle=t,e.fillRect(a,68,98,152),e.fillStyle=r,e.fillRect(a+12,146,74,58),e.fillStyle=n,e.beginPath(),e.arc(a+49,118,22,0,Math.PI*2),e.fill()})}),kf(512,256,(e,t,n)=>{e.fillStyle=`#2d5c88`,e.fillRect(0,0,t,n),e.strokeStyle=`#d9a466`,e.lineWidth=14,e.strokeRect(7,7,t-14,n-14),e.fillStyle=`#ffe56b`,e.font=`bold 36px UI`,e.textAlign=`center`,e.fillText(`동탄초 알림판`,t/2,54);for(let t=0;t<3;t++){let n=34+t*154;e.fillStyle=[`#fffef5`,`#fff2cc`,`#e8f7ff`][t],e.fillRect(n,76,134,144),e.fillStyle=`#2c4663`;for(let t=0;t<4;t++)e.fillRect(n+16,104+t*26,98-t%2*24,10)}})]}function gp(e,t,n,r=`#ffffff`){return kf(512,160,(i,a,o)=>{i.fillStyle=t,i.fillRect(0,0,a,o),i.strokeStyle=n,i.lineWidth=12,i.strokeRect(6,6,a-12,o-12),i.fillStyle=r,i.textAlign=`center`,i.textBaseline=`middle`,i.font=`bold 74px UI`,i.fillText(e,a/2,o*.54,a*.88)})}function _p(e){let t=`clsSign_`+e;if(sp.has(t))return sp.get(t);let n=kf(560,170,(t,n,r)=>{t.fillStyle=`#145369`,t.fillRect(0,0,n,r),t.strokeStyle=`#ffdf5c`,t.lineWidth=14,t.strokeRect(8,8,n-16,r-16),t.fillStyle=`#ffffff`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`bold 92px UI`,t.fillText(e,n/2,r*.54,n*.86)});return sp.set(t,n),n}function vp(e,t,n=!0){let r=`chalk_${e}_${n?t:`std`}`;if(sp.has(r))return sp.get(r);let i=kf(640,300,(r,i,a)=>{r.fillStyle=`#20553e`,r.fillRect(0,0,i,a),r.strokeStyle=`#a87040`,r.lineWidth=18,r.strokeRect(9,9,i-18,a-18),r.fillStyle=`#fffef2`,r.textAlign=`center`,r.font=`bold 64px UI`,r.fillText(e,i/2,112),r.fillStyle=`#ffe985`,r.font=`bold 44px UI`,r.fillText(n?`${t} 어서 와!`:`동탄초등학교 3학년`,i/2,186),r.fillStyle=`#bfe8d2`,r.font=`28px UI`,r.fillText(`오늘도 즐거운 하루 ♥`,i/2,242)});return sp.set(r,i),i}function yp(e){let t=`mat_`+e;if(sp.has(t))return sp.get(t);let n=kf(512,512,(t,n,r)=>{t.fillStyle=`#fdf4cf`,t.fillRect(0,0,n,r),t.strokeStyle=`#186a73`,t.lineWidth=22,t.strokeRect(18,18,n-36,r-36),t.fillStyle=`#186a73`,t.beginPath(),t.moveTo(n/2,74),t.lineTo(n/2+112,208),t.lineTo(n/2+48,208),t.lineTo(n/2+48,304),t.lineTo(n/2-48,304),t.lineTo(n/2-48,208),t.lineTo(n/2-112,208),t.closePath(),t.fill(),t.fillStyle=`#142740`,t.font=`bold 82px UI`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,n/2,404,n*.86)});return sp.set(t,n),n}function bp(){return kf(256,256,(e,t,n)=>{e.fillStyle=`#ffffff`,e.beginPath(),e.arc(128,128,118,0,Math.PI*2),e.fill(),e.lineWidth=14,e.strokeStyle=`#25394f`,e.stroke(),e.fillStyle=`#25394f`;for(let t=0;t<12;t++){let n=t*Math.PI/6;e.beginPath(),e.arc(128+Math.sin(n)*92,128-Math.cos(n)*92,t%3==0?8:4,0,Math.PI*2),e.fill()}e.strokeStyle=`#1d2d40`,e.lineCap=`round`,e.lineWidth=12,e.beginPath(),e.moveTo(128,128),e.lineTo(80,152),e.stroke(),e.strokeStyle=`#e53e30`,e.lineWidth=8,e.beginPath(),e.moveTo(128,128),e.lineTo(106,54),e.stroke(),e.fillStyle=`#e53e30`,e.beginPath(),e.arc(128,128,10,0,Math.PI*2),e.fill()})}var xp=new li({color:0xfffef4}),Sp=new li({color:0xcceeff});function Cp(e,t,n){let r=n.gate??n.finish,i=n.classroom??{room:`3학년 2반`,otherRoom:`3학년 3반`,side:1,hallRooms:[[`교무실`,`보건실`],[`도서실`,`음악실`],[`3학년 1반`,`3학년 4반`]]},{rnd:a,pick:o}=Df(907),{cube:s,trunk:c,crown:l,leaf:u,plane:d}=xf,f=new On;f.position.copy(t.at(r,0,0)),f.rotation.y=t.yaw(r),e.add(f);let p=new Map,m=new $t,h=new H,g=new H,_=new kt,v=new un(0,0,0,`YXZ`);function y(e,t,n,r,i,a,o,s,c=0,l=Sf,u=!1,d=0){let f=e.id+`_`+l.id+`_`+u,y=p.get(f);y||(y={geo:e,material:l,cast:u,items:[]},p.set(f,y)),_.setFromEuler(v.set(d,c,0)),y.items.push([m.compose(h.set(t,n,r),_,g.set(i,a,o)).clone(),s])}let b=(e,t,n,r,i,a,o,c=0)=>y(s,e,t,n,r,i,a,o,c,Sf,!1),x=(e,t,n,r,i,a,o,c=0,l=Sf,u=!0)=>y(s,e,t,n,r,i,a,o,c,l,u),S=(e,t,n,r,i,a,o=0,s=0)=>y(d,e,t,n,r,i,1,0xffffff,o,a,!1,s);function C(e,t,n=1){y(c,e,1.45*n,t,.34*n,2.9*n,.34*n,7555385,0,Sf,!0),y(l,e,3.6*n,t,3.3*n,3.3*n,3.1*n,o([4685900,6132809,7644748]),a(),Sf,!0),y(u,e+.55*n,4.1*n,t+.3*n,2.3*n,2.2*n,2.1*n,8959557,a(),Sf,!1)}b(0,-.17,-14,114,.25,32,0xe2c28d);let w=new W(new Po(7.2,28.4),mp());w.rotation.x=-K,w.position.set(0,.015,-14.1),w.receiveShadow=!0,f.add(w);for(let e of[-3.68,3.68])b(e,.06,-14,.26,.14,28.2,0xdedad0);b(-8.2,1.55,1.7,4.2,3.1,4.2,0xcccbc3),b(-8.2,1.82,1.7,4.24,1.2,4.24,4744055),b(-8.2,3.18,1.7,4.5,.26,4.5,0xe3e5dc);for(let e of[-4.68,4.68]){x(e,1.69,1.76,2.7,3.5,1.4,6448745),x(e,3.5,1.76,2.86,.16,1.47,0xc9c3b7);for(let t=0;t<6;t++)S(e,2.97-t*.46,2.49,.57,.49,Af(`동탄초등학교`[t],`#124b3a`,`#ffdc8e`,1))}for(let e of[-3.28,3.28])x(e,2.38,1.81,.22,4.77,.29,0xd2d9df);x(0,4.43,1.82,7.34,1.12,.15,819578),S(0,4.46,1.91,6.99,1.05,Af(`동탄초등학교`,`#117b77`,`#fff`,5));for(let e=0;e<40;e++){let t=6.35+e*.48;x(t,1.28,1.99,.057,2.58,.06,vf),x(t,1.27,1.99,.5,.1,.068,vf),x(t,2.56,1.99,.5,.08,.068,vf)}x(22,1.47,-18,1,2.99,.12,5134183),x(22,3,-18,2.74,1.65,.15,bf);for(let e=0;e<12;e++)b(22,.01,-e*2-2,.12,.015,2,bf);for(let e of[-5,-13,-21])C(-5.2,e,.96),C(5.2,e,.96);b(-21.1,9,-34,34,18,12,0xd8ab86),b(21.1,9,-34,34,18,12,0xd8ab86),b(0,11.35,-34,8.4,13.3,12,0xd8ab86);for(let e=-11;e<=11;e++)for(let t=0;t<5;t++)Math.abs(e)<=1&&t<=1||(b(e*3,1.83+3.6*t,-27.9,3,3.59,.28,o([0xeecbaa,0xf3deb9,0xce9479])),b(e*3,1.8+3.6*t,-27.7,2.54,1.87,.16,5532026),b(e*3,1.8+3.6*t,-27.56,.09,1.87,.12,bf));S(0,16,-27.3,19,2.36,Af(`동 탄 초 등 학 교`,`#a96648`,`#fff`,8)),b(0,4.46,-26.4,9.2,.42,3.6,2513507),b(0,4.72,-26.4,9.4,.14,3.8,0xe8e5dc);for(let e of[-4.25,4.25])x(e,2.2,-25.1,.46,4.4,.46,0xe3dfd4);S(0,4.46,-24.55,6.8,.68,gp(`중앙현관 · 1층 교실`,`#175a60`,`#ffe066`,`#ffffff`));for(let e of[-3.52,3.52])x(e,1.95,-28.05,1.05,3.9,.08,0xd8f1f8,0,Cf,!1),x(e,1.95,-28.05,1.12,.08,.12,3886428),x(e-Math.sign(e)*.52,1.95,-28.05,.08,3.9,.12,3886428);b(0,.022,-28.3,6.2,.018,2.2,3106894);let T=new W(new Po(8.2,61),fp());T.rotation.x=-K,T.position.set(0,.016,-58.5),T.receiveShadow=!0,f.add(T),b(0,.019,-63,.12,.005,49,5023363);for(let e of[-.14,.14])b(e,.019,-63,.04,.005,49,0xf2c84b);b(0,4.56,-58.5,9,.22,61.5,0xf6f3ea),b(0,11.4,-69,18,13.4,58,0xd8ab86);for(let e=-31;e>=-86;e-=5.5)b(0,4.44,e,8.2,.12,.24,0xded9cb),y(s,0,4.45,e-2.75,2.35,.06,.56,0xfffef4,0,xp,!1);for(let e of[-1,1]){b(e*4.35,2.25,-33,.36,4.5,10.2,0xf3eee1),x(e*3.82,.72,-33.5,.62,1.44,6.2,0xc9935a),x(e*3.82,1.46,-33.5,.68,.08,6.3,0x9b6b3a);for(let t=0;t<6;t++){let n=-30.9-t*1.02,r=[7127741,0xffcf56,0xff8a7a,8173288,9294206,0xf7b267][t];b(e*3.49,.74,n,.05,1.24,.88,r),b(e*3.46,.74,n,.04,.04,.88,0x9b6b3a),b(e*3.46,1.06,n,.04,.04,.88,0x9b6b3a),b(e*3.46,.42,n,.04,.04,.88,0x9b6b3a)}S(e*4.14,2.38,-33.5,3.8,.86,gp(e<0?`실내화로 갈아신어요!`:`${i.room} → 1층 복도 직진`,e<0?`#2b6a8c`:`#137c6d`,`#ffe066`),e<0?K:-K)}for(let e of[-1,1])x(e*3.98,2.25,-38,.42,4.5,.42,0xe5dfd0);b(0,4.18,-38,8.2,.56,.42,0xe5dfd0),S(0,4.14,-37.76,4.8,.48,gp(`동탄초 1층 복도 · 교실`,`#204d73`,`#ffe066`));function E(e,t,n){let r=t-n,i=(t+n)/2;b(e*4.02,2.82,i,.3,3.34,r,0xf6f1e4),b(e*3.92,.65,i,.16,1.02,r,0xcf9b63),b(e*3.9,1.18,i,.2,.08,r,0xa87542),b(e*3.9,.07,i,.2,.14,r,4542556)}for(let e of[-1,1]){E(e,-38,-54.32),E(e,-57.68,-69.32),E(e,-72.68,-88);for(let t of[-56,-71]){b(e*4.02,3.68,t,.3,1.68,3.44,0xf6f1e4),x(e*3.96,2.88,t,.38,.14,3.44,0x9e6a39);for(let n of[-1.72,1.72])b(e*3.9,2.24,t+n,.22,4.46,.22,0xe7e0d0)}for(let t of[-40,-48,-61,-66,-76,-85.5])b(e*3.86,2.25,t,.16,4.46,.22,0xe7e0d0)}let D=hp(),O=bp();for(let[e,t]of[[-1,`교무실`],[1,`보건실`]]){let n=e*3.84;x(n,1.32,-43,.12,2.64,1.95,0xb87e45),x(n-e*.04,1.85,-43,.08,1.05,1.25,0xcbe8f6,0,Sp,!1),x(n-e*.06,1.18,-42.35,.06,.34,.06,4543330),x(e*3.3,3.06,-43,1.16,.44,.09,2110794),S(e*3.3,3.06,-42.945,1.12,.38,gp(t,`#3a5578`,`#ffe066`)),S(e*3.3,3.06,-43.055,1.12,.38,gp(t,`#3a5578`,`#ffe066`),_f),x(n,1.92,-63.5,.1,1.45,4.6,0xbbe2f7,0,Sp,!1),x(n-e*.05,1.92,-63.5,.08,.07,4.7,0xffffff);for(let t of[-65.8,-63.5,-61.2])x(n-e*.05,1.92,t,.08,1.52,.08,0xffffff);x(n-e*.18,.58,-63.5,.38,1.12,4.4,0xd4a46a);for(let t=-1;t<=1;t++)b(n-e*.38,.58,-63.5+t*1.4,.03,.96,1.22,t===0?0xe8c488:0xdeb679)}S(-3.82,2.02,-50.2,2.35,1.18,D[0],K),S(3.82,2.02,-50.2,2.35,1.18,D[1],-K),S(-3.82,3.42,-63.5,.72,.72,O,K),x(3.78,1.25,-75.3,.24,1.22,.72,0xd93b32),S(3.64,1.56,-75.3,.58,.26,Af(`소화전`,`#ffffff`,`#c92a22`,3),-K);for(let e of[-1,1]){x(e*3.86,2.35,-80.8,.1,2.1,5.2,0xd2f0ff,0,Sp,!1);for(let t of[-83.4,-80.8,-78.2])x(e*3.8,2.35,t,.08,2.16,.09,0xffffff);x(e*3.8,2.35,-80.8,.08,.09,5.3,0xffffff)}b(0,2.24,-88,.44,4.48,.44,0xf2ede0),b(0,.65,-87.92,.48,1.02,.48,0xcf9b63);for(let e of[-1,1])b(e*3.78,2.24,-88,.48,4.48,.44,0xf2ede0);b(0,3.7,-88,8.1,1.68,.44,0xf2ede0);for(let e of[-1.88,1.88])x(e,2.88,-87.98,3.38,.14,.48,0x9e6a39);for(let e=-2;e<=2;e++){b(e*28,16,-142,22,32,16,0xe0e4da);for(let t=0;t<10;t++)b(e*28,1.5+t*3.12,-133.8,20,1.84,.47,8426401)}let k=new U;for(let{geo:e,material:t,cast:n,items:r}of p.values()){let i=new Mi(e,t,r.length);i.castShadow=n,i.receiveShadow=!t.isMeshBasicMaterial,r.forEach(([e,t],n)=>{i.setMatrixAt(n,e),i.setColorAt(n,k.set(t))}),i.computeBoundingSphere(),f.add(i)}function A(e,t,n,r,i,a=0,o=0){let s=new W(e,t);return s.position.set(n,r,i),s.rotation.set(o,a,0),s}let j=new Zo({color:0xb98047}),M=new Zo({color:9263917}),N=new Zo({color:0xfbf5e6}),P=new Zo({color:0xdfb174}),ee=new Zo({color:6063528}),F=new Zo({color:3885400}),te=new Zo({color:1064014}),ne=n.character?.name??`친구`,re=np.map(e=>{let t=new On;t.position.set(e.originX,0,e.originZ),t.rotation.y=e.rotY,f.add(t);let n=e.kind===`end`?e.side*1.18:1.18;t.add(A(new ua(.95,2.8,.1),j,n,1.4,-.06)),t.add(A(new ua(.68,1.05,.12),Sp,n,1.98,-.06));let r=e.kind===`end`?1.55:1.32,i=A(new Po(e.kind===`end`?2.45:2.35,e.kind===`end`?2.2:1.95),yp(`3학년 1반`),0,.024,r,0,-K);t.add(i),t.add(A(new ua(3.08,.82,.12),te,0,3.48,.24));let a=A(new Po(3,.76),_p(`3학년 1반`),0,3.48,.31);t.add(a);let o=null,s=null;if(e.kind===`side`){let t=e.side*2.74;f.add(A(new ua(.28,.12,.12),F,e.side*3.82,3.04,e.z)),f.add(A(new ua(2.04,.68,.1),te,t,3.04,e.z)),o=A(new Po(1.96,.62),_p(`3학년 1반`),t,3.04,e.z+.06),s=A(new Po(1.96,.62),_p(`3학년 1반`),t,3.04,e.z-.06,_f),f.add(o,s)}let c=A(new Po(3.7,8.8),pp(),0,.018,-4.5,0,-K);c.receiveShadow=!0,t.add(c),t.add(A(new ua(3.8,.18,9),N,0,4.38,-4.5)),t.add(A(new ua(1.8,.06,.6),xp,0,4.28,-3.8)),t.add(A(new ua(1.8,.06,.6),xp,0,4.28,-6.6)),t.add(A(new ua(.24,4.4,9),N,-1.85,2.2,-4.5)),t.add(A(new ua(.24,4.4,9),N,1.85,2.2,-4.5)),t.add(A(new ua(3.9,4.4,.24),N,0,2.2,-8.8));let l=A(new Po(3.15,1.48),vp(`3학년 1반`,ne,!1),0,2.02,-8.62);t.add(l),t.add(A(new ua(3.18,.08,.14),M,0,1.25,-8.56)),t.add(A(new ua(.68,.94,.46),j,1.28,.47,-7.92));for(let e of[-5.95,-7.1])for(let n of[-1.18,1.18])t.add(A(new ua(.74,.06,.5),P,n,.66,e)),t.add(A(new ua(.64,.58,.4),F,n,.34,e)),t.add(A(new ua(.44,.38,.4),ee,n,.22,e+.38)),t.add(A(new ua(.44,.36,.06),ee,n,.58,e+.56));return{slot:e,matMesh:i,lintelSign:a,corridorSignFront:o,corridorSignBack:s,chalkboardMesh:l}});function ie(e){let t=e??rp(n,null),r=t.rooms??[],a=t.targetRoom??i.room;for(let e=0;e<re.length;e++){let n=r[e]??`3학년 ${e+1}반`,i=e===t.targetSlot||n===a,o=re[e],s=_p(n);o.lintelSign.material=s,o.corridorSignFront&&(o.corridorSignFront.material=s),o.corridorSignBack&&(o.corridorSignBack.material=s),o.matMesh.material=yp(n),o.chalkboardMesh.material=vp(n,ne,i)}}function ae(e){let t=rp(n,null),r=e<0?4:5,i=[...t.rooms],a=i.indexOf(t.targetRoom);a>=0&&a!==r&&([i[a],i[r]]=[i[r],i[a]]),ie({...t,rooms:i,targetSlot:r})}return ie(rp(n,null)),{setClassroomPlan:ie,setClassroomSide:ae}}function wp(e,t){let n=Pf(e,t,27),{rnd:r,pick:i,frame:a,shape:o,box:s,block:c,sign:l,roadRibbon:u,rail:d,lamp:f,tree:p,hedge:m,tower:h}=n,{pipe:g,crown:_,leaf:v,plane:y}=xf,{paving:b,red:x,asphalt:S,redAsphalt:C,tactile:w}=Mf(),T={body:0xeaece9,podium:7303798,podiumH:6,stripe2:4413282,roof:0xd9dde0,numColor:`#ffffff`,noDefaultBrand:!0};a(0),c(40,-.62,230,1100,.56,600,9616996),c(40,-.62,-420,1100,.56,600,9616996),a(148),c(-165,-.62,-165,300,.56,460,9616996),a(148),c(210,-.62,-195,290,.56,420,9616996),a(148),c(50,-.62,-268,160,.56,350,9616996);let[E,D]=t.route.signals;for(let[e,t,n]of[[-46,E.curb,-1.98],[E.clear,D.curb,1.82],[D.clear,476.2,1.82]]){u(e,t,-3.18,3.18,0,b,5.12);for(let n of[-3.12,2.49])u(e,t,n,n+.63,.006,x,5.12,.1);u(e,t,-3.45,-3.15,0,0xe4dfd3),u(e,t,3.15,3.45,0,0xe4dfd3),u(e,t,n,n+.32,.011,w,.32);for(let n of[-3.36,3.36])u(e,t,n-.08,n+.08,-.09,9739688)}for(let{curb:e,clear:n}of t.route.signals){u(e,n,-4.1,4.1,-.014,S,7);for(let t=e+.5;t<n-.4;t+=1.06)a(t),c(0,-.006,0,6.2,.012,.54,yf)}a(0),c(-16.2,-.2,-100,25.5,.15,480,6450040),c(-16.2,-.11,-100,3.6,.24,480,6856263),c(-25.8,-.118,2,6.4,.014,72,0xb95c55),c(-16.2,.45,8,1.35,.9,2.2,0xe87b1e),c(-16.2,.92,8,1.42,.08,2.28,0xd46212);for(let e of[-7.8,-11.4,-20.8,-24.4])for(let t=-220;t<45;t+=7)c(e,-.115,t,.13,.02,3.8,bf);for(let e=-220;e<45;e+=10)e>-124&&e<-68||(a(0),c(-16.2,.36,e,2.6,.72,7.5,4949825),p(-e,-16.2,.72));a(0),c(-31.8,-.1,-95,5.8,.22,320,0xc8c3b8),a(96),c(0,-2.55,0,290,.2,52,7054921),c(0,-1.4,25,290,2.3,4.5,7975509),c(0,-1.4,-25,290,2.3,4.5,7975509),c(0,-2.38,0,290,.1,9.6,4630998);for(let e=-110;e<=110;e+=6)c(e,-2.31,-1.8+(e%12==0?3.2:0),3.4,.02,1.4,0xa8ebff);c(0,-2.4,-13.2,290,.06,2.9,0xc28a72),c(0,-2.4,13.2,290,.06,2.9,0xc28a72),a(96),c(-15.5,-.43,0,38,.55,58,0x9ba2a8);for(let e of[-15,0,15])c(-15.5,-1.5,e,34,2.2,1.2,9278619);a(148),c(-9.42,-.11,-165,12.05,.14,590,6713213),c(-6.45,-.032,-28,4.9,.015,68,0xb35d55);for(let e of[-3.75,-9.42,-15.08])c(e,-.03,-165,.16,.015,570,yf);c(-18.5,-.06,-70,5.8,.2,165,0xcac6bc),c(0,-.06,-242,6.2,.2,138,0xcac6bc);for(let e=-12;e>-135;e-=4.2)a(148),o(g,-9.42,.34,e,.1,.72,.1,2501942),o(g,-9.42,.56,e,.108,.11,.108,yf),o(g,-9.42,.24,e,.108,.11,.108,yf);for(let e=-175;e>-278;e-=4.2)Math.abs(e+218.5)<4||(a(148),o(g,-9.42,.34,e,.1,.72,.1,0xd85527),o(g,-9.42,.54,e,.108,.1,.108,bf));cf(t,a,c);for(let[e,t]of[[45,-6.65],[186,-6.5],[255,-6.5],[356,6.5]])a(e),o(y,t,-.02,0,3.6,4,1,bf,0,0,Af(`30`,null,`white`,1.4),!1,-K),n.schoolZonePaint(e+14,t);n.busShelter(4.2,3.62,{face:-1,frame:3880242,roof:2959398,roofTrim:8090992,name:`더샵센트럴시티2·행복주택`,en:`The Sharp 2 · Haengbok`,stopId:`55404`,buses:[`24`,`67`,`H2`,`H101`],direction:`동탄초교 방면 →`});let O=kf(1536,420,(e,t,n)=>{e.fillStyle=`#f6f7f5`,e.fillRect(0,0,t,n),e.fillStyle=`#ffcb2f`,e.beginPath(),e.roundRect(1020,175,360,145,22),e.fill(),e.fillStyle=`#e7f5ff`;for(let t=0;t<4;t++)e.fillRect(1055+t*76,198,56,54);e.fillStyle=`#253240`,e.beginPath(),e.arc(1105,322,28,0,7),e.arc(1305,322,28,0,7),e.fill(),e.fillStyle=`#ffffff`,e.strokeStyle=`#738291`,e.lineWidth=6,e.fillRect(120,115,220,145),e.strokeRect(120,115,220,145),e.fillStyle=`#d9383a`,e.beginPath(),e.arc(230,187,36,Math.PI,0),e.fill(),e.fillStyle=`#1f5aa8`,e.beginPath(),e.arc(230,187,36,0,Math.PI),e.fill(),e.fillStyle=`#243c56`,e.font=`68px UI`,e.fillText(`친환경 기업친화도시 화성`,415,190),e.fillStyle=`#4f657a`,e.font=`38px UI`,e.fillText(`더샵센트럴시티2차 · 행복주택 통학로`,418,260)},!0);for(let e=-22;e<58;e+=8)a(e,5.45),c(0,2.7,0,.26,5.5,8.05,0xf4f5f3),c(0,5.48,0,.3,.14,8.05,0xd8dde2),c(0,.22,0,.3,.44,8.05,0x9aa3ab),e>=6&&(e-6)%16==0&&l(-.18,2.55,0,11.5,3.1,O,-K);a(-32,24),c(0,10.5,0,26,21,22,0xc5bca9),c(-9,6,8,9,12,8,3892606);for(let e=1;e<6;e++)for(let t=-10;t<=10;t+=3.8)c(t,e*3.1+1.5,11.1,2.1,1.9,.12,4545131);for(let e=66;e<=122;e+=2){a(e,3.32),s(0,.56,0,.08,1.12,.08,4012598),s(0,1.08,0,.1,.08,2.04,4012598),s(0,.18,0,.08,.06,2.04,4012598);for(let e=-4;e<=4;e++)s(0,.62,e*.22,.032,.86,.035,4933184);a(e,-3.32),s(0,.45,0,.1,.9,.1,0xcfd4d6),s(0,.72,0,.09,.13,2.04,0xebeeec),s(0,.42,0,.09,.13,2.04,0xebeeec)}for(let[e,t,n]of[[14,64,-3.05],[138,282,-3.05],[144,282,-15.65],[322,373,3.06],[380,422,3.06],[322,422,15.65]])for(let r=e;r<t;r+=2)d(r,n);for(let e of[12,46,82,114,156,192,232,268,332,368,404])f(e,e<300?-2.88:2.84);for(let[e,t]of[[54,-2.85],[154,-2.85],[252,-2.85],[352,2.85]])n.speedLimitSign(e,t);n.roadSignMast(126,-3.1,`동탄감배산로`,!0),n.roadSignMast(278,-3.1,`인성유치원`,!1),n.roadSignMast(416,3.2,`동탄초등학교`,!1),n.chevron(132,3.1,1),n.chevron(438,-3.1,1),a(4,-44,K),c(0,14.5,0,22,29,15,0xc6beab),c(0,3.2,0,22.8,6.4,15.6,7764090);for(let e=-4;e<=4;e++)c(e*2.4,30.2,0,.25,1.8,14.8,4541780);c(0,31.1,0,22.4,.26,15.2,4541780);for(let e=2;e<10;e++)for(let t=-3;t<=3;t++)c(t*2.8,e*2.85+1.2,7.6,1.9,1.75,.16,3893106);a(-16,-42,K),c(0,3.5,0,18,7,12,0xd4ccb9);for(let e=-1;e<=1;e++)c(e*5.6,1.8,6.1,5.2,2.8,.12,3953254),l(e*5.6,4.1,6.15,5.2,1.1,Af([`키움터`,`행복 마트`,`리틀 스쿨`][e+1],[`#e06a48`,`#2c826b`,`#41659a`][e+1]));h(32,-46,10,`C2604`,0xb6b9ae,.15,24,{body:0xe6e3d8,podium:9342343,brand:`LH`,brandColor:`#2d8c52`,numColor:`#69727a`,noDefaultBrand:!0}),h(54,-52,10,`C2605`,0xb6b9ae,-.35,22,{body:0xe6e3d8,podium:9342343,brand:`LH`,brandColor:`#2d8c52`,numColor:`#69727a`,noDefaultBrand:!0});for(let[e,t,n]of[[92,-42,1713],[118,-42,1714],[144,-44,1712]]){a(e,t,K),c(0,5.5,0,20,11,12,0xeaece9),c(0,12.2,-1.5,20.4,2.6,12.6,4542038,0);for(let e=0;e<4;e++)for(let t=-3;t<=3;t++)c(t*2.6,e*2.6+1.5,6.1,1.9,1.5,.16,5138040);l(0,9.2,6.18,4.2,1.4,Af(``+n,null,`#3b4a56`,2.4))}h(174,-36,25,1613,9073250,.15,30,{...T,crown:`The Sharp`}),h(248,-37,25,1612,4413282,-.22,30,{...T,stripe2:9073250,crown:`The Sharp`}),h(346,-34,25,1611,4413282,.14,30,{...T,podiumH:12.5,podium:6448747,stripe2:9073250}),h(196,-82,24,1614,9073250,-.1,28,T),h(278,-82,20,1615,4413282,.08,28,T),h(326,-78,20,1616,9073250,-.15,28,T),h(412,-38,25,1620,3892094,-.2,30,T),a(420);for(let[e,t,n,r]of[[-26,-54,62,9073250],[34,-68,44,0xb57a6a],[34,-104,44,0xbf8274],[-24,-102,58,4413282]]){c(e,n/2,t,26,n,15,0xeaece9),c(e,n/2,t+7.6,8,n*.94,.5,r);for(let r=1;r<Math.floor(n/2.9);r++)c(e,r*2.9+1.4,t+7.65,22,1.75,.3,6848401)}a(208,17.5),c(0,.12,0,5.4,.24,5.4,0xc9c0af);for(let e of[-2.1,2.1])for(let t of[-2.1,2.1])s(e,1.55,t,.24,2.9,.24,8148025);s(0,3.05,0,5.8,.24,5.8,9396801);for(let e=-3;e<=3;e++)s(e*.72,3.24,0,.12,.16,5.4,7359281);a(254,23,-K),c(2.5,5.4,0,26,10.8,16,0xd4853b);for(let e=-10;e<=12;e++)c(e*1.15,6.8,8.08,.22,6.2,.18,0xb76a28);c(-13.5,5.6,.4,8,11.2,16.4,5001816),c(2.5,1.8,0,26.2,3.6,16.2,9263932);for(let e=-8;e<=12;e+=4.2)c(e,2.1,8.2,2.8,2.1,.16,4743796),c(e,6.4,8.2,2.2,1.9,.16,4743796);l(2.5,9.2,8.22,11,1.65,Af(`인 성 유 치 원`,`#9e5922`,`#fff7e0`,6)),a(270,9.2),c(0,-.04,0,5.4,.1,9.2,7370886);for(let e of[-2.1,2.1])c(e,.013,0,.1,.01,8.6,bf);let k=Kd(0xffcb24);k.scale.set(1.15,1.38,1.32),k.position.copy(t.at(270,9.2,.02)),k.rotation.y=t.yaw(270)+.15,e.add(k),a(348,-15.5,K),c(0,2.2,0,28,4.4,11,6777712);for(let e=-1;e<=1;e++){let t=e*9;s(t,1.68,5.52,8.6,2.95,.12,3426399);let n=[3884111,0xd85d3c,6769056][e+1];s(t,3.05,5.95,8.75,.14,.78,n),s(t,2.95,6.3,8.72,.16,.06,n);for(let e of[-4.2,-1.45,0,1.45,4.2])s(t+e,1.48,5.62,.075,2.66,.09,0xe3d8bc);for(let e of[-2.85,2.85])c(t+e,1.5,5.59,2.6,2.5,.045,5730945);l(t,3.66,5.64,8.6,1.24,Af([`센트럴 부동산`,`동탄 분식·문구`,`CU   편의점`][e+1],[`#313942`,`#d44932`,`#6a48a3`][e+1],`#ffffff`,5))}a(384,-12.2,K),c(0,1.25,0,6.2,2.55,.62,5659490),l(0,1.38,.34,5.4,1.25,Af(`THE SHARP`,null,`#f2e8d5`,5)),a(398,-15.5,K),c(0,2.2,0,18,4.4,11,6777712);for(let e=-.5;e<=.5;e+=1){let t=e*8.6;s(t,1.68,5.52,8.2,2.95,.12,3426399),s(t,3.05,5.95,8.3,.14,.78,e<0?3118205:0xd98a2b),l(t,3.66,5.64,8.2,1.24,Af(e<0?`하늘 카페`:`동탄 약국`,e<0?`#2e8d7f`:`#d64552`,`#ffffff`,5))}a(360,29.9),c(0,-.1,0,22.2,.16,62,0xe2c28d);for(let e=330;e<=394;e+=3.5)a(e,18.8),s(0,2.6,0,.09,5.2,.09,6055020),s(0,2.6,0,.03,4.6,3.45,0x9aa4ab,0,0,Cf,!1);n.dongtanGym(412,34,-K);for(let e=0;e<5;e++)h(140+e*36,86,18+e%4,null,0xa8b5c4,.2,24);let A=Cp(e,t,t.route);for(let[e,t,n,i]of[[12,58,4.35,10],[138,160,4.7,9],[144,282,-17.5,9],[322,420,17.4,9],[326,344,-4.6,8]]){m(e,t,n,.85);for(let a=e;a<t;a+=i)p(a,n,.9+r()*.4)}for(let e=152;e<252;e+=8)p(e,22+r()*8,1.05+r()*.5);for(let e=72;e<120;e+=11)p(e,14+r()*6,.85);n.junctionSignposts(t.branches),n.flush();let j=Wd(`green`);j.position.copy(t.at(12.5,-6,-.125)),j.rotation.y=t.yaw(12.5),e.add(j);let M=j.position.clone(),N=new H(-Math.sin(t.yaw(12.5)),0,-Math.cos(t.yaw(12.5))),P=Ff(e,t,i),ee=(e,t)=>{P(t);let n=Math.min(280,t*t*1.45+t*4);j.position.copy(M).addScaledVector(N,n),j.visible=n<260};return ee.setClassroomPlan=A.setClassroomPlan,ee.setClassroomSide=A.setClassroomSide,ee}function Tp(e,t){let n=Pf(e,t,43),{rnd:r,pick:i,frame:a,shape:o,box:s,block:c,sign:l,roadRibbon:u,rail:d,lamp:f,tree:p,hedge:m,tower:h,schoolBlock:g}=n,{pipe:_,crown:v,leaf:y,plane:b}=xf,{paving:x,stoneTiles:S,red:C,asphalt:w,tactile:T}=Mf(),E={body:0xf1f3f5,podium:8292240,podiumH:4.5,stripe2:6061728,roof:0xffffff,brand:`Eileen's Garden`,brandColor:`#253c59`,numColor:`#213752`,noDefaultBrand:!0},D={body:0xeaece9,podium:7303798,podiumH:5.5,stripe2:4413282,roof:0xd9dde0,numColor:`#ffffff`,noDefaultBrand:!0};a(291),c(0,-.62,328,1200,.56,600,9616996),c(0,-.62,-328,1200,.56,600,9616996),u(-42,106,-3.18,3.18,0,x,5.12);for(let e of[-3.12,2.49])u(-42,106,e,e+.63,.006,C,5.12,.1);u(-42,106,-3.45,-3.15,0,0xe4dfd3),u(-42,106,3.15,3.45,0,0xe4dfd3),u(-42,106,-1.98,-1.66,.011,T,.32);let[O,k]=t.route.signals;for(let[e,t]of[[106,260.15],[321.85,O.curb]])u(e,t,-3.45,3.45,.01,S,4.6),u(e,t,-3.72,-3.42,.014,0xd8d5cc),u(e,t,3.42,3.72,.014,0xd8d5cc);u(260.1,321.9,-3.5,3.5,.015,0xd8dbdd,4),u(260.1,321.9,-3.5,-3.02,.022,0xc4c9ce),u(260.1,321.9,3.02,3.5,.022,0xc4c9ce);for(let e of[260.12,321.88])a(e),c(0,.024,0,7,.016,.26,0x9aa3ac);for(let[e,t]of[[O.clear,k.curb],[k.clear,652.2]]){u(e,t,-3.18,3.18,0,x,5.12);for(let n of[-3.12,2.49])u(e,t,n,n+.63,.006,C,5.12,.1);u(e,t,-3.45,-3.15,0,0xe4dfd3),u(e,t,3.15,3.45,0,0xe4dfd3),u(e,t,1.76,2.08,.011,T,.32)}for(let{curb:e,clear:n}of t.route.signals){u(e,n,-4.1,4.1,-.014,w,7);for(let t=e+.45;t<n-.4;t+=1.04)a(t),c(0,-.006,0,6.1,.012,.54,yf)}a(0),c(-9.4,-.18,-65,12.1,.14,380,6778749),c(-18.2,-.12,-65,5.8,.24,380,0xcac5bc);for(let e of[-3.75,-9.4,-15.05])c(e,-.1,-65,.15,.015,360,yf);a(8);for(let e=-4;e<=4;e++)c(-9.4+e*1.15,-.088,0,.55,.018,4.2,bf);for(let e=26;e<=94;e+=4)a(e,-9.4),o(_,0,.38,0,.1,.78,.1,2501942),o(_,0,.62,0,.108,.11,.108,yf),o(_,0,.28,0,.108,.11,.108,yf),s(0,.6,-2,.035,.035,4,0xc94938),s(0,.34,-2,.035,.035,4,0xc94938);a(291),c(0,-5.75,0,280,.3,56,6055026),c(0,-5.15,0,270,.88,.42,0xbec5cc);for(let e of[-24.5,-1.8,1.8,24.5])c(0,-5.58,e,270,.02,.22,yf);for(let e of[-16.8,-9.2,9.2,16.8])for(let t=-125;t<=125;t+=10)c(t,-5.58,e,4.6,.02,.18,bf);for(let[e,t]of[[-26,-13],[26,13]])o(b,e,-5.54,t,4.2,4.8,1,bf,K,0,Af(`60`,null,`white`,1.4),!1,-K);let A=kf(1024,256,(e,t,n)=>{e.fillStyle=`#8b8a82`,e.fillRect(0,0,t,n);for(let r=0;r<n;r+=16)e.fillStyle=r%32?`#7c7b74`:`#96948c`,e.fillRect(0,r,t,14);for(let t=0;t<5;t++){let r=100+t*205,i=t%2==0,a=i?48:26,o=i?135:78;e.fillStyle=`#477c4e`,e.fillRect(r-a/2,n-o-18,a,o),e.fillStyle=`#8ec077`,e.fillRect(r-a*.25,n-o-8,a*.52,o*.78),e.fillStyle=`#605a4f`,e.fillRect(r-7,n-22,14,22)}},!0),j=new On;j.position.copy(t.at(291,0)),j.rotation.y=t.yaw(291),e.add(j);let M=1.25,N=Math.PI*.44,P=3.2+M*Math.sin(N),ee=M*(1-Math.cos(N));function F(e,t,n=18){let r=new Wa,i=M-e;r.moveTo(0,.98),r.lineTo(0,3.2),r.absarc(M,3.2,M,_f,_f-N,!0);let a=M-i*Math.cos(N),o=3.2+i*Math.sin(N);r.lineTo(a,o),r.absarc(M,3.2,i,_f-N,_f,!1),r.lineTo(e,.98),r.closePath();let s=new ko(r,{depth:t,bevelEnabled:!1,curveSegments:n});return s.translate(0,0,-t/2),s}let te=F(.16,.14,18),ne=F(.06,103.7,18),re=new Zo({color:8160910}),ie=[],ae=new $t,oe=new kt,se=new un,I=new H,ce=new H(1,1,1);for(let e of[-27.8,27.8]){c(0,-2.9,e,260,5.6,1.4,9079169);for(let t=-112;t<=112;t+=32)l(t,-2.85,e+(e<0?.78:-.78),32,5.2,A,e<0?0:_f);c(-72.15,.45,e,135.7,1.1,1.1,0xcac6bc),c(72.15,.45,e,135.7,1.1,1.1,0xcac6bc);let t=e<0?1:-1,n=t>0?-K:K;oe.setFromEuler(se.set(0,n,0));for(let[r,i]of[[-108,-4.3],[4.3,108]]){let a=i-r,o=(r+i)/2,c=new W(ne,Cf);c.position.set(o,0,e),c.rotation.y=n,j.add(c),s(o,P,e+t*ee,a,.14,.18,0x9aa4ab);let l=Math.round(a/6),u=a/l;for(let t=0;t<=l;t++)I.set(r+t*u,0,e),ie.push(ae.compose(I,oe,ce).clone())}}let le=new Mi(te,re,ie.length);le.castShadow=!0,le.receiveShadow=!0,ie.forEach((e,t)=>le.setMatrixAt(t,e)),le.computeBoundingSphere(),j.add(le),a(291);let ue=0xda7a68,de=0xf2f4f6,fe=60.2;c(0,-.42,0,7.6,.76,61.6,0xd2d7dc),c(-2.1,-1.04,0,1.38,.56,60.4,0xbfc6cc),c(2.1,-1.04,0,1.38,.56,60.4,0xbfc6cc);for(let e of[-1,1]){let t=e*3.64;c(e*3.42,.14,0,.3,.26,fe,0xdbe0e4),s(t,.2,0,.28,.34,fe,de);for(let t of[-1,1])s(e*3.42,.08,t*30.24,.3,.14,.34,0xdbe0e4,0,0,Sf,!1,t*.42);s(t,3.68,0,.28,.36,fe,ue),s(t-e*.08,3.45,0,.22,.11,60.1,de),s(e*3.48,1.9,0,.05,3.12,59.8,bf,0,0,Cf,!1),s(e*3.24,1.04,0,.085,.07,60,0xc3854d);for(let t=-30;t<=30;t+=4)s(e*3.38,1.04,t,.24,.05,.05,6451325)}let pe=Math.atan2(2,3.24);for(let e=0;e<15;e++){let t=-30+e*4+2,n=e===2||e===3||e===11||e===12,r=n?3.42:3.5;for(let e of[-1,1]){let i=e*3.64,a=n?ue:de,o=n?.3:.18;s(i,1.9,t-1,.2,r,o,a,0,0,Sf,!0,pe),s(i,1.9,t+1,.2,r,o,a,0,0,Sf,!0,-pe)}}function me(e,t,n,r,i){let a=new Wa;a.moveTo(-e,t),a.quadraticCurveTo(0,t+n*2,e,t),a.lineTo(e,t+r),a.quadraticCurveTo(0,t+r+n*2,-e,t+r),a.closePath();let o=new ko(a,{depth:i,bevelEnabled:!1,curveSegments:32});return o.translate(0,0,-i/2),o}let he=me(3.78,3.5,.68,.36,.34),ge=me(3.6,3.56,.68,.16,.16),_e=new Zo({color:ue}),ve=new Zo({color:de}),ye=[];for(let e=-30;e<=30;e+=4){let t=e===-30||e===30;for(let n of[-1,1])s(n*3.64,1.86,e,t?.32:.16,t?3.52:3.36,t?.34:.16,t?de:0xdde3e8);if(t){let t=new W(he,_e);t.position.set(0,0,e),t.castShadow=!0,t.receiveShadow=!0,j.add(t)}else ye.push(e)}let be=new Mi(ge,ve,ye.length);be.castShadow=!0,be.receiveShadow=!0,oe.identity(),ye.forEach((e,t)=>{I.set(0,0,e),be.setMatrixAt(t,ae.compose(I,oe,ce))}),be.computeBoundingSphere(),j.add(be);for(let e of[-1.85,0,1.85])s(e,3.64+.68*(1-e/3.6*(e/3.6)),0,.11,.11,59.8,de);for(let e of[-1,1])s(0,4.38,e*30.2,3.72,.54,.06,1453381),l(0,4.38,e*30.24,3.62,.46,Af(`동부대로 보행육교`,`#1f3f5f`,`#ffffff`,6),e>0?0:_f);a(520),c(9.42,-.17,10,12.2,.14,430,6778749),c(9.42,-.09,10,.16,.015,420,yf),u(470,622,3.42,15.42,-.105,w,8,1.5);for(let e of[3.79,9.6,15.02])u(474,622,e-.07,e+.07,-.092,yf);u(474,622,15.45,20.6,-.04,x,5,1),u(474,622,20.6,30,-.14,7840841);for(let e of[508,566])a(e),o(b,6.65,-.075,0,3.6,4,1,bf,0,0,Af(`30`,null,`white`,1.4),!1,-K),n.schoolZonePaint(e+14,6.65);for(let e=490;e<=582;e+=5.5)Math.abs(e-562)<4||(a(e,9.5),o(_,0,.28,0,.1,.72,.1,0xe85c29),o(_,0,.49,0,.108,.09,.108,bf));cf(t,a,c);for(let[e,t,n]of[[16,41,3.35],[51,94,3.35],[16,94,-15.3],[116,130,3.65],[238,258,3.65],[324,448,3.65]])for(let r=e;r<t;r+=2)d(r,n,3094592);for(let[e,t,n]of[[482,557,3.06],[568,626,3.06],[484,616,15.63]])for(let r=e;r<t;r+=2)d(r,n,yf);a(451);for(let e of[-2.4,2.4])o(_,e,.42,0,.14,.84,.14,yf),o(_,e,.72,0,.148,.1,.148,2305337);a(96,4.25),o(_,0,1.35,0,.09,2.7,.09,0xf06529),s(0,2.38,0,1.45,.09,.09,0xf06529);for(let e of[-.62,.62])o(_,e,2.42,.02,.92,.09,.92,0xf06529,0,0,Sf,!0,K),o(_,e,2.42,.07,.78,.05,.78,0xc9dbe6,0,0,Sf,!1,K);for(let e of[20,56,88,136,178,222,344,386,428,496,534,574])f(e,e<100?-2.85:e<456?-3.4:2.81);n.roadSignMast(96,-3.1,`보행육교 · 동탄초`,!1),n.roadSignMast(452,3.1,`동탄감배산로`,!1),n.roadSignMast(584,3.3,`동탄초등학교`,!1),n.speedLimitSign(506,2.86),n.speedLimitSign(574,2.86),n.chevron(104,-3.1,1),n.chevron(474,-3.1,1),n.chevron(618,3.65,-1),a(8,10.5,-K),c(0,5.2,0,22,1.85,2.6,0x9aa2a8),c(3.5,6.25,0,15.5,.55,2.75,3883851),c(-9.6,2.6,0,1.5,5.2,2.2,9410461),c(9.6,2.6,0,1.5,5.2,2.2,9410461),l(-3.5,5.18,1.36,8.8,1.28,Af(`Eileen's Garden`,null,`#ffffff`,7)),c(6.2,1.55,.6,5.8,3.1,3.8,0xb8bec2),c(6.2,1.75,2.55,4.4,1.4,.14,3097428),c(-15.5,1.7,-.4,10.5,3.4,.7,0xddd1b8);for(let e=0;e<3;e++)s(-12.2-e*3.1,2.1,1.2,.52,4.2,.52,0xc9bc9f),s(-12.2-e*3.1,4.25,1.2,1.4,.16,.65,8287851);n.busShelter(46,3.65,{face:-1,frame:3621194,roof:2502712,roofTrim:8366532,name:`에일린의뜰·중흥S클래스`,en:`Eileen's Garden`,stopId:`37245`,buses:[`19-3`,`H2`,`H17`,`6004`],direction:`동탄초교·이산고 방면 →`}),a(8,-21,K),c(0,5.1,0,20,1.65,2.4,3883078),c(0,4.15,.1,20,.45,2.2,0x9c988f),c(9.2,2.5,0,1.6,5.1,2.3,0x9c988f),c(-9.2,2.5,0,1.6,5.1,2.3,0x9c988f),l(0,5.1,1.28,14.5,1.18,Af(`중흥S-클래스 더 테라스 리버파크 I`,null,`#f5f5f2`,11)),c(-6.4,1.45,.5,5.2,2.9,3.6,0xa8aca9),l(-6.4,2.1,2.36,3.8,.72,Af(`보안센터`,`#283649`,`#ffffff`,4));for(let[e,t]of[[32,1637],[58,1636],[82,1635],[106,1634],[-20,1651]]){a(0,-31,K),c(e,5.8,0,18,11.6,13,0xeaece9),c(e,1.8,0,18.4,3.6,13.4,7304055),c(e-3.2,7.6,6.55,8.2,7.8,.3,0xcfa498);for(let t=1;t<4;t++)for(let n=-2;n<=2;n++)c(e+n*3.1,t*2.8+1.5,6.65,2.1,1.8,.14,3887972);l(e-3.2,7.2,6.76,3.8,1.4,Af(``+t,null,`#2e3842`,2.4))}h(12,34,15,1609,5667747,-.1,28,E),h(-24,34,15,1601,5667747,.08,28,E),h(78,26,7,1608,5339296,0,26,{...E,fullSide:5339296,numColor:`#1a2f4a`}),h(198,32,15,1607,5667747,.18,32,E),h(230,74,15,1606,5667747,-.1,30,E),a(182,-32),c(0,-.14,0,48,.18,118,0xe1c18d);for(let e=114;e<=254;e+=4)a(e,-4.15),s(0,3.1,0,.09,6.2,.09,3560002),s(0,3.2,0,.03,5.4,3.9,6458476,0,0,Cf,!1);g(186,-62,56,26,4,`이 산 고 등 학 교`,0),a(148,-56,K),c(0,6.5,0,26,13,18,4541780),c(0,8.2,9.15,22,1.1,.18,0xf2a52c),a(388,-32),c(0,-.14,0,48,.18,108,0xe0bc88);for(let e=326;e<=448;e+=4)a(e,-4.15),s(0,2.9,0,.09,5.8,.09,3886404),s(0,3,0,.03,5,3.9,7048052,0,0,Cf,!1);g(392,-60,52,26,4,`이 산 중 학 교`,0),h(354,34,18,1618,6580116,.06,30,{...D,fullSide:6580116,stripe2:6580116}),h(424,32,24,1619,0x9b8072,-.22,32,D),h(542,42,26,1620,4550028,.16,34,{...D,fullSide:4550028}),h(606,54,24,1611,4413282,-.18,30,D),a(596,25,-K),c(0,2,0,33,4,11,0x9a8b81);for(let e=-1;e<=1;e++)s(e*10,1.7,5.5,9.86,2.96,.12,3624553),l(e*10,3.54,5.6,9.88,1.32,Af([`센트럴 부동산`,`CU   편의점`,`아침 한 끼`][e+1],[`#3b4652`,`#68459f`,`#4c8982`][e+1]));h(494,-34,15,1627,0xbf8274,.25,25),h(532,-32,15,1628,0xb57a6a,.42,26),a(540,-15,K),c(0,2,0,28,4,11,8610904);for(let e=-1;e<=1;e++){s(e*9,1.7,5.5,8.6,2.98,.12,3755113);let t=[0xb34d36,3118205,6707860][e+1];s(e*9,3,5.92,8.76,.14,.78,t),l(e*9,3.54,5.6,8.6,1.32,Af([`신미주 부동산`,`동탄 문구`,`우리 세탁소`][e+1],[`#bd4731`,`#008e87`,`#435387`][e+1]))}a(556,-12,K),c(0,1.23,0,6,2.6,.58,8021332),l(0,1.39,.31,5.32,1.35,Af(`SHINMIJU`,null,`#f0dbc4`,4)),n.dongtanGym(600,-23,K);let xe=Cp(e,t,t.route);for(let e=0;e<6;e++)h(150+e*35,96,17+e%4,null,7046302,.2,24,{noDefaultBrand:!0}),h(340+e*32,92,18+e%5,null,0x998578,-.15,24,{noDefaultBrand:!0});for(let[e,t,n,i]of[[18,92,5.1,8.5],[18,92,-17.5,9],[114,130,5.2,8],[238,256,5.2,8],[116,252,-6.2,10],[328,448,5.4,9.5],[328,448,-6.2,10],[486,504,-4.7,8],[484,594,17,10]]){m(e,t,n,.85);for(let a=e;a<t;a+=i)p(a,n,.9+r()*.42)}for(let e=124;e<248;e+=7)a(e,14.2),o(v,r()*1.4,.45,0,1.5,.9,1.3,i([8093821,6844012,9343372]),r());for(let e=618;e<=646;e+=9)p(e,18,1.15);n.junctionSignposts(t.branches),n.flush();let Se=Wd(`yellow`);Se.position.copy(t.at(16,-6.5,-.09)),Se.rotation.y=t.yaw(16),e.add(Se);let Ce=Se.position.clone(),we=new H(-Math.sin(t.yaw(16)),0,-Math.cos(t.yaw(16))),Te=[],Ee=t.at(291,0,-5.55),De=t.yaw(291),Oe=new H(Math.cos(De),0,-Math.sin(De)),ke=new H(-Math.sin(De),0,-Math.cos(De));for(let[t,n,r,i]of[[-19,22,-70,0xf7faf6],[-12,26,15,3556440],[-5.5,20,65,7644618],[5.5,-21,50,0xfaf9f1],[12,-25,-25,0xc85a44],[19,-19,-85,0xffcb26]]){let a=Kd(i);e.add(a),a.rotation.y=De+(n>0?-K:K),Te.push(e=>{let i=((r+e*n+135)%270+270)%270-135;a.position.copy(Ee).addScaledVector(Oe,i).addScaledVector(ke,-t)})}let Ae=Ff(e,t,i),je=(e,t)=>{Ae(t);for(let e of Te)e(t);let n=Math.min(230,t*t*1.35+t*3.8);Se.position.copy(Ce).addScaledVector(we,n),Se.visible=n<230};return je.setClassroomPlan=xe.setClassroomPlan,je.setClassroomSide=xe.setClassroomSide,je}var Ep=Math.PI,Dp=Ep/2,Op=16,kp=()=>(Op=Math.imul(1664525,Op)+0x3c6ef35f>>>0)/4294967296,Ap=e=>e[Math.floor(kp()*e.length)],jp=new ua,Mp=new da(.37,.53,1,8),Np=new da(.5,.5,1,10),Pp=new pa(.54,0),Fp=new Mo(.52,0),Ip=new Po,Lp=new Zo,Rp=new Xo({color:91e5,transparent:!0,opacity:.29,side:2,depthWrite:!1}),zp=e=>new li({color:e}),Bp=new Map,Vp,Hp,Up,Wp,Gp=new H,Kp=new H,qp=new kt,Jp=new $t,Yp=new un(0,0,0,`YXZ`);function Xp(e,t=0,n=0){Hp=xd(e,t),Up=Sd(e)+n,Wp=Math.floor(e/44)}function Zp(e,t,n){return Gp.set(Hp.x+Math.cos(Up)*e+Math.sin(Up)*n,t,Hp.z-Math.sin(Up)*e+Math.cos(Up)*n)}function Qp(e,t,n,r,i,a,o,s,c=0,l=0,u=Lp,d=!0,f=0){let p=Wp+`_`+e.id+`_`+u.id+`_`+d,m=Bp.get(p);m||(m={geo:e,material:u,cast:d,instances:[]},Bp.set(p,m)),qp.setFromEuler(Yp.set(f,Up+c,l)),m.instances.push([Jp.compose(Zp(t,n,r),qp,Kp.set(i,a,o)).clone(),s])}function q(...e){Qp(jp,...e)}function J(e,t,n,r,i,a,o,s=0){Qp(jp,e,t,n,r,i,a,o,s,0,Lp,!1)}function $p(e,t,n,r,i,a,o=0){Qp(Ip,e,t,n,r,i,1,0xffffff,o,0,a,!1)}function em(){let e=new U;for(let{geo:t,material:n,cast:r,instances:i}of Bp.values()){let a=new Mi(t,n,i.length);a.castShadow=r,a.receiveShadow=!n.isMeshBasicMaterial,i.forEach(([t,n],r)=>{a.setMatrixAt(r,t),a.setColorAt(r,e.set(n))}),a.computeBoundingSphere(),Vp.add(a)}Bp.clear()}var tm=new Map;function nm(t,n,r){let i=document.createElement(`canvas`);i.width=t,i.height=n,r(i.getContext(`2d`),t,n);let a=new oa(i);return a.colorSpace=Le,a.anisotropy=8,a.wrapS=a.wrapT=e,a}function rm(e,t,n,r=!1){let i=nm(e,t,n);return r?new Zo({map:i}):new li({map:i,transparent:!0,alphaTest:.18})}function im(e,t=`#124c89`,n=`#ffffff`,r=5){let i=[e,t,n,r].join();return tm.has(i)||tm.set(i,rm(r*100,100,(r,i,a)=>{t&&(r.fillStyle=t,r.fillRect(0,0,i,a)),r.fillStyle=n,r.textAlign=`center`,r.textBaseline=`middle`,r.font=`68px UI`,r.fillText(e,i/2,a*.53,i*.92)})),tm.get(i)}function am(e,t,n,r,i,a,o=1,s=1){let c=[],l=[],u=[],d=Math.ceil(t-e);for(let a=0;a<=d;a++){let f=e+(t-e)*a/d;for(let e of[n,r])c.push(...xd(f,e,i).toArray());l.push(0,f/o,s,f/o);let p=a*2;a&&u.push(p-2,p-1,p,p,p-1,p+1)}let f=new jr;f.setAttribute(`position`,new yr(c,3)),f.setAttribute(`uv`,new yr(l,2)),f.setIndex(u),f.computeVertexNormals();let p=new W(f,typeof a==`number`?new Zo({color:a}):a);p.receiveShadow=!0,Vp.add(p)}function om(e,t,n,r=!1){return new Zo({map:nm(1024,1024,(i,a,o)=>{i.fillStyle=`#8793a0`,i.fillRect(0,0,a,o);for(let s=0;s<n;s++)for(let c=-1;c<t;c++){let l=a/t,u=o/n,d=l*(c+(r&&s%2?.5:0)),f=u*s;i.fillStyle=Ap(e),i.fillRect(d+1,f+1,l-2,u-2),i.fillStyle=`#ffffff50`,i.fillRect(d+1,f+1,l-2,1.5)}let s=i.getImageData(0,0,a,o);for(let e=0;e<s.data.length;e+=4){let t=kp()*19-9;for(let n=0;n<3;n++)s.data[e+n]+=t}i.putImageData(s,0,0)})})}var sm=4346723,cm=0xffb916,lm=0xfdfdf6;function um(e){let[t,n]=e.route.signals,r=om([`#d6d1c5`,`#b7bcc2`,`#c5c6c4`,`#cfd0cb`,`#dbd8cf`,`#bfc2c2`,`#cac9c4`],12,16,!0),i=om([`#c49284`,`#cc9380`,`#cc9982`,`#b78778`],12,16,!0),a=om([`#646e7d`],1,1),o=new Zo({map:nm(128,128,(e,t,n)=>{e.fillStyle=`#ee9e1c`,e.fillRect(0,0,t,n),e.fillStyle=`#ffcd32`,e.fillRect(2,2,124,124);for(let t=0;t<4;t++)e.fillStyle=`#ce8d1b`,e.fillRect(11+t*30,9,17,111),e.fillStyle=`#ffe773`,e.fillRect(9+t*30,7,16,109)})});Xp(0),J(80,-.58,-235,1200,.6,1100,9616996);for(let[e,a]of[[-50,t.curb],[t.clear,n.curb],[n.clear,656.2]]){am(e,a,-3.18,3.18,0,r,5.12);for(let t of[-3.12,2.49])am(e,a,t,t+.63,.006,i,5.12,.1);am(e,a,-3.45,-3.15,0,0xe4dfd3),am(e,a,3.15,3.45,0,0xe4dfd3);let t=e<0?-1.98:1.76;am(e,a,t,t+.32,.011,o,.32);for(let t of[-3.36,3.36])am(e,a,t-.08,t+.08,-.09,9739688)}for(let{curb:t,clear:n}of e.route.signals){am(t,n,-4,4,-.014,a,7);for(let e=t+.45;e<n-.4;e+=1.04)Xp(e),J(0,-.007,0,6,.012,.54,t>400?cm:lm)}cf(e,Xp,J),Xp(0),J(-15.6,-.2,-255,22,.15,590,6450040),J(-34,-.21,-255,12,.14,590,7370887),J(-25,-.13,-255,5,.23,590,8829779);for(let e=-8;e>=-21;e-=3.45)for(let t=-18;t<120;t+=7)J(e,-.115,-t,.12,.02,3.8,lm);for(let e=12;e<82;e+=8)J(-15.15,-.118,-e,14.9,.011,1.25,0xbe5b55);Xp(148),J(-8.95,-.21,-93,11.36,.16,360,6778489),J(-17.5,-.15,-63,6,.28,202,0xc6bbb0);for(let e of[-3.9,-8.9,-13.8])J(e,-.12,-76,.15,.015,300,cm);Xp(368),J(9.7,-.23,26,12.5,.16,102,7370630);for(let[e,t,n]of[[-25,79,-1],[98,321,-1],[346,634,1]]){let i=n*3.42;am(e,t,n===1?i:i-12,n===1?i+12:i,-.105,a,8,1.5);for(let r of[3.79,9.6,15.02])am(e,t,n*r-.07,n*r+.07,-.092,r===9.6&&e<0?lm:cm);e>330&&(am(e,t,15.45,20.45,-.04,r,5,1),am(e,t,20.45,30,-.14,7840841))}for(let[e,t]of[[85,-14],[109,-9],[311,-9],[360,9],[592,9],[631,9]]){Xp(e);for(let n=-5;n<5;n++)J(t+n*1.07,-.082,0,.55,.022,4,e>500?cm:lm)}for(let e of[41,142,233,391,517])Xp(e),Qp(Ip,e<320?-6.65:6.65,-.075,0,3.6,4,1,lm,0,0,im(`30`,null,`white`,1.4),!1,-Dp);for(let e=0;e<300;e+=3)e<80&&(Xp(0),J(-22.72,.36,-e,.065,.84,.07,0xdde6dd),J(-22.72,.66,-e,.06,.05,3,lm))}function dm(e,t,n=cm){Xp(e,t),q(0,.5,0,.1,1,.1,n),q(0,.97,0,.095,.08,2.1,n),q(0,.16,0,.055,.055,2.1,n);for(let e=-4;e<=4;e++)q(0,.56,e*.225,.035,.79,.041,n);q(0,.84,0,.106,.09,.106,0xfff9d7)}function fm(e,t){Xp(e,t);let n=t<0?-1:1;q(0,3.55,0,.145,7.1,.145,sm),q(0,.48,0,.23,1,.23,5727861),q(.86*n,7,0,1.9,.16,.32,sm),q(1.26*n,6.91,0,.91,.045,.27,0xfff7df)}function pm(e,t,n=1){Xp(e,t),Qp(Mp,0,1.73*n,0,.34*n,3.7*n,.34*n,7624007);let r=kp(),i=r<.34?[3434834,5475908,8436802,0xa3cd48]:r<.7?[3700834,5414227,7911753,9752146]:[2582615,4229720,6008147,8568134];for(let e=0;e<6;e++){let t=e*Ep/3,r=Math.cos(t)*n,a=Math.sin(t)*n,o=1.55+kp()*.9,s=3.7+kp()*1.2;Qp(Mp,r*.48,3.08*n,a*.48,.15*n,1.96*n,.15*n,6900030,-t,-.61),Qp(Pp,r,s*n,a,o*n,2.28*n,o*n,i[e%2+1],t,t);for(let e=0;e<4;e++)Qp(Fp,r+(kp()-.5)*1.85*n,(s+kp()*1.3-.65)*n,a+(kp()-.5)*1.8*n,1.3*n,1.33*n,1.4*n,i[e],t+e,e)}Qp(Pp,0,5.38*n,0,2.9*n,2.8*n,2.9*n,i[2],1)}function mm(e,t,n,r=1){for(let i=e;i<t;i+=1.5){Xp(i,n),J(0,r*.38,0,1,r*.79,1.58,4423232);for(let e=0;e<7;e++)Qp(Fp,kp()*.88-.44,r*(.75+kp()*.24),kp()*1.53-.76,.89,r*.83,1,Ap([6137408,8566082,7975230,4820289]),kp(),kp());if(kp()<.45)for(let e=0;e<5;e++)Qp(Fp,(n<0?.5:-.5)+kp()*.27,r*.88+kp()*.25,kp()-.5,.18,.17,.2,Ap([0xff9ba8,0xff6e84,0xfff1aa]))}}function hm(){Xp(3.82,-3.48),q(0,2.83,0,1.96,.18,5.7,2439499),q(0,2.92,0,2,.055,5.76,8964822);for(let e=-2;e<=2;e++)q(0,2.68,e*1.16,1.69,.13,.085,sm);for(let e=-1;e<=1;e++)q(.74,1.36,e*2.5,.092,2.72,.092,sm),q(.74,.1,e*2.5,.16,.2,.16,8094600),e!==0&&q(.74,1.41,e*1.23,.022,2.57,2.36,lm,0,0,Rp,!1);for(let e of[-1,1]){q(-.748,1.36,e*2.5,.092,2.72,.092,sm),q(0,1.42,e*2.5,1.46,2.61,.025,lm,0,0,Rp,!1);for(let t of[.14,1.03,2.11])q(0,t,e*2.5,1.56,.06,.065,sm);q(.16,.24,e*1.69,.42,.48,.1,sm),q(.1,.07,e*1.69,.62,.1,.16,2372932)}for(let e=0;e<5;e++)q(.38-e*.113,.5,0,.104,.078,4.37,0xba6530),e<3&&q(.486,.67+e*.113,0,.075,.1,4.37,0xd77a38);let e=rm(1024,256,(e,t,n)=>{e.fillStyle=`#113154`,e.fillRect(0,0,t,n),e.fillStyle=`#1178c6`,e.fillRect(0,0,250,n),e.fillStyle=`white`,e.beginPath(),e.roundRect(51,43,146,151,22),e.fill(),e.fillRect(63,180,24,34),e.fillRect(161,180,24,34),e.fillStyle=`#0a6aba`,e.fillRect(64,77,120,58),e.fillRect(97,54,52,10);for(let t of[81,166])e.beginPath(),e.arc(t,164,12,0,7),e.fill();e.fillStyle=`white`,e.font=`116px UI`,e.fillText(`신미주아파트`,290,132,702),e.font=`52px UI`,e.fillStyle=`#addbff`,e.fillText(`Sinmiju Apt.`,298,207),e.fillStyle=`#ffda39`,e.fillText(`36993`,804,207)});q(0,2.53,2.62,2.16,.585,.145,1846338),$p(0,2.53,2.7,2.12,.544,e),$p(1,2.72,0,4.98,.34,im(`신미주아파트       Sinmiju Apt.      36993`,`#182d43`,`#fff`,12),Dp);let t=rm(512,672,(e,t,n)=>{e.fillStyle=`#fcfbf4`,e.fillRect(0,0,t,n),e.fillStyle=`#1472be`,e.fillRect(0,0,t,68),e.font=`38px UI`,e.fillStyle=`white`,e.fillText(`버스 노선 안내`,23,48),e.font=`24px UI`,e.fillStyle=`#123451`,e.fillText(`동탄초교 방면    →`,282,43),[`24`,`67`,`1000`,`6004`,`H101`].forEach((t,n)=>{let r=104+n*82;e.fillStyle=[`#16a561`,`#16a561`,`#c03a34`,`#c03a34`,`#197acd`][n],e.fillRect(24,r,88,42),e.fillRect(128,r+12,355,4),e.font=`26px UI`,e.fillStyle=`white`,e.fillText(t,32,r+30);for(let t=0;t<10;t++)e.fillStyle=`#697687`,e.beginPath(),e.arc(135+t*38,r+14,6,0,7),e.fill(),e.fillRect(127+t*38,r+25,16+kp()*10,5),e.fillRect(127+t*38,r+34,13+kp()*8,4)}),e.fillStyle=`#e4ede7`,e.fillRect(24,510,462,135);for(let t=0;t<7;t++)e.fillStyle=`#8c9ca3`,e.fillRect(47,526+t*16,238+137*kp(),5)});q(0,1.54,2.55,.97,1.23,.06,sm),$p(0,1.54,2.584,.913,1.175,t),$p(.77,1.65,-1.25,1.06,1.22,t,Dp),Xp(0);let n=Wd();return n.position.copy(xd(0,-9.55,-.105)),Vp.add(n),n}function gm(e,t,n,r,i=0xcf997c,a=0,o=21){Xp(e,t,a);let s=n*2.9,c=t>0?-1:1;J(0,s/2,0,o,s,14,0xece5d8),J(0,s+.23,0,o+.48,.46,14.38,lm),J(-1,s+.91,-1,8,2.1,9,0xe8e1d9),J(0,2,0,o+.5,4,14.3,0x99887c);for(let e=1;e<n;e++)J(0,e*2.9+1.41,-7.2,o*.89,1.85,.5,7177881),J(0,e*2.9+.86,-7.5,o*.9,.11,.12,0xcfd5d6);for(let e=-7;e<=7;e++)J(e*o*.06,s*.51,-7.49,e%3==0?.88:.089,s*.96,.18,0xe5e4dc);for(let e=0;e<4;e++){let t=(e-1.5)*o*.235;J(t,s*.52,7.2,o*.203,s*.96,.8,e===1?i:0xd1cbc4),J(t,s*.52,7.49,o*.173,s*.94,.4,6848401);for(let e=-1;e<2;e++)J(t+e*o*.054,s*.52,7.74,.092,s*.94,.08,0xecefe8);for(let e=1;e<n;e++){let n=e*2.9;J(t,n+.24,7.68,o*.19,.91,.31,0xe6e6e2),J(t,n+1.1,7.81,o*.18,.062,.054,lm),kp()<.52&&J(t+o*.026,n+1.71,7.709,o*.041,1.85,.02,Ap([0x9daebd,4741738,0xb4c8c8]))}}let l=c*o*.5;J(l,s*.49,-3,.34,s*.98,6.23,i);for(let e of[-4.55,-2.13,4.68]){J(l+c*.19,s*.49,e,.076,s*.98,1.86,0xd8d6d0);for(let t=1;t<n;t++)J(l+c*.24,t*2.9+1.46,e,.08,1.78,1.42,Ap([6915224,5401471,9217203])),J(l+c*.282,t*2.9+1.46,e,.023,1.78,.055,0xdfe0db)}r&&($p(l+c*.04,s*.74,1.92,3.73,1.95,im(``+r,null,`#344458`,2.2),c*Dp),r>=1621&&$p(l+c*.05,s*.79,1.92,4,.89,im(`동탄역 신미주`,null,`#814731`,5),c*Dp))}function _m(){let e=rm(1536,420,(e,t,n)=>{e.fillStyle=`#88cbdc`,e.beginPath(),e.ellipse(385,220,345,145,0,0,7),e.fill(),e.fillStyle=`#7cba65`,e.beginPath(),e.ellipse(385,193,337,132,0,0,7),e.fill(),e.fillStyle=`#9fe9f0`,e.beginPath(),e.ellipse(285,230,167,67,0,0,7),e.fill();for(let t=0;t<12;t++){let t=392+200*kp(),n=77+176*kp();e.fillStyle=`#996a4a`,e.fillRect(t-4,n,8,38),e.beginPath(),e.arc(t,n,22,0,7),e.fillStyle=Ap([`#428875`,`#6d9f43`,`#a8d944`]),e.fill()}e.fillStyle=`#4b617c`,e.font=`89px UI`,e.fillText(`화성특례시`,812,203),e.font=`42px UI`,e.fillText(`자연과 함께 걷는 동탄의 아침`,815,281)},!1);for(let[t,n,r]of[[-20,76,6.25],[103,317,7.6]])for(let i=t;i<n;i+=4)Xp(i,r),J(0,3.13,0,.24,6.58,4.18,0xf1f1ee),J(-.14,3.13,2,.05,6.58,.041,0xc7cfd5),J(0,6.53,0,.26,.22,4.17,8046266),J(0,.26,0,.26,.61,4.17,0xb7bfc4),(i-t)%28==0&&i>0&&$p(-.18,2.21,0,8,2.2,e,-Dp)}function vm(e,t,n,r,i,a,o=0){Xp(e,t,t>0?-Dp:Dp);let s=i*3.54;J(0,s/2,0,n,s,r,o===1?6652828:0xe3c19b),J(0,s,0,n+.6,.48,r+.4,o===2?0xe69729:0xf6e9db);for(let e=0;e<i;e++)for(let t=0;t<n-2;t+=3.25){let i=-n/2+t+2,a=e*3.54+1.83;J(i,a,r/2,3.25,3.51,.2,Ap([0xf4e5cf,0xf4debb,o===2?0xe69676:0xd6b38f])),J(i,a,r/2+.1,2.89,2,.25,o===1?3240337:4941693);for(let e=-1;e<=1;e++)J(i+e*.92,a,r/2+.24,.06,2,.06,0xfaf5ee);J(i,a+.42,r/2+.24,2.9,.065,.06,lm)}a&&$p(0,s-1.12,r/2+.28,Math.min(n*.91,16),1.77,im(a,o===2?`#a86233`:`#eee4d6`,o===2?`#fff`:`#263340`,8))}function ym(){_m(),gm(24,25,21,303,0xbba897,-.25),gm(67,32,17,305,0xb09f87,.06),gm(146,34,23,305,0x9b826d,-.25,35),gm(227,33,18,306,0xbc967e,.1,33),gm(286,32,24,302,0xa5957d,-.38);for(let e=0;e<9;e++)gm(20+e*27,-85-kp()*24,12+Math.floor(kp()*10),null,0xaabed7,.66);gm(110,-53,15,1623,0xd48a79,-.88,34),gm(166,-62,15,1625,0xe0968a,.25,48),vm(234,-35,39,20,3,null),Xp(234,-35,Dp),J(0,10.41,1,40,4.96,10,2375015),J(0,10.43,6,29,3.96,.5,0xffc326),$p(0,10.43,6.32,13,2.1,im(`동탄유치원`,null,`#243861`,6)),vm(285,-34,44,23,3,`동탄6동 행정복지센터`,1),vm(375,39,49,27,4,`이 산 중 학 교`),Xp(433,39),J(0,-.15,0,45,.18,54,0xe0bc88);for(let e of[410,464])Xp(e,35),q(0,1,0,5.7,2,.2,lm),J(0,1,0,5.46,1.82,.22,0xb8c4bc);gm(455,-36,15,1627,0xbf8274,.13,24),gm(507,-30,15,1628,0xb57a6a,.48,27),gm(518,42,25,1619,4481656,-.24,34),gm(581,47,27,1620,3561076,.19,35),gm(634,63,21,1611,7968674,-.18,30);for(let e=0;e<7;e++)gm(470+e*26,101,17+e,1610+e,0xb5897a,.28,26);for(let e=1;e<6;e++)gm(340+e*26,-91,18,null,0xae9e94,.65);Xp(565,-15,Dp),J(0,2,0,28,4,11,8610904);for(let e=-1;e<=1;e++){q(e*9,1.7,5.5,8.6,2.98,.12,3755113);let t=e*9,n=[0xb34d36,3118205,6707860][e+1];q(t,3,5.92,8.76,.14,.78,n),q(t,2.91,6.28,8.74,.17,.06,n),q(t,.13,5.61,8.65,.25,.25,0xc4b7a4);for(let e of[-4.3,-1.49,0,1.49,4.3])q(t+e,1.48,5.62,.075,2.66,.09,0xe3d8bc);for(let e of[-2.9,2.92]){J(t+e,1.5,5.59,2.7,2.52,.045,5730945),J(t+e,2.42,5.63,2.72,.055,.037,0xc3d1ca),J(t+e,.48,5.65,2.72,.17,.045,0xbebd8e);for(let n=-2;n<=2;n++)J(t+e+n*.46,.74,5.66,.26,.35+kp()*.29,.044,Ap([0xecc368,0xe6a291,0xb0c9a5,9554636]))}q(t-.16,1.21,5.7,.042,.33,.064,lm),q(t+.16,1.21,5.7,.042,.33,.064,lm),$p(e*9,3.54,5.6,8.6,1.32,im([`신미주 부동산`,`동탄 문구`,`우리 세탁소`][e+1],[`#bd4731`,`#008e87`,`#435387`][e+1]))}Xp(585,-12,Dp),J(0,1.23,0,6,2.6,.58,8021332),$p(0,1.39,.31,5.32,1.35,im(`SHINMIJU`,null,`#f0dbc4`,4)),Xp(616,25,-Dp),J(0,2,0,33,4,11,0x9a8b81);for(let e=-1;e<=1;e++)q(e*10,1.7,5.5,9.86,2.96,.12,3624553),$p(e*10,3.54,5.6,9.88,1.32,im([`동탄 약국`,`CU   편의점`,`아침 한 끼`][e+1],[`#df4655`,`#68459f`,`#4c8982`][e+1]));Xp(618,-23,Dp),J(0,2,0,30,4,27,11762e3),J(0,8.2,0,30,8.41,27,0xf2dbc0);for(let e=0;e<14;e++)for(let t=0;t<16;t++)kp()<.2&&J(-14+e*2,4.65+t*.48,13.53,2,.48,.08,Ap([0xcb795b,0xe5a487]));for(let e of[4.12,12.45])q(0,e,0,30.6,.34,27.66,0xffad16);for(let e of[-1,1])q(e*14.93,8.31,13.51,.51,8.28,.46,0xffac14);J(0,7.3,13.59,23,5,.38,0xfaaa0e),J(0,7.3,13.81,22.6,4.58,.21,8229535);for(let e=-54;e<=54;e++)J(e*.2,7.3,13.96,.068,4.48,.11,0xacc0bb)}function bm(){for(let[e,t,n]of[[22,72,-3.02],[108,312,-3.08],[355,580,3.06],[601,634,3.07],[116,311,-14],[358,581,15.63]])for(let r=e;r<t;r+=2)dm(r,n);for(let e of[8,36,65,118,154,191,229,273,301,364,397,433,465,501,533,568,622])fm(e,e<310?-2.85:2.81);for(let e of[26,139,252,369,481,612])Xp(e,(e<320?-1:1)*2.86),Qp(Np,0,1.82,0,.099,3.64,.099,sm),$p(0,3.18,.11,1.04,1.04,rm(256,256,e=>{for(let[t,n]of[[127,`#fff`],[123,`#ed3327`],[98,`#fff`]])e.fillStyle=n,e.beginPath(),e.arc(128,128,t,0,7),e.fill();e.fillStyle=`#192632`,e.font=`134px UI`,e.textAlign=`center`,e.fillText(`30`,128,176)})),$p(0,2.3,.1,1.66,.55,im(`어린이 보호구역`,`#ffcf20`,`#222537`,4));for(let[e,t,n]of[[77,-3,`동탄기흥로353번길`],[306,-3,`동탄감배산로`],[351,3,`동탄감배산로`],[573,3.35,`동탄초등학교`]]){Xp(e,t);let r=t/3;q(0,3,0,.155,6,.155,cm),q(r*3.91,5.53,0,8.01,.097,.13,cm);for(let t of e===77?[3.2,6.81]:[]){q(r*t,5.14,0,1.83,.56,.36,2372935);for(let e=-1;e<=1;e++)Qp(Np,r*t+e*.57,5.14,.21,.41,.08,.41,e===1?4980617:1317415,0,0,e===1?xm:Lp,!1,Dp)}$p(r*1.42,4.2,.08,4.39,.88,im(n,`#1866ba`,`#fff`,5))}for(let e of[83,316,636]){let t=e<90?1:-1;Xp(e,-t*3),q(0,1.32,0,.094,2.64,.094,sm),$p(0,2.43,.08,1.24,.84,im(t>0?`▶▶`:`◀◀`,`#ffce2e`,`#212836`,1.6))}for(let[e,t,n,r]of[[-16,74,4.35,8.9],[22,74,-3.79,13],[104,311,4.71,8.3],[118,311,-17,9.1],[349,356,-4.71,8.3],[382,465,-4.71,8.3],[490,533,-4.71,8.3],[353,582,17,10],[629,634,-5.23,7]]){mm(e,t,n,n>5?1.1:.8);for(let i=e;i<t;i+=r)pm(i,n,.9+kp()*.45)}for(let e=116;e<214;e+=3.2)pm(e,-21-kp()*7,1.15+kp()*.65);for(let e=385;e<525;e+=7.2)pm(e,-19-kp()*4,.94+kp()*.59);for(let e=8;e<80;e+=9)pm(e,-34,1.34);for(let e=0;e<75;e++)Xp(0),J(-41.3,1.53,-e*2,1,3.57,2,e%8<5?1741716:0xe1ddd6)}var xm=zp(5373828);function Sm(e,t=!1){e.background=new U(0xb2e4ff),e.fog=new In(0xcce6fc,.0092);let n=new xs(0xfffaff,0xe4e5ff,1.87);e.add(n);let r=new Is(0xffebc9,2.32);r.castShadow=!0,Object.assign(r.shadow.camera,{left:-19,right:19,bottom:-19,top:19,near:1,far:97}),r.shadow.mapSize.setScalar(t||innerWidth<700?1024:2048),r.shadow.normalBias=.026,r.shadow.bias=-29e-5,r.shadow.radius=2,e.add(r,r.target);let i=Nf(e),a=new H(-31,38,-19),o=t?180:280,s=new Float32Array(o*6),c=Array.from({length:o},(e,t)=>({x:(t*73%100/100-.5)*28,y:t*37%100/100*16,z:(t*53%100/100-.5)*28,speed:19+t%7*1.4})),l=new jr;l.setAttribute(`position`,new gr(s,3));let u=new Zi(l,new zi({color:0xd9f0ff,transparent:!0,opacity:.55,depthWrite:!1}));u.frustumCulled=!1,u.visible=!1,e.add(u);let d=!1;function f(t=`clear`,a=!1){d=t===`rain`,u.visible=d,d?a?(i.material.color.setHex(0xb8cde0),e.background.setHex(0x9cb4c9),e.fog.color.setHex(0xb6cadb),e.fog.density=.0115,n.intensity=1.62,r.intensity=1.5):(i.material.color.setHex(8954038),e.background.setHex(8559022),e.fog.color.setHex(0x9bb0c2),e.fog.density=.0235,n.intensity=1.32,r.intensity=1.05):(i.material.color.setHex(0xffffff),e.background.setHex(0xb2e4ff),e.fog.color.setHex(0xcce6fc),e.fog.density=.0092,n.intensity=1.87,r.intensity=2.32)}return{setWeather:f,update(e,t,n,u,f=0){if(i.position.copy(n.position),r.target.position.copy(u.point(e+8,0,0,t)),r.position.copy(r.target.position).add(a),d){let e=n.position.x,t=n.position.z;for(let n=0;n<o;n++){let r=c[n],i=16-(r.y+f*r.speed)%16,a=n*6;s[a]=e+r.x,s[a+1]=i,s[a+2]=t+r.z,s[a+3]=e+r.x-.14,s[a+4]=i-.65,s[a+5]=t+r.z-.08}l.attributes.position.needsUpdate=!0}}}}function Cm(e,t=pd){let n=typeof t==`string`?hd(t):t;if(n.id===`thesharp`)return wp(e,vd(n));if(n.id===`eileen`)return Tp(e,vd(n));Op=16,Bp.clear(),Vp=e;let r=vd(n);um(r);let i=hm();bm(),ym(),wm(),Tm();for(let e of bd)Xp(e.start+2,3.87),q(0,1.45,0,.1,2.95,.1,sm),q(0,2.43,0,1.98,.96,.12,1195365),$p(0,2.68,.071,1.96,.43,im(`↑  `+e.main,`#176184`,`#fff`,5)),$p(0,2.23,.071,1.96,.43,im(`↖  `+e.name,`#276a53`,`#fff`,5));let a=Cp(e,r,n);em();let o=Ff(e,r,Ap),s=(e,t)=>{o(t);let n=Math.min(168,t*t*1.45+t*4);i.position.z=-16.8-n,i.visible=n<168};return s.setClassroomPlan=a.setClassroomPlan,s.setClassroomSide=a.setClassroomSide,s}function wm(){for(let e=0;e<6;e++)gm(297+e*30,71,16+e,null,0xb9956e,.14,24),gm(349+e*26,92,15+e,null,6904936,.14,22);for(let e=0;e<6;e++)gm(379+e*19,127,20,1602+e,5861267,.18,22);for(let e=316;e<345;e+=5){Xp(300,0),Xp(300,e-300);for(let e=-25;e>-115;e-=15)Qp(Pp,0,2,e,6,8,9,6527321)}Xp(300),J(12,-.177,-40,29,.16,12,7831946);for(let e=-4;e<=4;e++)J(4,-.086,e-40,4,.012,.46,lm);for(let e=0;e<25;e++){Xp(300),J(-7,-.18,-65-e*4,15,.1,4,6781066),J(-7,-.12,-65-e*4,.16,.03,4,cm);for(let t of[1,-17]){let n=-52-e*5;Qp(Mp,t,2,n,.31,4,.32,7555385),Qp(Pp,t,4,n,4.8,4.77,4.45,Ap([6462025,4356435,8762182]))}}Xp(628),J(9,-.2,-90,12,.18,190,7370370),J(9,-.1,-90,.16,.025,190,cm),J(0,-.16,-98,6,.2,164,0xc1beb9),J(22,-.2,-96,13,.2,165,0xcecbc3);for(let e=0;e<27;e++){let t=-28-e*6;for(let e of[-4,18])Qp(Mp,e,2,t,.31,4,.32,7555385),Qp(Pp,e,4,t,4.8,4.77,4.45,Ap([6462025,4356435,8762182])),Qp(Fp,e+.68,5.3,t,3.8,3.77,3.45,8959557),J(e,.42,t,2,.98,6,5409609)}for(let e=0;e<6;e++)gm(732-e*29,102,16+e,null,0x9f7c73,.1,26)}function Tm(){Xp(618,-23,Dp);for(let e=0;e<14;e++){let t=e*1.88-12;J(-15.03,1.8,t,.19,2.56,1.67,3296354),J(-15.14,1.8,t,.08,2.56,.06,0xf4ddbd),J(-15.16,2.24,t,.08,.07,1.68,0xf4ddbd);for(let e=0;e<2;e++)J(-15.09,6.3+e*2.48,t,.16,2.48,1.87,kp()<.2?0xd9926d:0xf2d6b7)}for(let e=-6;e<=6;e++)q(e*2,1.96,13.61,1.8,2.73,.12,4547448),q(e*2,2.49,13.69,1.8,.065,.1,lm),q(e*2,1.96,13.69,.064,2.73,.1,lm);q(-15.31,7.65,0,.42,4.55,21,0xe69b17);for(let e=-5;e<=5;e++)J(-15.55,7.65,1.82*e,.12,4,1.56,6848916);Xp(623,-10,Dp),J(0,.46,0,21,.94,.4,0x9fa1a2);for(let e=-5;e<=5;e++)q(e*2,1.21,0,.15,1.05,.15,sm);q(0,1.71,0,20.6,.08,.08,sm),$p(0,1.25,.14,8,.93,im(`즐거운 등굣길  ·  친구야 반가워!`,`#ffdd65`,`#1b497b`,9)),Xp(638,-6,Dp),J(0,1.53,0,4,3.1,4,0xcccbc3),J(0,1.81,0,4.04,1.19,4.04,4744055),J(0,3.18,0,4.37,.26,4.37,0xe3e5dc);for(let e of[-1.84,0,1.84])q(e,1.81,2.02,.09,1.3,.09,lm);for(let e of[38,150,248,392,505,562]){Xp(e);let t=e<300?-6.51:6.51;for(let e=0;e<2;e++)Qp(Ip,t,-.082,7-e*3.55,3.7,3.2,1,lm,0,0,im([`어린이`,`보호구역`][e],null,`white`,2.5),!1,-Dp)}for(let e=190;e<=292;e+=3.2)Xp(e,-9.4),Qp(Np,0,.276,0,.095,.74,.095,0xe85c29),Qp(Np,0,.49,0,.104,.09,.104,lm),Qp(Np,0,-.067,0,.24,.08,.24,3225144);Xp(375,39,-Dp);for(let e=0;e<12;e++)for(let t=0;t<13;t++)J(24.56,1.06+e*1.03,t*2-12,.18,1,1.984,Math.floor((e+t)/2)%2?0xe9dcc5:0xd2b293);$p(24.68,12.48,0,13,1.68,im(`이 산 중 학 교`,`#ecddbd`,`#313b4a`,6),Dp),Xp(300),J(-1.43,-.153,-95,3,.134,105,0xc3bbb4),J(-2.9,-.15,-75,.19,.145,46,0xdddccd),J(-4.9,-.14,-75,.105,.091,46,cm),J(9.29,-.19,-109,7.4,.118,144,7435906);for(let e=0;e<11;e++)J(9.43,-.102,-60-e*10,.13,.03,6,lm),J(-3.67,-.108,-60-e*10,.11,.04,8,cm);for(let e=0;e<47;e++){let t=-46-e*1.38;q(-.8,.49,t,.12,1,.12,sm),q(-.8,.95,t,.081,.1,1.42,sm)}for(let e of[93,185,377,428,555]){Xp(e,e<300?-18.8:18.8);for(let e of[-.29,-.09,.11,.31])q(e,.46,0,.175,.079,2.75,0xb8763f);for(let e of[-.96,.96])q(0,.22,e,.74,.44,.14,sm)}for(let[e,t]of[[457,-20],[483,24],[532,-14],[551,21],[573,18],[602,21],[630,21]]){Xp(e,t);for(let e=0;e<12;e++)Qp(Fp,kp()*6-3,.56,kp()*8-4,1.51,1.49,1.29,Ap([4484171,6522163,5670722]),kp())}for(let e=-2;e<=2;e++)gm(647-e*28,138,14+e,null,8416867,.3,25);Xp(628);for(let e=0;e<6;e++){J(-49+e*26,16,-137,23,32,16,0xe0e4da);for(let t=0;t<10;t++)J(-49+e*26,1.5+t*3.12,-128.81,21,1.84,.47,8426401)}}var Em=Math.PI*2,Dm=1.08,{lerp:Y,clamp:Om,smoothstep:km}=Ot,Am=[[.65,.21,0],[.56,-.3,0],[.33,-.59,-.04],[.03,-.64,-.2],[-.38,-.66,-.59],[-.61,-1,-.91],[-.69,-1.39,-1.18],[-.62,-1.88,-1.51],[-.49,-2.15,-1.6],[-.31,-2.34,-1.62],[.01,-2.29,-1.48],[.4,-1.86,-1.16],[.92,-1.21,-.69],[1.23,-.61,-.26],[1.31,-.08,.03],[1.11,.23,.08]];function jm(e,t){let n=Am.length,r=e*n,i=Math.floor(r),a=r-i,o=Am[(i+n-1)%n][t],s=Am[i%n][t],c=Am[(i+1)%n][t],l=Am[(i+2)%n][t];return s+.5*a*(c-o+a*(2*o-5*s+4*c-l+a*(3*(s-c)+l-o)))}var Mm=0xffb17b,Nm=0xff8468,Pm=2366761,Fm=0xfff9e9,Im={shinmiju:{hair:3876390,lock:5716535,hairTie:0xffe066,ribbonAccent:0xff4f64,headStyle:`haniBob`,isGirl:!0,skirt:!0,torso:0xff4f64,torsoRib:0xd6334c,sleeve:0xff4f64,sleeveRib:0xd6334c,pocket:0xff7888,shorts:2502996,shortsTrim:3820920,skirtMain:2438233,skirtHem:0xfff5dc,sockStripe1:0xff4f64,sockStripe2:2438233,shoe:0xff4f64,shoeTab:0xffd24c,strap:2502996,bagMain:0xffe07d,bagShade:0xe6ad35,bagPiping:0xb0731b,bottle:4575686,patch:`tabby`,charmColor:9347250,charmShape:`fish`},thesharp:{hair:5714728,lock:7554871,hairTie:0xffcf33,headStyle:`pigtails`,torso:2668712,torsoRib:1738621,sleeve:2668712,sleeveRib:1738621,pocket:6479824,shorts:2502996,shortsTrim:3689330,sockStripe1:2668712,sockStripe2:0xff7386,shoe:3710696,shoeTab:0xff7386,strap:2502996,bagMain:0xff768a,bagShade:0xd94c64,bagPiping:0x9e3247,bottle:0xffcf33,patch:`bunny`,charmColor:4055240,charmShape:`diamond`},eileen:{hair:2827315,lock:4010823,capMain:2645193,capBrim:1719951,capAccent:0xffcb2e,headStyle:`cap`,torso:0xffb724,torsoRib:0xde8b0b,sleeve:2508938,sleeveRib:1782628,pocket:0xffd562,shorts:2897994,shortsTrim:4346990,sockStripe1:2645193,sockStripe2:0xffb724,shoe:2645193,shoeTab:0x9fe838,strap:1782628,bagMain:2905766,bagShade:1915509,bagPiping:6997247,bottle:0xff7a28,patch:`rocket`,charmColor:0xffdb2b,charmShape:`bolt`}};function Lm(e,t=0,n=0,r=0){let i=new On;return i.position.set(t,n,r),e.add(i),i}function Rm(e,t,n=!0){if(e.children.forEach(e=>Rm(e,t,n)),!e.parts)return;let r=new W(Dd(e.parts),t);r.castShadow=n,e.add(r),delete e.parts}function zm(e,t,n,r,i,a,o=0,s=0,c=0){n.index&&(n=n.toNonIndexed()),n.deleteAttribute(`uv`),n.applyMatrix4(new $t().makeRotationFromEuler(new un(o,s,c))),n.translate(r,i,a);let l=new U(t),u=n.attributes.position.count,d=new Float32Array(u*3);for(let e=0;e<u;e++)l.toArray(d,e*3);n.setAttribute(`color`,new gr(d,3)),e.parts??=[],e.parts.push(n)}function X(e,t,n,r,i,a,o,s,c,l,u){let d=a>.18;zm(e,t,new Io(1,d?24:12,d?16:8).scale(a,o,s),n,r,i,c,l,u)}function Bm(e,t,n,r,i,a,o,s,c,l,u,d){zm(e,t,new Ed(a,o,s,c>.03?2:1,c),n,r,i,l,u,d)}function Vm(e,t,n,r,i,a,o,s){zm(e,t,new da(a,o,s,16),n,r,i)}function Hm(e,t,n,...r){zm(e,t,new Ro(new Ca(r.map(e=>new H(...e))),r.length*3,n,6),0,0,0)}function Um(e,t,n,r,i,a,o,s){let c=new Io(1,12,10),l=c.attributes.position;for(let e=0;e<l.count;e++){let t=(l.getY(e)+1)/2,n=.055*(1-t*.84);l.setXYZ(e,a*t,o*(2*t-t*t)-n*l.getX(e),n*l.getZ(e))}c.computeVertexNormals(),zm(e,t,c,n,r,i,0,s)}function Wm(e,t){let n=Lm(e,0,.601,-.012),r=[];X(n,Mm,0,-.025,-.046,.215,.199,.191),X(n,t.hair,0,.035,.001,.242,.212,.228);let{position:i,color:a}=n.parts.at(-1).attributes,o=new U(t.hair),s=new U(t.lock),c=new U;for(let e=0;e<i.count;e++)c.lerpColors(o,s,km(i.getY(e),.03,.19)),a.setXYZ(e,c.r,c.g,c.b);if(t.headStyle===`haniBob`){X(n,t.hair,0,.118,-.168,.194,.074,.072,.12,0,0),X(n,t.lock,-.115,.088,-.155,.082,.086,.062,.14,.24,.34),X(n,t.lock,.115,.088,-.155,.082,.086,.062,.14,-.24,-.34);for(let e of[-1,1])X(n,t.hair,e*.215,-.055,-.005,.066,.135,.085,.08,0,e*.16),X(n,t.lock,e*.19,-.118,.052,.072,.088,.082,-.12,e*.2,e*.26),e===-1&&Bm(n,t.hairTie,-.155,.072,-.182,.048,.016,.012,.005,.1,.55,.28);X(n,t.hair,0,-.082,.142,.228,.115,.105,-.22,0,0);let e=Lm(n,0,.095,.215);X(e,t.hair,0,-.025,.028,.072,.082,.056,.32,0,0);for(let n of[-1,1])X(e,t.hairTie,n*.076,.032,.044,.068,.046,.028,.12,-n*.25,n*.26),Bm(e,t.hairTie,n*.042,-.056,.052,.032,.105,.014,.006,.26,0,n*.28);X(e,t.ribbonAccent??t.torso,0,.028,.056,.034,.032,.026),r.push({s:.6,node:e})}else if(t.headStyle===`cowlick`)X(n,t.hair,-.084,.111,-.176,.148,.068,.067,.1,-.12,.53),X(n,t.lock,.123,.107,-.148,.112,.068,.065,.24,-.3,-.76),Um(n,t.lock,-.072,.208,-.012,.163,.081,.1),Um(n,t.hair,-.018,.196,.042,.147,.06,-.17);else if(t.headStyle===`pigtails`){X(n,t.hair,0,.118,-.168,.19,.074,.072,.12,0,0),X(n,t.lock,-.11,.09,-.155,.08,.082,.06,.15,.25,.32),X(n,t.lock,.11,.09,-.155,.08,.082,.06,.15,-.25,-.32);for(let e of[-1,1]){X(n,t.hairTie,e*.228,.062,.085,.046,.046,.046);let i=Lm(n,e*.245,.052,.096);X(i,t.hair,e*.055,-.04,.025,.082,.115,.084,.15,0,e*.34),X(i,t.lock,e*.088,-.128,.042,.064,.092,.066,.22,0,e*.22),X(i,t.hair,e*.098,-.202,.052,.044,.062,.046,.18,0,e*.1),r.push({s:e,node:i})}}else t.headStyle===`cap`&&(X(n,t.capMain,0,.088,-.008,.256,.195,.244),X(n,Fm,0,.105,-.135,.165,.118,.125),X(n,t.capAccent,0,.278,-.005,.032,.02,.032),Bm(n,t.capBrim,0,.044,-.255,.31,.034,.21,.016,.12),Bm(n,t.capAccent,0,.015,.228,.138,.036,.038,.012),X(n,t.hair,0,.055,-.18,.155,.048,.052));for(let e of[-1,1]){X(n,Mm,e*.218,-.07,-.033,.045,.059,.047),X(n,Nm,e*.237,-.07,-.061,.02,.035,.017),X(n,t.hair,e*.205,.001,-.086,.034,.091,.058,.15,.02,e*.14),X(n,Pm,e*.081,-.044,-.222,.019,.031,.012,0,-e*.35),X(n,Fm,e*.084,-.034,-.232,.006,.008,.005),t.isGirl&&Bm(n,Pm,e*.098,-.026,-.219,.022,.006,.007,.002,0,-e*.42,e*.38),X(n,Nm,e*.132,-.088,-.183,t.isGirl?.034:.029,t.isGirl?.016:.013,.009,0,-e*.65),X(n,t.hair,e*.087,.006,-.218,.035,.009,.008,0,-e*.36,e*.17);for(let r=0;r<3;r++){let i=e*(.17+r*.37);X(n,t.hair,.183*Math.sin(i),-.059,.174*Math.cos(i),.055,.092-r*.008+Math.sin(5*i)*.009,.034,-.33,i,.17+.12*e)}}return Hm(n,0x9a4836,.006,[-.031,-.108,-.218],[0,-.12,-.215],[.031,-.108,-.218]),{head:n,pigtails:r}}function Gm(e){let t=new Wa;if(e===`fish`)return t.moveTo(.056,0),t.quadraticCurveTo(.026,.034,-.022,.018),t.lineTo(-.054,.036),t.lineTo(-.04,0),t.lineTo(-.054,-.036),t.lineTo(-.022,-.018),t.quadraticCurveTo(.026,-.034,.056,0),t.closePath(),t;if(e===`diamond`)return t.moveTo(0,.052),t.lineTo(.044,0),t.lineTo(0,-.052),t.lineTo(-.044,0),t.closePath(),t;if(e===`bolt`)return t.moveTo(.01,.056),t.lineTo(-.036,-.006),t.lineTo(.004,-.006),t.lineTo(-.014,-.056),t.lineTo(.038,.01),t.lineTo(.002,.01),t.closePath(),t;for(let e=0;e<10;e++){let n=e*Math.PI/5,r=e%2?.027:.047;t[e?`lineTo`:`moveTo`](Math.sin(n)*r,Math.cos(n)*r)}return t.closePath(),t}var Km=null;function qm(){if(Km)return Km;let e=document.createElement(`canvas`);e.width=512,e.height=420;let t=e.getContext(`2d`),n=(e,n,r,i,a)=>{t.beginPath(),t.moveTo(e+a,n),t.arcTo(e+r,n,e+r,n+i,a),t.arcTo(e+r,n+i,e,n+i,a),t.arcTo(e,n+i,e,n,a),t.arcTo(e,n,e+r,n,a),t.closePath()};n(16,16,480,388,62),t.fillStyle=`#fff9eb`,t.fill(),t.lineWidth=10,t.strokeStyle=`#c8872b`,t.stroke(),n(28,28,456,364,52),t.setLineDash([12,10]),t.lineWidth=4,t.strokeStyle=`#d9a44c`,t.stroke(),t.setLineDash([]),t.save(),t.lineCap=`round`,t.beginPath(),t.moveTo(334,336),t.bezierCurveTo(426,338,444,248,398,212),t.lineWidth=44,t.strokeStyle=`#8b96a3`,t.stroke(),t.lineWidth=12,t.strokeStyle=`#2d3540`;for(let[e,n,r,i]of[[364,314,380,352],[396,286,434,304],[400,246,438,250],[388,206,414,224]])t.beginPath(),t.moveTo(e,n),t.lineTo(r,i),t.stroke();t.restore(),t.save(),t.beginPath(),t.ellipse(250,316,118,76,0,0,Math.PI*2),t.fillStyle=`#9aa5b1`,t.fill(),t.clip(),t.strokeStyle=`#333d49`,t.lineWidth=13,t.lineCap=`round`;for(let e of[-1,1])for(let n=0;n<3;n++){let r=278+n*26;t.beginPath(),t.moveTo(250+e*122,r-6),t.quadraticCurveTo(250+e*86,r+6,250+e*56,r+10),t.stroke()}t.beginPath(),t.ellipse(250,310,52,62,0,0,Math.PI*2),t.fillStyle=`#ffffff`,t.fill(),t.restore(),t.beginPath(),t.ellipse(250,316,118,76,0,0,Math.PI*2),t.lineWidth=7,t.strokeStyle=`#38424f`,t.stroke();for(let e of[212,288]){t.beginPath(),t.ellipse(e,366,30,20,0,0,Math.PI*2),t.fillStyle=`#ffffff`,t.fill(),t.lineWidth=6,t.strokeStyle=`#38424f`,t.stroke();for(let n of[-9,9])t.beginPath(),t.moveTo(e+n,360),t.lineTo(e+n,379),t.lineWidth=4,t.stroke()}for(let e of[-1,1])t.beginPath(),t.moveTo(250+e*112,148),t.lineTo(250+e*124,48),t.lineTo(250+e*36,94),t.closePath(),t.fillStyle=`#8b96a3`,t.fill(),t.lineWidth=7,t.lineJoin=`round`,t.strokeStyle=`#38424f`,t.stroke(),t.beginPath(),t.moveTo(250+e*100,132),t.lineTo(250+e*108,72),t.lineTo(250+e*54,102),t.closePath(),t.fillStyle=`#ffb2c1`,t.fill();t.save(),t.beginPath(),t.ellipse(250,188,128,106,0,0,Math.PI*2),t.fillStyle=`#a4afb9`,t.fill(),t.clip(),t.beginPath(),t.ellipse(250,106,134,62,0,0,Math.PI*2),t.fillStyle=`#808c99`,t.fill(),t.beginPath(),t.ellipse(250,242,74,52,0,0,Math.PI*2),t.fillStyle=`#ffffff`,t.fill(),t.strokeStyle=`#2a323c`,t.lineCap=`round`,t.lineJoin=`round`,t.lineWidth=13,t.beginPath(),t.moveTo(212,136),t.lineTo(222,92),t.lineTo(250,126),t.lineTo(278,92),t.lineTo(288,136),t.stroke(),t.lineWidth=11,t.beginPath(),t.moveTo(250,82),t.lineTo(250,122),t.stroke(),t.lineWidth=11;for(let e of[-1,1])for(let[n,r,i]of[[172,182,58],[198,204,66],[224,224,54]])t.beginPath(),t.moveTo(250+e*130,n),t.lineTo(250+e*(130-i),r),t.stroke();t.restore(),t.beginPath(),t.ellipse(250,188,128,106,0,0,Math.PI*2),t.lineWidth=7,t.strokeStyle=`#38424f`,t.stroke();for(let e of[-1,1]){let n=250+e*50;t.beginPath(),t.ellipse(n,188,22,25,0,0,Math.PI*2),t.fillStyle=`#f2b830`,t.fill(),t.lineWidth=5,t.strokeStyle=`#252c36`,t.stroke(),t.beginPath(),t.ellipse(n,189,13,18,0,0,Math.PI*2),t.fillStyle=`#1f252e`,t.fill(),t.beginPath(),t.arc(n-6,179,6.5,0,Math.PI*2),t.fillStyle=`#ffffff`,t.fill(),t.beginPath(),t.arc(n+6,196,3.2,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(250+e*76,218,16,9,0,0,Math.PI*2),t.fillStyle=`#ff9cb0aa`,t.fill()}t.beginPath(),t.moveTo(238,212),t.lineTo(262,212),t.lineTo(250,226),t.closePath(),t.fillStyle=`#ff7d99`,t.fill(),t.strokeStyle=`#2b323c`,t.lineWidth=5.5,t.lineCap=`round`,t.beginPath(),t.moveTo(250,226),t.lineTo(250,238),t.moveTo(222,238),t.quadraticCurveTo(236,254,250,238),t.quadraticCurveTo(264,254,278,238),t.stroke(),t.lineWidth=4.5,t.strokeStyle=`#2d3540`;for(let e of[-1,1])for(let[n,r]of[[-10,-18],[2,2],[14,22]])t.beginPath(),t.moveTo(250+e*96,214+n),t.lineTo(250+e*148,214+r),t.stroke();return Km=new oa(e),Km.colorSpace=Le,Km.anisotropy=8,Km}function Jm(e,t){let n=Lm(e,0,.186,.202);if(Hm(n,t.strap,.014,[-.065,.19,0],[-.049,.237,0],[.048,.237,0],[.065,.19,0]),Bm(n,t.bagShade,0,0,0,.408,.427,.217,.082),Bm(n,t.bagPiping,0,.003,.036,.414,.428,.164,.073),Bm(n,t.bagMain,0,.002,.053,.411,.421,.159,.072),Bm(n,t.bagShade,0,-.085,.119,.356,.186,.102,.048),Bm(n,t.bagPiping,0,-.052,.131,.345,.116,.093,.043),Bm(n,t.bagMain,0,-.09,.135,.343,.155,.096,.044),Bm(n,Fm,0,-.1,.183,.295,.031,.006,.003),Bm(n,t.strap,.113,-.037,.182,.018,.051,.012,.006,0,0,-.2),t.patch===`tabby`){let e=new W(new Po(.244,.2),new Zo({map:qm(),transparent:!0,alphaTest:.12}));e.position.set(0,.082,.135),e.userData.noTint=!0,n.add(e)}else if(t.patch===`bunny`){for(let e of[-1,1])X(n,Fm,e*.025,.146,.14,.016,.044,.012,0,0,-e*.12),X(n,Nm,e*.025,.146,.149,.008,.026,.006,0,0,-e*.12),X(n,Pm,e*.021,.085,.159,.006,.009,.004),X(n,Nm,e*.036,.074,.156,.01,.006,.005);X(n,Fm,0,.083,.135,.058,.048,.026),X(n,Nm,0,.075,.162,.009,.006,.003)}else if(t.patch===`rocket`)X(n,6997247,0,.09,.136,.068,.068,.024),X(n,Fm,0,.092,.148,.026,.052,.018),X(n,0xff5a42,0,.132,.152,.02,.022,.015),X(n,0xffd54a,0,.045,.152,.018,.018,.012);else{for(let e of[-1,1])X(n,Fm,e*.041,.119,.14,.024,.023,.012),X(n,Pm,e*.021,.085,.159,.006,.009,.004),X(n,Nm,e*.036,.074,.156,.01,.006,.005);X(n,Fm,0,.083,.135,.061,.05,.026),X(n,Pm,0,.074,.162,.009,.006,.003)}Vm(n,t.bottle,.197,.01,.03,.043,.045,.204),Vm(n,Fm,.197,.107,.03,.041,.044,.028),Vm(n,t.strap,.197,.13,.03,.032,.033,.022),Bm(n,t.bagShade,.19,-.083,.032,.112,.159,.134,.039),Bm(n,t.bagMain,.19,-.022,.032,.119,.039,.137,.018);let r=Lm(n,-.18,.078,.119);return Hm(r,t.strap,.005,[0,0,0],[-.008,-.052,.036],[-.026,-.1,.077]),zm(r,t.charmColor,new ko(Gm(t.charmShape),{depth:.013,bevelThickness:.006,bevelSize:.005,bevelSegments:2}),-.026,-.116,.08,0,0,.24),{bag:n,charm:r}}function Ym(e,t,n,r){let i=Lm(e,.098*n),a=Lm(i,0,-.244),o=Lm(a,0,-.239);Bm(i,r.shorts,0,-.069,0,.172,.227,.2,.066),Bm(i,r.shortsTrim,0,-.161,0,.175,.049,.197,.023),Vm(i,Mm,0,-.19,0,.065,.0565,.107),X(a,Mm,0,0,0,.057,.057,.057),Vm(a,Mm,0,-.049,0,.0565,.054,.103),Vm(a,Fm,0,-.162,0,.058,.044,.164),Vm(a,r.sockStripe1,0,-.098,0,.059,.058,.018),Vm(a,r.sockStripe2,0,-.122,0,.056,.055,.01),Bm(o,Fm,0,-.068,-.047,.145,.045,.226,.021),Bm(o,r.shorts,0,-.086,-.047,.136,.014,.219,.007),Bm(o,r.shoe,0,-.023,-.033,.139,.107,.192,.042,-.2),Bm(o,Fm,0,-.041,-.105,.141,.062,.103,.03),Bm(o,r.shoeTab,0,.008,.059,.04,.064,.013,.006);for(let e of[-.108,-.079,-.011,.021])Bm(o,6584721,0,-.093,e,.094,.006,.011,.003);for(let e of[-.083,-.053])Bm(o,Fm,0,.027+.22*e,e,.097,.017,.019,.008,-.24);let s=Lm(t,n*.187,.322,-.004),c=Lm(s,0,-.185);X(s,r.sleeve,0,-.058,0,.081,.128,.089),Vm(s,r.sleeve,0,-.133,0,.074,.068,.109),X(c,r.sleeve,0,-.008,0,.069,.074,.07),Vm(c,r.sleeve,0,-.064,0,.068,.059,.103),Vm(c,Fm,0,-.085,0,.065,.063,.025),Vm(c,r.sleeveRib,0,-.13,0,.061,.053,.046);let l=Lm(c,0,-.15);return X(l,Mm,0,-.03,0,.052,.064,.053),X(l,Mm,-.028*n,-.02,-.033,.03,.034,.025),{s:n,thigh:i,shin:a,ankle:o,arm:s,elbow:c,hand:l}}function Xm(e=`shinmiju`,t={}){let n=Im[e]??Im.shinmiju,r=!!t.ghost,i=new On,a=Lm(i);a.scale.setScalar(.979);let o=Lm(a),s=Lm(o),c=Lm(o);if(Bm(s,n.shorts,0,.004,0,.347,.147,.218,.067),n.skirt){Vm(s,n.skirtMain??n.shorts,0,-.062,0,.185,.258,.215),Vm(s,n.skirtHem??Fm,0,-.145,0,.242,.252,.022);for(let e=0;e<10;e++){let t=e/10*Em;Bm(s,n.shortsTrim,Math.sin(t)*.21,-.068,Math.cos(t)*.21,.024,.195,.032,.008,-.28*Math.cos(t),t,.28*Math.sin(t))}}Bm(c,n.torso,0,.19,0,.368,.363,.261,.109),Bm(c,n.torsoRib,0,.035,0,.371,.073,.245,.035),Vm(c,Mm,0,.404,0,.1,.096,.117),X(c,n.sleeveRib,0,.374,.048,.222,.078,.165),X(c,n.sleeve,0,.396,.052,.213,.065,.169),Bm(c,n.pocket,0,.127,-.116,.238,.112,.054,.026);for(let e of[-1,1])Hm(c,n.strap,.032,[e*.12,.066,.17],[e*.172,.125,-.034],[e*.131,.29,-.107],[e*.14,.358,-.073],[e*.166,.383,.096]),Hm(c,Fm,.006,[e*.038,.355,-.102],[e*.041,.313,-.14],[e*.064,.234,-.14]),X(c,Fm,e*.064,.234,-.14,.011,.015,.01);let{head:l,pigtails:u}=Wm(c,n),{bag:d,charm:f}=Jm(c,n),p=[-1,1].map(e=>Ym(s,c,e,n));Rm(i,r?new Yo({vertexColors:!0,color:0x9cf0ff,emissive:3065855,emissiveIntensity:.45,roughness:.45,transparent:!0,opacity:.46,depthWrite:!1}):new Yo({vertexColors:!0,roughness:.78}),!r),r&&i.traverse(e=>{e.isMesh&&e.userData.noTint&&(e.material=e.material.clone(),e.material.transparent=!0,e.material.opacity=.42,e.material.depthWrite=!1)});let m=new On;if(m.position.set(-.22,.36,-.14),m.visible=!1,!r){let e=new W(new da(.018,.018,.92,8),new Zo({color:0xffd733}));e.position.y=.44;let t=new W(new Io(.56,18,12,0,Math.PI*2,0,Math.PI*.48),new Xo({color:0xe6f8ff,emissive:5492479,emissiveIntensity:.22,transparent:!0,opacity:.38,side:2,depthWrite:!1}));t.position.y=.46;let n=new W(new Lo(.555,.022,6,24),new li({color:0xffe033}));n.rotation.x=Math.PI/2,n.position.y=.46,m.add(e,t,n),c.add(m)}let h=new On;if(h.position.set(0,.28,-.02),h.visible=!1,!r){let e=new ko(Gm(`star`),{depth:.014,bevelThickness:.005,bevelSize:.004,bevelSegments:1}),t=new li({color:0xffdf2e});for(let n=0;n<3;n++){let r=n/3*Em,i=new W(e,t);i.position.set(Math.cos(r)*.25,0,Math.sin(r)*.25),i.rotation.y=-r,i.scale.setScalar(1.35),h.add(i)}l.add(h)}let g=0,_=0,v=0,y=0;function b(e,t=0,n=0,i=0,a=0,b=null,x=null){if(x?.ending){let t=x.phase??e;if(r||(m.visible=!1,h.visible=!1),x.ending===`dance`){let e=t*6.4,n=Math.abs(Math.sin(e)),r=Math.sin(e*.5);for(let{s:t,thigh:r,shin:i,ankle:a,arm:o,elbow:s,hand:c}of p){let l=Math.sin(e+(t>0?0:Math.PI));r.rotation.x=.38*Math.max(0,l)-.18*(1-n),i.rotation.x=-.58*Math.max(0,l)-.18*(1-n),a.rotation.set(.22*n,-t*.14,0);let u=Math.sin(e+(t>0?0:1.5));o.rotation.x=.28+.45*Math.cos(e+t*.7),o.rotation.z=t*(2.15+.52*u),s.rotation.x=.25+.35*Math.max(0,-u),s.rotation.z=t*(.35+.35*Math.cos(e)),c.rotation.z=t*.28*Math.sin(e*2),c.scale.set(1.18,1.38,.78)}o.position.set(r*.08,.57+n*.22,0),o.rotation.set(0,0,0),s.rotation.set(0,r*.42,r*.12),c.rotation.set(-.06+n*.08,r*.34,-r*.17),l.rotation.set(.12*n,-r*.24,r*.16);for(let{s:e,node:t}of u)t.rotation.set(.25+.32*n,-r*.25,e*(.25+.28*n));d.position.y=.186+.04*n,d.rotation.set(.06+.08*n,-r*.12,r*.1),f.rotation.set(-.2-.35*n,.2*r,.7*r);return}if(x.ending===`dragged`){let e=t*15;for(let{s:t,thigh:n,shin:r,ankle:i,arm:a,elbow:o,hand:s}of p){let c=Math.sin(e+(t>0?0:Math.PI));n.rotation.x=.65+.55*c,r.rotation.x=-.65-.45*Math.max(0,c),i.rotation.set(-.35,-t*.1,0),t===1?(a.rotation.x=1.46,a.rotation.z=.14,o.rotation.x=.16,o.rotation.z=0):(a.rotation.x=.25+.35*Math.cos(e),a.rotation.z=-2.05-.42*Math.sin(e),o.rotation.x=.42,o.rotation.z=-.3*Math.sin(e)),s.rotation.z=0,s.scale.set(1.12,1.25,.85)}o.position.set(Math.sin(e*.5)*.04,.55+Math.abs(Math.sin(e))*.06,0),o.rotation.set(0,0,0),s.rotation.set(-.18,Math.sin(e*.5)*.15,0),c.rotation.set(.32,Math.sin(e*.5)*.18,Math.sin(e)*.09),l.rotation.set(-.18,Math.sin(e*.7)*.36,Math.sin(e*.7)*.12);for(let{s:t,node:n}of u)n.rotation.set(.45,0,t*(.35+.2*Math.sin(e)));d.position.y=.186+.02*Math.abs(Math.sin(e)),d.rotation.set(.24,0,0);return}if(x.ending===`scolded`){let e=Math.sin(t*16)*.022,n=Math.sin(t*2.4);for(let{s:t,thigh:r,shin:i,ankle:a,arm:o,elbow:s,hand:c}of p)r.rotation.x=.04,i.rotation.x=-.06,a.rotation.set(.02,-t*.06,0),o.rotation.x=.14,o.rotation.z=t*(2.78+.05*n+e),s.rotation.x=.08,s.rotation.z=t*.12,c.rotation.z=0,c.scale.set(1.16,1.4,.76);o.position.set(0,.573,0),o.rotation.set(0,0,0),s.rotation.set(0,0,0),c.rotation.set(-.06,e*1.4,e),l.rotation.set(-.36+.04*n,.08*Math.sin(t*1.7),.04*n);for(let{s:e,node:t}of u)t.rotation.set(-.1,0,e*.08);d.position.y=.186,d.rotation.set(.04,0,0);return}}if(x?.knockdown>0){let t=x.knockdownDuration??5,n=Om(t-x.knockdown,0,t),i=km(n,0,.48),a=Math.sin(km(n,.42,.78)*Math.PI)*.055,g=km(n,1.45,2.55),_=km(n,3.8,4.95),v=Math.sin(n*5.2);r||(m.visible=!1,h.visible=n>.2&&n<t-.55,h.visible&&(h.rotation.y=e*4.8,h.position.y=.27+Math.sin(e*9)*.025));let y=Y(Y(Y(.573,.2+a,i),.21,g),.573,_),b=Y(Y(Y(0,1.32,i),.06,g),0,_),S=Y(Y(Y(0,.05,i),.14,g),-.58*Math.sin(_*Math.PI),_),C=(1-_)*km(n,.5,1.1);for(let{s:e,thigh:t,shin:r,ankle:a,arm:o,elbow:s,hand:c}of p){let l=.22+(1-km(n,.35,.85))*i*.45*(e>0?1:.4);if(t.rotation.x=Y(Y(Y(.08,l,i),1.46,g),.08,_),r.rotation.x=Y(Y(Y(-.08,-.25,i),-.34,g),-.08-.9*Math.sin(_*Math.PI),_),a.rotation.set(Y(.28*i,0,_),-e*.18*(1-_),0),e===1){let e=2.15+.12*v;o.rotation.x=Y(Y(Y(-.1,.18,i),.55,g),-.55*Math.sin(_*Math.PI),_),o.rotation.z=Y(Y(Y(.22,1.55,i),e,g),.25,_),s.rotation.x=Y(Y(.3,.35,i),.95*(1-_)+.35*_,g),s.rotation.z=Y(Y(0,-1.18,g),0,_)}else o.rotation.x=Y(Y(Y(-.1,.15,i),-.62,g),-.55*Math.sin(_*Math.PI),_),o.rotation.z=Y(Y(Y(-.22,-1.55,i),-.55,g),-.25,_),s.rotation.x=Y(Y(.3,.15,i),.25,g),s.rotation.z=0;c.rotation.z=0,c.scale.set(1,1,1)}o.position.set(0,y,Y(0,.25,i*(1-_))),o.rotation.set(b,0,0),s.rotation.set(0,0,v*.08*C),c.rotation.set(S,v*.14*C,v*.12*C),l.rotation.set(Y(Y(0,-.2,i),-.14+Math.cos(n*4.2)*.14,g)*(1-_),v*.34*C,v*.24*C);for(let{s:e,node:t}of u)t.rotation.set(.18*(1-_),0,e*(.35*(1-_)+.12*v*C));d.position.y=.186,d.rotation.set(.06,0,0),f.rotation.set(-.15,0,.25*v*C);return}r||(h.visible=!1),o.rotation.set(0,0,0);let S=Om(e-_,0,.1);_=e;let C=km(t,.05,4.5),w=km(n,0,.56),T=+(x?.slide>0);v+=(T-v)*Math.min(1,S*18);let E=v*(1-w),D=x?.raisingHand&&!b&&E<.2?1:0;y+=(D-y)*Math.min(1,S*12);let O=C*(1-w)*(1-E*.85),k=Math.sin(e*3.5)*(1-C);g=(g+S*(1.05+.108*t)*C*(1-.8*w))%1;let A=Math.cos(Em*(g+.095))*O,j=-Math.cos(2*Em*(g-.082))*O,M=.573+C*(-.01+.036*j),N=b?.age??0,P=km(N,0,.115)*(1-km(N,.83,Dm)),ee=Math.sin(N*Em*3.25);for(let{s:e,thigh:t,shin:n,ankle:r,arm:a,elbow:o,hand:s}of p){let c=g+(e===1?0:.5),l=Y(Y(.08,jm(c,0),C),e>0?1.26:-.54,w),u=Y(Y(-.08,jm(c,1),C),e>0?-.52:-1.95,w),d=Y(jm(c,2)*C,e>0?-.14:-1.43,w);l=Y(l,e>0?1.38:-.82,E),u=Y(u,e>0?-1.15:-2.18,E),d=Y(d,e>0?-.35:-1.65,E),t.rotation.x=l,n.rotation.x=u-l,r.rotation.set(d-u,-e*.09,0);let f=.244*Math.cos(l)+.239*Math.cos(u),p=.096*Math.cos(d)+(d<0?-.15:.06)*Math.sin(d);M=Math.max(M,f+p);let m=-e*A;a.rotation.x=Y(-.12-.31*C+.94*m+e*.6*w+.055*k,-.78,E),a.rotation.z=Y(e*(.204+.24*C+.55*w+.92*i),e*.42,E),o.rotation.x=Y(.31+.87*C+.18*m-.62*w,.95,E);let h=b?.side===e?P:0,_=e===1?y:0;a.rotation.x=Y(a.rotation.x,.12,h),a.rotation.z=Y(a.rotation.z,e*(1.99+.12*ee),h),o.rotation.x=Y(o.rotation.x,.1,h),o.rotation.z=h*e*(.93+.43*ee),_>.01&&(a.rotation.x=Y(a.rotation.x,.16,_),a.rotation.z=Y(a.rotation.z,2.68,_),o.rotation.x=Y(o.rotation.x,.08,_),o.rotation.z=Y(o.rotation.z,.18,_));let v=Math.max(h,_);s.rotation.z=h*e*.33*Math.sin(N*Em*3.25-.5),s.scale.set(1+.22*v,1+.56*v,1-.36*v)}let F=Y(M,.27,E);o.position.set(.021*A,F,0),s.rotation.set(0,.18*A,0),c.rotation.set(Y(-.18*C-.014*k-.49*i+.12*w,-.92,E),-.21*A-.14*a,-.24*a+.041*A);let te=x?.lookingAround?Math.sin(e*5.2)*.68:(1-C)*Math.sin(1.9*e)*.13;if(l.rotation.set(Y(.146*C+.029*j-.011*k+.12*w,.58,E),.15*A-.11*a+te,.09*a-.051*A),P){let e=-b.side*P;c.rotation.y+=e*.32,l.rotation.y+=e*.53,l.rotation.z+=e*(.1+.05*ee)}for(let{s:e,node:t}of u)t.rotation.set(.18*C+.22*j+.28*w,-.14*A,e*(.14+.16*j)+.22*a);if(d.position.y=.186+.014*j+.004*k,d.rotation.set(.035+.045*j,.033*A,-.05*A),f.rotation.set(-.16-.25*j,.08*A,.47*A+.54*a+.16*k),!r){let e=!!x?.hasUmbrella;m.visible=e,e&&m.rotation.set(.18+E*.55,0,-.08*a)}}return b(0),{group:i,update:b}}var Zm=e=>Math.min(1,Math.max(0,e)),Qm=e=>{let t=Zm(e);return t*t*(3-2*t)},$m=(e,t,n)=>e+(t-e)*n,eh=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e));function th(e,t,n,r){if(e<t){let n=e/t;return{advance:e*(1-n/2),motion:1-n}}if(e<t+n)return{advance:t/2,motion:0};let i=e-t-n;return i<r?{advance:t/2+i*i/(2*r),motion:i/r}:{advance:t/2+i-r/2,motion:1}}function nh(e,t,n,r){let i={...tf(e,n,r),y:0,pitch:0,roll:0,braking:!1,startled:0,reacting:!1};if(!t||n<t.time)return i;let a=n-t.time,o=t.pose,s=t.side<0?-1:1;if(e.kind===`dog`){let e=Zm(a/.47),t=Qm(a/1.24),n=Qm(a/.25),r=Math.atan2(-s*3.1,.72);return{...i,s:o.s+.72*t,x:$m(o.x,s*3.16,t),y:1.24*e*(1-e),angle:o.angle+eh(o.angle,r)*n,pitch:-.21*Math.sin(e*Math.PI*2),roll:.12*s*Math.sin(e*Math.PI),active:a<1.24,reacting:a<2.4,startled:1-Qm(a/.9)}}let c=e.kind===`car`,l=e.kind===`smombie`,u=e.kind===`scooter`,{advance:d,motion:f}=c?th(a,.24,.85,.5):l?th(a,.14,.72,.36):th(a,.18,u?.55:.62,.44),p=tf(e,t.time+d,r);if(c){let e=Qm(a/.13)*(1-Qm((a-.13)/.44)),t=Math.sin(Math.PI*Zm((a-.34)/.63));return{...i,...p,y:.065*e,pitch:-.052*e+.012*t,active:p.active&&f>.03,drivingAway:!!p.drivingAway,reacting:a<1.65,braking:a<1.25,motion:f}}let m=Qm(a/.22)*(1-Qm((a-.28)/(u?.62:.75))),h=Math.sin(Math.PI*Zm((a-.32)/.68))*.18,g=Qm(a/.38)*(1-Qm((a-1.18)/1.2)),_=Qm(a/.22)*(1-Qm((a-.68)/.49)),v=!e.forward;return{...i,...p,s:p.s+(v?.92*g:0),x:v?p.x:$m(p.x,Math.min(2.43,Math.max(-2.43,p.x+s*1.18)),g),angle:p.angle+(v?Math.sign(e.toX-e.x):s)*(m*.47-h),pitch:-m*(u?.11:.057),roll:(v?-1:s)*(m*(u?.32:.27)-h),active:p.active&&f>.03,reacting:a<1.28,startled:1-Qm(a/1.13),motion:f,plant:_,footSide:v?1:-s}}pd.duration;var rh=2.2,ih=2.95,ah=1.88,oh=.72,sh=1.42,ch=.62,lh={C:.57,W:.06,B:.71,X:2,D:.68,P:.62,S:1.35,K:.68,L:.72,A:2,M:.64,T:.72,G:1.75,U:2.05,V:2.1},uh={G:.88,U:.9},dh={C:.43,K:.48,L:.62,S:.58,P:.72,D:.74,A:.78,M:.56,T:.66,G:1.38,U:1.52,V:1.04};function fh(e){return e>=15?{level:4,bonus:2.65,label:`바람의 등교`}:e>=10?{level:3,bonus:2.05,label:`질주 본능`}:e>=6?{level:2,bonus:1.35,label:`쾌속 등교`}:e>=3?{level:1,bonus:.65,label:`페이스 업`}:{level:0,bonus:0,label:``}}function ph(e,t=`normal`){return t===`hard`?Math.round(e.duration*.85):e.duration}function mh(e){let t=hd(e.routeId);return t.hallway&&e.s>=t.hallway.start-2?ih:e.branch?ah:rh}function hh(e,t=()=>{}){return e.knockdown>0||e.charge<5||e.boost>0?!1:(e.charge-=5,e.boost=2.6,e.boosts++,e.stumble=0,e.slip=0,t(`boost`),!0)}function gh(e,t=1,n=null){let r=e.charge;return e.charge=Math.min(10,e.charge+t),e.knockdown<=0&&e.boost<=0&&e.charge>=5&&hh(e,n??(()=>{})),e.charge-r}function _h(e,t=1){e.combo=(e.combo??0)+t,e.maxCombo=Math.max(e.maxCombo??0,e.combo)}function vh(e){e.slideQueue=.18}function yh(e){let t=Math.max(0,e.duration-e.time)/e.duration,n=e.difficulty===`hard`;return(e.unsafeCrossings??0)===0&&t>=(n?.15:.23)?{grade:`S`,title:`번개 안전 등교왕`,ratio:t}:t>=(n?.08:.14)?{grade:`A`,title:`여유 만만 등교`,ratio:t}:t>=(n?.03:.06)?{grade:`B`,title:`종치기 직전 세이프`,ratio:t}:{grade:`C`,title:`간신히 지각 면함!`,ratio:t}}function bh(e,t){if(t&&typeof t==`object`&&Array.isArray(t.rooms)){let n=np[t.targetSlot]??np[5];return{rooms:t.rooms,targetRoom:t.targetRoom??e.classroom?.room??`3학년 2반`,targetSlot:n.index,slot:n,targetSide:n.side}}let n=rp(e,null);if(typeof t==`number`){let n=t>=0&&t<=5&&Number.isInteger(t)&&t!==1?t:t<0?4:5,r=[...tp],i=e.classroom?.room??`3학년 2반`,a=r.indexOf(i);a>=0&&a!==n&&([r[a],r[n]]=[r[n],r[a]]);let o=np[n];return{rooms:r,targetRoom:i,targetSlot:n,slot:o,targetSide:o.side}}return n}function xh(e=pd,t=null,n=null,r={}){let i=typeof e==`string`?hd(e):e,a=t??i.encounters,o=r.difficulty===`hard`?`hard`:`normal`,s=r.courseMode??`random`,c=r.weather===`rain`?`rain`:`clear`,l=Math.max(0,Math.min(10,Number(r.startingCharge||0))),u=l>=5,d=bh(i,n);return{routeId:i.id,difficulty:o,courseMode:s,weather:c,hasUmbrella:!1,duration:ph(i,o),finish:i.finish,classroomPlan:d,classroomSlot:d.targetSlot,classroomSide:d.targetSide,classroomTargetS:(i.gate??i.finish-88)+d.slot.offsetS,doorCooldown:0,encounters:a,time:0,s:0,x:0,y:0,vy:0,speed:0,lean:0,stumble:0,knockdown:0,slip:0,boost:u?2.6:0,cheerBoost:0,slide:0,slideQueue:0,charge:u?l-5:l,combo:0,maxCombo:0,cleanTimer:0,nearMisses:0,nearMissed:new Set,stars:0,hits:0,boosts:+!!u,friendsGreeted:0,safetyChecks:0,unsafeCrossings:0,rightWalks:0,cornersChecked:0,blindSpotsCleared:0,jumpQueue:0,steering:0,braking:!1,branch:null,choice:null,routeHistory:[],distance:0,activation:Array(a.length).fill(null),avoided:new Set,drivewayWaited:new Set,drivewayYielded:new Set,cornersHandled:new Set,blindSpotCleared:new Set,crossWalkSamples:new Map,rightWalkDone:new Set,trafficStop:null,crosswalkStop:null,crosswalkImpacts:new Map,crosswalkWaited:new Set,crosswalkChecked:new Set,lookingAround:!1,raisingHand:!1,gatePassed:!1,gateTime:null,hallwayEntered:!1,hallwayTime:null,wrongDoorHits:0}}function Sh(e){return hd(e.routeId).branches.find(t=>e.s>=t.start-26&&e.s<t.start)}function Ch(e){return(hd(e.routeId).corners??[]).find(t=>!e.cornersHandled?.has(t.s)&&e.s>=t.s-18&&e.s<=t.s+1.5)}function wh(e,t){return Math.sign(t.offset)*e.x>1.68}function Th(e,t){let n=Sh(e);return n?(e.choice=t?n.id:`main`,!0):!1}function Eh(e,t,n){let r=hd(e.routeId),i=vd(r),a=ef(e.s,e.branch,r.signals),o=a?$d(e.time,a):null,s=!!(a&&e.s<=a.stop&&o.state!==`green`);if(e.lookingAround=!1,e.raisingHand=!1,a&&o){let t=a.id+`:`+o.cycle;if(e.s>=a.stop-4.5&&e.s<=a.curb+.35&&((o.state===`red`||o.state===`yellow`)&&e.s>=a.stop-1.6?(e.lookingAround=!0,e.crosswalkWaited.add(a.id)):o.caution&&(e.braking||e.speed<2.2)&&(e.lookingAround=!0,e.crosswalkWaited.add(t))),e.s>=a.curb+.25&&e.s<=a.clear&&o.state===`green`){e.raisingHand=!0,!o.caution&&!e.crosswalkChecked.has(t)&&e.crosswalkWaited.has(t)&&(e.crosswalkChecked.add(t),e.safetyChecks++,_h(e,2),gh(e,1,n),n(`safetyCheck`,{kind:`crosswalk`,signal:a}));let r=e.crossWalkSamples.get(a.id);r||(r={total:0,right:0},e.crossWalkSamples.set(a.id,r)),r.total++,e.x>=.05&&r.right++}if(e.s>=a.clear-.2&&!e.rightWalkDone.has(a.id)){let t=e.crossWalkSamples.get(a.id);t&&t.total>=12&&(e.rightWalkDone.add(a.id),t.right/t.total>=.62&&(e.rightWalks++,e.safetyChecks++,_h(e,2),gh(e,1,n),n(`safetyCheck`,{kind:`rightWalk`,signal:a})))}}for(let t of r.corners??[])e.cornersHandled.has(t.s)||(e.s>=t.s-3.8&&e.s<=t.s+1.6?(e.braking||e.speed<5.8)&&(e.cornersHandled.add(t.s),e.cornersChecked++,e.safetyChecks++,e.lookingAround=!0,e.cheerBoost=Math.max(e.cheerBoost,.9),_h(e,2),gh(e,2,n),n(`safetyCheck`,{kind:`corner`,corner:t})):e.s>t.s+1.8&&(e.cornersHandled.add(t.s),n(`cornerMiss`,{corner:t})));let c=10+fh(e.combo).bonus+(e.cheerBoost>0?1.65:0),l=e.slip>0&&e.stumble>0?5.6:3.1,u=e.knockdown>0||e.braking?0:e.stumble>0?l:e.boost>0?c+3.1:c;e.knockdown>0?e.speed=0:(e.speed+=(u-e.speed)*Math.min(1,t*(e.braking?16:9)),e.speed<.035&&(e.speed=0));let d=i.routePace(e.s,e.branch),f=e.s+e.speed*t/d;if(s&&f>=a.stop&&(f=a.stop,e.speed=0,e.lookingAround=!0),e.trafficStop){let{obstacle:t,index:n,stop:r}=e.trafficStop,i=nh(t,e.trafficStop,e.time,e.activation[n]);i.active||i.reacting?Math.abs(i.x-e.x)<=rf.car.width+.23&&f>=r&&(f=r,e.speed=0):e.trafficStop=null}if(e.crosswalkStop){let{spec:t,stop:n,signalId:r}=e.crosswalkStop,a=gf(i,t,e.time,e.crosswalkImpacts.get(r));a.visible&&(a.active||a.reacting)?f>=n&&(f=n,e.speed=0):e.crosswalkStop=null}let p=Sh(e);if(p&&f>=p.start){let t=e.choice===p.id||e.choice===null&&wh(e,p);e.branch=t?p.id:null,e.choice=null,e.routeHistory.push(t?p.name:p.main),n(`route`,{name:e.routeHistory.at(-1),shortcut:t})}let m=e.branch&&r.branches.find(t=>t.id===e.branch);m&&f>=m.end&&(e.branch=null),e.distance+=(f-e.s)*d,e.s=f}function Dh(e,t,n){if(n.kind===`car`||n.kind===`crosswalkCar`){if(e.knockdown>0)return;e.knockdown=5,e.stumble=5,e.speed=0,e.y=0,e.vy=0,e.combo=0,e.cleanTimer=0,e.slide=0,e.slideQueue=0,e.jumpQueue=0,e.boost=0,e.hits++,t(`hit`,n);return}if(e.stumble>0||e.knockdown>0)return;let r=Vf(n.kind),i=Rf.has(n.kind);r?(e.stumble=.58,e.slip=e.weather===`rain`&&e.hasUmbrella?.75:1.55,e.speed=Math.min(e.speed,5.2),e.combo=Math.floor(e.combo/2)):i?(e.stumble=1.05,e.speed=Math.min(e.speed,2.4),e.combo=e.difficulty===`hard`?0:Math.floor(e.combo/2)):(e.stumble=1.32,e.speed=Math.min(e.speed,1.5),e.combo=0),e.cleanTimer=0,e.slide=0,e.boost=0,e.hits++,t(`hit`,n)}function Oh(e,t,n,r=null,i=null){let a=(i?.x??n.x)-e.x,o=Math.abs(a)>.08?Math.sign(a):e.x>0?-1:1,s={obstacle:n,index:r,pose:i,time:e.time,side:o,boosted:!1};if(n.kind===`car`){let t=i.s-rf.car.length-.27;e.trafficStop={...s,stop:t},e.s=Math.min(e.s,t)}t(`impact`,s),Dh(e,t,n)}function kh(e,t){let n=vd(hd(e.routeId)),r=mf(n);for(let i of r){let r=i.signal;if(r.onlyMain&&e.branch||e.s<r.curb-.4||e.s>r.clear+1)continue;let a=$d(e.time,r),o=r.id+`:`+a.cycle;if(e.crosswalkChecked.has(o))continue;let s=gf(n,i,e.time,e.crosswalkImpacts.get(r.id));if(!s.visible||!s.active)continue;let c=n.point(e.s,e.x,0,e.branch),l=c.x-s.position.x,u=c.z-s.position.z,d=Math.sin(s.yaw),f=Math.cos(s.yaw),p=l*-d+u*-f,m=l*f-u*d;if(Math.abs(p)>2.55||Math.abs(m)>1.38||e.speed<=1.2)continue;e.crosswalkChecked.add(o);let h={time:e.time,cycle:a.cycle};e.crosswalkImpacts.set(r.id,h);let g=Math.max(r.curb-.15,Math.min(e.s,i.footS-2.25));e.crosswalkStop={spec:i,stop:g,signalId:r.id,time:e.time},e.s=Math.min(e.s,g),e.unsafeCrossings++,Dh(e,t,{kind:`crosswalkCar`,signal:r}),t(`unsafeCross`,{signal:r})}}function Ah(e,t){if(e.knockdown>0)return;let n=e.encounters??hd(e.routeId).encounters;for(let[r,i]of n.entries()){if(!nf(i,e.branch)||(e.activation[r]==null&&e.s>=i.s-i.range&&e.s<i.s+1&&(e.activation[r]=e.time),Math.abs(i.s-e.s)>28))continue;let n=tf(i,e.time,e.activation[r]);if(i.kind===`car`&&!e.avoided.has(r)&&!e.drivewayYielded.has(r)&&(n.active&&e.s>=i.s-5.2&&e.s<i.s-1&&e.speed<=1.3&&e.drivewayWaited.add(r),!n.active&&e.activation[r]!=null&&e.drivewayWaited.has(r)&&e.s>=i.s-1.2&&(e.drivewayYielded.add(r),e.safetyChecks++,_h(e,2),gh(e,1,t),t(`safetyCheck`,{kind:`driveway`,hazard:i}))),e.avoided.has(r))continue;let a=rf[i.kind];!n.active||Math.abs(n.s-e.s)>a.length||Math.abs(n.x-e.x)>a.width||(e.avoided.add(r),e.speed>1.2&&Oh(e,t,i,r,n))}}function jh(e,t,n,r){let i=hd(e.routeId),a=e.duration??i.duration,o=e.finish??i.finish,s=e.time;if(e.time+=n,e.boost=Math.max(0,e.boost-n),e.knockdown=Math.max(0,(e.knockdown??0)-n),e.doorCooldown=Math.max(0,(e.doorCooldown??0)-n),e.knockdown<=0&&e.boost===0&&e.charge>=5&&hh(e,r),e.cheerBoost=Math.max(0,e.cheerBoost-n),e.stumble=Math.max(0,e.stumble-n),e.slip=Math.max(0,e.slip-n),e.slide=Math.max(0,e.slide-n),e.knockdown>0)e.jumpQueue=0,e.slideQueue=0,e.slide=0,e.y=0,e.vy=0,e.lean*=Math.max(0,1-n*10),e.cleanTimer=0;else{e.slideQueue>0&&(e.y>.15?e.vy=Math.min(e.vy,-11.5):e.speed>2.2&&e.stumble<=0&&(e.slide=oh,e.slideQueue=0,r(`slide`))),e.slideQueue=Math.max(0,e.slideQueue-n),e.jumpQueue>0&&e.y<=0&&e.speed>.6&&(e.vy=7.48,e.jumpQueue=0,e.slide=0,r(`jump`)),e.jumpQueue-=n,e.y=Math.max(0,e.y+e.vy*n-9.8*n*n),e.vy=e.y>0?e.vy-19.6*n:0;let t=e.slip>0?4.1:6.8,i=e.slip>0?Math.sin(e.time*11)*.65:0,a=mh(e),o=e.x+(e.steering*t+i)*n;Math.abs(o)>a&&Math.abs(e.x)>a?e.x+=(Math.sign(e.x)*a-e.x)*Math.min(1,n*8):e.x=Math.max(-a,Math.min(a,o)),e.lean+=(e.steering-e.lean)*Math.min(1,n*(e.slip>0?7:14)),e.speed>6.5&&e.stumble<=0?(e.cleanTimer+=n,e.cleanTimer>=2.4&&(e.cleanTimer-=2.4,_h(e,1))):e.stumble>0&&(e.cleanTimer=0)}Eh(e,n,r),!e.gatePassed&&i.gate&&e.s>=i.gate&&(e.gatePassed=!0,e.gateTime=e.time,r(`gate`,{room:i.classroom?.room,time:e.time})),!e.hallwayEntered&&i.hallway&&e.s>=i.hallway.start&&(e.hallwayEntered=!0,e.hallwayTime=e.time,r(`hallway`,{room:i.classroom?.room,time:e.time})),kh(e,r),Ah(e,r);let c=e.y+(e.slide>0?ch:sh);for(let n of t){let t=e.s-n.s,i=Uf(n.kind)?t>=-1.25&&t<=1.15:t>=-.46&&t<=.51,a=n.kind===`sprinkler`&&Math.abs(t)<=1.34,o=!n.star&&!n.umbrella&&!n.done&&t>(Uf(n.kind)?1.18:.52)&&t<=2&&!e.nearMissed.has(n);if(n.done||!i&&!a&&!o||!nf(n,e.branch))continue;if(n.star){if(!i||Math.abs(e.x-n.x)>.68)continue;n.done=!0,e.stars++,_h(e,1),r(`pickup`,n),gh(e,1,r);continue}if(n.umbrella){if(!i||Math.abs(e.x-n.x)>.85)continue;n.done=!0,e.hasUmbrella=!0,e.safetyChecks++,_h(e,2),r(`umbrella`,n),gh(e,1,r);continue}if(e.speed<.65)continue;let s=Kf(n,e.time),l=e.x-(s?.x??n.x),u=s?.width??dh[n.kind]??.83;if(o){if(Uf(n.kind)){!e.blindSpotCleared.has(n)&&Math.abs(l)>=1.22&&(e.blindSpotCleared.add(n),e.nearMissed.add(n),e.blindSpotsCleared++,e.safetyChecks++,_h(e,2),gh(e,1,r),r(`safetyCheck`,{kind:`blindSpot`,obstacle:n}));continue}if(e.speed>5.5&&e.stumble<=0){let t=Math.abs(l);Hf(n.kind)&&t<=u+.15&&e.slide>0?(e.nearMissed.add(n),e.nearMisses++,_h(e,2),gh(e,1,r),r(`nearMiss`,{kind:`slide`,obstacle:n})):(!Hf(n.kind)&&t<=u+.1&&e.y>.25||t>u&&t<=u+.44)&&(e.nearMissed.add(n),e.nearMisses++,_h(e,1),e.nearMisses%2==0&&gh(e,1,r),r(`nearMiss`,{kind:`dodge`,obstacle:n}))}continue}let d=uh[n.kind]??0,f=s?.clearance??lh[n.kind]??.71,p=Hf(n.kind)?c>d&&e.y<=f:e.y<=f;(i&&Math.abs(l)<=u&&p||a&&qf(s,l,t,e.y))&&(n.done=!0,Oh(e,r,n,null,s))}if(i.classroom&&i.gate!=null){let t=e.classroomPlan??rp(i,null),n=e.classroomSlot??t.targetSlot,a=np[n]??np[5],s=t.targetRoom??i.classroom.room;if(e.doorCooldown<=0&&e.knockdown<=0&&e.s>=i.gate+52&&e.s<o)for(let o of np){if(o.kind!==`side`)continue;let c=i.gate+o.offsetS;if(Math.abs(e.s-c)<=1.85&&o.side*e.x>=2.02){if(o.index===n)return e.s=c,`win`;let l=t.rooms[o.index]??i.classroom.otherRoom;e.x=o.side*.65,e.speed=2,e.stumble=Math.max(e.stumble,.85),e.doorCooldown=.85,e.wrongDoorHits=(e.wrongDoorHits??0)+1,r(`wrongDoor`,{room:s,otherRoom:l,enteredRoom:l,slot:o.index,targetSlot:n,side:a.side,center:!1,missedPast:!1,passed:o.row>a.row});break}}if(e.s>=o){let c=Math.abs(e.x)<.28,l=c?-1:e.x<0?4:5;if(!c&&l===n)return e.s=o,`win`;if(a.row<2)e.s=i.gate+41,e.x=0,e.speed=2.2,e.stumble=Math.max(e.stumble,.9),e.doorCooldown=.85,e.wrongDoorHits=(e.wrongDoorHits??0)+1,r(`wrongDoor`,{room:s,otherRoom:c?null:t.rooms[l],enteredRoom:c?null:t.rooms[l],slot:l,targetSlot:n,side:a.side,center:c,missedPast:!0});else{let u=c?null:t.rooms[l]??i.classroom.otherRoom;e.s=o-5.2,e.speed=1.6,e.stumble=Math.max(e.stumble,.85),e.doorCooldown=.5,e.wrongDoorHits=(e.wrongDoorHits??0)+1,r(`wrongDoor`,{room:s,otherRoom:u??i.classroom.otherRoom,enteredRoom:u,slot:l,targetSlot:n,side:a.side,center:c,missedPast:!1})}}}else if(e.s>=o)return e.s=o,`win`;if(e.time>=a)return e.time=a,`lose`;e.time>=a-10&&Math.floor(s)!==Math.floor(e.time)&&r(`warning`)}var{smoothstep:Mh,lerp:Nh}=Ot,Ph=1.7,Fh={shinmiju:[[7.7,12,.42],[83,96,-1.86],[124,138,1.78],[271,284,-17.4],[376,388,1.72,`park`],[406,416,-1.8],[484,498,18.5],[638,649,-1.72]],thesharp:[[7.7,12,-.42],[94,108,-30.2],[118,128,1.8],[191,206,-17.8],[198,211,-1.7,`stream`],[218,224,1.82],[380,391,-1.7]],eileen:[[7.7,12,.42],[90,104,-1.8],[175,185,1.8,`garden`],[192,204,-1.84],[317,334,1.82],[520,538,18.8],[627,640,-1.75]]};function Ih(e){let t=e.gate;return[...Fh[e.id],[t+19,t+24,-1.92],[t+20,t+25,1.92]].map(([e,t,n,r=null])=>({start:e,end:t,s:e,x:n,branch:r,contact:null}))}function Lh(e,t,n=null){if(t.s<e.start-34||t.s>e.end+8||(e.started??=t.time,e.s=Math.min(e.end,e.start+Ph*(t.time-e.started)),e.contact||t.branch!==e.branch||t.y>1.3))return;let r=e.x-t.x;if(Math.abs(r)>.6||Math.abs(e.s-t.s)>.63)return;let i=Math.abs(r)>.08?Math.sign(r):e.x>0?-1:1,a=Ot.clamp(t.x+i*.92,-2.42,2.42),o=Math.abs(t.x)>.85?-Math.sign(t.x):i;return e.contact={time:t.time,side:i,stepAside:a,bubbleSide:o},t.friendsGreeted=(t.friendsGreeted??0)+1,t.cheerBoost=Math.max(t.cheerBoost??0,.75),_h(t,2),gh(t,2,n),n?.(`greet`,{mate:e,contact:e.contact}),e.contact}function Rh(){let e=document.createElement(`canvas`);e.width=300,e.height=150;let t=e.getContext(`2d`);t.fillStyle=`#fffdeb`,t.strokeStyle=`#163655`,t.lineWidth=8,t.lineJoin=`round`,t.beginPath(),t.moveTo(62,8),t.lineTo(238,8),t.arc(238,62,54,-Math.PI/2,Math.PI/2),t.lineTo(166,116),t.lineTo(141,142),t.lineTo(132,116),t.lineTo(62,116),t.arc(62,62,54,Math.PI/2,Math.PI*1.5),t.fill(),t.stroke(),t.fillStyle=`#163655`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`73px Title, UI, sans-serif`,t.fillText(`안녕!`,126,64,173),t.fillStyle=`#ff5269`,t.beginPath(),t.moveTo(239,85),t.bezierCurveTo(181,43,227,27,239,48),t.bezierCurveTo(251,27,297,43,239,85),t.fill();let n=new oa(e);n.colorSpace=Le;let r=new ni(new Hr({map:n,depthWrite:!1}));return r.position.y=1.73,r}function zh(e,t,n){let r=t.route,i=[`thesharp`,`eileen`,`shinmiju`].filter(e=>e!==r.id),a=Rh();n.group.add(a);let o=Ih(r),s=o.map((t,n)=>{let r=Xm(i[n%i.length]);return r.group.scale.setScalar(.92+n%3*.04),e.add(r.group),r}),c;function l(){o=Ih(r),c=null,a.visible=!1}function u(e,t=null){for(let n of o)c=Lh(n,e,t)??c}function d(e){for(let[n,i]of o.entries()){let a=s[n];if(a.group.visible=i.s>e.s-8&&i.s<e.s+49,!a.group.visible)continue;let{contact:o,branch:c,s:l}=i,u=o?e.time-o.time:1/0,d=u<1.08?{age:u,side:-o.side}:null,f=o?Nh(i.x,o.stepAside,Mh(u,0,.18)):i.x,p=Math.abs(f)>4&&r.id!==`thesharp`?-.03:.035;a.group.position.copy(t.point(l,f,p,c)),a.group.rotation.y=t.tangent(l,c);let m=i.started!=null&&l<i.end;a.update(e.time*.67+n,m?2.6:0,0,0,0,d)}let n=c?e.time-c.time:1/0;if(a.visible=n<Dm,!a.visible)return null;let i=Mh(n,0,.1)*(1-Mh(n,.9,Dm)),l=c.bubbleSide;return a.position.x=l*(.89-.44*Mh(e.x*l,.7,2.2)),a.scale.set(.99*i,.495*i,1),{age:n,side:c.side}}return{reset:l,step:u,draw:d}}var Bh=new Map,Vh=e=>(Bh.has(e)||Bh.set(e,new Yo({color:e,roughness:.8})),Bh.get(e)),Hh=new H(0,1,0),Uh=new H,Wh=new Yo({vertexColors:!0,roughness:.8});function Gh(e){for(let t of e.children)t.isGroup&&Gh(t);let t=e.children.filter(e=>e.isMesh&&!e.userData.animated);if(t.length<2)return;let n=t.map(e=>{e.updateMatrix();let t=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();t.applyMatrix4(e.matrix),t.deleteAttribute(`uv`);let n=t.attributes.position.count,r=new Float32Array(n*3);for(let t=0;t<n;t++)e.material.color.toArray(r,t*3);return t.setAttribute(`color`,new gr(r,3)),t}),r=new W(Dd(n),Wh);r.castShadow=r.receiveShadow=!0;for(let n of t)e.remove(n);e.add(r);for(let e of n)e.dispose()}var Kh=new Io(1,12,8),qh=new da(1,1,1,9),Jh=new Ed(1,1,1,2,.19),Yh=2437196,Xh=0xffe5b6,Zh=0xd78b45;function Qh(e,t,n,r,i,a,o=1,s=1,c=1){let l=new W(t,Vh(n));return l.position.set(r,i,a),l.scale.set(o,s,c),l.castShadow=!0,l.receiveShadow=!0,e.add(l),l}var $h=(e,t,n,r,i,a,o,s)=>Qh(e,Kh,t,n,r,i,a,o,s),eg=(e,t,n,r,i,a,o,s)=>Qh(e,Jh,t,n,r,i,a,o,s);function tg(e,t=0,n=0,r=0){let i=new On;return i.position.set(t,n,r),e.add(i),i}function ng(e,t,n,r){let[i,a,o]=t,[s,c,l]=n;Uh.set(s-i,c-a,l-o),e.position.set((i+s)/2,(a+c)/2,(o+l)/2),e.scale.set(r,Uh.length(),r),e.quaternion.setFromUnitVectors(Hh,Uh.normalize())}function rg(e,t,n,r,i){let a=Qh(e,qh,t,0,0,0);return ng(a,n,r,i),a}function ig(){let e=new On,t=tg(e);$h(t,Zh,0,.34,0,.172,.165,.31),$h(t,Xh,0,.328,-.208,.142,.142,.135),$h(t,0xb0673e,0,.405,.08,.177,.112,.235);let n=tg(t,0,.43,-.237);$h(n,4371112,0,0,0,.135,.062,.132),$h(n,0xffcc26,0,-.04,-.111,.035,.035,.032);let r=tg(n,0,.119,-.06);$h(r,Zh,0,0,0,.157,.147,.148),$h(r,Xh,0,-.048,-.099,.119,.086,.118),$h(r,3810864,0,-.029,-.202,.064,.044,.042);for(let e of[-1,1]){let t=$h(r,0xb76638,e*.126,.086,.039,.052,.113,.061);t.rotation.z=-e*.43,$h(r,0xe2a583,e*.152,.118,.003,.025,.064,.027).rotation.z=-e*.43,$h(r,3089446,e*.089,.025,-.111,.029,.043,.019),$h(r,0xfff2dc,e*.089-.005,.04,-.126,.01,.009,.008)}let i=tg(t,0,.426,.245);rg(i,Zh,[0,0,0],[0,.14,.12],.042),rg(i,Zh,[0,.14,.12],[0,.206,.085],.038),$h(i,Xh,0,.218,.071,.039,.048,.048);let a=[];for(let e of[-1,1])for(let n of[-1,1]){let r=tg(t,e*.116,.272,n*.194);$h(r,Zh,0,-.082,0,.053,.112,.063),$h(r,Xh,0,-.209,-.022,.045,.064,.069),a.push({pivot:r,phase:e*n})}return Gh(e),{group:e,update(e,n,o){let s=o?.startled??0,c=n?Math.sin(e*19):0;t.position.y=n?.048*Math.abs(c):Math.cos(e*4)*.006,r.rotation.x=Math.sin(e*8)*.095+s*.22,i.rotation.y=Math.sin(e*13)*(.49-s*.25);for(let{pivot:e,phase:t}of a)e.rotation.x=c*t*.58}}}var ag=new Io(1,14,10,0,Math.PI*2,0,1.61);function og(e,t,n){let r=tg(e,0,n,t),i=new Lo(n*.88,n*.12,8,18);Qh(r,i,Yh,0,0,0).rotation.y=Math.PI/2,Qh(r,new Lo(n*.77,n*.047,6,18),0xa3becb,0,0,0).rotation.y=Math.PI/2;for(let e=0;e<6;e++){let t=e*Math.PI/3;rg(r,9546171,[0,0,0],[0,n*.75*Math.cos(t),n*.75*Math.sin(t)],n*.027)}return r}function sg(e){let t=new On,n=e?1616271:0xfd7621,r=e?-.45:-.67,i=e?.4:.61,a=[og(t,r,e?.13:.29),og(t,i,e?.13:.29)],o=e?-.29:-.44,s=e?1.16:1.05,c=e?1.01:.99,l=e?.16:.2;rg(t,0xb9c5c8,[0,s,o],[0,e?.13:.29,r],.032),rg(t,Yh,[-.24,s,o],[.24,s,o],.025);for(let e of[-1,1])rg(t,3753802,[e*.15,s,o],[e*.255,s,o],.033);let u=[0,.38,.04];if(e)eg(t,n,0,.186,.018,.245,.1,.69),rg(t,n,[0,.19,-.28],[0,.13,r],.056),rg(t,n,[0,.19,.33],[0,.13,i],.052),eg(t,Yh,0,.239,.018,.21,.024,.52);else{for(let[e,r]of[[u,[0,.83,.23]],[u,[0,.79,-.49]],[[0,.83,.23],[0,.79,-.49]],[[0,.83,.23],[0,.29,i]],[u,[0,.29,i]]])rg(t,n,e,r,.035);rg(t,Yh,[0,.83,.23],[0,.96,.25],.024),eg(t,Yh,0,.956,.22,.19,.061,.24)}let d=tg(t,0,c,l),f=e?0xffcf59:5348310;eg(d,Yh,0,.034,0,.33,.143,.225),eg(d,f,0,.21,e?-.029:-.116,.358,.388,.24).rotation.x=e?.16:.55,eg(d,e?5991360:2506616,0,.245,e?.111:.032,.238,.302,.146).rotation.x=e?.16:.55;let p=tg(d,0,.49,e?-.099:-.24);$h(p,Xh,0,.011,0,.129,.141,.131),$h(p,4338491,0,.013,.072,.13,.136,.068),Qh(p,ag,e?7622349:0xe83853,0,.059,.009,.154,.123,.167),eg(p,Yh,0,.044,-.102,.221,.051,.04);for(let e of[-1,1]){$h(p,Xh,e*.122,.006,-.018,.027,.037,.024),rg(p,Yh,[e*.128,.06,.018],[e*.081,-.08,-.014],.012);let n=[e*.186,c+.322,l-.15],r=[e*.24,s+.047,o+.14],i=[e*.213,s,o];rg(t,f,n,r,.067),rg(t,Xh,r,i,.043),$h(t,Xh,...i,.049,.041,.048)}let m=[-1,1].map(e=>({side:e,thigh:Qh(t,qh,Yh,0,0,0),shin:Qh(t,qh,4280686,0,0,0),shoe:eg(t,0xf5edda,0,0,0,.134,.086,.217)}));for(let{thigh:e,shin:t,shoe:n}of m)for(let r of[e,t,n])r.userData.animated=!0;Gh(t);let h=0,g;return{group:t,update(t,n,r){g!=null&&t<g&&(h=0);let i=Math.min(.1,Math.max(0,t-(g??t)));g=t,n&&(h+=i*(e?6:9)*(r?.motion??1)),p.rotation.y=(r?.startled??0)*(r?.footSide??1)*.4;for(let t of a)t.rotation.x=-h*(e?3.4:1.15);for(let{side:t,thigh:n,shin:i,shoe:a}of m){let o=h+(t===1?0:Math.PI),s=e?t<0?.29:.095+Math.max(0,Math.sin(o))*.12:.4+Math.cos(o)*.133,u=e?t<0?-.05:.27+Math.sin(o)*.21:.055+Math.sin(o)*.151,d=t===r?.footSide?r.plant:0,f=[t*.1,c,l],p=.045+.3*Math.abs(Math.sin(r?.roll??0)),m=[t*(.106+.2*d),Ot.lerp(s,p,d),Ot.lerp(u,.13,d)],g=[t*(.111+.1*d),(c+m[1])*.5,m[2]-.182];ng(n,f,g,.072),ng(i,g,m,.062),a.position.set(m[0],m[1]-.019,m[2]-.044)}}}}var cg=new li({color:0xff4839}),lg=new ua(.315,.102,.016),ug=new ua(.02,.091,.115);function dg(){let e=Kd(0xc5503e),t=tg(e);for(let e of[-1,1]){let n=new W(lg,cg);n.position.set(e*.624,.699,2.266);let r=new W(ug,cg);r.position.set(e*.869,.705,2.133),t.add(n,r)}return t.visible=!1,{group:e,update(e,n,r){t.visible=!!r?.braking}}}function fg(){let e=new On,t=5661818,n=tg(e,0,.86,0);eg(n,t,0,.24,0,.36,.44,.24),eg(n,3885150,0,.39,.12,.26,.16,.12);let r=tg(n,0,.56,-.06);r.rotation.x=.58,$h(r,Xh,0,0,0,.135,.145,.135),$h(r,3089710,0,.04,.03,.142,.125,.138);for(let e of[-1,1])rg(n,t,[e*.2,.36,-.02],[e*.16,.2,-.22],.062),rg(n,Xh,[e*.16,.2,-.22],[e*.06,.24,-.34],.04);let i=new W(new ua(.11,.18,.02),new li({color:8319743}));i.position.set(0,.25,-.36),i.rotation.x=-.75,i.userData.animated=!0,n.add(i);let a=document.createElement(`canvas`);a.width=a.height=96;let o=a.getContext(`2d`);o.fillStyle=`#fff5cc`,o.strokeStyle=`#d93829`,o.lineWidth=7,o.beginPath(),o.arc(48,48,38,0,Math.PI*2),o.fill(),o.stroke(),o.fillStyle=`#1b2b44`,o.fillRect(34,24,28,48),o.fillStyle=`#5ee8ff`,o.fillRect(38,30,20,32);let s=new oa(a);s.colorSpace=Le;let c=new ni(new Hr({map:s,depthWrite:!1}));c.position.set(0,1.98,0),c.scale.setScalar(.54),e.add(c);let l=[-1,1].map(t=>{let n=tg(e,t*.1,.84,0),r=rg(n,2502983,[0,0,0],[0,-.74,0],.072),i=eg(n,0xf2e9d5,0,-.78,-.05,.13,.08,.22);return r.userData.animated=i.userData.animated=!0,{side:t,hip:n}});return Gh(e),{group:e,update(e,t,i){let a=t?Math.sin(e*7.2):0,o=i?.startled??0;for(let{side:e,hip:t}of l)t.rotation.x=a*e*.42;n.position.y=.86+Math.abs(a)*.025,r.rotation.x=.58-o*.65,c.position.y=1.98+Math.sin(e*5)*.05}}}function pg(e){return e===`car`?dg():e===`dog`?ig():e===`smombie`?fg():sg(e===`scooter`)}var mg=new Mo(1,0),hg=new Zo({color:0xffffff}),gg=new Fo(.84,1,28),_g=[6741247,0xa3efff,4699636,0xe4fbff].map(e=>new U(e)),vg=new WeakMap;function yg(e){if(vg.has(e))return vg.get(e);let t=e.getAttribute(`position`),n=new Map;for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=[r,i,a].map(e=>Math.round(e*1e4)).join(`,`);n.has(o)||n.set(o,[r,i,a])}let r=Array.from(n.values());return vg.set(e,r),r}function bg(e,t){let n=t.elements,r=1/0;for(let[t,i,a]of e)r=Math.min(r,n[1]*t+n[5]*i+n[9]*a);return r}function xg(e,t,n){let r=new On;r.position.copy(t),e.add(r);let i=n?24:16,a=new Mi(mg,hg,i);a.frustumCulled=!1,r.add(a);let o=Array.from({length:i},(e,t)=>{let r=t*2.39996%(2*Math.PI),i=(t*7+11)%23/23;return a.setColorAt(t,_g[t%_g.length]),{angle:r,speed:.8+i*(n?3.1:2.1),height:1.2+i*(n?2.4:1.9)}}),s=[0,.12].map(e=>{let t=new W(gg,new li({color:0xbcefff,transparent:!0,depthWrite:!1,opacity:0}));return t.position.y=.049+e*.01,t.rotation.x=-Math.PI/2,t.visible=!1,r.add(t),{ring:t,delay:e}}),c=new Dn;return{draw(e,t){if(r.visible=t&&e<.92,r.visible){for(let[t,{angle:n,speed:r,height:i}]of o.entries()){let o=e*i-5.8*e*e,s=o>=0?.052*Math.max(0,1-e*1.35):0;c.position.set(Math.cos(n)*e*r,.065+o,Math.sin(n)*e*r),c.rotation.set(e*6,n,Math.sin(n)*.75),c.scale.set(s,s*1.55,s),c.updateMatrix(),a.setMatrixAt(t,c.matrix)}a.instanceMatrix.needsUpdate=!0;for(let{ring:t,delay:r}of s){let i=(e-r)/.7;t.visible=i>=0&&i<1,t.visible&&(t.scale.setScalar(.13+Math.sqrt(i)*(n?.96:.74)),t.material.opacity=.85*(1-i))}}},remove(){e.remove(r),a.dispose();for(let{ring:e}of s)e.material.dispose()}}}function Sg(e){let t=new Map,n=new H(0,1,0),r=new H,i=new kt,a=new kt,o=new $t;function s(n,{time:r,side:i,boosted:a}){if(t.has(n))return;let s=n.obj.position.clone(),c=n.obj.quaternion.clone(),l={time:r,side:i,boosted:a,origin:s,rotation:c};Vf(n.kind)?(l.water=xg(e,s,a),n.kind===`sprinkler`&&(l.yaw=n.obj.rotation.y-Kf(n,r).yaw)):(l.shadePosition=n.shade.position.clone(),l.shadeScale=n.shade.scale.clone()),n.kind===`ball`?(l.yaw=n.obj.rotation.y,l.roll=n.obj.rotation.z):l.water||(l.points=yg(n.obj.geometry),l.axis=new H(-.9,0,-i*.8).normalize(),l.ground=s.y+bg(l.points,o.makeRotationFromQuaternion(c)),l.center=n.obj.geometry.boundingBox?.getCenter(new H),l.center||=(n.obj.geometry.computeBoundingBox(),n.obj.geometry.boundingBox.getCenter(new H))),t.set(n,l)}function c(e,s){for(let[c,l]of t){let t=Math.max(0,e-l.time),u=c.s+14>=s&&c.s<s+94;if(c.obj.visible=u,c.shade.visible=u&&c.kind!==`W`,Vf(c.kind)){c.kind===`sprinkler`&&(c.obj.rotation.y=l.yaw+Kf(c,e).yaw),t>.92&&l.water?(l.water.remove(),l.water=null):l.water?.draw(t,u);continue}if(!u)continue;if(c.kind===`V`){let e=Math.sin(t*28)*Math.max(0,1-t*2.2)*.045;c.obj.position.copy(l.origin),c.obj.quaternion.copy(l.rotation),c.obj.rotation.z+=e;continue}if(c.kind===`ball`){let e=Math.min(1,t/1.15),i=e*(2-e)*(l.boosted?5.2:3.8),a=l.side*i*.4;r.set(a,0,-i).applyAxisAngle(n,l.yaw),c.shade.position.copy(l.shadePosition).add(r),c.obj.position.copy(c.shade.position);let o=l.origin.y-l.shadePosition.y-zf,s=Gf(t,Math.max(0,o),l.boosted);c.obj.position.y+=zf+s,c.obj.rotation.set(-i/zf,l.yaw,l.roll-a/zf,`YXZ`),c.shade.scale.setScalar(.78-.3*(zf+s));continue}let d=c.kind===`C`||c.kind===`K`||c.kind===`P`||c.kind===`M`,f=l.boosted?1.15:d?.82:.68,p=Math.min(t/f,1),m=1-(1-p)**3,h=l.boosted&&d?Math.PI*2:0,g=Math.PI*.5+h,_=Math.sin(p*Math.PI*5)*p*(1-p)**2*.7,v=g*m+_,y=l.side*m*(l.boosted?1.3:d?.82:.4);a.setFromAxisAngle(n,y),i.setFromAxisAngle(l.axis,v),c.obj.quaternion.copy(l.rotation).multiply(a).multiply(i);let b=l.boosted?1.52:1;r.set(l.side*m*(d?1.25:.82)*b,0,-m*(d?1.65:.74)*b),c.obj.position.copy(l.origin).add(r.applyQuaternion(l.rotation));let x=Math.abs(Math.sin(p*Math.PI*(d?2:1)))*(1-p)**2*(l.boosted?.82:d?.37:.18);c.obj.position.y=l.ground-bg(l.points,o.makeRotationFromQuaternion(c.obj.quaternion))+x,r.copy(l.center).applyQuaternion(c.obj.quaternion),c.shade.position.set(c.obj.position.x+r.x,l.shadePosition.y,c.obj.position.z+r.z),c.shade.scale.copy(l.shadeScale).multiplyScalar(1+(d?.1:.33)*m+x*.5)}}function l(){for(let[e,n]of t)e.obj.position.copy(n.origin),e.obj.quaternion.copy(n.rotation),Vf(e.kind)?n.water?.remove():(e.shade.position.copy(n.shadePosition),e.shade.scale.copy(n.shadeScale));t.clear()}return{has:e=>t.has(e),start:s,draw:c,reset:l}}var Cg=new li({color:0xffe533}),wg=new Zo({color:0xff9106,emissive:0xe66b01,emissiveIntensity:.5}),Tg=new Zo({vertexColors:!0});function Eg(e){let t=[];function n(e,n,r,i,a,o=0,s=0,c=0){e.index&&(e=e.toNonIndexed());let l=new Float32Array(e.attributes.position.count*3),u=new U(n);for(let e=0;e<l.length;e+=3)u.toArray(l,e);e.setAttribute(`color`,new gr(l,3)),s&&e.rotateX(s),c&&e.rotateY(c),o&&e.rotateZ(o),t.push(e.translate(r,i,a))}let r=(e,t,r,i,a,o,s,c=0,l=0,u=0)=>n(new ua(i,a,o),s,e,t,r,c,l,u),i=0xf8480a,a=0xfffcea,o=2306121,s=0xffcb24;if(e===`robot`){for(let e of[-.34,.34])for(let t of[-.26,0,.26])n(new da(.13,.13,.105,14),o,e,.13,t,Math.PI/2),n(new da(.068,.068,.115,12),2612430,e,.13,t,Math.PI/2);r(0,.24,0,.72,.11,.8,632477),r(0,.42,0,.78,.31,.79,a),r(0,.425,.4,.66,.255,.04,598859);for(let e of[-1,1])n(new Io(.05,10,8).scale(.7,1.32,.45),6881278,e*.16,.45,.42),r(e*.245,.39,.423,.068,.028,.012,0xff8778),r(e*.038,.395,.425,.09,.019,.015,6881278,e*.45);r(0,.57,0,.8,.07,.82,1229499),r(0,.75,-.05,.56,.29,.54,0xe7a157),r(0,.75,-.05,.13,.295,.55,0xffdb83),r(.17,.75,.224,.15,.09,.015,a),r(-.34,.81,-.32,.028,.44,.028,o),n(new Io(.075,10,8),i,-.34,1.04,-.32)}else if(e===`sprinkler`){n(new da(.23,.31,.11,16),1481573,0,.055,0),n(new da(.13,.17,.22,12),s,0,.22,0),r(0,.325,0,.43,.11,.14,1084260),n(new da(.09,.09,.095,10),i,0,.4,0);for(let e of[-1,1]){let t=t=>new H(e*Bf*t,Wf(t),0);n(new Ro(new Ca(Array.from({length:10},(e,n)=>t(n/10))),16,.029,6),2540799,0,0,0)}}else if(e===`ball`){n(new Io(zf,24,16),0xff6014,0,0,0);for(let e of[0,-.16,.16])n(new Lo(Math.sqrt(zf**2-e**2),.011,5,32),o,e,0,0,0,0,Math.PI/2);n(new Lo(zf,.011,5,32),o,0,0,0,0,Math.PI/2)}else if(e===`C`){r(0,.048,0,.58,.093,.58,o),r(0,.101,0,.53,.054,.53,i);let e=e=>.241-.038*e;for(let t=0;t<5;t++)n(new da(e(t+1),e(t),.125,14),t%2?a:i,0,.189+t*.125,0)}else if(e===`W`){for(let[e,t,r,i,a]of[[0,.02,0,.71,.91],[.28,.022,.18,.43,.64],[-.41,.023,-.27,.34,.5]])n(new da(1,1,.013,17).scale(i,1,a),3643337,e,t,r);for(let e=0;e<3;e++)r(e*.14-.3,.035,e*.28-.24,.37,.005,.043,0xb9faff)}else if(e===`D`){r(0,.055,0,1.05,.09,.68,o);for(let e of[-.42,.42])n(new da(.065,.065,.08,10).rotateZ(Math.PI/2),1778736,e,.065,.24);r(-.18,.29,.02,.58,.38,.54,0xd49b63),r(-.18,.485,.02,.59,.025,.11,0xf2e4c4),r(-.18,.31,.295,.22,.14,.014,a),r(-.18,.31,.302,.14,.045,.012,0xe84a33),r(.32,.25,-.02,.42,.3,.48,0xc38953),r(.32,.405,-.02,.43,.022,.09,0xf2e4c4),r(.05,.63,-.03,.48,.32,.42,0xdfb17d,0,0,.14),r(.05,.795,-.03,.49,.024,.08,0xf2e4c4,0,0,.14)}else if(e===`P`){r(0,.22,0,1.06,.44,.58,0xb86646),r(0,.45,0,1.16,.075,.66,0xdad3c4),r(0,.47,0,.98,.04,.5,6046771);for(let[e,t,r,i,a]of[[-.28,.63,.02,.21,4558404],[.02,.68,-.03,.24,6202951],[.3,.62,.04,.2,3898693],[-.14,.74,.12,.14,7912783],[.18,.73,-.1,.14,7517771]])n(new pa(i,0),a,e,t,r);for(let[e,t,r,i]of[[-.26,.81,.09,0xff829c],[-.04,.88,.05,0xffdc3d],[.16,.83,.11,0xff829c],[.31,.79,-.03,0xfff5d1],[-.12,.84,-.1,0xffdc3d]])n(new Mo(.072,0),i,e,t,r)}else if(e===`S`){for(let e of[-1,1])r(0,.62,e*.22,.76,1.24,.055,o,0,e*.18),r(0,.65,e*.242,.66,1,.03,0xfcf7e8,0,e*.18),r(0,.96,e*.258,.62,.22,.02,2668712,0,e*.18),r(0,.63,e*.258,.44,.12,.02,0xff6e52,0,e*.18),r(0,.44,e*.258,.5,.07,.02,4544621,0,e*.18);r(0,1.24,0,.78,.07,.12,3491421)}else if(e===`K`){r(0,.18,0,.24,.085,.82,s,0,0,.28),r(0,.22999999999999998,0,.19,.02,.64,o,0,0,.28);for(let e of[-.39,.39])n(new da(.115,.115,.085,14).rotateZ(Math.PI/2),2041907,Math.sin(.28)*e,.12,Math.cos(.28)*e,0,0,.28);r(-.11,.56,-.35,.07,.82,.07,s,-.08,-.14,.28),r(-.12,.95,-.41,.54,.055,.055,2009235,0,0,.28),r(-.12,.91,-.44,.11,.09,.08,a,0,0,.28)}else if(e===`L`)for(let e of[-.34,.34])n(new da(.135,.15,.07,14),8095118,e,.035,0),n(new da(.1,.108,.72,14),4148830,e,.42,0),n(new da(.105,.105,.11,14),s,e,.64,0),n(new da(.105,.105,.07,14),s,e,.48,0),n(new Io(.1,12,8),4148830,e,.78,0);else if(e===`A`){for(let e of[-1,1])r(e*.46,.06,0,.2,.11,.62,o),r(e*.46,.96,0,.085,1.82,.085,1855889),n(new da(.075,.09,.14,8),0xff4622,e*.46,1.93,0);r(0,1.24,0,1.18,1.18,.12,1855889),r(0,1.24,.068,1.06,1.04,.035,s),r(0,1.56,.09,.88,.22,.025,1855889),r(0,1.16,.09,.16,.34,.03,o),r(0,.89,.09,.16,.14,.03,o),r(0,.32,0,1.12,.2,.09,1855889)}else if(e===`V`){r(0,.62,0,1.56,.66,2.55,4938866),r(0,1.18,-.08,1.42,.56,1.65,3820126),r(0,1.18,.76,1.24,.4,.04,0x99d0eb),r(0,1.18,-.92,1.24,.4,.04,0x99d0eb);for(let e of[-.74,.74]){r(e,1.18,-.08,.04,.36,1.38,9225955);for(let t of[-.78,.78])n(new da(.28,.28,.16,14).rotateZ(Math.PI/2),1975598,e,.28,t),n(new da(.14,.14,.18,10).rotateZ(Math.PI/2),0xc7d2dc,e,.28,t);r(e*.72,.72,1.29,.28,.16,.04,0xff3b2f),r(e*.72,.55,1.29,.22,.12,.04,s)}r(0,.38,1.29,1.52,.18,.08,o),r(0,.025,1.52,1.85,.02,.85,0xff5a3c),r(0,.035,1.52,1.55,.015,.58,s),r(0,.042,1.52,1.25,.015,.3,0xff5a3c)}else if(e===`G`){r(-1.42,.08,0,.42,.16,.48,o),r(-1.42,.68,0,.34,1.12,.36,s),r(-1.42,.68,.185,.24,.96,.02,o),r(-1.42,1.02,.195,.18,.18,.02,i),n(new da(.08,.1,.16,10),i,-1.42,1.32,0),r(1.48,.56,0,.12,1.12,.12,o),r(1.48,1.12,0,.18,.12,.18,s),r(.04,1.14,0,2.74,.19,.13,s);for(let e=-4;e<=4;e++)r(.04+e*.29,1.14,.068,.13,.196,.015,o,-.45),r(.04+e*.29,1.14,-.068,.13,.196,.015,o,.45);for(let e=-3;e<=3;e++)r(.04+e*.36,.99,0,.16,.13,.04,e%2?a:i)}else if(e===`U`){for(let e of[-1,1])r(e*1.56,.06,0,.24,.12,.46,o),r(e*1.56,.98,0,.1,1.88,.1,3886433),r(e*1.56,1.94,0,.14,.08,.14,s);r(0,1.84,0,3.22,.11,.56,o);for(let e=-5;e<=5;e++){let t=e%2==0?2536098:a;r(e*.275,1.46,.02,.27,.72,.34,t,0,.18)}r(0,1.04,.14,3.04,.16,.08,0xff5a36),r(0,1.04,.185,2.76,.075,.02,s),r(-.14,1.42,.24,.34,.09,.04,s,-.55),r(.14,1.42,.24,.34,.09,.04,s,.55)}else if(e===`M`){n(new da(.27,.21,.44,14),2524617,-.18,.22,0),n(new da(.285,.275,.05,14),1729433,-.18,.43,0),n(new da(.24,.24,.02,14),0x9ae4ff,-.18,.39,0),n(new da(.026,.026,1.02,8),0xc79255,-.05,.62,-.02,-.28),n(new pa(.14,0),0xf6f4ea,-.19,.46,.02);for(let e of[-1,1])r(.32,.31,e*.11,.36,.62,.03,s,0,e*.2),r(.32,.38,e*.128,.22,.18,.015,0xe8482c,0,e*.2);r(.32,.62,0,.37,.045,.07,0xe5a409)}else if(e===`T`){for(let e of[-.4,.4])for(let t of[-.24,.24])n(new da(.055,.055,.045,10).rotateZ(Math.PI/2),2239544,e,.055,t),r(e,.42,t,.045,.68,.045,9347250);r(0,.16,0,.92,.06,.56,0xb8c5d1),r(0,.56,0,.92,.06,.56,0xb8c5d1),r(-.44,.78,0,.05,.05,.54,3097432),r(-.18,.67,.04,.36,.14,.32,3902420),r(-.16,.78,.02,.34,.09,.29,0xf2644b,0,0,.12),r(-.17,.86,.03,.3,.07,.26,5551466,0,0,-.08),r(.24,.31,0,.32,.22,.34,0xfff8e4),n(new Io(.14,12,10),s,.24,.72,-.02)}else{for(let t of[-1,1])r(t*.49,.07,0,.23,.12,.68,o),r(t*.49,.42,0,.103,.77,.13,i),e===`X`&&r(t*.49,1.06,0,.08,1.23,.12,o);for(let e of[.33,.69]){r(0,e,0,1.38,.23,.15,i);for(let t=-2;t<=2;t++)r(t*.27,e,.078,.115,.234,.013,a,-.46)}if(e===`X`){r(0,1.36,0,1.31,.97,.155,o),r(0,1.36,.084,1.21,.88,.044,0xffbc14);for(let e of[-1,1])r(0,1.36,.129,.79,.165,.06,o,e*Math.PI/4);for(let e of[-1,1])r(e*.48,1.89,0,.17,.13,.21,o),n(new da(.082,.103,.17,8),0xff4019,e*.48,2,0)}}let c=new W(Dd(t),Tg);return c.castShadow=e!==`W`,c.receiveShadow=!0,c}function Dg(){let e=new Wa;e.moveTo(-.01,.39);for(let[t,n]of[[-.01,.39],[-.25,-.044],[.004,-.044],[-.075,-.375],[.26,.11],[.034,.11],[.163,.39]])e.lineTo(t,n);let t=new ko(e,{depth:.104,bevelSize:.026,bevelThickness:.03,bevelSegments:2});return t.translate(0,0,-.052),new W(t,[Cg,wg])}function Og(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`#ffffff`),n.addColorStop(.5,`#ffffffa0`),n.addColorStop(1,`#ffffff00`),t.fillStyle=n,t.fillRect(0,0,64,64),new oa(e)}var kg=Og(),Ag=new li({map:kg,color:1841453,transparent:!0,opacity:.45,depthWrite:!1}),jg=new Hr({map:kg,color:0xffbe15,transparent:!0,depthWrite:!1,opacity:.4,blending:2});function Mg(e,t){let n=new W(new Po(e,t),Ag);return n.rotation.x=-Math.PI/2,n}function Ng(){let e=new gr(new Float32Array(156),3),t=new ra(new jr().setAttribute(`position`,e),new Qi({map:kg,color:9629695,size:.14,transparent:!0,depthWrite:!1}));t.frustumCulled=!1;function n(n){if(t.parent?.visible){for(let t=0;t<e.count;t++){let r=(n*1.8+t*.618)%1,i=t%2?-1:1,a=.14*r,o=i*(Bf+Math.sin(t)*.09)*r;e.setXYZ(t,o,Wf(r)*(1+.17*Math.cos(t)),a*Math.sin(t*3))}e.needsUpdate=!0}}return{drops:t,draw:n}}function Pg(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);t.translate(64,64),t.rotate(-.17),t.lineJoin=`round`,t.fillStyle=`#ffe66a`,t.strokeStyle=`#232e43`,t.lineWidth=8,t.beginPath(),t.moveTo(-12,-44),t.lineTo(12,-44),t.lineTo(7,11),t.lineTo(-7,11),t.closePath(),t.stroke(),t.fill(),t.beginPath(),t.arc(0,32,10,0,2*Math.PI),t.stroke(),t.fill();let n=new oa(e);return n.colorSpace=Le,n}function Fg(){let e=new On,t=new W(new Io(.56,18,12,0,Math.PI*2,0,Math.PI*.52),new Xo({color:0xdff6ff,emissive:4770303,emissiveIntensity:.35,transparent:!0,opacity:.55,side:2,shininess:90}));t.position.y=.24;let n=new W(new Lo(.555,.032,8,24),new li({color:0xffdd33}));n.rotation.x=Math.PI/2,n.position.y=.24;let r=new W(new da(.026,.026,.96,8),new Zo({color:0xffe033}));r.position.y=.32;let i=new W(new Lo(.075,.026,6,12,Math.PI),new Zo({color:0xff6b35}));return i.position.set(.075,-.15,0),i.rotation.z=Math.PI,e.add(t,n,r,i),e}var Ig=null,Lg=null;function Rg(){return Ig||={C:Eg(`C`),B:Eg(`B`),X:Eg(`X`),W:Eg(`W`),D:Eg(`D`),P:Eg(`P`),S:Eg(`S`),K:Eg(`K`),L:Eg(`L`),A:Eg(`A`),M:Eg(`M`),T:Eg(`T`),G:Eg(`G`),U:Eg(`U`),V:Eg(`V`),ball:Eg(`ball`),robot:Eg(`robot`),sprinkler:Eg(`sprinkler`),star:Dg(),umbrella:Fg()}}function zg(e,t=pd){let n=typeof t==`string`?hd(t):t,r=vd(n),{point:i,tangent:a}=r,o=Rg();Lg??=Pg();let s=new On,c=new On,l=new On;e.add(s,c,l);let u=Sg(s),d=Ng(),f=mf(r).map(e=>{let t=pg(`car`);return t.group.visible=!1,l.add(t.group),{spec:e,model:t}}),p=[],m=[],h=[];function g(e=null,t=`normal`,r=`clear`){u.reset(),s.clear(),p.length=0;let l=op(n,e,t,r);for(let e of l){let{kind:t,s:n,x:r,star:c,umbrella:l}=e,u=o[t].clone();t===`sprinkler`&&u.add(d.drops),u.position.copy(i(n,r,.036,e.branch)),u.rotation.y=a(n,e.branch);let f=Mg(c||l?.76:t===`G`||t===`U`?2.9:t===`V`?1.8:t===`C`||t===`K`?.95:1.42,c||l?.56:t===`G`||t===`U`?.65:t===`V`?2.75:t===`C`||t===`K`?.72:.86);if(f.position.copy(i(n,r,.038,e.branch)),c||l){let e=new ni(jg);e.scale.setScalar(l?1.55:1.25),u.add(e)}s.add(u,f),e.obj=u,e.shade=f,p.push(e)}let f=Yd(n,e,t),g=h.length!==f.length||f.some((e,t)=>m[t]?.kind!==e.kind);if(m=f,g)c.clear(),h=m.map(e=>{let t=pg(e.kind),n=new ni(new Hr({map:Lg,transparent:!0,depthWrite:!1}));return n.visible=!1,c.add(t.group,n),{...t,surprise:n,impact:null}});else for(let e of h)e.impact=null,e.surprise.visible=!1;return m}g(null);function _(e=null,t=`normal`,n=`clear`){if(e===void 0){for(let e of p)e.done=!1;u.reset();for(let e of h)e.impact=null,e.surprise.visible=!1;return m}return g(e,t,n)}function v(e,t){e.obj.position.copy(i(e.s,t.x,.036+(t.y??0),e.branch)),e.obj.rotation.set(0,a(e.s,e.branch)+(t.yaw??0),t.roll??0,`YXZ`),e.shade.position.copy(e.obj.position),e.shade.position.y=.038,e.kind===`ball`&&e.shade.scale.setScalar(.78-.3*t.y)}function y(e){e.index===null&&e.pose&&v(e.obstacle,e.pose),e.index===null?u.start(e.obstacle,e):h[e.index].impact=e}function b(e,t){let n=e.s;for(let r of p){if(u.has(r))continue;let i=r.s>n-4&&r.s<n+94&&!r.done;if(r.obj.visible=i,r.shade.visible=i&&r.kind!==`W`,i){if(r.star||r.umbrella)r.obj.position.y=(r.umbrella?.96:.87)+.095*Math.sin(t*3+r.s*.7),r.obj.rotation.y=a(r.s,r.branch)+(r.umbrella?t*1.4:.49*Math.sin(t*3+r.s)),r.obj.rotation.z=.09*Math.sin(t*4+r.s*.53);else{let t=Kf(r,e.time);t&&v(r,t)}}}u.draw(e.time,n),d.draw(e.time);let o=e.encounters??m;for(let[t,s]of h.entries()){let c=o[t];if(!c){s.group.visible=!1,s.surprise.visible=!1;continue}let l=nh(c,s.impact,e.time,e.activation[t]),u=e.activation[t]!=null,d=c.kind===`car`?u&&(l.active||l.reacting||l.drivingAway)&&l.s>=n-16&&l.s<=n+96:l.s>=n-14&&l.s<=n+56&&(l.active||l.reacting||l.settled||e.time<(e.activation[t]??e.time)+1.1);if(s.group.visible=d,s.surprise.visible=!1,!s.group.visible)continue;let f=c.kind===`car`&&sf(r,c,l);s.group.position.copy(f?f.position:i(l.s,l.x,.036+(l.y??0),c.branch));let p=f?f.yaw:a(l.s,c.branch)+l.angle;s.group.rotation.set(l.pitch??0,p,l.roll??0,`YXZ`),s.update(e.time,l.active||!!l.drivingAway,l);let m=s.impact?e.time-s.impact.time:1/0;if(m<.8&&c.kind!==`car`){let e=.59*Ot.smoothstep(m+.07,0,.2);s.surprise.visible=!0,s.surprise.position.copy(s.group.position),s.surprise.position.y+=(c.kind===`dog`?.86:1.83)+m*.28,s.surprise.scale.setScalar(e),s.surprise.material.opacity=1-Ot.smoothstep(m,.5,.8)}}for(let{spec:t,model:i}of f){if(!(t.footS>=n-22&&t.footS<=n+92&&!(t.signal.onlyMain&&e.branch))){i.group.visible=!1;continue}let a=e.crosswalkImpacts?.get(t.signal.id)??null,o=gf(r,t,e.time,a);i.group.visible=o.visible,o.visible&&(i.group.position.copy(o.position),i.group.rotation.set(o.pitch??0,o.yaw,0,`YXZ`),i.update(e.time,!o.braking,o))}}return{objects:p,reset:_,draw:b,impact:y,getEncounters:()=>m}}var Bg=[[`C`,76,0,79,81,0,79,76,72],[`G`,74,0,0,71,74,0,79,0],[`Am`,76,0,81,84,0,81,79,76],[`Em`,74,0,71,0,0,67,71,74],[`F`,77,0,76,77,81,0,79,77],[`C`,76,0,0,72,67,0,0,72],[`Dm`,74,0,77,0,81,77,0,74],[`G`,79,0,0,0,0,74,76,77],[`C`,76,0,79,81,0,79,76,72],[`G`,74,0,0,71,74,0,79,0],[`Am`,81,0,84,0,0,83,81,79],[`Em`,76,0,0,79,71,0,0,0],[`F`,0,72,77,0,0,76,77,81],[`G`,79,0,74,0,71,0,0,74],[`C`,72,0,0,0,76,79,0,0],[`C7`,82,0,0,79,0,0,76,0],[`F`,69,72,76,77,0,0,72,0],[`G`,71,74,77,79,0,0,74,0],[`Em`,71,0,74,0,76,79,0,76],[`Am`,81,0,0,0,0,79,76,72],[`F`,69,72,76,77,0,0,72,0],[`G`,71,74,77,79,0,0,74,0],[`C`,76,0,0,72,0,0,67,0],[`C7`,70,0,0,0,0,72,0,76],[`F`,77,0,0,72,0,69,72,77],[`E7`,76,0,0,71,0,68,71,76],[`Am`,81,0,79,76,0,72,0,0],[`D`,74,0,78,0,81,0,0,78],[`Dm`,77,0,81,0,84,0,0,81],[`G`,83,0,79,0,74,0,0,71],[`C`,72,0,0,0,79,76,72,0],[`G`,0,0,67,71,74,0,0,0]],Vg={C:[48,60,64,67],C7:[48,64,67,70],G:[43,59,62,67],Am:[45,60,64,69],Em:[40,59,64,67],E7:[40,59,62,68],F:[41,60,65,69],Dm:[38,57,62,65],D:[38,57,62,66]},Hg=e=>440*2**((e-69)/12),Ug=30/146,Wg=[[`C`,76,79,84,0,81,79,76,79],[`G`,74,79,83,0,79,76,74,0],[`Am`,76,81,84,0,81,79,76,72],[`F`,77,81,84,86,84,81,79,0],[`C`,84,0,79,76,79,81,84,0],[`G`,83,0,79,74,79,83,86,0],[`F`,84,81,77,81,79,76,72,76],[`G`,79,0,79,81,83,0,84,0]],Gg=[[`Am`,69,0,64,0,67,68,69,0],[`E7`,68,0,64,0,62,64,68,0],[`Dm`,65,0,62,0,64,65,69,0],[`E7`,68,0,64,0,62,0,59,0]],Kg,qg,Jg,Yg,Xg,Zg,Qg,$g,e_,t_=!1,n_=!1,r_=null;function i_(){if(!Kg){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;Kg=new e,qg=Kg.createGain(),qg.gain.value=t_?0:.84,qg.connect(Kg.destination);let t=e=>Kg.createPeriodicWave(new Float32Array(e.length),new Float32Array(e));Yg=t([0,1,.18,.26,0,.09,.05]),Xg=t([0,1,.42,.19,.08]),Jg=Kg.createBuffer(1,Math.ceil(Kg.sampleRate*.5),Kg.sampleRate);let n=Jg.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;d_()}Kg.state!==`running`&&Kg.resume().catch(()=>{})}function a_(e,t,n,r){let i=Kg.createGain();return i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(r,t+.006),i.gain.exponentialRampToValueAtTime(r*.42,t+n*.54),i.gain.exponentialRampToValueAtTime(1e-4,t+n),i.connect(e),i}function o_(e,t,n,r,i,a,o){let s=Kg.createOscillator();typeof n==`string`?s.type=n:s.setPeriodicWave(n),s.frequency.setValueAtTime(r,t),o&&s.frequency.exponentialRampToValueAtTime(o,t+i*.68),s.connect(a_(e,t,i,a)),s.start(t),s.stop(t+i)}function s_(e,t,n,r,i,a=1){let o=Kg.createBufferSource();o.buffer=Jg;let s=Kg.createBiquadFilter();s.type=`bandpass`,s.frequency.value=n,s.Q.value=a,o.connect(s).connect(a_(e,t,r,i)),o.start(t),o.stop(t+r)}function c_(e,t){let n=Math.floor(e/8)%Bg.length,r=e%8,i=Bg[n],a=Vg[i[0]],o=i[r+1];if(o){let e=i[r+2]?.186:.36;o_(Zg,t,Yg,Hg(o),e,.11),o_(Zg,t+Ug*1.5,`sine`,Hg(o),.19,.021)}if(r%2)for(let e of a.slice(1))o_(Zg,t,`triangle`,Hg(e),.13,.041);if(r===0||r===3||r===4||r===6){let e=r===3?12:r===6?7:0;o_(Zg,t,Xg,Hg(a[0]+e),r%4?.19:.33,.15)}(r===0||r===4||r===3&&n%2)&&o_(Zg,t,`sine`,155,.14,.23,50),(r===2||r===6)&&(s_(Zg,t,2200,.115,.105),o_(Zg,t,`sine`,210,.08,.057,130)),s_(Zg,t,7400,r%2?.081:.04,r%2?.049:.024),r===7&&n%4==3&&s_(Zg,t+Ug/2,3200,.085,.09)}function l_(e,t,n){let r=e===`win`,i=r?Wg:Gg,a=Math.floor(t/8)%i.length,o=t%8,s=i[a],c=Vg[s[0]],l=s[o+1];if(r){if(l&&o_($g,n,Yg,Hg(l),.16,.1),o%2==1)for(let e of c.slice(1))o_($g,n,`triangle`,Hg(e),.12,.036);o%2==0&&(o_($g,n,Xg,Hg(c[0]+(o===4?12:0)),.16,.13),o_($g,n,`sine`,165,.12,.19,55)),(o===2||o===6)&&s_($g,n,2800,.09,.095),s_($g,n,8200,.04,o%2?.042:.02)}else l&&o_($g,n,`triangle`,Hg(l),.13,.095),o%2==0&&o_($g,n,Xg,Hg(c[0]+(o===4?7:0)),.14,.115),(o===2||o===6)&&o_($g,n,`sine`,280,.06,.075,160)}function u_(){if(!$g)return;clearInterval(e_);let e=$g;Kg&&e.gain.setTargetAtTime(0,Kg.currentTime,.02),setTimeout(()=>e.disconnect(),120),$g=null}function d_(){if(Kg){if(!n_||t_){if(Zg){clearInterval(Qg);let e=Zg;e.gain.setTargetAtTime(0,Kg.currentTime,.01),setTimeout(()=>e.disconnect(),100),Zg=null}}else if(!Zg){u_(),Zg=Kg.createGain(),Zg.gain.value=.46,Zg.connect(qg);let e=0,t=Kg.currentTime+.06,n=()=>{for(t<Kg.currentTime&&(t=Kg.currentTime+.01);t<Kg.currentTime+.2;)c_(e++,t),t+=Ug};n(),Qg=setInterval(n,55)}if(!r_||n_||t_)u_();else if(!$g){let e=r_,t=e===`win`?30/154:30/118;$g=Kg.createGain(),$g.gain.value=e===`win`?.42:.36,$g.connect(qg);let n=0,r=Kg.currentTime+.72,i=()=>{for(r<Kg.currentTime&&(r=Kg.currentTime+.01);r<Kg.currentTime+.22;)l_(e,n++,r),r+=t};i(),e_=setInterval(i,65)}}}function f_(e){if(!Kg||t_)return;let t=Kg.currentTime+.005,n=(e,n,r,i,a=Yg)=>{e.forEach((e,o)=>o_(qg,t+o*n,a,Hg(e),r,i))};switch(e){case`tap`:o_(qg,t,`sine`,620,.077,.14,830);break;case`start`:n([60,67,72,76,79],.066,.25,.14);break;case`jump`:o_(qg,t,Yg,325,.25,.13,845);break;case`slide`:s_(qg,t,1450,.24,.18,.75),o_(qg,t,`triangle`,420,.16,.11,180);break;case`nearMiss`:n([86,91],.04,.15,.09,`sine`);break;case`greet`:n([79,84,88],.052,.2,.12,`triangle`);break;case`safetyCheck`:n([72,76,79,84],.055,.24,.13,`triangle`);break;case`umbrella`:n([76,81,84,88],.05,.24,.13,`sine`);break;case`quizWin`:n([72,76,79,84],.06,.26,.14,`triangle`);break;case`quizWrong`:n([67,63],.1,.22,.13,`triangle`);break;case`boostReady`:n([84,88,91],.045,.18,.11,`sine`);break;case`unsafeCross`:s_(qg,t,1950,.36,.28,1.35),o_(qg,t+.04,`sawtooth`,392,.22,.14),o_(qg,t+.04,`sawtooth`,494,.22,.14),o_(qg,t+.3,`sawtooth`,392,.24,.12),o_(qg,t+.3,`sawtooth`,494,.24,.12),n([84,79,75,72],.09,.2,.085,`sine`);break;case`knockdown`:o_(qg,t,Xg,185,.34,.26,48),n([81,77,74,77,81,74],.085,.18,.08,`sine`);break;case`hit`:s_(qg,t,850,.21,.31),o_(qg,t,Xg,235,.29,.23,55);break;case`pickup`:n([83,88],.059,.235,.125,`sine`);break;case`boost`:s_(qg,t,1800,.45,.145),n([67,72,76,79,84,88],.046,.218,.108);break;case`warning`:n([81,81],.149,.13,.135);break;case`gate`:n([76,79,84],.075,.28,.135,`triangle`);break;case`hallway`:n([72,76,79],.06,.22,.11,`sine`);break;case`wrongDoor`:o_(qg,t,`triangle`,195,.085,.22,92),o_(qg,t+.11,`triangle`,180,.085,.2,86),o_(qg,t+.22,`sine`,340,.2,.15,220);break;case`win`:n([72,76,79,84,79,84],.115,.38,.16);for(let e of[60,67,76,84])o_(qg,t+.575,`triangle`,Hg(e),1.15,.11);break;case`lose`:n([72,71,69,64],.215,.39,.145),o_(qg,t+.645,Xg,Hg(45),.81,.13)}}function p_(e,t=!1){if(!Kg||t_)return;let n=Kg.currentTime+.005,r=t?1.14:1,i=(e,t,i,a,o,s)=>o_(qg,n+e,t,i,a,o*r,s),a=(e,t,i,a,o)=>s_(qg,n+e,t,i,a*r,o);switch(e){case`robot`:i(0,`triangle`,1040,.09,.13,740),i(.09,`triangle`,740,.16,.12,370);break;case`ball`:for(let[e,t]of[[0,.24],[.6,.14],[.96,.08]])a(e,760,.055,t),i(e,`sine`,235,.13,t,83);break;case`sprinkler`:a(0,4400,.36,.24,.55),a(.12,2400,.26,.2,.8),i(.04,`sine`,275,.15,.12,780);break;case`C`:a(0,940,.07,.22,1.2),i(0,`triangle`,395,.105,.17,164),i(.096,`triangle`,271,.08,.077,124);break;case`B`:a(0,1350,.062,.27),i(0,`triangle`,172,.17,.21,74),a(.1,490,.23,.16,.75),i(.22,`triangle`,116,.12,.12,58);break;case`X`:a(0,2550,.064,.28),i(0,`sine`,626,.43,.18),i(.006,`sine`,1039,.26,.1),i(.009,`sine`,1637,.155,.054),a(.154,1910,.08,.13);break;case`W`:a(0,1280,.18,.34,.75),a(.047,2730,.127,.18,.78),i(.035,`sine`,189,.074,.16,385),i(.105,`sine`,266,.062,.105,521),i(.162,`sine`,378,.048,.054,770);break;case`D`:a(0,1450,.08,.25,.9),i(0,`triangle`,162,.14,.22,68),a(.085,1950,.11,.16,1.1),i(.11,`triangle`,135,.12,.14,62);break;case`P`:i(0,`sine`,330,.16,.2,175),i(.008,`triangle`,545,.12,.11,310),a(.03,2450,.22,.22,.7);break;case`S`:a(0,1780,.065,.27,1.1),i(0,`triangle`,248,.13,.19,108),i(.085,`sine`,980,.16,.11),i(.14,`triangle`,195,.1,.13,88);break;case`K`:a(0,1950,.085,.26,1.25),i(0,`sine`,870,.22,.14),i(.012,`sine`,1340,.15,.08),i(.09,`sine`,1760,.075,.095,2140);break;case`L`:a(0,1180,.06,.24,1.1),i(0,`triangle`,142,.2,.24,58),i(.006,`sine`,438,.26,.12,395);break;case`A`:a(0,2320,.07,.26),i(0,`sine`,525,.36,.17),i(.008,`sine`,892,.24,.095),i(.012,`sine`,1485,.14,.05);break;case`M`:i(0,`triangle`,290,.12,.19,130),a(.025,1620,.22,.28,.85),i(.06,`sine`,240,.07,.12,460);break;case`G`:case`U`:a(0,1680,.1,.26,.95),i(0,`triangle`,260,.16,.2,118),i(.06,`sine`,640,.22,.13,420);break;case`V`:i(0,`sine`,1320,.11,.14),i(.14,`sine`,1320,.11,.14),i(.02,`triangle`,150,.18,.2,70);break;case`smombie`:i(0,`sine`,1175,.09,.12),i(.08,`sine`,1568,.11,.11),a(.01,1200,.14,.18,1);break;case`crosswalkCar`:a(0,1550,.28,.28,1.2),i(.04,`sawtooth`,392,.2,.13),i(.04,`sawtooth`,494,.2,.13);break;case`T`:a(0,2150,.08,.26,1.2),i(0,`sine`,740,.24,.15),i(.07,`triangle`,185,.14,.18,78),i(.14,`sine`,960,.14,.09);break;case`dog`:i(0,Xg,294,.123,.19,174),a(0,950,.114,.33,1.15),i(.124,Xg,367,.103,.14,235),a(.127,1370,.096,.27,1.45);break;case`bike`:a(0,730,.24,.2,1);for(let[e,t]of[[.012,.15],[.132,.104]])i(e,`sine`,1460,.28,t),i(e,`sine`,2280,.15,t*.54);break;case`scooter`:a(0,2100,.13,.29,.8),i(0,`triangle`,521,.22,.13,315),a(.082,1120,.21,.21,1.4),i(.163,`triangle`,165,.085,.07,91);break;case`car`:a(0,1460,.265,.29,1.15),i(0,`triangle`,187,.205,.095,83),i(.083,`triangle`,329,.172,.133),i(.083,`triangle`,413,.177,.098);break;default:f_(`hit`)}}var m_={unlock:i_,fx:f_,impact:p_,play(e){n_=e,e&&(r_=null),d_()},ending(e){r_!==e&&(u_(),r_=e||null),d_()},mute(e){t_=e,qg&&qg.gain.setTargetAtTime(e?0:.84,Kg.currentTime,.008),d_()}},h_=.25;function g_(e,t,n=new Date){return`${e}_${t===`daily`?`daily_${Zf(n)}`:t}`}function __(e,t=`normal`,n=`random`,r=new Date){return t===`normal`&&n===`random`?e.storageKey:`${e.storageKey}_${g_(t,n,r)}`}function v_(e,t=`normal`,n=`random`,r=new Date){return`dongtanGhost_${e.id}_${g_(t,n,r)}`}function y_(e,t=`normal`,n=`random`,r=new Date){try{return Number(localStorage[__(e,t,n,r)]||0)}catch{return 0}}function b_(e,t,n,r,i=new Date){try{localStorage[__(e,t,n,i)]=String(r)}catch{}}function x_(e,t=`normal`,n=`random`,r=new Date){try{let i=localStorage[v_(e,t,n,r)];if(!i)return null;let a=JSON.parse(i);return!Array.isArray(a)||a.length<2?null:a}catch{return null}}function S_(e,t,n,r,i=new Date){try{localStorage[v_(e,t,n,i)]=JSON.stringify(r)}catch{}}function C_(e){let t=e.branches.map(e=>e.id),n=[],r=0;function i(e){let r=e.branch?t.indexOf(e.branch):-1;n.push([Math.round(e.time*100),Math.round(e.s*10),Math.round(e.x*100),Math.round(e.y*100),+(e.slide>0),r])}return{reset(){n.length=0,r=0},record(e,t=!1){(t||e.time>=r)&&(i(e),r=e.time+h_)},exportTrace(){return n.slice()}}}function w_(e,t,n){if(!e||e.length<2)return null;let r=t*100,i=e[e.length-1];if(r>=i[0])return{s:i[1]/10,x:i[2]/100,y:i[3]/100,slide:i[4]>0,branch:i[5]>=0?n.branches[i[5]]?.id??null:null,speed:0,finished:!0};let a=0,o=e.length-1;for(;a+1<o;){let t=a+o>>1;e[t][0]<=r?a=t:o=t}let s=e[a],c=e[o],l=Math.max(1,c[0]-s[0]),u=Math.max(0,Math.min(1,(r-s[0])/l)),d=(s[1]+(c[1]-s[1])*u)/10,f=Math.max(0,(c[1]-s[1])/10/(l/100)),p=u<.5?s[5]:c[5];return{s:d,x:(s[2]+(c[2]-s[2])*u)/100,y:(s[3]+(c[3]-s[3])*u)/100,slide:(u<.5?s[4]:c[4])>0,branch:p>=0?n.branches[p]?.id??null:null,speed:f,finished:!1}}function T_(e,t,n){if(!e||e.length<2||t<3)return null;let r=t*10;if(r<=e[0][1])return null;let i=e[e.length-1];if(r>=i[1])return n-i[0]/100;for(let t=1;t<e.length;t++)if(e[t][1]>=r){let i=e[t-1],a=e[t],o=Math.max(.1,a[1]-i[1]),s=Math.max(0,Math.min(1,(r-i[1])/o));return n-(i[0]+(a[0]-i[0])*s)/100}return null}var E_=[{q:`횡단보도가 파란불로 바뀌자마자 앞만 보고 바로 뛰어가도 안전하다.`,a:!1,explain:`파란불로 바뀌어도 1초 멈춰 좌우에서 오는 차가 완전히 멈췄는지 꼭 살펴야 해요!`},{q:`길을 건널 때 지키는 방어보행 3원칙은 "서다 · 보다 · 걷다"이다.`,a:!0,explain:`인도 안쪽에 멈춰 서고(서다), 좌우를 살핀 뒤(보다), 뛰지 않고 건너요(걷다)!`},{q:`초록불이 깜빡이기 시작하면 지금 빨리 뛰어서 건너는 것이 좋다.`,a:!1,explain:`신호가 깜빡이면 무리하게 건너지 말고 정지선에서 다음 신호를 기다려요!`},{q:`비 오는 날에는 시야를 가리지 않는 투명 우산과 밝은 색 옷이 더 안전하다.`,a:!0,explain:`투명 우산은 앞과 옆이 잘 보이고, 밝은 옷은 운전자가 어린이를 쉽게 발견해요!`},{q:`길가에 주정차된 큰 차(트럭·SUV) 뒤나 사이는 사각지대라 가까이 가면 위험하다.`,a:!0,explain:`운전자가 키 작은 어린이를 못 볼 수 있어요. 한 걸음 안쪽으로 떨어져 걸어요!`},{q:`골목길 모퉁이를 돌 때는 차가 갑자기 나올 수 있어 잠깐 멈춰 좌우를 살핀다.`,a:!0,explain:`담벼락이나 건물에 가려 안 보이는 모퉁이에서는 "일단 멈춤"이 가장 안전해요!`},{q:`인도에서는 스마트폰 게임을 보면서 걸어도 사고가 나지 않는다.`,a:!1,explain:`걸을 때 스마트폰을 보면 주변 사람·자전거·차를 못 봐서 아주 위험해요!`},{q:`횡단보도를 건널 때는 오른쪽(우측통행)으로, 오른손을 들고 건너는 것이 안전하다.`,a:!0,explain:`우측통행은 서로 부딪히지 않고, 오른손을 들면 운전자가 나를 훨씬 잘 봐요!`},{q:`상가나 아파트 주차장 출입구 앞에서는 차가 나올 수 있어 잠시 멈춰 확인한다.`,a:!0,explain:`인도를 가로질러 나오는 차가 있는지 꼭 멈춰 확인한 뒤 지나가요!`},{q:`자전거를 타고 횡단보도를 건널 때는 자전거에서 내려 끌고 건너야 한다.`,a:!0,explain:`횡단보도는 보행자 공간이라 자전거에서 내려 끌고 건너는 것이 원칙이에요!`},{q:`어린이 보호구역(스쿨존)에서 자동차는 시속 30km 이하로 천천히 달려야 한다.`,a:!0,explain:`스쿨존에서는 차량이 서행하고, 보행자도 방어보행 수칙을 함께 지켜요!`},{q:`지각할 것 같으면 학교 복도에서도 전력 질주로 뛰어가는 것이 안전하다.`,a:!1,explain:`복도에는 청소 물걸레·준비물 수레와 친구들이 있어 앞을 보며 조심히 이동해요!`}];function D_(e=0){return E_[(e%E_.length+E_.length)%E_.length]}var O_=2.75,k_=8169041,A_=0xd9cfb9,j_=0xb97b4c,M_=3952981,N_=3041102,P_=0xcb8c31;function F_(t){let n=document.createElement(`canvas`);n.width=n.height=512;let r=n.getContext(`2d`),i=t?`#967d6d`:`#9a978f`,a=t?[`#be8b70`,`#bd876b`,`#cc9677`,`#c98d76`,`#c2967b`,`#ce9f8a`]:[`#d0ccc0`,`#ddd4c7`,`#c4c4bd`,`#e0dcd2`,`#d2cbb9`,`#c2b8ac`];r.fillStyle=i,r.fillRect(0,0,512,512);let o=t?12:8,s=t?16:12,c=512/o,l=512/s;for(let e=0;e<s;e++)for(let t=-1;t<o;t++){let n=e%2?.5:0,i=(t+n)*c,s=e*l;r.fillStyle=a[((t+o)*(e+11)*13+e*7)%a.length],r.fillRect(i+1,s+1,c-2,l-2),r.fillStyle=`#ffffed43`,r.fillRect(i+1,s+1,c-2,1)}let u=184727;function d(){return u=Math.imul(u,1664525)+0x3c6ef35f>>>0,u/4294967296}for(let e=0;e<8100;e++)r.fillStyle=e%3?`#342d2113`:`#fff6da23`,r.fillRect(d()*512,d()*512,.5+d()*2,1+d());let f=new oa(n);return f.colorSpace=Le,f.wrapT=e,f.anisotropy=8,new Zo({map:f})}function I_(e,t,n,r,i,a,o,s){let c=[],l=[],u=[],d=Math.ceil((i-r)*2);for(let e=0;e<=d;e++){let s=r+(i-r)*e/d,[f,p]=a(s);c.push(...n(s,f,o,t.id).toArray()),c.push(...n(s,p,o,t.id).toArray()),l.push(0,s/4.8,1,s/4.8);let m=e*2;e&&u.push(m-2,m-1,m,m,m-1,m+1)}let f=new jr;f.setIndex(u),f.setAttribute(`position`,new yr(c,3)),f.setAttribute(`uv`,new yr(l,2)),f.computeVertexNormals();let p=new W(f,s);p.receiveShadow=!0,e.add(p)}function L_(e,t,n,r){let i={box:new ua,stem:new da(.4,.5,1,8),crown:new pa(.5),bulb:new Mo(.5)},a=new Map,o=new Zo,s=new H,c=new H,l=new $t,u=new kt,d=new un,f,p,m;function h(e,i,a=0){f=n(e,i,0,t.id),p=r(e,t.id)+a,m=Math.floor(e/38)}function g(e,t,n,r,o,h,g,_,v=0,y=0,b=0){let x=m+`:`+e;a.has(x)||a.set(x,{geo:i[e],items:[]}),s.set(n*Math.cos(p)+o*Math.sin(p),r,o*Math.cos(p)-n*Math.sin(p)),s.add(f),u.setFromEuler(d.set(v,p+b,y)),l.compose(s,u,c.set(h,g,_)),a.get(x).items.push([l.clone(),t])}function _(...e){g(`box`,...e)}function v(e,t,n,r,i,a,o,s){g(`crown`,e,t,n,r,i,a,o,.14,.18,s)}function y(e,t,n){h(e,t,n*Math.PI/2),_(0xaca28d,0,.035,0,2.66,.07,1.72);for(let e of[-.74,.74])_(M_,e,.24,.02,.098,.48,.55),_(M_,e,.67,-.27,.075,.63,.064,-.07),_(M_,e,.58,.04,.065,.055,.49);for(let e=0;e<4;e++)_(j_,0,.46,-.216+e*.137,1.82,.069,.125);for(let e=0;e<3;e++)_(j_,0,.65+e*.141,-.303,1.82,.127,.062)}function b(e,t){h(e,t),g(`stem`,M_,0,1.47,0,.075,2.95,.075),g(`stem`,5660768,0,.23,0,.13,.46,.13),g(`stem`,0xffedc2,0,2.82,0,.245,.24,.245),g(`stem`,M_,0,2.965,0,.39,.065,.39)}function x(e,t,n){h(e,t),g(`stem`,7821127,0,1.3*n,0,.31*n,2.6*n,.31*n,0,-.035),v(4883788,0,3.36*n,0,3.4*n,3.4*n,3.12*n,.2),v(7973201,.68*n,3.49*n,.56*n,2.56*n,2.95*n,2.38*n,.4),v(4159821,-.69*n,3.11*n,-.32*n,2.2*n,2.8*n,2.4*n,.8)}function S(e,t){h(e,t,.06);let n=[0xfdb2b1,0xffd45c,0xfff7e7];g(`stem`,A_,0,.13,0,1.64,.26,2.6),g(`stem`,8218447,0,.269,0,1.48,.035,2.44);for(let e=0;e<15;e++){let t=e*2.399,r=.15+e/15*.82,i=Math.cos(t)*r*.61,a=Math.sin(t)*r*1.07,o=.38+e%4*.048;g(`stem`,4949845,i,o-.04,a,.1,.29,.1,-.16),g(`bulb`,n[e%n.length],i,o+.13,a,.24,.18,.24)}}function C(e,t){h(e,t),g(`stem`,M_,0,.36,0,.128,.74,.128),g(`stem`,P_,0,.64,0,.14,.082,.14),g(`stem`,8226176,0,.032,0,.24,.065,.24)}function w(r,i,a,o){h(r,i),_(o?j_:M_,0,1.035,0,.096,2.07,.096),_(o?N_:M_,0,1.86,0,1.34,.378,.082);let s=document.createElement(`canvas`);s.width=640,s.height=160;let c=s.getContext(`2d`);c.fillStyle=o?`#27644b`:`#334e65`,c.fillRect(0,0,640,160),c.strokeStyle=`#faf3dc`,c.lineWidth=5,c.strokeRect(10,10,620,140),c.fillStyle=`#faf3dc`,c.textAlign=`center`,c.textBaseline=`middle`,c.font=`79px UI,sans-serif`,c.fillText(a,320,87,555);let l=new oa(s);l.colorSpace=Le;let u=new W(new Po(1.32,.36),new li({map:l}));u.position.copy(n(r,i,1.86,t.id)),u.position.x+=.047*Math.sin(p),u.position.z+=.047*Math.cos(p),u.rotation.y=p,e.add(u)}let T=t.style===`park`||t.id===`park`,E=t.offset>=0?1:-1;if(T){let e=t.end-t.start;for(let[n,r]of[[.2,.9],[.29,1.03],[.42,.88],[.58,.98],[.74,1.12],[.83,.92]])x(t.start+e*n,E*4.6,r);for(let n of[.3,.62,.8])b(t.start+e*n,-E*3.07);for(let n of[.36,.55,.72])y(t.start+e*n,E*3.68,-E);for(let n of[.31,.49,.66,.76])S(t.start+e*n,E*3.84);w(t.start+22,E*3.78,t.name.split(` `)[0]+` ↑`,!0),w(t.end-18,E*3.27,`동탄초 ↑`,!0)}else{let e=t.driveway?.s??t.start+(t.end-t.start)*.6,n=-E;for(let[r,i]of[[t.start+18,e-10],[e+8,t.end-7]])for(let e=r;e<i;e+=4.2)C(e,n*2.63);for(let e of[30,Math.max(36,t.end-t.start-25)])b(t.start+e,n*2.88);w(t.start+21,n*3.23,`상가길 ↑`,!1),w(t.end-21,n*3.23,`동탄초 ↑`,!1)}let D=new U;for(let{geo:t,items:n}of a.values()){let r=new Mi(t,o,n.length);n.forEach(([e,t],n)=>{r.setMatrixAt(n,e),r.setColorAt(n,D.setHex(t))}),r.castShadow=!0,r.receiveShadow=!0,r.computeBoundingSphere(),e.add(r)}}function R_(e,t,n,r){let i=new Zo({color:A_}),a=new Zo({color:k_}),o=new Zo({color:0xc2a787});for(let s of t){let t=new On,c=s.style===`park`||s.id===`park`,l=s.offset>=0?1:-1;t.name=s.name;let{start:u,end:d}=s;function f(e){return O_*Ot.smoothstep(Math.min(e-u,d-e),0,12)}I_(t,s,n,u,d,e=>[-f(e),f(e)],.023,F_(c));for(let e of[-1,1])I_(t,s,n,u+9,d-9,t=>[e*(f(t)-.12),e*f(t)].sort((e,t)=>e-t),.026,c?i:o);c&&I_(t,s,n,u+22,d-22,()=>l>0?[2.74,6.6]:[-6.6,-2.74],.013,a),L_(t,s,n,r),e.add(t)}}var z_=new Zo({color:0xeeb116}),B_=new Zo({color:2175046}),V_=new Zo({color:0xe6dfcf}),H_=new Zo({color:4148308}),U_={red:new li({color:0xff342b}),yellow:new li({color:0xffcb35}),green:new li({color:4583303})};function W_(e,t,n,r,i,a,o,s){let c=new W(new ua(n,r,i),t);return c.position.set(a,o,s),e.add(c),c}function G_(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);n.fillStyle=n.strokeStyle=e?`#b6ffc7`:`#ffc3a5`,n.beginPath(),n.arc(64,21,12,0,Math.PI*2),n.fill(),n.lineJoin=n.lineCap=`round`,n.lineWidth=12,n.beginPath(),e?(n.moveTo(67,45),n.lineTo(58,74),n.lineTo(40,105),n.moveTo(58,74),n.lineTo(81,83),n.lineTo(84,108),n.moveTo(36,65),n.lineTo(63,46),n.lineTo(87,65)):(n.moveTo(64,44),n.lineTo(64,74),n.moveTo(48,107),n.lineTo(58,75),n.lineTo(70,75),n.lineTo(80,107),n.moveTo(43,67),n.lineTo(51,45),n.lineTo(76,45),n.lineTo(85,67)),n.stroke();let r=new oa(t);return r.colorSpace=Le,new li({map:r,transparent:!0,depthWrite:!1})}function K_(){let e=document.createElement(`canvas`);e.width=128,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#25cc7a`,t.strokeStyle=`#ffffff`,t.lineWidth=8,t.lineJoin=`round`,t.beginPath(),t.moveTo(64,24),t.lineTo(110,96),t.lineTo(82,96),t.lineTo(82,224),t.lineTo(46,224),t.lineTo(46,96),t.lineTo(18,96),t.closePath(),t.fill(),t.stroke();let n=new oa(e);return n.colorSpace=Le,new li({map:n,alphaTest:.25,side:2})}function q_(e=!1){let t=document.createElement(`canvas`);t.width=256,t.height=160;let n=t.getContext(`2d`);n.fillStyle=e?`#3ad685`:`#ffcf24`,n.strokeStyle=`#182b47`,n.lineWidth=10,n.beginPath(),n.roundRect(10,10,236,140,22),n.fill(),n.stroke(),n.fillStyle=`#182b47`;for(let[e,t]of[[92,66],[164,78]])n.beginPath(),n.ellipse(e,t-12,16,24,0,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(e,t+22,11,12,0,0,Math.PI*2),n.fill();n.fillStyle=`#182b47`,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`bold 28px UI, sans-serif`,n.fillText(e?`안전 확인!`:`일단 멈춤`,128,126);let r=new oa(t);return r.colorSpace=Le,new li({map:r,transparent:!0,depthWrite:!1})}function J_(e,t=pd){let n=typeof t==`string`?hd(t):t,{at:r,yaw:i}=vd(n),a=G_(!0),o=G_(!1),s=K_(),c=q_(!1),l=q_(!0),u=n.signals.map(t=>{let n=t.poleSide??1,c=new On;c.position.copy(r(t.stop-.4,n*3.14)),c.rotation.y=i(t.stop-3),e.add(c),W_(c,V_,.34,.16,.39,0,.09,0),W_(c,z_,.15,3.95,.15,0,1.97,0);let l=-n*.26;W_(c,B_,.63,1.06,.34,l,2.85,0);let u=W_(c,U_.red,.43,.43,.04,l,3.092,.186),d=W_(c,H_,.43,.43,.04,l,2.61,.186);W_(c,B_,.49,.08,.3,l,3.33,.23),W_(c,B_,.49,.08,.3,l,2.85,.23);let f=new W(new Po(.41,.41),o),p=new W(new Po(.41,.41),a);f.position.copy(u.position).z+=.025,p.position.copy(d.position).z+=.025,c.add(f,p);let m=W_(e,U_.red,5.55,.017,.24,0,0,0);m.position.copy(r(t.stop,0,.029)),m.rotation.y=i(t.stop);for(let n=t.curb+1.8;n<t.clear-1.4;n+=3.8){let t=new W(new Po(1.25,2.2),s);t.position.copy(r(n,1.38,.032)),t.rotation.set(-Math.PI/2,i(n),0,`YXZ`),e.add(t)}return{signal:t,top:u,bottom:d,stopIcon:f,walkIcon:p,line:m}}),d=(n.corners??[]).map(t=>{let n=new W(new Po(3.2,2),c);return n.position.copy(r(t.s-.8,0,.026)),n.rotation.set(-Math.PI/2,i(t.s-.8),0,`YXZ`),e.add(n),{corner:t,pad:n}});return e=>{for(let{signal:t,top:n,bottom:r,stopIcon:i,walkIcon:a,line:o}of u){let{state:s,caution:c}=$d(e.time,t),l=s===`green`,u=s===`yellow`&&Math.floor(e.time*5.2)%2==0;n.material=l||s===`yellow`?H_:U_.red,r.material=l||u?U_.green:s===`yellow`?U_.yellow:H_,i.visible=s===`red`,a.visible=l||u,o.material=c?U_.yellow:U_[s]}for(let{corner:t,pad:n}of d)n.material=e.cornersHandled?.has(t.s)&&e.cornersChecked>0?l:c}}var{clamp:Y_,lerp:X_,smoothstep:Z_}=Ot,Q_=2.35,$_=[`또 지각이야?! 복도에서 손 들고 서 있어! 💢`,`아침에 10분만 일찍 일어나야지!`,`내일은 꼭 지각하지 말고 등교하렴!`],e1=[`야호! 지각 안 했다! 🎉`,`친구들아 신나게 춤추자! 🎵`,`오늘도 즐거운 하루! ⭐`];function t1(e=5){return e&&typeof e==`object`&&e.originX!=null?e:e===-1?np[4]:np[e]??np[5]}function n1(e,t,n=5){let r=Math.max(0,t);if(e===`win`){let e=t1(n),t=Math.cos(e.rotY),i=Math.sin(e.rotY),a=(n,r,a)=>({x:e.originX+n*t+a*i,y:r,z:e.originZ-n*i+a*t}),o=r%4.4,s=o>3.4?Z_(o,3.4,4.25)*Math.PI*2:0,c=Math.floor(r/2.8)%e1.length,l={x:-.34,y:.04,z:-2.85,yaw:Math.PI+s,ending:`dance`},u=[{x:.42,y:.04,z:-3.05,yaw:Math.PI-.08,offset:.28},{x:-1.12,y:.04,z:-3.95,yaw:Math.PI+.24,offset:.56},{x:1.12,y:.04,z:-3.95,yaw:Math.PI-.24,offset:.84}],d={x:Math.sin(r*1.35)*.16,y:1.72+Math.abs(Math.sin(r*3.2))*.035,z:1.4,lookX:0,lookY:1.34,lookZ:-4.6},f=a(d.x,d.y,d.z),p=a(d.lookX,d.lookY,d.lookZ);return{phase:`dance`,slot:e,classroomX:e.originX,playerLocal:l,friendsLocal:u,cameraLocal:d,player:{...a(l.x,l.y,l.z),yaw:e.rotY+l.yaw,ending:`dance`},friends:u.map(t=>({...a(t.x,t.y,t.z),yaw:e.rotY+t.yaw,offset:t.offset})),camera:{x:f.x,y:f.y,z:f.z,lookX:p.x,lookY:p.y,lookZ:p.z},playerLine:e1[c],friendLine:r%3.4<1.7?`신난다!! 🎵`:`최고야!! 🎉`}}if(r<2.35){let e=Z_(r,0,Q_),t=X_(-2.15,.56,e),n=t-.86;return{phase:`drag`,teacher:{x:t,y:.03,z:-62.15,yaw:-Math.PI/2,mode:`drag`},player:{x:n,y:.03,z:-62.15,yaw:-Math.PI/2,ending:`dragged`},camera:{x:X_(-.5,0,e),y:1.66,z:X_(-57.15,-57.7,e),lookX:X_(-.95,0,e),lookY:1.24,lookZ:-62.15},teacherLine:`지각생! 이리 따라와!! 💢`,playerLine:`으악! 선생님 살려주세요!! 💦`}}let i=r-Q_,a=Z_(i,0,.42),o=Math.floor(i/3)%$_.length;return{phase:`scold`,teacher:{x:X_(.56,.66,a),y:.03,z:-62.15,yaw:X_(Math.PI*1.5,Math.PI/2+.34,a),mode:`scold`},player:{x:X_(-.3,-.64,a),y:.03,z:-62.15,yaw:X_(-Math.PI/2,-Math.PI/2-.42,a),ending:`scolded`},camera:{x:Math.sin(i*.9)*.07,y:1.58,z:X_(-57.7,-58,a),lookX:0,lookY:1.24,lookZ:-62.15},teacherLine:$_[o],playerLine:i<.35?`앗...!`:`죄송해요... 일찍 올게요... 💦`}}function r1(e,t=`#fffdeb`,n=`#163655`,r=`#163655`){let i=document.createElement(`canvas`);i.width=640,i.height=164;let a=i.getContext(`2d`);a.fillStyle=t,a.strokeStyle=n,a.lineWidth=10,a.lineJoin=`round`,a.beginPath(),a.roundRect(14,12,612,114,48),a.fill(),a.stroke(),a.beginPath(),a.moveTo(294,122),a.lineTo(320,152),a.lineTo(346,122),a.closePath(),a.fill(),a.stroke(),a.fillRect(292,114,56,14),a.fillStyle=r,a.textAlign=`center`,a.textBaseline=`middle`,a.font=`bold 34px UI, sans-serif`,a.fillText(e,320,69,570);let o=new oa(i);return o.colorSpace=Le,o}function i1(e,t,n=null){let r=document.createElement(`canvas`);r.width=r.height=128;let i=r.getContext(`2d`);n&&(i.fillStyle=n,i.beginPath(),i.arc(64,64,52,0,Math.PI*2),i.fill()),i.fillStyle=t,i.strokeStyle=`#182b47`,i.lineWidth=7,i.textAlign=`center`,i.textBaseline=`middle`,i.font=`bold 78px UI, sans-serif`,i.strokeText(e,64,68),i.fillText(e,64,68);let a=new oa(r);return a.colorSpace=Le,a}function a1(e=`#fffdeb`,t=`#163655`,n=`#163655`){let r=new Map,i=new Hr({transparent:!0,depthWrite:!1,depthTest:!1}),a=new ni(i);a.renderOrder=25,a.visible=!1;let o=``;function s(s){if(!s){a.visible=!1;return}if(a.visible=!0,s===o)return;o=s;let c=r.get(s);c||(c=r1(s,e,t,n),r.set(s,c)),i.map=c,i.needsUpdate=!0}return{sprite:a,setText:s}}function o1(){let e=new On,t=new Map,n=e=>(t.has(e)||t.set(e,new Yo({color:e,roughness:.72})),t.get(e)),r=(e,t,r,i,a,o,s=0,c=0,l=0)=>{let u=new W(t,n(r));return u.position.set(i,a,o),u.rotation.set(s,c,l),u.castShadow=!0,e.add(u),u},i=(e,t,n,i,a,o,s,c,l=.03,u=0,d=0,f=0)=>r(e,new Ed(o,s,c,2,l),t,n,i,a,u,d,f),a=(e,t,n,i,a,o,s,c,l=0,u=0,d=0)=>r(e,new Io(1,16,12).scale(o,s,c),t,n,i,a,l,u,d),o=(e,t,n,i,a,o,s,c,l=0,u=0,d=0)=>r(e,new da(o,s,c,14),t,n,i,a,l,u,d),s=0xffbd8e,c=2957862,l=8138046,u=new On;u.position.y=.86,e.add(u),o(u,2371914,0,-.14,0,.19,.25,.44);let d=new On;u.add(d),i(d,l,0,.27,0,.39,.48,.24,.08),i(d,0xfff8eb,0,.32,-.11,.14,.34,.05,.02);for(let e of[-1,1])i(d,6036779,e*.095,.41,-.115,.08,.18,.04,.015,0,0,-e*.25);o(d,s,0,.55,0,.078,.082,.12);let f=new On;f.position.set(0,.72,-.01),d.add(f),a(f,s,0,-.01,-.02,.175,.185,.17),a(f,c,0,.04,.02,.195,.18,.19),a(f,c,0,.07,.19,.095,.095,.085),i(f,0xf2c84b,0,.07,.14,.16,.025,.03,.01);for(let e of[-1,1]){a(f,1776164,e*.068,.005,-.172,.017,.024,.01);let t=new W(new Lo(.048,.009,8,18),n(1975600));t.position.set(e*.07,.005,-.182),f.add(t),i(f,c,e*.07,.068,-.178,.065,.016,.015,.005,0,0,e*.34),a(f,0xf27d6b,e*.11,-.048,-.15,.028,.014,.01)}i(f,1975600,0,.012,-.184,.044,.01,.01,.004);let p=a(f,0xb83834,0,-.082,-.166,.032,.018,.01),m=[-1,1].map(e=>{let t=new On;return t.position.set(e*.1,-.22,0),u.add(t),o(t,s,0,-.26,0,.056,.044,.52),i(t,2761771,0,-.57,-.04,.12,.09,.22,.03),{s:e,leg:t}}),h=[-1,1].map(e=>{let t=new On;t.position.set(e*.23,.44,0),d.add(t),o(t,l,0,-.14,0,.062,.052,.28);let n=new On;n.position.set(0,-.27,0),t.add(n),o(n,l,0,-.11,0,.05,.042,.22),a(n,s,0,-.24,0,.048,.054,.048);let r=null;return r=e===1?o(n,0xc78f4e,0,-.24,-.26,.014,.018,.56,Math.PI/2):i(n,0xc93535,-.04,-.22,-.08,.05,.24,.19,.01),{s:e,shoulder:t,forearm:n,prop:r}});function g(e,t=`scold`){if(t===`drag`){let t=Math.sin(e*9.5);u.position.y=.86+Math.abs(t)*.045,d.rotation.set(-.14,t*.08,0),f.rotation.set(.06,-.22,0),p.scale.set(1,.9+Math.abs(Math.sin(e*12))*.6,1);for(let{s:e,leg:n}of m)n.rotation.x=t*e*.52;for(let{s:e,shoulder:n,forearm:r,prop:i}of h)e===1?(n.rotation.set(-.95,0,.24),r.rotation.set(.18,0,0),i.visible=!1):(n.rotation.set(.35-t*.35,0,-.18),r.rotation.set(.65,0,0),i.visible=!0);return}let n=Math.sin(e*9.2),r=Math.sin(e*4.6);u.position.y=.86,d.rotation.set(-.12+r*.04,Math.sin(e*2.1)*.08,0),f.rotation.set(-.08+r*.08,Math.sin(e*3.1)*.1,0),p.scale.set(1,.65+Math.abs(Math.sin(e*11.5))*1.15,1);for(let{leg:e}of m)e.rotation.x=0;for(let{s:e,shoulder:t,forearm:r,prop:i}of h)e===1?(t.rotation.set(1.05+n*.36,0,.22),r.rotation.set(.45+n*.25,0,0),i.visible=!0):(t.rotation.set(.15,0,-.58),r.rotation.set(.62,0,.65),i.visible=!0)}return g(0,`scold`),{group:e,update:g}}function s1(e,t,n,r,i){let a=t.at(n.gate,0,0),o=t.yaw(n.gate),s=Math.cos(o),c=Math.sin(o),l=(e,t,n,r=new H)=>r.set(a.x+e*s+n*c,t,a.z-e*c+n*s),u=new On;u.position.copy(a),u.rotation.y=o,u.visible=!1,e.add(u);let d=new On;u.add(d);let f=[`thesharp`,`eileen`,`shinmiju`].filter(e=>e!==n.id),p=[f[1],f[0],f[0]].map((e,t)=>{let n=Xm(e);return n.group.scale.setScalar(t===2?.94:.98),d.add(n.group),n}),m=[[`♪`,`#ff5470`],[`♫`,`#ffcb24`],[`★`,`#38d8ff`],[`♥`,`#ff7499`],[`♪`,`#5be896`],[`♫`,`#ff943d`]].map(([e,t],n)=>{let r=new ni(new Hr({map:i1(e,t),transparent:!0,depthWrite:!1}));return r.scale.setScalar(.36),d.add(r),{sp:r,i:n}}),h=a1(`#fffceb`,`#137c6d`,`#114d45`),g=a1(`#eef9ff`,`#2b5c99`,`#1b3f6b`);h.sprite.scale.set(1.9,.48,1),g.sprite.scale.set(1.22,.32,1),d.add(h.sprite,g.sprite);let _=new On;u.add(_);let v=o1();_.add(v.group);let y=new ni(new Hr({map:i1(`💢`,`#ff3026`),transparent:!0,depthWrite:!1,depthTest:!1}));y.renderOrder=22,y.scale.setScalar(.36);let b=new ni(new Hr({map:i1(`💦`,`#38c8ff`),transparent:!0,depthWrite:!1,depthTest:!1}));b.renderOrder=22,b.scale.setScalar(.32),_.add(y,b);let x=a1(`#fff0ee`,`#b82520`,`#8f1713`),S=a1(`#f0f8ff`,`#25507c`,`#183758`);x.sprite.scale.set(2.15,.54,1),S.sprite.scale.set(1.75,.44,1),_.add(x.sprite,S.sprite);let C=new H,w=new H;function T(){u.visible=!1,d.visible=!1,_.visible=!1}function E(e,t,n,a){u.visible=!0;let s=e===`win`;d.visible=s,_.visible=!s;let c=n1(e,t,n);l(c.player.x,c.player.y,c.player.z,r.group.position),r.group.rotation.set(0,o+c.player.yaw,0,`YXZ`),r.update(t,0,0,0,0,null,{ending:c.player.ending,phase:t}),i.position.copy(r.group.position),i.position.y=.035,i.scale.setScalar(s?1-Math.abs(Math.sin(t*6.4))*.22:1);let f=Y_((1-(a.aspect||1))*1.4,0,1),T=1-f*.14;if(s){let e=c.slot;d.position.set(e.originX,0,e.originZ),d.rotation.y=e.rotY;for(let[e,n]of c.friendsLocal.entries()){let r=p[e];r.group.position.set(n.x,n.y,n.z),r.group.rotation.y=n.yaw,r.update(t+n.offset,0,0,0,0,null,{ending:`dance`,phase:t+n.offset})}for(let{sp:e,i:n}of m){let r=(t*.45+n*.17)%1,i=n*1.05+t*.8,a=.65+n%3*.42;e.position.set(Math.cos(i)*a,1.55+r*1.75,-3.4+Math.sin(i)*.7),e.material.opacity=Math.sin(r*Math.PI)}h.setText(c.playerLine),h.sprite.scale.set(1.92*T,.48*T,1),h.sprite.position.set(.12,2.56+Math.sin(t*5)*.04,c.playerLocal.z-.1),g.setText(c.friendLine),g.sprite.scale.set(1.22*T,.32*T,1),g.sprite.position.set(c.friendsLocal[1].x+.08,1.98+Math.cos(t*5)*.035,c.friendsLocal[1].z);let n=Math.cos(e.rotY),r=Math.sin(e.rotY),i=c.cameraLocal.z+f*1.5,a=e.originX+c.cameraLocal.x*n+i*r,o=e.originZ-c.cameraLocal.x*r+i*n;l(a,c.cameraLocal.y,o,w),l(c.camera.lookX,c.camera.lookY,c.camera.lookZ,C)}else{v.group.position.set(c.teacher.x,c.teacher.y,c.teacher.z),v.group.rotation.y=c.teacher.yaw,v.update(t,c.teacher.mode);let e=1+Math.sin(t*11)*.14;y.visible=!0,y.position.set(c.teacher.x+.34,1.92+Math.sin(t*7)*.04,c.teacher.z),y.scale.setScalar(.34*e),b.visible=!0,b.position.set(c.player.x-.34,1.52-t*.5%.24,c.player.z),x.setText(c.teacherLine),x.sprite.scale.set(2.18*T,.54*T,1),x.sprite.position.set(c.teacher.x-.18,2.26,c.teacher.z),S.setText(c.playerLine),S.sprite.scale.set(1.74*T,.44*T,1),S.sprite.position.set(c.player.x+.12,1.76,c.player.z),l(c.camera.x,c.camera.y,c.camera.z+f*1.95,w),l(c.camera.lookX,c.camera.lookY,c.camera.lookZ,C)}a.position.copy(w),a.fov=(s?50:48)+f*16,a.lookAt(C),a.updateProjectionMatrix()}return{hide:T,draw:E}}var Z=e=>document.getElementById(e),c1=Z(`game`),l1=matchMedia(`(pointer: coarse)`);await Promise.all([document.fonts.load(`100px UI`),document.fonts.load(`100px Title`)]);var u1=new Ln,d1=new Ns(55,1,.055,232),f1;try{f1=new dd({canvas:c1,antialias:!l1.matches,powerPreference:`high-performance`})}catch(e){throw Z(`loading`).textContent=`3D 화면을 열 수 없어요. WebGL 2를 지원하는 브라우저에서 열어 주세요.`,e}f1.shadowMap.enabled=!0,f1.shadowMap.type=1;var p1=Sm(u1,l1.matches),m1=new Map,h1=Ot.clamp,g1=Ot.lerp,_1=new Map,v1=Array.from(document.querySelectorAll(`#mobile [data-action]`)),y1=Array.from(document.querySelectorAll(`#routePicker [data-route]`)),b1=Array.from(document.querySelectorAll(`#difficultyPicker [data-difficulty]`)),x1=Array.from(document.querySelectorAll(`#weatherPicker [data-weather]`)),S1=Array.from(document.querySelectorAll(`#courseModePicker [data-course-mode]`)),C1=null,w1=[`방어보행 3원칙: 횡단보도 앞에서는 "서다 · 보다 · 걷다"를 꼭 지켜요!`,`파란불로 바뀌어도 1초 멈춰 좌우에서 오는 차가 멈췄는지 확인해요!`,`횡단보도를 건널 때는 오른쪽(우측통행)으로, 오른손을 높이 들고 건너요!`,`초록불이 깜빡이기 시작하면 무리하게 건너지 말고 다음 신호를 기다려요!`,`상가·아파트 주차장 출입구에서는 차가 나올 수 있어 잠시 멈춰 살펴요!`,`길가에 주정차된 큰 차 뒤나 사이는 사각지대! 한 걸음 안쪽으로 떨어져 걸어요!`,`걸을 때 스마트폰을 보며 걸으면 앞을 못 봐 위험해요. 스마트폰은 주머니에!`,`비 오는 날에는 시야를 가리지 않는 투명 우산과 밝은 옷을 챙겨요!`,`골목길 모퉁이에서는 차나 킥보드가 갑자기 나올 수 있어 일단 멈춰 살펴요!`],T1={ball:`통통! 농구공에 걸렸어요!`,sprinkler:`물벼락! 신발이 미끄러워져요!`,W:`물웅덩이는 미끄러워요! 신발 조심!`,robot:`삐빅! 배달 로봇에 부딪혔어요!`,dog:`강아지가 지나가요! 잠시 양보해요`,bike:`좁은 길에선 자전거에 양보해요!`,scooter:`킥보드에 길을 내어 주세요!`,smombie:`걸을 땐 스마트폰을 주머니에! 앞을 보고 걸어요!`,V:`주정차 차량 사각지대! 한 걸음 안쪽으로 떨어져 걸어요!`,car:`주차장 입구에선 꼭 멈춰서 살피세요!`,crosswalkCar:`파란불로 바뀌면 좌우 살펴보고 건너요!`,G:`안전 차단바 아래로 숙여서(C) 지나가요!`,U:`낮은 천막 아래로 숙여서(C) 지나가요!`,D:`택배 상자에 걸렸어요!`,P:`화분에 부딪혔어요!`,S:`상가 입간판에 부딪혔어요!`,K:`세워둔 킥보드에 걸렸어요!`,L:`볼라드에 부딪혔어요!`,A:`안내판에 부딪혔어요!`,M:`학교 복도 물걸레 조심! 앞을 보며 가요!`,T:`복도 준비물 수레 조심! 천천히 피해요!`},E1=pd.id,D1=`normal`,O1=`clear`,k1=`daily`;try{let e=new URLSearchParams(location.search);E1=e.get(`route`)||localStorage.dongtanSelectedRoute||pd.id;let t=e.get(`difficulty`)||localStorage.dongtanDifficulty;(t===`hard`||t===`normal`)&&(D1=t);let n=e.get(`weather`)||localStorage.dongtanWeather;(n===`rain`||n===`clear`)&&(O1=n);let r=e.get(`mode`)||localStorage.dongtanCourseMode;(r===`daily`||r===`standard`||r===`random`)&&(k1=r)}catch{}var A1=document.querySelector(`#courseModePicker [data-course-mode="daily"]`);A1&&(A1.textContent=`오늘의 코스 (${Qf()})`);var Q=hd(E1),j1=vd(Q),M1=null,N1=`menu`,$=xh(Q,null,null,{difficulty:D1,courseMode:k1,weather:O1}),P1=!1,F1=0,I1=0,L1=performance.now(),R1=0,z1=0,B1=0,V1=0,H1=0,U1=0,W1=null,G1=C_(Q),K1=null,q1=0,J1=Math.floor(Math.random()*12),Y1=0,X1=!1,Z1=null;try{P1=localStorage.dongtanMute===`1`}catch{}function Q1(){F1=y_(Q,D1,k1),W1=x_(Q,D1,k1)}function $1(){let e=Z(`quizBtn`);e&&(e.dataset.armed=String(q1>0),e.textContent=q1>0?`⚡ 번개 5개 풀부스트 준비 완료!`:`🛡️ 안전 O/X 퀴즈 (풀부스트 ⚡)`)}function e0(e){if(m1.has(e.id))return m1.get(e.id);let t=new On,n=vd(e),r=Cm(t,e);R_(t,e.branches,n.point,n.tangent);let i=J_(t,e),a=new On,o=new On;t.add(a,o);let s=zg(a,e),c=Xm(e.character.id),l=Xm(e.character.id,{ghost:!0});l.group.visible=!1;let u=zh(o,n,c),d=Mg(1.19,.83),f=Mg(.98,.7);f.visible=!1,t.add(c.group,d,l.group,f);let p={group:t,path:n,world:r,crossings:i,courseGroup:a,matesGroup:o,route:s,runner:c,ghostRunner:l,schoolmates:u,feet:d,ghostFeet:f,endings:s1(t,n,e,c,d)};return m1.set(e.id,p),p}var t0=0,n0=0,r0=0;function i0(){let e=c1.clientWidth||innerWidth,t=c1.clientHeight||innerHeight,n=l1.matches,r=Math.min(devicePixelRatio,n?1.35:1.6,Math.sqrt((n?95e4:3e6)/(e*t)));(e!==t0||t!==n0||r!==r0)&&(t0=e,n0=t,r0=r,d1.aspect=e/t,f1.setPixelRatio(r),f1.setSize(e,t,!1),d1.updateProjectionMatrix(),M1&&U0(0))}window.addEventListener(`resize`,i0),window.visualViewport?.addEventListener(`resize`,i0),i0();var a0=[],o0=new No(.075),s0=new li({color:0xffe443}),c0=new li({color:0xfff6cd}),l0=new li({color:0xff5229}),u0=new li({color:3467263}),d0=new li({color:5173397});for(let e=0;e<90;e++){let e=new W(o0,s0);e.visible=!1,u1.add(e),a0.push({m:e,vel:new H,life:0})}function f0(e,t,n,r,i,a=$.branch){for(let o=0;o<r;o++){let r=a0.find(e=>!e.m.visible);if(!r)return;r.life=.24+Math.random()*.33,r.m.position.copy(j1.point(n,e,t,a)),r.m.material=i[o%i.length],r.m.visible=!0,r.m.scale.setScalar(1),r.vel.set((Math.random()-.5)*6,Math.random()*4.4,(Math.random()-.5)*6)}}function p0(e){for(let t of a0)t.m.visible&&(t.life-=e,t.m.visible=t.life>0,t.m.position.addScaledVector(t.vel,e),t.vel.y-=11*e,t.m.rotation.x+=e*8,t.m.rotation.z+=e*12,t.m.scale.setScalar(Math.min(1,t.life*3.8)))}function m0(e){X1=!!e&&(N1===`win`||N1===`lose`),X1?(document.body.dataset.endingView=`full`,Z(`panel`).open&&Z(`panel`).close(),Z(`endingBar`).hidden=!1):(delete document.body.dataset.endingView,Z(`endingBar`).hidden=!0,N1!==`win`&&N1!==`lose`||Z(`panel`).open||Z(`panel`).showModal()),M1&&U0(0)}function h0(e){N1=e,_1.clear(),C1=null,R0(new Set),document.body.dataset.mode=e,Z(`menu`).hidden=Z(`help`).hidden=e!==`menu`,Z(`hud`).hidden=Z(`pause`).hidden=e!==`run`&&e!==`pause`,Z(`effects`).className=``,e!==`win`&&e!==`lose`&&(X1=!1,Z1=null,delete document.body.dataset.endingView,Z(`endingBar`).hidden=!0,m_.ending(null),d1.view?.enabled&&d1.clearViewOffset(),M1&&(M1.endings.hide(),M1.courseGroup.visible=!0,M1.matesGroup.visible=!0)),m_.play(e===`run`)}function g0(){return typeof window.__DONGTAN_SEED__==`number`?window.__DONGTAN_SEED__:$f(k1)}function _0(e=null,t=0){let n=M1.route.reset(e,D1,O1);M1.schoolmates.reset(),M1.endings.hide(),M1.courseGroup.visible=!0,M1.matesGroup.visible=!0,Y1=0,d1.view?.enabled&&d1.clearViewOffset();let r=rp(Q,e);M1.world.setClassroomPlan?.(r),$=xh(Q,n,r,{difficulty:D1,courseMode:k1,weather:O1,startingCharge:t}),p1.setWeather(O1,!1),G1=C_(Q),G1.record($,!0),K1=null,M1.ghostRunner.group.visible=!1,M1.ghostFeet.visible=!1,Z(`hud`).dataset.classroomSlot=String(r.targetSlot),Z(`hud`).dataset.classroomSide=String(r.targetSide),Z(`hud`).dataset.classroomRow=String(r.slot.row),Z(`hud`).dataset.classroomS=String((Q.gate??Q.finish-88)+r.slot.offsetS),Z(`hud`).dataset.difficulty=D1,Z(`hud`).dataset.courseMode=k1,Z(`hud`).dataset.weather=O1,B1=0,V1=0,H1=0,U1=0,R1=0,z1=0;for(let e of a0)e.m.visible=!1;Z(`toast`).hidden=!0,L1=performance.now()}function v0(){for(let e of b1)e.setAttribute(`aria-pressed`,String(e.dataset.difficulty===D1));for(let e of x1)e.setAttribute(`aria-pressed`,String(e.dataset.weather===O1));for(let e of S1)e.setAttribute(`aria-pressed`,String(e.dataset.courseMode===k1));let e=ph(Q,D1),t=O1===`rain`?` · 🌧️`:``;Z(`routeDest`).textContent=`동탄초 `+(Q.classroom?.room??``)+` · ${e}초${t}`,$1()}function y0(e,t=!1){let n=hd(e);M1&&u1.remove(M1.group),Q=n,j1=vd(Q),M1=e0(Q),u1.add(M1.group),Q1(),Z(`routeOrigin`).textContent=Q.fullName,Z(`hud`).dataset.route=Q.id,Z(`hud`).dataset.finish=String(Q.finish);for(let e of y1)e.setAttribute(`aria-pressed`,String(e.dataset.route===Q.id));v0();try{localStorage.dongtanSelectedRoute=Q.id}catch{}_0(),H0(),U0(0),t&&m_.fx(`tap`)}for(let e of y1)e.onclick=()=>{N1===`menu`&&(m_.unlock(),y0(e.dataset.route,!0))};for(let e of b1)e.onclick=()=>{if(N1===`menu`){m_.unlock(),D1=e.dataset.difficulty;try{localStorage.dongtanDifficulty=D1}catch{}Q1(),v0(),_0(),H0(),U0(0),m_.fx(`tap`)}};for(let e of x1)e.onclick=()=>{if(N1===`menu`){m_.unlock(),O1=e.dataset.weather;try{localStorage.dongtanWeather=O1}catch{}v0(),_0(),H0(),U0(0),m_.fx(`tap`)}};for(let e of S1)e.onclick=()=>{if(N1===`menu`){m_.unlock(),k1=e.dataset.courseMode;try{localStorage.dongtanCourseMode=k1}catch{}Q1(),v0(),m_.fx(`tap`)}};function b0(e,t=.95,n=`normal`,r=1){if(R1>0&&r<z1)return;let i=Z(`toast`);i.textContent=e,i.dataset.tone=n,i.hidden=!1,R1=t,z1=r}function x0(e,t){switch(e!==`impact`&&e!==`hit`&&e!==`route`&&e!==`cornerMiss`&&m_.fx(e),e){case`pickup`:f0($.x,$.y+.76,$.s,7,[s0,c0]);break;case`umbrella`:U1=.6,p1.setWeather($.weather,!0),f0($.x,$.y+1.15,$.s,18,[u0,s0,c0]),b0(`☂️ 투명 우산 착용! 시야 확보 · 미끄럼 감소!`,1.8,`safety`,3);break;case`boost`:b0(`번개 부스트! ⚡`,.85,`combo`,2),f0($.x,$.y+.8,$.s,21,[s0,c0,u0]);break;case`slide`:f0($.x,.08,$.s,6,[c0,u0]);break;case`nearMiss`:f0($.x,$.y+.55,$.s,6,[u0,s0]),t?.kind===`slide`?b0(`나이스 슬라이딩! +콤보`,.75,`combo`,1):b0(`아슬아슬 회피! +콤보`,.65,`combo`,0);break;case`greet`:f0($.x,$.y+1,$.s,11,[s0,d0,c0]),b0(`안녕! 친구 파워 ⚡×2 스피드 UP!`,.9,`safety`,1);break;case`safetyCheck`:U1=.55,f0($.x,$.y+1.1,$.s,14,[d0,s0,c0]),b0({driveway:`주차장 앞 일시정지 성공! 🛡️ (+번개)`,crosswalk:`좌우 확인 완료! 안전하게 건너요 ✋ (+번개)`,rightWalk:`횡단보도 우측통행 성공! ➡️ (+번개)`,blindSpot:`차량 사각지대 안전 회피! 🛡️ (+번개)`,corner:`모퉁이 일단 멈춤 성공! 👣 (+번개×2)`}[t?.kind]||`방어보행 성공! 🛡️`,1.45,`safety`,3);break;case`cornerMiss`:b0(`골목 모퉁이에선 일단 멈춰 좌우를 살펴요!`,1.5,`warn`,2);break;case`unsafeCross`:f0($.x,$.y+.65,$.s,18,[l0,s0]),b0(`💥 파란불 직후 차량 충돌! 5초간 넘어졌어요! 좌우 살펴요!`,2.6,`warn`,5);break;case`hit`:if(t.kind===`crosswalkCar`)break;if(t.kind===`car`){m_.fx(`knockdown`),f0($.x,$.y+.55,$.s,16,[l0,s0]),b0(`💥 주차장 차량과 충돌! 5초 후 일어납니다!`,2.6,`warn`,5);break}Vf(t.kind)||f0($.x,$.y+.42,$.s,9,[c0,s0]);let e=t.kind===`V`||t.kind===`smombie`;b0(T1[t.kind]||`앗! 속도 감소`,e?1.85:1.05,e?`warn`:`normal`,e?3:2);break;case`impact`:{M1.route.impact(t);let{obstacle:e,boosted:n,index:r,pose:i}=t;if(m_.impact(e.kind,n),r===null&&!Vf(e.kind)){let t=i?.y??(e.kind===`C`?.36:.63);f0(i?.x??e.x,t,e.s,n?18:10,[c0,s0,l0],e.branch)}break}case`route`:m_.fx(`tap`),t?.shortcut&&b0(t.name+` · 좁지만 빨라요 ⚡`,1.05,`combo`,1);break;case`jump`:f0($.x,.05,$.s,5,[c0]);break;case`gate`:b0(`교문 통과! `+(t?.room??`교실`)+`을 찾아요!`,1.55,`safety`,2),f0($.x,$.y+1.1,$.s,14,[s0,c0,u0]);break;case`hallway`:b0(`1층 복도! 6개 교실 중 `+(t?.room??`내 반`)+`을 찾아요!`,1.85,`normal`,2);break;case`wrongDoor`:t.missedPast?b0(`앗! `+t.room+`을 지나쳤어요! 복도 앞에서 다시 찾아요!`,1.85,`warn`,4):t.center?b0(`기둥에 부딪혔어요! `+t.room+` 문으로 들어가요!`,1.45,`warn`,3):b0(`어? 여긴 `+(t.enteredRoom??t.otherRoom)+`! 내 반은 `+t.room+`!`,1.6,`warn`,3),f0($.x,$.y+.72,$.s+.6,10,[c0,l0])}}function S0(){m_.mute(P1),Z(`sound`).querySelector(`use`).setAttribute(`href`,P1?`#silent`:`#speaker`),Z(`sound`).setAttribute(`aria-label`,P1?`소리 켜기`:`소리 끄기`);try{localStorage.dongtanMute=P1?`1`:`0`}catch{}}S0(),Z(`sound`).onclick=()=>{m_.unlock(),P1=!P1,S0(),m_.fx(`tap`),Z(`sound`).blur()};function C0(){m_.unlock(),Z(`panel`).close(),document.querySelectorAll(`.confetti`).forEach(e=>e.remove()),Q1();let e=q1;q1=0,$1(),_0(g0(),e),h0(`run`),m_.fx(`start`);let t=$.duration;e>=5?(m_.fx(`boost`),f0($.x,$.y+.8,$.s,21,[s0,c0,u0]),b0(O1===`rain`?`⚡ 번개 5개 풀부스트 출발! 비 오는 날 투명 우산(☂️)도 챙겨요!`:`⚡ 안전 퀴즈 보너스! 번개 5개 풀부스트로 출발!`,1.85,`combo`,3)):O1===`rain`?b0(`🌧️ 비 오는 날! 투명 우산(☂️)을 챙겨 시야를 확보해요!`,2,`safety`,2):e>0?b0(`⚡ 안전 퀴즈 보너스 +${e}번개로 출발!`,1.6,`safety`,2):b0(`${D1===`hard`?`🔥 지각 직전! `:``}${t}초 안에 ${Q.classroom?.room??`교실`}으로!`,1.45,`normal`,2),H0()}Z(`start`).onclick=C0;function w0(){m_.unlock();let e=D_(J1++),t=`<div class="quiz-box">Q. ${e.q}</div><div class="quiz-actions"><button type="button" class="quiz-ox yes" data-answer="true">⭕ O</button><button type="button" class="quiz-ox no" data-answer="false">❌ X</button></div><div id="quizFeedback"></div>`,n=()=>{(N1===`win`||N1===`lose`)&&Z1?Z1():j0()};A0(`🛡️ 등교 안전 O/X 퀴즈`,t,`닫기`,n,!1,!0),Z(`closePanel`).onclick=n;let r=Array.from(Z(`info`).querySelectorAll(`.quiz-ox`));for(let t of r)t.onclick=()=>{let n=t.dataset.answer===`true`===e.a;for(let e of r)e.disabled=!0;m_.fx(n?`quizWin`:`quizWrong`),n&&(q1=5,$1());let i=Z(`quizFeedback`);i.innerHTML=`<div class="quiz-result ${n?`ok`:`no`}"><b>${n?`정답이에요! ⚡ 번개 5개 풀부스트 출발 획득!`:`아쉬워요! 다시 기억해 두어요 💡`}</b>${e.explain}</div>`,Z(`confirm`).textContent=n?`⚡ 번개 5개 풀부스트로 바로 달리기!`:`알겠어요 · 달리기`,Z(`confirm`).onclick=C0}}Z(`quizBtn`).onclick=w0;var T0=(e,t)=>`<div class="row"><span>`+e+`</span><b>`+t+`</b></div>`,E0=e=>e.toFixed(2)+`초`,D0=`<p>출발 지점, 난이도, 날씨를 고른 뒤 <strong>제한 시간</strong> 안에 동탄초등학교 1층 복도의 <strong>6개 교실 중 자기 반</strong>을 찾아 들어가세요!</p>`+T0(`좌우 이동`,`← → 또는 A D`)+T0(`점프 / 숙이기`,`Space / C (Ctrl)`)+T0(`정지 · 감속 / 갈림길`,`↓ (S) 길게 / Q · E`)+`<p><strong>🛡️ 초등 교통안전 수칙</strong><br>· <strong>차량 충돌 주의</strong>: 차와 부딪히면 크게 넘어져 일어나는 데 <strong>5초</strong>가 걸려요!<br>· <strong>파란불 직후 1초 멈춤</strong>: 좌우를 살피고 오른손을 들어 <strong>우측통행(→)</strong>으로 건너요.<br>· <strong>주정차 사각지대 & 골목 모퉁이</strong>: 정차 차량에서 한 걸음 떨어지고, 노란 발자국에서 잠깐 멈춰 살펴요.<br>· <strong>비 오는 날 & 스마트폰</strong>: 투명 우산(☂️)을 챙기고, 스마트폰 보행자를 피해 안전하게 달려요!</p><p><strong>⚡ 기록 단축 팁</strong><br>무충돌 콤보로 속도를 높이고, 번개 5개를 모으면 <strong>자동 부스트</strong>로 더 빨리 달립니다(부스트 중에도 장애물은 피해야 해요!). 친구 인사(번개 +2)·안전 확인·안전 O/X 퀴즈로 번개를 빠르게 채워 보세요!</p>`,O0={shinmiju:{main:`M302 48L302 108L186 122L222 214L244 214`,detours:[`M196 144Q216 168 206 184`,`M213 190Q232 199 221 212`],start:[302,48],caption:`큰길 · 공원 산책길 · 신미주 상가길 → 3학년 2반 (744m)`},thesharp:{main:`M280 318L204 314L218 228L244 214`,detours:[`M211 296Q238 274 218 250`,`M216 244Q198 232 219 220`],start:[280,318],caption:`오산리천2교 · 오산리천 산책길 · 더샵 상가길 → 3학년 4반 (564m)`},eileen:{main:`M56 206L56 154L196 154L222 214L244 214`,detours:[`M76 154Q102 172 126 154`,`M208 182Q230 198 221 212`],start:[56,206],caption:`에일린의뜰 · 동부대로 보행육교 · 신미주 상가길 → 3학년 1반 (740m)`}};function k0(){let e=O0[Q.id],t=fd.filter(e=>e.id!==Q.id).map(e=>`<path d="`+O0[e.id].main+`" stroke="#6e8db3" stroke-width="3.2" stroke-dasharray="6 5" fill="none"/><circle cx="`+O0[e.id].start[0]+`" cy="`+O0[e.id].start[1]+`" r="5.5" stroke="white" stroke-width="2" fill="#6e8db3"/>`).join(``),n=e.detours.map((e,t)=>`<path d="`+e+`" stroke="`+[`#26885a`,`#bb6942`][t]+`" stroke-width="3.6" fill="none"/>`).join(``);return`<svg class="plan" viewBox="0 0 360 365" style="stroke:none;font-size:13px;fill:#173252"><rect width="360" height="365" rx="18" fill="#e5ecf5"/><path d="M210 112h82v82h-82zM236 196h52v46h-52z" fill="#c5e9be"/><path d="M72 104h60v44H72zM148 104h40v44h-40z" fill="#f7e2b5"/><path d="M294 236L242 290L210 365" stroke="#8fd0eb" stroke-width="14" fill="none"/><path d="M294 236L242 290L210 365" stroke="#c5e9be" stroke-width="26" opacity="0.45" fill="none"/><path d="M138 0v365M302 0v365M0 310l360 12M56 312V104l246-24M186 96l36 122-18 98" stroke="white" stroke-width="11" fill="none"/><path d="M138 0v365" stroke="#f5cfa0" stroke-width="8" fill="none"/><rect x="125" y="146" width="26" height="16" rx="4" fill="#da7a68"/>`+t+`<path d="`+e.main+`" stroke="white" stroke-width="9.5" fill="none"/><path d="`+e.main+`" stroke="#267bdd" stroke-width="4.5" fill="none"/>`+n+`<circle cx="`+e.start[0]+`" cy="`+e.start[1]+`" r="7.5" stroke="white" stroke-width="3" fill="#267bdd"/><circle cx="244" cy="214" r="7.5" stroke="white" stroke-width="3" fill="#ff5843"/><text x="195" y="45" font-weight="700">신미주 정류장</text><text x="14" y="226" font-weight="700">에일린의뜰</text><text x="184" y="346" font-weight="700">더샵·행복주택 정류장</text><text x="82" y="130" font-size="11.5">이산고</text><text x="152" y="130" font-size="11.5">이산중</text><text x="116" y="175" font-size="11" fill="#a84333" font-weight="700">보행육교</text><text x="234" y="254" font-size="11" fill="#1f6f8f">오산리천</text><text x="255" y="218" font-weight="700" fill="#c93827">동탄초</text><text x="318" y="32" font-size="12">북 ↑</text></svg><p><strong>`+Q.fullName+`</strong><br>`+e.caption+`</p><small>2026년 9월 카카오맵 로드뷰를 참고해 재구성한 게임 코스입니다.<br><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a></small>`}function A0(e,t,n,r,i=!1,a=!0){let o=Z(`panel`);o.querySelector(`h2`).textContent=e,Z(`info`).innerHTML=t,Z(`back`).hidden=!i,Z(`closePanel`).hidden=!a,Z(`closePanel`).onclick=j0,Z(`confirm`).textContent=n,Z(`confirm`).onclick=r,o.showModal(),Z(`confirm`).focus({preventScroll:!0}),o.scrollTop=0}function j0(){N1!==`win`&&N1!==`lose`&&(Z(`panel`).close(),N1===`pause`&&(m_.unlock(),L1=performance.now(),h0(`run`)))}Z(`closePanel`).onclick=j0,Z(`panel`).oncancel=e=>{e.preventDefault(),j0()},Z(`back`).onclick=()=>{Z(`panel`).close(),h0(`menu`),Q1(),_0(),U0(0)},Z(`showResultBtn`).onclick=()=>m0(!1),Z(`endingRetryBtn`).onclick=C0,Z(`endingHomeBtn`).onclick=Z(`back`).onclick,Z(`help`).onclick=()=>A0(`게임 방법`,D0,`알겠어요`,j0),Z(`viewMap`).onclick=()=>A0(`등굣길 코스`,k0(),`닫기`,j0);function M0(){N1===`run`&&(h0(`pause`),A0(`일시 정지`,T0(`출발 지점`,Q.name)+(Q.classroom?T0(`목표 교실`,`동탄초 `+Q.classroom.room):``)+T0(`남은 거리`,Math.ceil(Cd($))+`m`)+T0(`남은 시간`,Math.ceil($.duration-$.time)+`초`)+T0(`현재 콤보 / 안전 확인`,`x${$.combo} / ${$.safetyChecks}회`)+`<small>번개 5개를 모으면 자동으로 번개 부스트가 발동돼요!</small>`,`계속 달리기`,j0,!0))}Z(`pause`).onclick=M0;function N0(){return`${D1===`hard`?`지각 직전 🔥`:`보통`}${O1===`rain`?` · 🌧️ 비`:``} · ${k1===`daily`?`오늘의 코스 (${Qf()})`:k1===`standard`?`표준 타임어택`:`랜덤 코스`}`}function P0(e){Y1=0,h0(e),p1.setWeather(`clear`,!1),M1.courseGroup.visible=!1,M1.matesGroup.visible=!1,M1.ghostRunner.group.visible=!1,M1.ghostFeet.visible=!1,m_.fx(e),m_.ending(e);let t=e===`win`,n=F1,r=t&&(!F1||$.time<F1);r&&(G1.record($,!0),F1=$.time,b_(Q,D1,k1,F1),S_(Q,D1,k1,G1.exportTrace()),W1=G1.exportTrace());let i=Q.classroom?.room??`교실`,a=t?yh($):null,o=w1[(Math.floor($.time*10)+$.hits+$.safetyChecks)%w1.length],s=t&&n&&r?` (-${(n-$.time).toFixed(2)}초 단축!)`:``,c=$.unsafeCrossings>0,l=c?`⚠️ 파란불 직후 차량 주의 ${$.unsafeCrossings}회`:$.safetyChecks>0?`🛡️ 방어보행 모범생! (안전 확인 ${$.safetyChecks}회)`:`🛡️ 안전 등교 완료!`,u=[];$.rightWalks>0&&u.push(`우측통행 ${$.rightWalks}회`),$.cornersChecked>0&&u.push(`모퉁이 멈춤 ${$.cornersChecked}회`),$.blindSpotsCleared>0&&u.push(`사각지대 회피 ${$.blindSpotsCleared}회`),$.hasUmbrella&&u.push(`투명 우산 ☂️`);let d=c?`파란불로 바뀌어도 1초 멈춰 좌우를 살핀 뒤 건너요!`:u.length?u.join(` · `):`횡단보도와 주차장 앞에서 안전하게 주변을 살폈어요.`,f=t?`<div class="ending-caption win"><span>🎉 친구들과 ${i}에서 신나게 춤추는 중!</span><button type="button" class="stage-toggle-btn" id="watchSceneBtn">🎬 크게 보기</button></div>`:`<div class="ending-caption lose"><span>💢 선생님께 끌려가 복도에서 혼나는 중...</span><button type="button" class="stage-toggle-btn" id="watchSceneBtn">🎬 크게 보기</button></div>`,p=t?`<div class="grade-banner"><span class="grade-letter ${a.grade}">${a.grade}</span><div class="grade-meta"><b>${a.title}</b><small>${N0()}</small></div></div>`:``,m=$.gateTime==null?``:T0(`정문 / 복도 랩타임`,`${E0($.gateTime)} / ${$.hallwayTime?E0($.hallwayTime):`-`}`),h=f+p+(t?`<p>종이 울리기 <strong>`+Math.max(.01,$.duration-$.time).toFixed(2)+`초</strong> 전에 <strong>`+i+`</strong>에 도착했어요!</p>`:`<p>`+i+`까지 <strong>`+Math.ceil(Cd($))+`m</strong> 남았어요.<br>콤보를 유지하고 번개와 지름길을 활용해 보세요.</p>`)+T0(`코스`,Q.name+` (`+Q.character.name+`) → `+i)+T0(t?`완주 시간`:`달린 거리`,t?E0($.time)+s:Math.floor($.distance)+`m`)+(F1?T0(r?`새 최고 기록! (고스트 저장)`:`최고 기록`,E0(F1)):``)+m+T0(`최대 콤보 / 니어미스`,`x${$.maxCombo} / ${$.nearMisses}회`)+T0(`친구 인사 / 부스트 / 주춤`,`${$.friendsGreeted}명 / ${$.boosts}회 / ${$.hits}회`)+($.routeHistory.length?T0(`선택한 길`,$.routeHistory.join(` → `)):``)+`<div class="safety-card${c?` warn`:``}"><b>${l}</b>${d}<span class="safety-tip">💡 ${o}</span><button type="button" class="quiz-inline-btn" id="postQuizBtn">🛡️ 안전 O/X 퀴즈 풀고 번개 5개 풀부스트로 다시 달리기!</button></div>`,g=()=>{A0(t?`등교 성공!`:`지각이다!`,h,`다시 달리기`,C0,!0,!1);let e=Z(`postQuizBtn`);e&&(e.onclick=w0);let n=Z(`watchSceneBtn`);n&&(n.onclick=()=>m0(!0))};if(Z1=g,t)for(let e=0;e<46;e++){let t=document.createElement(`i`);t.className=`confetti`,t.style.left=Math.random()*100+`%`,t.style.background=[`#ffa012`,`#f56e4e`,`#35bcff`,`#78cc6a`][e%4],t.style.animationDelay=Math.random()*.78+`s`,t.onanimationend=()=>t.remove(),Z(`panel`).append(t)}g(),U0(0)}function F0(e){N1===`run`&&Th($,e)&&m_.fx(`tap`)}Z(`choiceMain`).onclick=()=>F0(!1),Z(`choiceAlt`).onclick=()=>F0(!0);var I0={Space:`jump`,ArrowUp:`jump`,KeyW:`jump`,ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`,ArrowDown:`brake`,KeyS:`brake`,ShiftLeft:`brake`,KeyC:`slide`,KeyX:`slide`,ControlLeft:`slide`,ControlRight:`slide`};function L0(e,t){t===`jump`?$.jumpQueue=.16:t===`slide`?vh($):_1.set(e,t)}function R0(e){for(let t of v1){let n=String(e.has(t.dataset.action));t.dataset.pressed!==n&&(t.dataset.pressed=n),t.dataset.action===`brake`&&t.getAttribute(`aria-pressed`)!==n&&t.setAttribute(`aria-pressed`,n)}}window.addEventListener(`keydown`,e=>{if(Z(`panel`).open)e.code===`KeyP`&&N1===`pause`&&!e.repeat&&j0();else{if(N1===`menu`){if(!e.repeat&&[`Digit1`,`Digit2`,`Digit3`].includes(e.code)){let t=fd[Number(e.code.slice(-1))-1];t&&(m_.unlock(),y0(t.id,!0));return}if((e.code===`Enter`||e.code===`Space`)&&!e.target.closest(`button`)){e.preventDefault(),C0();return}}N1===`run`&&(I0[e.code]&&(e.preventDefault(),e.repeat||L0(e.code,I0[e.code])),e.repeat||((e.code===`Escape`||e.code===`KeyP`)&&(e.preventDefault(),M0()),(e.code===`KeyQ`||e.code===`KeyE`)&&F0(e.code===`KeyE`)))}}),window.addEventListener(`keyup`,e=>_1.delete(e.code));var z0=e=>e===`left`||e===`right`;for(let e of v1)e.onpointerdown=t=>{N1===`run`&&t.button===0&&(t.preventDefault(),e.setPointerCapture(t.pointerId),L0(t.pointerId,e.dataset.action))},z0(e.dataset.action)&&(e.onpointermove=e=>{if(N1!==`run`||!_1.has(e.pointerId)||e.pointerType===`mouse`)return;let t=document.elementFromPoint(e.clientX,e.clientY)?.closest(`button`)?.dataset.action;z0(t)&&_1.set(e.pointerId,t)}),e.onpointerup=e.onpointercancel=e.onlostpointercapture=e=>_1.delete(e.pointerId),e.onclick=t=>{if(t.detail===0&&N1===`run`){let t=e.dataset.action;(t===`jump`||t===`slide`)&&L0(`button`,t)}};c1.onpointerdown=e=>{N1!==`run`||C1||e.button!==0||(C1={id:e.pointerId,x:e.clientX,y:e.clientY,axis:null},c1.setPointerCapture(e.pointerId))},c1.onpointermove=e=>{if(N1!==`run`||$.knockdown>0||C1?.id!==e.pointerId)return;let t=e.clientY-C1.y,n=e.clientX-C1.x;if(!C1.axis){if(Math.max(Math.abs(n),Math.abs(t))<18)return;C1.axis=Math.abs(n)>=Math.abs(t)?`horizontal`:`vertical`,C1.axis===`vertical`&&L0(e.pointerId,t<0?`jump`:`slide`)}if(C1.axis===`horizontal`){let t=mh($);$.x=h1($.x+n/t0*8,-t,t),C1.x=e.clientX,$.lean=Math.sign(n)*.75}},c1.onpointerup=c1.onpointercancel=c1.onlostpointercapture=e=>{C1?.id===e.pointerId&&(C1=null),_1.delete(e.pointerId)};for(let e of[c1,Z(`mobile`)])e.addEventListener(`contextmenu`,e=>e.preventDefault());document.addEventListener(`visibilitychange`,()=>{document.hidden&&M0()}),window.addEventListener(`blur`,M0);function B0(){let e=Sh($),t=Q.branches.find(e=>e.id===$.branch),n=ef($.s,$.branch,Q.signals),r=n?null:Ch($),i=!!(Q.hallway&&Q.classroom&&$.s>=Q.hallway.entry);if(Z(`junction`).hidden=!e,Z(`routeName`).hidden=!t&&!i,t?Z(`routeName`).textContent=t.name+` (지름길 ⚡)`:i&&(Z(`routeName`).textContent=`🚪 6개 교실 중 찾기 · `+Q.classroom.room),e){let t=wh($,e);Z(`choiceTitle`).textContent=`갈림길까지 `+Math.max(1,Math.ceil(e.start-$.s))+`m`,Z(`choiceMain`).querySelector(`b`).textContent=e.main,Z(`choiceMain`).querySelector(`small`).textContent=e.mainHint??`넓고 안전`,Z(`choiceAlt`).querySelector(`b`).textContent=e.name,Z(`choiceAlt`).querySelector(`small`).textContent=e.altHint??`좁지만 빠름 ⚡`,Z(`choiceMain`).setAttribute(`aria-pressed`,$.choice===`main`||!$.choice&&!t),Z(`choiceAlt`).setAttribute(`aria-pressed`,$.choice===e.id||!$.choice&&t)}let a=!!(t?.driveway&&$.s>t.driveway.start&&$.s<t.driveway.end),o=!!(a||n&&n.clear>=$.s||r);if(Z(`signal`).hidden=!o,a)Z(`signal`).dataset.state=`yellow`,Z(`signalLabel`).textContent=`주차장 입구`,Z(`signalHint`).textContent=`일시정지 · 양보 시 +번개`;else if(n&&n.clear>=$.s){let{state:e,seconds:t,caution:r}=$d($.time,n);r?(Z(`signal`).dataset.state=`caution`,Z(`signalLabel`).textContent=`파란불 · 좌우 살펴요!`,Z(`signalHint`).textContent=`차량 확인 (↓ 잠깐 정지)`):e===`green`?(Z(`signal`).dataset.state=`green`,Z(`signalLabel`).textContent=`파란불 · 손 들고 우측통행 ✋➡️`,Z(`signalHint`).textContent=n.label):e===`yellow`?(Z(`signal`).dataset.state=`yellow`,Z(`signalLabel`).textContent=`깜빡임 · 멈춰요!`,Z(`signalHint`).textContent=`다음 신호 대기 (`+Math.ceil(t)+`초)`):(Z(`signal`).dataset.state=`red`,Z(`signalLabel`).textContent=`잠시 정지`,Z(`signalHint`).textContent=t<=1.2?`곧 파란불 · 좌우 살필 준비!`:`파란불까지 `+Math.ceil(t)+`초`)}else r&&(Z(`signal`).dataset.state=`yellow`,Z(`signalLabel`).textContent=r.label+` · 일단 멈춤`,Z(`signalHint`).textContent=`노란 발자국에서 잠깐 감속(↓)`);Z(`hud`).dataset.branch=$.branch??`main`}function V0(e){for(let[t,n]of Q.places)if(e<t)return n;return`동탄초등학교`}function H0(){let e=Math.ceil($.duration-$.time);B0(),Z(`clock`).textContent=`0`+Math.floor(e/60)+`:`+String(e%60).padStart(2,`0`),Z(`time`).classList.toggle(`warn`,e<=10),Z(`place`).textContent=V0($.s),Z(`meter`).textContent=Math.ceil(Cd($))+`m 남음`,Z(`track`).firstChild.style.transform=`scaleX(`+$.s/Q.finish+`)`;let t=Z(`ghostPin`);K1&&N1===`run`?(t.hidden=!1,t.style.left=h1(K1.s/Q.finish*100,0,100)+`%`):t.hidden=!0;for(let e=0;e<5;e++)Z(`segments`).children[e].classList.toggle(`on`,$.boost>0||e<$.charge);let n=fh($.combo),r=W1&&N1===`run`?T_(W1,$.s,$.time):null,i=$.combo>=3,a=r!==null;Z(`pacePill`).hidden=!i&&!a,Z(`comboText`).textContent=i?`x${$.combo} ${n.label}`:``,Z(`comboText`).hidden=!i;let o=Z(`ghostDelta`);if(o.hidden=!a,a&&(o.dataset.ahead=String(r<=0),o.textContent=`고스트 ${r<=0?``:`+`}${r.toFixed(1)}초`),Z(`effects`).className=$.knockdown>4.15||$.knockdown<=0&&$.stumble>.96?`hit`:U1>0?`safety`:$.boost>0?`boost`:$.slip>0?`wet`:``,$.knockdown>0){let e=Math.ceil($.knockdown);Z(`toast`).textContent=e<=1?`💦 영차... 거의 일어났어요! (1초)`:`💥 차와 충돌해 넘어졌어요! 일어나는 중... (${e}초)`,Z(`toast`).dataset.tone=`warn`,Z(`toast`).hidden=!1}else Z(`toast`).hidden=R1<=0}function U0(e){let{s:t,x:n,y:r}=$,{point:i,tangent:a}=j1,{runner:o,ghostRunner:s,feet:c,ghostFeet:l,route:u,crossings:d,world:f,endings:p,courseGroup:m,matesGroup:h}=M1;if(N1===`win`||N1===`lose`){if(m.visible=!1,h.visible=!1,s.group.visible=!1,l.visible=!1,p.draw(N1,Y1,$.classroomSlot,d1),!X1&&t0>0&&n0>0){if(t0>=760&&t0>n0*1.05){let e=Math.min(390,t0*.35)+20;d1.setViewOffset(t0,n0,e*.5,0,t0,n0)}else d1.setViewOffset(t0,n0,0,n0*.23,t0,n0)}else d1.view?.enabled&&d1.clearViewOffset();f(Q.finish,0);let e=np[$.classroomSlot]??np[5];p1.update(N1===`win`?(Q.gate??Q.finish-88)+e.offsetS:Q.gate+62,null,d1,j1,I1),f1.render(u1,d1);return}d1.view?.enabled&&d1.clearViewOffset();let g=N1===`menu`,_=Ot.smoothstep($.time,0,.67),v=h1((1-d1.aspect)*2,0,1);B1=g1(B1,Number($.boost>0),1-Math.exp(-e*7)),V1=g1(V1,Number($.slide>0),1-Math.exp(-e*14)),H1=g1(H1,Number($.knockdown>0),1-Math.exp(-e*7)),o.group.position.copy(i(t,n,.048+r,$.branch)),o.group.rotation.y=a(t,$.branch)-$.lean*.16;let y=M1.schoolmates.draw($);if(o.update(I1,$.speed,r,h1(($.stumble-.77)*1.8,0,1),$.lean,y,{slide:$.slide,knockdown:$.knockdown,knockdownDuration:5,lookingAround:$.lookingAround,raisingHand:$.raisingHand,hasUmbrella:$.hasUmbrella}),c.position.copy(i(t,n,.039,$.branch)),c.scale.setScalar($.knockdown>0?1.25:1-r*.28),N1===`run`&&W1){let e=w_(W1,$.time,Q);K1=e;let n=!!(e&&!e.finished&&e.s>t-10&&e.s<t+95);s.group.visible=n,l.visible=n,n&&(s.group.position.copy(i(e.s,e.x,.048+e.y,e.branch)),s.group.rotation.y=a(e.s,e.branch),s.update(I1,e.speed,e.y,0,0,null,{slide:e.slide?.5:0}),l.position.copy(i(e.s,e.x,.039,e.branch)),l.scale.setScalar(1-e.y*.28))}else K1=null,s.group.visible=!1,l.visible=!1;let b=a(t+_*1.55,$.branch),x=Q.hallway?.entry??Q.finish,S=Ot.smoothstep(t,x-3,x+4),C=g1(4.88,5.34,_)+v*.26-S*.95-H1*1.05,w=g1(1.62,2.83,_)-S*.44-V1*.42-H1*.52+r*.235+Math.sin(I1*14)*.019*_,T=Math.max(0,$.knockdown>0?$.knockdown-4.55:$.stumble-1.02)*.43;d1.position.copy(i(t,n*(.42+v*.29),w,$.branch)),d1.position.x+=Math.sin(b)*C+Math.sin(I1*51)*T,d1.position.z+=Math.cos(b)*C,d1.rotation.set(-g1(.069,.23,_)+S*.065+.028*v,b,-$.lean*.026,`YXZ`);let E=fh($.combo).level*.85;d1.fov=55+5.1*B1+E+v*6,d1.updateProjectionMatrix(),u.draw($,I1),d($),f(t,g?0:$.time),p1.update(t,$.branch,d1,j1,I1),f1.render(u1,d1)}function W0(e){if(N1===`menu`&&e-L1<30)return requestAnimationFrame(W0);let t=h1((e-L1)/1e3,0,.25);if(L1=e,N1===`run`){let e=new Set(_1.values());$.steering=Number(e.has(`right`))-Number(e.has(`left`)),$.braking=e.has(`brake`),R0(e),I1+=t,R1-=t,R1<=0&&(z1=0),U1=Math.max(0,U1-t);let n=t,r;for(;n>0&&!r;){let e=Math.min(n,1/90,$.duration-$.time);r=jh($,M1.route.objects,e,x0),M1.schoolmates.step($,x0),G1.record($),n-=e}$.boost>0&&f0($.x,.2+$.y,$.s-.36,2,[s0,c0]),p0(t),H0(),U0(t),r&&P0(r)}else if(N1===`menu`){if(document.hidden)return requestAnimationFrame(W0);I1+=t,U0(t)}else if(N1===`win`||N1===`lose`){if(document.hidden)return requestAnimationFrame(W0);I1+=t,Y1+=t,p0(t),U0(t)}requestAnimationFrame(W0)}y0(Q.id,!1),Z(`loading`).remove(),requestAnimationFrame(W0);