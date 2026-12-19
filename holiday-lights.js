/*! Holiday Lights
The MIT License (MIT)

Copyright (c) 2026 Liam Egan (https://codepen.io/editor/shubniggurath/pen/01a251be-dca1-7b6a-96b4-388e251cd587)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

wtc-gl
MIT License

Copyright (c) 2019 We The Collective

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

wtc-math
MIT License

Copyright (c) 2017 We The Collective

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

earcut
ISC License

Copyright (c) 2026, Mapbox

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.
*/
(() => {
var wtcGL=(()=>{var at=Object.defineProperty;var Ut=Object.getOwnPropertyDescriptor;var Vt=Object.getOwnPropertyNames;var $t=Object.prototype.hasOwnProperty;var jt=(i,t)=>{for(var e in t)at(i,e,{get:t[e],enumerable:!0})},Gt=(i,t,e,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Vt(t))!$t.call(i,r)&&r!==e&&at(i,r,{get:()=>t[r],enumerable:!(s=Ut(t,r))||s.enumerable});return i};var Yt=i=>Gt(at({},"__esModule",{value:!0}),i);var ve={};jt(ve,{Geometry:()=>rt,GeometryAttribute:()=>G,Mesh:()=>It,Program:()=>Bt,Renderer:()=>Lt,TransformFeedback:()=>Dt,Triangle:()=>kt,Uniform:()=>j,Vec2:()=>b});var mt=180/Math.PI,Xt=function(i){return i*mt},Q=function(i){return i/mt},K=[0,0,0,0],$=[0,0,0,0,0,0,0,0,0],I=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],qt=function(i){if(Array.isArray(i))return i;if("a22"in i&&!("a23"in i)){let t=i;return K[0]=t.a11,K[1]=t.a12,K[2]=t.a21,K[3]=t.a22,K}return i.array},ft=function(i){if(Array.isArray(i))return i;if("a33"in i&&!("a44"in i)){let t=i;return $[0]=t.a11,$[1]=t.a12,$[2]=t.a13,$[3]=t.a21,$[4]=t.a22,$[5]=t.a23,$[6]=t.a31,$[7]=t.a32,$[8]=t.a33,$}return i.array},nt=function(i){if(Array.isArray(i))return i;if("a44"in i){let t=i;return I[0]=t.a11,I[1]=t.a12,I[2]=t.a13,I[3]=t.a14,I[4]=t.a21,I[5]=t.a22,I[6]=t.a23,I[7]=t.a24,I[8]=t.a31,I[9]=t.a32,I[10]=t.a33,I[11]=t.a34,I[12]=t.a41,I[13]=t.a42,I[14]=t.a43,I[15]=t.a44,I}return i.array},b=class k{constructor(...t){this.reset(...t)}reset(...t){let[e,s]=t;return isNaN(e)&&(e=0),isNaN(s)&&(s=0),this.x=e,this.y=s,this}resetToVector(t){return Array.isArray(t)?this.reset(t[0],t[1]):(this.x=t.x,this.y=t.y,this)}clone(){return new k(this.x,this.y)}add(t){return this.x+=t.x,this.y+=t.y,this}addNew(t){return this.clone().add(t)}addScalar(t){return t||=0,this.x+=t,this.y+=t,this}addScalarNew(t){return this.clone().addScalar(t)}subtract(t){return this.x-=t.x,this.y-=t.y,this}subtractNew(t){return this.clone().subtract(t)}subtractScalar(t){return t||=0,this.x-=t,this.y-=t,this}subtractScalarNew(t){return this.clone().subtractScalar(t)}divide(t){return t.x===0?this.x=0:this.x/=t.x,t.y===0?this.y=0:this.y/=t.y,this}divideNew(t){return this.clone().divide(t)}divideScalar(t){return t||=0,t===0?(this.x=0,this.y=0):(this.x/=t,this.y/=t),this}divideScalarNew(t){return this.clone().divideScalar(t)}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyNew(t){return this.clone().multiply(t)}multiplyScalar(t){return t||=0,this.x*=t,this.y*=t,this}multiplyScalarNew(t){return this.clone().multiplyScalar(t)}scale(t){return this.multiplyScalar(t)}scaleNew(t){return this.multiplyScalarNew(t)}rotate(t){var e=this.x*Math.cos(t)-this.y*Math.sin(t),s=this.x*Math.sin(t)+this.y*Math.cos(t);return this.x=e,this.y=s,this}rotateNew(t){return this.clone().rotate(t)}rotateDeg(t){return this.rotate(Q(t))}rotateDegNew(t){return this.rotateNew(Q(t))}rotateBy(t){return this.rotate(t)}rotateByNew(t){return this.rotateNew(t)}rotateDegBy(t){return this.rotateDeg(t)}rotateDegByNew(t){return this.rotateDegNew(t)}rotateTo(t){return this.rotate(t-this.angle)}rotateToNew(t){return this.clone().rotateTo(t)}rotateToDeg(t){return this.rotateTo(Q(t))}rotateToDegNew(t){return this.rotateToNew(Q(t))}negate(){return this.multiplyScalar(-1)}negateNew(){return this.multiplyScalarNew(-1)}inverse(){return this.x=this.x===0?0:1/this.x,this.y=this.y===0?0:1/this.y,this}inverseNew(){return this.clone().inverse()}normalise(){return this.divideScalar(this.length)}normaliseNew(){return this.divideScalarNew(this.length)}distance(t){let e=this.x-t.x||0,s=this.y-t.y||0;return Math.sqrt(e*e+s*s)}distanceX(t){return this.x-t.x}distanceY(t){return this.y-t.y}dot(t){return this.x*t.x+this.y*t.y}det(t){return this.x*t.y-this.y*t.x}slopeBetween(t){return(t.y-this.y)/(t.x-this.x)}cross(t){return this.x*t.y-this.y*t.x}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}ceilNew(){return this.clone().ceil()}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}floorNew(){return this.clone().floor()}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundNew(){return this.clone().round()}mod(t){return this.x%=t.x,this.y%=t.y,this}modNew(t){return this.clone().mod(t)}fract(){return this.x-=Math.floor(this.x),this.y-=Math.floor(this.y),this}fractNew(){return this.clone().fract()}transformByMat2(t){let e=qt(t),s=this.x,r=this.y;return this.x=e[0]*s+e[2]*r,this.y=e[1]*s+e[3]*r,this}transformByMat2New(t){return this.clone().transformByMat2(t)}transformByMat3(t){let e=ft(t),s=this.x,r=this.y;return this.x=e[0]*s+e[3]*r+e[6],this.y=e[1]*s+e[4]*r+e[7],this}transformByMat3New(t){return this.clone().transformByMat3(t)}lerp(t,e){return this.x+=e*(t.x-this.x),this.y+=e*(t.y-this.y),this}lerpNew(t,e){return this.clone().lerp(t,e)}toArray(t,e=0){return t[e]=this.x,t[e+1]=this.y,t}#t=0;set x(t){if(typeof t=="number")this.#t=t||0;else throw TypeError("X should be a number")}get x(){return this.#t||0}#e=0;set y(t){if(typeof t=="number")this.#e=t||0;else throw TypeError("Y should be a number")}get y(){return this.#e||0}set lengthSquared(t){if(typeof t=="number"){let e=this.lengthSquared;e>0&&this.multiplyScalar(Math.sqrt(t/e))}else throw TypeError("length should be a number")}get lengthSquared(){return this.x*this.x+this.y*this.y}set length(t){if(typeof t=="number"){let e=this.length;e>0&&this.multiplyScalar(t/e)}else throw TypeError("length should be a number")}get length(){return Math.sqrt(this.lengthSquared)}set angle(t){if(typeof t=="number")this.rotateTo(t);else throw TypeError("angle should be a number")}get angle(){return Math.atan2(this.y,this.x)}set angleInDegrees(t){if(typeof t=="number")this.rotateToDeg(t);else throw TypeError("angle should be a number")}get angleInDegrees(){return Xt(Math.atan2(this.y,this.x))}set width(t){this.x=t}get width(){return this.x}set height(t){this.y=t}get height(){return this.y}get area(){return this.x*this.y}set slope(t){if(!isNaN(t)){let e=Math.atan(t);this.angle=this.x<0?e+Math.PI:e}}get slope(){return this.y/this.x}get array(){return[this.x,this.y]}get xy(){return new k(this.x,this.y)}set xy(t){if(t instanceof k)this.resetToVector(t);else if(t instanceof Array&&t.length>=2)this.reset(t[0],t[1]);else throw Error("input should be of type Vector")}get yx(){return new k(this.y,this.x)}set yx(t){this.xy=k.interpolate(t).yx}get xx(){return new k(this.x,this.x)}set xx(t){this.x=k.interpolate(t).x}get yy(){return new k(this.y,this.y)}set yy(t){this.y=k.interpolate(t).x}static interpolate(t){if(typeof t=="number"){if(isNaN(t))throw Error("The passed interpolant could not be parsed into a vec2");return new k(t,t)}else if(typeof t=="string"){let e=t.split(","),s=Number(e[0]),r=Number(e[1]);if(e.length>=2&&!isNaN(s)&&!isNaN(r))return new k(s,r);throw Error("The passed interpolant could not be parsed into a vec2")}else{if(Array.isArray(t)&&t.length>=2)return new k(t[0],t[1]);{let e=t;return new k(e.x,e.y)}}}static lerp(t,e,s){return new k(t.x+s*(e.x-t.x),t.y+s*(e.y-t.y))}static getAngle(t,e){let s=t.lengthSquared;s>0&&(s=1/Math.sqrt(s));let r=e.lengthSquared;r>0&&(r=1/Math.sqrt(r));let a=(t.x*e.x+t.y*e.y)*s*r;return a>1?0:a<-1?Math.PI:Math.acos(a)}[Symbol.iterator](){return this.array[Symbol.iterator]()}},C=class U{constructor(...t){this.reset(...t)}reset(...t){let[e,s,r]=t;return isNaN(e)&&(e=0),isNaN(s)&&(s=0),isNaN(r)&&(r=0),this.x=e,this.y=s,this.z=r,this}resetToVector(t){return Array.isArray(t)?this.reset(t[0],t[1],t[2]):(typeof t=="object"&&t&&(this.x=t.x,this.y=t.y,this.z=t.z),this)}clone(){return new U(this.x,this.y,this.z)}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addNew(t){return this.clone().add(t)}addScalar(t){return t||=0,this.x+=t,this.y+=t,this.z+=t,this}addScalarNew(t){return this.clone().addScalar(t)}subtract(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subtractNew(t){return this.clone().subtract(t)}subtractScalar(t){return t||=0,this.x-=t,this.y-=t,this.z-=t,this}subtractScalarNew(t){return this.clone().subtractScalar(t)}divide(t){return t.x===0?this.x=0:this.x/=t.x,t.y===0?this.y=0:this.y/=t.y,t.z===0?this.z=0:this.z/=t.z,this}divideNew(t){return this.clone().divide(t)}divideScalar(t){return t||=0,t===0?(this.x=0,this.y=0,this.z=0):(this.x/=t,this.y/=t,this.z/=t),this}divideScalarNew(t){return this.clone().divideScalar(t)}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyNew(t){return this.clone().multiply(t)}multiplyScalar(t){return t||=0,this.x*=t,this.y*=t,this.z*=t,this}multiplyScalarNew(t){return this.clone().multiplyScalar(t)}scale(t){return this.multiplyScalar(t)}scaleNew(t){return this.multiplyScalarNew(t)}rotateX(t,e){let s=Math.sin(e),r=Math.cos(e),a=this.y-t.y||0,n=this.z-t.z||0;return this.y=a*r-n*s+t.y,this.z=a*s+n*r+t.z,this}rotateXNew(t,e){return this.clone().rotateX(t,e)}rotateY(t,e){let s=Math.sin(e),r=Math.cos(e),a=this.x-t.x||0,n=this.z-t.z||0;return this.x=a*r+n*s+t.x,this.z=n*r-a*s+t.z,this}rotateYNew(t,e){return this.clone().rotateY(t,e)}rotateZ(t,e){let s=Math.sin(e),r=Math.cos(e),a=this.x-t.x||0,n=this.y-t.y||0;return this.x=a*r-n*s+t.x,this.y=a*s+n*r+t.y,this}rotateZNew(t,e){return this.clone().rotateZ(t,e)}transformByMat4(t){let e=nt(t),s=this.x,r=this.y,a=this.z,n=e[3]*s+e[7]*r+e[11]*a+e[15]||1;return this.x=(e[0]*s+e[4]*r+e[8]*a+e[12])/n,this.y=(e[1]*s+e[5]*r+e[9]*a+e[13])/n,this.z=(e[2]*s+e[6]*r+e[10]*a+e[14])/n,this}transformByMat4New(t){return this.clone().transformByMat4(t)}transformByMat3(t){let e=ft(t),s=this.x,r=this.y,a=this.z;return this.x=e[0]*s+e[3]*r+e[6]*a,this.y=e[1]*s+e[4]*r+e[7]*a,this.z=e[2]*s+e[5]*r+e[8]*a,this}transformByMat3New(t){return this.clone().transformByMat3(t)}transformByQuat(t){let e,s,r,a;Array.isArray(t)?[e,s,r,a]=t:{x:e,y:s,z:r,w:a}=t;let n=this.x,h=this.y,l=this.z,o=s*l-r*h||0,u=r*n-e*l||0,d=e*h-s*n||0,c=s*d-r*u||0,m=r*o-e*d||0,p=e*u-s*o||0,f=2*a||0;return this.x=n+o*f+c*2,this.y=h+u*f+m*2,this.z=l+d*f+p*2,this}transformByQuatNew(t){return this.clone().transformByQuat(t)}negate(){return this.multiplyScalar(-1)}negateNew(){return this.multiplyScalarNew(-1)}inverse(){return this.x=this.x===0?0:1/this.x,this.y=this.y===0?0:1/this.y,this.z=this.z===0?0:1/this.z,this}inverseNew(){return this.clone().inverse()}normalise(){return this.divideScalar(this.length)}normaliseNew(){return this.divideScalarNew(this.length)}distance(t){let e=this.x-t.x||0,s=this.y-t.y||0,r=this.z-t.z||0;return Math.sqrt(e*e+s*s+r*r)}distanceX(t){return this.x-t.x}distanceY(t){return this.y-t.y}distanceZ(t){return this.z-t.z}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}cross(t){let e=this.x,s=this.y,r=this.z;return this.reset(s*t.z-r*t.y,r*t.x-e*t.z,e*t.y-s*t.x)}crossNew(t){return this.clone().cross(t)}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}ceilNew(){return this.clone().ceil()}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}floorNew(){return this.clone().floor()}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundNew(){return this.clone().round()}fract(){return this.x-=Math.floor(this.x),this.y-=Math.floor(this.y),this.z-=Math.floor(this.z),this}fractNew(){return this.clone().fract()}lerp(t,e){return this.x+=e*(t.x-this.x),this.y+=e*(t.y-this.y),this.z+=e*(t.z-this.z),this}lerpNew(t,e){return this.clone().lerp(t,e)}toArray(t,e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}#t=0;set x(t){if(typeof t=="number")this.#t=t||0;else throw TypeError("X should be a number")}get x(){return this.#t||0}#e=0;set y(t){if(typeof t=="number")this.#e=t||0;else throw TypeError("Y should be a number")}get y(){return this.#e||0}#i=0;set z(t){if(typeof t=="number")this.#i=t||0;else throw TypeError("Z should be a number")}get z(){return this.#i||0}set lengthSquared(t){if(typeof t=="number"){let e=this.lengthSquared;e>0&&this.multiplyScalar(Math.sqrt(t/e))}else throw TypeError("length should be a number")}get lengthSquared(){return this.x*this.x+this.y*this.y+this.z*this.z}set length(t){if(typeof t=="number"){let e=this.length;e>0&&this.multiplyScalar(t/e)}else throw TypeError("length should be a number")}get length(){return Math.sqrt(this.lengthSquared)}set radius(t){this.x=t}get radius(){return this.x}set phi(t){this.y=t}get phi(){return this.y}set theta(t){this.z=t}get theta(){return this.z}set width(t){this.x=t}get width(){return this.x}set height(t){this.y=t}get height(){return this.y}set depth(t){this.z=t}get depth(){return this.z}get area(){return this.x*this.y*this.z}get array(){return[this.x,this.y,this.z]}get xyz(){return new U(this.x,this.y,this.z)}set xyz(t){Array.isArray(t)?this.reset(t[0],t[1],t[2]):(this.x=t.x,this.y=t.y,this.z=t.z)}get yzx(){return new U(this.y,this.z,this.x)}set yzx(t){let e=U.interpolate(t);this.reset(e.z,e.x,e.y)}get zxy(){return new U(this.z,this.x,this.y)}set zxy(t){let e=U.interpolate(t);this.reset(e.y,e.z,e.x)}get xy(){return new b(this.x,this.y)}set xy(t){t=b.interpolate(t),this.x=t.x,this.y=t.y}get yz(){return new b(this.y,this.z)}set yz(t){t=b.interpolate(t),this.y=t.x,this.z=t.y}get zx(){return new b(this.z,this.x)}set zx(t){t=b.interpolate(t),this.z=t.x,this.x=t.y}get yx(){return new b(this.y,this.x)}set yx(t){t=b.interpolate(t),this.x=t.y,this.y=t.x}get zy(){return new b(this.z,this.y)}set zy(t){t=b.interpolate(t),this.z=t.x,this.y=t.y}get xx(){return new b(this.x,this.x)}set xx(t){this.x=b.interpolate(t).x}get yy(){return new b(this.y,this.y)}set yy(t){this.y=b.interpolate(t).x}get zz(){return new b(this.z,this.z)}set zz(t){this.z=b.interpolate(t).x}static interpolate(t){if(typeof t=="number"){if(isNaN(t))throw Error("The passed interpolant could not be parsed into a Vec3");return new U(t,t,t)}else if(typeof t=="string"){let e=t.split(","),s=Number(e[0]),r=Number(e[1]),a=Number(e[2]);if(e.length>=3&&!isNaN(s)&&!isNaN(r)&&!isNaN(a))return new U(s,r,a);throw Error("The passed interpolant could not be parsed into a Vec3")}else return Array.isArray(t)?new U(t[0],t[1],t[2]):new U(t.x,t.y,t.z)}static lerp(t,e,s){return new U(t.x+s*(e.x-t.x),t.y+s*(e.y-t.y),t.z+s*(e.z-t.z))}static getAngle(t,e){let s=t.lengthSquared;s>0&&(s=1/Math.sqrt(s));let r=e.lengthSquared;r>0&&(r=1/Math.sqrt(r));let a=(t.x*e.x+t.y*e.y+t.z*e.z)*s*r;return a>1?0:a<-1?Math.PI:Math.acos(a)}static fromRotationMatrix(t,e="YXZ"){let s=Array.isArray(t)?t:t.array,r=new U;return e==="XYZ"?(r.y=Math.asin(Math.min(Math.max(s[8],-1),1)),Math.abs(s[8])<.99999?(r.x=Math.atan2(-s[9],s[10]),r.z=Math.atan2(-s[4],s[0])):(r.x=Math.atan2(s[6],s[5]),r.z=0)):e==="YXZ"?(r.x=Math.asin(-Math.min(Math.max(s[9],-1),1)),Math.abs(s[9])<.99999?(r.y=Math.atan2(s[8],s[10]),r.z=Math.atan2(s[1],s[5])):(r.y=Math.atan2(-s[2],s[0]),r.z=0)):e==="ZXY"?(r.x=Math.asin(Math.min(Math.max(s[6],-1),1)),Math.abs(s[6])<.99999?(r.y=Math.atan2(-s[2],s[10]),r.z=Math.atan2(-s[4],s[5])):(r.y=0,r.z=Math.atan2(s[1],s[0]))):e==="ZYX"?(r.y=Math.asin(-Math.min(Math.max(s[2],-1),1)),Math.abs(s[2])<.99999?(r.x=Math.atan2(s[6],s[10]),r.z=Math.atan2(s[1],s[0])):(r.x=0,r.z=Math.atan2(-s[4],s[5]))):e==="YZX"?(r.z=Math.asin(Math.min(Math.max(s[1],-1),1)),Math.abs(s[1])<.99999?(r.x=Math.atan2(-s[9],s[5]),r.y=Math.atan2(-s[2],s[0])):(r.x=0,r.y=Math.atan2(s[8],s[10]))):e==="XZY"&&(r.z=Math.asin(-Math.min(Math.max(s[4],-1),1)),Math.abs(s[4])<.99999?(r.x=Math.atan2(s[6],s[5]),r.y=Math.atan2(s[8],s[0])):(r.x=Math.atan2(-s[9],s[10]),r.y=0)),r}[Symbol.iterator](){return this.array[Symbol.iterator]()}};var pt=class V{constructor(...t){this._x=0,this._y=0,this._z=0,this._w=0,this.reset(...t)}reset(...t){let[e,s,r,a]=t;return isNaN(e)&&(e=0),isNaN(s)&&(s=0),isNaN(r)&&(r=0),isNaN(a)&&(a=0),this.x=e,this.y=s,this.z=r,this.w=a,this}resetToVector(t){return Array.isArray(t)?this.reset(t[0],t[1],t[2],t[3]):(typeof t=="object"&&t&&(this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w),this)}clone(){return new V(this.x,this.y,this.z,this.w)}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addNew(t){return this.clone().add(t)}addScalar(t){return t||=0,this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addScalarNew(t){return this.clone().addScalar(t)}subtract(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subtractNew(t){return this.clone().subtract(t)}subtractScalar(t){return t||=0,this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subtractScalarNew(t){return this.clone().subtractScalar(t)}divide(t){return t.x===0?this.x=0:this.x/=t.x,t.y===0?this.y=0:this.y/=t.y,t.z===0?this.z=0:this.z/=t.z,t.w===0?this.w=0:this.w/=t.w,this}divideNew(t){return this.clone().divide(t)}divideScalar(t){return t||=0,t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x/=t,this.y/=t,this.z/=t,this.w/=t),this}divideScalarNew(t){return this.clone().divideScalar(t)}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyNew(t){return this.clone().multiply(t)}multiplyScalar(t){return t||=0,this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}multiplyScalarNew(t){return this.clone().multiplyScalar(t)}scale(t){return this.multiplyScalar(t)}scaleNew(t){return this.multiplyScalarNew(t)}rotateX(t,e){let s=Math.sin(e),r=Math.cos(e),a=this.y-t.y||0,n=this.z-t.z||0;return this.y=a*r-n*s+t.y,this.z=a*s+n*r+t.z,this}rotateXNew(t,e){return this.clone().rotateX(t,e)}rotateY(t,e){let s=Math.sin(e),r=Math.cos(e),a=this.x-t.x||0,n=this.z-t.z||0;return this.x=a*r+n*s+t.x,this.z=n*r-a*s+t.z,this}rotateYNew(t,e){return this.clone().rotateY(t,e)}rotateZ(t,e){let s=Math.sin(e),r=Math.cos(e),a=this.x-t.x||0,n=this.y-t.y||0;return this.x=a*r-n*s+t.x,this.y=a*s+n*r+t.y,this}rotateZNew(t,e){return this.clone().rotateZ(t,e)}transformByMat4(t){let e=nt(t),s=this.x,r=this.y,a=this.z,n=this.w;return this.x=e[0]*s+e[4]*r+e[8]*a+e[12]*n,this.y=e[1]*s+e[5]*r+e[9]*a+e[13]*n,this.z=e[2]*s+e[6]*r+e[10]*a+e[14]*n,this.w=e[3]*s+e[7]*r+e[11]*a+e[15]*n,this}transformByMat4New(t){return this.clone().transformByMat4(t)}transformByQuat(t){let e,s,r,a;Array.isArray(t)?[e,s,r,a]=t:{x:e,y:s,z:r,w:a}=t;let n=this.x,h=this.y,l=this.z,o=a*n+s*l-r*h||0,u=a*h+r*n-e*l||0,d=a*l+e*h-s*n||0,c=-e*n-s*h-r*l||0;return this.x=o*a+c*-e+u*-r-d*-s,this.y=u*a+c*-s+d*-e-o*-r,this.z=d*a+c*-r+o*-s-u*-e,this}transformByQuatNew(t){return this.clone().transformByQuat(t)}negate(){return this.multiplyScalar(-1)}negateNew(){return this.multiplyScalarNew(-1)}inverse(){return this.x=this.x===0?0:1/this.x,this.y=this.y===0?0:1/this.y,this.z=this.z===0?0:1/this.z,this.w=this.w===0?0:1/this.w,this}inverseNew(){return this.clone().inverse()}normalise(){let t=this.length;return t===0?(this.x=0,this.y=0,this.z=0,this.w=1):this.divideScalar(t),this}normaliseNew(){return this.clone().normalise()}distance(t){let e=this.x-t.x||0,s=this.y-t.y||0,r=this.z-t.z||0,a=this.w-t.w||0;return Math.sqrt(e*e+s*s+r*r+a*a)}distanceX(t){return this.x-t.x}distanceY(t){return this.y-t.y}distanceZ(t){return this.z-t.z}distanceW(t){return this.w-t.w}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}cross(t,e){let s=t.x*e.y-t.y*e.x,r=t.x*e.z-t.z*e.x,a=t.x*e.w-t.w*e.x,n=t.y*e.z-t.z*e.y,h=t.y*e.w-t.w*e.y,l=t.z*e.w-t.w*e.z,o=this.x,u=this.y,d=this.z,c=this.w;return this.reset(u*l-d*h+c*n,-(o*l)+d*a-c*r,o*h-u*a+c*s,-(o*n)+u*r-d*s)}crossNew(t,e){return this.clone().cross(t,e)}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}ceilNew(){return this.clone().ceil()}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}floorNew(){return this.clone().floor()}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundNew(){return this.clone().round()}fract(){return this.x-=Math.floor(this.x),this.y-=Math.floor(this.y),this.z-=Math.floor(this.z),this.w-=Math.floor(this.w),this}fractNew(){return this.clone().fract()}lerp(t,e){return this.x+=e*(t.x-this.x),this.y+=e*(t.y-this.y),this.z+=e*(t.z-this.z),this.w+=e*(t.w-this.w),this}lerpNew(t,e){return this.clone().lerp(t,e)}toArray(t,e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}set x(t){if(typeof t=="number")this._x=t||0;else throw TypeError("X should be a number")}get x(){return this._x||0}set y(t){if(typeof t=="number")this._y=t||0;else throw TypeError("Y should be a number")}get y(){return this._y||0}set z(t){if(typeof t=="number")this._z=t||0;else throw TypeError("Z should be a number")}get z(){return this._z||0}set w(t){if(typeof t=="number")this._w=t||0;else throw TypeError("W should be a number")}get w(){return this._w||0}set lengthSquared(t){if(typeof t=="number"){let e=this.lengthSquared;e>0&&this.multiplyScalar(Math.sqrt(t/e))}else throw TypeError("length should be a number")}get lengthSquared(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}set length(t){if(typeof t=="number"){let e=this.length;e>0&&this.multiplyScalar(t/e)}else throw TypeError("length should be a number")}get length(){return Math.sqrt(this.lengthSquared)}set width(t){this.x=t}get width(){return this.x}set height(t){this.y=t}get height(){return this.y}set depth(t){this.z=t}get depth(){return this.z}get area(){return this.x*this.y*this.z*this.w}get array(){return[this.x,this.y,this.z,this.w]}get xyzw(){return new V(this.x,this.y,this.z,this.w)}set xyzw(t){Array.isArray(t)?(this.x=t[0],this.y=t[1],this.z=t[2],this.w=t[3]):(this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w)}get yzwx(){return new V(this.y,this.z,this.w,this.x)}set yzwx(t){Array.isArray(t)?(this.y=t[0],this.z=t[1],this.w=t[2],this.x=t[3]):(this.y=t.x,this.z=t.y,this.w=t.z,this.x=t.w)}get zwxy(){return new V(this.z,this.w,this.x,this.y)}set zwxy(t){Array.isArray(t)?(this.z=t[0],this.w=t[1],this.x=t[2],this.y=t[3]):(this.z=t.x,this.w=t.y,this.x=t.z,this.y=t.w)}get wxyz(){return new V(this.w,this.x,this.y,this.z)}set wxyz(t){Array.isArray(t)?(this.w=t[0],this.x=t[1],this.y=t[2],this.z=t[3]):(this.w=t.x,this.x=t.y,this.y=t.z,this.z=t.w)}get xyz(){return new C(this.x,this.y,this.z)}set xyz(t){Array.isArray(t)?(this.x=t[0],this.y=t[1],this.z=t[2]):(this.x=t.x,this.y=t.y,this.z=t.z)}get yzx(){return new C(this.y,this.z,this.x)}set yzx(t){let e=C.interpolate(t);this.y=e.x,this.z=e.y,this.x=e.z}get zxy(){return new C(this.z,this.x,this.y)}set zxy(t){let e=C.interpolate(t);this.z=e.x,this.x=e.y,this.y=e.z}get xx(){return new b(this.x,this.x)}set xx(t){this.x=b.interpolate(t).x}get xy(){return new b(this.x,this.y)}set xy(t){t=b.interpolate(t),this.x=t.x,this.y=t.y}get xz(){return new b(this.x,this.z)}set xz(t){t=b.interpolate(t),this.x=t.x,this.z=t.y}get xw(){return new b(this.x,this.w)}set xw(t){t=b.interpolate(t),this.x=t.x,this.w=t.y}get yx(){return new b(this.y,this.x)}set yx(t){t=b.interpolate(t),this.x=t.y,this.y=t.x}get yy(){return new b(this.y,this.y)}set yy(t){this.y=b.interpolate(t).x}get yz(){return new b(this.y,this.z)}set yz(t){t=b.interpolate(t),this.y=t.x,this.z=t.y}get yw(){return new b(this.y,this.w)}set yw(t){t=b.interpolate(t),this.y=t.x,this.w=t.y}get zx(){return new b(this.z,this.x)}set zx(t){t=b.interpolate(t),this.z=t.x,this.x=t.y}get zy(){return new b(this.z,this.y)}set zy(t){t=b.interpolate(t),this.z=t.x,this.y=t.y}get zz(){return new b(this.z,this.z)}set zz(t){this.z=b.interpolate(t).x}get zw(){return new b(this.z,this.w)}set zw(t){t=b.interpolate(t),this.z=t.x,this.w=t.y}get wx(){return new b(this.w,this.x)}set wx(t){t=b.interpolate(t),this.w=t.x,this.x=t.y}get wy(){return new b(this.w,this.y)}set wy(t){t=b.interpolate(t),this.w=t.x,this.y=t.y}get wz(){return new b(this.w,this.z)}set wz(t){t=b.interpolate(t),this.w=t.x,this.z=t.y}get ww(){return new b(this.w,this.w)}set ww(t){this.w=b.interpolate(t).x}static interpolate(t){if(typeof t=="number"){if(isNaN(t))throw Error("The passed interpolant could not be parsed into a Vec4");return new V(t,t,t,t)}else if(typeof t=="string"){let e=t.split(","),s=Number(e[0]),r=Number(e[1]),a=Number(e[2]),n=Number(e[3]);if(e.length>=4&&!isNaN(s)&&!isNaN(r)&&!isNaN(a)&&!isNaN(n))return new V(s,r,a,n);throw Error("The passed interpolant could not be parsed into a Vec4")}else return Array.isArray(t)?new V(t[0],t[1],t[2],t[3]):new V(t.x,t.y,t.z,t.w)}static lerp(t,e,s){return new V(t.x+s*(e.x-t.x),t.y+s*(e.y-t.y),t.z+s*(e.z-t.z),t.w+s*(e.w-t.w))}static getAngle(t,e){let s=t.length*e.length;if(s===0)return Math.PI/2;let r=t.dot(e)/s;return Math.acos(Math.min(1,Math.max(-1,r)))}[Symbol.iterator](){return this.array[Symbol.iterator]()}};var gt=[1,0,0,0,1,0,0,0,1],Wt=function(i){return["a11","a12","a13","a21","a22","a23","a31","a32","a33"].indexOf(i)},Y=function(i,t){return isNaN(i)?gt[Wt(t)]:Number(i)},ht=class W{constructor(...t){this.reset(...t)}reset(...t){let[e,s,r,a,n,h,l,o,u]=t;return this.a11=Y(e,"a11"),this.a12=Y(s,"a12"),this.a13=Y(r,"a13"),this.a21=Y(a,"a21"),this.a22=Y(n,"a22"),this.a23=Y(h,"a23"),this.a31=Y(l,"a31"),this.a32=Y(o,"a32"),this.a33=Y(u,"a33"),this}resetToNormalMatrix(t){let e=t.a11,s=t.a12,r=t.a13,a=t.a14,n=t.a21,h=t.a22,l=t.a23,o=t.a24,u=t.a31,d=t.a32,c=t.a33,m=t.a34,p=t.a41,f=t.a42,g=t.a43,y=t.a44,x=e*h-s*n,w=e*l-r*n,v=e*o-a*n,M=s*l-r*h,z=s*o-a*h,A=r*o-a*l,N=u*f-d*p,_=u*g-c*p,T=u*y-m*p,F=d*g-c*f,R=d*y-m*f,P=c*y-m*g,E=x*P-w*R+v*F+M*T-z*_+A*N;if(!E)return this;let S=1/E;return this.a11=(h*P-l*R+o*F)*S,this.a12=(l*T-n*P-o*_)*S,this.a13=(n*R-h*T+o*N)*S,this.a21=(r*R-s*P-a*F)*S,this.a22=(e*P-r*T+a*_)*S,this.a23=(s*T-e*R-a*N)*S,this.a31=(f*A-g*z+y*M)*S,this.a32=(g*v-p*A-y*w)*S,this.a33=(p*z-f*v+y*x)*S,this}resetToMat3(t){return this.a11=t.a11,this.a12=t.a12,this.a13=t.a13,this.a21=t.a21,this.a22=t.a22,this.a23=t.a23,this.a31=t.a31,this.a32=t.a32,this.a33=t.a33,this}clone(){return new W(this.a11,this.a12,this.a13,this.a21,this.a22,this.a23,this.a31,this.a32,this.a33)}transpose(){let t=this.a12,e=this.a13,s=this.a23;return this.a12=this.a21,this.a13=this.a31,this.a21=t,this.a23=this.a32,this.a31=e,this.a32=s,this}transposeNew(){return this.clone().transpose()}adjoint(){let t=this.a11,e=this.a12,s=this.a13,r=this.a21,a=this.a22,n=this.a23,h=this.a31,l=this.a32,o=this.a33;return this.a11=a*o-n*l,this.a12=s*l-e*o,this.a13=e*n-s*a,this.a21=n*h-r*o,this.a22=t*o-s*h,this.a23=s*r-t*n,this.a31=r*l-a*h,this.a32=e*h-t*l,this.a33=t*a-e*r,this}adjointNew(){return this.clone().adjoint()}add(t){return this.a11+=t.a11,this.a12+=t.a12,this.a13+=t.a13,this.a21+=t.a21,this.a22+=t.a22,this.a23+=t.a23,this.a31+=t.a31,this.a32+=t.a32,this.a33+=t.a33,this}addNew(t){return this.clone().add(t)}subtract(t){return this.a11-=t.a11,this.a12-=t.a12,this.a13-=t.a13,this.a21-=t.a21,this.a22-=t.a22,this.a23-=t.a23,this.a31-=t.a31,this.a32-=t.a32,this.a33-=t.a33,this}subtractNew(t){return this.clone().subtract(t)}multiply(t){let e=this.a11,s=this.a12,r=this.a13,a=this.a21,n=this.a22,h=this.a23,l=this.a31,o=this.a32,u=this.a33,d=t.a11,c=t.a12,m=t.a13,p=t.a21,f=t.a22,g=t.a23,y=t.a31,x=t.a32,w=t.a33;return this.a11=d*e+c*a+m*l,this.a12=d*s+c*n+m*o,this.a13=d*r+c*h+m*u,this.a21=p*e+f*a+g*l,this.a22=p*s+f*n+g*o,this.a23=p*r+f*h+g*u,this.a31=y*e+x*a+w*l,this.a32=y*s+x*n+w*o,this.a33=y*r+x*h+w*u,this}multiplyNew(t){return this.clone().multiply(t)}multiplyScalar(t){return this.a11*=t,this.a12*=t,this.a13*=t,this.a21*=t,this.a22*=t,this.a23*=t,this.a31*=t,this.a32*=t,this.a33*=t,this}multiplyScalarNew(t){return this.clone().multiplyScalar(t)}scale(t){return this.multiplyScalar(t)}scaleNew(t){return this.multiplyScalarNew(t)}scaleByVec2(t){let e=Array.isArray(t)?t:[t.x,t.y];return this.a11*=e[0],this.a12*=e[0],this.a13*=e[0],this.a21*=e[1],this.a22*=e[1],this.a23*=e[1],this}scaleByVec2New(t){return this.clone().scaleByVec2(t)}translate(t){let[e,s]=Array.isArray(t)?t:[t.x,t.y];return this.a31+=e*this.a11+s*this.a21,this.a32+=e*this.a12+s*this.a22,this.a33+=e*this.a13+s*this.a23,this}translateNew(t){return this.clone().translate(t)}rotate(t){let e=this.a11,s=this.a12,r=this.a13,a=this.a21,n=this.a22,h=this.a23,l=Math.sin(t),o=Math.cos(t);return this.a11=e*o+a*l,this.a12=s*o+n*l,this.a13=r*o+h*l,this.a21=a*o-e*l,this.a22=n*o-s*l,this.a23=h*o-r*l,this}rotateNew(t){return this.clone().rotate(t)}invert(){let t=this.a11,e=this.a12,s=this.a13,r=this.a21,a=this.a22,n=this.a23,h=this.a31,l=this.a32,o=this.a33,u=o*a-n*l,d=-o*r+n*h,c=l*r-a*h,m=t*u+e*d+s*c;if(m){let p=1/m;this.a11=u*p,this.a12=(-o*e+s*l)*p,this.a13=(n*e-s*a)*p,this.a21=d*p,this.a22=(o*t-s*h)*p,this.a23=(-n*t+s*r)*p,this.a31=c*p,this.a32=(-l*t+e*h)*p,this.a33=(a*t-e*r)*p}return this}invertNew(){return this.clone().invert()}toString(){return`
      ${this.a11}, ${this.a12}, ${this.a13},
      ${this.a21}, ${this.a22}, ${this.a23},
      ${this.a31}, ${this.a32}, ${this.a33}
    `}toArray(t,e=0){return t[e]=this.a11,t[e+1]=this.a12,t[e+2]=this.a13,t[e+3]=this.a21,t[e+4]=this.a22,t[e+5]=this.a23,t[e+6]=this.a31,t[e+7]=this.a32,t[e+8]=this.a33,t}#t=0;set a11(t){if(typeof t=="number")this.#t=t;else throw TypeError("a11 should be a number")}get a11(){return this.#t||0}#e=0;set a12(t){if(typeof t=="number")this.#e=t;else throw TypeError("a12 should be a number")}get a12(){return this.#e||0}#i=0;set a13(t){if(typeof t=="number")this.#i=t;else throw TypeError("a13 should be a number")}get a13(){return this.#i||0}#r=0;set a21(t){if(typeof t=="number")this.#r=t;else throw TypeError("a21 should be a number")}get a21(){return this.#r||0}#s=0;set a22(t){if(typeof t=="number")this.#s=t;else throw TypeError("a22 should be a number")}get a22(){return this.#s||0}#a=0;set a23(t){if(typeof t=="number")this.#a=t;else throw TypeError("a23 should be a number")}get a23(){return this.#a||0}#n=0;set a31(t){if(typeof t=="number")this.#n=t;else throw TypeError("a31 should be a number")}get a31(){return this.#n||0}#h=0;set a32(t){if(typeof t=="number")this.#h=t;else throw TypeError("a32 should be a number")}get a32(){return this.#h||0}#o=0;set a33(t){if(typeof t=="number")this.#o=t;else throw TypeError("a33 should be a number")}get a33(){return this.#o||0}get frobeniusnorm(){return Math.hypot(...this.array)}get array(){return[this.a11,this.a12,this.a13,this.a21,this.a22,this.a23,this.a31,this.a32,this.a33]}get columnArray(){return this.array}get rowArray(){return[this.a11,this.a21,this.a31,this.a12,this.a22,this.a32,this.a13,this.a23,this.a33]}get determinantFunction(){let t=this.a33*this.a22-this.a23*this.a32,e=-this.a33*this.a21+this.a23*this.a31,s=this.a32*this.a21-this.a22*this.a31;return{f:{b01:t,b11:e,b21:s},determinant:this.a11*t+this.a12*e+this.a13*s}}get determinant(){let t=this.a33*this.a22-this.a23*this.a32,e=-this.a33*this.a21+this.a23*this.a31,s=this.a32*this.a21-this.a22*this.a31;return this.a11*t+this.a12*e+this.a13*s}static fromAngle(t){let e=Math.sin(t),s=Math.cos(t);return new W(s,e,0,-e,s,0,0,0,1)}static fromScalingVec2(t){let e=Array.isArray(t)?t:[t.x,t.y];return new W(e[0],0,0,0,e[1],0,0,0,1)}static fromQuat(t){let e=Array.isArray(t)?t:[t.x,t.y,t.z,t.w],[s,r,a,n]=e,[h,l,o]=e.map(w=>w*2),u=s*h,d=r*h,c=r*l,m=a*h,p=a*l,f=a*o,g=n*h,y=n*l,x=n*o;return new W(1-c-f,d+x,m-y,d-x,1-u-f,p+g,m+y,p-g,1-u-c)}static fromMat4(t){return t.determinant?new W().resetToNormalMatrix(t):null}static fromProjection(t,e){return new W(2/t,0,0,0,-2/e,0,-1,1,1)}static identity(){return new W(...gt)}[Symbol.iterator](){return this.array[Symbol.iterator]()}},Ht=[0,0,0,1],Zt=function(i){return["x","y","z","w"].indexOf(i)},J=function(i,t){return isNaN(i)?Ht[Zt(t)]:Number(i)},ot=class X extends pt{constructor(...t){super(...t),this.reset(...t)}reset(...t){let[e,s,r,a]=t;return this.x=J(e,"x"),this.y=J(s,"y"),this.z=J(r,"z"),this.w=J(a,"w"),this}resetToQuat(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}resetToAxisAngle(t,e){let s,r,a;Array.isArray(t)?[s,r,a]=t:{x:s,y:r,z:a}=t,e*=.5;let n=Math.sin(e);return this.x=n*s,this.y=n*r,this.z=n*a,this.w=Math.cos(e),this}resetToEuler(t,e="YXZ"){let s,r,a;Array.isArray(t)?[s,r,a]=t:{x:s,y:r,z:a}=t;let n=Math.sin(s*.5),h=Math.cos(s*.5),l=Math.sin(r*.5),o=Math.cos(r*.5),u=Math.sin(a*.5),d=Math.cos(a*.5);return e==="XYZ"?(this.x=n*o*d+h*l*u,this.y=h*l*d-n*o*u,this.z=h*o*u+n*l*d,this.w=h*o*d-n*l*u):e==="YXZ"?(this.x=n*o*d+h*l*u,this.y=h*l*d-n*o*u,this.z=h*o*u-n*l*d,this.w=h*o*d+n*l*u):e==="ZXY"?(this.x=n*o*d-h*l*u,this.y=h*l*d+n*o*u,this.z=h*o*u+n*l*d,this.w=h*o*d-n*l*u):e==="ZYX"?(this.x=n*o*d-h*l*u,this.y=h*l*d+n*o*u,this.z=h*o*u-n*l*d,this.w=h*o*d+n*l*u):e==="YZX"?(this.x=n*o*d+h*l*u,this.y=h*l*d+n*o*u,this.z=h*o*u-n*l*d,this.w=h*o*d-n*l*u):e==="XZY"?(this.x=n*o*d-h*l*u,this.y=h*l*d-n*o*u,this.z=h*o*u+n*l*d,this.w=h*o*d+n*l*u):this.reset(),this}slerp(t,e){let s=this.x,r=this.y,a=this.z,n=this.w,h=t.x,l=t.y,o=t.z,u=t.w,d=s*h+r*l+a*o+n*u;d<0&&(d=-d,h=-h,l=-l,o=-o,u=-u);let c,m;if(1-d>1e-6){let p=Math.acos(d),f=Math.sin(p);c=Math.sin((1-e)*p)/f,m=Math.sin(e*p)/f}else c=1-e,m=e;return this.x=c*s+m*h,this.y=c*r+m*l,this.z=c*a+m*o,this.w=c*n+m*u,this}slerpNew(t,e){return new X(this.x,this.y,this.z,this.w).slerp(t,e)}clone(){return new X(this.x,this.y,this.z,this.w)}toString(){return`${this.x}, ${this.y}, ${this.z}, ${this.w}`}multiply(t){let e=this.x,s=this.y,r=this.z,a=this.w,n=t.x,h=t.y,l=t.z,o=t.w;return this.x=e*o+a*n+s*l-r*h,this.y=s*o+a*h+r*n-e*l,this.z=r*o+a*l+e*h-s*n,this.w=a*o-e*n-s*h-r*l,this}multiplyNew(t){return this.clone().multiply(t)}rotateX(t,e){e*=.5;let s=this.x,r=this.y,a=this.z,n=this.w,h=Math.sin(e),l=Math.cos(e);return this.x=s*l+n*h,this.y=r*l+a*h,this.z=a*l-r*h,this.w=n*l-s*h,this}rotateY(t,e){e*=.5;let s=this.x,r=this.y,a=this.z,n=this.w,h=Math.sin(e),l=Math.cos(e);return this.x=s*l-a*h,this.y=r*l+n*h,this.z=a*l+s*h,this.w=n*l-r*h,this}rotateZ(t,e){e*=.5;let s=this.x,r=this.y,a=this.z,n=this.w,h=Math.sin(e),l=Math.cos(e);return this.x=s*l+r*h,this.y=r*l-s*h,this.z=a*l+n*h,this.w=n*l-a*h,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}conjugate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}conjugateNew(){return this.clone().conjugate()}invert(){let t=this.dot(this);if(t===0)return this;let e=1/t;return this.x=-this.x*e,this.y=-this.y*e,this.z=-this.z*e,this.w*=e,this}invertNew(){return this.clone().invert()}inverse(){return this.invert()}inverseNew(){return this.invertNew()}get normalW(){return Math.sqrt(Math.abs(1-this.x*this.x-this.y*this.y-this.z*this.z))}static identity(){return new X(0,0,0,1)}static slerp(t,e,s){return new X(t.x,t.y,t.z,t.w).slerp(e,s)}static interpolate(t){let e=pt.interpolate(t);return new X(e.x,e.y,e.z,e.w)}static lerp(t,e,s){return new X(t.x+s*(e.x-t.x),t.y+s*(e.y-t.y),t.z+s*(e.z-t.z),t.w+s*(e.w-t.w))}static getAngle(t,e){let s=t.dot(e);return Math.acos(Math.min(1,Math.max(-1,2*s*s-1)))}static fromAxisAngle(t,e){return new X().resetToAxisAngle(t,e)}static fromEuler(t,e="YXZ"){return new X().resetToEuler(t,e)}},tt=1e-4,Kt=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],Qt=function(i){return["a11","a12","a13","a14","a21","a22","a23","a24","a31","a32","a33","a34","a41","a42","a43","a44"].indexOf(i)},D=function(i,t){return isNaN(i)?Kt[Qt(t)]:Number(i)},q=class B{constructor(...t){this.reset(...t)}reset(...t){let[e,s,r,a,n,h,l,o,u,d,c,m,p,f,g,y]=t;return this.a11=D(e,"a11"),this.a12=D(s,"a12"),this.a13=D(r,"a13"),this.a14=D(a,"a14"),this.a21=D(n,"a21"),this.a22=D(h,"a22"),this.a23=D(l,"a23"),this.a24=D(o,"a24"),this.a31=D(u,"a31"),this.a32=D(d,"a32"),this.a33=D(c,"a33"),this.a34=D(m,"a34"),this.a41=D(p,"a41"),this.a42=D(f,"a42"),this.a43=D(g,"a43"),this.a44=D(y,"a44"),this}resetToMat4(t){return this.a11=t.a11,this.a12=t.a12,this.a13=t.a13,this.a14=t.a14,this.a21=t.a21,this.a22=t.a22,this.a23=t.a23,this.a24=t.a24,this.a31=t.a31,this.a32=t.a32,this.a33=t.a33,this.a34=t.a34,this.a41=t.a41,this.a42=t.a42,this.a43=t.a43,this.a44=t.a44,this}resetToRotationTranslationScale(t,e,s){let r,a,n,h;Array.isArray(t)?[r,a,n,h]=t:{x:r,y:a,z:n,w:h}=t;let l,o,u;Array.isArray(e)?[l,o,u]=e:{x:l,y:o,z:u}=e;let d,c,m;Array.isArray(s)?[d,c,m]=s:{x:d,y:c,z:m}=s;let p=r+r,f=a+a,g=n+n,y=r*p,x=r*f,w=r*g,v=a*f,M=a*g,z=n*g,A=h*p,N=h*f,_=h*g;return this.a11=(1-(v+z))*d,this.a12=(x+_)*d,this.a13=(w-N)*d,this.a14=0,this.a21=(x-_)*c,this.a22=(1-(y+z))*c,this.a23=(M+A)*c,this.a24=0,this.a31=(w+N)*m,this.a32=(M-A)*m,this.a33=(1-(y+v))*m,this.a34=0,this.a41=l,this.a42=o,this.a43=u,this.a44=1,this}clone(){return new B(this.a11,this.a12,this.a13,this.a14,this.a21,this.a22,this.a23,this.a24,this.a31,this.a32,this.a33,this.a34,this.a41,this.a42,this.a43,this.a44)}transpose(){let t=this.a12,e=this.a13,s=this.a14,r=this.a23,a=this.a24,n=this.a34;return this.a12=this.a21,this.a13=this.a31,this.a14=this.a41,this.a21=t,this.a23=this.a32,this.a24=this.a42,this.a31=e,this.a32=r,this.a34=this.a43,this.a41=s,this.a42=a,this.a43=n,this}transposeNew(){return this.clone().transpose()}add(t){return this.a11+=t.a11,this.a12+=t.a12,this.a13+=t.a13,this.a14+=t.a14,this.a21+=t.a21,this.a22+=t.a22,this.a23+=t.a23,this.a24+=t.a24,this.a31+=t.a31,this.a32+=t.a32,this.a33+=t.a33,this.a34+=t.a34,this.a41+=t.a41,this.a42+=t.a42,this.a43+=t.a43,this.a44+=t.a44,this}addNew(t){return this.clone().add(t)}subtract(t){return this.a11-=t.a11,this.a12-=t.a12,this.a13-=t.a13,this.a14-=t.a14,this.a21-=t.a21,this.a22-=t.a22,this.a23-=t.a23,this.a24-=t.a24,this.a31-=t.a31,this.a32-=t.a32,this.a33-=t.a33,this.a34-=t.a34,this.a41-=t.a41,this.a42-=t.a42,this.a43-=t.a43,this.a44-=t.a44,this}subtractNew(t){return this.clone().subtract(t)}multiply(t){let e=this.a11,s=this.a12,r=this.a13,a=this.a14,n=this.a21,h=this.a22,l=this.a23,o=this.a24,u=this.a31,d=this.a32,c=this.a33,m=this.a34,p=this.a41,f=this.a42,g=this.a43,y=this.a44,x=t.a11,w=t.a12,v=t.a13,M=t.a14,z=t.a21,A=t.a22,N=t.a23,_=t.a24,T=t.a31,F=t.a32,R=t.a33,P=t.a34,E=t.a41,S=t.a42,L=t.a43,O=t.a44;return this.a11=x*e+w*n+v*u+M*p,this.a12=x*s+w*h+v*d+M*f,this.a13=x*r+w*l+v*c+M*g,this.a14=x*a+w*o+v*m+M*y,this.a21=z*e+A*n+N*u+_*p,this.a22=z*s+A*h+N*d+_*f,this.a23=z*r+A*l+N*c+_*g,this.a24=z*a+A*o+N*m+_*y,this.a31=T*e+F*n+R*u+P*p,this.a32=T*s+F*h+R*d+P*f,this.a33=T*r+F*l+R*c+P*g,this.a34=T*a+F*o+R*m+P*y,this.a41=E*e+S*n+L*u+O*p,this.a42=E*s+S*h+L*d+O*f,this.a43=E*r+S*l+L*c+O*g,this.a44=E*a+S*o+L*m+O*y,this}multiplyNew(t){return this.clone().multiply(t)}multiplyScalar(t){return this.a11*=t,this.a12*=t,this.a13*=t,this.a14*=t,this.a21*=t,this.a22*=t,this.a23*=t,this.a24*=t,this.a31*=t,this.a32*=t,this.a33*=t,this.a34*=t,this.a41*=t,this.a42*=t,this.a43*=t,this.a44*=t,this}multiplyScalarNew(t){return this.clone().multiplyScalar(t)}scale(t){return this.multiplyScalar(t)}scaleNew(t){return this.multiplyScalarNew(t)}scaleByVec3(t){let[e,s,r]=Array.isArray(t)?t:[t.x,t.y,t.z];return this.a11*=e,this.a12*=e,this.a13*=e,this.a14*=e,this.a21*=s,this.a22*=s,this.a23*=s,this.a24*=s,this.a31*=r,this.a32*=r,this.a33*=r,this.a34*=r,this}scaleByVec3New(t){return this.clone().scaleByVec3(t)}transform(t){let e=Array.isArray(t)?t:[t.x,t.y,t.z];return this.a41+=e[0],this.a42+=e[1],this.a43+=e[2],this}transformNew(t){return this.clone().transform(t)}transformTo(t){let e=Array.isArray(t)?t:[t.x,t.y,t.z];return this.a41=e[0],this.a42=e[1],this.a43=e[2],this}transformToNew(t){return this.clone().transformTo(t)}translate(t){let e=Array.isArray(t)?t:[t.x,t.y,t.z],s=e[0],r=e[1],a=e[2],n=this.a11,h=this.a12,l=this.a13,o=this.a14,u=this.a21,d=this.a22,c=this.a23,m=this.a24,p=this.a31,f=this.a32,g=this.a33,y=this.a34,x=this.a41,w=this.a42,v=this.a43,M=this.a44;return this.a41=n*s+u*r+p*a+x,this.a42=h*s+d*r+f*a+w,this.a43=l*s+c*r+g*a+v,this.a44=o*s+m*r+y*a+M,this}translateNew(t){return this.clone().translate(t)}rotate(t,e){let s,r,a;Array.isArray(e)?[s,r,a]=e:{x:s,y:r,z:a}=e;let n=Math.hypot(s,r,a);if(n<tt)return this;n=1/n;let h=s*n,l=r*n,o=a*n,u=Math.sin(t),d=Math.cos(t),c=1-d,m=this.a11,p=this.a12,f=this.a13,g=this.a14,y=this.a21,x=this.a22,w=this.a23,v=this.a24,M=this.a31,z=this.a32,A=this.a33,N=this.a34,_=h*h*c+d,T=l*h*c+o*u,F=o*h*c-l*u,R=h*l*c-o*u,P=l*l*c+d,E=o*l*c+h*u,S=h*o*c+l*u,L=l*o*c-h*u,O=o*o*c+d;return this.a11=m*_+y*T+M*F,this.a12=p*_+x*T+z*F,this.a13=f*_+w*T+A*F,this.a14=g*_+v*T+N*F,this.a21=m*R+y*P+M*E,this.a22=p*R+x*P+z*E,this.a23=f*R+w*P+A*E,this.a24=g*R+v*P+N*E,this.a31=m*S+y*L+M*O,this.a32=p*S+x*L+z*O,this.a33=f*S+w*L+A*O,this.a34=g*S+v*L+N*O,this}rotateNew(t,e){return this.clone().rotate(t,e)}invert(){let t=this.a11,e=this.a12,s=this.a13,r=this.a14,a=this.a21,n=this.a22,h=this.a23,l=this.a24,o=this.a31,u=this.a32,d=this.a33,c=this.a34,m=this.a41,p=this.a42,f=this.a43,g=this.a44,y=t*n-e*a,x=t*h-s*a,w=t*l-r*a,v=e*h-s*n,M=e*l-r*n,z=s*l-r*h,A=o*p-u*m,N=o*f-d*m,_=o*g-c*m,T=u*f-d*p,F=u*g-c*p,R=d*g-c*f,P=y*R-x*F+w*T+v*_-M*N+z*A;if(P){let E=1/P;this.a11=(n*R-h*F+l*T)*E,this.a12=(s*F-e*R-r*T)*E,this.a13=(p*z-f*M+g*v)*E,this.a14=(d*M-u*z-c*v)*E,this.a21=(h*_-a*R-l*N)*E,this.a22=(t*R-s*_+r*N)*E,this.a23=(f*w-m*z-g*x)*E,this.a24=(o*z-d*w+c*x)*E,this.a31=(a*F-n*_+l*A)*E,this.a32=(e*_-t*F-r*A)*E,this.a33=(m*M-p*w+g*y)*E,this.a34=(u*w-o*M-c*y)*E,this.a41=(n*N-a*T-h*A)*E,this.a42=(t*T-e*N+s*A)*E,this.a43=(p*x-m*v-f*y)*E,this.a44=(o*v-u*x+d*y)*E}return this}invertNew(){return this.clone().invert()}toString(){return`
      ${this.a11}, ${this.a12}, ${this.a13}, ${this.a14},
      ${this.a21}, ${this.a22}, ${this.a23}, ${this.a24},
      ${this.a31}, ${this.a32}, ${this.a33}, ${this.a34},
      ${this.a41}, ${this.a42}, ${this.a43}, ${this.a44}
    `}getTranslation(t){return t.x=this.a41,t.y=this.a42,t.z=this.a43,t}getScaling(t){return t.x=Math.hypot(this.a11,this.a12,this.a13),t.y=Math.hypot(this.a21,this.a22,this.a23),t.z=Math.hypot(this.a31,this.a32,this.a33),t}getRotation(t){let e=Math.hypot(this.a11,this.a12,this.a13),s=Math.hypot(this.a21,this.a22,this.a23),r=Math.hypot(this.a31,this.a32,this.a33);e=e===0?0:1/e,s=s===0?0:1/s,r=r===0?0:1/r;let a=this.a11*e,n=this.a12*e,h=this.a13*e,l=this.a21*s,o=this.a22*s,u=this.a23*s,d=this.a31*r,c=this.a32*r,m=this.a33*r,p=a+o+m,f=0;return p>0?(f=Math.sqrt(p+1)*2,t.x=(u-c)/f,t.y=(d-h)/f,t.z=(n-l)/f,t.w=.25*f):a>o&&a>m?(f=Math.sqrt(1+a-o-m)*2,t.x=.25*f,t.y=(n+l)/f,t.z=(d+h)/f,t.w=(u-c)/f):o>m?(f=Math.sqrt(1+o-a-m)*2,t.x=(n+l)/f,t.y=.25*f,t.z=(u+c)/f,t.w=(d-h)/f):(f=Math.sqrt(1+m-a-o)*2,t.x=(d+h)/f,t.y=(u+c)/f,t.z=.25*f,t.w=(n-l)/f),t}toArray(t,e=0){return t[e]=this.a11,t[e+1]=this.a12,t[e+2]=this.a13,t[e+3]=this.a14,t[e+4]=this.a21,t[e+5]=this.a22,t[e+6]=this.a23,t[e+7]=this.a24,t[e+8]=this.a31,t[e+9]=this.a32,t[e+10]=this.a33,t[e+11]=this.a34,t[e+12]=this.a41,t[e+13]=this.a42,t[e+14]=this.a43,t[e+15]=this.a44,t}#t=0;set a11(t){if(typeof t=="number")this.#t=t;else throw TypeError("a11 should be a number")}get a11(){return this.#t||0}#e=0;set a12(t){if(typeof t=="number")this.#e=t;else throw TypeError("a12 should be a number")}get a12(){return this.#e||0}#i=0;set a13(t){if(typeof t=="number")this.#i=t;else throw TypeError("a13 should be a number")}get a13(){return this.#i||0}#r=0;set a14(t){if(typeof t=="number")this.#r=t;else throw TypeError("a14 should be a number")}get a14(){return this.#r||0}#s=0;set a21(t){if(typeof t=="number")this.#s=t;else throw TypeError("a21 should be a number")}get a21(){return this.#s||0}#a=0;set a22(t){if(typeof t=="number")this.#a=t;else throw TypeError("a22 should be a number")}get a22(){return this.#a||0}#n=0;set a23(t){if(typeof t=="number")this.#n=t;else throw TypeError("a23 should be a number")}get a23(){return this.#n||0}#h=0;set a24(t){if(typeof t=="number")this.#h=t;else throw TypeError("a24 should be a number")}get a24(){return this.#h||0}#o=0;set a31(t){if(typeof t=="number")this.#o=t;else throw TypeError("a31 should be a number")}get a31(){return this.#o||0}#d=0;set a32(t){if(typeof t=="number")this.#d=t;else throw TypeError("a32 should be a number")}get a32(){return this.#d||0}#c=0;set a33(t){if(typeof t=="number")this.#c=t;else throw TypeError("a33 should be a number")}get a33(){return this.#c||0}#m=0;set a34(t){if(typeof t=="number")this.#m=t;else throw TypeError("a34 should be a number")}get a34(){return this.#m||0}#l=0;set a41(t){if(typeof t=="number")this.#l=t;else throw TypeError("a41 should be a number")}get a41(){return this.#l||0}#u=0;set a42(t){if(typeof t=="number")this.#u=t;else throw TypeError("a42 should be a number")}get a42(){return this.#u||0}#f=0;set a43(t){if(typeof t=="number")this.#f=t;else throw TypeError("a43 should be a number")}get a43(){return this.#f||0}#g=0;set a44(t){if(typeof t=="number")this.#g=t;else throw TypeError("a44 should be a number")}get a44(){return this.#g||0}get frobeniusnorm(){return Math.hypot(...this.array)}get translation(){return this.getTranslation(new C)}get scaling(){return this.getScaling(new C)}get rotation(){return this.getRotation(new ot)}get determinantFunction(){let t=this.a11*this.a22-this.a12*this.a21,e=this.a11*this.a23-this.a13*this.a21,s=this.a11*this.a24-this.a14*this.a21,r=this.a12*this.a23-this.a13*this.a22,a=this.a12*this.a24-this.a14*this.a22,n=this.a13*this.a24-this.a14*this.a23,h=this.a31*this.a42-this.a32*this.a41,l=this.a31*this.a43-this.a33*this.a41,o=this.a31*this.a44-this.a34*this.a41,u=this.a32*this.a43-this.a33*this.a42,d=this.a32*this.a44-this.a34*this.a42,c=this.a33*this.a44-this.a34*this.a43;return{f:{b00:t,b01:e,b02:s,b03:r,b04:a,b05:n,b06:h,b07:l,b08:o,b09:u,b10:d,b11:c},determinant:t*c-e*d+s*u+r*o-a*l+n*h}}get determinant(){let t=this.a11,e=this.a12,s=this.a13,r=this.a14,a=this.a21,n=this.a22,h=this.a23,l=this.a24,o=this.a31,u=this.a32,d=this.a33,c=this.a34,m=this.a41,p=this.a42,f=this.a43,g=this.a44,y=t*n-e*a,x=t*h-s*a,w=t*l-r*a,v=e*h-s*n,M=e*l-r*n,z=s*l-r*h,A=o*p-u*m,N=o*f-d*m,_=o*g-c*m,T=u*f-d*p,F=u*g-c*p;return y*(d*g-c*f)-x*F+w*T+v*_-M*N+z*A}get array(){return[this.a11,this.a12,this.a13,this.a14,this.a21,this.a22,this.a23,this.a24,this.a31,this.a32,this.a33,this.a34,this.a41,this.a42,this.a43,this.a44]}static fromRotation(t,e){return new B().rotate(t,e)}static fromXRotation(t){let e=Math.sin(t),s=Math.cos(t);return new B(1,0,0,0,0,s,e,0,0,-e,s,0,0,0,0,1)}static fromYRotation(t){let e=Math.sin(t),s=Math.cos(t);return new B(s,0,-e,0,0,1,0,0,e,0,s,0,0,0,0,1)}static fromZRotation(t){let e=Math.sin(t),s=Math.cos(t);return new B(s,e,0,0,-e,s,0,0,0,0,1,0,0,0,0,1)}static fromScalingVec3(t){let e=Array.isArray(t)?t:[t.x,t.y,t.z];return new B(e[0],0,0,0,0,e[1],0,0,0,0,e[2],0,0,0,0,1)}static fromTranslatingVec3(t){let e=Array.isArray(t)?t:[t.x,t.y,t.z];return new B(1,0,0,0,0,1,0,0,0,0,1,0,e[0],e[1],e[2],1)}static fromQuat(t){let e=Array.isArray(t)?t:[t.x,t.y,t.z,t.w],[s,r,a,n]=e,[h,l,o]=e.map(w=>w*2),u=s*h,d=r*h,c=r*l,m=a*h,p=a*l,f=a*o,g=n*h,y=n*l,x=n*o;return new B(1-c-f,d+x,m-y,0,d-x,1-u-f,p+g,0,m+y,p-g,1-u-c,0,0,0,0,1)}static fromRotationTranslationScale(t,e,s){return new B().resetToRotationTranslationScale(t,e,s)}static fromRotationTranslationScaleOrigin(t,e,s,r){let a=Array.isArray(t)?t:[t.x,t.y,t.z,t.w],n=Array.isArray(e)?e:[e.x,e.y,e.z],h=Array.isArray(s)?s:[s.x,s.y,s.z],l=Array.isArray(r)?r:[r.x,r.y,r.z],o=a[0]+a[0],u=a[1]+a[1],d=a[2]+a[2],c=a[0]*o,m=a[0]*u,p=a[0]*d,f=a[1]*u,g=a[1]*d,y=a[2]*d,x=a[3]*o,w=a[3]*u,v=a[3]*d,M=h[0],z=h[1],A=h[2],N=l[0],_=l[1],T=l[2],F=(1-(f+y))*M,R=(m+v)*M,P=(p-w)*M,E=(m-v)*z,S=(1-(c+y))*z,L=(g+x)*z,O=(p+w)*A,Z=(g-x)*A,ct=(1-(c+f))*A;return new B(F,R,P,0,E,S,L,0,O,Z,ct,0,n[0]+N-(F*N+E*_+O*T),n[1]+_-(R*N+S*_+Z*T),n[2]+T-(P*N+L*_+ct*T),1)}static frustum(t,e,s,r,a,n){let h=1/(e-t),l=1/(r-s),o=1/(a-n);return new B(a*2*h,0,0,0,0,a*2*l,0,0,(e+t)*h,(r+s)*l,(n+a)*o,-1,0,0,n*a*2*o,0)}static perspective(t,e,s,r){let a=1/Math.tan(t/2),n,h,l;return r!=null&&r!==1/0?(n=1/(s-r),h=(r+s)*n,l=2*r*s*n):(h=-1,l=-2*s),new B(a/e,0,0,0,0,a,0,0,0,0,h,-1,0,0,l,0)}static ortho(t,e,s,r,a,n){let h=1/(t-e),l=1/(s-r),o=1/(a-n);return new B(-2*h,0,0,0,0,-2*l,0,0,0,0,2*o,0,(t+e)*h,(r+s)*l,(n+a)*o,1)}static lookAt(t,e,s){let r=Array.isArray(t)?t:[t.x,t.y,t.z],a=Array.isArray(e)?e:[e.x,e.y,e.z],n=Array.isArray(s)?s:[s.x,s.y,s.z],h=new C(...r),l=new C(...a),o=new C(...n);if(Math.abs(h.x-l.x)<tt&&Math.abs(h.y-l.y)<tt&&Math.abs(h.z-l.z)<tt)return new B;let u=h.subtractNew(l),d=1/Math.hypot(u.x,u.y,u.z);u.x*=d,u.y*=d,u.z*=d;let c=new C(o.y*u.z-o.z*u.y,o.z*u.x-o.x*u.z,o.x*u.y-o.y*u.x);d=Math.hypot(c.x,c.y,c.z),d?(d=1/d,c.x*=d,c.y*=d,c.z*=d):c.reset(0,0,0);let m=new C(u.y*c.z-u.z*c.y,u.z*c.x-u.x*c.z,u.x*c.y-u.y*c.x);return d=Math.hypot(m.x,m.y,m.z),d?(d=1/d,m.x*=d,m.y*=d,m.z*=d):m.reset(0,0,0),new B(c.x,m.x,u.x,0,c.y,m.y,u.y,0,c.z,m.z,u.z,0,-(c.x*h.x+c.y*h.y+c.z*h.z),-(m.x*h.x+m.y*h.y+m.z*h.z),-(u.x*h.x+u.y*h.y+u.z*h.z),1)}static targetTo(t,e,s){let r=Array.isArray(t)?t:[t.x,t.y,t.z],a=Array.isArray(e)?e:[e.x,e.y,e.z],n=Array.isArray(s)?s:[s.x,s.y,s.z],h=new C(...r),l=new C(...a),o=new C(...n),u=h.subtractNew(l),d=u.lengthSquared;d>0?(d=1/Math.sqrt(d),u.x*=d,u.y*=d,u.z*=d):u.z=1;let c=new C(o.y*u.z-o.z*u.y,o.z*u.x-o.x*u.z,o.x*u.y-o.y*u.x);return d=c.lengthSquared,d===0&&(o.z?o.x+=1e-6:o.y?o.z+=1e-6:o.y+=1e-6,c.reset(o.y*u.z-o.z*u.y,o.z*u.x-o.x*u.z,o.x*u.y-o.y*u.x),d=c.lengthSquared),d=1/Math.sqrt(d),c.x*=d,c.y*=d,c.z*=d,new B(c.x,c.y,c.z,0,u.y*c.z-u.z*c.y,u.z*c.x-u.x*c.z,u.x*c.y-u.y*c.x,0,u.x,u.y,u.z,0,h.x,h.y,h.z,1)}[Symbol.iterator](){return this.array[Symbol.iterator]()}};function Rt(i,t,e){let s=t.a11,r=t.a12,a=t.a13,n=t.a14,h=t.a21,l=t.a22,o=t.a23,u=t.a24,d=t.a31,c=t.a32,m=t.a33,p=t.a34,f=t.a41,g=t.a42,y=t.a43,x=t.a44,w=e.a11,v=e.a12,M=e.a13,z=e.a14,A=e.a21,N=e.a22,_=e.a23,T=e.a24,F=e.a31,R=e.a32,P=e.a33,E=e.a34,S=e.a41,L=e.a42,O=e.a43,Z=e.a44;return i.a11=w*s+v*h+M*d+z*f,i.a12=w*r+v*l+M*c+z*g,i.a13=w*a+v*o+M*m+z*y,i.a14=w*n+v*u+M*p+z*x,i.a21=A*s+N*h+_*d+T*f,i.a22=A*r+N*l+_*c+T*g,i.a23=A*a+N*o+_*m+T*y,i.a24=A*n+N*u+_*p+T*x,i.a31=F*s+R*h+P*d+E*f,i.a32=F*r+R*l+P*c+E*g,i.a33=F*a+R*o+P*m+E*y,i.a34=F*n+R*u+P*p+E*x,i.a41=S*s+L*h+O*d+Z*f,i.a42=S*r+L*l+O*c+Z*g,i.a43=S*a+L*o+O*m+Z*y,i.a44=S*n+L*u+O*p+Z*x,i}function Ft(i){let t=i.a11*i.a22-i.a12*i.a21,e=i.a11*i.a23-i.a13*i.a21,s=i.a11*i.a24-i.a14*i.a21,r=i.a12*i.a23-i.a13*i.a22,a=i.a12*i.a24-i.a14*i.a22,n=i.a13*i.a24-i.a14*i.a23,h=i.a31*i.a42-i.a32*i.a41,l=i.a31*i.a43-i.a33*i.a41,o=i.a31*i.a44-i.a34*i.a41,u=i.a32*i.a43-i.a33*i.a42,d=i.a32*i.a44-i.a34*i.a42;return t*(i.a33*i.a44-i.a34*i.a43)-e*d+s*u+r*o-a*l+n*h}function Jt(i,t,e,s){let r=t.x,a=t.y,n=t.z,h=t.w,l=r+r,o=a+a,u=n+n,d=r*l,c=r*o,m=r*u,p=a*o,f=a*u,g=n*u,y=h*l,x=h*o,w=h*u,v=s.x,M=s.y,z=s.z;return i.a11=(1-(p+g))*v,i.a12=(c+w)*v,i.a13=(m-x)*v,i.a14=0,i.a21=(c-w)*M,i.a22=(1-(d+g))*M,i.a23=(f+y)*M,i.a24=0,i.a31=(m+x)*z,i.a32=(f-y)*z,i.a33=(1-(d+p))*z,i.a34=0,i.a41=e.x,i.a42=e.y,i.a43=e.z,i.a44=1,i}function Pt(i,t){let e=t.a11,s=t.a12,r=t.a13,a=t.a14,n=t.a21,h=t.a22,l=t.a23,o=t.a24,u=t.a31,d=t.a32,c=t.a33,m=t.a34,p=t.a41,f=t.a42,g=t.a43,y=t.a44,x=e*h-s*n,w=e*l-r*n,v=e*o-a*n,M=s*l-r*h,z=s*o-a*h,A=r*o-a*l,N=u*f-d*p,_=u*g-c*p,T=u*y-m*p,F=d*g-c*f,R=d*y-m*f,P=c*y-m*g,E=x*P-w*R+v*F+M*T-z*_+A*N;if(!E)return!1;let S=1/E;return i.a11=(h*P-l*R+o*F)*S,i.a12=(l*T-n*P-o*_)*S,i.a13=(n*R-h*T+o*N)*S,i.a21=(r*R-s*P-a*F)*S,i.a22=(e*P-r*T+a*_)*S,i.a23=(s*T-e*R-a*N)*S,i.a31=(f*A-g*z+y*M)*S,i.a32=(g*v-p*A-y*w)*S,i.a33=(p*z-f*v+y*x)*S,!0}function te(i,t){let e=Math.sin(t.x*.5),s=Math.cos(t.x*.5),r=Math.sin(t.y*.5),a=Math.cos(t.y*.5),n=Math.sin(t.z*.5),h=Math.cos(t.z*.5);return i.x=e*a*h+s*r*n,i.y=s*r*h-e*a*n,i.z=s*a*n-e*r*h,i.w=s*a*h+e*r*n,i}function et(i,t){return t[0]=i.a11,t[1]=i.a12,t[2]=i.a13,t[3]=i.a14,t[4]=i.a21,t[5]=i.a22,t[6]=i.a23,t[7]=i.a24,t[8]=i.a31,t[9]=i.a32,t[10]=i.a33,t[11]=i.a34,t[12]=i.a41,t[13]=i.a42,t[14]=i.a43,t[15]=i.a44,t}function ee(i,t){return t[0]=i.a11,t[1]=i.a12,t[2]=i.a13,t[3]=i.a21,t[4]=i.a22,t[5]=i.a23,t[6]=i.a31,t[7]=i.a32,t[8]=i.a33,t}var ie=class{parent;name="";children;visible;matrix;worldMatrix;matrixAutoUpdate;worldMatrixNeedsUpdate=!1;position;quaternion;scale;rotation;up;constructor(){this.parent=null,this.children=[],this.visible=!0,this.matrix=new q,this.worldMatrix=new q,this.matrixAutoUpdate=!0,this.position=new C,this.quaternion=new ot,this.scale=new C(1,1,1),this.rotation=new C,this.up=new C(0,1,0)}updateRotation(){te(this.quaternion,this.rotation)}updateQuaternion(){let i=q.fromQuat(this.quaternion);this.rotation=C.fromRotationMatrix(i)||new C}setParent(i,t=!0){this.parent&&i!==this.parent&&this.parent.removeChild(this,!1),this.parent=i,t&&i&&i.addChild(this,!1)}addChild(i,t=!0){~this.children.indexOf(i)||this.children.push(i),t&&i.setParent(this,!1)}removeChild(i,t=!0){~this.children.indexOf(i)&&this.children.splice(this.children.indexOf(i),1),t&&i.setParent(null,!1)}updateMatrixWorld(i){this.matrixAutoUpdate&&this.updateMatrix(),(this.worldMatrixNeedsUpdate||i)&&(this.parent===null||this.parent===void 0?this.worldMatrix.resetToMat4(this.matrix):Rt(this.worldMatrix,this.parent.worldMatrix,this.matrix),this.worldMatrixNeedsUpdate=!1,i=!0);for(let t=0,e=this.children.length;t<e;t++)this.children[t].updateMatrixWorld(i)}updateMatrix(){Jt(this.matrix,this.quaternion,this.position,this.scale),this.worldMatrixNeedsUpdate=!0}traverse(i){if(!i(this))for(let t=0,e=this.children.length;t<e;t++)this.children[t].traverse(i)}decompose(){this.position=this.matrix.translation,this.quaternion=this.matrix.rotation,this.scale=this.matrix.scaling;let i=q.fromQuat(this.quaternion);this.rotation=C.fromRotationMatrix(i)||new C}lookAt(i,t=!1){this.matrix=t?q.targetTo(this.position,i,this.up):q.targetTo(i,this.position,this.up),this.quaternion=this.matrix.rotation;let e=q.fromQuat(this.quaternion);this.rotation=C.fromRotationMatrix(e)||new C,this.updateRotation()}},se=0,Ct=class extends ie{id;gl;program;frustumCulled;renderOrder=0;zDepth=0;constructor(i,{frustumCulled:t=!0,renderOrder:e=0}={}){super(),i.canvas||console.error("WTCGLRenderingContext should be passed as the first argument to Object"),this.gl=i,this.id=se++,this.frustumCulled=t,this.renderOrder=e}draw(...i){}},Lt=class{dpr;#t=new b;alpha;colour;depth;stencil;premultipliedAlpha;autoClear;#e=[0,0,0,0];gl;state;#i=new Map;parameters;currentGeometry="";currentProgram=-1;#r;contextLost=!1;contextVersion=0;onContextLost;onContextRestored;#s=new Set;#a=new WeakMap;constructor({canvas:i,width:t=300,height:e=150,dpr:s=Math.min(globalThis.devicePixelRatio??1,2),alpha:r=!1,depth:a=!0,stencil:n=!1,antialias:h=!1,premultipliedAlpha:l=!1,preserveDrawingBuffer:o=!1,powerPreference:u="default",autoClear:d=!0,clearColour:c}={}){let m={alpha:r,depth:a,stencil:n,antialias:h,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:u};this.#r=!i,i??=document.createElement("canvas"),this.dpr=s,this.alpha=r,this.colour=!0,this.depth=a,this.stencil=n,this.premultipliedAlpha=l,this.autoClear=d;let p=i.getContext("webgl2",m);if(!p)throw Error("Unable to create a WebGL2 context");this.gl=p,this.gl.renderer=this,this.dimensions=new b(t,e),this.state=this.#n(),this.#h(),this.parameters=this.#o(),c&&(this.clearColour=c),i.addEventListener("webglcontextlost",this.#c),i.addEventListener("webglcontextrestored",this.#m)}#n(){return{blendFunc:{src:this.gl.ONE,dst:this.gl.ZERO},blendEquation:{modeRGB:this.gl.FUNC_ADD,modeAlpha:this.gl.FUNC_ADD},cullFace:null,frontFace:this.gl.CCW,depthMask:!0,depthFunc:this.gl.LESS,premultiplyAlpha:!1,flipY:!1,unpackAlignment:4,framebuffer:null,viewport:{width:null,height:null,x:0,y:0},scissor:{width:null,height:null,x:null,y:null},textureUnits:[],activeTextureUnit:0,boundBuffer:null,uniformLocations:new Map}}#h(){this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")}#o(){return{maxTextureUnits:this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),maxAnisotropy:this.#d()}}#d(){let i=this.getExtension("EXT_texture_filter_anisotropic");return i?this.gl.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}#c=i=>{i.preventDefault(),this.contextLost=!0,this.onContextLost?.()};#m=()=>{this.state=this.#n(),this.#i.clear(),this.#h(),this.parameters=this.#o(),this.currentProgram=-1,this.currentGeometry="",this.clearColour=this.#e,this.#l=!0,this.#u=yt(),this.contextVersion++,this.contextLost=!1;for(let i of this.#s){let t=i.deref();t?t.restoreContext():this.#s.delete(i)}this.onContextRestored?.()};track(i){if(this.#a.has(i))return;let t=new WeakRef(i);this.#a.set(i,t),this.#s.add(t)}untrack(i){let t=this.#a.get(i);t&&(this.#s.delete(t),this.#a.delete(i))}dispose(){let i=this.gl.canvas;i.removeEventListener("webglcontextlost",this.#c),i.removeEventListener("webglcontextrestored",this.#m),this.#s.clear(),this.state.uniformLocations.clear(),this.state.textureUnits=[],this.currentProgram=-1,this.currentGeometry="",this.#r&&this.getExtension("WEBGL_lose_context")?.loseContext()}set dimensions(i){this.#t=i,this.gl.canvas.width=i.width*this.dpr,this.gl.canvas.height=i.height*this.dpr}get dimensions(){return this.#t}setViewport(i,t){(this.state.viewport.width!==i.width||this.state.viewport.height!==i.height||this.state.viewport.x!==t.x||this.state.viewport.y!==t.y)&&(this.state.viewport.width=i.width,this.state.viewport.height=i.height,this.state.viewport.x=t.x,this.state.viewport.y=t.y,this.gl.viewport(t.x,t.y,i.width,i.height))}setScissor(i,t){let e=this.state.scissor;(e.width!==i.width||e.height!==i.height||e.x!==t.x||e.y!==t.y)&&(e.width=i.width,e.height=i.height,e.x=t.x,e.y=t.y,this.gl.scissor(t.x,t.y,i.width,i.height))}enable(i){this.state[i]!==!0&&(this.gl.enable(i),this.state[i]=!0)}disable(i){this.state[i]!==!1&&(this.gl.disable(i),this.state[i]=!1)}setBlendFunc(i,t,e,s){(this.state.blendFunc.src!==i||this.state.blendFunc.dst!==t||this.state.blendFunc.srcAlpha!==e||this.state.blendFunc.dstAlpha!==s)&&(this.state.blendFunc.src=i,this.state.blendFunc.dst=t,this.state.blendFunc.srcAlpha=e,this.state.blendFunc.dstAlpha=s,e!==void 0&&s!==void 0?this.gl.blendFuncSeparate(i,t,e,s):this.gl.blendFunc(i,t))}setBlendEquation(i,t){i||=this.gl.FUNC_ADD,(this.state.blendEquation.modeRGB!==i||this.state.blendEquation.modeAlpha!==t)&&(this.state.blendEquation.modeRGB=i,this.state.blendEquation.modeAlpha=t,t===void 0?this.gl.blendEquation(i):this.gl.blendEquationSeparate(i,t))}set cullFace(i){this.state.cullFace!==i&&(this.state.cullFace=i,this.gl.cullFace(i))}get cullFace(){return this.state.cullFace}set frontFace(i){this.state.frontFace!==i&&(this.state.frontFace=i,this.gl.frontFace(i))}get frontFace(){return this.state.frontFace}set clearColour(i){this.#e=[i[0],i[1],i[2],i[3]],this.gl.clearColor(i[0],i[1],i[2],i[3])}get clearColour(){return[...this.#e]}set depthMask(i){this.state.depthMask!==i&&(this.state.depthMask=i,this.gl.depthMask(i))}get depthMask(){return this.state.depthMask}set depthFunc(i){this.state.depthFunc!==i&&(this.state.depthFunc=i,this.gl.depthFunc(i))}get depthFunc(){return this.state.depthFunc}#l=!0;#u=yt();set colourWrite(i){this.#l!==i&&(this.#l=i,this.gl.colorMask(i,i,i,i))}get colourWrite(){return this.#l}setStencil(i){let t=this.gl,e=this.#u;if(!i){e.enabled&&=(t.disable(t.STENCIL_TEST),!1);return}let s=!e.enabled;s&&(t.enable(t.STENCIL_TEST),e.enabled=!0),(s||e.func!==i.func||e.ref!==i.ref||e.mask!==i.mask)&&(t.stencilFunc(i.func,i.ref,i.mask),e.func=i.func,e.ref=i.ref,e.mask=i.mask),(s||e.fail!==i.fail||e.zfail!==i.zfail||e.zpass!==i.zpass)&&(t.stencilOp(i.fail,i.zfail,i.zpass),e.fail=i.fail,e.zfail=i.zfail,e.zpass=i.zpass),(s||e.writeMask!==i.writeMask)&&(t.stencilMask(i.writeMask),e.writeMask=i.writeMask)}set activeTexture(i){this.state.activeTextureUnit!==i&&(this.state.activeTextureUnit=i,this.gl.activeTexture(this.gl.TEXTURE0+i))}get activeTexture(){return this.state.activeTextureUnit}bindFramebuffer({target:i=this.gl.FRAMEBUFFER,buffer:t=null}={}){this.state.framebuffer!==t&&(this.state.framebuffer=t,this.gl.bindFramebuffer(i,t))}getExtension(i){return this.#i.has(i)||this.#i.set(i,this.gl.getExtension(i)),this.#i.get(i)}bindVertexArray(i,t=""){this.gl.bindVertexArray(i),this.currentGeometry=t}sortOpaque(i,t){return i.renderOrder===t.renderOrder?i.program?.id===t.program?.id?i.zDepth===t.zDepth?t.id-i.id:i.zDepth-t.zDepth:(i.program?.id??0)-(t.program?.id??0):i.renderOrder-t.renderOrder}sortTransparent(i,t){return i.renderOrder===t.renderOrder?i.zDepth===t.zDepth?t.id-i.id:t.zDepth-i.zDepth:i.renderOrder-t.renderOrder}sortUI(i,t){return i.renderOrder===t.renderOrder?i.program?.id===t.program?.id?t.id-i.id:(i.program?.id??0)-(t.program?.id??0):i.renderOrder-t.renderOrder}getRenderList({scene:i,camera:t,frustumCull:e,sort:s}){return this.#b(i,t,e,s,{list:[],opaque:[],transparent:[],ui:[]})}#f={list:[],opaque:[],transparent:[],ui:[]};#g={};#y=0;#p=new b;#v=new b;#w=new b;#x=new b;#b(i,t,e,s,r){let{list:a,opaque:n,transparent:h,ui:l}=r;t&&e&&t.updateFrustum();let o=Ot(i,e?t:void 0,a,0);if(a.length=o,!s)return a;let u=0,d=0,c=0,m=t?.projectionViewMatrix;for(let f=0;f<o;f++){let g=a[f],{program:y}=g;if(y&&!y.transparent?n[u++]=g:y?.depthTest?h[d++]=g:l[c++]=g,g.renderOrder!==0||!y?.depthTest||!m)continue;let x=g.worldMatrix,w=x.a41,v=x.a42,M=x.a43,z=m.a14*w+m.a24*v+m.a34*M+m.a44||1;g.zDepth=(m.a13*w+m.a23*v+m.a33*M+m.a43)/z}n.length=u,h.length=d,l.length=c,n.sort(this.sortOpaque),h.sort(this.sortTransparent),l.sort(this.sortUI);let p=0;for(let f=0;f<u;f++)a[p++]=n[f];for(let f=0;f<d;f++)a[p++]=h[f];for(let f=0;f<c;f++)a[p++]=l[f];return a}render({scene:i,camera:t,target:e=null,update:s=!0,sort:r=!0,frustumCull:a=!0,clear:n,viewport:h,scissor:l}){if(this.contextLost)return;e===null?(this.bindFramebuffer(),h?this.setViewport(...h):(this.#p.x=this.dimensions.x*this.dpr,this.#p.y=this.dimensions.y*this.dpr,this.setViewport(this.#p,this.#v))):(this.bindFramebuffer(e),h?this.setViewport(...h):(this.#p.x=e.width,this.#p.y=e.height,this.setViewport(this.#p,this.#v)));let o=!!l&&this.state[this.gl.SCISSOR_TEST]!==!0;if(l){if(l===!0){let m=this.state.viewport;this.#w.x=m.width??0,this.#w.y=m.height??0,this.#x.x=m.x??0,this.#x.y=m.y??0,this.setScissor(this.#w,this.#x)}else this.setScissor(...l);this.enable(this.gl.SCISSOR_TEST)}if(n||this.autoClear&&n!==!1){let m=e?e.depth:this.depth,p=e?e.stencil:this.stencil;m&&(this.enable(this.gl.DEPTH_TEST),this.depthMask=!0),this.colour&&(this.colourWrite=!0),p&&this.#u.writeMask!==255&&(this.gl.stencilMask(255),this.#u.writeMask=255),this.gl.clear((this.colour?this.gl.COLOR_BUFFER_BIT:0)|(m?this.gl.DEPTH_BUFFER_BIT:0)|(p?this.gl.STENCIL_BUFFER_BIT:0))}s&&i.updateMatrixWorld(),t&&t.updateMatrixWorld();let u=this.#y>0,d=this.#b(i,t,a,r,u?{list:[],opaque:[],transparent:[],ui:[]}:this.#f),c=u?{camera:t}:this.#g;c.camera=t,this.#y++;try{for(let m=0;m<d.length;m++)d[m].draw(c)}finally{this.#y--,c.camera=void 0,o&&this.disable(this.gl.SCISSOR_TEST)}}};function yt(){return{enabled:!1,func:519,ref:0,mask:255,writeMask:255,fail:7680,zfail:7680,zpass:7680}}function Ot(i,t,e,s){if(!i.visible)return s;i instanceof Ct&&(!t||!i.frustumCulled||t.frustumIntersects(i))&&(e[s++]=i);let r=i.children;for(let a=0;a<r.length;a++)s=Ot(r[a],t,e,s);return s}var wt=new Uint8Array(4),re=1,st=class ut{id;gl;image;data=null;texture;width=0;height=0;target;type;format;internalFormat;minFilter;magFilter;wrapS;wrapT;generateMipmaps;premultiplyAlpha;flipY;unpackAlignment;anisotropy;compareFunc;level;store;state;needsUpdate;#t;static async fromURL(t,e,{signal:s,...r}={}){let a=await fetch(e,{signal:s});if(!a.ok)throw Error(`Texture.fromURL: ${e} failed with ${a.status} ${a.statusText}`);return ut.fromBlob(t,await a.blob(),r)}static async fromBlob(t,e,s={}){let{flipY:r=!0,premultiplyAlpha:a=!1}=s,n=await createImageBitmap(e,{imageOrientation:r?"flipY":"from-image",premultiplyAlpha:a?"premultiply":"none",colorSpaceConversion:"none"});return new ut(t,{...s,image:n})}constructor(t,{image:e,data:s,target:r=t.TEXTURE_2D,type:a=t.UNSIGNED_BYTE,format:n=t.RGBA,internalFormat:h=n,wrapS:l=t.CLAMP_TO_EDGE,wrapT:o=t.CLAMP_TO_EDGE,generateMipmaps:u=!0,minFilter:d=u?t.NEAREST_MIPMAP_LINEAR:t.LINEAR,magFilter:c=t.LINEAR,premultiplyAlpha:m=!1,unpackAlignment:p=4,flipY:f=r==t.TEXTURE_2D,anisotropy:g=0,compareFunc:y=null,level:x=0,width:w,height:v=w}={}){this.gl=t,this.id=re++,e&&(this.image=e),s&&(this.data=s),this.target=r,this.type=a,this.format=n,this.internalFormat=h,this.minFilter=d,this.magFilter=c,this.wrapS=l,this.wrapT=o,this.generateMipmaps=u,this.premultiplyAlpha=m,this.unpackAlignment=p,this.flipY=f,this.anisotropy=Math.min(g,this.gl.renderer.parameters.maxAnisotropy),this.compareFunc=y,this.level=x,w&&(this.width=w),v&&(this.height=v),this.texture=this.gl.createTexture(),this.store={image:void 0},this.state=xt(t),this.needsUpdate=!0,this.#t=t.renderer.contextVersion,t.renderer.track(this)}restoreContext(){this.#t!==this.gl.renderer.contextVersion&&(this.#t=this.gl.renderer.contextVersion,this.texture=this.gl.createTexture(),this.store.image=void 0,this.state=xt(this.gl),this.needsUpdate=!0)}bind(){this.gl.renderer.state.textureUnits[this.gl.renderer.state.activeTextureUnit]!==this.id&&(this.gl.bindTexture(this.target,this.texture),this.gl.renderer.state.textureUnits[this.gl.renderer.state.activeTextureUnit]=this.id)}#e(){let t=this.state;return this.minFilter!==t.minFilter||this.magFilter!==t.magFilter||this.wrapS!==t.wrapS||this.wrapT!==t.wrapT||this.anisotropy!==t.anisotropy||this.compareFunc!==t.compareFunc}#i(){if(this.minFilter!==this.state.minFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MIN_FILTER,this.minFilter),this.state.minFilter=this.minFilter),this.magFilter!==this.state.magFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MAG_FILTER,this.magFilter),this.state.magFilter=this.magFilter),this.wrapS!==this.state.wrapS&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_S,this.wrapS),this.state.wrapS=this.wrapS),this.wrapT!==this.state.wrapT&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_T,this.wrapT),this.state.wrapT=this.wrapT),this.anisotropy!==this.state.anisotropy){let t=this.gl.renderer.getExtension("EXT_texture_filter_anisotropic");t&&this.gl.texParameterf(this.target,t.TEXTURE_MAX_ANISOTROPY_EXT,Math.max(1,this.anisotropy)),this.state.anisotropy=this.anisotropy}this.compareFunc!==this.state.compareFunc&&(this.compareFunc===null?this.gl.texParameteri(this.target,this.gl.TEXTURE_COMPARE_MODE,this.gl.NONE):(this.state.compareFunc===null&&this.gl.texParameteri(this.target,this.gl.TEXTURE_COMPARE_MODE,this.gl.COMPARE_REF_TO_TEXTURE),this.gl.texParameteri(this.target,this.gl.TEXTURE_COMPARE_FUNC,this.compareFunc)),this.state.compareFunc=this.compareFunc)}update(t=0){let e=!(this.image===this.store.image&&!this.needsUpdate),s=this.#e();if((e||s||this.gl.renderer.state.textureUnits[t]!==this.id)&&(this.gl.renderer.activeTexture=t,this.bind()),s&&this.#i(),e){if(this.needsUpdate=!1,this.flipY!==this.gl.renderer.state.flipY&&(this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL,this.flipY),this.gl.renderer.state.flipY=this.flipY),this.premultiplyAlpha!==this.gl.renderer.state.premultiplyAlpha&&(this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,this.premultiplyAlpha),this.gl.renderer.state.premultiplyAlpha=this.premultiplyAlpha),this.unpackAlignment!==this.gl.renderer.state.unpackAlignment&&(this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,this.unpackAlignment),this.gl.renderer.state.unpackAlignment=this.unpackAlignment),this.image||this.data){let r=this.image;if(r&&!Array.isArray(r)&&("videoWidth"in r?(this.width=r.videoWidth,this.height=r.videoHeight):"naturalWidth"in r?(this.width=r.naturalWidth,this.height=r.naturalHeight):(this.width=r.width,this.height=r.height)),this.target===this.gl.TEXTURE_CUBE_MAP&&Array.isArray(this.image))for(let a=0;a<6;a++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+a,this.level,this.internalFormat,this.format,this.type,this.image[a]);else ArrayBuffer.isView(this.data)?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,this.data):this.image&&!Array.isArray(this.image)&&this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,this.image);this.generateMipmaps&&this.gl.generateMipmap(this.target)}else if(this.target===this.gl.TEXTURE_CUBE_MAP)for(let r=0;r<6;r++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+r,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,wt);else this.width?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,null):this.gl.texImage2D(this.target,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,wt);this.store.image=this.image}}remove(){let{textureUnits:t}=this.gl.renderer.state;for(let e=0;e<t.length;e++)t[e]===this.id&&(t[e]=-1);this.gl.deleteTexture(this.texture),this.gl.renderer.untrack(this)}};function xt(i){return{minFilter:i.NEAREST_MIPMAP_LINEAR,magFilter:i.LINEAR,wrapS:i.REPEAT,wrapT:i.REPEAT,anisotropy:0,compareFunc:null}}var j=class{name;value;kind;warned=!1;constructor({name:i="uniform",value:t=[1,1],kind:e="float_vec2"}={}){this.name=i,this.value=t,this.kind=e}setUniform(i,t,e,s=this.value){let r=i.renderer.state.uniformLocations.get(e);if(vt(s))if(r===void 0||!vt(r)||r.length!==s.length)i.renderer.state.uniformLocations.set(e,s.slice(0));else{if(le(r,s))return;ue(r,s),i.renderer.state.uniformLocations.set(e,r)}else{if(r===s)return;i.renderer.state.uniformLocations.set(e,s)}let a=s;switch(t){case 5126:return typeof a=="number"?i.uniform1f(e,a):i.uniform1fv(e,a);case 35664:return i.uniform2fv(e,a);case 35665:return i.uniform3fv(e,a);case 35666:return i.uniform4fv(e,a);case 35670:case 5124:case 35678:case 35679:case 35680:case 35682:case 36289:case 36292:case 36293:case 36298:case 36299:case 36300:case 36303:case 36306:case 36307:case 36308:case 36311:return a?.length?i.uniform1iv(e,a):i.uniform1i(e,a);case 35671:case 35667:return i.uniform2iv(e,a);case 35672:case 35668:return i.uniform3iv(e,a);case 35673:case 35669:return i.uniform4iv(e,a);case 5125:return a?.length?i.uniform1uiv(e,a):i.uniform1ui(e,a);case 36294:return i.uniform2uiv(e,a);case 36295:return i.uniform3uiv(e,a);case 36296:return i.uniform4uiv(e,a);case 35674:return i.uniformMatrix2fv(e,!1,a);case 35675:return i.uniformMatrix3fv(e,!1,a);case 35676:return a===null?void 0:i.uniformMatrix4fv(e,!1,a);case 35685:return i.uniformMatrix2x3fv(e,!1,a);case 35686:return i.uniformMatrix2x4fv(e,!1,a);case 35687:return i.uniformMatrix3x2fv(e,!1,a);case 35688:return i.uniformMatrix3x4fv(e,!1,a);case 35689:return i.uniformMatrix4x2fv(e,!1,a);case 35690:return i.uniformMatrix4x3fv(e,!1,a)}}bind(i,t,e){if(this.value===void 0){console.warn(`${this.name} uniform is missing a value`);return}let s=ae(this.value,e);if(s===void 0)return this.warnOnce(`${this.name} has no value for ${e.name}; give a struct uniform an object of member values, or an array of them for an array of structs`);let r=s instanceof st,a=Array.isArray(s)&&s[0]instanceof st,n=he(i.gl,e.type),h=n!==void 0;if(r||a){if(!h)return this.warnOnce(`${this.name} is a texture but the shader declares it as a non-sampler type; skipping`);if((r?[s]:s).some(l=>l.target!==n))return this.warnOnce(`${this.name} has a texture whose target doesn't match the shader's sampler type (e.g. a cube map on a sampler2D); skipping`);s===this.value&&this.kind!==(r?"texture":"texture_array")&&this.warnOnce(`${this.name} is a texture but has kind '${this.kind}'; binding it as a texture`)}else if(h&&!oe(s))return this.warnOnce(`${this.name} is a sampler in the shader but its value isn't a texture; skipping`);if(r){let l=s,o=++i.textureUnit;return l.update(o),this.setUniform(i.gl,e.type,t,o)}if(a){let l=[];return s.forEach(o=>{let u=++i.textureUnit;o instanceof st&&o.update(u),l.push(u)}),this.setUniform(i.gl,e.type,t,l)}this.setUniform(i.gl,e.type,t,s)}warnOnce(i){this.warned||(this.warned=!0,console.warn(i))}};function ae(i,t){let{isStruct:e,isStructArray:s,structIndex:r,structProperty:a}=t;if(!a||!e&&!s)return i;let n=s?Array.isArray(i)?i[r??0]:void 0:i;if(ne(n))return n[a]}function ne(i){return typeof i=="object"&&!!i&&!Array.isArray(i)&&!ArrayBuffer.isView(i)&&!(i instanceof st)}function he(i,t){switch(t){case 35678:case 35682:case 36298:case 36306:return i.TEXTURE_2D;case 35680:case 36293:case 36300:case 36308:return i.TEXTURE_CUBE_MAP;case 35679:case 36299:case 36307:return i.TEXTURE_3D;case 36289:case 36292:case 36303:case 36311:return i.TEXTURE_2D_ARRAY}}function oe(i){return i===null||typeof i=="number"||Array.isArray(i)&&i.every(t=>typeof t=="number")}function vt(i){return Array.isArray(i)||i instanceof Float32Array}function le(i,t){if(i.length!==t.length)return!1;for(let e=0,s=i.length;e<s;e++)if(i[e]!==t[e])return!1;return!0}function ue(i,t){for(let e=0,s=i.length;e<s;e++)i[e]=t[e]}var It=class extends Ct{geometry;mode;modelViewMatrix;normalMatrix;beforeRenderCallbacks;afterRenderCallbacks;#t=new Float32Array(16);#e=new Float32Array(16);#i=new Float32Array(16);#r=new Float32Array(9);#s=new Float32Array(16);#a=new Float32Array(3);#n=new Float32Array(3);#h={flipFaces:!1};#o={mode:0,program:void 0};constructor(i,{geometry:t,program:e,mode:s=i.TRIANGLES,frustumCulled:r=!0,renderOrder:a=0}){super(i,{frustumCulled:r,renderOrder:a}),i.canvas||console.error("gl not passed as first argument to Mesh"),this.geometry=t,this.program=e,this.mode=s,this.modelViewMatrix=new q,this.normalMatrix=new ht,this.beforeRenderCallbacks=[],this.afterRenderCallbacks=[]}addBeforeRender(i){return this.beforeRenderCallbacks.push(i),this}removeBeforeRender(i){this.beforeRenderCallbacks=this.beforeRenderCallbacks.filter(t=>t!==i)}removeAllBeforeRender(){this.beforeRenderCallbacks=[]}addAfterRender(i){return this.afterRenderCallbacks.push(i),this}removeAfterRender(i){this.afterRenderCallbacks=this.afterRenderCallbacks.filter(t=>t!==i)}removeAllAfterRender(){this.afterRenderCallbacks=[]}draw({camera:i}){let t=this.beforeRenderCallbacks;if(t.length){let l={mesh:this,camera:i};for(let o=0;o<t.length;o++)t[o]?.(l)}let e=this.program.uniforms,s=this.worldMatrix,r=this.#n;if(r[0]=s.a41,r[1]=s.a42,r[2]=s.a43,i){e.u_modelMatrix||Object.assign(e,{u_modelMatrix:new j({name:"modelMatrix",value:void 0,kind:"mat4"}),u_viewMatrix:new j({name:"viewMatrix",value:void 0,kind:"mat4"}),u_modelViewMatrix:new j({name:"modelViewMatrix",value:void 0,kind:"mat4"}),u_normalMatrix:new j({name:"normalMatrix",value:void 0,kind:"mat3"}),u_projectionMatrix:new j({name:"projectionMatrix",value:void 0,kind:"mat4"}),u_cameraPosition:new j({name:"cameraPosition",value:void 0,kind:"float_vec3"}),u_objectPosition:new j({name:"objectPosition",value:void 0,kind:"float_vec3"})}),Rt(this.modelViewMatrix,i.viewMatrix,s),Pt(this.normalMatrix,this.modelViewMatrix);let l=this.#a;l[0]=i.worldPosition.x,l[1]=i.worldPosition.y,l[2]=i.worldPosition.z,e.u_projectionMatrix.value=et(i.projectionMatrix,this.#s),e.u_cameraPosition.value=l,e.u_objectPosition.value=r,e.u_viewMatrix.value=et(i.viewMatrix,this.#e),e.u_modelMatrix.value=et(s,this.#t),e.u_modelViewMatrix.value=et(this.modelViewMatrix,this.#i),e.u_normalMatrix.value=ee(this.normalMatrix,this.#r)}else e.u_objectPosition||Object.assign(e,{u_objectPosition:new j({name:"objectPosition",value:void 0,kind:"float_vec3"})}),e.u_objectPosition.value=r;let a=!!(this.program.cullFace&&Ft(this.worldMatrix)<0),n=this.#h;if(n.flipFaces=a,this.program.use(n),this.program.linked){let l=this.#o;l.mode=this.mode,l.program=this.program,this.geometry.draw(l)}let h=this.afterRenderCallbacks;if(h.length){let l={mesh:this,camera:i};for(let o=0;o<h.length;o++)h[o]?.(l)}}},de=1,Bt=class{id;gl;uniforms;transparent;depthTest;depthWrite;cullFace;frontFace;depthFunc;colourWrite;#t=null;set stencil(i){let t=this.gl;this.#t=i&&{func:t.ALWAYS,ref:0,mask:255,writeMask:255,fail:t.KEEP,zfail:t.KEEP,zpass:t.KEEP,...i}}get stencil(){return this.#t}blendFunc;blendEquation;program;uniformLocations;attributeLocations;attributeOrder;textureUnit=-1;linked=!1;#e;#i;transformFeedbackVaryings;transformFeedbackBufferMode;#r;constructor(i,{vertex:t,fragment:e,uniforms:s={},transparent:r=!1,cullFace:a=i.BACK,frontFace:n=i.CCW,depthTest:h=!0,depthWrite:l=!0,depthFunc:o=i.LESS,stencil:u=null,colourWrite:d=!0,transformFeedbackVaryings:c=[],transformFeedbackBufferMode:m="separate"}){i.canvas||console.error("gl not passed as first argument to Program"),this.gl=i,this.uniforms=s,this.id=de++,t||console.warn("vertex shader not supplied"),e||console.warn("fragment shader not supplied"),this.transparent=r,this.cullFace=a,this.frontFace=n,this.depthTest=h,this.depthWrite=l,this.depthFunc=o,this.stencil=u,this.colourWrite=d,this.blendFunc={src:0,dst:0},this.blendEquation={modeRGB:i.FUNC_ADD,modeAlpha:i.FUNC_ADD},this.uniformLocations=new Map,this.attributeLocations=new Map,this.attributeOrder="",this.transparent&&!this.blendFunc?.src&&(this.gl?.renderer?.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.#e=t,this.#i=e,this.transformFeedbackVaryings=c,this.transformFeedbackBufferMode=m,this.#r=i.renderer.contextVersion,this.#s(this.#n(t,e)),i.renderer.track(this)}get vertex(){return this.#e}get fragment(){return this.#i}setShaders({vertex:i=this.#e,fragment:t=this.#i}){let e=this.#n(i,t);if(!e.linked)return this.gl.deleteProgram(e.program),!1;let s=this.gl.renderer;return this.#a(),this.gl.deleteProgram(this.program),s.currentProgram===this.id&&(s.currentProgram=-1),this.#e=i,this.#i=t,this.#s(e),!0}#s(i){this.program=i.program,this.linked=i.linked,this.uniformLocations=i.uniformLocations,this.attributeLocations=i.attributeLocations,this.attributeOrder=i.attributeOrder}#a(){let i=this.gl.renderer.state.uniformLocations;this.uniformLocations.forEach(t=>i.delete(t))}#n(i,t){let e=this.gl,s=new Map,r=new Map,a=m=>({program:m,linked:!1,uniformLocations:s,attributeLocations:r,attributeOrder:""}),n=this.transformFeedbackVaryings,h=e.createShader(e.VERTEX_SHADER);h&&(e.shaderSource(h,i),e.compileShader(h),e.getShaderInfoLog(h)!==""&&console.warn(`${e.getShaderInfoLog(h)}
Vertex Shader
${bt(i)}`));let l=e.createShader(e.FRAGMENT_SHADER);l&&(e.shaderSource(l,t),e.compileShader(l),e.getShaderInfoLog(l)!==""&&console.warn(`${e.getShaderInfoLog(l)}
Fragment Shader
${bt(t)}`));let o=e.createProgram();if(h&&e.attachShader(o,h),l&&e.attachShader(o,l),n.length&&e.transformFeedbackVaryings(o,n,this.transformFeedbackBufferMode==="interleaved"?e.INTERLEAVED_ATTRIBS:e.SEPARATE_ATTRIBS),e.linkProgram(o),e.deleteShader(h),e.deleteShader(l),!e.getProgramParameter(o,e.LINK_STATUS))return console.warn(e.getProgramInfoLog(o)),a(o);let u=e.getProgramParameter(o,e.ACTIVE_UNIFORMS);for(let m=0;m<u;m++){let p=e.getActiveUniform(o,m);s.set(p,e.getUniformLocation(o,p.name));let f=p.name.match(/(\w+)/g);f?.length&&(p.uniformName=f[0],f.length===3?(p.isStructArray=!0,p.structIndex=Number(f[1]),p.structProperty=f[2]):f.length===2&&isNaN(Number(f[1]))&&(p.isStruct=!0,p.structProperty=f[1]))}let d=[],c=e.getProgramParameter(o,e.ACTIVE_ATTRIBUTES);for(let m=0;m<c;m++){let p=e.getActiveAttrib(o,m),f=e.getAttribLocation(o,p.name);d[f]=p.name,r.set(p,f)}return{program:o,linked:!0,uniformLocations:s,attributeLocations:r,attributeOrder:d.join("")}}restoreContext(){this.#r!==this.gl.renderer.contextVersion&&(this.#r=this.gl.renderer.contextVersion,this.#s(this.#n(this.#e,this.#i)))}setBlendFunc(i,t,e,s){this.blendFunc.src=i,this.blendFunc.dst=t,this.blendFunc.srcAlpha=e,this.blendFunc.dstAlpha=s,i&&(this.transparent=!0)}setBlendEquation(i,t){this.blendEquation.modeRGB=i,this.blendEquation.modeAlpha=t}applyState(){this.depthTest?this.gl.renderer?.enable(this.gl.DEPTH_TEST):this.gl.renderer?.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer?.enable(this.gl.CULL_FACE):this.gl.renderer?.disable(this.gl.CULL_FACE),this.blendFunc?.src?this.gl.renderer?.enable(this.gl.BLEND):this.gl.renderer?.disable(this.gl.BLEND),this.cullFace&&(this.gl.renderer.cullFace=this.cullFace),this.gl.renderer.frontFace=this.frontFace,this.gl.renderer.depthMask=this.depthWrite,this.gl.renderer.depthFunc=this.depthFunc,this.gl.renderer.colourWrite=this.colourWrite,this.gl.renderer.setStencil(this.#t),this.blendFunc?.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation?.modeRGB,this.blendEquation?.modeAlpha)}#h=(i,t)=>{let e=t.uniformName;if(!e)return;let s=this.uniforms[e];if(!s)return ce(`Active uniform ${e} has not been supplied`);s.bind(this,i,t)};use({flipFaces:i=!1}={}){this.textureUnit=-1,this.linked?(this.gl.renderer.currentProgram!==this.id&&(this.gl.useProgram(this.program),this.gl.renderer.currentProgram=this.id),this.uniformLocations.forEach(this.#h),this.applyState(),i&&(this.gl.renderer.frontFace=this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)):(this.gl.useProgram(null),this.gl.renderer.currentProgram=-1)}remove(){this.gl.renderer.currentProgram===this.id&&(this.gl.renderer.currentProgram=-1),this.#a(),this.uniformLocations.clear(),this.gl.deleteProgram(this.program),this.gl.renderer.untrack(this)}};function bt(i){let t=i.split(`
`);for(let e=0;e<t.length;e++)t[e]=e+1+": "+t[e];return t.join(`
`)}var lt=0;function ce(i){lt>100||(console.warn(i),lt++,lt>100&&console.warn("More than 100 program warnings - stopping logs."))}var G=class{size=1;stride=0;offset=0;count;divisor=0;instanced;data;buffer=null;external=!1;type;target=34962;normalized;needsUpdate=!1;constructor({size:i=1,stride:t=0,offset:e=0,instanced:s=0,count:r,type:a,normalized:n=!1,data:h,buffer:l=null,external:o=!1}){this.size=i,this.stride=t,this.offset=e,this.instanced=s,this.data=h,this.type=a||(this.data.constructor===Float32Array?5126:this.data.constructor===Uint16Array?5123:5125),this.normalized=n,this.buffer=l,this.external=o,this.count=r||(t?h.byteLength/t:h.length/i),this.divisor=s||0}updateAttribute(i){this.buffer&&!this.external&&(i.renderer.state.boundBuffer!==this.buffer&&(i.bindBuffer(this.target,this.buffer),i.renderer.state.boundBuffer=this.buffer),i.bufferData(this.target,this.data,i.STATIC_DRAW),this.needsUpdate=!1)}},H=function(i){let t=i.data.BYTES_PER_ELEMENT;return{offset:(i.offset||0)/t,stride:(i.stride||0)/t||i.size}},Mt=function(i){let t=(i.offset||0)/i.data.BYTES_PER_ELEMENT;return i.data.subarray(t,t+i.count)},me=function(i,t){return t<=65536?new Uint16Array(i):new Uint32Array(i)},fe=1,zt=!1,At=!1,Et=!1,Tt=new ht,pe=function(i,t=0,e=3){return new C(i[t],e>1?i[t+1]:0,e>2?i[t+2]:0)},_t=!1,St=function(i){_t||(_t=!0,console.warn(`External attribute ${i} can't be copied, so it's left out`))},ge=function(i,t){return new i.constructor(t)},ye=function(i,t,e,s,r){let{offset:a,stride:n}=H(i),h=i.size,l=i.data;for(let o=0;o<s;o++){let u=a+(r?r[o]:o)*n,d=(e+o)*h;for(let c=0;c<h;c++)t[d+c]=l[u+c]}},we=function(i,t){return new G({size:i.size,data:t,type:i.type,normalized:i.normalized,instanced:i.divisor})},it=function(i,t,e){let s=ge(i.data,t*i.size);return ye(i,s,0,t,e),we(i,s)},Nt=new WeakMap,rt=class dt{id;gl;attributes;VAOs;#t;#e={};#i={};#r={};drawRange;instancedCount;isInstanced=!1;bounds;constructor(t,e={}){t.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=t,this.attributes=e,this.id=fe++,this.VAOs={},this.gl.renderer.bindVertexArray(null),this.drawRange={start:0,count:0},this.instancedCount=0;for(let s in e)this.addAttribute(s,e[s]);this.#t=t.renderer.contextVersion,t.renderer.track(this)}restoreContext(){let t=this.gl.renderer.contextVersion;if(this.#t!==t){this.#t=t,this.VAOs={},this.#i={},this.#r={};for(let e in this.attributes){let s=this.attributes[e];s.external||Nt.get(s)!==t&&(Nt.set(s,t),s.buffer=this.gl.createBuffer(),s.updateAttribute(this.gl))}}}addAttribute(t,e){if(t!=="index"&&this.attributes[t]!==e&&this.#d(),this.attributes[t]=e,e.target=t==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,e.count=e.count||(e.stride?e.data.byteLength/e.stride:e.data.length/e.size),e.needsUpdate=!1,!e.buffer&&!e.external&&(e.buffer=this.gl.createBuffer(),e.updateAttribute(this.gl)),e.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==e.count*e.divisor){console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,e.count*e.divisor);return}this.instancedCount=e.count*e.divisor}else t==="index"?this.drawRange.count=e.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,e.count))}setIndex(t){let e=ArrayBuffer.isView(t)?new G({data:t}):t;this.gl.renderer.bindVertexArray(null),this.addAttribute("index",e),this.drawRange.start=0}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}setInstancedCount(t){this.instancedCount=t}createVAO(t){this.VAOs[t.attributeOrder]=this.gl.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[t.attributeOrder]),this.bindAttributes(t)}bindAttributes(t){let e=[];if(t.attributeLocations.forEach((s,{name:r,type:a})=>{if(!this.attributes[r]){console.warn(`active attribute ${r} not being supplied`);return}let n=this.attributes[r];this.#s(n,s,a),e.push({attr:n,location:s,type:a,buffer:n.buffer})}),this.#i[t.attributeOrder]=e,this.attributes.index){let{buffer:s}=this.attributes.index;this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,s),this.#r[t.attributeOrder]=s}}#s(t,e,s){this.gl.bindBuffer(t.target,t.buffer),this.gl.renderer.state.boundBuffer=t.buffer;let r=1;s===35674&&(r=2),s===35675&&(r=3),s===35676&&(r=4);let a=t.size/r,n=r===1?0:r*r*4,h=r===1?0:r*4;for(let l=0;l<r;l++)this.gl.vertexAttribPointer(e+l,a,t.type,t.normalized,t.stride+n,t.offset+l*h),this.gl.enableVertexAttribArray(e+l),this.gl.vertexAttribDivisor(e+l,t.divisor)}#a=(t,{name:e})=>{let s=this.attributes[e];s&&s.needsUpdate&&s.updateAttribute(this.gl)};draw({program:t,mode:e=this.gl.TRIANGLES}){let s=t.attributeOrder,r=this.#e[s]??=`${this.id}_${s}`;this.gl.renderer.currentGeometry!==r&&(this.VAOs[s]||this.createVAO(t),this.gl.renderer.bindVertexArray(this.VAOs[s],r));let a=this.#i[s];for(let l=0;l<a.length;l++){let o=a[l];o.attr.buffer!==o.buffer&&(this.#s(o.attr,o.location,o.type),o.buffer=o.attr.buffer)}let n=this.attributes.index;n&&n.buffer!==this.#r[s]&&(this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,n.buffer),this.#r[s]=n.buffer),t?.attributeLocations.forEach(this.#a);let h=n?n.offset+this.drawRange.start*n.data.BYTES_PER_ELEMENT:0;this.isInstanced?n?this.gl.drawElementsInstanced(e,this.drawRange.count,n.type,h,this.instancedCount):this.gl.drawArraysInstanced(e,this.drawRange.start,this.drawRange.count,this.instancedCount):n?this.gl.drawElements(e,this.drawRange.count,n.type,h):this.gl.drawArrays(e,this.drawRange.start,this.drawRange.count)}getPosition(){let t=this.attributes.position;if(t?.data&&!t.external)return t;zt||(zt=!0,console.warn("No position data to compute bounds from (external positions must be given bounds explicitly)"))}computeBoundingBox(t){if(t||=this.getPosition(),!t)return;let e=t.data,{offset:s,stride:r}=H(t),a=this.bounds??={min:new C,max:new C,center:new C,scale:new C,radius:1/0},n=a.min,h=a.max,l=a.center,o=a.scale;n.reset(1/0,1/0,1/0),h.reset(-1/0,-1/0,-1/0);let u=t.size;for(let d=s,c=e.length;d<c;d+=r){let m=e[d],p=u>1?e[d+1]:0,f=u>2?e[d+2]:0;n.x=Math.min(m,n.x),n.y=Math.min(p,n.y),n.z=Math.min(f,n.z),h.x=Math.max(m,h.x),h.y=Math.max(p,h.y),h.z=Math.max(f,h.z)}return o.resetToVector(h.subtractNew(n)),l.resetToVector(n.addNew(h).scale(.5)),a}computeBoundingSphere(t){if(t||=this.getPosition(),!t)return;let e=t.data,{offset:s,stride:r}=H(t),a=this.bounds??this.computeBoundingBox(t);if(!a)return;let n=0;for(let h=s,l=e.length;h<l;h+=r){let o=pe(e,h,t.size);n=Math.max(n,a.center.subtractNew(o).lengthSquared)}a.radius=Math.sqrt(n)}computeVertexNormals(){let t=this.attributes.position;if(!t?.data||t.external){if(At)return;At=!0,console.warn("No position data to compute normals from (external positions can't be read back)");return}let e=t.data,{offset:s,stride:r}=H(t),a=t.size,n=t.count,h=this.attributes.normal,l=h&&!h.external&&h.size===3&&!h.stride&&!h.offset&&h.data instanceof Float32Array&&h.data.length===n*3,o=l?h.data.fill(0):new Float32Array(n*3),u=this.attributes.index,d=u?.data,c=u?(u.offset||0)/u.data.BYTES_PER_ELEMENT:0,m=u?u.count:n;for(let p=0;p+2<m;p+=3){let f=d?d[c+p]:p,g=d?d[c+p+1]:p+1,y=d?d[c+p+2]:p+2,x=s+f*r,w=s+g*r,v=s+y*r,M=e[x],z=a>1?e[x+1]:0,A=a>2?e[x+2]:0,N=e[w]-M,_=(a>1?e[w+1]:0)-z,T=(a>2?e[w+2]:0)-A,F=e[v]-M,R=(a>1?e[v+1]:0)-z,P=(a>2?e[v+2]:0)-A,E=_*P-T*R,S=T*F-N*P,L=N*R-_*F;o[f*3]+=E,o[f*3+1]+=S,o[f*3+2]+=L,o[g*3]+=E,o[g*3+1]+=S,o[g*3+2]+=L,o[y*3]+=E,o[y*3+1]+=S,o[y*3+2]+=L}for(let p=0;p<o.length;p+=3){let f=Math.hypot(o[p],o[p+1],o[p+2]);f&&(o[p]/=f,o[p+1]/=f,o[p+2]/=f)}l?h.needsUpdate=!0:this.addAttribute("normal",new G({size:3,data:o}))}applyMatrix(t){let e=this.attributes.position;if(!e?.data||e.external){if(Et)return;Et=!0,console.warn("No position data to transform (external positions can't be read back)");return}let{a11:s,a12:r,a13:a,a21:n,a22:h,a23:l,a31:o,a32:u,a33:d,a41:c,a42:m,a43:p}=t,f=e.data,g=H(e),y=e.size;for(let w=g.offset;w<f.length;w+=g.stride){let v=f[w],M=y>1?f[w+1]:0,z=y>2?f[w+2]:0;f[w]=s*v+n*M+o*z+c,y>1&&(f[w+1]=r*v+h*M+u*z+m),y>2&&(f[w+2]=a*v+l*M+d*z+p)}e.needsUpdate=!0;let x=this.attributes.normal;if(x?.data&&!x.external&&x.size===3&&Pt(Tt,t)){let w=Tt,v=x.data,{offset:M,stride:z}=H(x);for(let A=M,N=v.length;A<N;A+=z){let _=v[A],T=v[A+1],F=v[A+2],R=w.a11*_+w.a21*T+w.a31*F,P=w.a12*_+w.a22*T+w.a32*F,E=w.a13*_+w.a23*T+w.a33*F,S=Math.hypot(R,P,E)||1;v[A]=R/S,v[A+1]=P/S,v[A+2]=E/S}x.needsUpdate=!0}Ft(t)<0&&this.#o(),this.bounds&&(this.computeBoundingBox(),this.computeBoundingSphere())}toNonIndexed(){let t=this.attributes.index,e=t&&Mt(t),s={};this.#h(s);for(let[r,a]of this.#n())s[r]=e?it(a,e.length,e):it(a,a.count);return new dt(this.gl,s)}mergeVertices(t=1e-4){let e=this.#n().filter(([m])=>m!=="normal"),s=t>0?1/t:0,r=e.map(([,m])=>H(m)),a=this.attributes.index,n=a?Mt(a):Array.from({length:this.attributes.position?.count??0},(m,p)=>p),h=new Map,l=new Map,o=[],u=[];for(let m=0;m<n.length;m++){let p=n[m],f=h.get(p);if(f===void 0){let g="";for(let y=0;y<e.length;y++){let x=e[y][1],w=r[y].offset+p*r[y].stride;for(let v=0;v<x.size;v++){let M=x.data[w+v];g+=(s?Math.round(M*s):M)+","}}f=l.get(g),f===void 0&&(f=o.length,l.set(g,f),o.push(p)),h.set(p,f)}u.push(f)}let d={};this.#h(d);for(let[m,p]of e)d[m]=it(p,o.length,o);d.index=new G({data:me(u,o.length)});let c=new dt(this.gl,d);return this.attributes.normal&&c.computeVertexNormals(),c}#n(){let t=[];for(let e in this.attributes){let s=this.attributes[e];e==="index"||s.divisor||(s.external?St(e):t.push([e,s]))}return t}#h(t){for(let e in this.attributes){let s=this.attributes[e];e!=="index"&&s.divisor&&(s.external?St(e):t[e]=it(s,s.count))}}#o(){let t=this.attributes.index;if(t){if(t.external){console.warn("Can't reverse the winding of an external index");return}let s=t.data,r=(t.offset||0)/s.BYTES_PER_ELEMENT;for(let a=r;a+2<r+t.count;a+=3){let n=s[a+1];s[a+1]=s[a+2],s[a+2]=n}t.needsUpdate=!0;return}let e=new Set;for(let s in this.attributes){let r=this.attributes[s];if(r.divisor||r.external||e.has(r))continue;e.add(r);let a=r.data,{offset:n,stride:h}=H(r);for(let l=0;l+2<r.count;l+=3){let o=n+(l+1)*h,u=n+(l+2)*h;for(let d=0;d<r.size;d++){let c=a[o+d];a[o+d]=a[u+d],a[u+d]=c}}r.needsUpdate=!0}}#d(){for(let t in this.VAOs)this.gl.deleteVertexArray(this.VAOs[t]),delete this.VAOs[t];this.#i={},this.#r={},this.gl.renderer.bindVertexArray(null)}remove(){this.#d();for(let t in this.attributes){let e=this.attributes[t];e.external||this.gl.deleteBuffer(e.buffer),delete this.attributes[t]}this.gl.renderer.untrack(this)}};var xe={flipFaces:!1},Dt=class{gl;program;count;#t;#e;#i;#r;#s;#a=0;#n=new Map;#h;#o;constructor(i,t){this.gl=i,this.#t=t,this.program=t.program,this.#i=t.usage??i.DYNAMIC_COPY,this.#r=this.program.transformFeedbackBufferMode==="interleaved",this.#e=this.#d(),this.#o={program:this.program,mode:i.POINTS};let e=t.attributes[this.#e[0]];this.count=t.count??e.data.length/e.size;for(let s of this.#e){let{size:r,data:a}=t.attributes[s];if(a.length<this.count*r)throw Error(`TransformFeedback attribute ${s} has ${a.length} values; ${this.count} vertices of size ${r} need ${this.count*r}`)}this.#s=[this.#c(),this.#c()],this.#l(),this.#h=i.renderer.contextVersion,i.renderer.track(this)}#d(){let{attributes:i}=this.#t,t=this.program.transformFeedbackVaryings,e=Object.keys(i);if(!e.length)throw Error("TransformFeedback needs at least one attribute");let s=t.filter(n=>!e.some(h=>i[h].varying===n)),r=e.filter(n=>!t.includes(i[n].varying)),a=t.filter(n=>e.filter(h=>i[h].varying===n).length>1);if(s.length||r.length||a.length)throw Error("TransformFeedback attributes must match the program's transformFeedbackVaryings. "+(s.length?`No attribute captures ${s.join(", ")}. `:"")+(r.length?`${r.map(n=>`${n} (${i[n].varying})`).join(", ")} not in the program's varyings. `:"")+(a.length?`More than one attribute captures ${a.join(", ")}.`:""));return e.sort((n,h)=>t.indexOf(i[n].varying)-t.indexOf(i[h].varying))}#c(){let{gl:i}=this,{attributes:t,staticAttributes:e}=this.#t,s=this.#e,r=this.#r?[i.createBuffer()]:s.map(()=>i.createBuffer()),a=this.#r?s.reduce((o,u)=>o+t[u].size,0)*4:0,n=0,h={};s.forEach((o,u)=>{let{size:d,data:c}=t[o];h[o]=new G({size:d,stride:a,offset:n,count:this.count,data:c,buffer:r[this.#r?0:u],external:!0}),this.#r&&(n+=d*4)});let l=new rt(i,{...e,...h});return l.setDrawRange(0,this.count),{buffers:r,feedback:this.#m(r),geometry:l,attributes:h}}#m(i){let{gl:t}=this,e=t.createTransformFeedback();return t.bindTransformFeedback(t.TRANSFORM_FEEDBACK,e),i.forEach((s,r)=>t.bindBufferBase(t.TRANSFORM_FEEDBACK_BUFFER,r,s)),t.bindTransformFeedback(t.TRANSFORM_FEEDBACK,null),t.bindBuffer(t.TRANSFORM_FEEDBACK_BUFFER,null),e}#l(){let{gl:i}=this,{attributes:t}=this.#t,e=this.#e,s;if(this.#r){let r=e.map(h=>t[h].size),a=r.reduce((h,l)=>h+l,0),n=new Float32Array(this.count*a);for(let h=0,l=0;h<this.count;h++)e.forEach((o,u)=>{let d=r[u];n.set(t[o].data.subarray(h*d,(h+1)*d),l),l+=d});s=[n]}else s=e.map(r=>t[r].data.subarray(0,this.count*t[r].size));for(let r of this.#s)r.buffers.forEach((a,n)=>{i.bindBuffer(i.ARRAY_BUFFER,a),i.bufferData(i.ARRAY_BUFFER,s[n],this.#i)});i.bindBuffer(i.ARRAY_BUFFER,null),i.renderer.state.boundBuffer=null,this.#a=0,this.#u()}#u(){let i=this.#s[this.#a];this.#n.forEach(this.#f,i)}#f(i){i.attribute.buffer=this.attributes[i.name].buffer}attribute(i,{instanced:t=0}={}){let e=this.#s[this.#a].attributes[i];if(!e)throw Error(`TransformFeedback has no attribute called ${i}`);let s=`${i}:${t}`,r=this.#n.get(s);if(!r){let{size:a,offset:n,stride:h,buffer:l}=e;r={name:i,attribute:new G({size:a,offset:n,stride:h,instanced:t,count:this.count,data:this.#t.attributes[i].data,buffer:l,external:!0})},this.#n.set(s,r)}return r.attribute}step(){let{gl:i,program:t}=this,e=i.renderer;if(e.contextLost||!t.linked)return;let s=this.#s[this.#a],r=this.#s[1-this.#a];t.use(xe),e.enable(i.RASTERIZER_DISCARD),e.state.boundBuffer!==null&&(i.bindBuffer(i.ARRAY_BUFFER,null),e.state.boundBuffer=null),i.bindTransformFeedback(i.TRANSFORM_FEEDBACK,r.feedback),i.beginTransformFeedback(i.POINTS),s.geometry.draw(this.#o),i.endTransformFeedback(),i.bindTransformFeedback(i.TRANSFORM_FEEDBACK,null),e.disable(i.RASTERIZER_DISCARD),this.#a=1-this.#a,this.#u()}reset(){this.#l()}restoreContext(){if(this.#h!==this.gl.renderer.contextVersion){this.#h=this.gl.renderer.contextVersion,this.program.restoreContext();for(let i of this.#s)i.buffers=i.buffers.map(()=>this.gl.createBuffer()),this.#e.forEach((t,e)=>{i.attributes[t].buffer=i.buffers[this.#r?0:e]}),i.feedback=this.#m(i.buffers);this.#l()}}remove(){let{gl:i}=this;for(let t of this.#s)t.buffers.forEach(e=>i.deleteBuffer(e)),i.deleteTransformFeedback(t.feedback),t.geometry.remove();i.renderer.untrack(this)}},kt=class extends rt{constructor(i,{attributes:t={}}={}){Object.assign(t,{position:new G({size:2,data:new Float32Array([-1,-1,3,-1,-1,3])}),uv:new G({size:2,data:new Float32Array([0,0,2,0,0,2])})}),super(i,t)}};return Yt(ve);})();
const { Renderer, Program, Mesh, Triangle, Uniform, Vec2, TransformFeedback, Geometry, GeometryAttribute } = wtcGL

// config.js
/**
 * Starting values. Particle positions live in screen units: x and y run 0..1
 * across the canvas (y up), and z is depth, 0 far to 1 near. Sizes are
 * fractions of the canvas's short side unless noted.
 */
const CONFIG = {
  dpr: 2,
  speed: 1.03,
  parallax: 3, // how far the layers slide apart with the pointer
  // Moving the pointer stirs the particles near it, then settles once it stops.
  pointer: {
    strength: 2.5,
    radius: 0.28, // screen heights, at the middle depth
    push: 0.06, // screen heights a second, straight out from the pointer
    swirl: 0.05, // the same, round it
    drag: 0.12, // share of the pointer's own speed passed on
    maxSpeed: 3, // screen heights a second; caps a flick
  },
  palette: {
    // Background gradient, top to bottom
    top: "#0B2045",
    mid: "#103E69",
    bottom: "#11627A",
    // Blue lights with turquoise highlights
    warm: "#69DCE8",
    rose: "#579DEF",
    cool: "#8CCBFF",
    spark: "#B5F6FF",
  },
  lightPalette: {
    top: "#123F8A",
    mid: "#265FA8",
    bottom: "#508EC7",
    warm: "#fff5e6",
    rose: "#eff7ff",
    cool: "#a4e7ff",
    spark: "#ffffff",
  },
  bokeh: {
    count: 512,
    size: [0.022, 0.07], // radius, far..near
    scale: .8, // multiplies size
    focus: 0.44, // depth with the crispest edges
    focusDrift: 0.5, // how far the focal depth wanders either side of `focus`
    focusDriftSpeed: 0.42, // radians a second of the slower of its two sines
    soft: [0.05, 0.6], // edge softness (fraction of the radius), in focus..fully out
    softness: 2.5, // multiplies soft, capped at 1
    brightness: 0.56,
    texture: 0.39, // dusty-lens mottling inside the discs
    coolChance: 0.45, // share of discs that turn blue near the top
    lifespan: [4, 24], // seconds
    rise: 0.02, // screen heights a second, at the nearest depth
    wander: 0.031,
    spawnBias: 1.9, // >1 crowds new discs toward the bottom
    pointerResponse: 0.7, // heavy: discs move less than sparkles
  },
  sparkles: {
    count: 356,
    size: [0.5, 2.0], // core radius in CSS pixels
    brightness: 1,
    twinkle: 0.75,
    glintChance: 0.14, // share with four-point star glints
    lifespan: [5, 14],
    rise: 0.016,
    wander: 0.068,
    spawnBias: 0.8, // <1 leans toward the top
    pointerResponse: 1.3,
  },
}

// shaders/background.js
// Full-screen gradient: dusk purple at the top to a warm glow at the bottom,
// with a slow-breathing haze and a little grain against banding.
const backgroundVertex = /* glsl */ `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 v_uv;
void main() {
  v_uv = uv;
  gl_Position = vec4(position, 0., 1.);
}
`

const backgroundFragment = /* glsl */ `#version 300 es
precision highp float;

in vec2 v_uv;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_parallax;
uniform vec3 u_top;
uniform vec3 u_mid;
uniform vec3 u_bottom;
uniform vec3 u_warm;

out vec4 colour;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  float y = uv.y + sin(uv.x * 2.1 + u_time * .07) * .025 - u_parallax.y * .01;

  vec3 c = mix(u_bottom, u_mid, smoothstep(0., .55, y));
  c = mix(c, u_top, smoothstep(.4, 1., y));

  // A soft warm glow rising from below, drifting side to side.
  vec2 g = vec2((uv.x - .5 - sin(u_time * .05) * .15 - u_parallax.x * .01) * aspect, uv.y + .15);
  c += u_warm * exp(-dot(g, g) * 2.2) * .22;

  // Vignette
  vec2 v = (uv - .5) * vec2(aspect, 1.);
  c *= 1. - dot(v, v) * .18;

  c += (hash(gl_FragCoord.xy + fract(u_time * 13.) * 431.) - .5) / 128.;
  colour = vec4(c, 1.);
}
`

// shaders/particles.js
// Both layers draw one instanced quad per particle, the corners in
// `position` (-1..1) and the particle's latest state per instance.
const header = /* glsl */ `#version 300 es
precision highp float;

in vec2 position;
in vec3 a_position;
in vec3 a_life;
in vec4 a_seed;

uniform vec2 u_resolution; // device pixels
uniform vec2 u_parallax;   // eased pointer, -1..1
uniform float u_parallaxAmount;
uniform float u_time;
uniform float u_brightness;

out vec2 v_uv;
out vec3 v_colour;

// In over the first quarter of a life, out over the last 40%.
float fade(vec3 life) {
  float t = clamp(life.x / life.y, 0., 1.);
  return smoothstep(0., .25, t) * (1. - smoothstep(.6, 1., t));
}

// Near particles slide further with the pointer than far ones.
vec2 centre(vec3 p) {
  return p.xy * 2. - 1. + u_parallax * (p.z - .4) * .07 * u_parallaxAmount;
}

vec4 corner(vec3 p, float radiusPx) {
  return vec4(centre(p) + position * radiusPx * 2. / u_resolution, 0., 1.);
}
`

const bokehVertex = /* glsl */ `${header}
uniform vec2 u_size;   // radius, far..near, fraction of the short side
uniform float u_focus;
uniform vec2 u_soft;
uniform float u_coolChance;
uniform vec3 u_warm;
uniform vec3 u_rose;
uniform vec3 u_cool;

out float v_soft;
out float v_seed;

void main() {
  vec3 p = a_position;
  float height = clamp(p.y, 0., 1.);
  // 0 at the focal depth, 1 at whichever end is further from it.
  float blur = clamp(abs(p.z - u_focus) / max(u_focus, 1. - u_focus), 0., 1.);

  float radius = mix(u_size.x, u_size.y, p.z) * (.7 + .6 * a_seed.x);
  radius *= min(u_resolution.x, u_resolution.y) * (1. + blur * .3);
  v_soft = max(mix(u_soft.x, u_soft.y, blur * blur), 1.5 / radius);

  vec3 colour = mix(u_warm, u_rose, smoothstep(.1, .8, height));
  float cool = smoothstep(a_seed.y - .15, a_seed.y + .15, u_coolChance * smoothstep(.3, 1., height) * 1.3);
  colour = mix(colour, u_cool, cool * .8);

  // Brightest low down and in focus; a spread-out disc is dimmer.
  float light = mix(1., .38, smoothstep(0., .9, height));
  light *= mix(1., .45, blur) * (.55 + .45 * a_seed.z);
  v_colour = colour * light * fade(a_life) * u_brightness;

  v_uv = position;
  v_seed = a_seed.w;
  gl_Position = corner(p, radius);
}
`

const bokehFragment = /* glsl */ `#version 300 es
precision highp float;

in vec2 v_uv;
in vec3 v_colour;
in float v_soft;
in float v_seed;

uniform float u_texture;

out vec4 colour;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

float disc(float d, float r) {
  return 1. - smoothstep(r - v_soft, r, d);
}

void main() {
  float d = length(v_uv);
  if (d > 1.) discard;

  // Each channel's edge sits at a slightly different radius: a faint
  // chromatic fringe, warm outside, cool in.
  vec3 body = vec3(disc(d, 1.), disc(d, .975), disc(d, .95));

  // A brighter rim and a slightly dimmer middle, like a real lens.
  float rim = smoothstep(.55 - v_soft * .5, 1. - v_soft * .6, d) * body.g;
  float inner = .78 + .22 * d * d;
  float dust = noise(v_uv * 5. + v_seed * 97.) * .6 + noise(v_uv * 13. - v_seed * 31.) * .4;
  float mottle = 1. - u_texture * dust * .5;

  vec3 c = v_colour * (body * inner * mottle + rim * .35 * (1. - v_soft));
  // Premultiplied; blended as a screen.
  colour = vec4(c, 1.);
}
`

const sparkleVertex = /* glsl */ `${header}
uniform float u_dpr;
uniform vec2 u_size;  // core radius in CSS px
uniform float u_twinkle;
uniform float u_glintChance;
uniform vec3 u_spark;
uniform vec3 u_cool;

out float v_px;
out float v_core;
out float v_glint;
out float v_angle;

void main() {
  vec3 p = a_position;
  float height = clamp(p.y, 0., 1.);

  float core = mix(u_size.x, u_size.y, a_seed.z * a_seed.z) * mix(.6, 1.15, p.z) * u_dpr;
  float glint = step(1. - u_glintChance, a_seed.w);
  // The quad has to hold the halo, and the arms when it has them.
  float px = core * mix(5., 16., glint);

  float wave = .5 + .5 * sin(u_time * mix(.7, 2.4, a_seed.y) + a_seed.x * 43.);
  wave *= wave * wave;
  float twinkle = mix(1., .15 + wave * 1.6, u_twinkle);

  vec3 colour = mix(u_spark, u_cool, step(a_seed.y, .3) * smoothstep(.2, .9, height) * .7);
  v_colour = colour * twinkle * fade(a_life) * u_brightness;

  v_px = px;
  v_core = core / px;
  v_glint = glint * mix(.35, 1., wave);
  v_angle = a_seed.x * 6.2832 + u_time * (a_seed.y - .5) * .25;
  v_uv = position;
  gl_Position = corner(p, px);
}
`

const sparkleFragment = /* glsl */ `#version 300 es
precision highp float;

in vec2 v_uv;
in vec3 v_colour;
in float v_px;
in float v_core;
in float v_glint;
in float v_angle;

out vec4 colour;

// A thin streak along x, in pixels: about a pixel wide, tapering to the end.
float arm(vec2 q, float len) {
  return exp(-q.y * 1.3) * exp(-q.x / len);
}

void main() {
  float d = length(v_uv);
  if (d > 1.) discard;

  float core = exp(-d * d / (v_core * v_core));
  float halo = exp(-d / (v_core * 2.5)) * .3;

  float c = cos(v_angle), s = sin(v_angle);
  vec2 u = mat2(c, s, -s, c) * v_uv;
  vec2 q = abs(u) * v_px;                                    // main cross
  vec2 r = abs(mat2(.7071, .7071, -.7071, .7071) * u) * v_px; // shorter diagonals
  float star = arm(q, v_px * .3) + arm(q.yx, v_px * .3)
             + .4 * (arm(r, v_px * .12) + arm(r.yx, v_px * .12));

  float e = core + halo + star * v_glint * .7;
  e *= 1. - smoothstep(.75, 1., d);
  colour = vec4(v_colour * e, 1.);
}
`

// shaders/simulate.js
// Shared by every layer. Each particle drifts through a slow flow field and
// rises; when its life runs out (or it drifts off screen) it is reborn
// somewhere new, the spot picked by hashing its seed with its generation.
const simulateVertex = /* glsl */ `#version 300 es
precision highp float;

in vec3 a_position; // x, y: 0..1 of the screen, y up. z: depth, 0 far, 1 near
in vec3 a_life;     // age, lifespan (seconds), generation
in vec4 a_seed;     // static, 0..1

out vec3 v_position;
out vec3 v_life;

uniform float u_time;
uniform float u_delta;
uniform float u_aspect;
uniform vec2 u_lifespan;
uniform float u_rise;
uniform float u_wander;
uniform float u_spawnBias;
uniform vec2 u_parallax;
uniform float u_parallaxAmount;
uniform vec2 u_pointer;          // 0..1 of the screen, y up
uniform vec2 u_pointerVelocity;  // screen units a second
uniform float u_pointerStrength; // eases to 0 once the pointer stops
uniform float u_pointerRadius;
uniform vec3 u_pointerForce;     // push, swirl, drag
uniform float u_pointerResponse;

// Dave Hoskins, "Hash without Sine"
vec4 hash44(vec4 p) {
  p = fract(p * vec4(.1031, .1030, .0973, .1099));
  p += dot(p, p.wzxy + 33.33);
  return fract((p.xxyz + p.yzzw) * p.zywx);
}

// Mostly x from y and y from x, so the field barely converges anywhere and
// particles don't bunch up.
vec2 flow(vec2 q, float t) {
  q *= 2.2;
  float x = sin(q.y * 1.3 + t * .11 + sin(q.x * .9 - t * .07) * 1.5)
          + .5 * sin(q.y * 2.7 - t * .17 + 1.3);
  float y = cos(q.x * 1.1 - t * .09 + cos(q.y * 1.4 + t * .05) * 1.5)
          + .5 * cos(q.x * 2.3 + t * .13 + 4.1);
  return vec2(x, y) * .5;
}

// Pushes out from and round the pointer, and carries particles along with
// it. Worked out in square units (x scaled by aspect) against where the
// particle is drawn, parallax included.
vec2 pointerForce(vec3 p) {
  vec2 seen = p.xy + u_parallax * (p.z - .4) * .035 * u_parallaxAmount;
  vec2 d = (seen - u_pointer) * vec2(u_aspect, 1.);
  float r = u_pointerRadius * mix(.7, 1.3, p.z);
  float falloff = exp(-dot(d, d) / (r * r));
  vec2 dir = d / max(length(d), 1e-4);
  vec2 f = dir * u_pointerForce.x + vec2(-dir.y, dir.x) * u_pointerForce.y;
  f += u_pointerVelocity * vec2(u_aspect, 1.) * u_pointerForce.z;
  return f * falloff * u_pointerStrength * u_pointerResponse;
}

void main() {
  vec3 p = a_position;
  vec3 life = a_life;
  life.x += u_delta;

  // Far particles move less, so the depth reads as parallax.
  float depth = mix(.35, 1., p.z);
  vec2 q = vec2(p.x * u_aspect, p.y) + a_seed.xy * .3;
  vec2 v = (flow(q, u_time) * u_wander + vec2(0., u_rise) + pointerForce(p)) * depth;
  v.x /= u_aspect; // screen units are stretched across x
  p.xy += v * u_delta;

  bool offscreen = any(lessThan(p.xy, vec2(-.3))) || any(greaterThan(p.xy, vec2(1.3)));
  if (life.x >= life.y || offscreen) {
    life.z += 1.;
    vec4 h = hash44(vec4(a_seed.xyz * 917.3, life.z * 1.618));
    p.x = h.x * 1.2 - .1;
    p.y = pow(h.y, u_spawnBias) * 1.3 - .15;
    p.z = h.z;
    life.x = 0.;
    life.y = mix(u_lifespan.x, u_lifespan.y, h.w);
  }

  v_position = p;
  v_life = life;
}
`

// Required by the program, but rasterisation is off so it never runs.
const simulateFragment = /* glsl */ `#version 300 es
precision highp float;
out vec4 colour;
void main() { colour = vec4(0.); }
`

// layer.js
// Two triangles, corners -1..1: one quad per particle.
const QUAD = new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1])

const between = ([a, b], t) => a + (b - a) * t

/**
 * Starting state, spawned the way the simulation respawns, but partway
 * through each life so the layer doesn't fade in all at once.
 */
const initialState = (count, { lifespan, spawnBias }) => {
  const positions = new Float32Array(count * 3)
  const lives = new Float32Array(count * 3)
  const seeds = new Float32Array(count * 4)
  for (let i = 0; i < count; i++) {
    positions.set([Math.random() * 1.2 - 0.1, Math.random() ** spawnBias * 1.3 - 0.15, Math.random()], i * 3)
    const life = between(lifespan, Math.random())
    lives.set([Math.random() * life, life, 0], i * 3)
    seeds.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4)
  }
  return { positions, lives, seeds }
}

/**
 * A population of particles: simulated with TransformFeedback, drawn as
 * instanced quads with screen blending.
 * @param {WTCGLRenderingContext} gl
 * @param {Object} options
 * @param {number} options.count
 * @param {Object} options.spawn - `lifespan` [min, max] seconds and `spawnBias`, for the starting state.
 * @param {Object} options.simUniforms - Uniforms for the simulation program.
 * @param {Object} options.uniforms - Uniforms for the drawing program.
 * @param {string} options.vertex
 * @param {string} options.fragment
 */
const createLayer = (gl, { count, spawn, simUniforms, uniforms, vertex, fragment }) => {
  const { positions, lives, seeds } = initialState(count, spawn)

  const simulation = new TransformFeedback(gl, {
    program: new Program(gl, {
      vertex: simulateVertex,
      fragment: simulateFragment,
      uniforms: simUniforms,
      transformFeedbackVaryings: ["v_position", "v_life"],
    }),
    attributes: {
      a_position: { data: positions, size: 3, varying: "v_position" },
      a_life: { data: lives, size: 3, varying: "v_life" },
    },
    staticAttributes: {
      a_seed: new GeometryAttribute({ data: seeds, size: 4 }),
    },
  })

  const program = new Program(gl, {
    vertex,
    fragment,
    uniforms,
    depthTest: false,
    depthWrite: false,
  })
  // Screen: dst + src·(1 − dst). Overlaps glow without blowing out.
  program.setBlendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR)

  const mesh = new Mesh(gl, {
    frustumCulled: false, // positions live on the GPU
    geometry: new Geometry(gl, {
      position: new GeometryAttribute({ data: QUAD, size: 2 }),
      a_position: simulation.attribute("a_position", { instanced: 1 }),
      a_life: simulation.attribute("a_life", { instanced: 1 }),
      a_seed: new GeometryAttribute({ data: seeds, size: 4, instanced: 1 }),
    }),
    program,
  })

  const remove = () => {
    simulation.remove()
    simulation.program.remove()
    mesh.geometry.remove()
    program.remove()
  }

  return { simulation, mesh, remove }
}

// main.js
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")

const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

const uniform = (name, value, kind = "float") => new Uniform({ name, value, kind })

function createScene(renderer) {
  const { gl } = renderer
  // Shared by every program.
  const shared = {
    u_time: uniform("time", 0),
    u_delta: uniform("delta", 0),
    u_aspect: uniform("aspect", 1),
    u_resolution: uniform("resolution", [1, 1], "float_vec2"),
    u_dpr: uniform("dpr", renderer.dpr),
    u_parallax: uniform("parallax", [0, 0], "float_vec2"),
    u_parallaxAmount: uniform("parallaxAmount", CONFIG.parallax),
    u_pointer: uniform("pointer", [0.5, 0.5], "float_vec2"),
    u_pointerVelocity: uniform("pointerVelocity", [0, 0], "float_vec2"),
    u_pointerStrength: uniform("pointerStrength", 0),
    u_pointerRadius: uniform("pointerRadius", CONFIG.pointer.radius),
    u_pointerForce: uniform(
      "pointerForce",
      [CONFIG.pointer.push, CONFIG.pointer.swirl, CONFIG.pointer.drag],
      "float_vec3"
    ),
    ...Object.fromEntries(
      Object.entries(CONFIG.palette).map(([key, hex]) => [
        `u_${key}`,
        uniform(key, hexToRgb(hex), "float_vec3"),
      ])
    ),
  }

  const simUniforms = (cfg) => ({
    ...shared,
    u_lifespan: uniform("lifespan", cfg.lifespan, "float_vec2"),
    u_rise: uniform("rise", cfg.rise),
    u_wander: uniform("wander", cfg.wander),
    u_spawnBias: uniform("spawnBias", cfg.spawnBias),
    u_pointerResponse: uniform("pointerResponse", cfg.pointerResponse),
  })

  const bokehSim = simUniforms(CONFIG.bokeh)
  const bokehUniforms = {
    ...shared,
    u_size: uniform("size", CONFIG.bokeh.size.map(v => v * CONFIG.bokeh.scale), "float_vec2"),
    u_soft: uniform("soft", CONFIG.bokeh.soft.map(v => Math.min(v * CONFIG.bokeh.softness, 1)), "float_vec2"),
    u_focus: uniform("focus", CONFIG.bokeh.focus),
    u_brightness: uniform("brightness", CONFIG.bokeh.brightness),
    u_texture: uniform("texture", CONFIG.bokeh.texture),
    u_coolChance: uniform("coolChance", CONFIG.bokeh.coolChance),
  }

  function setTheme(theme) {
    const light = theme === "light"
    const palette = light ? CONFIG.lightPalette : CONFIG.palette
    for (const [key, hex] of Object.entries(palette)) {
      shared[`u_${key}`].value = hexToRgb(hex)
    }
    bokehUniforms.u_brightness.value = light ? 1.05 : CONFIG.bokeh.brightness
  }

  const sparkleSim = simUniforms(CONFIG.sparkles)
  const sparkleUniforms = {
    ...shared,
    u_size: uniform("size", [...CONFIG.sparkles.size], "float_vec2"),
    u_brightness: uniform("brightness", CONFIG.sparkles.brightness),
    u_twinkle: uniform("twinkle", CONFIG.sparkles.twinkle),
    u_glintChance: uniform("glintChance", CONFIG.sparkles.glintChance),
  }

  const background = new Mesh(gl, {
    geometry: new Triangle(gl),
    program: new Program(gl, {
      vertex: backgroundVertex,
      fragment: backgroundFragment,
      uniforms: shared,
      depthTest: false,
      depthWrite: false,
    }),
  })

  const bokeh = createLayer(gl, {
    count: CONFIG.bokeh.count,
    spawn: CONFIG.bokeh,
    simUniforms: bokehSim,
    uniforms: bokehUniforms,
    vertex: bokehVertex,
    fragment: bokehFragment,
  })
  const sparkles = createLayer(gl, {
    count: CONFIG.sparkles.count,
    spawn: CONFIG.sparkles,
    simUniforms: sparkleSim,
    uniforms: sparkleUniforms,
    vertex: sparkleVertex,
    fragment: sparkleFragment,
  })

  // The focal depth wanders round `focus`: two slow sines, so it doesn't repeat.
  const focusAt = (t) => {
    const { focus, focusDrift } = CONFIG.bokeh
    const w = CONFIG.bokeh.focusDriftSpeed * t
    const drift = 0.65 * Math.sin(w) + 0.35 * Math.sin(w * 1.7 + 2.1)
    return Math.min(1, Math.max(0, focus + drift * focusDrift))
  }

  function resize(width, height) {
    if (!width || !height) return
    renderer.dimensions = new Vec2(width, height)
    shared.u_resolution.value = [gl.canvas.width, gl.canvas.height]
    shared.u_aspect.value = width / height
  }

  const layers = [bokeh, sparkles]
  let time = 0
  function draw(dt, pointer) {
    const step = dt * CONFIG.speed
    time += step
    shared.u_time.value = time
    shared.u_delta.value = step
    shared.u_parallax.value = pointer.parallax
    shared.u_pointer.value = pointer.position
    shared.u_pointerVelocity.value = pointer.velocity
    shared.u_pointerStrength.value = pointer.strength
    bokehUniforms.u_focus.value = focusAt(time)

    if (step > 0) {
      for (const layer of layers) layer.simulation.step()
    }
    renderer.render({ scene: background })
    for (const layer of layers) renderer.render({ scene: layer.mesh, clear: false })
  }
  return { resize, draw, setTheme }
}

function trackPointer(hero) {
  // The pointer, eased, tilts the layers apart. Its screen position and speed
  // stir the particles while it moves.
  const pointer = [0, 0]
  const eased = [0, 0]
  const stir = { at: [0.5, 0.5], last: [0.5, 0.5], velocity: [0, 0], activity: 0, movedAt: -Infinity }
  hero.addEventListener("pointermove", (e) => {
    const bounds = hero.getBoundingClientRect()
    const x = (e.clientX - bounds.left) / bounds.width
    const y = 1 - (e.clientY - bounds.top) / bounds.height
    pointer[0] = x * 2 - 1
    pointer[1] = y * 2 - 1
    stir.at = [x, y]
    // First move after entering: don't read the jump as speed.
    if (performance.now() - stir.movedAt > 500) stir.last = [...stir.at]
    stir.movedAt = performance.now()
  })
  hero.addEventListener("pointerleave", () => {
    pointer[0] = pointer[1] = 0
    stir.movedAt = -Infinity
  })

  /**
   * Eases the pointer's speed and how active it is: quick to wake on a move,
   * slow to settle after, so the particles drift back to the flow.
   */
  return function samplePointer(now, dt) {
    const { maxSpeed } = CONFIG.pointer
    const frame = Math.max(dt, 1 / 240)
    let vx = (stir.at[0] - stir.last[0]) / frame
    let vy = (stir.at[1] - stir.last[1]) / frame
    const speed = Math.hypot(vx, vy)
    if (speed > maxSpeed) [vx, vy] = [(vx / speed) * maxSpeed, (vy / speed) * maxSpeed]
    stir.last = [...stir.at]

    const k = 1 - Math.exp(-dt * 8)
    stir.velocity[0] += (vx - stir.velocity[0]) * k
    stir.velocity[1] += (vy - stir.velocity[1]) * k

    const moving = now - stir.movedAt < 120
    stir.activity += ((moving ? 1 : 0) - stir.activity) * (1 - Math.exp(-dt * (moving ? 5 : 0.9)))

    const ease = 1 - Math.exp(-dt * 3.2)
    eased[0] += (pointer[0] - eased[0]) * ease
    eased[1] += (pointer[1] - eased[1]) * ease
    return {
      parallax: [...eased],
      position: [...stir.at],
      velocity: [...stir.velocity],
      strength: stir.activity * CONFIG.pointer.strength,
    }
  }
}

function controlPlayback(hero, canvas, draw) {
  let last = performance.now()
  let frameId
  function frame(now) {
    frameId = requestAnimationFrame(frame)
    // Clamped so a backgrounded tab doesn't lurch forward.
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    draw(now, dt)
  }

  let visible = false
  function updatePlayback() {
    cancelAnimationFrame(frameId)
    canvas.hidden = reducedMotion.matches
    if (visible && !reducedMotion.matches) {
      last = performance.now()
      frameId = requestAnimationFrame(frame)
    }
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    updatePlayback()
  }).observe(hero)
  reducedMotion.addEventListener("change", updatePlayback)
}

function startLights(hero) {
  let renderer
  try {
    renderer = new Renderer({
      dpr: Math.min(devicePixelRatio, CONFIG.dpr),
      clearColour: [...hexToRgb(CONFIG.palette.top), 1],
    })
  } catch {
    // WebGL2 may be unavailable or disabled.
    return
  }
  const { gl } = renderer
  gl.canvas.className = "holiday-lights"
  gl.canvas.setAttribute("aria-hidden", "true")
  hero.appendChild(gl.canvas)

  const scene = createScene(renderer)
  const root = document.documentElement
  const syncTheme = () => scene.setTheme(root.dataset.theme)
  syncTheme()
  new MutationObserver(syncTheme).observe(root, { attributeFilter: ["data-theme"] })

  const samplePointer = trackPointer(hero)
  const resize = () => scene.resize(hero.clientWidth, hero.clientHeight)
  new ResizeObserver(resize).observe(hero)
  resize()

  controlPlayback(hero, gl.canvas, (now, dt) => scene.draw(dt, samplePointer(now, dt)))
}

const hero = document.querySelector(".hero")
if (hero) {
  if (reducedMotion.matches) {
    reducedMotion.addEventListener("change", () => startLights(hero), { once: true })
  } else {
    startLights(hero)
  }
}
})()
