var is=Object.defineProperty;var ee=(r,e)=>{for(var t in e)is(r,t,{get:e[t],enumerable:!0})};var mn={};ee(mn,{make:()=>ma});var Kn=0;var Ci=2;var Vt=1;var jn=100;var Qn=204,ei=205;var ti=0,ni=1,ii=2,vt=3,si=4,ri=5,oi=6,ai=7,ss=0;var Pi=300;var Gt=1e3,Ke=1001,li=1002,Ii=1003;var an=1006;var rs=1008;var os=1009;var as=1023;var bt=2300,Wt=2301,Nt=2302,ci=2400,hi=2401,ui=2402;var Li="",le="srgb",Di="srgb-linear",Ui="linear",Xt="srgb";var ke=7680;var di=519;var mt=2e3,fi=2001,je=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},X=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ja=Math.PI/180,Qa=180/Math.PI;function St(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(X[r&255]+X[r>>8&255]+X[r>>16&255]+X[r>>24&255]+"-"+X[e&255]+X[e>>8&255]+"-"+X[e>>16&15|64]+X[e>>24&255]+"-"+X[t&63|128]+X[t>>8&255]+"-"+X[t>>16&255]+X[t>>24&255]+X[n&255]+X[n>>8&255]+X[n>>16&255]+X[n>>24&255]).toLowerCase()}function j(r,e,t){return Math.max(e,Math.min(t,r))}function ls(r,e){return(r%e+e)%e}function Ft(r,e,t){return(1-t)*r+t*e}var se=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(j(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},C=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],f=n[5],u=n[8],m=i[0],_=i[3],g=i[6],y=i[1],M=i[4],v=i[7],b=i[2],S=i[5],E=i[8];return s[0]=o*m+a*y+l*b,s[3]=o*_+a*M+l*S,s[6]=o*g+a*v+l*E,s[1]=c*m+h*y+d*b,s[4]=c*_+h*M+d*S,s[7]=c*g+h*v+d*E,s[2]=p*m+f*y+u*b,s[5]=p*_+f*M+u*S,s[8]=p*g+f*v+u*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,p=a*l-h*s,f=c*s-o*l,u=t*d+n*p+i*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/u;return e[0]=d*m,e[1]=(i*c-h*n)*m,e[2]=(a*n-i*o)*m,e[3]=p*m,e[4]=(h*t-i*l)*m,e[5]=(i*s-a*t)*m,e[6]=f*m,e[7]=(n*l-c*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ot.makeScale(e,t)),this}rotate(e){return this.premultiply(Ot.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ot.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ot=new C;function pi(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var ie={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Xt&&(r.r=me(r.r),r.g=me(r.g),r.b=me(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Xt&&(r.r=We(r.r),r.g=We(r.g),r.b=We(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Li?Ui:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function me(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function We(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var mi=[.64,.33,.3,.6,.15,.06],gi=[.2126,.7152,.0722],_i=[.3127,.329],xi=new C().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yi=new C().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Di]:{primaries:mi,whitePoint:_i,transfer:Ui,toXYZ:xi,fromXYZ:yi,luminanceCoefficients:gi,workingColorSpaceConfig:{unpackColorSpace:le},outputColorSpaceConfig:{drawingBufferColorSpace:le}},[le]:{primaries:mi,whitePoint:_i,transfer:Xt,toXYZ:xi,fromXYZ:yi,luminanceCoefficients:gi,outputColorSpaceConfig:{drawingBufferColorSpace:le}}});var Be,qt=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Be===void 0&&(Be=pi("canvas")),Be.width=e.width,Be.height=e.height;let n=Be.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Be}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=me(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(me(t[n]/255)*255):t[n]=me(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cs=0,Yt=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cs++}),this.uuid=St(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(kt(i[o].image)):s.push(kt(i[o]))}else s=kt(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function kt(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?qt.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hs=0,Qe=class r extends je{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Ke,i=Ke,s=an,o=rs,a=as,l=os,c=r.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hs++}),this.uuid=St(),this.name="",this.source=new Yt(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new C,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pi)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gt:e.x=e.x-Math.floor(e.x);break;case Ke:e.x=e.x<0?0:1;break;case li:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gt:e.y=e.y-Math.floor(e.y);break;case Ke:e.y=e.y<0?0:1;break;case li:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Pi;Qe.DEFAULT_ANISOTROPY=1;var _e=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],p=s[o+0],f=s[o+1],u=s[o+2],m=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=u,e[t+3]=m;return}if(d!==m||l!==p||c!==f||h!==u){let _=1-a,g=l*p+c*f+h*u+d*m,y=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let b=Math.sqrt(M),S=Math.atan2(b,g*y);_=Math.sin(_*S)/b,a=Math.sin(a*S)/b}let v=a*y;if(l=l*_+p*v,c=c*_+f*v,h=h*_+u*v,d=d*_+m*v,_===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[o],p=s[o+1],f=s[o+2],u=s[o+3];return e[t]=a*u+h*d+l*f-c*p,e[t+1]=l*u+h*p+c*d-a*f,e[t+2]=c*u+h*f+a*p-l*d,e[t+3]=h*u-a*d-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),p=l(n/2),f=l(i/2),u=l(s/2);switch(o){case"XYZ":this._x=p*h*d+c*f*u,this._y=c*f*d-p*h*u,this._z=c*h*u+p*f*d,this._w=c*h*d-p*f*u;break;case"YXZ":this._x=p*h*d+c*f*u,this._y=c*f*d-p*h*u,this._z=c*h*u-p*f*d,this._w=c*h*d+p*f*u;break;case"ZXY":this._x=p*h*d-c*f*u,this._y=c*f*d+p*h*u,this._z=c*h*u+p*f*d,this._w=c*h*d-p*f*u;break;case"ZYX":this._x=p*h*d-c*f*u,this._y=c*f*d+p*h*u,this._z=c*h*u-p*f*d,this._w=c*h*d+p*f*u;break;case"YZX":this._x=p*h*d+c*f*u,this._y=c*f*d+p*h*u,this._z=c*h*u-p*f*d,this._w=c*h*d-p*f*u;break;case"XZY":this._x=p*h*d-c*f*u,this._y=c*f*d-p*h*u,this._z=c*h*u+p*f*d,this._w=c*h*d+p*f*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],p=n+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(j(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bt.copy(this).projectOnVector(e),this.sub(Bt)}reflect(e){return this.sub(Bt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(j(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bt=new U,vi=new _e;var ge=class r{constructor(e,t,n,i,s,o,a,l,c,h,d,p,f,u,m,_){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,d,p,f,u,m,_)}set(e,t,n,i,s,o,a,l,c,h,d,p,f,u,m,_){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=p,g[3]=f,g[7]=u,g[11]=m,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ze.setFromMatrixColumn(e,0).length(),s=1/ze.setFromMatrixColumn(e,1).length(),o=1/ze.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let p=o*h,f=o*d,u=a*h,m=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+u*c,t[5]=p-m*c,t[9]=-a*l,t[2]=m-p*c,t[6]=u+f*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,f=l*d,u=c*h,m=c*d;t[0]=p+m*a,t[4]=u*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-u,t[6]=m+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,f=l*d,u=c*h,m=c*d;t[0]=p-m*a,t[4]=-o*d,t[8]=u+f*a,t[1]=f+u*a,t[5]=o*h,t[9]=m-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,f=o*d,u=a*h,m=a*d;t[0]=l*h,t[4]=u*c-f,t[8]=p*c+m,t[1]=l*d,t[5]=m*c+p,t[9]=f*c-u,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,f=o*c,u=a*l,m=a*c;t[0]=l*h,t[4]=m-p*d,t[8]=u*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+u,t[10]=p-m*d}else if(e.order==="XZY"){let p=o*l,f=o*c,u=a*l,m=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=p*d+m,t[5]=o*h,t[9]=f*d-u,t[2]=u*d-f,t[6]=a*h,t[10]=m*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(us,e,ds)}lookAt(e,t,n){let i=this.elements;return te.subVectors(e,t),te.lengthSq()===0&&(te.z=1),te.normalize(),be.crossVectors(n,te),be.lengthSq()===0&&(Math.abs(n.z)===1?te.x+=1e-4:te.z+=1e-4,te.normalize(),be.crossVectors(n,te)),be.normalize(),gt.crossVectors(te,be),i[0]=be.x,i[4]=gt.x,i[8]=te.x,i[1]=be.y,i[5]=gt.y,i[9]=te.y,i[2]=be.z,i[6]=gt.z,i[10]=te.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],f=n[13],u=n[2],m=n[6],_=n[10],g=n[14],y=n[3],M=n[7],v=n[11],b=n[15],S=i[0],E=i[4],I=i[8],F=i[12],N=i[1],fe=i[5],Oe=i[9],ve=i[13],ue=i[2],J=i[6],de=i[10],ht=i[14],ut=i[3],dt=i[7],ft=i[11],pt=i[15];return s[0]=o*S+a*N+l*ue+c*ut,s[4]=o*E+a*fe+l*J+c*dt,s[8]=o*I+a*Oe+l*de+c*ft,s[12]=o*F+a*ve+l*ht+c*pt,s[1]=h*S+d*N+p*ue+f*ut,s[5]=h*E+d*fe+p*J+f*dt,s[9]=h*I+d*Oe+p*de+f*ft,s[13]=h*F+d*ve+p*ht+f*pt,s[2]=u*S+m*N+_*ue+g*ut,s[6]=u*E+m*fe+_*J+g*dt,s[10]=u*I+m*Oe+_*de+g*ft,s[14]=u*F+m*ve+_*ht+g*pt,s[3]=y*S+M*N+v*ue+b*ut,s[7]=y*E+M*fe+v*J+b*dt,s[11]=y*I+M*Oe+v*de+b*ft,s[15]=y*F+M*ve+v*ht+b*pt,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],p=e[10],f=e[14],u=e[3],m=e[7],_=e[11],g=e[15];return u*(+s*l*d-i*c*d-s*a*p+n*c*p+i*a*f-n*l*f)+m*(+t*l*f-t*c*p+s*o*p-i*o*f+i*c*h-s*l*h)+_*(+t*c*d-t*a*f-s*o*d+n*o*f+s*a*h-n*c*h)+g*(-i*a*h-t*l*d+t*a*p+i*o*d-n*o*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],p=e[10],f=e[11],u=e[12],m=e[13],_=e[14],g=e[15],y=d*_*c-m*p*c+m*l*f-a*_*f-d*l*g+a*p*g,M=u*p*c-h*_*c-u*l*f+o*_*f+h*l*g-o*p*g,v=h*m*c-u*d*c+u*a*f-o*m*f-h*a*g+o*d*g,b=u*d*l-h*m*l-u*a*p+o*m*p+h*a*_-o*d*_,S=t*y+n*M+i*v+s*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=y*E,e[1]=(m*p*s-d*_*s-m*i*f+n*_*f+d*i*g-n*p*g)*E,e[2]=(a*_*s-m*l*s+m*i*c-n*_*c-a*i*g+n*l*g)*E,e[3]=(d*l*s-a*p*s-d*i*c+n*p*c+a*i*f-n*l*f)*E,e[4]=M*E,e[5]=(h*_*s-u*p*s+u*i*f-t*_*f-h*i*g+t*p*g)*E,e[6]=(u*l*s-o*_*s-u*i*c+t*_*c+o*i*g-t*l*g)*E,e[7]=(o*p*s-h*l*s+h*i*c-t*p*c-o*i*f+t*l*f)*E,e[8]=v*E,e[9]=(u*d*s-h*m*s-u*n*f+t*m*f+h*n*g-t*d*g)*E,e[10]=(o*m*s-u*a*s+u*n*c-t*m*c-o*n*g+t*a*g)*E,e[11]=(h*a*s-o*d*s-h*n*c+t*d*c+o*n*f-t*a*f)*E,e[12]=b*E,e[13]=(h*m*i-u*d*i+u*n*p-t*m*p-h*n*_+t*d*_)*E,e[14]=(u*a*i-o*m*i-u*n*l+t*m*l+o*n*_-t*a*_)*E,e[15]=(o*d*i-h*a*i+h*n*l-t*d*l-o*n*p+t*a*p)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,p=s*c,f=s*h,u=s*d,m=o*h,_=o*d,g=a*d,y=l*c,M=l*h,v=l*d,b=n.x,S=n.y,E=n.z;return i[0]=(1-(m+g))*b,i[1]=(f+v)*b,i[2]=(u-M)*b,i[3]=0,i[4]=(f-v)*S,i[5]=(1-(p+g))*S,i[6]=(_+y)*S,i[7]=0,i[8]=(u+M)*E,i[9]=(_-y)*E,i[10]=(1-(p+m))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ze.set(i[0],i[1],i[2]).length(),o=ze.set(i[4],i[5],i[6]).length(),a=ze.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],ae.copy(this);let c=1/s,h=1/o,d=1/a;return ae.elements[0]*=c,ae.elements[1]*=c,ae.elements[2]*=c,ae.elements[4]*=h,ae.elements[5]*=h,ae.elements[6]*=h,ae.elements[8]*=d,ae.elements[9]*=d,ae.elements[10]*=d,t.setFromRotationMatrix(ae),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=mt){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),f,u;if(a===mt)f=-(o+s)/(o-s),u=-2*o*s/(o-s);else if(a===fi)f=-o/(o-s),u=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=u,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=mt){let l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(o-s),p=(t+e)*c,f=(n+i)*h,u,m;if(a===mt)u=(o+s)*d,m=-2*d;else if(a===fi)u=s*d,m=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=m,l[14]=-u,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ze=new U,ae=new ge,us=new U(0,0,0),ds=new U(1,1,1),be=new U,gt=new U,te=new U,bi=new ge,Mi=new _e,et=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],p=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(j(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-j(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(j(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-j(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(j(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-j(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mi.setFromEuler(this),this.setFromQuaternion(Mi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};et.DEFAULT_ORDER="XYZ";var $t=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fs=0,wi=new U,He=new _e,pe=new ge,_t=new U,Je=new U,ps=new U,ms=new _e,Si=new U(1,0,0),Ei=new U(0,1,0),Ti=new U(0,0,1),Ai={type:"added"},gs={type:"removed"},Ve={type:"childadded",child:null},zt={type:"childremoved",child:null},tt=class r extends je{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fs++}),this.uuid=St(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new U,t=new et,n=new _e,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new C}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $t,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return He.setFromAxisAngle(e,t),this.quaternion.multiply(He),this}rotateOnWorldAxis(e,t){return He.setFromAxisAngle(e,t),this.quaternion.premultiply(He),this}rotateX(e){return this.rotateOnAxis(Si,e)}rotateY(e){return this.rotateOnAxis(Ei,e)}rotateZ(e){return this.rotateOnAxis(Ti,e)}translateOnAxis(e,t){return wi.copy(e).applyQuaternion(this.quaternion),this.position.add(wi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Si,e)}translateY(e){return this.translateOnAxis(Ei,e)}translateZ(e){return this.translateOnAxis(Ti,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pe.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_t.copy(e):_t.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Je.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pe.lookAt(Je,_t,this.up):pe.lookAt(_t,Je,this.up),this.quaternion.setFromRotationMatrix(pe),i&&(pe.extractRotation(i.matrixWorld),He.setFromRotationMatrix(pe),this.quaternion.premultiply(He.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ai),Ve.child=e,this.dispatchEvent(Ve),Ve.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gs),zt.child=e,this.dispatchEvent(zt),zt.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pe.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pe.multiply(e.parent.matrixWorld)),e.applyMatrix4(pe),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ai),Ve.child=e,this.dispatchEvent(Ve),Ve.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Je,e,ps),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Je,ms,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),p=o(e.skeletons),f=o(e.animations),u=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),u.length>0&&(n.nodes=u)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};tt.DEFAULT_UP=new U(0,1,0);tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Me={h:0,s:0,l:0},xt={h:0,s:0,l:0};function Ht(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=le){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ie.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ie.workingColorSpace){return this.r=e,this.g=t,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ie.workingColorSpace){if(e=ls(e,1),t=j(t,0,1),n=j(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ht(o,s,e+1/3),this.g=Ht(o,s,e),this.b=Ht(o,s,e-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(e,t=le){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=le){let n=Ni[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=me(e.r),this.g=me(e.g),this.b=me(e.b),this}copyLinearToSRGB(e){return this.r=We(e.r),this.g=We(e.g),this.b=We(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=le){return ie.fromWorkingColorSpace(q.copy(this),e),Math.round(j(q.r*255,0,255))*65536+Math.round(j(q.g*255,0,255))*256+Math.round(j(q.b*255,0,255))}getHexString(e=le){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ie.workingColorSpace){ie.fromWorkingColorSpace(q.copy(this),t);let n=q.r,i=q.g,s=q.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ie.workingColorSpace){return ie.fromWorkingColorSpace(q.copy(this),t),e.r=q.r,e.g=q.g,e.b=q.b,e}getStyle(e=le){ie.fromWorkingColorSpace(q.copy(this),e);let t=q.r,n=q.g,i=q.b;return e!==le?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Me),this.setHSL(Me.h+e,Me.s+t,Me.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Me),e.getHSL(xt);let n=Ft(Me.h,xt.h,t),i=Ft(Me.s,xt.s,t),s=Ft(Me.l,xt.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},q=new H;H.NAMES=Ni;var _s=0,Zt=class extends je{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_s++}),this.uuid=St(),this.name="",this.blending=Vt,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qn,this.blendDst=ei,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=vt,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=di,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ke,this.stencilZFail=ke,this.stencilZPass=ke,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vt&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qn&&(n.blendSrc=this.blendSrc),this.blendDst!==ei&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vt&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==di&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ke&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ke&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ke&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mt=class extends Zt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new H(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new et,this.combine=ss,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function xs(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function K(r){let e={};for(let t=0;t<r.length;t++){let n=xs(r[t]);for(let i in n)e[i]=n[i]}return e}var ys=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vs=`#ifdef USE_ALPHAHASH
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
#endif`,bs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ms=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ws=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ss=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Es=`#ifdef USE_AOMAP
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
#endif`,Ts=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,As=`#ifdef USE_BATCHING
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
#endif`,Rs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ps=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Is=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ls=`#ifdef USE_IRIDESCENCE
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
#endif`,Ds=`#ifdef USE_BUMPMAP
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
#endif`,Us=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ns=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Os=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ks=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hs=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vs=`#define PI 3.141592653589793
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
} // validated`,Gs=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ws=`vec3 transformedNormal = objectNormal;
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
#endif`,Xs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ys=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$s=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zs="gl_FragColor = linearToOutputTexel( gl_FragColor );",Js=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ks=`#ifdef USE_ENVMAP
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
#endif`,js=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qs=`#ifdef USE_ENVMAP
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
#endif`,er=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tr=`#ifdef USE_ENVMAP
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
#endif`,nr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ir=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sr=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,or=`#ifdef USE_GRADIENTMAP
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
}`,ar=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hr=`uniform bool receiveShadow;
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
#endif`,ur=`#ifdef USE_ENVMAP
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
#endif`,dr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gr=`PhysicalMaterial material;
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
#endif`,_r=`struct PhysicalMaterial {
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
}`,xr=`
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
#endif`,yr=`#if defined( RE_IndirectDiffuse )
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
#endif`,vr=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,br=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mr=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wr=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sr=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Er=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tr=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ar=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rr=`#if defined( USE_POINTS_UV )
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
#endif`,Cr=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pr=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ir=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lr=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dr=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ur=`#ifdef USE_MORPHTARGETS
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
#endif`,Nr=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fr=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Or=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Br=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zr=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hr=`#ifdef USE_NORMALMAP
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
#endif`,Vr=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gr=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wr=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xr=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qr=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yr=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$r=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zr=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jr=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kr=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jr=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qr=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eo=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,to=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,no=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,io=`float getShadowMask() {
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
}`,so=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ro=`#ifdef USE_SKINNING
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
#endif`,oo=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ao=`#ifdef USE_SKINNING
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
#endif`,lo=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,co=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ho=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uo=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fo=`#ifdef USE_TRANSMISSION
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
#endif`,po=`#ifdef USE_TRANSMISSION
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
#endif`,mo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,go=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_o=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xo=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yo=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vo=`uniform sampler2D t2D;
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
}`,bo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mo=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,So=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eo=`#include <common>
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
}`,To=`#if DEPTH_PACKING == 3200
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
}`,Ao=`#define DISTANCE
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
}`,Ro=`#define DISTANCE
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
}`,Co=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Po=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Io=`uniform float scale;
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
}`,Lo=`uniform vec3 diffuse;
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
}`,Do=`#include <common>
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
}`,Uo=`uniform vec3 diffuse;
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
}`,No=`#define LAMBERT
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
}`,Fo=`#define LAMBERT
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
}`,Oo=`#define MATCAP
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
}`,ko=`#define MATCAP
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
}`,Bo=`#define NORMAL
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
}`,zo=`#define NORMAL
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
}`,Ho=`#define PHONG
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
}`,Vo=`#define PHONG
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
}`,Go=`#define STANDARD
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
}`,Wo=`#define STANDARD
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
}`,Xo=`#define TOON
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
}`,qo=`#define TOON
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
}`,Yo=`uniform float size;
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
}`,$o=`uniform vec3 diffuse;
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
}`,Zo=`#include <common>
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
}`,Jo=`uniform vec3 color;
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
}`,Ko=`uniform float rotation;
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
}`,jo=`uniform vec3 diffuse;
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
}`,P={alphahash_fragment:ys,alphahash_pars_fragment:vs,alphamap_fragment:bs,alphamap_pars_fragment:Ms,alphatest_fragment:ws,alphatest_pars_fragment:Ss,aomap_fragment:Es,aomap_pars_fragment:Ts,batching_pars_vertex:As,batching_vertex:Rs,begin_vertex:Cs,beginnormal_vertex:Ps,bsdfs:Is,iridescence_fragment:Ls,bumpmap_pars_fragment:Ds,clipping_planes_fragment:Us,clipping_planes_pars_fragment:Ns,clipping_planes_pars_vertex:Fs,clipping_planes_vertex:Os,color_fragment:ks,color_pars_fragment:Bs,color_pars_vertex:zs,color_vertex:Hs,common:Vs,cube_uv_reflection_fragment:Gs,defaultnormal_vertex:Ws,displacementmap_pars_vertex:Xs,displacementmap_vertex:qs,emissivemap_fragment:Ys,emissivemap_pars_fragment:$s,colorspace_fragment:Zs,colorspace_pars_fragment:Js,envmap_fragment:Ks,envmap_common_pars_fragment:js,envmap_pars_fragment:Qs,envmap_pars_vertex:er,envmap_physical_pars_fragment:ur,envmap_vertex:tr,fog_vertex:nr,fog_pars_vertex:ir,fog_fragment:sr,fog_pars_fragment:rr,gradientmap_pars_fragment:or,lightmap_pars_fragment:ar,lights_lambert_fragment:lr,lights_lambert_pars_fragment:cr,lights_pars_begin:hr,lights_toon_fragment:dr,lights_toon_pars_fragment:fr,lights_phong_fragment:pr,lights_phong_pars_fragment:mr,lights_physical_fragment:gr,lights_physical_pars_fragment:_r,lights_fragment_begin:xr,lights_fragment_maps:yr,lights_fragment_end:vr,logdepthbuf_fragment:br,logdepthbuf_pars_fragment:Mr,logdepthbuf_pars_vertex:wr,logdepthbuf_vertex:Sr,map_fragment:Er,map_pars_fragment:Tr,map_particle_fragment:Ar,map_particle_pars_fragment:Rr,metalnessmap_fragment:Cr,metalnessmap_pars_fragment:Pr,morphinstance_vertex:Ir,morphcolor_vertex:Lr,morphnormal_vertex:Dr,morphtarget_pars_vertex:Ur,morphtarget_vertex:Nr,normal_fragment_begin:Fr,normal_fragment_maps:Or,normal_pars_fragment:kr,normal_pars_vertex:Br,normal_vertex:zr,normalmap_pars_fragment:Hr,clearcoat_normal_fragment_begin:Vr,clearcoat_normal_fragment_maps:Gr,clearcoat_pars_fragment:Wr,iridescence_pars_fragment:Xr,opaque_fragment:qr,packing:Yr,premultiplied_alpha_fragment:$r,project_vertex:Zr,dithering_fragment:Jr,dithering_pars_fragment:Kr,roughnessmap_fragment:jr,roughnessmap_pars_fragment:Qr,shadowmap_pars_fragment:eo,shadowmap_pars_vertex:to,shadowmap_vertex:no,shadowmask_pars_fragment:io,skinbase_vertex:so,skinning_pars_vertex:ro,skinning_vertex:oo,skinnormal_vertex:ao,specularmap_fragment:lo,specularmap_pars_fragment:co,tonemapping_fragment:ho,tonemapping_pars_fragment:uo,transmission_fragment:fo,transmission_pars_fragment:po,uv_pars_fragment:mo,uv_pars_vertex:go,uv_vertex:_o,worldpos_vertex:xo,background_vert:yo,background_frag:vo,backgroundCube_vert:bo,backgroundCube_frag:Mo,cube_vert:wo,cube_frag:So,depth_vert:Eo,depth_frag:To,distanceRGBA_vert:Ao,distanceRGBA_frag:Ro,equirect_vert:Co,equirect_frag:Po,linedashed_vert:Io,linedashed_frag:Lo,meshbasic_vert:Do,meshbasic_frag:Uo,meshlambert_vert:No,meshlambert_frag:Fo,meshmatcap_vert:Oo,meshmatcap_frag:ko,meshnormal_vert:Bo,meshnormal_frag:zo,meshphong_vert:Ho,meshphong_frag:Vo,meshphysical_vert:Go,meshphysical_frag:Wo,meshtoon_vert:Xo,meshtoon_frag:qo,points_vert:Yo,points_frag:$o,shadow_vert:Zo,shadow_frag:Jo,sprite_vert:Ko,sprite_frag:jo},T={common:{diffuse:{value:new H(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new C},alphaMap:{value:null},alphaMapTransform:{value:new C},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new C}},envmap:{envMap:{value:null},envMapRotation:{value:new C},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new C}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new C}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new C},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new C},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new C},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new C}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new C}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new C}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new H(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new C},alphaTest:{value:0},uvTransform:{value:new C}},sprite:{diffuse:{value:new H(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new C},alphaMap:{value:null},alphaMapTransform:{value:new C},alphaTest:{value:0}}},Ri={basic:{uniforms:K([T.common,T.specularmap,T.envmap,T.aomap,T.lightmap,T.fog]),vertexShader:P.meshbasic_vert,fragmentShader:P.meshbasic_frag},lambert:{uniforms:K([T.common,T.specularmap,T.envmap,T.aomap,T.lightmap,T.emissivemap,T.bumpmap,T.normalmap,T.displacementmap,T.fog,T.lights,{emissive:{value:new H(0)}}]),vertexShader:P.meshlambert_vert,fragmentShader:P.meshlambert_frag},phong:{uniforms:K([T.common,T.specularmap,T.envmap,T.aomap,T.lightmap,T.emissivemap,T.bumpmap,T.normalmap,T.displacementmap,T.fog,T.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30}}]),vertexShader:P.meshphong_vert,fragmentShader:P.meshphong_frag},standard:{uniforms:K([T.common,T.envmap,T.aomap,T.lightmap,T.emissivemap,T.bumpmap,T.normalmap,T.displacementmap,T.roughnessmap,T.metalnessmap,T.fog,T.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:P.meshphysical_vert,fragmentShader:P.meshphysical_frag},toon:{uniforms:K([T.common,T.aomap,T.lightmap,T.emissivemap,T.bumpmap,T.normalmap,T.displacementmap,T.gradientmap,T.fog,T.lights,{emissive:{value:new H(0)}}]),vertexShader:P.meshtoon_vert,fragmentShader:P.meshtoon_frag},matcap:{uniforms:K([T.common,T.bumpmap,T.normalmap,T.displacementmap,T.fog,{matcap:{value:null}}]),vertexShader:P.meshmatcap_vert,fragmentShader:P.meshmatcap_frag},points:{uniforms:K([T.points,T.fog]),vertexShader:P.points_vert,fragmentShader:P.points_frag},dashed:{uniforms:K([T.common,T.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:P.linedashed_vert,fragmentShader:P.linedashed_frag},depth:{uniforms:K([T.common,T.displacementmap]),vertexShader:P.depth_vert,fragmentShader:P.depth_frag},normal:{uniforms:K([T.common,T.bumpmap,T.normalmap,T.displacementmap,{opacity:{value:1}}]),vertexShader:P.meshnormal_vert,fragmentShader:P.meshnormal_frag},sprite:{uniforms:K([T.sprite,T.fog]),vertexShader:P.sprite_vert,fragmentShader:P.sprite_frag},background:{uniforms:{uvTransform:{value:new C},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:P.background_vert,fragmentShader:P.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new C}},vertexShader:P.backgroundCube_vert,fragmentShader:P.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:P.cube_vert,fragmentShader:P.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:P.equirect_vert,fragmentShader:P.equirect_frag},distanceRGBA:{uniforms:K([T.common,T.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:P.distanceRGBA_vert,fragmentShader:P.distanceRGBA_frag},shadow:{uniforms:K([T.lights,T.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:P.shadow_vert,fragmentShader:P.shadow_frag}};Ri.physical={uniforms:K([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new C},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new C},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new C},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new C},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new C},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new C},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new C},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new C},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new C},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new C},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new C},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new C}}]),vertexShader:P.meshphysical_vert,fragmentShader:P.meshphysical_frag};var Ae=(1+Math.sqrt(5))/2,Ge=1/Ae,el=[new U(-Ae,Ge,0),new U(Ae,Ge,0),new U(-Ge,0,Ae),new U(Ge,0,Ae),new U(0,Ae,-Ge),new U(0,Ae,Ge),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];var tl=new Float32Array(16),nl=new Float32Array(9),il=new Float32Array(4);var sl={[ti]:ni,[ii]:oi,[si]:ai,[vt]:ri,[ni]:ti,[oi]:ii,[ai]:si,[ri]:vt};function yt(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Qo(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Xe=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jt=class extends Xe{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ci,endingEnd:ci}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case hi:s=e,a=2*t-n;break;case ui:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hi:o=e,l=2*n-t;break;case ui:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,u=(n-t)/(i-t),m=u*u,_=m*u,g=-p*_+2*p*m-p*u,y=(1+p)*_+(-1.5-2*p)*m+(-.5+p)*u+1,M=(-1-f)*_+(1.5+f)*m+.5*u,v=f*_-f*m;for(let b=0;b!==a;++b)s[b]=g*o[h+b]+y*o[c+b]+M*o[l+b]+v*o[d+b];return s}},Kt=class extends Xe{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),d=1-h;for(let p=0;p!==a;++p)s[p]=o[c+p]*d+o[l+p]*h;return s}},jt=class extends Xe{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ce=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yt(t,this.TimeBufferType),this.values=yt(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yt(e.times,Array),values:yt(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jt(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kt(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jt(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bt:t=this.InterpolantFactoryMethodDiscrete;break;case Wt:t=this.InterpolantFactoryMethodLinear;break;case Nt:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bt;case this.InterpolantFactoryMethodLinear:return Wt;case this.InterpolantFactoryMethodSmooth:return Nt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Qo(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Nt,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,p=d-n,f=d+n;for(let u=0;u!==n;++u){let m=t[d+u];if(m!==t[p+u]||m!==t[f+u]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ce.prototype.TimeBufferType=Float32Array;ce.prototype.ValueBufferType=Float32Array;ce.prototype.DefaultInterpolation=Wt;var Re=class extends ce{constructor(e,t,n){super(e,t,n)}};Re.prototype.ValueTypeName="bool";Re.prototype.ValueBufferType=Array;Re.prototype.DefaultInterpolation=bt;Re.prototype.InterpolantFactoryMethodLinear=void 0;Re.prototype.InterpolantFactoryMethodSmooth=void 0;var Qt=class extends ce{};Qt.prototype.ValueTypeName="color";var en=class extends ce{};en.prototype.ValueTypeName="number";var tn=class extends Xe{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)_e.slerpFlat(s,0,o,c-a,o,c,l);return s}},wt=class extends ce{InterpolantFactoryMethodLinear(e){return new tn(this.times,this.values,this.getValueSize(),e)}};wt.prototype.ValueTypeName="quaternion";wt.prototype.InterpolantFactoryMethodSmooth=void 0;var Ce=class extends ce{constructor(e,t,n){super(e,t,n)}};Ce.prototype.ValueTypeName="string";Ce.prototype.ValueBufferType=Array;Ce.prototype.DefaultInterpolation=bt;Ce.prototype.InterpolantFactoryMethodLinear=void 0;Ce.prototype.InterpolantFactoryMethodSmooth=void 0;var nn=class extends ce{};nn.prototype.ValueTypeName="vector";var sn=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let f=c[d],u=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return u}return null}}},ea=new sn,rn=class{constructor(e){this.manager=e!==void 0?e:ea,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};rn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ln="\\[\\]\\.:\\/",ta=new RegExp("["+ln+"]","g"),cn="[^"+ln+"]",na="[^"+ln.replace("\\.","")+"]",ia=/((?:WC+[\/:])*)/.source.replace("WC",cn),sa=/(WCOD+)?/.source.replace("WCOD",na),ra=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cn),oa=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cn),aa=new RegExp("^"+ia+sa+ra+oa+"$"),la=["material","materials","bones","map"],on=class{constructor(e,t,n){let i=n||z.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},z=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ta,"")}static parseTrackName(e){let t=aa.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);la.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};z.Composite=on;z.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};z.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};z.prototype.GetterByBindingType=[z.prototype._getValue_direct,z.prototype._getValue_array,z.prototype._getValue_arrayElement,z.prototype._getValue_toArray];z.prototype.SetterByBindingTypeAndVersioning=[[z.prototype._setValue_direct,z.prototype._setValue_direct_setNeedsUpdate,z.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[z.prototype._setValue_array,z.prototype._setValue_array_setNeedsUpdate,z.prototype._setValue_array_setMatrixWorldNeedsUpdate],[z.prototype._setValue_arrayElement,z.prototype._setValue_arrayElement_setNeedsUpdate,z.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[z.prototype._setValue_fromArray,z.prototype._setValue_fromArray_setNeedsUpdate,z.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rl=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ol=Math.PI*2,ne=(r,e,t)=>r<e?e:r>t?t:r,hn=r=>r<0?0:r>1?1:r,Q=(r,e,t)=>r+(e-r)*t;var we=r=>(r=hn(r),r*r*(3-2*r));var Fi=r=>r*Math.PI/180,Oi=r=>r*180/Math.PI;function qe(r=1){let e=r>>>0||1,t=()=>{e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return t.range=(n,i)=>n+(i-n)*t(),t.int=(n,i)=>Math.floor(n+(i-n+1)*t()),t.pick=n=>n[Math.floor(t()*n.length)],t}function ha(r=1,e=0){let t=qe(r),n=256,i=new Float32Array(n*n);for(let a=0;a<i.length;a++)i[a]=t();let s=(a,l)=>(a%l+l)%l,o=e||n;return(a,l)=>{let c=Math.floor(a),h=Math.floor(l),d=we(a-c),p=we(l-h),f=s(c,o),u=s(c+1,o),m=s(h,o)*n,_=s(h+1,o)*n;return Q(Q(i[m+f],i[m+u],d),Q(i[_+f],i[_+u],d),p)}}function Ye(r,e=4,t=0){let n=Array.from({length:e},(i,s)=>ha(r+s*17,t?t<<s:0));return(i,s)=>{let o=0,a=.5,l=1,c=0;for(let h=0;h<e;h++)o+=a*n[h](i*l,s*l),c+=a,a*=.5,l*=2;return o/c}}function nt(r){let e="";for(let t=0;t<r.length;t+=32768)e+=String.fromCharCode.apply(null,r.subarray(t,t+32768));return btoa(e)}var ki=r=>nt(new Uint8Array(Float32Array.from(r).buffer));function un(r){let e=new Int16Array(r.length);for(let t=0;t<r.length;t++)e[t]=ne(Math.round(r[t]*100),-32e3,32e3);return nt(new Uint8Array(e.buffer))}var Bi={grass:{label:"Grass",color:"#5f9a3c",scale:6},meadow:{label:"Lush meadow",color:"#6fb046",scale:9},dirt:{label:"Dirt",color:"#8a6a48",scale:6},sand:{label:"Sand",color:"#dcc08a",scale:8},rock:{label:"Rock",color:"#8d8a84",scale:10},snow:{label:"Snow",color:"#eef3f8",scale:9},gravel:{label:"Gravel",color:"#9a948a",scale:4},asphalt:{label:"Asphalt",color:"#4b4e54",scale:5},tiles:{label:"Stone tiles",color:"#a9a59b",scale:6},planks:{label:"Wooden planks",color:"#9c7148",scale:4},metal:{label:"Metal plates",color:"#7d8791",scale:6},cracked:{label:"Cracked earth",color:"#b98a5c",scale:8},lava:{label:"Dark lava rock",color:"#4a3a38",scale:8},grid:{label:"Grid lines",color:"#8fa0b5",scale:8},plain:{label:"Plain colour",color:"#7fa8c9",scale:6}};var hl={plain:"Plain",chevron:"Speed arrows",...Object.fromEntries(Object.entries(Bi).filter(([r])=>r!=="plain").map(([r,e])=>[r,e.label]))};var Pe=256,zi=()=>[{look:"grass",color:"#5f9a3c"},{look:"dirt",color:"#8a6a48"},{look:"sand",color:"#dcc08a"},{look:"rock",color:"#8d8a84"}];function Hi(r,e,t,n=1,i=1){let s=new Float32Array(e*e),o=Ye(i,5),a=Ye(i+50,3),l=t/240;for(let c=0,h=0;c<e;c++)for(let d=0;d<e;d++,h++){let p=d/(e-1)-.5,f=c/(e-1)-.5,u=p*5*l,m=f*5*l,_=Math.hypot(p,f)*2,g=o(u+9,m+4),y=0;r==="rolling"?y=(g-.5)*26:r==="mountains"?y=Math.pow(1-Math.abs(g-.5)*2,3)*60*we((_-.1)/.5)+(g-.5)*6:r==="valley"?y=we((Math.abs(p)-.1)/.32)*38*(.6+g*.8):r==="island"?y=Q(9,-14,we((_+(g-.5)*.5-.35)/.55))+(g-.5)*9*(1-hn(_)):r==="crater"?y=Math.exp(-Math.pow((_-.62)/.13,2))*24-(_<.62?4:0)+(g-.5)*5:r==="dunes"?y=Math.pow(.5+.5*Math.sin((u*1.6+m*.7+g*4)*2),2)*7+(g-.5)*6:r==="plateau"?y=we((a(u*.9,m*.9)-.5)*9+.5)*14+(g-.5)*2:r==="bowl"&&(y=we((_-.45)/.4)*22+(g-.5)*2*_),s[h]=y*n}return s}var dn=(r,e,t,n,i)=>{let s=i*i,o=s*i;return .5*(2*e+(t-r)*i+(2*r-5*e+4*t-n)*s+(3*e-r-3*t+n)*o)},it=class{constructor(e,t=2){this.def=e;let n=e.points||[],i=n.length;this.closed=!!e.closed&&i>2;let s=[];if(this.samples=s,this.length=0,i<2)return;let o=this.closed?i:i-1,a=u=>this.closed?n[(u+i)%i]:n[ne(u,0,i-1)],l=[];for(let u=0;u<o;u++)for(let m=0;m<24;m++){let _=a(u-1),g=a(u),y=a(u+1),M=a(u+2),v=m/24;l.push([dn(_.x,g.x,y.x,M.x,v),dn(_.y||0,g.y||0,y.y||0,M.y||0,v),dn(_.z,g.z,y.z,M.z,v),Q(g.w||e.width||12,y.w||e.width||12,v),Q(g.bank||0,y.bank||0,v)])}if(this.closed)l.push(l[0]);else{let u=n[i-1];l.push([u.x,u.y||0,u.z,u.w||e.width||12,u.bank||0])}let c=[0];for(let u=1;u<l.length;u++)c.push(c[u-1]+Math.hypot(l[u][0]-l[u-1][0],l[u][1]-l[u-1][1],l[u][2]-l[u-1][2]));this.length=c[c.length-1];let h=Math.max(2,Math.round(this.length/t)),d=this.closed?h:h+1;this.step=this.length/h;for(let u=0,m=0;u<d;u++){let _=u*this.step;for(;m<c.length-2&&c[m+1]<_;)m++;let g=(_-c[m])/(c[m+1]-c[m]||1),y=l[m],M=l[m+1];s.push({s:_,x:Q(y[0],M[0],g),y:Q(y[1],M[1],g),z:Q(y[2],M[2],g),w:Q(y[3],M[3],g),bank:Fi(Q(y[4],M[4],g))})}let p=s.length,f=u=>this.closed?s[(u+p)%p]:s[ne(u,0,p-1)];s.forEach((u,m)=>{let _=f(m-1),g=f(m+1),y=g.x-_.x,M=g.z-_.z,v=Math.hypot(y,M)||1;u.tx=y/v,u.tz=M/v,u.ty=(g.y-_.y)/v,u.nx=u.tz,u.nz=-u.tx}),s.forEach((u,m)=>{let _=f(m-3),g=f(m+3),y=Math.atan2(g.tx,g.tz)-Math.atan2(_.tx,_.tz);for(;y>Math.PI;)y-=Math.PI*2;for(;y<-Math.PI;)y+=Math.PI*2;u.k=y/(6*this.step)})}idx(e){let t=this.samples.length;return this.closed?(e/this.step%t+t)%t:ne(e/this.step,0,t-1)}at(e,t={}){let n=this.samples,i=n.length,s=this.idx(e),o=Math.floor(s),a=s-o,l=n[o],c=n[this.closed?(o+1)%i:Math.min(o+1,i-1)];for(let h of["x","y","z","w","bank","k","tx","ty","tz","nx","nz"])t[h]=Q(l[h],c[h],a);return t}near(e,t,n=-1,i=null){let s=this.samples,o=s.length,a=0,l=1e18,c=f=>{f=this.closed?(f+o)%o:ne(f,0,o-1);let u=s[f],m=i===null?0:(u.y-i)*2,_=(u.x-e)**2+(u.z-t)**2+m*m;_<l&&(l=_,a=f)};if(n>=0){let f=Math.round(this.idx(n));for(let u=-14;u<=14;u++)c(f+u);if(l>1600){l=1e18;for(let u=0;u<o;u++)c(u)}}else for(let f=0;f<o;f++)c(f);let h=s[a],d=(e-h.x)*h.tx+(t-h.z)*h.tz,p=h.s+d;return this.closed?p=(p+this.length)%this.length:p=ne(p,0,this.length),{s:p,i:a,off:(e-h.x)*h.nx+(t-h.z)*h.nz,d:Math.sqrt(l),p:h}}};var ua=0,he=r=>r+(++ua).toString(36);var k=(r,e)=>({id:he("o"),type:r,name:"",pos:[0,0,0],rot:[0,0,0],scale:[1,1,1],...e}),w=(r,e,t,n={})=>k("model",{asset:"m:"+r,name:e,pos:t,...n}),Y=(r,e,t,n,i={})=>k("shape",{shape:r,name:e,pos:t,scale:n,color:"#c8ccd2",look:"plain",...i}),x=(r,e={})=>({type:r,...e}),V=(r,e=0,t={})=>({name:r,value:e,...t}),R=(r,e,t={})=>({id:he("h"),type:r,at:e,...t}),re=(r,e,t,n)=>({id:he("r"),name:r,when:e,if:t,do:n});function $({size:r=240,res:e=129,form:t="flat",amount:n=1,seed:i=1,layers:s,paint:o,...a}){let l=Hi(t,e,r,n,i),c={on:!0,size:r,res:e,layers:s||zi(),...a};if(t!=="flat"&&(c.heights=un(l)),o){let h=new Uint8Array(Pe*Pe*4),d=(p,f)=>{let u=Math.round((p/r+.5)*(e-1)),m=Math.round((f/r+.5)*(e-1));return l[ne(m,0,e-1)*e+ne(u,0,e-1)]};for(let p=0,f=0;p<Pe;p++)for(let u=0;u<Pe;u++,f+=4){let m=(u/(Pe-1)-.5)*r,_=(p/(Pe-1)-.5)*r,g=o(m,_,d(m,_)),y=g[0]+g[1]+g[2]+g[3]||1;for(let M=0;M<4;M++)h[f+M]=g[M]/y*255}c.paint=nt(h)}return c}var $e=r=>new it(r);function B(r,e,{size:t=200,seed:n=1,roads:i=[],gap:s=5,min:o=.8,max:a=1.3,near:l=3,keep:c,sway:h=0,solid:d=0,lift:p=0,blobs:f=0,shadow:u=!0,far:m=1e9}={}){let _=qe(n),g=[],y=Ye(n+3,3),M=new Map,v=i.map(S=>$e(S)),b=(S,E)=>Math.floor(S/l)+","+Math.floor(E/l);for(let S=0;S<e*14&&g.length<e*4;S++){let E=(_()-.5)*t,I=(_()-.5)*t;if(f&&y(E*.02+5,I*.02+5)<.5+f*.12||c&&!c(E,I))continue;let F=!1,N=1e9;for(let ue of v){let J=ue.near(E,I),de=Math.abs(J.off)>J.d?Math.abs(J.off):J.d;if(de<J.p.w/2+s){F=!0;break}N=Math.min(N,de)}if(F||v.length&&N>m)continue;let fe=Math.floor(E/l),Oe=Math.floor(I/l);for(let ue=-1;ue<=1&&!F;ue++)for(let J=-1;J<=1;J++)if((M.get(fe+ue+","+(Oe+J))||[]).some(de=>Math.hypot(de[0]-E,de[1]-I)<l)){F=!0;break}if(F)continue;let ve=b(E,I);M.has(ve)||M.set(ve,[]),M.get(ve).push([E,I]),g.push(E,I,_()*6.283,o+(a-o)*_())}return{id:he("c"),name:r.split("/").pop().replace(/-/g," "),asset:"m:"+r,items:ki(g),sway:h,solid:d,lift:p,shadow:u}}function Ie(r,e,t,n=0,i=0){let s=r.at(e);return{pos:[+(s.x+s.nx*t).toFixed(2),+(s.y+t*Math.tan(s.bank)+n).toFixed(2),+(s.z+s.nz*t).toFixed(2)],rot:[0,+(Oi(Math.atan2(s.tx,s.tz))+i).toFixed(1),0]}}var O=r=>({format:"vinish-game-studio",v:1,id:"p"+Math.random().toString(36).slice(2,10),scripts:[],assets:{},rules:[],hud:[],vars:[],...r}),D=r=>({id:he("l"),name:"Level",world:{},camera:{type:"third"},roads:[],scatter:[],objects:[],rules:[],goal:{win:{type:"none"},lose:{}},...r});var A=(r,e,t=0,n={})=>({x:r,y:t,z:e,...n}),da=["Vega","Rook","Juno","Blaze","Mika","Dash","Orla"];var fa=["#2f6fe0","#f2b61c","#2fae66","#8a3fd1","#f07a1e","#e9edf2","#18a7b5"];function fn(r,e,t,n,i=6){let s=$e(r),o=s.length,a=c=>Ie(s,((r.startAt||0)-6-Math.floor(c/2)*9-c%2*4.5+o)%o,(c%2?-1:1)*r.width*.2,.05),l=[w("racing/gt-race-car","My car",a(i-1).pos,{rot:a(i-1).rot,tags:["player"],mats:{Paint_Yellow:{color:"#ff3b1f"}},behaviours:[x("car",{top:n,accel:25})]})];return da.forEach((c,h)=>l.push(w("racing/"+(h%3===1?"rally-car":"gt-race-car"),c,a(h<i-1?h:h+1).pos,{rot:a(h<i-1?h:h+1).rot,tags:["rival"],mats:{[h%3===1?"Paint_White":"Paint_Yellow"]:{color:fa[h]}},behaviours:[x("racer",{top:t-h*4,accel:21-h*.8,skill:+Math.max(.2,e-h*.05).toFixed(2),fair:.8,engine:["sport","muscle","road"][h%3]})]}))),l}function pn(r,{pads:e,cells:t,ramps:n=[],arches:i=[0],tyres:s=[],stands:o=[]}){let a=$e(r),l=[];for(let[c,h]of e){let d=Ie(a,c,h,.06);l.push(Y("plane","Speed strip",d.pos,[3.4,1,6],{rot:d.rot,color:"#26e0ff",glow:.9,phys:"none",look:"chevron",behaviours:[x("booster")]}))}for(let[c,...h]of t)for(let d of h){let p=Ie(a,c,d,.7);l.push(w("collectibles-and-power-ups/energy-cell","Boost cell",p.pos,{rot:p.rot,scale:[1.8,1.8,1.8],phys:"none",behaviours:[x("pickup",{gives:"boost",amount:25,again:7,sound:"s:power-ups-and-level-ups/powerup_energy",look:"burst:ring"})]}))}for(let c of i){let h=Ie(a,c,0,0);l.push(w("race-track-kit/race-checkpoint-arch","Arch",h.pos,{rot:h.rot,scale:[1.6,1.4,1.4],phys:"none"}))}for(let[c,h]of s){let d=Ie(a,c,h,0,90);l.push(w("racing/tyre-barrier","Tyre barrier",d.pos,{rot:d.rot}))}for(let[c,h,d]of o){let p=Ie(a,c,h,0,d);l.push(w("race-track-kit/race-grandstand","Grandstand",p.pos,{rot:p.rot,scale:[1.6,1.6,1.6]}))}return l}var pa=[R("place","tl"),R("lap","tr"),R("timer","tr",{source:"$time",label:"Time"}),R("map","bl",{size:150}),R("speed","br",{unit:"km/h"}),R("bar","br",{label:"Boost",source:"$boost",max:"100",color:"#26c6ff"})];function ma(){let r={id:he("t"),name:"Track",closed:!0,width:15,look:"asphalt",kerbs:"bends",walls:"rail",wallGap:3.2,startLine:!0,startAt:0,shoulder:16,points:[A(-150,-40),A(-150,45,1),A(-128,112,3),A(-70,138,5),A(-18,104,5),A(18,62,3),A(70,66,2),A(108,112,3),A(152,106,4),A(166,50,5),A(140,-4,4),A(84,-22,2),A(58,-66,1),A(88,-116,2),A(60,-156,3),A(-6,-150,2),A(-52,-118,1),A(-104,-140),A(-142,-112)]},e=[r],t={size:400,roads:e,gap:7,near:6},n=D({name:"Meadow Ring",music:"drive",roads:e,world:{ground:$({size:430,res:193,form:"rolling",amount:.75,seed:4,hills:26,layers:[{look:"meadow",color:"#6da843"},{look:"dirt",color:"#8a6a48"},{look:"sand",color:"#d9bd86"},{look:"rock",color:"#8f8b84"}],paint:(h,d,p)=>[1,Math.max(0,Math.sin(h*.05)*Math.cos(d*.06)-.55),0,p>7?.5:0]}),sky:{time:14.6,azimuth:60,clouds:.34},fog:{near:120,far:560},look:{bloom:.22}},camera:{type:"chase"},scatter:[B("low-poly-nature/low-poly-oak-tree",190,{...t,seed:3,blobs:.2,solid:.35,min:.9,max:1.5,sway:1}),B("low-poly-nature/low-poly-pine-tree",210,{...t,seed:8,blobs:.5,solid:.3,min:1,max:1.7}),B("low-poly-nature/low-poly-berry-bush",150,{...t,seed:12,near:3,gap:5}),B("low-poly-nature/low-poly-boulder",46,{...t,seed:15,solid:.8,max:1.8}),B("low-poly-nature/low-poly-flower-patch",260,{...t,seed:21,near:2.5,gap:4.6,far:40,shadow:!1})],objects:[...fn(r,.38,166,205),...pn(r,{pads:[[120,0],[470,-3],[800,2]],cells:[[70,-4,0,4],[330,-3,3],[620,0],[900,-4,4]],arches:[0,420,760],tyres:[[262,-9.4],[268,-9.4],[645,9.3],[651,9.3]],stands:[[30,26,90],[-24,26,90]]})],goal:{win:{type:"race",road:r.id,laps:3,place:3,gridPlace:6},lose:{},text:"Finish in the top 3"}}),i={id:he("t"),name:"Track",closed:!0,width:14,look:"asphalt",color:"#6b5f58",kerbs:"bends",walls:"concrete",wallGap:3,startLine:!0,startAt:0,shoulder:14,points:[A(140,-90,2),A(146,-20,2),A(150,40,6),A(146,78,9.5),A(143,96,4),A(120,146,3),A(62,160,4),A(26,122,7),A(34,66,9),A(6,22,9),A(-48,24,7),A(-74,72,5),A(-112,118,4),A(-160,96,3),A(-166,34,4),A(-132,-14,6),A(-146,-72,5),A(-120,-132,3),A(-60,-140,2),A(-26,-96,3),A(22,-78,4),A(60,-112,3),A(98,-146,2),A(132,-132,2)]},s={size:420,roads:[i],gap:8,near:9},o=D({name:"Red Canyon",music:"action",roads:[i],world:{ground:$({size:450,res:193,form:"plateau",amount:1.5,seed:9,hills:60,layers:[{look:"cracked",color:"#c9854f"},{look:"sand",color:"#dfa468"},{look:"dirt",color:"#a5603a"},{look:"rock",color:"#b0603c"}],paint:(h,d,p)=>[.6,p<5?1:.2,p>12?.8:0,0]}),sky:{time:17.7,azimuth:250,clouds:.3},fog:{near:110,far:520,color:"#eab183"},weather:{type:"dust",amount:1},look:{bloom:.25}},camera:{type:"chase"},scatter:[B("low-poly-nature/low-poly-cliff",34,{...s,near:26,gap:16,seed:5,min:1.6,max:3.2,solid:1.6}),B("low-poly-nature/low-poly-rock-cluster",80,{...s,seed:6,min:1,max:2.4,solid:.8}),B("low-poly-nature/low-poly-dead-tree",70,{...s,seed:14,solid:.3,max:1.6}),B("low-poly-nature/low-poly-grass-clump",190,{...s,seed:19,near:3,gap:5,shadow:!1})],objects:[...fn(i,.5,178,215,7),...pn(i,{pads:[[150,0],[560,2],[980,-2]],cells:[[95,-3,3],[420,0],[700,-3,3],[1050,0]],arches:[0,500,900],stands:[[34,-24,-90]]})],goal:{win:{type:"race",road:i.id,laps:3,place:3,gridPlace:7},lose:{},text:"Finish in the top 3"}}),a={id:he("t"),name:"Track",closed:!0,width:14,look:"asphalt",color:"#535a68",kerbs:"bends",kerbA:"#2f7de0",kerbB:"#f4f7fb",walls:"rail",wallGap:3,startLine:!0,startAt:0,shoulder:15,points:[A(-20,-150,2),A(50,-152,3),A(120,-140,5),A(160,-92,8),A(140,-34,12),A(88,-14,14),A(74,34,15),A(112,78,13),A(150,118,10),A(118,160,8),A(54,150,9),A(10,108,11),A(-40,88,12),A(-58,36,11),A(-30,-14,10),A(-62,-58,8),A(-114,-40,8),A(-158,0,7),A(-170,-66,5),A(-140,-124,3),A(-84,-148,2)]},l={size:420,roads:[a],gap:7,near:6},c=D({name:"Frost Peak",music:"drive",roads:[a],world:{ground:$({size:450,res:193,form:"rolling",amount:1.3,seed:12,hills:70,layers:[{look:"snow",color:"#e9f0f8"},{look:"snow",color:"#cfdcec"},{look:"dirt",color:"#8c8278"},{look:"rock",color:"#7f8894"}],paint:(h,d)=>[1,Math.max(0,Math.sin(h*.04+1)*Math.sin(d*.05)),0,0]}),sky:{time:18.75,azimuth:300,clouds:.45,ambient:1.4},fog:{near:80,far:430},weather:{type:"snow",amount:.8},look:{bloom:.4}},camera:{type:"chase"},scatter:[B("low-poly-nature/low-poly-pine-tree",520,{...l,seed:31,blobs:.1,solid:.3,min:1.1,max:2.1}),B("low-poly-nature/low-poly-boulder",60,{...l,seed:33,solid:.8,max:2})],objects:[...fn(a,.58,186,225,8),...pn(a,{pads:[[110,0],[520,-2],[860,2]],cells:[[60,-3,3],[380,0],[680,-3,3],[1010,0]],arches:[0,460,820],stands:[[30,24,90]]})],goal:{win:{type:"race",road:a.id,laps:3,place:3,gridPlace:8},lose:{},text:"Finish in the top 3"}});return O({name:"My racing game",settings:{title:"Apex Rush",subtitle:"Three tracks. Seven rivals. One podium.",goal:"Finish each race in the top 3 to open the next track.",steps:["Drive with the arrow keys or WASD. The car helps you follow the road.","Hold Space in a bend to drift. Let go to shoot out of the bend.","Hold Shift to boost. Blue cells and long drifts fill the boost.","Press R if you get stuck."],theme:{accent:"#ff8a1f"},allOpen:!1,winText:"On the podium!",loseText:"So close!"},hud:pa,scenes:[n,o,c],vars:[]})}var _n={};ee(_n,{make:()=>ga});var Et=r=>({...r,stamp:!0}),gn="sci-fi-crates-and-props/";function ga(){let r=(u={})=>w("sci-fi-soldiers/exo-suit-soldier","Trooper",[0,0,6],{rot:[0,180,0],tags:["player"],hold:"m:sci-fi-weapons/plasma-rifle",behaviours:[x("character",{speed:6,run:8.5,face:"aim",dash:!0,jump:1.6}),x("health",{hp:100,safe:.5,bar:!1,dieSound:"s:retro-8-bit-hits-and-game-over/retro_life_lost"}),x("gun",{damage:24,rate:8,clip:32,reload:1.1,speed:85,spread:.8,sound:"s:sci-fi-weapons/pulse_rifle"})],...u}),e=()=>{let u=Et(w("collectibles-and-power-ups/medkit","Medkit",[0,0,0],{scale:[2.2,2.2,2.2],phys:"none",behaviours:[x("pickup",{gives:"health",amount:30,look:"burst:heal",msg:"+30 health"})]})),m=Et(w("collectibles-and-power-ups/lightning-bolt","Double damage",[0,0,0],{scale:[2.2,2.2,2.2],phys:"none",behaviours:[x("pickup",{gives:"power",time:8,look:"burst:ring",msg:"Double damage!"})]})),_=(b,S,E,I,F,N={})=>Et(w("zombies/"+b,S,[0,0,0],{tags:["enemy"],scale:N.scale||[1,1,1],behaviours:[x("enemy",{move:"chase",speed:I,sight:90,attack:"melee",damage:F,range:N.range||1.7,warn:.4,cool:1.1,walk:6}),x("health",{hp:E,score:N.score||10,drop:[N.drop||u.id],dropChance:N.dc??.12,dieSound:"s:monsters-and-creatures/monster_death",hitFx:"burst:hit",dieFx:"burst:dust"})]})),g=_("zombie-walker","Walker",60,3.1,10),y=_("zombie-runner","Runner",40,6,8,{score:15}),M=_("zombie-brute","Brute",380,2.7,28,{score:60,scale:[1.45,1.45,1.45],range:2.4,dc:1,drop:m.id}),v=Et(w("robots/quadcopter-drone","Drone",[0,0,0],{tags:["enemy"],scale:[2.4,2.4,2.4],behaviours:[x("enemy",{move:"chase",speed:4,sight:90,attack:"shoot",damage:8,range:13,warn:.5,cool:2,fly:2.6,style:"float",shotSpeed:13}),x("health",{hp:45,score:20,drop:[u.id],dropChance:.2})]}));return{med:u,pow:m,walker:g,run:y,brute:M,drone:v,all:[u,m,g,y,v,M]}},t=(u,m,_,g,y=3.4,M="#59636f")=>Y("box","Wall",[u,0,m],[_,y,g],{color:M,look:"metal",metal:.2,rough:.6}),n=(u,m,_,g=0,y=1.4)=>w(gn+u,u.replace(/-/g," ").replace(/^./,M=>M.toUpperCase()),[m,0,_],{rot:[0,g,0],scale:[y,y,y]}),i=(u,m,_,g,y)=>Y("box","Light strip",[u,2.7,m],[_,.14,g],{color:y,glow:2.2,phys:"none",shadow:!1}),s=(u,m)=>[i(0,-u+.54,u*1.6,.08,m),i(0,u-.54,u*1.6,.08,m),i(-u+.54,0,.08,u*1.6,m),i(u-.54,0,.08,u*1.6,m)],o=(u,m)=>[t(0,-u,u*2+1,1,3.4,m),t(0,u,u*2+1,1,3.4,m),t(-u,0,1,u*2+1,3.4,m),t(u,0,1,u*2+1,3.4,m)],a=(u,m,_)=>[Y("cylinder","Lamp post",[u,0,m],[.22,4.4,.22],{color:"#3a424d",metal:.6}),Y("sphere","Lamp",[u,4.3,m],[.6,.6,.6],{color:_,glow:3,phys:"none"}),k("light",{name:"Lamp light",pos:[u,4.3,m],light:"point",color:_,power:90,range:20})],l=e(),c=e(),h=(u,m,_)=>k("spawn",{name:"Waves",behaviours:[x("spawner",{what:m.map(g=>g.id),where:"ring",dist:19,..._})]}),d=(u,m,_)=>{let g={..._,id:_.id+"x"+(u+50)+"_"+(m+50),stamp:!1,pos:[u,.5,m]};return g.behaviours=[{..._.behaviours[0],again:25}],g},p=D({name:"Night outpost",music:"action",world:{ground:$({size:130,res:97,layers:[{look:"asphalt",color:"#69727c"},{look:"gravel",color:"#5b554d"},{look:"dirt",color:"#5a4a3a"},{look:"rock",color:"#6b6f78"}],hills:24,paint:(u,m)=>Math.max(Math.abs(u),Math.abs(m))<28?[1,Math.max(0,Math.sin(u*.4)*Math.sin(m*.3)-.6),0,0]:[0,.4,1,0]}),sky:{time:21.5,azimuth:210,clouds:.4,top:"#0d1c3d",horizon:"#3f6690",cloudColor:"#6f8fb5",ambient:3.4,sunPower:2.6,exposure:1.4},fog:{near:34,far:170,color:"#2c4a6e"},look:{bloom:.5}},camera:{type:"third",dist:4.6,height:1.95,shoulder:.85},objects:[r(),...l.all,h(l,[l.walker,l.run,l.drone,l.brute],{waves:6,count:5,more:3,every:.7,harder:7,rest:4}),...o(28,"#6d7d8e"),...s(28,"#37d6ff"),...a(0,.01,"#dfeeff"),t(-11,-8,7,1,2.4),t(11,-8,7,1,2.4),t(-11,11,1,7,2.4),t(11,11,1,7,2.4),n("sci-fi-cargo-crate",-5,-14,20,1.8),n("crate-stack",6,-16,-15,1.6),n("sci-fi-cargo-crate",17,2,80,1.8),n("crate-stack",-18,3,40,1.6),n("power-generator",-20,-19,45,2),n("server-rack",20,-20,-45,1.6),n("crate-stack",18,19,10,1.6),n("sci-fi-cargo-crate",-17,19,0,1.8),...[[-4,5],[8,1],[15,-14],[-15,-3],[3,17]].map(([u,m])=>w(gn+"sci-fi-barrel","Exploding barrel",[u,0,m],{scale:[1.3,1.3,1.3],tags:["barrel"],mats:{},behaviours:[x("explode",{when:"hit",hp:15,size:5.5,damage:120,wait:.15})]})),...a(-14,-14,"#7fd4ff"),...a(14,14,"#ffb86b"),...a(-14,16,"#ff7f6b"),...a(15,-10,"#8cffd0"),d(0,-22,l.med),d(22,9,l.med),d(-22,9,l.pow)],goal:{win:{type:"waves"},lose:{},text:"Survive 6 waves",record:"score"}}),f=D({name:"Desert depot",music:"action",world:{ground:$({size:170,res:97,form:"flat",layers:[{look:"sand",color:"#d8ae74"},{look:"cracked",color:"#b98a5a"},{look:"dirt",color:"#97693f"},{look:"rock",color:"#a5805c"}],hills:40,paint:(u,m)=>[1,Math.max(0,Math.sin(u*.13)*Math.cos(m*.11)),0,0]}),sky:{time:16.6,azimuth:240,clouds:.2},fog:{near:60,far:300,color:"#eec793"},weather:{type:"dust",amount:1.2},look:{bloom:.25}},camera:{type:"third",dist:4.6,height:1.95,shoulder:.85},scatter:[B("low-poly-nature/low-poly-cliff",26,{size:150,near:15,seed:4,min:1.4,max:2.4,keep:(u,m)=>Math.hypot(u,m)>46})],objects:[r(),...c.all,h(c,[c.run,c.walker,c.drone,c.brute],{waves:8,count:6,more:3,every:.6,harder:9,rest:4,dist:22}),...o(34,"#b98a58"),...[-1,1].flatMap(u=>[t(u*14,-14,9,1,3,"#b98b5b"),t(u*14,14,9,1,3,"#b98b5b"),t(u*22,0,1,12,3,"#b98b5b"),n("crate-stack",u*7,-21,u*20,1.7),n("sci-fi-cargo-crate",u*8,22,u*70,1.9),n("sci-fi-cargo-crate",u*26,24,0,1.9)]),Y("box","Lookout",[0,0,-6],[9,1.8,6],{color:"#c29563",look:"planks"}),Y("ramp","Way up",[0,0,-.5],[5,1.8,5],{color:"#b2844f",look:"planks",rot:[0,180,0]}),...[[-10,4],[10,4],[0,-18],[-24,-22],[24,-20],[4,26]].map(([u,m])=>w(gn+"sci-fi-barrel","Exploding barrel",[u,0,m],{scale:[1.3,1.3,1.3],tags:["barrel"],behaviours:[x("explode",{when:"hit",hp:15,size:5.5,damage:120,wait:.15})]})),d(-28,0,c.med),d(28,0,c.med),d(0,-29,c.pow)],goal:{win:{type:"waves"},lose:{},text:"Survive 8 waves",record:"score"}});return O({name:"My arena shooter",settings:{title:"Last Outpost",subtitle:"They come at night. Hold the line.",goal:"Defeat every wave. Shoot the barrels when enemies stand next to them.",steps:["Move with WASD and look with the mouse.","Hold the left mouse button to shoot. R loads the gun.","Shift runs, Space jumps, Q rolls out of danger.","Medkits and double damage come back after a while."],theme:{accent:"#4fd8c4",font:"narrow",corners:"square"},lives:3,winText:"Outpost saved!",loseText:"The outpost fell"},vars:[],hud:[R("bar","bl",{label:"Health",source:"$health",max:"$maxHealth",color:"#5fe08a"}),R("hearts","bl",{source:"lives"}),R("wave","t"),R("number","tr",{label:"Score",source:"score"}),R("ammo","br"),R("crosshair","c")],scenes:[p,f]})}var An={};ee(An,{make:()=>va});var oe="platformer-kit/",_a="low-poly-nature/",xa="slimes-and-cute-monsters/";var Z=(r,e,t=1,n={})=>Array.from({length:t},(i,s)=>w(oe+"grass-platform","Platform",[r+s*6,e-1.2,0],{scale:[2,2,3],hull:"box",...n})),st=(r,e,t={})=>w(oe+"floating-island","Floating island",[r,e-3.2,0],{scale:[1.9,1.9,1.9],hull:"box",...t}),Tn=(r,e)=>w(oe+"gold-coin","Coin",[r,e,0],{scale:[1.5,1.5,1.5],phys:"none",tags:["coin"],behaviours:[x("pickup",{name:"score",amount:1})]}),G=(r,e,t,n=0)=>Array.from({length:t},(i,s)=>Tn(r+s*1.4,e+.6+n*Math.sin(Math.PI*s/(t-1||1)))),xn=(r,e)=>w(oe+"crystal-gem","Gem",[r,e,0],{scale:[2.4,2.4,2.4],phys:"none",behaviours:[x("pickup",{name:"gems",amount:1,sound:"s:coins-and-pickups/pickup_crystal",look:"burst:ring",msg:"A gem!"})]}),xe=(r,e,t,n={})=>w(xa+r,"Slime",[e,t,0],{tags:["enemy"],scale:[3.2,3.2,3.2],phys:"none",behaviours:[x("enemy",{move:"patrol",walk:n.walk||3.5,speed:n.speed||2.2,attack:"touch",damage:1,style:"hop",sight:0}),x("health",{hp:1,bar:!1,numbers:!1,score:2,dieSound:"s:retro-8-bit-hits-and-game-over/retro_stomp",dieFx:"burst:dust",safe:0})],rot:[0,90,0]}),Tt=(r,e)=>w(oe+"spike-block","Spikes",[r,e-.4,0],{scale:[1.3,1,1.6],hull:"box",behaviours:[x("hazard",{damage:1,push:9})]}),yn=(r,e,t)=>w(oe+"spinning-saw","Saw",[r,e,0],{scale:[1.2,1.2,1.2],phys:"none",behaviours:[x("hazard",{damage:1,push:9}),x("mover",{x:0,y:0,z:0,time:1.8,wait:0,...t})]}),rt=(r,e,t)=>w(oe+"grass-platform","Moving platform",[r,e-.9,0],{scale:[1.4,1.5,2.4],hull:"box",mats:{},behaviours:[x("mover",{x:0,y:0,z:0,time:2.4,wait:.4,...t})]}),Se=(r,e)=>w(oe+"stone-block","Falling block",[r,e-.7,0],{scale:[1.9,.7,2],hull:"box",behaviours:[x("falling",{wait:.45,back:3})]}),vn=(r,e,t)=>w(oe+"spring-pad","Spring",[r,e,0],{scale:[1.8,1.4,1.8],phys:"none",behaviours:[x("jumpPad",{power:t})]}),bn=(r,e)=>w(oe+"checkpoint-flag","Checkpoint",[r,e,-.9],{scale:[1.2,1.2,1.2],phys:"none",behaviours:[x("checkpoint")]}),Mn=(r,e)=>w(oe+"goal-portal","Goal portal",[r,e,0],{scale:[1.2,1.2,1.2],rot:[0,-35,0],phys:"none",behaviours:[x("finish")]}),wn=(r,e)=>w("chibi-characters/chibi-explorer","Hero",[r,e,0],{rot:[0,90,0],scale:[1.5,1.5,1.5],tags:["player"],behaviours:[x("character",{speed:7.5,run:10,jump:2.9,jumps:2,lane:!0,stomp:2,accel:1}),x("health",{hp:3,safe:1.4,bar:!1,numbers:!1,hitSound:"s:retro-8-bit-hits-and-game-over/retro_hurt",dieSound:"s:retro-8-bit-hits-and-game-over/retro_life_lost"})]}),At=(r,e,t,n,i=1,s=0)=>w(_a+r,"Scenery",[e,t,n],{scale:[i,i,i],rot:[0,s,0],phys:"none"}),ya=(r,e,t)=>k("text",{name:"Sign",pos:[r,e,-3.4],scale:[1,1,1],text:t,font:"round",color:"#ffffff",back:"#24405c"}),Sn=(r,e={})=>({ground:{on:!1},sky:r,fog:{near:45,far:190},look:{bloom:.3,saturation:1.15},water:{on:!0,level:-14,color:"#3f9fc4",waves:.3},...e}),En=(r,e=-6)=>Array.from({length:r},(t,n)=>{let i=n*7919%100/100,s=n*13-12,o=-14-i*18,a=2.4+i*2;return[w(oe+"floating-island","Far island",[s,e+i*9,o],{scale:[a,a,a],phys:"none"}),At(n%2?"low-poly-pine-tree":"low-poly-oak-tree",s,e+i*9+1.62*a,o,.7)]}).flat();function va(){let r=D({name:"Green steps",music:"happy",world:Sn({time:11.5,azimuth:330,clouds:.35}),camera:{type:"side",dist:15,height:3},objects:[wn(-3,.1),...En(12),...Z(-6,0,4),ya(3,3.6,`Jump again in the air
for a higher jump`),...G(5,0,4),xe("jelly-slime",11,0),...Z(24,1,1),...G(18.4,2.2,4,.8),st(31.5,2.6),...G(30,2.6,3),...Z(38,1,3),At("low-poly-mushrooms",36.5,1,-1.1,1.2),xe("jelly-slime",45,1),Tt(51,1),...G(47.8,1,5,2.2),bn(37,1),st(59,3),xn(59,6.6),st(65,4.6),...G(63.6,4.6,3),...Z(72.5,3,2),xe("crystal-slime",75,3,{walk:3}),vn(80,3,6),...G(80,5,1),Tn(80,7),Tn(80,8.6),...Z(86,7.4,2),...G(85,7.4,6),Mn(93,7.4),At("low-poly-flower-patch",88,7.4,1,1),At("low-poly-berry-bush",70.6,3,-1.2,1)],goal:{win:{type:"reach"},lose:{fallY:-11},text:"Reach the portal",stars:{by:"gems",more:!0,two:0,three:1},record:"time"}}),e=D({name:"Sunset gears",music:"happy",world:Sn({time:17.9,azimuth:300,clouds:.3}),camera:{type:"side",dist:15.5,height:3},objects:[wn(-3,.1),...En(15,-4),...Z(-6,0,2),...G(0,0,3),rt(8,0,{x:6}),...G(8,1.6,5),...Z(20,.5,2),yn(23,.4,{x:5,time:1.7}),...G(19,.5,6,1.6),Se(31.5,1),Se(35,1.8),Se(38.5,2.6),...G(31,2,6,1.4),...Z(45,3,2),bn(43.5,3),xe("lava-slime",48,3,{speed:3}),rt(56,3,{y:6,time:2.6}),xn(56,12.4),...Z(63,8,2),Tt(63,8),Tt(67,8),...G(63.6,8,3,2.2),rt(76,8,{x:7,time:2.2}),yn(80,9.4,{y:3,time:1.3}),...Z(91,7,3),xe("crystal-slime",93,7),xe("jelly-slime",99,7),...G(92,7,8),Mn(104,7)],goal:{win:{type:"reach"},lose:{fallY:-11},text:"Reach the portal",stars:{by:"gems",more:!0,two:0,three:1},record:"time"}}),t=D({name:"Moon garden",music:"adventure",world:Sn({time:22.5,azimuth:330,clouds:.3,ambient:2.2,exposure:1.15},{weather:{type:"fireflies",amount:1.4},look:{bloom:.55}}),camera:{type:"side",dist:15.5,height:3},objects:[wn(-3,.1),...En(16,-4),...Z(-6,0,2),vn(1.4,0,6.6),...Z(11,4.6,1),...G(4.4,5.6,3,.8),Se(18,5),Se(21.5,5),...G(17.4,5,5),...Z(28,4,2),xe("lava-slime",29,4,{speed:3.2}),xe("lava-slime",34,4,{speed:3.2,walk:2.5}),rt(41,4,{y:5,time:2}),rt(47,9,{x:6,time:2}),...G(47,10.8,5),...Z(61,8,2),bn(59.5,8),yn(63,8,{x:4,time:1.4}),...G(61,8,5,2),vn(68,8,7),xn(68,18.5),st(75,12),st(81.5,10),xe("jelly-slime",81.5,10,{walk:1.4}),Se(88,9),Se(91.5,9),Se(95,9),...G(87.4,9,6,.8),...Z(102,8,2),Tt(103.5,8),...G(101,8,5,2.2),Mn(109,8)],goal:{win:{type:"reach"},lose:{fallY:-11},text:"Reach the portal",stars:{by:"gems",more:!0,two:0,three:1},record:"time"}});return O({name:"My platformer",settings:{title:"Hop Isles",subtitle:"Run, jump and find the hidden gems.",goal:"Reach the portal at the end of each island chain. Each level hides one gem.",steps:["Run with the arrow keys or A and D. Hold Shift to go faster.","Space jumps. Press it again in the air to jump once more.","Land on a slime to squash it. Do not walk into it.","Flags save your place."],theme:{accent:"#ffcf3f",panel:"#17324a",font:"round",corners:"pill"},lives:5,allOpen:!1},vars:[V("gems",0)],hud:[R("hearts","tl",{source:"$health",max:"3"}),R("number","tr",{label:"Coins",source:"score"}),R("number","tr",{label:"Lives",source:"lives"})],scenes:[r,e,t]})}var Rn={};ee(Rn,{make:()=>ba});var ot="endless-runner-kit/",ye=r=>({...r,stamp:!0});function ba(){let r=ye(w(ot+"runner-low-barrier","Low barrier",[0,0,0],{hull:"box"})),e=ye(w(ot+"runner-rolling-log","Log",[0,0,0],{hull:"box",scale:[1,.8,1]})),t=ye(w(ot+"runner-high-bar","High bar",[0,0,0],{phys:"fixed",hull:"auto"})),n=ye(w(ot+"runner-crate-wall","Crates",[0,0,0],{hull:"box",scale:[1.1,1.35,1.2]})),i=ye(w("platformer-kit/gold-coin","Coin",[0,0,0],{scale:[1.5,1.5,1.5],phys:"none",behaviours:[x("pickup",{name:"coins",amount:1})]})),s=ye(w("collectibles-and-power-ups/magnet","Magnet",[0,0,0],{scale:[2.6,2.6,2.6],phys:"none",behaviours:[x("pickup",{gives:"magnet",time:9,look:"burst:ring",msg:"Coin magnet!"})]})),o=ye(w("collectibles-and-power-ups/shield-bubble","Shield",[0,0,0],{scale:[1.9,1.9,1.9],phys:"none",behaviours:[x("pickup",{gives:"shield",amount:1,look:"burst:ring",msg:"Shield!"})]})),a=[["low-poly-nature/low-poly-oak-tree",1.2],["low-poly-nature/low-poly-pine-tree",1.3],["fantasy-village/mushroom-house",.75],["fantasy-village/pumpkin-cottage",.75],["low-poly-nature/low-poly-boulder",1.5]].map(([h,d])=>ye(w(h,"Scenery "+h.split("/")[1].replace(/-/g," "),[0,0,0],{scale:[d,d,d],phys:"none"}))),l=ye(Y("box","Floor",[0,-.97,0],[8.4,1,20],{phys:"none",color:"#c9a77a",look:"planks",tile:3})),c=D({name:"Village run",music:"drive",world:{ground:{on:!0,size:700,res:33,layers:[{look:"grass",color:"#6fae4a"},{look:"dirt",color:"#8a6a48"},{look:"sand",color:"#d9bd86"},{look:"rock",color:"#8f8b84"}]},sky:{time:15.4,azimuth:160,clouds:.3},fog:{near:50,far:112,color:"#bfe0f5"},look:{bloom:.25,saturation:1.15}},camera:{type:"runner",dist:6.6,height:4},objects:[w("chibi-characters/chibi-ninja","Runner",[0,0,-300],{scale:[1.6,1.6,1.6],tags:["player"],behaviours:[x("runner",{speed:13,more:8,top:30,lane:2.6,low:[r.id,e.id],high:[t.id],full:[n.id],item:i.id,power:[s.id,o.id],side:a.map(h=>h.id),ground:l.id,sideAt:9,gap:16,score:1})]}),r,e,t,n,i,s,o,l,...a,w(ot+"runner-start-arch","Start arch",[0,0,-291],{phys:"none"})],rules:[re("Say it every 100 coins",{type:"reach",name:"coins",op:"\u2265",value:"100"},[],[{type:"big",text:"100 COINS!"},{type:"add",name:"lives",by:"1"}])],goal:{win:{type:"none"},lose:{},text:"Run as far as you can",record:"score"}});return O({name:"My endless runner",settings:{title:"Village Dash",subtitle:"How far can you run?",goal:"Run as far as you can. It gets faster and faster.",steps:["Left and right arrows (or A and D) change lanes.","Up or Space jumps. Down slides under the bars.","The magnet pulls coins to you. The shield saves you once.","100 coins give an extra life."],theme:{accent:"#ff6f61",panel:"#2b1b3d",font:"heavy",corners:"round"},lives:3,loseText:"What a run!"},vars:[V("coins",0)],hud:[R("number","tl",{label:"Metres",source:"score"}),R("number","tr",{label:"Coins",source:"coins"}),R("hearts","tr",{source:"lives"})],scenes:[c]})}var Cn={};ee(Cn,{make:()=>wa});var Rt="tower-defense-kit/",Ma="slimes-and-cute-monsters/",Vi=r=>({...r,stamp:!0});function wa(){function r(s,o,a,l){let c={id:he("t"),name:"Enemy path",closed:!1,width:4.2,look:"dirt",color:"#b28a5c",kerbs:"none",walls:"none",shoulder:5,points:o.map(([M,v])=>({x:M,y:0,z:v}))},h=$e(c),d=h.at(0),p=h.at(h.length),f=M=>Math.atan2(M.tx,M.tz)*180/Math.PI,u=(M,v,b,S=.72)=>Vi(w(Rt+M,v,[0,0,0],{scale:[S,S,S],phys:"none",behaviours:[x("tower",b)]})),m=[u("arrow-tower","Arrow tower",{damage:14,rate:2.2,range:11,color:"#ffe08a",sound:"s:whooshes-and-swings/arrow_flyby"},.62),u("cannon-tower","Cannon",{damage:34,rate:.75,range:10,splash:2.6,speed:20,size:.3,color:"#ff9b52",sound:"s:guns-and-reloads/shotgun_blast"},.85),u("frost-tower","Frost tower",{damage:7,rate:1.4,range:9.5,slow:1.8,color:"#8fe3ff",sound:"s:magic-spells/spell_ice"},.8),u("tesla-tower","Lightning tower",{damage:62,rate:1.1,range:10.5,speed:90,color:"#b9a4ff",aims:"strong",sound:"s:magic-spells/spell_lightning"},.8)],_=[50,90,70,150],g=(M,v,b,S,E,I,F=1)=>Vi(w(Ma+M,v,[0,0,0],{scale:[I,I,I],tags:["enemy"],phys:"none",behaviours:[x("pathWalker",{road:c.id,speed:S,style:"hop",cost:F}),x("health",{hp:b,money:E,score:E,safe:0,numbers:!1,dieSound:"s:monsters-and-creatures/slime_squish",dieFx:"burst:dust"})]})),y=[g("jelly-slime","Jelly slime",46,3.1,8,4),g("jelly-cube","Quick cube",34,5,8,3.6),g("crystal-slime","Crystal slime",130,2.5,16,4.6),g("lava-slime","Lava slime",230,2.9,24,5),g("toothy-chomper","Chomper king",760,2,80,9,5)];return D({name:s,music:l.music,roads:[c],world:l.world,camera:{type:"fixed",pos:l.cam||[0,36,27],look:[0,0,1.5],fov:48},scatter:l.scatter([c],a),objects:[...m,...y,k("spawn",{name:"Waves",pos:[d.x,0,d.z],behaviours:[x("spawner",{what:y.map(M=>M.id),where:"here",waves:l.waves,count:6,more:2,every:1,first:6,rest:5,clear:!0,harder:l.harder,most:80})]}),w(Rt+"enemy-spawn-portal","Enemy portal",[d.x,0,d.z],{rot:[0,f(d),0],phys:"none"}),w(Rt+"power-crystal","Crystal to protect",[p.x,0,p.z],{phys:"none",behaviours:[x("spin",{y:25})]}),k("light",{name:"Crystal light",pos:[p.x,3,p.z],color:"#7fe7ff",power:60,range:12}),...a.map(([M,v],b)=>w(Rt+"tower-build-plot","Plot "+(b+1),[M,0,v],{scale:[.85,.7,.85],phys:"none",behaviours:[x("buildSpot",{money:"money",sells:m.map((S,E)=>({what:S.id,cost:_[E],name:S.name}))})]}))],rules:[re("Money for each wave",{type:"wave",n:0},[],[{type:"add",name:"money",by:"25"}])],goal:{win:{type:"waves"},lose:{},text:"Do not let them reach the crystal",stars:{by:"lives",more:!0,two:6,three:10},record:"score"}})}let e=s=>(o,a)=>s.every(l=>Math.hypot(l[0]-o,l[1]-a)>4.6),t=(s,o,a)=>[{look:s[0],color:s[1]},{look:"dirt",color:"#8a6a48"},{look:"sand",color:"#d9bd86"},{look:"rock",color:"#8f8b84"}],n=r("Meadow bend",[[-30,-12],[-16,-12],[-9,-5],[-13,5],[-4,11],[5,6],[4,-7],[13,-12],[21,-4],[17,8],[25,13]],[[-19,-5],[-3,-3],[-6.5,4.6],[-20,6],[-4.6,18],[11,1],[10.6,11.6],[11,-5.4],[27,-9],[-1,-13]],{music:"adventure",waves:8,harder:18,world:{ground:$({size:150,res:97,layers:t(["meadow","#74b04a"]),hills:14}),sky:{time:14.5,azimuth:40,clouds:.3},fog:{near:80,far:260},look:{bloom:.25}},scatter:(s,o)=>[B("low-poly-nature/low-poly-pine-tree",90,{size:110,roads:s,gap:3.5,near:3.4,seed:2,keep:e(o)}),B("low-poly-nature/low-poly-boulder",16,{size:90,roads:s,gap:3,near:6,seed:5,keep:e(o)}),B("low-poly-nature/low-poly-flower-patch",60,{size:80,roads:s,gap:1.6,near:2,seed:8,keep:e(o),shadow:!1})]}),i=r("Frozen spiral",[[-30,14],[-14,15],[4,16],[18,13],[23,1],[17,-11],[2,-13],[-11,-10],[-14,1],[-5,7],[6,4],[5,-4]],[[-8,10.8],[8,10.6],[14,5],[13,-5],[-2,-7.6],[-8,-3.6],[-1,1.4],[-21,5],[26,11],[11,-17.5],[-19,-8]],{music:"adventure",waves:11,harder:20,world:{ground:$({size:150,res:97,layers:t(["snow","#e6eef7"]),hills:20}),sky:{time:16.8,azimuth:30,clouds:.5,ambient:1.2},fog:{near:70,far:240},weather:{type:"snow",amount:.6},look:{bloom:.3}},scatter:(s,o)=>[B("low-poly-nature/low-poly-pine-tree",80,{size:110,roads:s,gap:3.5,near:3.6,seed:12,keep:e(o)}),B("low-poly-nature/low-poly-rock-cluster",18,{size:90,roads:s,gap:3,near:6,seed:15,keep:e(o)})]});return O({name:"My tower defence",settings:{title:"Crystal Watch",subtitle:"Build. Upgrade. Hold.",goal:"Stop the slimes before they reach the crystal.",steps:["Click a stone plot and choose a tower.","Every slime you stop gives money for more towers.","Click a tower to upgrade or sell it.","Frost slows them down. Cannons hit whole groups."],theme:{accent:"#7fe0a0",panel:"#1d2b26",font:"round"},lives:10,allOpen:!1,winText:"The crystal is safe!",loseText:"The crystal is lost"},vars:[V("money",160)],hud:[R("hearts","tl",{source:"lives",max:"10"}),R("number","tl",{label:"Money",source:"money"}),R("wave","t"),R("number","tr",{label:"Score",source:"score"})],scenes:[n,i]})}var Pn={};ee(Pn,{MAPS:()=>Gi,make:()=>Sa});var Gi=[["First push",["#######","#     #","# $   #","#  @ .#","#######"]],["Two by two",["########","#      #","# $  . #","# @# . #","#  $   #","#      #","########"]],["Round the corner",["########","#  #   #","# $  . #","#  #$# #","## @ . #","#  $   #","#   .  #","########"]],["Store room",["#########","#   #   #","# $   $ #","## #.#  #","#  .@.  #","#  #$#  #","#       #","#########"]],["The long way",["##########","#    #   #","# $$ # . #","#  @   . #","## ### . #","#   $    #","#   #    #","##########"]],["Cross roads",["#########","###   ###","### . ###","#   $   #","# .$@$. #","#   $   #","### . ###","###   ###","#########"]]];function Sa(){let e=[[{time:14,azimuth:40,clouds:.4},"#8fb36a","#d8cdb4","#8c97a8"],[{time:17.6,azimuth:60,clouds:.3},"#c79a63","#e6cfa2","#5f8f86"],[{time:12,azimuth:30,clouds:.5},"#7fa8a0","#cfdcd8","#5f8090"]],t=Gi.map(([n,i],s)=>{let o=i.length,a=Math.max(...i.map(y=>y.length)),l=(y,M)=>[(y-(a-1)/2)*2,0,(M-(o-1)/2)*2],[c,h,d,p]=e[s%3],f=[],u,m=new Set,_=[];for(i.forEach((y,M)=>[...y].forEach((v,b)=>{(v==="@"||v==="+")&&_.push([b,M])}));_.length;){let[y,M]=_.pop(),v=y+","+M;m.has(v)||!i[M]||i[M][y]==="#"||i[M][y]===void 0||(m.add(v),_.push([y+1,M],[y-1,M],[y,M+1],[y,M-1]))}i.forEach((y,M)=>[...y].forEach((v,b)=>{let S=l(b,M);v==="#"&&[-1,0,1].some(E=>[-1,0,1].some(I=>m.has(b+E+","+(M+I))))&&f.push(Y("box","Wall",[S[0],-.3,S[2]],[2,1.4,2],{color:p,look:"tiles",tile:2})),m.has(b+","+M)&&f.push(Y("box","Floor",[S[0],-.3,S[2]],[2*.97,.3,2*.97],{color:d,look:"tiles",tile:2})),".*+".includes(v)&&f.push(Y("disc","Spot",[S[0],0,S[2]],[1.5,.6,1.5],{color:"#ffb52e",glow:.8,phys:"none",behaviours:[x("gridGoal")]})),"$*".includes(v)&&f.push(w("puzzle-blocks/push-block","Crate",[S[0],0,S[2]],{scale:[1.7,1.7,1.7],behaviours:[x("gridBox")]})),"@+".includes(v)&&(u=S)})),f.unshift(w("chibi-characters/chibi-explorer","Explorer",u,{scale:[1.5,1.5,1.5],tags:["player"],behaviours:[x("gridPlayer",{size:2,time:.14})]}));let g=Math.max(o*1.5,a*1.05)*2;return D({name:n,music:"puzzle",world:{ground:{on:!0,size:160,res:33,layers:[{look:"grass",color:h},{look:"dirt",color:"#8a6a48"},{look:"sand",color:"#d9bd86"},{look:"rock",color:"#8f8b84"}]},sky:c,fog:{near:60,far:220},look:{bloom:.3}},camera:{type:"fixed",pos:[0,g*.95,g*.36],look:[0,0,.4],fov:44},objects:f.map(y=>y.name==="Floor"||y.name==="Wall"||y.type?{...y,pos:[y.pos[0],+(y.pos[1]+.3).toFixed(2),y.pos[2]]}:y),goal:{win:{type:"goals"},lose:{},text:"Push every crate onto a yellow spot",record:"moves"}})});return O({name:"My crate puzzle",settings:{title:"Crate Garden",subtitle:"Six small rooms for a clear head.",goal:"Push every crate onto a yellow spot.",steps:["Move with the arrow keys or WASD.","Walk into a crate to push it. You cannot pull.","Press U to take a step back, as often as you like.","Stuck in a corner? Press R to start the room again."],theme:{accent:"#ffb52e",panel:"#22303a",font:"round"},allOpen:!1,winText:"Solved!",keys:void 0,lives:0},vars:[],hud:[R("number","tl",{label:"Moves",source:"$moves"}),R("button","tr",{text:"Undo (U)",action:"undo"}),R("button","tr",{text:"Restart (R)",action:"restart"})],scenes:t})}var Ln={};ee(Ln,{make:()=>Ta});var Ct="low-poly-nature/",Ea="slimes-and-cute-monsters/",Le="dungeon/",In=r=>({...r,stamp:!0});function Ta(){let r=(v,b)=>w("chibi-characters/chibi-knight","Knight",[v,.05,b],{rot:[0,180,0],scale:[1.6,1.6,1.6],tags:["player"],behaviours:[x("character",{speed:6.6,run:9,jump:1.3,dash:!0}),x("health",{hp:100,safe:.8,bar:!1}),x("melee",{damage:34,reach:2,arc:150,rate:2.6})]}),e=In(w("platformer-kit/gold-coin","Coin",[0,0,0],{scale:[1.4,1.4,1.4],phys:"none",behaviours:[x("pickup",{name:"score",amount:1})]})),t=In(w("platformer-kit/heart-pickup","Heart",[0,0,0],{scale:[1.6,1.6,1.6],phys:"none",behaviours:[x("pickup",{gives:"health",amount:25,look:"burst:heal"})]})),n=(v,b,S,E,I,F,N={})=>w(Ea+v,N.name||"Slime",[b,.05,S],{tags:["enemy",...N.tags||[]],scale:[F,F,F],behaviours:[x("enemy",{move:N.move||"guard",speed:N.speed||3.4,sight:N.sight||9,attack:N.attack||"touch",damage:I,range:N.range||1.5,style:"hop",cool:N.cool||1.2,shotSpeed:9,shotColor:"#ff8a3d"}),x("health",{hp:E,score:2,drop:[e.id,t.id],dropChance:.8,dieSound:"s:monsters-and-creatures/slime_squish",dieFx:"burst:dust",safe:.15})]}),i=(v,b,S,E=0)=>Array.from({length:S},(I,F)=>w(Le+"dungeon-wall","Wall",[v+(E?0:F*4),0,b+(E?F*4:0)],{rot:[0,E,0],scale:[1,.75,1.4],hull:"box"})),s=(v,b,S,E="Key",I=["key"])=>w("platformer-kit/golden-key",E,[v,b,S],{tags:I,scale:[2.4,2.4,2.4],phys:"none",behaviours:[x("pickup",{name:"keys",amount:1,sound:"s:coins-and-pickups/pickup_key",look:"burst:ring",msg:"You found a key!"})]}),o=(v,b,S)=>w(Le+"portcullis-gate",S,[v,0,b],{hull:"box",scale:[1,.75,1.4],behaviours:[x("door",{how:"key",name:"keys",need:1,use:!0,move:"up",dist:3.1,near:3.4})]}),a=(v,b)=>w("platformer-kit/breakable-crate","Crate",[v,0,b],{scale:[1.4,1.4,1.4],behaviours:[x("breakable",{hp:10,drop:[e.id],chance:.8})]}),l=(v,b)=>[w(Le+"brazier","Brazier",[v,0,b],{hull:"box"}),k("light",{name:"Fire light",pos:[v,2.4,b],color:"#ffa04d",power:70,range:13})],c=(v,b,S,E,I,F)=>w("chibi-characters/"+v,b,[S,.05,E],{rot:[0,I,0],scale:[1.6,1.6,1.6],tags:["friend"],behaviours:[x("talk",{lines:F,dist:3.2})]}),h={type:"top",dist:17,tilt:62},d=(v,b,S,E,I)=>Array.from({length:S},(F,N)=>({...e,id:e.id+"c"+v+"_"+b+"_"+N,stamp:!1,pos:[v+E*N,.7,b+I*N]})),p=[[0,18,0,-14],[0,2,-24,2],[0,-2,22,-6]],f=(v,b)=>Math.min(...p.map(([S,E,I,F])=>{let N=(I-S)**2+(F-E)**2,fe=Math.max(0,Math.min(1,((v-S)*(I-S)+(b-E)*(F-E))/N));return Math.hypot(v-S-(I-S)*fe,b-E-(F-E)*fe)})),u=(v,b)=>f(v,b)>5.4&&b>-14&&Math.hypot(v+24,b-2)>9&&Math.hypot(v-22,b+6)>9&&Math.hypot(v-9,b-13)>6&&Math.hypot(v+10,b-13)>6&&Math.abs(v)<36&&b<27,m=D({name:"Slime wood",music:"calm",world:{ground:$({size:110,res:97,hills:12,layers:[{look:"meadow",color:"#6aa544"},{look:"dirt",color:"#a5835a"},{look:"sand",color:"#d9bd86"},{look:"rock",color:"#8f8b84"}],paint:(v,b)=>{let S=f(v,b);return[S<2.4?.1:1,S<2.4?1:0,0,0]}}),sky:{time:14.8,azimuth:40,clouds:.35},fog:{near:60,far:190},look:{bloom:.25}},camera:h,scatter:[B(Ct+"low-poly-oak-tree",95,{size:84,seed:4,near:4.4,keep:u,solid:.35,min:.5,max:.72,sway:1}),B(Ct+"low-poly-pine-tree",70,{size:84,seed:9,near:4.4,keep:u,solid:.3,min:.6,max:.85}),B(Ct+"low-poly-flower-patch",60,{size:60,seed:11,near:2,keep:(v,b)=>f(v,b)>2.8&&b>-13,shadow:!1}),B(Ct+"low-poly-grass-clump",90,{size:60,seed:13,near:1.6,keep:(v,b)=>f(v,b)>2.8&&b>-13,shadow:!1,sway:1})],objects:[r(0,18),e,t,w("fantasy-village/mushroom-house","Mushroom house",[9,0,14],{scale:[.85,.85,.85],rot:[0,-50,0]}),w("fantasy-village/fairy-wishing-well","Well",[-10,0,14],{}),c("chibi-wizard","Old wizard",3.6,14,-90,`Wizard: Slimes took the key to the old gate.
Wizard: Look in the clearings to the west and to the east.
Wizard: Swing your sword with the left mouse button or J.`),c("chibi-fairy","Fairy",-7,11.5,40,"Fairy: Break crates. People hide coins in them!"),...d(0,10,4,0,-2),n("jelly-slime",-10,2,50,8,4),n("jelly-slime",-14,4,50,8,4),n("crystal-slime",-23,1,90,12,5,{tags:["keeper"],name:"Key keeper"}),n("jelly-slime",-20,6,50,8,4),n("jelly-slime",11,-4,50,8,4),n("jelly-slime",18,-8,50,8,4),n("jelly-slime",24,-3,50,8,4),a(-27,5),a(-26,-2),a(26,-8),a(24,-11),a(5,-9),a(-5,-10),...d(19,-9,4,1.6,0),s(25,.5,-7),...i(-38,-16,9),...i(6,-16,9),o(0,-16,"Old gate"),...l(-3.5,-13.6),...l(3.5,-13.6),w("platformer-kit/goal-portal","Way to the ruins",[0,0,-22],{scale:[1.2,1.2,1.2],phys:"none",behaviours:[x("finish")]})],rules:[re("The keeper drops money",{type:"killed",it:"@keeper"},[],[{type:"add",name:"score",by:"10"},{type:"message",text:"The west is safe. +10 coins",time:3}])],goal:{win:{type:"reach"},lose:{},text:"Find the key and pass the old gate",record:"time"}}),_=n("lava-slime",0,-27,620,18,11,{name:"Lava king",tags:["boss"],attack:"shoot",range:14,speed:2.8,sight:15,cool:1.1}),g=In({...n("lava-slime",0,0,34,7,3.4,{name:"Small lava slime",move:"chase",sight:40,speed:4.4})}),y=w("platformer-kit/goal-portal","Way out",[0,0,-33],{scale:[1.3,1.3,1.3],phys:"none",hidden:!0,off:!1,behaviours:[]}),M=D({name:"The old ruins",music:"spooky",world:{ground:$({size:110,res:65,layers:[{look:"tiles",color:"#7d7a78"},{look:"dirt",color:"#5f4c3c"},{look:"sand",color:"#d9bd86"},{look:"rock",color:"#6f6c74"}],hills:0,paint:(v,b)=>[1,Math.max(0,Math.sin(v*.4)*Math.cos(b*.5)-.3),0,0]}),sky:{time:20.6,azimuth:40,clouds:.4,ambient:3.4,exposure:1.35},fog:{near:30,far:110},weather:{type:"embers",amount:.7},look:{bloom:.55,vignette:.4}},camera:h,objects:[r(0,14),e,t,g,...i(-14,18,8),...i(-16,-34,13,90),...i(16,-34,13,90),...i(-14,-36,8),...i(-14,-12,3),...i(6,-12,3),o(0,-12,"Boss gate"),...i(-14,4,3),...i(6,4,3),...l(-12,14),...l(12,14),...l(-3.4,-9.6),...l(3.4,-9.6),...l(-12,-32),...l(12,-32),n("crystal-slime",-8,-2,90,12,5),n("crystal-slime",8,-4,90,12,5),n("lava-slime",0,-4,90,12,4.6,{attack:"shoot",range:10,sight:13}),n("jelly-slime",-9,10,50,8,4),n("jelly-slime",9,9,50,8,4),w("traps-and-hazards/spiked-roller","Spiked roller",[-6,0,0],{phys:"none",behaviours:[x("hazard",{damage:15}),x("mover",{x:12,y:0,z:0,time:3})]}),a(-13,7),a(12,6),a(13,-9),a(-13,-9.5),s(-12.5,.5,-6),c("chibi-fairy","Fairy",4,13,-120,`Fairy: The key is behind the spikes, to the left.
Fairy: The Lava king wakes up when you go through the gate!`),_,y,w(Le+"stone-column","Column",[-7,0,-22],{hull:"box"}),w(Le+"stone-column","Column",[7,0,-22],{hull:"box"}),w(Le+"stone-column","Column",[-7,0,-30],{hull:"box"}),w(Le+"stone-column","Column",[7,0,-30],{hull:"box"})],rules:[re("The boss wakes up",{type:"opened",it:"#Boss gate"},[{type:"once"}],[{type:"music",what:"boss"},{type:"big",text:"LAVA KING"},{type:"shake",n:.6}]),re("The boss calls help",{type:"timer",every:7},[{type:"near",it:"#Lava king",dist:15}],[{type:"spawn",what:g.id,at:"#Lava king",count:2,spread:3}]),re("The boss is beaten",{type:"killed",it:"@boss"},[],[{type:"slow",k:.25,t:1.2},{type:"shake",n:.9},{type:"add",name:"score",by:"50"},{type:"wait",t:2.4},{type:"win",text:"The ruins are free!"}])],goal:{win:{type:"none"},lose:{},text:"Defeat the Lava king",record:"time"}});return O({name:"My adventure",settings:{title:"Knight of the Wood",subtitle:"A small quest with a big slime.",goal:"Find the keys, open the gates and defeat the Lava king.",steps:["Walk with WASD or the arrow keys. Shift runs.","Left mouse button or J swings the sword. Q rolls away.","Press E to talk and to open gates.","Hearts heal you."],theme:{accent:"#9ddc5b",panel:"#1f2a1c",font:"serif"},lives:3,allOpen:!1},vars:[V("keys",0)],hud:[R("bar","tl",{label:"Health",source:"$health",max:"$maxHealth",color:"#ff6b6b"}),R("hearts","tl",{source:"lives"}),R("number","tr",{label:"Coins",source:"score"}),R("number","tr",{label:"Keys",source:"keys"})],scenes:[m,M]})}var Fn={};ee(Fn,{make:()=>Aa});var Dn="starfighters/",Un="alien-spaceships/",Nn=r=>({...r,stamp:!0}),Pt=r=>[r,r,r];function Aa(){let r=(n,i,s,o)=>Nn(w("collectibles-and-power-ups/"+n,i,[0,0,0],{scale:Pt(o),phys:"none",behaviours:[x("pickup",{look:"burst:ring",sound:"s:power-ups-and-level-ups/powerup_energy",...s}),x("strafe",{speed:3.5,foe:!1,damage:0,end:40})]}));function e(n,i){let s=r("lightning-bolt","Double damage",{gives:"power",time:9,msg:"Double damage!"},3.4),o=r("medkit","Repair",{gives:"health",amount:35,msg:"Repaired"},3.6),a=r("shield-bubble","Shield",{gives:"shield",amount:1,msg:"Shield!"},2.6),l=(f,u,m,_,g,y,M=.14,v)=>Nn(w(f,u,[0,0,0],{scale:Pt(m),mats:v,tags:["enemy"],phys:"none",behaviours:[x("strafe",{end:38,...y}),x("health",{hp:_,score:g,safe:0,bar:_>100,numbers:!1,drop:[s.id,o.id,a.id],dropChance:M,dieSound:"s:retro-8-bit-hits-and-game-over/retro_explosion_small"})]})),c=[l(Dn+"drone-fighter","Drone",.24,20,10,{speed:7*i.k,sway:2.5},.14,{baked:{color:"#ff7a4d",noTexture:!0},Hull_Grey:{color:"#ff7a4d"},Hull_Dark:{color:"#c23c2a"}}),l(Un+"scout-saucer","Saucer",.36,44,20,{speed:5*i.k,sway:5,swayTime:4,shoot:2.4}),l(Un+"manta-ship","Manta",.13,70,30,{speed:6*i.k,sway:1,shoot:1.7,shotSpeed:13},.2,{Hull_Violet:{color:"#a56bff"}}),l(Dn+"heavy-bomber","Bomber",.17,190,60,{speed:3*i.k,shoot:1.7,damage:40},.8,{baked:{color:"#e8b04a",noTexture:!0},Hull_Grey:{color:"#e8b04a"},Big_Dark:{color:"#b9722f"}})],h=l("low-poly-space/low-poly-asteroid-cluster","Rock",.36,60,5,{speed:5,turn:60,damage:30},.05,{baked:{color:"#b39a80",noTexture:!0}}),d=Nn(w(Un+"alien-mothership","Mothership",[0,0,-21],{scale:Pt(.1),tags:["enemy","boss"],phys:"none",behaviours:[x("strafe",{speed:4,stop:12,sway:6,swayTime:7,shoot:.55,shotSpeed:11,shotDamage:12,damage:40,end:500}),x("health",{hp:i.boss,score:500,safe:0,numbers:!1,dieFx:"burst:explosion",dieSound:"s:retro-8-bit-hits-and-game-over/retro_explosion"})]})),p=k("spawn",{name:"Boss place",pos:[0,0,-22]});return D({name:n,music:"space",world:{ground:{on:!1},sky:{kind:"space",time:0,top:i.top,horizon:i.hor,clouds:0,ambient:2.6,sunPower:5},fog:{on:!1},look:{bloom:.6}},camera:{type:"flat",size:26,follow:!1,look:[0,0,0]},objects:[w(Dn+"delta-fighter","My ship",[0,0,8],{scale:Pt(.19),tags:["player"],phys:"none",mats:{},behaviours:[x("ship",{speed:17,ease:11,wide:18,tall:9}),x("health",{hp:120,safe:1,bar:!1,numbers:!1}),x("gun",{damage:12,rate:8,auto:!0,always:!0,speed:42,size:.2,spread:0,pellets:1,range:34,help:0,color:"#7fe9ff",sound:"s:lasers-and-blasters/laser_pew"})]}),...c,h,s,o,a,d,p,k("spawn",{name:"Enemy ships",pos:[0,0,-21],behaviours:[x("spawner",{what:c.map(f=>f.id),where:"area",dist:8.5,waves:i.waves,count:7,more:3,every:.75,first:1.5,rest:2,clear:!1,harder:7})]}),k("spawn",{name:"Rocks",pos:[0,0,-24],behaviours:[x("spawner",{what:[h.id],where:"area",dist:11,waves:0,count:2,more:0,every:2.5,first:6,rest:4,clear:!1,say:!1,harder:0})]})],rules:[re("The boss comes",{type:"timer",every:1},[{type:"var",name:"$wave",op:"\u2265",value:String(i.waves)},{type:"left",tag:"boss",op:"=",value:0},{type:"time",op:">",value:i.at},{type:"once"}],[{type:"music",what:"boss"},{type:"big",text:"WARNING"},{type:"wait",t:1.5},{type:"spawn",what:d.id,at:"#Boss place",count:1,spread:0}]),re("The boss is beaten",{type:"killed",it:"@boss"},[],[{type:"slow",k:.25,t:1.4},{type:"shake",n:1},{type:"wait",t:2},{type:"win"}])],goal:{win:{type:"none"},lose:{},text:"Destroy the mothership",record:"score"}})}let t=[e("Blue nebula",{k:1,boss:1100,waves:5,at:50,top:"#071033",hor:"#2c5fb0"}),e("Red storm",{k:1.25,boss:1900,waves:7,at:70,top:"#1a0618",hor:"#9a2f58"})];return O({name:"My space shooter",settings:{title:"Star Sweep",subtitle:"One ship against the swarm.",goal:"Clear the waves, then destroy the mothership.",steps:["Fly with WASD or the arrow keys.","Your guns fire by themselves. Just fly and aim.","Pick up lightning for double damage, medkits for repairs and bubbles for a shield."],theme:{accent:"#5fe3ff",panel:"#0c1030",font:"narrow",corners:"square"},lives:3,allOpen:!1,winText:"Sector clear!"},vars:[],hud:[R("bar","bl",{label:"Hull",source:"$health",max:"$maxHealth",color:"#5fe3ff"}),R("hearts","bl",{source:"lives"}),R("wave","t"),R("number","tr",{label:"Score",source:"score"})],scenes:t})}var On={};ee(On,{make:()=>Ra});var Ra=()=>O({name:"My game",settings:{title:"My game",subtitle:"",goal:"",steps:["Walk with WASD and look with the mouse.","Space jumps, Shift runs."],lives:3},hud:[R("number","tr",{label:"Score",source:"score"})],scenes:[D({name:"Level 1",world:{ground:$({size:160,res:129,hills:18}),sky:{time:13.5,azimuth:40,clouds:.4},fog:{near:90,far:380},look:{bloom:.2}},camera:{type:"third"},objects:[w("chibi-characters/chibi-explorer","Hero",[0,0,0],{rot:[0,180,0],scale:[1.6,1.6,1.6],tags:["player"],behaviours:[x("character",{speed:6,run:9}),x("health",{bar:!1})]})]})]});var Bn={};ee(Bn,{make:()=>Fa});var Wi={"pixel-meadow-tiles/platformer":{names:["ground-tl","ground-t","ground-tr","stone-block","crate","slope-up","slope-down","ground-l","ground-c","ground-r","brick-wall","back-wall","slope-up-1","slope-up-2","ground-bl","ground-b","ground-br","water-top","water-body","slope-down-1","slope-down-2","platform-l","platform-m","platform-r","ground-single","ground-pillar","ladder","grass-tuft","one-way-l","one-way-m","one-way-r","ground-strip-l","ground-strip-m","ground-strip-r","flowers","bridge-l","bridge-m","bridge-r","pebbles","shrub","fence","sign"],wang:null},"pixel-crystal-cave-tiles/platformer":{names:["ground-tl","ground-t","ground-tr","crystal-block","cave-block","slope-up","slope-down","ground-l","ground-c","ground-r","cave-wall","back-wall","slope-up-1","slope-up-2","ground-bl","ground-b","ground-br","water-top","water-body","slope-down-1","slope-down-2","platform-l","platform-m","platform-r","ground-single","ground-pillar","ladder","crystal-purple","one-way-l","one-way-m","one-way-r","ground-strip-l","ground-strip-m","ground-strip-r","crystal-cyan","bridge-l","bridge-m","bridge-r","tall-crystal","glow-moss","stalagmite","pebbles"],wang:null},"pixel-castle-tiles/platformer":{names:["ground-tl","ground-t","ground-tr","castle-block","iron-block","slope-up","slope-down","ground-l","ground-c","ground-r","castle-wall","back-wall","slope-up-1","slope-up-2","ground-bl","ground-b","ground-br","water-top","water-body","slope-down-1","slope-down-2","platform-l","platform-m","platform-r","ground-single","ground-pillar","ladder","banner-red","one-way-l","one-way-m","one-way-r","ground-strip-l","ground-strip-m","ground-strip-r","banner-blue","bridge-l","bridge-m","bridge-r","torch","chain","window","shield"],wang:null},"pixel-snow-tiles/platformer":{names:["ground-tl","ground-t","ground-tr","ice-block","snow-block","slope-up","slope-down","ground-l","ground-c","ground-r","ice-wall","back-wall","slope-up-1","slope-up-2","ground-bl","ground-b","ground-br","water-top","water-body","slope-down-1","slope-down-2","platform-l","platform-m","platform-r","ground-single","ground-pillar","ladder","snow-tuft","one-way-l","one-way-m","one-way-r","ground-strip-l","ground-strip-m","ground-strip-r","icicles","bridge-l","bridge-m","bridge-r","snowy-rock","frozen-bush","ice-shard","sign"],wang:null},"grassland-top-down/topdown":{names:["grass","grass-flowers","grass-tuft","grass-rock","dirt","dirt-stones","sand","paving",null,null,null,null,null,null,null,null,"wang-water-00","wang-water-01","wang-water-02","wang-water-03","wang-water-04","wang-water-05","wang-water-06","wang-water-07","wang-water-08","wang-water-09","wang-water-10","wang-water-11","wang-water-12","wang-water-13","wang-water-14","wang-water-15","wang-path-00","wang-path-01","wang-path-02","wang-path-03","wang-path-04","wang-path-05","wang-path-06","wang-path-07","wang-path-08","wang-path-09","wang-path-10","wang-path-11","wang-path-12","wang-path-13","wang-path-14","wang-path-15","road-h","road-v","road-cross","road-corner-se","road-corner-sw","road-corner-ne","road-corner-nw","road-t-n","road-t-s","road-t-e","road-t-w","asphalt"],wang:{"wang-water":{first:"Grass",second:"Water",tiles:{"0":16,"1":17,"2":18,"3":19,"4":20,"5":21,"6":22,"7":23,"8":24,"9":25,"10":26,"11":27,"12":28,"13":29,"14":30,"15":31}},"wang-path":{first:"Grass",second:"Path",tiles:{"0":32,"1":33,"2":34,"3":35,"4":36,"5":37,"6":38,"7":39,"8":40,"9":41,"10":42,"11":43,"12":44,"13":45,"14":46,"15":47}}}},"dungeon-tiles/platformer":{names:["ground-tl","ground-t","ground-tr","iron-block","ground-l","ground-c","ground-r","dungeon-wall","ground-bl","ground-b","ground-br","lava-top","platform-l","platform-m","platform-r","lava-body"],wang:null},"dungeon-tiles/topdown":{names:["flagstone","flagstone-cracked","flagstone-moss","flagstone-rubble","dungeon-bricks","dark-dirt","lava","pit",null,null,null,null,null,null,null,null,"wang-pit-00","wang-pit-01","wang-pit-02","wang-pit-03","wang-pit-04","wang-pit-05","wang-pit-06","wang-pit-07","wang-pit-08","wang-pit-09","wang-pit-10","wang-pit-11","wang-pit-12","wang-pit-13","wang-pit-14","wang-pit-15","wang-lava-00","wang-lava-01","wang-lava-02","wang-lava-03","wang-lava-04","wang-lava-05","wang-lava-06","wang-lava-07","wang-lava-08","wang-lava-09","wang-lava-10","wang-lava-11","wang-lava-12","wang-lava-13","wang-lava-14","wang-lava-15"],wang:{"wang-pit":{first:"Floor",second:"Pit",tiles:{"0":16,"1":17,"2":18,"3":19,"4":20,"5":21,"6":22,"7":23,"8":24,"9":25,"10":26,"11":27,"12":28,"13":29,"14":30,"15":31}},"wang-lava":{first:"Floor",second:"Lava",tiles:{"0":32,"1":33,"2":34,"3":35,"4":36,"5":37,"6":38,"7":39,"8":40,"9":41,"10":42,"11":43,"12":44,"13":45,"14":46,"15":47}}}}};var Xi=r=>new Mt({transparent:!0,depthTest:!1,depthWrite:!1,side:Ci,toneMapped:!1,...r}),Pa=Xi({color:"#ffffff"});Pa.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb = vec3(1.);`)};var W=16;var It=class{constructor(e,t){Object.assign(this,t),this.tex=e,e.generateMipmaps=!1,e.minFilter=e.magFilter=t.pixel?Ii:an,e.needsUpdate=!0,this.mats=new Map,this.no=new Map,this.names.forEach((n,i)=>n&&this.no.set(n,i)),this.brushes=this.smart()}mat(e="#ffffff",t=1){let n=e+t;return this.mats.has(n)||this.mats.set(n,Xi({map:this.tex,color:e,opacity:t})),this.mats.get(n)}uv(e){let t=this.pixel?.02:.5,n=e%this.cols*this.px,i=Math.floor(e/this.cols)*this.px;return[(n+t)/this.W,1-(i+this.px-t)/this.H,(n+this.px-t)/this.W,1-(i+t)/this.H]}smart(){let e=[],t=s=>this.no.has(s),n=s=>this.no.get(s);t("ground-t")&&t("ground-c")&&e.push({id:"ground",name:"Ground",type:"nine",p:"ground",icon:n("ground-t"),set:new Set([...this.no].filter(([s])=>/^ground-/.test(s)).map(s=>s[1]))});for(let[s,o]of[["platform","Platform"],["one-way","Thin platform"],["bridge","Bridge"]])t(s+"-m")&&e.push({id:s,name:o,type:"row",p:s,icon:n(s+"-m"),set:new Set(["l","m","r"].map(a=>n(s+"-"+a)))});let i=this.names.find(s=>/-top$/.test(s||""));if(i){let s=i.replace(/-top$/,"-body");t(s)&&e.push({id:"liquid",name:i.replace(/-top$/,"").replace(/-/g," ").replace(/^./,o=>o.toUpperCase()),type:"pool",a:n(i),b:n(s),icon:n(i),set:new Set([n(i),n(s)])})}for(let[s,o]of Object.entries(this.wang||{})){let a=Object.entries(o.tiles).map(([c,h])=>[+c,h]),l=new Map(a.map(([c,h])=>[h,c]));e.push({id:s,name:o.second+" on "+o.first.toLowerCase(),type:"wang",tiles:Object.fromEntries(a),of:l,icon:o.tiles[15],set:new Set(a.map(c=>c[1]))})}return e}},Ia=r=>{let e=new Uint8Array(r.buffer,r.byteOffset,r.byteLength),t="";for(let n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return btoa(t)},La=r=>{let e=atob(r),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return new Uint16Array(t.buffer)};var Da=8191,Lt=class{constructor(e={}){this.c=new Map;for(let t in e)this.c.set(t,La(e[t]));this.src=new Map(Object.entries(e)),this.dirty=new Set,this.mod=new Set}get(e,t){let n=this.c.get(Math.floor(e/W)+","+Math.floor(t/W));return n?n[(t-Math.floor(t/W)*W)*W+e-Math.floor(e/W)*W]:0}set(e,t,n){let i=Math.floor(e/W),s=Math.floor(t/W),o=i+","+s,a=this.c.get(o);if(!a){if(!n)return;this.c.set(o,a=new Uint16Array(W*W))}let l=(t-s*W)*W+e-i*W;a[l]!==n&&(a[l]=n,this.dirty.add(o),this.mod.add(o))}tile(e,t){return(this.get(e,t)&Da)-1}pack(){let e={};for(let[t,n]of this.c)n.some(i=>i)&&(e[t]=this.mod.has(t)||!this.src.has(t)?Ia(n):this.src.get(t));return e}each(e){for(let[t,n]of this.c){let[i,s]=t.split(",").map(Number);for(let o=0;o<n.length;o++)n[o]&&e(i*W+o%W,s*W+Math.floor(o/W),n[o])}}bounds(){let e=1e9,t=1e9,n=-1e9,i=-1e9;return this.each((s,o)=>{s<e&&(e=s),o<t&&(t=o),s>n&&(n=s),o>i&&(i=o)}),n<e?null:[e,t,n+1,i+1]}count(){let e=0;for(let t of this.c.values())for(let n of t)n&&e++;return e}},Ze=(r,e,t,n)=>e.set.has(r.tile(t,n));function qi(r,e,t,n,i,s=!0){if(t.type==="wang"){let o=(l,c)=>t.of.get(r.tile(l,c))??0,a=new Map;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)a.set(c+","+l,o(n+c,i+l));for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let h=a.get(c+","+l),d=0;for(let[f,u,m]of[[1,0,1],[2,1,1],[4,0,0],[8,1,0]]){let _=c+u,g=l+m;_>=0&&_<=1&&g>=0&&g<=1&&(d|=f)}h=s?h|d:h&~d;let p=r.tile(n+c,i+l);(h||t.set.has(p))&&r.set(n+c,i+l,t.tiles[h]+1)}return}s?r.set(n,i,t.icon+1):Ze(r,t,n,i)&&r.set(n,i,0);for(let[o,a]of[[0,0],[0,1],[0,-1],[1,0],[-1,0]])Ua(r,e,t,n+o,i+a)}function Ua(r,e,t,n,i){if(!Ze(r,t,n,i))return;let s=Ze(r,t,n,i+1),o=Ze(r,t,n,i-1),a=Ze(r,t,n-1,i),l=Ze(r,t,n+1,i),c=d=>e.no.get(d),h;if(t.type==="pool")h=s?t.b:t.a;else{let d=a&&l?"m":a?"r":l?"l":"m";t.type==="row"?h=c(t.p+"-"+d):(!s&&!o?h=a||l?c("ground-strip-"+d):c("ground-single")??c("ground-strip-m"):!a&&!l&&(h=c(s?"ground-pillar":"ground-single")),h??=c("ground-"+((s?o?"":"b":"t")+(a?l?"":"r":l?"l":"")||"c")))}h!=null&&r.set(n,i,h+1)}var Ac={uniforms:{t:{value:null},L:{value:null},dark:{value:0},mode:{value:0},res:{value:new se(1,1)},k:{value:3},time:{value:0},sat:{value:1},con:{value:1},bri:{value:1},vig:{value:0},hurt:{value:0},tint:{value:new H("#fff")},split:{value:0}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t,L; vec3 S(vec2 q){ vec3 c=max(texture2D(t,q).rgb,vec3(0.)); return mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(vec3(.0031308),c)); } uniform float dark,k,time,sat,con,bri,vig,hurt,split; uniform int mode; uniform vec2 res; uniform vec3 tint; varying vec2 u;
void main(){ vec2 q=u; if(mode==1){ vec2 c=q*2.-1.; c*=1.+dot(c.yx*c.yx,vec2(.028,.036)); q=c*.5+.5; } if(mode==2){ vec2 s=res/max(2.,k); q=(floor(q*s)+.5)/s; }
vec3 c=S(q); float sp=split+(mode==1?1.2:0.); if(sp>0.){ vec2 d=vec2(sp/res.x,0.); c.r=S(q+d).r; c.b=S(q-d).b; } if(mode==5){ vec3 b=vec3(0.); for(int i=0;i<8;i++){ float a=float(i)*.785; b+=S(q+vec2(cos(a),sin(a))*7./res); } b/=8.; c=1.-(1.-c)*(1.-b*b*.55); }
if(dark>0.) c*=min(texture2D(L,q).rgb,vec3(1.6)); c*=tint*bri; float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,sat); c=(c-.5)*con+.5;
if(mode==1){ c*=.86+.14*sin(q.y*res.y*1.6); if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) c=vec3(0.); } if(mode==3) c*=.88+.12*sin(u.y*res.y*3.14159/2.); if(mode==4){ l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l)*vec3(1.08,.98,.8),c,.25); float n=fract(sin(dot(u*res+time*60.,vec2(12.9,78.2)))*43758.5); c+=(n-.5)*.09; } if(mode==6){ l=dot(c,vec3(.3,.6,.1)); l=floor(l*3.999)/3.; c=mix(vec3(.06,.22,.12),vec3(.74,.86,.42),l); }
vec2 z=u-.5; float d=dot(z,z); c*=1.-vig*smoothstep(.12,.62,d*1.25); c=mix(c,vec3(.75,.05,.05),hurt*smoothstep(.08,.5,d)); gl_FragColor=vec4(c,1.); }`};var Na=r=>{let e=Object.create(It.prototype),t=Wi[r];return e.names=t.names,e.wang=t.wang,e.no=new Map,t.names.forEach((n,i)=>n&&e.no.set(n,i)),e.brushes=e.smart(),e},Ee=(...r)=>[{id:"back",name:"Behind"},{id:"main",name:"Main"},{id:"front",name:"In front"},...r];function De(r,e,{smart:t={},plain:n={},put:i,name:s="Ground",y0:o=0,...a}={}){let l=Na(r),c=new Lt,h=e.length,d=new Map;e.forEach((p,f)=>[...p].forEach((u,m)=>{u!==" "&&u!=="."&&d.set(m+","+(h-1-f),u)}));for(let[p,f]of d){let[u,m]=p.split(",").map(Number);t[f]&&qi(c,l,l.brushes.find(_=>_.id===t[f]),u,m)}for(let[p,f]of d){let[u,m]=p.split(",").map(Number);n[f]?c.set(u,m,l.no.get(n[f])+1):t[f]||i?.(f,u+.5,m+o)}return k("tiles",{name:s,tiles:"t:"+r,pos:[0,o,0],cells:c.pack(),...a})}var L=(r,e,t,n,i={})=>k("sprite",{asset:r,name:e,pos:[t,n,0],...i}),Ue=(r,e,t,n,i={})=>k("sprite",{asset:r,name:e,pos:[t,0,-n],...i}),kn=(r,e,t,n={})=>({color:n.color||"#87c5f2",color2:n.color2||n.color||"#87c5f2",layers:e.map((i,s)=>({asset:`p:${r}/${i}.png`,par:t[s]}))}),Yi=(r=3)=>x("health",{hp:r,safe:1.3,bar:!1,numbers:!1,hitSound:"s:retro-8-bit-hits-and-game-over/retro_hurt",dieSound:"s:retro-8-bit-hits-and-game-over/retro_life_lost",hitFx:"burst:hit",dieFx:"burst:dust"}),Te=(r=1,e=5,t={})=>x("health",{hp:r,bar:r>2,numbers:!1,score:e,safe:0,dieSound:"s:retro-8-bit-hits-and-game-over/retro_stomp",dieFx:"burst:dust",hitFx:"burst:hit",...t});var Fa=()=>{let r=De("pixel-meadow-tiles/platformer",Array.from({length:3},()=>"#".repeat(40)),{smart:{"#":"ground"},name:"Ground tiles"});return O({name:"My 2D game",settings:{title:"My 2D game",subtitle:"",goal:"",steps:["Run with A and D or the arrow keys.","Space jumps. Press it again in the air to jump higher."],lives:3},hud:[R("number","tr",{label:"Score",source:"score"})],scenes:[D({name:"Level 1",dim:"2d",view:"side",layers:Ee(),world:{back:{color:"#7cc4f5",color2:"#d9f0ff",layers:[]},look:{},gravity:40},camera:{type:"two",size:14},objects:[r,L("a:pixel-heroes/forest-ranger","Hero",8,3,{tags:["player"],behaviours:[x("hero")]})]})]})};var qn={};ee(qn,{make:()=>qa});var at="pixel-collectibles/",Ne="pixel-traps/",zn="pixel-checkpoints/",lt="pixel-forest-critters/",Oa="pixel-castle-foes/",$i="pixel-village-props/",ct="pixel-nature-props/",Dt=(r={})=>x("pickup",{name:"score",amount:1,look:"burst:coin",...r}),Hn=(r={})=>x("enemy",{move:"patrol",walk:5,speed:2.2,attack:"touch",damage:1,sight:0,...r}),Zi={P:(r,e)=>L("a:pixel-heroes/forest-ranger","Hero",r,e,{tags:["player"],order:5,behaviours:[x("hero",{speed:7.5,jump:3.4,jumps:1,stomp:1}),Yi(3)]}),o:(r,e)=>L("a:"+at+"coin","Coin",r,e+.15,{tags:["coin"],behaviours:[Dt()]}),g:(r,e)=>L("a:"+at+"gem","Gem",r,e+.1,{tags:["gem"],behaviours:[Dt({name:"gems",amount:1,sound:"s:coins-and-pickups/pickup_crystal",look:"burst:ring",msg:"A gem!"})]}),"+":(r,e)=>L("a:"+at+"heart","Heart",r,e+.1,{behaviours:[x("pickup",{gives:"health",amount:1,look:"burst:heal"})]}),a:(r,e)=>L("a:"+at+"cherries","Cherries",r,e,{behaviours:[Dt({amount:5})]}),k:(r,e)=>L("a:"+at+"key","Key",r,e+.1,{behaviours:[Dt({name:"keys",sound:"s:items-and-inventory/lock_unlock_key",msg:"You found the key!"})]}),h:(r,e)=>L("a:"+lt+"hedgehog","Hedgehog",r,e,{tags:["enemy"],behaviours:[Hn(),Te()]}),f:(r,e)=>L("a:"+lt+"frog","Frog",r,e,{tags:["enemy"],behaviours:[Hn({speed:2.8,style:"hop",walk:7}),Te()]}),b:(r,e)=>L("a:"+lt+"bee","Bee",r,e,{tags:["enemy"],behaviours:[x("flyer",{move:"wave",speed:2.6,dist:6,wave:.7,damage:1}),Te()]}),v:(r,e)=>L("a:"+lt+"hawk","Hawk",r,e,{tags:["enemy"],behaviours:[x("flyer",{move:"chase",speed:3.6,sight:7,wave:.5,damage:1}),Te(1,10)]}),B:(r,e)=>L("a:"+lt+"beetle","Beetle",r,e,{tags:["enemy"],behaviours:[Hn({speed:1.6}),Te(2,10)]}),n:(r,e)=>L("a:"+Oa+"goblin-grunt","Goblin",r,e,{tags:["enemy"],behaviours:[x("enemy",{move:"guard",speed:3.6,sight:8,walk:5,attack:"touch",damage:1}),Te(1,10)]}),"^":(r,e)=>L("a:"+Ne+"spikes","Spikes",r,e,{body:{w:.7,h:.6},behaviours:[x("hazard",{damage:1,push:7,every:.3})]}),s:(r,e)=>L("a:"+Ne+"saw","Saw",r-2,e+.2,{body:{w:.75,h:.75},behaviours:[x("hazard",{damage:1,push:8}),x("mover",{x:4,y:0,z:0,time:1.7,wait:.1})]}),i:(r,e)=>L("a:"+Ne+"saw","Saw",r,e+.2,{body:{w:.75,h:.75},behaviours:[x("hazard",{damage:1,push:8}),x("mover",{x:0,y:5,z:0,time:1.6,wait:.1})]}),S:(r,e)=>L("a:"+Ne+"bounce-pad","Spring",r,e,{body:{h:.5},behaviours:[x("jumpPad",{power:7.5})]}),m:(r,e)=>L("a:"+Ne+"moving-platform","Moving platform",r,e,{phys:"oneway",behaviours:[x("mover",{x:6,y:0,z:0,time:2.4,wait:.4})]}),u:(r,e)=>L("a:"+Ne+"moving-platform","Lift",r,e,{phys:"oneway",behaviours:[x("mover",{x:0,y:5,z:0,time:2.2,wait:.5})]}),x:(r,e)=>L("a:"+Ne+"falling-platform","Falling platform",r,e,{phys:"oneway",behaviours:[x("falling",{wait:.45,back:3})]}),K:(r,e)=>L("a:"+zn+"checkpoint-flag","Checkpoint",r,e,{anim:"wave",behaviours:[x("checkpoint")]}),E:(r,e)=>L("a:"+zn+"finish-flag","Finish",r,e,{behaviours:[x("finish")]}),D:(r,e)=>L("a:"+zn+"door","Locked door",r,e,{phys:"fixed",behaviours:[x("door",{how:"key",name:"keys",need:1,dist:4,move:"up"})]}),Q:(r,e)=>L("a:pixel-bosses/goblin-king","Goblin king",r,e,{tags:["enemy","boss"],flip:!0,body:{w:.7,h:.85},behaviours:[x("enemy",{move:"guard",speed:4.6,sight:13,attack:"touch",damage:1,walk:6}),Te(8,200,{bar:!0,safe:.7,dieFx:"burst:explosion"})]}),t:(r,e)=>L(`p:${ct}oak-tree.png`,"Tree",r,e,{layer:"back"}),p:(r,e)=>L(`p:${ct}pine-tree.png`,"Pine",r,e,{layer:"back"}),y:(r,e)=>L(`p:${ct}big-bush.png`,"Bush",r,e,{layer:"back"}),r:(r,e)=>L(`p:${ct}boulder.png`,"Boulder",r,e,{layer:"back"}),c:(r,e)=>L(`p:${ct}crystal-cluster.png`,"Crystals",r,e,{layer:"back"}),z:(r,e)=>L(`p:${$i}cottage.png`,"Cottage",r,e,{layer:"back"}),l:(r,e)=>L(`p:${$i}lantern-post.png`,"Lantern",r,e,{layer:"back"}),L:(r,e)=>L("a:pixel-effects/torch-flame","Torch",r,e,{layer:"back"})},ka={"#":"ground","-":"one-way","=":"bridge","~":"liquid"},Ba=r=>Array.from({length:14},(t,n)=>r.map(i=>{let s=i.split(`
`).slice(1),o=Math.max(...s.map(a=>a.length));return(s[s.length-14+n]||"").padEnd(o," ")}).join("")),Ut=(r,e,t,n,i,s={})=>{let o=[],a=De(e+"/platformer",Ba(i),{smart:ka,plain:{H:"ladder","/":"slope-up","\\":"slope-down",X:s.block||"stone-block","%":"back-wall",",":s.deco||"grass-tuft",";":s.deco2||"flowers"},kinds:{[s.block||"stone-block"]:"break"},name:"Ground tiles",put:(u,m,_)=>Zi[u]&&o.push(Zi[u](m,_))}),l=s.lamps?o.filter(u=>/Torch|Lantern|Crystals|Finish|Checkpoint/.test(u.name)).map((u,m)=>({id:"lamp"+m,type:"light",name:"Lamp",pos:[u.pos[0],u.pos[1]+1.2,0],rot:[0,0,0],scale:[1,1,1],color:u.name==="Crystals"?"#9fd4ff":"#ffc37a",range:7,power:34})):[],{lamps:c,block:h,deco:d,deco2:p,...f}=s;return D({name:r,music:t,dim:"2d",view:"side",layers:Ee(),world:{gravity:42,look:{},...n},camera:{type:"two",size:13},objects:[a,...o,...l],goal:{win:{type:"reach"},lose:{},text:"Reach the flag",stars:{by:"score",more:!0,two:30,three:55}},...f})},Vn=`
                  
                  
                  
             ooo  
            ----- 
                  
       oo         
   P z   ,  h  ;  
##################
##################
##################`,Ji=`
                      
          g           
         ---          
                      
      oo      oo      
     XXX     ----     
                      
  y         h      t  
#######   ############
#######~~~############
#######~~~############`,Ki=`
                        
                        
         oooo           
         t  y           
       /######\\         
  oo  /########\\  oo    
     /##########\\       
 , t/############\\  f , 
########################
########################
########################`,za=`
                          
             b            
       oo         oo      
      ---   oo   ---      
           ----           
                          
 ,                       ;
###                    ###
###~~~~~~~~~~~~~~~~~~~~###
###~~~~~~~~~~~~~~~~~~~~###`,Gn=`
            
            
            
            
     ooo    
            
            
 K t   y ,  
############
############
############`,ji=`
        ooooo         
       #######        
       #######        
                      
                      
         g            
        ---      a    
 S            ^^    h 
######################
######################
######################`,Qi=`
          oo +          
      H#######          
      H       ooo       
      H      -----      
      H                 
      H   s             
  p   H         ^^^  t  
########################
########################
########################`,es=`
          oo       oo       
                            
    ,                    p  
 ooo   m        u       ooo 
####                   #####
####                   #####
####~~~~~~~~~~~~~~~~~~~#####
####~~~~~~~~~~~~~~~~~~~#####`,Wn=`
        o   o   o        
                         
 ,                     ; 
###   x   x   x   x   ###
###                   ###
###                   ###
###~~~~~~~~~~~~~~~~~~~###
###~~~~~~~~~~~~~~~~~~~###`,Ha=`
           ooo      
         #######    
         ##    #    
      g  ##         
     -   ##         
         ##   oo    
    ##   ##  XXX    
 n  ##            h 
####################
####################
####################`,Xn=`
              
              
              
      ooooo   
              
              
              
 t  ;  E  z   
##############
##############
##############`,Va=`
         k          
        ----        
   ---          i   
          oo        
     ----           
 oo        ----     
---                 
     n    oo   l    
####################
####################
####################`,Ga=`
         ####       
         ####       
         ####       
         ####       
          D         
 l        D    oo   
####################
####################
####################`,Wa=`
                                  
                                  
                                  
      ooo              ooo        
     -----            -----       
                                  
             -------              
  K  L               L      Q     
##################################
##################################
##################################`,Xa=`
#################
#################
####         ####
##             ##
                 
                 
   P  c   oo   , 
#################
#################
#################`,ts=`
######################
####      ##          
##                    
          o  o        
     c   o ^^ o    v  
  B          h       ,
######################
######################
######################`;function qa(){let r={back:kn("pixel-crystal-cave-background",["layer-1-cave-dark","layer-2-cave-wall","layer-3-crystals","layer-4-rocks"],[.05,.2,.4,.65],{color:"#141a33"}),dark:{on:!0,color:"#6a74b8"},weather:{type:"dust",amount:.3}},e=(t,n,i)=>({back:kn(t,n,[.05,.15,.35,.6],{color:i})});return O({name:"Pixel trail",settings:{title:"Pixel Trail",subtitle:"A 2D jumping adventure",goal:"Run through four lands, collect the coins and beat the goblin king.",steps:["Run with A and D or the arrow keys. Space jumps, twice for a higher jump.","Jump on enemies to beat them. Push against a wall to slide, then jump off it.","Reach the flag at the end of each level."],lives:5,accent:"#ffb02e"},vars:[V("score",0),V("gems",0),V("keys",0),V("lives",5)],hud:[R("hearts","tl",{source:"$health",max:"3"}),R("number","tl",{label:"Lives",source:"lives"}),R("number","tr",{label:"Coins",source:"score"}),R("number","tr",{label:"Gems",source:"gems"})],scenes:[Ut("Meadow run","pixel-meadow-tiles","happy",e("pixel-meadow-background",["layer-1-sky","layer-2-far-hills","layer-3-trees","layer-4-bushes"],"#8fd0f5"),[Vn,Ji,Ki,Gn,za,ji,Ki,Xn]),Ut("Crystal cave","pixel-crystal-cave-tiles","mystery",r,[Xa,ts,Wn,Gn.replaceAll("t","c").replaceAll("y","c"),Qi.replaceAll("p","c").replaceAll("t","c"),ts,es.replaceAll("p","c"),Xn.replace("t","c").replace("z","c")],{lamps:!0,block:"crystal-block",deco:"glow-moss",deco2:"stalagmite"}),Ut("Snowy heights","pixel-snow-tiles","adventure",{...e("pixel-snow-background",["layer-1-sky","layer-2-mountains","layer-3-snowy-pines","layer-4-drifts"],"#bfe0f5"),weather:{type:"snow",amount:.7}},[Vn.replace("z","p").replace("h","f"),Ha.replaceAll("n","h"),es,Gn.replaceAll("t","p"),ji,Qi,Wn,Ji.replaceAll("t","p"),Xn.replace("t","p")],{block:"ice-block",deco:"pebbles",deco2:"pebbles"}),Ut("The goblin king","pixel-castle-tiles","boss",{...e("pixel-castle-background",["layer-1-sky","layer-2-mountains","layer-3-castle","layer-4-bushes"],"#8a7fb5")},[Vn.replace("z","l").replace("h","n"),Va,Ga,Wn,Wa],{block:"castle-block",deco:"chain",deco2:"chain",goal:{win:{type:"none"},lose:{},text:"Beat the goblin king"},rules:[{id:"rboss",name:"Beat the king",when:{type:"killed",it:"@boss"},if:[],do:[{type:"wait",t:1},{type:"win",text:"The goblin king is beaten"}]}]})]})}var $n={};ee($n,{make:()=>Za});var Yn=r=>({...r,stamp:!0}),Ya="a:top-down-zombies/";function $a(r,e,t,n){let i=qe(r),s=Array.from({length:t},()=>Array.from({length:e},()=>{let h=i();return h<.06?"f":h<.12?"t":h<.135?"r":"g"}).join("")),o=Array.from({length:t},()=>Array(e).fill(" ")),a=(h,d,p)=>{o[d]?.[h]!==void 0&&(o[d][h]=p)},l=t>>1,c=e>>1;for(let h=3;h<e-3;h++)for(let d=0;d<2;d++)a(h,l+d+Math.round(Math.sin(h*.25)*1.2),"p");for(let h=3;h<t-3;h++)for(let d=0;d<2;d++)a(c+d+Math.round(Math.sin(h*.3)),h,"p");for(let[h,d,p,f]of n)for(let u=-f;u<=f;u++)for(let m=-p;m<=p;m++)m*m/(p*p)+u*u/(f*f)<1&&a(h+m,d+u,"w");return[s,o.map(h=>h.join(""))]}function Za(){let r="grassland-top-down/topdown",e=Yn(Ue("a:pixel-collectibles/heart","Health",0,0,{behaviours:[x("pickup",{gives:"health",amount:30,look:"burst:heal",msg:"+30 health"})]})),t=Yn(Ue("a:pixel-collectibles/star","Fast shots",0,0,{behaviours:[x("pickup",{gives:"power",time:8,look:"burst:ring",msg:"Stronger shots!"})]})),n=(o,a,l,c,h,d={})=>Yn(Ue(Ya+o,a,0,0,{tags:["enemy"],scale:d.scale||[1.35,1.35,1.35],behaviours:[x("enemy",{move:"chase",speed:c,sight:90,attack:"touch",damage:h,cool:1,style:"still"}),x("health",{hp:l,score:d.score||10,drop:[d.drop||e.id],dropChance:d.dc??.14,dieSound:"s:monsters-and-creatures/monster_death",hitFx:"burst:hit",dieFx:"burst:blood"})]})),i=(o,a,l,c,h)=>{let[d,p]=$a(a,44,30,l),f=n("zombie-walker","Walker",60,2.2,8),u=n("zombie-nurse","Runner",34,3.8,7,{score:15}),m=n("zombie-soldier","Soldier",100,2.6,10,{score:20}),_=n("zombie-brute","Brute",380,1.8,20,{score:80,dc:1,drop:t.id,scale:[2,2,2]}),g={walk:f,fast:u,sold:m,big:_},y=De(r,d,{plain:{g:"grass",f:"grass-flowers",t:"grass-tuft",r:"grass-rock"},name:"Grass",layer:"floor"}),M=De(r,p,{smart:{p:"wang-path",w:"wang-water"},name:"Paths and water",layer:"floor",order:1}),v=[[14,10],[15,10],[29,19],[30,19],[30,20],[12,21],[32,9]].map(([S,E],I)=>Ue("p:pixel-village-props/crate-stack.png","Crates",S+.5,E,{phys:"fixed",ppu:28})),b=[[17,20],[27,9],[33,14],[10,13]].map(([S,E])=>Ue("p:pixel-village-props/barrel.png","Barrel",S+.5,E,{phys:"fixed",ppu:26,color:"#ff8d7a",behaviours:[x("explode",{when:"hit",size:4,damage:120,hp:20})]}));return D({name:o,dim:"2d",view:"top",layers:[{id:"floor",name:"Floor"},...Ee()],music:"action",world:{back:{color:"#5f9e4a",layers:[]},look:{vignette:.35},...h?.world},camera:{type:"two",size:16},objects:[y,M,Ue("a:top-down-soldiers/infantry-soldier","Soldier",22,14,{scale:[1.35,1.35,1.35],tags:["player"],behaviours:[x("topHero",{speed:5.4,dash:3,face:"aim"}),x("health",{hp:100,bar:!1,safe:.5,dieSound:"s:retro-8-bit-hits-and-game-over/retro_life_lost"}),x("gun",{damage:34,rate:7,spread:.6,speed:30,range:22,size:.1,clip:30,reload:1,sound:"s:sci-fi-weapons/pulse_rifle"})]}),...v,...b,...h?.lamps||[],e,t,...Object.values(g),k("spawn",{name:"Zombie waves",pos:[22,0,-14],behaviours:[x("spawner",{where:"ring",dist:12,...c,what:c.what.map(S=>g[S].id)})]})],goal:{win:{type:"waves"},lose:{},text:"Hold out against every wave"}})},s=(o,a,l=8,c="#ffd59a")=>k("light",{name:"Lamp",pos:[o,0,-a],color:c,range:l,power:36});return O({name:"Zombie field",settings:{title:"Zombie Field",subtitle:"Hold the farm",goal:"Shoot the zombies before they reach you. Survive every wave.",steps:["Move with WASD or the arrow keys. Shift dashes.","Aim with the mouse and hold the button to shoot. R loads the gun again.","Red barrels explode."],lives:3,accent:"#ff7a4d"},vars:[V("score",0),V("lives",3)],hud:[R("bar","tl",{label:"Health",source:"$health",max:"$maxHealth",color:"#4ade80"}),R("number","tl",{label:"Lives",source:"lives"}),R("number","tr",{label:"Score",source:"score"}),R("number","tr",{label:"Left",source:"$enemies"}),R("number","br",{label:"Bullets",source:"$ammo"})],scenes:[i("Morning",5,[[8,23,4,3],[36,6,5,3]],{waves:4,count:5,more:2,what:["walk","walk","fast"]}),i("Two lakes",9,[[10,8,5,3],[35,22,5,4]],{waves:5,count:6,more:3,what:["walk","fast","sold"]}),i("Night",14,[[22,24,6,2],[6,6,3,3]],{waves:5,count:7,more:4,what:["walk","fast","sold","big"]},{world:{dark:{on:!0,color:"#4a5597"}},lamps:[s(14.5,12),s(30,18),s(22,15,10),s(12,20,6),s(33,10,6)]})]})}var Jn={};ee(Jn,{make:()=>Ja});var Fe=(r,e,t,n,i,s,o,a={})=>k("draw",{shape:r,name:e,pos:[t,n,0],scale:[i,s,1],color:o,...a}),ns={r:"#ff5d6c",o:"#ff9d3c",y:"#ffd23f",g:"#4fd68a",b:"#4cb3ff",p:"#b08bff",s:"#9aa7bb"},Zn=(r,e,t,n,i)=>{let s=[],o=n[0].length,a=1.5,l={...Fe("heart","Extra life",0,0,.8,.8,"#ff5d8f"),stamp:!0,behaviours:[x("straight",{speed:4,angle:-90,gone:6}),x("pickup",{gives:"life",amount:1,look:"burst:ring",msg:"Extra life!"})]};return n.forEach((c,h)=>[...c].forEach((d,p)=>{if(!ns[d])return;let f=d==="s";s.push(Fe("round",f?"Hard brick":"Brick",(p-(o-1)/2)*a,11.4-h*.8,a-.1,.68,ns[d],{tags:["brick"],phys:"fixed",behaviours:[x("breakable",{hp:f?30:10,score:f?25:10,sound:"s:retro-8-bit-actions/retro_bounce",look:"burst:hit",drop:l.id,chance:.05,car:!1})]}))})),D({name:r,dim:"2d",view:"side",layers:Ee(),music:"arcade",world:{back:{color:e,color2:t,layers:[]},look:{vignette:.25}},bounds:[-10.4,0,10.4,13],camera:{type:"two",size:13,how:"still",look:[0,6.5,0],minAspect:1.6},objects:[Fe("box","Left wall",-10.2,0,.4,13,"#ffffff",{opacity:.25,phys:"fixed"}),Fe("box","Right wall",10.2,0,.4,13,"#ffffff",{opacity:.25,phys:"fixed"}),Fe("box","Ceiling",0,12.7,20.8,.4,"#ffffff",{opacity:.25,phys:"fixed"}),...s,l,Fe("round","Bat",0,.9,3,.5,"#ffffff",{tags:["player"],phys:"fixed",behaviours:[x("paddle",{room:8.5,speed:17})]}),Fe("circle","Ball",0,1.7,.5,.5,"#fff3c4",{tags:["ball"],behaviours:[x("ball",{speed:i,angle:65,wait:1,faster:1})]})],goal:{win:{type:"none"},lose:{},text:"Clear every brick"},rules:[{id:"rclear"+r,name:"All bricks gone",when:{type:"broken",it:"@brick"},if:[{type:"left",tag:"brick",op:"=",value:0}],do:[{type:"win",text:"Every brick is gone"}]}]})},Ja=()=>O({name:"Brick pop",settings:{title:"Brick Pop",subtitle:"Bounce the ball, clear the wall",goal:"Break every brick and keep the ball in play.",steps:["Move the bat with the mouse, or with A and D.","Hit the ball near the edge of the bat to send it sideways.","Grey bricks need three hits. Catch falling hearts."],lives:3,accent:"#4cb3ff"},vars:[V("score",0),V("lives",3)],hud:[R("hearts","tl",{source:"lives",max:"3"}),R("number","tr",{label:"Score",source:"score"})],scenes:[Zn("First wall","#1c2b5a","#0c1230",["rrrrrrrrrrrr","oooooooooooo","yyyyyyyyyyyy","gggggggggggg"],12),Zn("Diamond","#3a1c5a","#120a2c",["     pp     ","    pbbp    ","   pbyybp   ","  pbyrrybp  ","   pbyybp   ","    pbbp    ","     pp     "],12.5),Zn("Castle","#174a4a","#08201f",["s  s  s  s s","ssssssssssss","ggggggggggg ","gyyggggyygg ","gyyggggyygg ","ggggrrggggg ","ggggrrggggg "],13)]});var Vc=Object.fromEntries(Object.entries({racing:mn,shooter:_n,platformer:An,runner:Rn,towers:Cn,puzzle:Pn,adventure:Ln,space:Fn,empty:On,empty2d:Bn,pixel:qn,zombies2d:$n,bricks:Jn}).map(([r,e])=>[r,e.make]));export{Vc as MAKERS};
